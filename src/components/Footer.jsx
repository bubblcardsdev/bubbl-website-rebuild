import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";
import { industries, professions } from "./navData";

// Footer with the glowing "goo" blob that follows the mouse.
export default function Footer({ onHome = false }) {
  const footerRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    const stage = stageRef.current;
    if (!footer || !stage) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let tx = -999,
      ty = -999; // target position
    let x = -999,
      y = -999; // current (eased) position
    let targetR = 0,
      r = 0; // blob radius
    let raf = 0;

    const tick = () => {
      const ease = reduced ? 1 : 0.14;
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      r += (targetR - r) * (reduced ? 1 : 0.1);
      stage.style.setProperty("--mx", x.toFixed(1) + "px");
      stage.style.setProperty("--my", y.toFixed(1) + "px");
      stage.style.setProperty("--r", r.toFixed(1) + "px");
      raf =
        Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(targetR - r) > 0.5
          ? requestAnimationFrame(tick)
          : 0;
    };
    const kick = () => {
      raf ||= requestAnimationFrame(tick);
    };
    const radius = () =>
      Math.max(120, Math.min(190, footer.clientWidth * 0.12));
    const onMove = (e) => {
      const box = stage.getBoundingClientRect();
      const px = e.clientX - box.left;
      const py = e.clientY - box.top;
      if (targetR === 0) {
        x = px;
        y = py;
      }
      tx = px;
      ty = py;
      targetR = radius();
      kick();
    };
    const onLeave = () => {
      targetR = 0;
      kick();
    };
    footer.addEventListener("pointermove", onMove);
    footer.addEventListener("pointerdown", onMove);
    footer.addEventListener("pointerleave", onLeave);
    footer.addEventListener("pointercancel", onLeave);
    return () => {
      footer.removeEventListener("pointermove", onMove);
      footer.removeEventListener("pointerdown", onMove);
      footer.removeEventListener("pointerleave", onLeave);
      footer.removeEventListener("pointercancel", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <footer className="bf" ref={footerRef}>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
        style={{ position: "absolute" }}
      >
        <defs>
          <filter
            id="bf-goo"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
            <feColorMatrix
              in="b"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            />
          </filter>
        </defs>
      </svg>
      <div className="bf-stage" ref={stageRef} aria-hidden="true">
        {["bf-soft", "bf-sharp"].map((kind) => (
          <div className={`bf-spot ${kind}`} key={kind}>
            <div className="bf-layer">
              <div className="bf-goo">
                <i className="bf-b bf-big" />
                <i className="bf-b bf-small" />
                <i className="bf-b bf-blue" />
                <i className="bf-b bf-pip" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bf-inner">
        <div className="bf-lead">
          <h2>
            One credential.
            <br />
            <span>One trusted record.</span>
          </h2>
          <p>
            Start with a single site and 90 days. We measure the leakage, you
            decide with the evidence.
          </p>
          <div className="bf-actions">
            <Button splitHover>Book a Design Partner Pilot</Button>
            <a className="bf-mail" href="mailto:hello@bubbl.work">
              hello@bubbl.work
            </a>
          </div>
        </div>
        <nav className="bf-cols" aria-label="Footer">
          <div>
            <h3>By role</h3>
            <ul>
              {professions.map(([title, , href]) => (
                <li key={href}>
                  <Link to={href}>{title}</Link>
                </li>
              ))}
              <li>
                <Link to="/solutions">All solutions</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>By industry</h3>
            <ul>
              {industries.map(([title, , href]) => (
                <li key={href}>
                  <Link to={href}>{title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Bubbl</h3>
            <ul>
              <li>
                <Link to="/#product">Product</Link>
              </li>
              <li>
                <Link to="/resources">Resources</Link>
              </li>
              <li>
                <Link to="/company">Company</Link>
              </li>
              <li>
                <Link to="/contact">Book a trial</Link>
              </li>
            </ul>
          </div>
        </nav>
        <div className="bf-base">
          <span>© 2025 Bubbl</span>
          <button
            type="button"
            className="bf-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
