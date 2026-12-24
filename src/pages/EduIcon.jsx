import { getReact as e, toESM as t, jsxRuntime as n } from "../legacy/shim.jsx";
import "./EduIcon.css";
var r = t(e(), 1);
function i({ selector: e }) {
  return (
    r.useEffect(() => {
      let t = document.querySelector(e);
      if (!t) return;
      t.setAttribute(`data-autonav`, `top`);
      let n = window.scrollY,
        r = false,
        i = () => {
          r = false;
          let e = window.scrollY,
            i = !!t.querySelector(`[aria-expanded="true"]`),
            a = t.getAttribute(`data-autonav`) || `top`;
          (i || e < 90
            ? (a = e < 40 ? `top` : `solid`)
            : e > n + 3
              ? (a = `hide`)
              : e < n - 3 && (a = `solid`),
            a !== t.getAttribute(`data-autonav`) &&
              t.setAttribute(`data-autonav`, a),
            (n = e));
        },
        a = () => {
          r || ((r = true), requestAnimationFrame(i));
        };
      return (
        window.addEventListener(`scroll`, a, {
          passive: true,
        }),
        i(),
        () => {
          (window.removeEventListener(`scroll`, a),
            t.removeAttribute(`data-autonav`));
        }
      );
    }, [e]),
    null
  );
}
var a = n(),
  o = {
    purple: `#8f88ff`,
    lime: `#d7ff5f`,
    blue: `#5b9bff`,
    coral: `#ff6b4a`,
  },
  s = {
    box: (e) => (
      <>
        <path d="M10 18l14-7 14 7v14l-14 7-14-7z" />
        <path d="M10 18l14 7 14-7M24 25v14" />
        <path d="M17 14.5l14 7" stroke={e} />
      </>
    ),
    pin: (e) => (
      <>
        <path d="M24 39s-11-10-11-18a11 11 0 0 1 22 0c0 8-11 18-11 18z" />
        <circle cx="24" cy="21" r="4" fill={e} stroke="none" />
      </>
    ),
    pulse: (e) => (
      <>
        <rect x="9" y="11" width="30" height="26" rx="5" />
        <path d="M13 25h6l3-7 4 13 3-6h6" stroke={e} />
      </>
    ),
    building: (e) => (
      <>
        <path d="M12 38V12h16v26M28 20h8v18M9 38h30" />
        <path d="M16 17h3M21 17h3M16 23h3M21 23h3M16 29h3M21 29h3" />
        <path d="M31 25h2M31 30h2" stroke={e} />
      </>
    ),
    laptop: (e) => (
      <>
        <rect x="12" y="13" width="24" height="16" rx="3" />
        <path d="M8 35h32l-3-6H11z" />
        <path d="M18 21h8" stroke={e} />
      </>
    ),
    user: (e) => (
      <>
        <circle cx="24" cy="18" r="6" />
        <path d="M13 37c0-6.5 4.9-10 11-10s11 3.5 11 10" />
        <circle cx="34" cy="14" r="3.5" fill={e} stroke="none" />
      </>
    ),
    factory: (e) => (
      <>
        <path d="M9 37V22l8 5v-5l8 5v-5l8 5V13h6v24z" />
        <path d="M15 32h4M23 32h4" stroke={e} />
      </>
    ),
    clock: (e) => (
      <>
        <circle cx="24" cy="24" r="12" />
        <path d="M24 17v7l5 3" stroke={e} />
      </>
    ),
    idcard: (e) => (
      <>
        <rect x="9" y="14" width="30" height="21" rx="4" />
        <circle cx="17" cy="23" r="3" />
        <path d="M13 30c.8-2.4 2.2-3.5 4-3.5s3.2 1.1 4 3.5" />
        <path d="M26 21h8M26 26h6" stroke={e} />
      </>
    ),
    door: (e) => (
      <>
        <path d="M14 38V12h18v26M10 38h28" />
        <circle cx="27" cy="25" r="1.8" fill={e} stroke="none" />
        <path d="M36 18v12" stroke={e} />
      </>
    ),
    bars: (e) => (
      <>
        <path d="M11 37h26" />
        <rect x="13" y="24" width="5" height="13" rx="1.5" />
        <rect x="21.5" y="17" width="5" height="20" rx="1.5" />
        <rect
          x="30"
          y="12"
          width="5"
          height="25"
          rx="1.5"
          fill={e}
          stroke={e}
        />
      </>
    ),
    records: (e) => (
      <>
        <rect x="15" y="12" width="19" height="24" rx="4" opacity=".45" />
        <rect x="12" y="15" width="19" height="24" rx="4" />
        <path d="M16.5 22h10M16.5 27h7" />
        <circle cx="33" cy="33" r="5" fill={e} stroke="none" />
      </>
    ),
    swap: (e) => (
      <>
        <path d="M13 18h20l-5-5" />
        <path d="M35 30H15l5 5" stroke={e} />
      </>
    ),
    chat: (e) => (
      <>
        <path d="M12 15h20a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H21l-6 5v-5h-3a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3z" />
        <circle cx="16.5" cy="23" r="1.6" fill={e} stroke="none" />
        <circle cx="22" cy="23" r="1.6" fill={e} stroke="none" />
        <circle cx="27.5" cy="23" r="1.6" fill={e} stroke="none" />
      </>
    ),
    school: (e) => (
      <>
        <path d="M10 22l14-9 14 9" />
        <path d="M13 21v14h22V21" />
        <path d="M21 35v-7a3 3 0 0 1 6 0v7" stroke={e} />
      </>
    ),
    tree: (e) => (
      <>
        <rect x="19" y="9" width="10" height="8" rx="2.5" />
        <path d="M24 17v5M14 22h20M14 22v4M34 22v4" />
        <rect x="9" y="27" width="10" height="8" rx="2.5" />
        <rect
          x="29"
          y="27"
          width="10"
          height="8"
          rx="2.5"
          fill={e}
          stroke={e}
        />
      </>
    ),
    check: (e) => (
      <>
        <circle cx="24" cy="24" r="12" />
        <path d="M18.5 24.5l4 4 7.5-8.5" stroke={e} />
      </>
    ),
    grid: (e) => (
      <>
        <rect x="11" y="12" width="26" height="24" rx="4" />
        <path d="M11 19h26M19.5 19v17M28 19v17" />
        <rect
          x="28.5"
          y="27.5"
          width="7"
          height="7"
          rx="1.5"
          fill={e}
          stroke="none"
        />
      </>
    ),
    eye: (e) => (
      <>
        <path d="M9 24s5.5-9 15-9 15 9 15 9-5.5 9-15 9-15-9-15-9z" />
        <circle cx="24" cy="24" r="4.5" fill={e} stroke="none" />
      </>
    ),
    payroll: (e) => (
      <>
        <path d="M14 11h20v26l-3.3-2.2-3.4 2.2-3.3-2.2-3.4 2.2-3.3-2.2L14 37z" />
        <path d="M19 18h10M19 23h10" />
        <path d="M19 29h5" stroke={e} />
      </>
    ),
    admin: (e) => (
      <>
        <path d="M10 16a3 3 0 0 1 3-3h7l3 3h12a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" />
        <path d="M18 26h12" stroke={e} />
      </>
    ),
    teacher: (e) => (
      <>
        <rect x="13" y="11" width="24" height="16" rx="3" />
        <path d="M18 17h9M18 21h6" stroke={e} />
        <circle cx="16" cy="32" r="3" />
        <path d="M11 39c0-3 2.2-4.5 5-4.5s5 1.5 5 4.5" />
      </>
    ),
    parent: (e) => (
      <>
        <circle cx="19" cy="16" r="4.5" />
        <path d="M11 36c0-6 3.6-9 8-9s8 3 8 9" />
        <circle cx="31" cy="23" r="3.2" fill={e} stroke="none" />
        <path d="M26 36c0-4 2.2-6 5-6s5 2 5 6" stroke={e} />
      </>
    ),
    gate: (e) => (
      <>
        <path d="M13 37V22a11 11 0 0 1 22 0v15" />
        <path d="M10 37h28" />
        <circle cx="24" cy="25" r="3" fill={e} stroke="none" />
      </>
    ),
    student: (e) => (
      <>
        <path d="M8 19l16-7 16 7-16 7z" />
        <path d="M15 22v7c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-7" />
        <path d="M40 19v8" stroke={e} />
      </>
    ),
  };
function c({
  name: e,
  accent: t = `purple`,
  size: n = 48,
  light: r = false,
  className: i = ``,
}) {
  let c = o[t] || t,
    l = `edu-ic-${e}-${r ? `l` : `d`}`;
  return (
    <svg
      className={`edu-ic ${i}`}
      width={n}
      height={n}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={l} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a3352" />
          <stop offset=".6" stopColor="#151a29" />
          <stop offset="1" stopColor="#1d1a33" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="14"
        fill={`url(#${l})`}
        stroke="rgba(143,136,255,.28)"
      />
      <g
        fill="none"
        stroke="#e9e7ff"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {s[e] ? s[e](c) : null}
      </g>
    </svg>
  );
}
export { i as n, c as t };
