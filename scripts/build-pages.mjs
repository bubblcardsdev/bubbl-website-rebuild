// Builds the site for a sub-path host such as GitHub Pages (https://<org>.github.io/<repo>/).
//
//   BASE_PATH=/bubbl-website-rebuild/ node scripts/build-pages.mjs     (or: npm run build:pages)
//
// Why this exists: the live site (public/assets/index-*.js and the route chunks) is a
// compiled copy of the Vercel build. It was compiled for the domain root, so it has no router
// basename and hard-codes a few root-absolute URLs. Vite's `base` option does not touch files
// that are served from /public, so those are adjusted here, in dist/ only.
// Nothing in public/ or src/ is modified, so the Vercel / `npm run dev` / `npm run build`
// output stays exactly as before. With BASE_PATH unset or "/" this script changes nothing.
//
// Every replacement below is anchored on an exact string and is checked to match the expected
// number of times. If the compiled files ever change, the build fails loudly instead of
// producing a half-fixed site.

import { spawnSync } from "node:child_process";
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const trimmed = (process.env.BASE_PATH || "/").replace(/^\/+|\/+$/g, "");
const BASE = trimmed ? `/${trimmed}/` : "/"; // "/bubbl-website-rebuild/"
const B = trimmed ? `/${trimmed}` : ""; //      "/bubbl-website-rebuild"
const dist = path.join(root, "dist");
const tmpLegacy = path.join(root, ".pages-tmp", "legacy-home");
const vite = path.join(root, "node_modules", "vite", "bin", "vite.js");

const run = (args, env = {}) => {
  const r = spawnSync(process.execPath, args, {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, BASE_PATH: BASE, ...env },
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

// --- 1. build -------------------------------------------------------------
if (BASE === "/") {
  console.log("[build-pages] BASE_PATH is '/', running the normal build.");
  run([vite, "build", "--config", "vite.legacy-home.config.js"]);
  run([vite, "build"]);
  process.exit(0);
}
console.log(`[build-pages] base path: ${BASE}`);
// Old home-page bundle: built with the base path into a temp folder, so the committed
// public/legacy-home (the root-path build) is left untouched.
run([vite, "build", "--config", "vite.legacy-home.config.js"], {
  LEGACY_OUT: ".pages-tmp/legacy-home",
});
run([vite, "build"]);
rmSync(path.join(dist, "legacy-home"), { recursive: true, force: true });
cpSync(tmpLegacy, path.join(dist, "legacy-home"), { recursive: true });

// --- 2. adjust the compiled files in dist/ --------------------------------
function replaceExact(rel, from, to, expected) {
  const file = path.join(dist, rel);
  const s = readFileSync(file, "utf8");
  const n = s.split(from).length - 1;
  if (n !== expected)
    throw new Error(
      `[build-pages] ${rel}: expected ${expected} match(es) of ${JSON.stringify(from)}, found ${n}. ` +
        `The compiled files changed; update scripts/build-pages.mjs.`,
    );
  writeFileSync(file, s.split(from).join(to));
}

const MAIN = "assets/index-Bi9luDXC.js";

// 2a. Router: give the compiled createBrowserRouter(...) call a basename, and keep a handle
//     on the router so the link helper (2e) can navigate without a full page reload.
replaceExact(
  MAIN,
  "ko=Ii([{path:",
  "ko=((f)=>(r,o)=>(window.__bubblRouter=f(r,{...o,basename:" +
    JSON.stringify(B) +
    "})))(Ii)([{path:",
  1,
);
// 2b. Route-chunk preloader prepends a hard-coded "/" to every chunk / CSS file.
replaceExact(MAIN, "yo=function(e){return`/`+e}", "yo=function(e){return" + JSON.stringify(BASE) + "+e}", 1);
// 2c. Logos and the old-home bundle are loaded by root-absolute URL.
replaceExact(MAIN, "`/assets/bubbl-logo", "`" + BASE + "assets/bubbl-logo", 2);
replaceExact(MAIN, "`/legacy-home/", "`" + BASE + "legacy-home/", 2);
// 2d. Dashboard screenshots.
replaceExact("assets/DashboardShot-CVf5ZkaJ.js", "`/dashboard-shots/${", "`" + BASE + "dashboard-shots/${", 1);
// 2e. Fonts used by the old-home stylesheet.
replaceExact("legacy-home/home.css", "url(/product-fonts/", "url(" + BASE + "product-fonts/", 27);

// 2f. Plain <a href="/..."> links in the compiled pages (buttons, mega-menu links, "Back to home"
//     ...) are written as root-absolute paths. This small script, added to the page <head>,
//     prefixes them with the base path and makes a normal click use the in-app router.
//     It only runs on the sub-path build.
const helper = `<script>(function(){var B=${JSON.stringify(B)};
function fix(a){var h=a.getAttribute("href");if(!h||h.charAt(0)!=="/"||h.charAt(1)==="/")return;if(h===B||h.indexOf(B+"/")===0||h.indexOf(B+"?")===0||h.indexOf(B+"#")===0)return;a.setAttribute("href",B+h)}
function scan(n){if(n.nodeType!==1)return;if(n.tagName==="A")fix(n);if(n.querySelectorAll){var l=n.querySelectorAll("a[href^='/']");for(var i=0;i<l.length;i++)fix(l[i])}}
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="attributes")fix(m.target);else m.addedNodes.forEach(scan)})}).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});
document.addEventListener("click",function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target||a.hasAttribute("download"))return;var u;try{u=new URL(a.href,location.href)}catch(_){return}if(u.origin!==location.origin)return;var p=u.pathname;if(p!==B&&p.indexOf(B+"/")!==0)return;if(p===location.pathname&&u.hash)return;var r=window.__bubblRouter;if(!r)return;e.preventDefault();r.navigate((p.slice(B.length)||"/")+u.search+u.hash)});
})();</script>`;
{
  const file = path.join(dist, "index.html");
  const html = readFileSync(file, "utf8");
  if (html.split("</head>").length !== 2) throw new Error("[build-pages] unexpected index.html");
  writeFileSync(file, html.replace("</head>", helper + "\n</head>"));
}

// --- 3. GitHub Pages SPA fallback -----------------------------------------
// Pages serves 404.html for any URL it has no file for, so a deep link (or a refresh) still
// loads the app, which then shows the right page.
cpSync(path.join(dist, "index.html"), path.join(dist, "404.html"));
console.log("[build-pages] done: dist/ is ready for " + BASE);
