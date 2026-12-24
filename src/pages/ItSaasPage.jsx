import { useNavigate as e, useNavigationType as i } from "react-router-dom";
import {
  getReact as t,
  toESM as n,
  jsxRuntime as o,
  LOGO as r,
  LOGO_FULL as s,
  MobileNav as Cmp_a,
  Footer as Cmp_c,
  getReactDom as l,
} from "../legacy/shim.jsx";
import { n as Cmp_u } from "./EduIcon.jsx";
import { t as Cmp_d } from "./CtaBand.jsx";
import {
  i as Cmp_f,
  n as Cmp_p,
  r as Cmp_m,
  t as Cmp_h,
} from "./IndustrySections.jsx";
import "./ItSaasPage.css";
var g = n(t(), 1),
  ee = l(),
  _ = 33,
  v = Math.cos(Math.PI / 6),
  te = 474.5,
  y = 101,
  b = (e, t, n = 0) => [te + (e - t) * v * _, y + (e + t) * 0.5 * _ - n * _],
  x = (e) => e.toFixed(1),
  S = (e, t = false) =>
    `M` + e.map((e) => `${x(e[0])} ${x(e[1])}`).join(`L`) + (t ? `Z` : ``),
  C = (e, t = false) =>
    S(
      e.map((e) => b(...e)),
      t,
    );
function ne(e, t, n, r, i, a = 6) {
  let o = [],
    s = (e, t, n) => {
      for (let r = 0; r <= a; r++) {
        let s = n + (Math.PI / 2) * (r / a);
        o.push([e + i * Math.cos(s), t + i * Math.sin(s)]);
      }
    };
  return (
    s(n - i, t + i, -Math.PI / 2),
    s(n - i, r - i, 0),
    s(e + i, r - i, Math.PI / 2),
    s(e + i, t + i, Math.PI),
    o
  );
}
var w = (e) => (t, n) => [t, n, e],
  re = (e) => (t, n) => [t, e, n],
  T = (e) => (t, n) => [e, t, n],
  E = (e, t, n, r, i, a, o) =>
    ne(e, t, n, r, i, o).map(([e, t]) => b(...a(e, t))),
  D = (e, t, n, r, i, a, o) => S(E(e, t, n, r, i, a, o), true),
  ie = (e, t, n, r, i = 32) =>
    Array.from(
      {
        length: i,
      },
      (a, o) => {
        let s = (o / i) * Math.PI * 2;
        return b(...r(e + n * Math.cos(s), t + n * Math.sin(s)));
      },
    );
