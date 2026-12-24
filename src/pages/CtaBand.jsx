import { getReact as e, toESM as t, jsxRuntime as n } from "../legacy/shim.jsx";
import "./CtaBand.css";
var r = t(e(), 1),
  i = n(),
  a = (e) =>
    String(e || ``)
      .split(/(\*[^*]+\*)/g)
      .map((e, t) =>
        e.startsWith(`*`) && e.endsWith(`*`) ? (
          <b key={t}>{e.slice(1, -1)}</b>
        ) : (
          <>{e}</>
        ),
      );
function o({
  title: e,
  accent: t,
  body: n,
  support: r,
  href: o = `/contact`,
  label: s = `Book a trial`,
  onCta: c,
  buttonClass: l = ``,
}) {
  return (
    <div className="ctab">
      <div className="ctab-copy">
        <h2>
          {e ? `${e} ` : ``}
          <span className="ctab-accent">{t}</span>
        </h2>
        <p>{n}</p>
      </div>
      <div className="ctab-act">
        <a className={`ctab-btn ${l}`} href={o} onClick={c}>
          <span className="ctab-btn-i" aria-hidden="true">
            ↗
          </span>
          <span>{s}</span>
        </a>
        {r && <p className="ctab-sup">{a(r)}</p>}
      </div>
    </div>
  );
}
export { o as t };
