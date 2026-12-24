import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "./Button";
import { industries, professions } from "./navData";

const Chevron = () => (
  <svg className="nav-chevron" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

function MenuLinks({ items, onClick }) {
  return items.map(([title, text, href]) => (
    <li key={title}>
      <Link className="menu-link" to={href} onClick={onClick}>
        <span className="menu-link-title">{title}</span>
        <span className="menu-link-text">{text}</span>
      </Link>
    </li>
  ));
}

// Desktop "Solutions" dropdown (opens on hover / focus)
function SolutionsMenu() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const timer = useRef(0);
  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 140);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && hide();
    const onPointer = (e) => !e.target.closest(".nav-item") && hide();
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div
      className="nav-item"
      data-open={open}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && hideSoon()}
    >
      <button
        type="button"
        className="nav-trigger"
        aria-expanded={open}
        aria-controls="solutions-menu"
        aria-haspopup="true"
        onClick={() => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            hide();
            navigate("/solutions");
          } else if (open) hide();
          else show();
        }}
        onFocus={show}
      >
        Solutions
        <Chevron />
      </button>
      <div
        className="mega"
        id="solutions-menu"
        role="region"
        aria-label="Solutions"
      >
        <div className="mega-column">
          <p className="mega-label">By industry</p>
          <ul>
            <MenuLinks items={industries} onClick={hide} />
          </ul>
        </div>
        <div className="mega-column">
          <p className="mega-label">By profession</p>
          <ul>
            <MenuLinks items={professions} onClick={hide} />
            <li className="mega-all">
              <Link
                className="menu-link menu-link-accent"
                to="/solutions"
                onClick={hide}
              >
                <span className="menu-link-title">
                  Explore all solutions <i aria-hidden="true">↗</i>
                </span>
                <span className="menu-link-text">
                  Choose your industry or team.
                </span>
              </Link>
            </li>
          </ul>
        </div>
        <aside className="mega-card">
          <img alt="" src="/logo.png" />
          <div className="mega-card-copy">
            <h3>Try Bubbl at one location.</h3>
            <p>
              See how Bubbl helps you record attendance, manage entry and check
              salary details. Start with a trial at one location.
            </p>
          </div>
          <Button splitHover>Book a trial</Button>
        </aside>
      </div>
    </div>
  );
}

// Hamburger button + full-screen menu for phones / small screens
export function MobileNav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && close();
    const onResize = () => window.innerWidth > 1000 && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const sublinks = (items) =>
    items.map(([title, text, href]) => (
      <Link key={href} className="mnav-sublink" to={href} onClick={close}>
        <strong>{title}</strong>
        <span>{text}</span>
      </Link>
    ));

  const menu = open
    ? createPortal(
        <div
          className="mnav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
        >
          <div className="mnav-top">
            <Link
              className="mnav-logo"
              to="/"
              aria-label="Bubbl home"
              onClick={close}
            >
              <img src="/logo-full.png" alt="Bubbl" />
            </Link>
            <button
              type="button"
              className="mnav-close"
              aria-label="Close menu"
              onClick={close}
            >
              <span />
              <span />
            </button>
          </div>
          <nav className="mnav-body" aria-label="Mobile">
            <button
              type="button"
              className="mnav-row mnav-solutions"
              aria-expanded={solutionsOpen}
              onClick={() => setSolutionsOpen((v) => !v)}
            >
              Solutions
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </button>
            {solutionsOpen && (
              <div className="mnav-sub">
                <p className="mnav-label">By industry</p>
                {sublinks(industries)}
                <p className="mnav-label">By profession</p>
                {sublinks(professions)}
                <Link
                  className="mnav-sublink mnav-all"
                  to="/solutions"
                  onClick={close}
                >
                  <strong>Explore all solutions ↗</strong>
                  <span>Choose your industry or team.</span>
                </Link>
              </div>
            )}
            <Link className="mnav-row" to="/resources" onClick={close}>
              Resources
            </Link>
            <Link className="mnav-row" to="/#product" onClick={close}>
              Product
            </Link>
            <Link className="mnav-row" to="/company" onClick={close}>
              Company
            </Link>
          </nav>
          <div className="mnav-foot">
            <Link
              className="button button-split-hover"
              to="/contact"
              onClick={close}
            >
              <span>Book a trial</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button
        type="button"
        className="mnav-burger"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span />
        <span />
        <span />
      </button>
      {menu}
    </>
  );
}

// Top navigation bar. It hides while scrolling down and returns when scrolling up.
export default function Nav() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap) return;
    let lastY = window.scrollY;
    let queued = false;
    const update = () => {
      queued = false;
      const y = window.scrollY;
      const down = y > lastY + 3;
      const up = y < lastY - 3;
      const menuOpen = !!wrap.querySelector('.nav-item[data-open="true"]');
      let state = wrap.dataset.nav || "top";
      if (menuOpen || y < 90) state = y < 40 ? "top" : "solid";
      else if (down && y > 260) state = "hide";
      else if (up) state = "solid";
      if (wrap.dataset.nav !== state) wrap.dataset.nav = state;
      lastY = y;
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="navwrap" data-nav="top" ref={ref}>
      <nav className="nav container" aria-label="Main">
        <Link
          className="logo header-logo"
          to="/"
          aria-label="Bubbl home"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <img src="/logo-full.png" alt="Bubbl" />
        </Link>
        <div className="nav-links">
          <SolutionsMenu />
          <Link to="/resources">Resources</Link>
          <Link to="/#product">Product</Link>
          <Link to="/company">Company</Link>
        </div>
        <Button splitHover>Book a trial</Button>
        <MobileNav />
      </nav>
    </div>
  );
}