function ae(e) {
  let t = 0,
    n = 0;
  e.forEach((r, i) => {
    (r[0] < e[t][0] && (t = i), r[0] > e[n][0] && (n = i));
  });
  let r = (t, n, r) => {
      let i = [],
        a = t;
      for (; i.push(e[a]), a !== n;) a = (a + r + e.length) % e.length;
      return i;
    },
    i = r(t, n, 1),
    a = r(t, n, -1),
    o = (e) => Math.max(...e.map((e) => e[1]));
  return o(i) >= o(a) ? i : a;
}
function oe(e, t) {
  let n = ae(t),
    r = e.reduce((e, t) => (t[0] < e[0] ? t : e)),
    i = e.reduce((e, t) => (t[0] > e[0] ? t : e));
  return S([r, ...n, i]);
}
function O(e, t, n, r, i, a, o = 0.3) {
  return {
    base: C([
      [e, r, i],
      [t, r, i],
      [t, n, i],
    ]),
    v: [
      C([
        [e, r, i],
        [e, r, a],
      ]),
      C([
        [t, r, i],
        [t, r, a],
      ]),
      C([
        [t, n, i],
        [t, n, a],
      ]),
    ],
    top: D(e, n, t, r, o, w(a), 4),
    front: C(
      [
        [e, r, i],
        [t, r, i],
        [t, r, a],
        [e, r, a],
      ],
      true,
    ),
    side: C(
      [
        [t, n, i],
        [t, r, i],
        [t, r, a],
        [t, n, a],
      ],
      true,
    ),
  };
}
var se = (e, t, n) =>
    `M${x(e - n)} ${x(t)}a${n} ${n} 0 1 0 ${2 * n} 0a${n} ${n} 0 1 0 ${-2 * n} 0`,
  ce = E(0, 0, 20, 13, 2, w(0), 8),
  le = E(0, 0, 20, 13, 2, w(-1), 8),
  k = S(ce, true),
  ue = oe(ce, le),
  A = S(le, true),
  j = O(1.2, 18.8, 0.9, 1.2, 0, 3.6, 0.12),
  de = O(0.9, 1.2, 1.2, 5.4, 0, 3.6, 0.12),
  M = D(2.4, 1.6, 16.4, 2.95, 0.32, re(1.2), 3),
  fe = D(1.9, 1.6, 4.9, 2.95, 0.32, T(1.2), 3),
  N = [7.1, 11.8].map((e) =>
    C([
      [e, 1.2, 1.6],
      [e, 1.2, 2.95],
    ]),
  ),
  P = [
    [2.6, 3.8],
    [5.2, 6.4],
    [7.8, 9],
  ],
  pe = P.map(([e, t]) => O(3.2, 10, e, t, 0.95, 1.1, 0.2)),
  me = P.flatMap(([, e]) =>
    [3.45, 9.75].map((t) =>
      C([
        [t, e - 0.15, 0],
        [t, e - 0.15, 0.95],
      ]),
    ),
  ),
  F = [
    [3.8, 5.2],
    [6, 7.4],
    [8.2, 9.6],
  ],
  I = P.flatMap(([e], t) =>
    F.filter((e, n) => t !== 2 || n !== 2).map(([t, n]) =>
      D(t, 1.25, n, 2.1, 0.14, re(e + 0.4), 3),
    ),
  ),
  he = D(8.2, 1.25, 9.6, 2.1, 0.14, re(8.2), 3),
  ge = C([
    [8.55, 8.2, 1.55],
    [9.25, 8.2, 1.55],
  ]),
  _e = E(12, 7.4, 16.5, 11, 1.2, w(2.2), 8),
  ve = E(12, 7.4, 16.5, 11, 1.2, w(0), 8),
  ye = S(_e, true),
  be = oe(_e, ve),
  xe = S(ve, true),
  L = ie(14.25, 9.2, 0.85, w(0.8), 24),
  Se = ie(14.25, 9.2, 0.85, w(0.66), 24),
  Ce = S(L, true),
  we = oe(L, Se),
  Te = [
    O(17.2, 18.5, 1.5, 2.8, 0, 3.2, 0.15),
    O(17.2, 18.5, 3, 4.3, 0, 3.2, 0.15),
  ],
  Ee = [0.6, 1, 1.4].map((e) =>
    C([
      [17.45, 2.8, e],
      [18.25, 2.8, e],
    ]),
  ),
  De = D(3.25, 0.7, 4.05, 2.6, 0.18, T(18.5), 3),
  Oe = [2.15, 1.65, 1.15].map((e) =>
    C([
      [18.5, 3.45, e],
      [18.5, 3.85, e],
    ]),
  ),
  ke = [
    O(3.6, 4.15, 10.3, 11.9, 0, 1.35, 0.15),
    O(5.95, 6.5, 10.3, 11.9, 0, 1.35, 0.15),
  ],
  Ae = [
    [4.2, 5],
    [5.1, 5.9],
  ].map(([e, t]) => D(e, 0.5, t, 1.15, 0.18, re(11.1), 3)),
  je = D(3.68, 10.7, 4.07, 11.5, 0.1, w(1.36), 3),
  Me = [
    [2.2, 11.6, 0.95],
    [17.6, 6.6, 0.9],
    [10.9, 11.9, 0.8],
  ],
  Ne = Me.map(([e, t, n]) => {
    let [r, i] = b(e, t, 0),
      a = 17 * n,
      o = i - 20 * n - a;
    return `M${x(r)} ${x(i)}V${x(i - 20 * n)}` + se(r, o, a);
  }),
  Pe = Me.map(([e, t, n]) => {
    let [r, i] = b(e, t, 0),
      a = 17 * n;
    return se(r, i - 20 * n - a, a);
  }),
  Fe = Me.map(([e, t]) => S(ie(e, t, 0.5, w(0.01), 20), true)),
  Ie = (e) => e.map((e) => Math.round(e)),
  Le = [Ie(b(8.9, 8.2, 1.68)), Ie(b(3.88, 11.1, 1.5)), Ie(b(18.5, 3.65, 1.7))],
  Re = Ie(b(10, 6, 1.2)),
  ze = [74, 384],
  Be = Ie(b(5, 9.8, 0)),
  Ve = Ie(b(16.9, 6.6, 0)),
  He = [ze, Le[1], Be, Le[0], Ve, Le[2]],
  Ue = [3, 1, 5],
  R = o(),
  z = [`#ff6b4a`, `#6c63ff`, `#d7ff5f`],
  We = [`#ffb7a6`, `#c9c5ff`, `#f1ffc4`],
  Ge = `#ec5a2a`,
  Ke = `#2338e6`,
  B = [
    {
      x: 91,
      y: 31,
      r: 30,
      c: Ge,
      pop: 0.08,
    },
    {
      x: 167,
      y: 46,
      r: 33,
      c: Ke,
      pop: 0.42,
    },
    {
      x: 168,
      y: 112,
      r: 17,
      c: Ke,
      pop: 0.58,
    },
    {
      x: 64,
      y: 125,
      r: 62.5,
      c: Ge,
      pop: 0.22,
    },
  ],
  qe = {
    x: 128,
    y: 72,
    r: 17,
  },
  Je = (e) => [
    parseInt(e.slice(1, 3), 16),
    parseInt(e.slice(3, 5), 16),
    parseInt(e.slice(5, 7), 16),
  ],
  Ye = (e, t, n) => {
    let r = Je(e),
      i = Je(t);
    return `rgb(${r.map((e, t) => Math.round(e + (i[t] - e) * n)).join(`,`)})`;
  },
  V = {
    x: 10,
    y: 22,
    w: 1110,
    h: 690,
  },
  Xe = j,
  Ze = de,
  H = [
    [
      Ze.base,
      ...Ze.v,
      Ze.top,
      Xe.base,
      ...Xe.v,
      Xe.top,
      fe,
      M,
      ...N,
      ...pe.flatMap((e) => [e.base, ...e.v, e.top]),
      ...me,
      ...I,
      ge,
      he,
    ],
    [k, ue, ...Ne, ...ke.flatMap((e) => [e.base, ...e.v, e.top]), ...Ae, je],
    [
      ye,
      be,
      Ce,
      we,
      ...Te.flatMap((e) => [e.base, ...e.v, e.top]),
      ...Ee,
      ...Oe,
      De,
    ],
  ],
  Qe = H[0].length,
  $e = H[1].length,
  et = H[2].length,
  tt = [
    H[0].map((e, t) => (t >= Qe - 2 ? `ch-attwin` : ``)),
    H[1].map((e, t) => (t >= $e - 3 ? `ch-gateline` : ``)),
    H[2].map((e, t) =>
      t === et - 1 ? `ch-salwin` : t >= et - 4 ? `ch-salrow` : ``,
    ),
  ],
  U = Le,
  [W, G, K] = U,
  nt = [
    `M${W[0] + 18} ${W[1] - 13}L${W[0] + 112} ${W[1] - 80}`,
    `M${G[0]} ${G[1] - 30}V${G[1] - 92}`,
    `M${K[0]} ${K[1] + 26}V${K[1] + 168}`,
  ],
  rt = [
    {
      x: W[0] + 118,
      y: W[1] - 80,
      cls: `ch-lab-r`,
    },
    {
      x: G[0],
      y: G[1] - 98,
      cls: `ch-lab-t`,
    },
    {
      x: K[0],
      y: K[1] + 174,
      cls: `ch-lab-b`,
    },
  ],
  q = ze,
  it = He,
  J = [
    {
      name: `Attendance`,
      title: `Office attendance`,
      body: `Staff check in when they arrive, at any of your offices.`,
      kind: `shift`,
    },
    {
      name: `Entry`,
      title: `Office entry`,
      body: `Staff IDs open the doors each person needs, and stop when they leave.`,
      kind: `gate`,
    },
    {
      name: `Records`,
      title: `Employee records`,
      body: `Joining, role changes and leaving update one record. Access stops when someone leaves.`,
      kind: `life`,
    },
  ],
  at = [
    {
      x: W[0] - 30,
      y: W[1] + 22,
      cls: `ch-card-bl`,
    },
    {
      x: G[0] + 38,
      y: G[1] + 24,
      cls: `ch-card-r`,
    },
    {
      x: K[0] - 38,
      y: K[1],
      cls: `ch-card-l`,
    },
  ],
  ot = 1.35,
  st = [1.35, 2],
  ct = 1.7,
  lt = 3.2,
  Y = 3.7,
  ut = 1.9,
  dt = (e, t, n, r) =>
    Array.from(
      {
        length: e,
      },
      (i, a) => {
        let o = t + ((n - t - r) * a) / Math.max(1, e - 1);
        return [o, o + r];
      },
    ),
  ft = [
    [...dt(Qe - 2, 0.3, 1.5, 0.34), [1.35, 1.55], [1.4, 1.65]],
    [[0, 0.95], [0.25, 1], ...dt($e - 3, 0.55, 1.45, 0.34), [1.3, 1.6]],
    [...dt(et - 1, 0.6, 1.45, 0.34), [1.35, 1.65]],
  ].map((e) => e.map(([e, t]) => [e * ut, t * ut])),
  pt = [[Qe - 1], [$e - 1], [0, et - 1]],
  mt = pt.map((e, t) => Y + ft[t][e[0]][0]),
  ht = pt.map((e, t) => Y + ft[t][e[e.length - 1]][1]),
  gt = [3.4000000000000004, 3.3000000000000003, 3.5],
  _t = [5.98, 7.595],
  vt = 0.7,
  yt = [7.694999999999999, 8.645],
  bt = 3.8,
  xt = 7.295,
  St = 7.795,
  Ct = 8.495,
  wt = 0.8,
  Tt = (e) => (e < 0 ? 0 : e > 1 ? 1 : e),
  X = (e, t, n) => Tt((e - t) / (n - t)),
  Z = (e, t, n) => e + (t - e) * n,
  Q = (e) => 1 - (1 - e) ** 3,
  $ = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  Et = (e) => -(Math.cos(Math.PI * e) - 1) / 2,
  Dt = (e) => (e <= 0 ? 0 : 1 - Math.exp(-7 * e) * Math.cos(10 * e)),
  Ot = (e, t) => {
    let n = [],
      r = 0;
    for (let t = 1; t < e.length; t++) {
      let i = Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
      (n.push(i), (r += i));
    }
    let i = Tt(t) * r;
    for (let t = 0; t < n.length; t++) {
      if (i <= n[t]) {
        let r = i / n[t];
        return [Z(e[t][0], e[t + 1][0], r), Z(e[t][1], e[t + 1][1], r)];
      }
      i -= n[t];
    }
    return e[e.length - 1];
  },
  kt = (() => {
    let e = 0,
      t = [0];
    for (let n = 1; n < it.length; n++)
      ((e += Math.hypot(it[n][0] - it[n - 1][0], it[n][1] - it[n - 1][1])),
        t.push(e));
    return t.map((t) => t / e);
  })(),
  At = Ue,
  jt = (e, t) => ({
    left: `${((e - V.x) / V.w) * 100}%`,
    top: `${((t - V.y) / V.h) * 100}%`,
  });
function Mt({ kind: e, color: t }) {
  return e === `shift` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>Office 2 · Desk 14</span>
      <span className="ch-dim">09:12</span>
      <b
        style={{
          color: t,
        }}
      >
        In ✓
      </b>
    </div>
  ) : e === `gate` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>Main gate</span>
      <span className="ch-dim">09:10</span>
      <b
        style={{
          color: t,
        }}
      >
        Allowed ✓
      </b>
    </div>
  ) : (
    <div className="ch-mini ch-mini-periods">
      <span
        className="on"
        style={{
          "--d": `0ms`,
        }}
      >
        Joined
      </span>
      <span
        className="on"
        style={{
          "--d": `120ms`,
        }}
      >
        Active
      </span>
      <span
        style={{
          color: t,
        }}
      >
        Left
      </span>
    </div>
  );
}
var Nt = new Set(),
  Pt = 3.5;
function Ft({
  category: e = `By industry`,
  title: t = `IT / SaaS`,
  labelTarget: n = `.ed-eyebrow`,
  storageKey: i = `bubbl-intro-itsaas`,
}) {
  let a = g.useRef(null),
    o = g.useRef(null),
    s = g.useRef(null),
    c = g.useRef(() => {}),
    [l, u] = g.useState(true),
    [d, f] = g.useState(false),
    [p, m] = g.useState(-1),
    [h, _] = g.useState(false),
    v = g.useRef(0),
    [te] = g.useState(() => Nt.has(i));
  (g.useEffect(() => _(true), []),
    g.useEffect(() => {
      if (!h) return;
      let e = a.current,
        t = o.current,
        r = s.current;
      if (!e || !t) return;
      let l = e.closest(`section`) || document.body,
        d = new URLSearchParams(window.location.search).has(`intro`),
        p = !d && window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        m = (e) => t.querySelector(e),
        g = (e) => Array.from(t.querySelectorAll(e)),
        ee = H.map((e, t) => {
          let n = g(`[data-pen="${t}"]`),
            r = [],
            i = 0;
          return (
            n.forEach((e, t) => {
              let a = e.getTotalLength();
              if (
                ((e.style.strokeDasharray = `${a} ${a + 2}`),
                (e.style.strokeDashoffset = `${a}`),
                (e.style.visibility = `hidden`),
                t > 0)
              ) {
                let o = n[t - 1].getPointAtLength(r[t - 1].len),
                  s = e.getPointAtLength(0),
                  c = Math.hypot(s.x - o.x, s.y - o.y);
                (r.push({
                  el: e,
                  len: a,
                  jump: c,
                  from: [o.x, o.y],
                  to: [s.x, s.y],
                  start: i + c,
                }),
                  (i += c + a));
              } else
                (r.push({
                  el: e,
                  len: a,
                  jump: 0,
                  start: 0,
                }),
                  (i += a));
            }),
            {
              parts: r,
              total: i,
            }
          );
        }),
        _ = [0, 1, 2].map((e) => m(`[data-head="${e}"]`)),
        v = g(`[data-lead]`).map((e) => {
          let t = e.getTotalLength() || 0.01;
          return (
            (e.style.strokeDasharray = `${t} ${t + 2}`),
            (e.style.strokeDashoffset = `${t}`),
            (e.style.visibility = `hidden`),
            {
              el: e,
              l: t,
            }
          );
        }),
        y = g(`[data-pulse]`),
        b = g(`[data-hit]`),
        x = m(`[data-card]`),
        S = m(`[data-fills]`),
        C = Array.from(e.querySelectorAll(`[data-label]`)),
        ne = r ? r.querySelector(`svg`) : null,
        w = r ? r.querySelector(`[data-logo]`) : null,
        re = r ? Array.from(r.querySelectorAll(`[data-lg]`)) : [],
        T = r ? Array.from(r.querySelectorAll(`[data-lt]`)) : [],
        E = r ? r.querySelector(`[data-lbridge]`) : null,
        D = r ? r.querySelector(`[data-lglow]`) : null,
        ie = r ? r.querySelector(`[data-limg]`) : null,
        ae = r ? r.querySelector(`[data-ltg]`) : null,
        oe = r
          ? [0, 1, 2, 3].map((e) => ({
              g: r.querySelector(`[data-ob="${e}"]`),
              c: r.querySelector(`[data-obc="${e}"]`),
              hl: r.querySelector(`[data-obh="${e}"]`),
              glow: r.querySelector(`[data-obg="${e}"]`),
              tail: r.querySelector(`[data-obt="${e}"]`),
              stop: r.querySelector(`[data-obs="${e}"]`),
              prev: null,
            }))
          : [],
        O = r ? Array.from(r.querySelectorAll(`[data-ring]`)) : [],
        se = r ? r.querySelector(`.ch-title`) : null,
        ce = r ? r.querySelector(`.ch-title-eye`) : null,
        le = r ? r.querySelector(`.ch-title-main`) : null,
        k = r ? r.querySelector(`.ch-skip`) : null,
        ue = r ? r.querySelector(`[data-skipring]`) : null;
      l.classList.add(`ch-host`, `ch-on`);
      let A = {
          label: false,
          copy: false,
          nav: false,
          ready: false,
        },
        j = (e, t) => {
          A[e] || ((A[e] = true), l.classList.add(t));
        },
        de = performance.now(),
        M = null,
        fe = wt,
        N = false,
        P = 0,
        pe = -1,
        me = true,
        F = 0,
        I = 0;
      ((N = !d && !p && te), Nt.add(i));
      let he = (e) => {
          if (p) return 38.495;
          if (!M) return N ? e + Pt : e;
          let t = Tt((e - M.r) / fe);
          return t < 1
            ? M.t + (Ct - M.t) * (N ? Q(t) : $(t))
            : Ct + (e - M.r - fe);
        },
        ge = 0,
        _e = 0,
        ve = () => {
          !M &&
            ge < 8.194999999999999 &&
            ((M = {
              r: _e,
              t: ge,
            }),
            (fe = wt));
        };
      c.current = ve;
      let ye = (e) => {
          [`ArrowDown`, `PageDown`, ` `, `End`, `Escape`].includes(e.key) &&
            ve();
        },
        be = () => ve();
      (window.addEventListener(`wheel`, be, {
        passive: true,
      }),
        window.addEventListener(`touchmove`, be, {
          passive: true,
        }),
        window.addEventListener(`keydown`, ye));
      let xe = new IntersectionObserver(
        (e) => {
          ((me = e[0].isIntersecting),
            me && !P && (P = requestAnimationFrame(Se)));
        },
        {
          threshold: 0,
        },
      );
      xe.observe(e);
      let L = (e, t, n) => e && e.setAttribute(t, n);
      function Se(e) {
        P = 0;
        let i = (e - de) / 1e3,
          a = he(i);
        ((ge = a), (_e = i));
        let o = pe < 0 ? 1 / 60 : Math.max(1 / 240, (e - pe) / 1e3);
        ((pe = e),
          N &&
            (j(`label`, `ch-ph-label`),
            j(`nav`, `ch-ph-nav`),
            a >= 3.8 && j(`copy`, `ch-ph-copy`)),
          a >= bt && j(`label`, `ch-ph-label`),
          a >= xt && j(`copy`, `ch-ph-copy`),
          a >= St && j(`nav`, `ch-ph-nav`),
          a >= Ct &&
            !A.ready &&
            ((A.ready = true), f(true), setTimeout(() => u(false), 50)));
        let s = (e, t, n) => {
          let r = ee[e].parts[t],
            i = r.el.getPointAtLength(r.len * n);
          return [i.x, i.y];
        };
        (H.forEach((e, n) => {
          ee[n].parts.forEach((e, t) => {
            let r = Et(X(a, Y + ft[n][t][0], Y + ft[n][t][1]));
            ((e.el.style.strokeDashoffset = `${(e.len * (1 - r)).toFixed(2)}`),
              (e.el.style.visibility = r > 0.001 ? `visible` : `hidden`));
          });
          let r = _[n];
          if (a < mt[n]) {
            r.style.opacity = `0`;
            return;
          }
          let i,
            o,
            c = 11,
            l = pt[n];
          if (a < ht[n])
            for (let e = 0; e < l.length; e++) {
              let [t, r] = ft[n][l[e]];
              if (a <= Y + r) {
                if (a >= Y + t) [i, o] = s(n, l[e], Et(X(a, Y + t, Y + r)));
                else {
                  let r = Y + ft[n][l[e - 1]][1],
                    c = $(X(a, r, Y + t)),
                    u = s(n, l[e - 1], 1),
                    d = s(n, l[e], 0);
                  ((i = Z(u[0], d[0], c)), (o = Z(u[1], d[1], c)));
                }
                break;
              }
            }
          else {
            let e = $(X(a, ht[n], ht[n] + vt)),
              t = s(n, l[l.length - 1], 1);
            ((i = Z(t[0], U[n][0], e)),
              (o = Z(t[1], U[n][1], e)),
              (c = Z(11, 15, e)));
          }
          ((r.style.opacity = N ? `${$(X(a, mt[n], mt[n] + 0.35))}` : `1`),
            L(
              r,
              `transform`,
              `translate(${i.toFixed(2)} ${o.toFixed(2)}) scale(${(c / 15).toFixed(3)})`,
            ));
          let u = ht[n] + vt;
          if (a > u + 0.05) {
            let e = Q(X(a, u + 0.05, u + 0.4));
            ((v[n].el.style.strokeDashoffset = `${v[n].l * (1 - e)}`),
              (v[n].el.style.visibility = e > 0.001 ? `visible` : `hidden`));
          }
          a > u + 0.2 &&
            !C[n].dataset.in &&
            ((C[n].dataset.in = `1`),
            t.querySelector(`[data-hot="${n}"]`).setAttribute(`data-in`, `1`));
        }),
          (S.style.opacity = `${Q(X(a, _t[0], _t[1]))}`),
          (x.style.opacity = `${Q(X(a, 4.3, 5.1))}`));
        let c = -1;
        if (a >= yt[0] && a < yt[1] + 0.2) c = (a - yt[0]) / (yt[1] - yt[0]);
        else if (!p && a > 9) {
          let e = (a - 9) % 6.5;
          e < 1.1 && (c = e / 0.9);
        }
        if (
          (y.forEach((e, t) => {
            let n = c - t * 0.03;
            if (c < 0 || n < 0 || n > 1) {
              e.style.opacity = `0`;
              return;
            }
            let [r, i] = Ot(it, n);
            (L(e, `cx`, r.toFixed(1)),
              L(e, `cy`, i.toFixed(1)),
              (e.style.opacity = `${(1 - t / y.length) * (1 - X(c, 1, 1.25))}`));
          }),
          b.forEach((e, t) => {
            let n = kt[At[t]],
              r = c < 0 ? 0 : X(c, n, n + 0.4);
            r <= 0 || r >= 1
              ? (e.style.opacity = `0`)
              : (L(e, `r`, (16 + 44 * Q(r)).toFixed(1)),
                (e.style.opacity = `${(1 - r) * 0.8}`));
          }),
          r && ne && a < 8.594999999999999)
        ) {
          (F !== innerWidth || I !== innerHeight) &&
            ((F = innerWidth),
            (I = innerHeight),
            ne.setAttribute(`viewBox`, `0 0 ${F} ${I}`));
          let e = F < 700,
            s = l.getBoundingClientRect(),
            c = Math.max(0, s.top),
            u = Math.min(I, s.bottom),
            d = Math.max(240, u - c);
          r.style.clipPath = `inset(${c.toFixed(0)}px 0 ${Math.max(0, I - u).toFixed(0)}px 0)`;
          let f = e
            ? Math.max(0.7, Math.min(1, F / 430))
            : Math.max(0.6, Math.min(1.25, Math.min(F / 1440, d / 800)));
          k && (k.style.top = `${(u - (e ? 64 : 72)).toFixed(0)}px`);
          let p = t.getScreenCTM(),
            m = p ? p.a : 1,
            h = (e, t) =>
              p ? [p.a * e + p.c * t + p.e, p.b * e + p.d * t + p.f] : [e, t],
            g = [F / 2, c + d * 0.5],
            _ = [F / 2, c + d * 0.5 - (e ? 92 : 118) * f],
            v = $(X(a, st[0], st[1])),
            te = Z((e ? 0.58 : 0.66) * f, (e ? 0.4 : 0.44) * f, v),
            y = 1 + 0.035 * Math.sin(Math.PI * X(a, 0.95, ot)),
            b = [
              Z(g[0], _[0], v),
              Z(g[1], _[1], v) +
                (a > st[1] ? Math.sin((a - st[1]) * 2.6) * 2.5 * f : 0),
            ],
            x = (e) => [
              b[0] + (B[e].x - 100) * te * y,
              b[1] + (B[e].y - 95) * te * y,
            ];
          if (a < 3.5500000000000003 && !N) {
            ((w.style.opacity = `1`),
              B.forEach((e, t) => {
                let n = Dt(a - e.pop),
                  r =
                    t === 1 || t === 2
                      ? (1 - Q(X(a, e.pop, e.pop + 0.6))) * 26
                      : 0,
                  i = e.r * Tt(n) * (n > 1 ? n : 1);
                [re[t], T[t]].forEach((t) => {
                  (L(t, `cx`, (e.x - 100 + r).toFixed(2)),
                    L(t, `cy`, (e.y - 95 - r * 0.4).toFixed(2)),
                    L(t, `r`, Math.max(0.01, i).toFixed(2)));
                });
              }));
            let e = Q(X(a, 0.72, 1.12));
            (L(E, `r`, (qe.r * e).toFixed(2)),
              L(
                w,
                `transform`,
                `translate(${b[0].toFixed(1)} ${b[1].toFixed(1)}) scale(${(te * y).toFixed(4)})`,
              ),
              (D.style.opacity = `${0.55 * X(a, 0.2, 0.9)}`));
            let t = Q(X(a, 0.95, 1.3)),
              n = 1 - Q(X(a, lt, 3.5500000000000003));
            ((ie.style.opacity = `${t * n}`),
              (w.style.opacity = `${n}`),
              (ae.style.opacity = `${1 - t}`));
          } else w.style.opacity = `0`;
          for (let e = 0; e < 4; e++) {
            let t = oe[e];
            if (a < lt || (e < 3 && a >= mt[e]) || (e === 3 && a > 5.35)) {
              ((t.g.style.opacity = `0`), (t.prev = null));
              continue;
            }
            let n = x(e),
              r = B[e].r * te,
              i,
              s,
              c,
              l,
              u = 1;
            if (e < 3) {
              let t = $(X(a, gt[e], mt[e])),
                o = ee[e].parts[pt[e][0]].el.getPointAtLength(0),
                [u, d] = h(o.x, o.y),
                p = u - n[0],
                g = d - n[1],
                _ = Math.hypot(p, g) || 1,
                v = Math.sin(Math.PI * t) * (e - 1) * 120 * f;
              ((i = Z(n[0], u, t) - (g / _) * v),
                (s = Z(n[1], d, t) + (p / _) * v),
                (c = Z(r, 11 * m, t)),
                (l = Ye(B[e].c, z[e], $(X(a, gt[e], mt[e])))));
            } else {
              let e = $(X(a, 3.25, 4.7)),
                [t, o] = h(Re[0], Re[1]);
              ((i = Z(n[0], t, e)),
                (s = Z(n[1], o, e)),
                (c = Z(r, 120 * m, $(X(a, 3.5, 5.300000000000001)))),
                (l = Ye(Ge, `#6c63ff`, $(X(a, 3.4000000000000004, 4.7)))),
                (u = 1 - $(X(a, 4.1000000000000005, 5.300000000000001))));
            }
            if (
              (N && (u = 0),
              (t.g.style.opacity = `${u}`),
              L(t.c, `cx`, i.toFixed(1)),
              L(t.c, `cy`, s.toFixed(1)),
              L(t.c, `r`, Math.max(0.1, c).toFixed(2)),
              L(t.c, `fill`, l),
              L(t.hl, `cx`, i.toFixed(1)),
              L(t.hl, `cy`, s.toFixed(1)),
              L(t.hl, `r`, Math.max(0.1, c).toFixed(2)),
              L(t.glow, `cx`, i.toFixed(1)),
              L(t.glow, `cy`, s.toFixed(1)),
              L(t.glow, `r`, Math.max(0.1, c * 2.2).toFixed(2)),
              L(t.stop, `stop-color`, l),
              e === 3)
            ) {
              let e = `${1 - Q(X(a, 3.3000000000000003, 3.8000000000000003))}`;
              ((t.c.style.opacity = e), (t.hl.style.opacity = e));
            }
            let d = 0,
              p = 0;
            if (t.prev && e < 3) {
              let e = i - t.prev[0],
                n = s - t.prev[1],
                r = ((1 / 60) * Math.hypot(e, n)) / o;
              r > 5 &&
                ((d = Math.min(220 * f, r * 2)),
                (p = (Math.atan2(n, e) * 180) / Math.PI));
            }
            ((t.prev = [i, s]),
              d > 0
                ? ((t.tail.style.opacity = `1`),
                  L(t.tail, `x`, (-d).toFixed(1)),
                  L(t.tail, `y`, (-c).toFixed(1)),
                  L(t.tail, `width`, d.toFixed(1)),
                  L(t.tail, `height`, (2 * c).toFixed(1)),
                  L(t.tail, `rx`, c.toFixed(1)),
                  L(
                    t.tail,
                    `transform`,
                    `translate(${i.toFixed(1)} ${s.toFixed(1)}) rotate(${p.toFixed(1)})`,
                  ))
                : (t.tail.style.opacity = `0`));
          }
          let [S, C] = h(Re[0], Re[1]),
            A = [
              [1.1500000000000001, b[0], b[1], 130, `#f7f7f2`, 0.8],
              [lt, b[0], b[1], 80, `#f7f7f2`, 0.55],
              [4.5, S, C, (240 * m) / f, `#6c63ff`, 1.6],
            ];
          if (
            (O.forEach((e, t) => {
              let [n, r, i, o, s, c] = A[t],
                l = X(a, n, n + c);
              N || l <= 0 || l >= 1
                ? (e.style.opacity = `0`)
                : (L(e, `cx`, r.toFixed(1)),
                  L(e, `cy`, i.toFixed(1)),
                  L(e, `r`, (10 + o * f * Q(l)).toFixed(1)),
                  L(e, `stroke`, s),
                  (e.style.opacity = `${(1 - l) * 0.5}`));
            }),
            se)
          ) {
            let t = se.offsetWidth,
              r = ce.offsetHeight,
              i = F / 2 - t / 2,
              o = _[1] + (e ? 62 : 82) * f,
              s = $(X(a, lt, 3.9000000000000004)),
              c = i,
              u = o,
              d = 1,
              p =
                l.querySelector(n) ||
                l.querySelector(`.ed-crumbs [aria-current]`) ||
                l.querySelector(`.ed-eyebrow`);
            if (p && s > 0) {
              let e = p.getBoundingClientRect(),
                t = le.offsetHeight || 1,
                n = Math.max(0.08, Math.min(1, (e.height * 1.35) / t));
              ((c = Z(i, e.left, s)),
                (u = Z(o, e.top - r * n, s)),
                (d = Z(1, n, s)));
            }
            se.style.transform = `translate(${c.toFixed(1)}px, ${u.toFixed(1)}px) scale(${d.toFixed(4)})`;
            let m = Q(X(a, 1.8199999999999998, 2.55));
            ((le.style.transform = `translateY(${((1 - m) * 105).toFixed(1)}%)`),
              (ce.style.transform = `translateY(${((1 - Q(X(a, ct, 2.3))) * 12).toFixed(1)}px)`),
              (ce.style.opacity = `${X(a, ct, 2.15) * (1 - X(a, lt, 3.4000000000000004))}`),
              (se.style.opacity = N
                ? `0`
                : `${a >= ct ? 1 - X(a, 3.6999999999999997, 4) : 0}`));
          }
          if (k) {
            let e =
              Math.min(X(a, 0.3, 0.6), 1 - X(a, 6.795, 7.194999999999999)) *
              (M ? 1 - X(i, M.r, M.r + 0.2) : 1);
            ((k.style.opacity = `${N ? 0 : e}`),
              (k.style.pointerEvents = e > 0.5 && !N ? `auto` : `none`),
              ue &&
                (ue.style.strokeDashoffset = `${(69.1 * (1 - Tt(a / 7.194999999999999))).toFixed(1)}`));
          }
        }
        !p && me && (P = requestAnimationFrame(Se));
      }
      return (
        p ? Se(performance.now()) : (P = requestAnimationFrame(Se)),
        () => {
          (cancelAnimationFrame(P),
            xe.disconnect(),
            window.removeEventListener(`wheel`, be),
            window.removeEventListener(`touchmove`, be),
            window.removeEventListener(`keydown`, ye),
            l.classList.remove(
              `ch-host`,
              `ch-on`,
              `ch-ph-label`,
              `ch-ph-copy`,
              `ch-ph-nav`,
            ));
        }
      );
    }, [h]),
    g.useEffect(() => {
      if (
        !d ||
        window.matchMedia(`(hover: hover) and (pointer: fine)`).matches ||
        window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      )
        return;
      let e = 0,
        t = setInterval(() => {
          Date.now() - v.current < 8e3 || m([1, 0, 2][e++ % 3]);
        }, 3400);
      return () => clearInterval(t);
    }, [d]));
  let y = g.useRef(0),
    b = (e) => {
      (clearTimeout(y.current), m(e));
    },
    x = () => {
      (clearTimeout(y.current), (y.current = setTimeout(() => m(-1), 160)));
    };
  g.useEffect(() => () => clearTimeout(y.current), []);
  let S = (e) => {
      ((v.current = Date.now()), clearTimeout(y.current), m(e));
    },
    C = (e) => ({
      onPointerEnter: (t) => {
        t.pointerType === `mouse` && b(e);
      },
      onPointerLeave: (e) => {
        e.pointerType === `mouse` && x();
      },
      onClick: () => S(e),
    }),
    ne = (e) => ({
      tabIndex: d ? 0 : -1,
      role: `button`,
      "aria-label": `${J[e].title}: ${J[e].body}`,
      "aria-pressed": p === e,
      ...C(e),
      onFocus: (t) => {
        t.target.matches && t.target.matches(`:focus-visible`) && b(e);
      },
      onBlur: () => x(),
      onKeyDown: (t) => {
        ((t.key === `Enter` || t.key === ` `) && (t.preventDefault(), S(e)),
          t.key === `Escape` && m(-1));
      },
    }),
    w = (e) => {
      let t = a.current;
      if (!t || !d || e.pointerType !== `mouse`) return;
      let n = t.getBoundingClientRect();
      (t.style.setProperty(
        `--mx`,
        (((e.clientX - n.left) / n.width) * 2 - 1).toFixed(3),
      ),
        t.style.setProperty(
          `--my`,
          (((e.clientY - n.top) / n.height) * 2 - 1).toFixed(3),
        ));
    },
    re = () => {
      let e = a.current;
      e && (e.style.setProperty(`--mx`, `0`), e.style.setProperty(`--my`, `0`));
    },
    T = p >= 0 ? J[p] : null;
  return (
    <>
      <div
        ref={a}
        className={`ch-stage fh-stage ih-stage${d ? ` is-ready` : ``}`}
        data-active={p}
        onPointerMove={w}
        onPointerLeave={re}
      >
        <div className="ch-aura" />
        <div className="ch-tilt">
          <svg
            ref={o}
            className="ch-svg"
            viewBox={`${V.x} ${V.y} ${V.w} ${V.h}`}
            role="img"
            aria-label="An open-plan tech office in rounded isometric line art on a glass base: desk rows with monitors, a glass meeting pod, server racks and speed gates at the entrance. Three Bubbl hotspots: attendance at the hot-desk check-in screen, office entry at the speed gate reader, employee records on the server rack panel."
          >
            <defs>
              {z.map((e, t) => (
                <>
                  <radialGradient id={`chab${t}`} cx="34%" cy="30%" r="78%">
                    <stop offset="0%" stopColor={We[t]} />
                    <stop offset="45%" stopColor={e} />
                    <stop offset="100%" stopColor={e} stopOpacity="0.9" />
                  </radialGradient>
                  <radialGradient id={`chag${t}`}>
                    <stop offset="0%" stopColor={e} stopOpacity="0.5" />
                    <stop offset="100%" stopColor={e} stopOpacity="0" />
                  </radialGradient>
                </>
              ))}
              <linearGradient id="fhRoof" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9d8fff" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#5b47e6" stopOpacity="0.32" />
              </linearGradient>
              <linearGradient id="fhPlinth" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6d57f2" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#3a2ba8" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="fhWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22224f" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#141633" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="fhWall2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a2a5e" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#191b3d" stopOpacity="0.7" />
              </linearGradient>
              <radialGradient id="ihLeaf" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#8c80ff" />
                <stop offset="100%" stopColor="#3f37a6" />
              </radialGradient>
              <radialGradient id="fhFloor" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8a7bff" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#8a7bff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g
              data-fills
              style={{
                opacity: 0,
              }}
            >
              <path d={A} fill="url(#fhPlinth)" />
              <path d={k} fill="#2a2468" />
              <ellipse
                cx={Re[0]}
                cy={Re[1] + 90}
                rx="360"
                ry="150"
                fill="url(#fhFloor)"
              />
              <path d={Xe.front} fill="url(#fhWall)" />
              <path d={Xe.top} fill="#2c2a66" />
              <path d={Ze.side} fill="url(#fhWall2)" />
              <path d={Ze.top} fill="#2c2a66" />
              <path d={M} fill="rgba(143,136,255,.2)" />
              <path d={fe} fill="rgba(143,136,255,.2)" />
              {Fe.map((e, t) => (
                <path key={`ps${t}`} d={e} fill="rgba(20,18,60,.55)" />
              ))}
              {pe.map((e, t) => (
                <g key={`dk${t}`}>
                  <path d={e.top} fill="#3a3482" />
                  <path d={e.front} fill="#2c2766" />
                  <path d={e.side} fill="#25205a" />
                </g>
              ))}
              {I.map((e, t) => (
                <path key={`mn${t}`} d={e} fill="#1c1b42" />
              ))}
              <path d={he} className="ch-attfill" />
              <path d={xe} fill="rgba(143,136,255,.12)" />
              <path d={ye} fill="rgba(143,136,255,.18)" />
              <path d={Ce} fill="#3a3482" />
              {Te.map((e, t) => (
                <g key={`rk${t}`}>
                  <path d={e.front} fill="url(#fhWall)" />
                  <path d={e.side} fill="url(#fhWall2)" />
                  <path d={e.top} fill="#25235a" />
                </g>
              ))}
              <path d={De} className="ch-salfill" />
              {ke.map((e, t) => (
                <g key={`gt${t}`}>
                  <path d={e.front} fill="#2c2766" />
                  <path d={e.side} fill="#25205a" />
                  <path d={e.top} fill="#3a3482" />
                </g>
              ))}
              {Ae.map((e, t) => (
                <path key={`fl${t}`} d={e} fill="rgba(143,136,255,.28)" />
              ))}
              <path d={je} fill="#6c63ff" />
              {Pe.map((e, t) => (
                <path key={`pf${t}`} d={e} fill="url(#ihLeaf)" />
              ))}
            </g>
            {H.map((e, t) =>
              e.map((e, n) => (
                <path
                  key={`${t}-${n}`}
                  data-pen={t}
                  className={`ch-line ch-p${t} ${tt[t][n] || ``}`}
                  d={e}
                />
              )),
            )}
            {nt.map((e, t) => (
              <path
                key={t}
                data-lead={t}
                className={`ch-lead ch-p${t}`}
                d={e}
                stroke={z[t]}
              />
            ))}
            <g
              data-card
              className="ch-idcard"
              style={{
                opacity: 0,
              }}
            >
              <rect
                x={q[0] - 38}
                y={q[1] - 24}
                width={76}
                height={48}
                rx={11}
              />
              <rect
                x={q[0] - 26}
                y={q[1] - 12}
                width={15}
                height={12}
                rx={3}
                className="ch-chip"
              />
              <path
                d={`M${q[0] - 3} ${q[1] - 6}H${q[0] + 26}M${q[0] - 26} ${q[1] + 10}H${q[0] + 26}`}
              />
            </g>
            {[0, 1, 2, 3, 4, 5, 6].map((e) => (
              <circle
                key={e}
                data-pulse
                r={8 - e}
                className="ch-pulse"
                style={{
                  opacity: 0,
                }}
              />
            ))}
            {[0, 1, 2].map((e) => (
              <circle
                key={e}
                data-hit
                cx={U[e][0]}
                cy={U[e][1]}
                r={16}
                fill="none"
                stroke={z[e]}
                strokeWidth={2.5}
                style={{
                  opacity: 0,
                }}
              />
            ))}
            {[0, 1, 2].map((e) => (
              <g
                key={e}
                data-hot={e}
                className={`ch-hot ch-hot${e}`}
                {...ne(e)}
              >
                <circle
                  className="ch-halo"
                  cx={U[e][0]}
                  cy={U[e][1]}
                  r={30}
                  fill={z[e]}
                  stroke={z[e]}
                />
                <circle
                  className="ch-halo2"
                  cx={U[e][0]}
                  cy={U[e][1]}
                  r={30}
                  stroke={z[e]}
                />
                <circle
                  className="ch-hitarea"
                  cx={U[e][0]}
                  cy={U[e][1]}
                  r={48}
                />
              </g>
            ))}
            {[0, 1, 2].map((e) => (
              <g
                key={e}
                data-head={e}
                className="ch-head"
                style={{
                  opacity: 0,
                }}
              >
                <g className={`ch-headin ch-headin${e}`}>
                  <circle r={36} fill={`url(#chag${e})`} />
                  <circle r={15} fill={`url(#chab${e})`} />
                </g>
              </g>
            ))}
          </svg>
          {rt.map((e, t) => (
            <button
              key={t}
              data-label={t}
              className={`ch-label ${e.cls}${p === t ? ` is-on` : ``}`}
              style={{
                ...jt(e.x, e.y),
                "--c": z[t],
              }}
              tabIndex={-1}
              aria-hidden="true"
              {...C(t)}
            >
              <span className="ch-ldot" />
              {J[t].name}
            </button>
          ))}
          {[0, 1, 2].map((e) => (
            <div
              key={e}
              className={`ch-card ${at[e].cls}${p === e ? ` is-on` : ``}`}
              style={{
                ...jt(at[e].x, at[e].y),
                "--c": z[e],
              }}
              aria-hidden={p !== e}
            >
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {J[e].title}
              </div>
              <p>{J[e].body}</p>
              <Mt kind={J[e].kind} color={z[e]} />
            </div>
          ))}
        </div>
        <div
          className="ch-legend"
          role="group"
          aria-label="What Bubbl does on campus"
        >
          {[1, 0, 2].map((e) => (
            <button
              key={e}
              className={`ch-chipbtn${p === e ? ` is-on` : ``}`}
              style={{
                "--c": z[e],
              }}
              onClick={() => {
                ((v.current = Date.now()), m((t) => (t === e ? -1 : e)));
              }}
            >
              <span className="ch-ldot" />
              {J[e].name}
            </button>
          ))}
        </div>
        <div
          className={`ch-mcard${T ? ` is-on` : ``}`}
          style={{
            "--c": T ? z[p] : z[0],
          }}
          aria-live="polite"
        >
          {T && (
            <div key={p} className="ch-mcard-in">
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {T.title}
              </div>
              <p>{T.body}</p>
              <Mt kind={T.kind} color={z[p]} />
            </div>
          )}
        </div>
      </div>
      {h &&
        l &&
        ee.createPortal(
          <div ref={s} className="ch-overlay">
            <svg className="ch-ov-svg" width="100%" height="100%">
              <defs>
                <filter id="chGoo" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur
                    in="SourceGraphic"
                    stdDeviation="9"
                    result="b"
                  />
                  <feColorMatrix
                    in="b"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11"
                  />
                </filter>
                <linearGradient id="chLogoCoral" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#e9481a" />
                  <stop offset="100%" stopColor="#f38a63" />
                </linearGradient>
                <radialGradient id="chLogoGlow">
                  <stop offset="0%" stopColor="#ff6b4a" stopOpacity="0.32" />
                  <stop offset="55%" stopColor="#6c63ff" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#6c63ff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="chHl" cx="34%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
                  <stop offset="40%" stopColor="#fff" stopOpacity="0" />
                </radialGradient>
              </defs>
              {[0, 1, 2].map((e) => (
                <circle
                  key={e}
                  data-ring
                  fill="none"
                  strokeWidth={1.5}
                  style={{
                    opacity: 0,
                  }}
                />
              ))}
              <g
                data-logo
                style={{
                  opacity: 0,
                }}
              >
                <circle
                  data-lglow
                  cx={0}
                  cy={0}
                  r={190}
                  fill="url(#chLogoGlow)"
                  style={{
                    opacity: 0,
                  }}
                />
                <g filter="url(#chGoo)">
                  {B.map((e, t) => (
                    <circle key={t} data-lg={t} fill={e.c} />
                  ))}
                  <circle
                    data-lbridge
                    cx={qe.x - 100}
                    cy={qe.y - 95}
                    r={0}
                    fill="#8a3fb0"
                  />
                </g>
                <g data-ltg>
                  {B.map((e, t) => (
                    <circle
                      key={t}
                      data-lt={t}
                      fill={t === 0 || t === 3 ? `url(#chLogoCoral)` : e.c}
                    />
                  ))}
                </g>
                <image
                  data-limg
                  href={r}
                  x={-100}
                  y={-95}
                  width={200}
                  height={191}
                  style={{
                    opacity: 0,
                  }}
                />
              </g>
              {[0, 1, 2, 3].map((e) => (
                <g
                  key={e}
                  data-ob={e}
                  style={{
                    opacity: 0,
                  }}
                >
                  <radialGradient id={`chobg${e}`}>
                    <stop
                      data-obs={e}
                      offset="0%"
                      stopColor="#fff"
                      stopOpacity="0.45"
                    />
                    <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id={`chobt${e}`} x1="0" x2="1">
                    <stop
                      offset="0%"
                      stopColor={e === 3 ? `#ff6b4a` : z[e]}
                      stopOpacity="0"
                    />
                    <stop
                      offset="100%"
                      stopColor={e === 3 ? `#ff6b4a` : z[e]}
                      stopOpacity="0.7"
                    />
                  </linearGradient>
                  <circle data-obg={e} fill={`url(#chobg${e})`} />
                  <rect
                    data-obt={e}
                    fill={`url(#chobt${e})`}
                    style={{
                      opacity: 0,
                    }}
                  />
                  <circle data-obc={e} />
                  <circle data-obh={e} fill="url(#chHl)" />
                </g>
              ))}
            </svg>
            <div
              className="ch-title"
              style={{
                opacity: 0,
              }}
              aria-hidden="true"
            >
              <div className="ch-title-eye">{e}</div>
              <div className="ch-title-mask">
                <div className="ch-title-main">{t}</div>
              </div>
            </div>
            <button
              className="ch-skip"
              style={{
                opacity: 0,
              }}
              onClick={() => c.current()}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 30 30"
                aria-hidden="true"
              >
                <circle
                  cx="15"
                  cy="15"
                  r="11"
                  fill="none"
                  stroke="rgba(247,247,242,.18)"
                  strokeWidth="2"
                />
                <circle
                  data-skipring
                  cx="15"
                  cy="15"
                  r="11"
                  fill="none"
                  stroke="#ff6b4a"
                  strokeWidth="2"
                  strokeDasharray="69.1"
                  strokeLinecap="round"
                  transform="rotate(-90 15 15)"
                />
              </svg>
              {"Skip intro "}
              <span aria-hidden="true">→</span>
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
var It = {
    logistics: [
      [`Capture`, 0],
      [`Converge`, 4.3],
      [`Ready`, 8.8],
    ],
    healthcare: [
      [`Begin`, 0],
      [`Handover`, 2.4],
      [`Complete`, 10.6],
    ],
    staffing: [
      [`Deploy`, 0],
      [`Sites`, 3.8],
      [`Ledger`, 8],
    ],
    education: [
      [`Bell`, 0],
      [`Periods`, 3.8],
      [`Complete`, 10.6],
    ],
    itsaas: [
      [`Joining`, 0],
      [`Active`, 3.9],
      [`Exit`, 11.4],
    ],
    hr: [
      [`Arrive`, 0],
      [`Review`, 4.4],
      [`Clear`, 11.4],
    ],
    admin: [
      [`Gate`, 0],
      [`By role`, 4.2],
      [`Withdraw`, 10.2],
    ],
    it: [
      [`Connect`, 0],
      [`Control`, 4],
      [`Record`, 10.6],
    ],
    finance: [
      [`Baseline`, 0],
      [`Pilot`, 3.1],
      [`Compare`, 8.4],
    ],
  },
  Lt = `itsaas`,
  Rt = class extends g.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          menuOpen: false,
        }));
    }
    componentDidMount() {
      try {
        document.title = `Staff IDs & Office Attendance — Bubbl`;
        let e = document.querySelector(`meta[name="description"]`);
        e &&
          e.setAttribute(
            `content`,
            `Manage staff IDs, office entry and attendance across your offices. Help HR, Admin and IT keep employee records organised with Bubbl.`,
          );
      } catch {}
      if (this.props.navType !== `POP`)
        try {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: `instant`,
          });
        } catch {
          try {
            window.scrollTo(0, 0);
          } catch {}
        }
      this._pbt = setTimeout(() => {
        try {
          let e = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
            t = document.querySelector(`svg.is-plant-svg`);
          (e && t && (t.pauseAnimations(), t.setCurrentTime(6.5)),
            (this._iv = setInterval(() => {
              let e = document.querySelector(`.is-plant[data-chs]`),
                t = e && e.querySelector(`svg.is-plant-svg`);
              if (!t || !t.getCurrentTime) return;
              let n = t.getCurrentTime() % 14,
                r = 0;
              (It[Lt].forEach((e, t) => {
                n >= e[1] && (r = t);
              }),
                e.getAttribute(`data-i`) !== String(r) &&
                  e.setAttribute(`data-i`, String(r)));
            }, 400)));
        } catch {}
      }, 400);
    }
    componentWillUnmount() {
      (clearTimeout(this._mt),
        clearTimeout(this._pbt),
        clearInterval(this._iv));
    }
    go(e, t) {
      (e &&
        (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1)) ||
        (e && e.preventDefault && e.preventDefault(),
        clearTimeout(this._mt),
        this.setState({
          menuOpen: false,
        }),
        this.props.navigate(t, {
          state: {
            from: Lt,
          },
        }));
    }
    renderVals() {
      let e = It[Lt];
      return {
        chs: e.map((e) => e[1]).join(`,`),
        chBtns: e.map((e) => ({
          l: e[0],
          pick: (t) => {
            try {
              let n = t.target.closest(`.is-plant`),
                r = n && n.querySelector(`svg.is-plant-svg`);
              r && (r.setCurrentTime(e[1]), r.unpauseAnimations());
            } catch {}
          },
        })),
        menuOpen: this.state.menuOpen,
        toggleMenu: () => {
          typeof window < `u` &&
          window.matchMedia &&
          window.matchMedia(`(hover: hover) and (pointer: fine)`).matches
            ? this.go(null, `/solutions`)
            : this.setState({
                menuOpen: !this.state.menuOpen,
              });
        },
        openMenu: () => {
          (clearTimeout(this._mt),
            this.setState({
              menuOpen: true,
            }));
        },
        closeMenu: () => {
          (clearTimeout(this._mt),
            (this._mt = setTimeout(
              () =>
                this.setState({
                  menuOpen: false,
                }),
              200,
            )));
        },
        keepMenu: () => {
          clearTimeout(this._mt);
        },
        navKey: (e) => {
          e &&
            e.key === `Escape` &&
            this.setState({
              menuOpen: false,
            });
        },
      };
    }
    render() {
      let e = this.renderVals();
      return (
        <>
          <div
            className="is-site"
            id="top"
            style={{
              fontFamily: `'Manrope',sans-serif`,
              background: `#10131c`,
            }}
          >
            <section className="is-scene is-scene-dark is-scene-shift is-dhero ch-host ch-on">
              <Cmp_u selector=".is-nav" />
              <nav
                className="is-nav is-container"
                aria-label="Main"
                onKeyDown={e.navKey}
              >
                <a
                  className="is-nav-logo"
                  href="/"
                  aria-label="Bubbl home"
                  onClick={(e) => this.go(e, `/`)}
                >
                  <img src={s} alt="Bubbl" />
                </a>
                <div
                  className="is-nav-links"
                  onMouseEnter={e.keepMenu}
                  onMouseLeave={e.closeMenu}
                >
                  <button
                    aria-haspopup="true"
                    aria-expanded={e.menuOpen}
                    onClick={e.toggleMenu}
                    onMouseEnter={e.openMenu}
                    style={{
                      color: `#d7ff5f`,
                    }}
                  >
                    {"Solutions "}
                    <svg
                      className="is-chev"
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M2.5 4.5 6 8l3.5-3.5" />
                    </svg>
                  </button>
                  <a
                    href="/resources"
                    onClick={(e) => this.go(e, `/resources`)}
                  >
                    Resources
                  </a>
                  <a href="/" onClick={(e) => this.go(e, `/`)}>
                    Product
                  </a>
                  <a href="/company" onClick={(e) => this.go(e, `/company`)}>
                    Company
                  </a>
                  {e.menuOpen ? (
                    <>
                      <div className="is-mega">
                        <div>
                          <p className="is-mega-label">BY INDUSTRY</p>
                          <a
                            className="is-mega-link"
                            href="/industries/manufacturing"
                            onClick={(e) =>
                              this.go(e, `/industries/manufacturing`)
                            }
                          >
                            <strong>Manufacturing</strong>
                            <span>For factories and shift workers</span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/industries/logistics"
                            onClick={(e) => this.go(e, `/industries/logistics`)}
                          >
                            <strong>Logistics</strong>
                            <span>
                              For warehouses, delivery centres and field staff
                            </span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/industries/healthcare"
                            onClick={(e) =>
                              this.go(e, `/industries/healthcare`)
                            }
                          >
                            <strong>Healthcare</strong>
                            <span>
                              For hospitals, clinics and support teams
                            </span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/industries/staffing-facilities"
                            onClick={(e) =>
                              this.go(e, `/industries/staffing-facilities`)
                            }
                          >
                            <strong>{"Staffing & Facilities"}</strong>
                            <span>For staff working at customer locations</span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/industries/education"
                            onClick={(e) => this.go(e, `/industries/education`)}
                          >
                            <strong>Educational Institutions</strong>
                            <span>For schools, teachers and support staff</span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/industries/it-saas"
                            onClick={(e) => this.go(e, `/industries/it-saas`)}
                          >
                            <strong>IT / SaaS</strong>
                            <span>For IT and software companies</span>
                          </a>
                        </div>
                        <div>
                          <p className="is-mega-label">BY PROFESSION</p>
                          <a
                            className="is-mega-link"
                            href="/solutions/hr"
                            onClick={(e) => this.go(e, `/solutions/hr`)}
                          >
                            <strong>HR</strong>
                            <span>
                              Check attendance and resolve salary questions.
                            </span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/solutions/admin"
                            onClick={(e) => this.go(e, `/solutions/admin`)}
                          >
                            <strong>Admin</strong>
                            <span>Manage staff IDs and building entry.</span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/solutions/it"
                            onClick={(e) => this.go(e, `/solutions/it`)}
                          >
                            <strong>IT</strong>
                            <span>
                              Connect your systems and manage permissions.
                            </span>
                          </a>
                          <a
                            className="is-mega-link"
                            href="/solutions/finance"
                            onClick={(e) => this.go(e, `/solutions/finance`)}
                          >
                            <strong>Finance</strong>
                            <span>
                              Check the attendance used to calculate salaries.
                            </span>
                          </a>
                          <a
                            className="is-mega-link is-mega-all"
                            href="/solutions"
                            onClick={(e) => this.go(e, `/solutions`)}
                          >
                            <strong
                              style={{
                                color: `#d7ff5f`,
                              }}
                            >
                              Explore all solutions ↗
                            </strong>
                            <span>Choose your industry or team.</span>
                          </a>
                        </div>
                        <div className="is-mega-feature">
                          <div>
                            <img src={r} alt="" />
                            <h4>Try Bubbl at one location.</h4>
                            <p>
                              See how Bubbl helps you record attendance, manage
                              entry and check salary details. Start with a trial
                              at one location.
                            </p>
                          </div>
                          <a
                            className="is-button is-button-split-hover"
                            href="/contact"
                            onClick={(e) => this.go(e, `/contact`)}
                          >
                            <span>Book a trial</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                    </>
                  ) : null}
                </div>
                <a
                  className="is-button is-button-split-hover"
                  href="/contact"
                  onClick={(e) => this.go(e, `/contact`)}
                >
                  <span>Book a trial</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <Cmp_a />
              </nav>
              <div className="is-container is-dhero-grid">
                <div className="is-dhero-copy">
                  <ol className="is-crumbs" aria-label="Breadcrumb">
                    <li>
                      <a href="/" onClick={(e) => this.go(e, `/`)}>
                        Home
                      </a>
                    </li>
                    <li>
                      <a
                        href="/solutions"
                        onClick={(e) => this.go(e, `/solutions`)}
                      >
                        Solutions
                      </a>
                    </li>
                    <li aria-current="page">IT / SaaS</li>
                  </ol>
                  <h1>
                    {"Manage staff IDs, "}
                    <span className="is-lime">
                      office entry and attendance.
                    </span>
                  </h1>
                  <p className="is-body is-muted">
                    Keep employee records organised from joining to leaving.
                    Help HR, Admin and IT manage attendance, office entry and
                    changes to employee details across your offices.
                  </p>
                  <div className="is-actions">
                    <a
                      className="is-button is-button-split-hover"
                      href="/contact"
                      onClick={(e) => this.go(e, `/contact`)}
                    >
                      <span>Book a trial</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      className="is-button is-button-secondary is-button-split-hover"
                      href="#workflow"
                    >
                      <span>See how it works for your office</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <Ft
                  category="By industry"
                  title="IT / SaaS"
                  labelTarget=".is-crumbs [aria-current]"
                  storageKey="bubbl-intro-itsaas"
                />
              </div>
              <p className="is-scroll-cue">
                {"Scroll to follow the employee journey "}
                <span>↓</span>
              </p>
            </section>
            <section
              className="is-scene is-scene-light is-scene-shift is-who"
              id="who"
            >
              <div className="is-container">
                <Cmp_m k="itsaas" />
              </div>
            </section>
            <section
              className="is-scene is-scene-dark is-scene-shift is-work"
              id="how-they-work"
            >
              <div className="is-container">
                <Cmp_f k="itsaas" />
              </div>
            </section>
            <section
              className="is-scene is-scene-light is-scene-shift is-fit"
              id="workflow"
            >
              <div className="is-container">
                <Cmp_h k="itsaas" />
              </div>
            </section>
            <section
              className="is-scene is-scene-dark is-scene-shift is-value"
              id="value"
            >
              <div className="is-container">
                <Cmp_p k="itsaas" go={(e, t) => this.go(e, t)} />
              </div>
            </section>
            <section
              className="is-scene is-scene-light is-scene-shift is-faqs"
              id="faqs"
            >
              <div className="is-container is-faq-grid">
                <div>
                  <h2>Before you start.</h2>
                </div>
                <div>
                  <details className="is-faq">
                    <summary>
                      Does Bubbl monitor how productive employees are?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      This solution manages attendance, office entry and
                      employee records. It does not track screens, record typing
                      or give employees productivity scores.
                    </p>
                  </details>
                  <details className="is-faq">
                    <summary>
                      Can Bubbl replace our current employee login system?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Bubbl is intended to work with your existing systems. Your
                      IT team should check how logins will connect, including
                      whether employees can use their existing work login.
                    </p>
                  </details>
                  <details className="is-faq">
                    <summary>
                      Can we start at one office?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Yes. A trial at one office can test staff ID setup,
                      attendance checks and entry permissions before you
                      consider adding more locations.
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section
              className="is-scene is-scene-dark cta-band-sec"
              id="closing"
            >
              <div className="is-container">
                <Cmp_d
                  title="Try Bubbl"
                  accent="at one office."
                  body="Bring HR, Admin and IT together to test staff IDs, attendance and office entry in a trial."
                  support="Include your *HR*, *Admin* and *IT* teams in the trial."
                  href="/contact"
                  onCta={(e) => this.go(e, `/contact`)}
                />
              </div>
            </section>
            <Cmp_c />
          </div>
        </>
      );
    }
  };
function zt() {
  let t = e(),
    n = i();
  return <Rt navigate={t} navType={n} />;
}
export { zt as ItSaasPage };
