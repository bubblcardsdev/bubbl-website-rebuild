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
import "./HealthcarePage.css";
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
  T = (e) => (t, n) => [t, e, n],
  E = (e) => (t, n) => [e, t, n],
  re = (e, t, n, r, i, a, o) =>
    ne(e, t, n, r, i, o).map(([e, t]) => b(...a(e, t))),
  D = (e, t, n, r, i, a, o) => S(re(e, t, n, r, i, a, o), true),
  O = (e, t, n, r, i = 32) =>
    Array.from(
      {
        length: i,
      },
      (a, o) => {
        let s = (o / i) * Math.PI * 2;
        return b(...r(e + n * Math.cos(s), t + n * Math.sin(s)));
      },
    );
function ie(e) {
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
function ae(e, t) {
  let n = ie(t),
    r = e.reduce((e, t) => (t[0] < e[0] ? t : e)),
    i = e.reduce((e, t) => (t[0] > e[0] ? t : e));
  return S([r, ...n, i]);
}
function oe(e, t, n, r = 4) {
  let i = [];
  for (let n = 0; n < e.length; n++) {
    let a = e[(n - 1 + e.length) % e.length],
      o = e[n],
      s = e[(n + 1) % e.length],
      c = Math.hypot(o[0] - a[0], o[1] - a[1]),
      l = Math.hypot(s[0] - o[0], s[1] - o[1]),
      u = Math.min(t, c / 2, l / 2),
      d = [o[0] - ((o[0] - a[0]) / c) * u, o[1] - ((o[1] - a[1]) / c) * u],
      f = [o[0] + ((s[0] - o[0]) / l) * u, o[1] + ((s[1] - o[1]) / l) * u];
    for (let e = 0; e <= r; e++) {
      let t = e / r,
        n = 1 - t;
      i.push([
        n * n * d[0] + 2 * n * t * o[0] + t * t * f[0],
        n * n * d[1] + 2 * n * t * o[1] + t * t * f[1],
      ]);
    }
  }
  return S(
    i.map(([e, t]) => b(...n(e, t))),
    true,
  );
}
function k(e, t, n, r, i, a, o = 0.4) {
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
  ce = re(0, 0, 20, 13, 2, w(0), 8),
  le = re(0, 0, 20, 13, 2, w(-1), 8),
  ue = S(ce, true),
  de = ae(ce, le),
  fe = S(le, true),
  pe = k(3, 12, 2, 7, 0, 3.4, 0.45);
function A(e, t, n, r = 5) {
  let i = [e[0]];
  for (let n = 1; n < e.length - 1; n++) {
    let a = e[n - 1],
      o = e[n],
      s = e[n + 1],
      c = Math.hypot(o[0] - a[0], o[1] - a[1]),
      l = Math.hypot(s[0] - o[0], s[1] - o[1]),
      u = [o[0] - ((o[0] - a[0]) / c) * t, o[1] - ((o[1] - a[1]) / c) * t],
      d = [o[0] + ((s[0] - o[0]) / l) * t, o[1] + ((s[1] - o[1]) / l) * t];
    for (let e = 0; e <= r; e++) {
      let t = e / r,
        n = 1 - t;
      i.push([
        n * n * u[0] + 2 * n * t * o[0] + t * t * d[0],
        n * n * u[1] + 2 * n * t * o[1] + t * t * d[1],
      ]);
    }
  }
  return (i.push(e[e.length - 1]), S(i.map(([e, t]) => b(e, t, n))));
}
var me = A(
    [
      [3, 3.25],
      [3, 7],
      [12, 7],
      [12, 2],
      [10.45, 2],
    ],
    0.45,
    3.4,
  ),
  j = D(3.5, 2.45, 11.4, 3, 0.25, T(7), 3),
  M = D(6.4, 0.6, 11.3, 1.6, 0.25, T(7), 3),
  he = D(2.5, 2.45, 6.6, 3, 0.25, E(12), 3),
  ge = [7.8, 9.3].map((e) =>
    C([
      [e, 7, 0.6],
      [e, 7, 1.6],
    ]),
  ),
  N = k(5.3, 10.3, 2, 5.4, 3.4, 7.5, 0.45),
  P = [
    [4.3, 4.9],
    [5.6, 6.2],
  ].map(([e, t]) => D(2.6, e, 4.8, t, 0.22, E(10.3), 3)),
  _e = oe(
    [
      [7.359999999999999, 6.65],
      [8.24, 6.65],
      [8.24, 5.890000000000001],
      [9, 5.890000000000001],
      [9, 5.01],
      [8.24, 5.01],
      [8.24, 4.25],
      [7.359999999999999, 4.25],
      [7.359999999999999, 5.01],
      [6.6, 5.01],
      [6.6, 5.890000000000001],
      [7.359999999999999, 5.890000000000001],
    ],
    0.18,
    T(5.4),
  ),
  F = [7.8, 3.7],
  I = 7.5,
  ve = S(O(F[0], F[1], 1.3, w(I)), true),
  ye = S(O(F[0], F[1], 1, w(I)), true),
  be = [
    C([
      [7.35, 3.25, I],
      [7.35, 4.15, I],
    ]),
    C([
      [8.25, 3.25, I],
      [8.25, 4.15, I],
    ]),
    C([
      [7.35, 3.7, I],
      [8.25, 3.7, I],
    ]),
  ],
  L = [3.6, 1.4],
  R = S(O(L[0], L[1], 0.7, E(12)), true),
  xe = [0, 90, 180, 270].map((e) => {
    let t = (e * Math.PI) / 180;
    return C([
      [12, L[0] + Math.cos(t) * 0.52, L[1] + Math.sin(t) * 0.52],
      [
        12,
        L[0] + Math.cos(t) * 0.6399999999999999,
        L[1] + Math.sin(t) * 0.6399999999999999,
      ],
    ]);
  }),
  Se = C([
    [12, L[0] - 0.3, L[1] + 0.05],
    [12, L[0], L[1]],
    [12, L[0], L[1] + 0.42],
  ]),
  Ce = re(3.6, 7, 6, 8.4, 0.35, w(2.1), 4),
  we = re(3.6, 7, 6, 8.4, 0.35, w(1.92), 4),
  Te = S(Ce, true),
  Ee = ae(Ce, we),
  De = D(4, 0, 5.6, 1.72, 0.22, T(7), 3),
  Oe = C([
    [4.8, 7, 0.05],
    [4.8, 7, 1.68],
  ]),
  z = [4.8, 9.5],
  ke = 0.24,
  Ae = O(z[0], z[1], ke, w(1.05), 24);
(ae(Ae, O(z[0], z[1], ke, w(0), 24)),
  S(Ae, true),
  S(O(z[0], z[1], 0.5, w(0.01), 24), true));
var je = [
    C([
      [4.15, 8.45, 0.01],
      [4.15, 12.55, 0.01],
    ]),
    C([
      [5.45, 8.45, 0.01],
      [5.45, 12.55, 0.01],
    ]),
  ],
  Me = [
    [1.9, 9, 1.1],
    [2.6, 11.2, 0.95],
    [9, 11.1, 1.1],
    [11.2, 10.2, 0.85],
  ],
  Ne = Me.map(([e, t, n]) => {
    let [r, i] = b(e, t, 0),
      a = 19 * n,
      o = i - 24 * n - a;
    return `M${x(r)} ${x(i)}V${x(i - 24 * n)}` + se(r, o, a);
  }),
  Pe = Me.map(([e, t, n]) => {
    let [r, i] = b(e, t, 0),
      a = 19 * n;
    return se(r, i - 24 * n - a, a);
  }),
  Fe = Me.map(([e, t]) => S(O(e, t, 0.55, w(0.01), 20), true)),
  Ie = k(12, 13.6, 4.8, 6.2, 0, 1.5, 0.15),
  Le = k(13.6, 18.6, 3.2, 7.2, 0, 2.1, 0.45),
  Re = D(14.3, 0.5, 17.9, 1.65, 0.3, T(7.2), 3),
  ze = [1.3, 0.85].map((e) =>
    C([
      [15.3, 7.2, e],
      [17.3, 7.2, e],
    ]),
  ),
  Be = [1.3, 0.85].map((e) =>
    C([
      [14.8, 7.2, e],
      [15, 7.2, e],
    ]),
  ),
  Ve = (e) => e.map((e) => Math.round(e)),
  He = [Ve(b(12, L[0], L[1])), Ve(b(z[0], z[1], 0.35)), Ve(b(16.1, 7.2, 1.07))],
  Ue = b(3.5, 7, 1.06),
  We = [Math.round(Ue[0] - 74), Math.round(Ue[1] - 98)],
  Ge = Ve(b(9, 6, 1.5)),
  Ke = [74, 384],
  qe = Ve(b(4.8, 9.5, 0)),
  Je = Ve(b(12.7, 8.7, 0)),
  Ye = [Ke, He[1], qe, Je, He[0], He[2]],
  Xe = [4, 1, 5],
  B = o(),
  V = [`#ff6b4a`, `#6c63ff`, `#d7ff5f`],
  Ze = [`#ffb7a6`, `#c9c5ff`, `#f1ffc4`],
  Qe = `#ec5a2a`,
  $e = `#2338e6`,
  H = [
    {
      x: 91,
      y: 31,
      r: 30,
      c: Qe,
      pop: 0.08,
    },
    {
      x: 167,
      y: 46,
      r: 33,
      c: $e,
      pop: 0.42,
    },
    {
      x: 168,
      y: 112,
      r: 17,
      c: $e,
      pop: 0.58,
    },
    {
      x: 64,
      y: 125,
      r: 62.5,
      c: Qe,
      pop: 0.22,
    },
  ],
  et = {
    x: 128,
    y: 72,
    r: 17,
  },
  tt = (e) => [
    parseInt(e.slice(1, 3), 16),
    parseInt(e.slice(3, 5), 16),
    parseInt(e.slice(5, 7), 16),
  ],
  nt = (e, t, n) => {
    let r = tt(e),
      i = tt(t);
    return `rgb(${r.map((e, t) => Math.round(e + (i[t] - e) * n)).join(`,`)})`;
  },
  U = {
    x: 10,
    y: 22,
    w: 1110,
    h: 690,
  },
  rt = pe,
  it = N,
  at = Ie,
  ot = Le,
  W = [
    [
      rt.base,
      ...rt.v,
      me,
      j,
      M,
      ...ge,
      he,
      it.base,
      ...it.v,
      it.top,
      ...P,
      ve,
      ye,
      ...be,
      ...xe,
      Se,
      R,
    ],
    [ue, de, ...Ne, Te, Ee, De, Oe, _e, ...je],
    [at.base, ...at.v, at.top, ot.base, ...ot.v, ot.top, ...Be, ...ze, Re],
  ],
  st = W[0].length,
  ct = W[1].length,
  lt = W[2].length,
  ut = [
    W[0].map((e, t) => (t >= st - 6 ? `ch-attwin` : ``)),
    W[1].map((e, t) =>
      t === ct - 3 ? `ch-crossline` : t === ct - 1 ? `ch-gateline` : ``,
    ),
    W[2].map((e, t) =>
      t === lt - 1 ? `ch-salwin` : t >= lt - 5 ? `ch-salrow` : ``,
    ),
  ],
  G = He,
  [K, dt, ft] = G,
  pt = [
    `M${K[0] + 18} ${K[1] - 13}L${K[0] + 112} ${K[1] - 80}`,
    `M${dt[0] - 6} ${dt[1] - 28}L${We[0]} ${We[1] + 6}`,
    `M${ft[0]} ${ft[1] + 26}V${ft[1] + 168}`,
  ],
  mt = [
    {
      x: K[0] + 118,
      y: K[1] - 80,
      cls: `ch-lab-r`,
    },
    {
      x: We[0],
      y: We[1],
      cls: `ch-lab-t`,
    },
    {
      x: ft[0],
      y: ft[1] + 174,
      cls: `ch-lab-b`,
    },
  ],
  q = Ke,
  ht = Ye,
  J = [
    {
      name: `Attendance`,
      title: `Shift attendance`,
      body: `Every check-in is matched to the planned shift, day or night.`,
      kind: `shift`,
    },
    {
      name: `Entry`,
      title: `Ward entry`,
      body: `Staff IDs open only the doors and areas each role needs.`,
      kind: `gate`,
    },
    {
      name: `Salary`,
      title: `Salary details`,
      body: `Checked attendance, leave and approved changes, ready for salaries.`,
      kind: `salary`,
    },
  ],
  gt = [
    {
      x: K[0] - 30,
      y: K[1] + 22,
      cls: `ch-card-bl`,
    },
    {
      x: dt[0] + 38,
      y: dt[1] + 24,
      cls: `ch-card-r`,
    },
    {
      x: ft[0] - 38,
      y: ft[1],
      cls: `ch-card-l`,
    },
  ],
  _t = 1.35,
  vt = [1.35, 2],
  yt = 1.7,
  bt = 3.2,
  Y = 3.7,
  xt = 1.9,
  St = (e, t, n, r) =>
    Array.from(
      {
        length: e,
      },
      (i, a) => {
        let o = t + ((n - t - r) * a) / Math.max(1, e - 1);
        return [o, o + r];
      },
    ),
  Ct = [
    [...St(st - 6, 0.3, 1.4, 0.4), ...St(5, 1.25, 1.5, 0.2), [1.35, 1.65]],
    [
      [0, 0.95],
      [0.25, 1],
      ...St(ct - 4, 0.5, 1.4, 0.4),
      [1.25, 1.5],
      [1.3, 1.6],
    ],
    [...St(lt - 1, 0.6, 1.45, 0.36), [1.35, 1.65]],
  ].map((e) => e.map(([e, t]) => [e * xt, t * xt])),
  wt = [[st - 1], [ct - 1], [0, lt - 1]],
  Tt = wt.map((e, t) => Y + Ct[t][e[0]][0]),
  Et = wt.map((e, t) => Y + Ct[t][e[e.length - 1]][1]),
  Dt = [3.4000000000000004, 3.3000000000000003, 3.5],
  Ot = [5.98, 7.595],
  kt = 0.7,
  At = [7.694999999999999, 8.645],
  jt = 3.8,
  Mt = 7.295,
  Nt = 7.795,
  Pt = 8.495,
  Ft = 0.8,
  It = (e) => (e < 0 ? 0 : e > 1 ? 1 : e),
  X = (e, t, n) => It((e - t) / (n - t)),
  Z = (e, t, n) => e + (t - e) * n,
  Q = (e) => 1 - (1 - e) ** 3,
  $ = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  Lt = (e) => -(Math.cos(Math.PI * e) - 1) / 2,
  Rt = (e) => (e <= 0 ? 0 : 1 - Math.exp(-7 * e) * Math.cos(10 * e)),
  zt = (e, t) => {
    let n = [],
      r = 0;
    for (let t = 1; t < e.length; t++) {
      let i = Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
      (n.push(i), (r += i));
    }
    let i = It(t) * r;
    for (let t = 0; t < n.length; t++) {
      if (i <= n[t]) {
        let r = i / n[t];
        return [Z(e[t][0], e[t + 1][0], r), Z(e[t][1], e[t + 1][1], r)];
      }
      i -= n[t];
    }
    return e[e.length - 1];
  },
  Bt = (() => {
    let e = 0,
      t = [0];
    for (let n = 1; n < ht.length; n++)
      ((e += Math.hypot(ht[n][0] - ht[n - 1][0], ht[n][1] - ht[n - 1][1])),
        t.push(e));
    return t.map((t) => t / e);
  })(),
  Vt = Xe,
  Ht = (e, t) => ({
    left: `${((e - U.x) / U.w) * 100}%`,
    top: `${((t - U.y) / U.h) * 100}%`,
  });
function Ut({ kind: e, color: t }) {
  return e === `shift` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>Night shift</span>
      <span className="ch-dim">21:58</span>
      <b
        style={{
          color: t,
        }}
      >
        On roster ✓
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
      <span>Ward B door</span>
      <span className="ch-dim">07:02</span>
      <b
        style={{
          color: t,
        }}
      >
        Allowed ✓
      </b>
    </div>
  ) : (
    <div className="ch-mini ch-mini-hours">
      <div className="ch-mini-row">
        <span>Shifts checked</span>
        <b>26</b>
      </div>
      <div className="ch-bar">
        <i
          style={{
            background: t,
          }}
        />
      </div>
      <div className="ch-mini-row ch-dim">
        <span>Leave 2 · Shift swaps 3</span>
        <b
          style={{
            color: t,
          }}
        >
          Ready ✓
        </b>
      </div>
    </div>
  );
}
var Wt = new Set(),
  Gt = 3.5;
function Kt({
  category: e = `By industry`,
  title: t = `Healthcare`,
  labelTarget: n = `.ed-eyebrow`,
  storageKey: i = `bubbl-intro-healthcare`,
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
    [te] = g.useState(() => Wt.has(i));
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
        ee = W.map((e, t) => {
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
        T = r ? Array.from(r.querySelectorAll(`[data-lg]`)) : [],
        E = r ? Array.from(r.querySelectorAll(`[data-lt]`)) : [],
        re = r ? r.querySelector(`[data-lbridge]`) : null,
        D = r ? r.querySelector(`[data-lglow]`) : null,
        O = r ? r.querySelector(`[data-limg]`) : null,
        ie = r ? r.querySelector(`[data-ltg]`) : null,
        ae = r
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
        oe = r ? Array.from(r.querySelectorAll(`[data-ring]`)) : [],
        k = r ? r.querySelector(`.ch-title`) : null,
        se = r ? r.querySelector(`.ch-title-eye`) : null,
        ce = r ? r.querySelector(`.ch-title-main`) : null,
        le = r ? r.querySelector(`.ch-skip`) : null,
        ue = r ? r.querySelector(`[data-skipring]`) : null;
      l.classList.add(`ch-host`, `ch-on`);
      let de = {
          label: false,
          copy: false,
          nav: false,
          ready: false,
        },
        fe = (e, t) => {
          de[e] || ((de[e] = true), l.classList.add(t));
        },
        pe = performance.now(),
        A = null,
        me = Ft,
        j = false,
        M = 0,
        he = -1,
        ge = true,
        N = 0,
        P = 0;
      ((j = !d && !p && te), Wt.add(i));
      let _e = (e) => {
          if (p) return 38.495;
          if (!A) return j ? e + Gt : e;
          let t = It((e - A.r) / me);
          return t < 1
            ? A.t + (Pt - A.t) * (j ? Q(t) : $(t))
            : Pt + (e - A.r - me);
        },
        F = 0,
        I = 0,
        ve = () => {
          !A &&
            F < 8.194999999999999 &&
            ((A = {
              r: I,
              t: F,
            }),
            (me = Ft));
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
      let L = new IntersectionObserver(
        (e) => {
          ((ge = e[0].isIntersecting),
            ge && !M && (M = requestAnimationFrame(xe)));
        },
        {
          threshold: 0,
        },
      );
      L.observe(e);
      let R = (e, t, n) => e && e.setAttribute(t, n);
      function xe(e) {
        M = 0;
        let i = (e - pe) / 1e3,
          a = _e(i);
        ((F = a), (I = i));
        let o = he < 0 ? 1 / 60 : Math.max(1 / 240, (e - he) / 1e3);
        ((he = e),
          j &&
            (fe(`label`, `ch-ph-label`),
            fe(`nav`, `ch-ph-nav`),
            a >= 3.8 && fe(`copy`, `ch-ph-copy`)),
          a >= jt && fe(`label`, `ch-ph-label`),
          a >= Mt && fe(`copy`, `ch-ph-copy`),
          a >= Nt && fe(`nav`, `ch-ph-nav`),
          a >= Pt &&
            !de.ready &&
            ((de.ready = true), f(true), setTimeout(() => u(false), 50)));
        let s = (e, t, n) => {
          let r = ee[e].parts[t],
            i = r.el.getPointAtLength(r.len * n);
          return [i.x, i.y];
        };
        (W.forEach((e, n) => {
          ee[n].parts.forEach((e, t) => {
            let r = Lt(X(a, Y + Ct[n][t][0], Y + Ct[n][t][1]));
            ((e.el.style.strokeDashoffset = `${(e.len * (1 - r)).toFixed(2)}`),
              (e.el.style.visibility = r > 0.001 ? `visible` : `hidden`));
          });
          let r = _[n];
          if (a < Tt[n]) {
            r.style.opacity = `0`;
            return;
          }
          let i,
            o,
            c = 11,
            l = wt[n];
          if (a < Et[n])
            for (let e = 0; e < l.length; e++) {
              let [t, r] = Ct[n][l[e]];
              if (a <= Y + r) {
                if (a >= Y + t) [i, o] = s(n, l[e], Lt(X(a, Y + t, Y + r)));
                else {
                  let r = Y + Ct[n][l[e - 1]][1],
                    c = $(X(a, r, Y + t)),
                    u = s(n, l[e - 1], 1),
                    d = s(n, l[e], 0);
                  ((i = Z(u[0], d[0], c)), (o = Z(u[1], d[1], c)));
                }
                break;
              }
            }
          else {
            let e = $(X(a, Et[n], Et[n] + kt)),
              t = s(n, l[l.length - 1], 1);
            ((i = Z(t[0], G[n][0], e)),
              (o = Z(t[1], G[n][1], e)),
              (c = Z(11, 15, e)));
          }
          ((r.style.opacity = j ? `${$(X(a, Tt[n], Tt[n] + 0.35))}` : `1`),
            R(
              r,
              `transform`,
              `translate(${i.toFixed(2)} ${o.toFixed(2)}) scale(${(c / 15).toFixed(3)})`,
            ));
          let u = Et[n] + kt;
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
          (S.style.opacity = `${Q(X(a, Ot[0], Ot[1]))}`),
          (x.style.opacity = `${Q(X(a, 4.3, 5.1))}`));
        let c = -1;
        if (a >= At[0] && a < At[1] + 0.2) c = (a - At[0]) / (At[1] - At[0]);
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
            let [r, i] = zt(ht, n);
            (R(e, `cx`, r.toFixed(1)),
              R(e, `cy`, i.toFixed(1)),
              (e.style.opacity = `${(1 - t / y.length) * (1 - X(c, 1, 1.25))}`));
          }),
          b.forEach((e, t) => {
            let n = Bt[Vt[t]],
              r = c < 0 ? 0 : X(c, n, n + 0.4);
            r <= 0 || r >= 1
              ? (e.style.opacity = `0`)
              : (R(e, `r`, (16 + 44 * Q(r)).toFixed(1)),
                (e.style.opacity = `${(1 - r) * 0.8}`));
          }),
          r && ne && a < 8.594999999999999)
        ) {
          (N !== innerWidth || P !== innerHeight) &&
            ((N = innerWidth),
            (P = innerHeight),
            ne.setAttribute(`viewBox`, `0 0 ${N} ${P}`));
          let e = N < 700,
            s = l.getBoundingClientRect(),
            c = Math.max(0, s.top),
            u = Math.min(P, s.bottom),
            d = Math.max(240, u - c);
          r.style.clipPath = `inset(${c.toFixed(0)}px 0 ${Math.max(0, P - u).toFixed(0)}px 0)`;
          let f = e
            ? Math.max(0.7, Math.min(1, N / 430))
            : Math.max(0.6, Math.min(1.25, Math.min(N / 1440, d / 800)));
          le && (le.style.top = `${(u - (e ? 64 : 72)).toFixed(0)}px`);
          let p = t.getScreenCTM(),
            m = p ? p.a : 1,
            h = (e, t) =>
              p ? [p.a * e + p.c * t + p.e, p.b * e + p.d * t + p.f] : [e, t],
            g = [N / 2, c + d * 0.5],
            _ = [N / 2, c + d * 0.5 - (e ? 92 : 118) * f],
            v = $(X(a, vt[0], vt[1])),
            te = Z((e ? 0.58 : 0.66) * f, (e ? 0.4 : 0.44) * f, v),
            y = 1 + 0.035 * Math.sin(Math.PI * X(a, 0.95, _t)),
            b = [
              Z(g[0], _[0], v),
              Z(g[1], _[1], v) +
                (a > vt[1] ? Math.sin((a - vt[1]) * 2.6) * 2.5 * f : 0),
            ],
            x = (e) => [
              b[0] + (H[e].x - 100) * te * y,
              b[1] + (H[e].y - 95) * te * y,
            ];
          if (a < 3.5500000000000003 && !j) {
            ((w.style.opacity = `1`),
              H.forEach((e, t) => {
                let n = Rt(a - e.pop),
                  r =
                    t === 1 || t === 2
                      ? (1 - Q(X(a, e.pop, e.pop + 0.6))) * 26
                      : 0,
                  i = e.r * It(n) * (n > 1 ? n : 1);
                [T[t], E[t]].forEach((t) => {
                  (R(t, `cx`, (e.x - 100 + r).toFixed(2)),
                    R(t, `cy`, (e.y - 95 - r * 0.4).toFixed(2)),
                    R(t, `r`, Math.max(0.01, i).toFixed(2)));
                });
              }));
            let e = Q(X(a, 0.72, 1.12));
            (R(re, `r`, (et.r * e).toFixed(2)),
              R(
                w,
                `transform`,
                `translate(${b[0].toFixed(1)} ${b[1].toFixed(1)}) scale(${(te * y).toFixed(4)})`,
              ),
              (D.style.opacity = `${0.55 * X(a, 0.2, 0.9)}`));
            let t = Q(X(a, 0.95, 1.3)),
              n = 1 - Q(X(a, bt, 3.5500000000000003));
            ((O.style.opacity = `${t * n}`),
              (w.style.opacity = `${n}`),
              (ie.style.opacity = `${1 - t}`));
          } else w.style.opacity = `0`;
          for (let e = 0; e < 4; e++) {
            let t = ae[e];
            if (a < bt || (e < 3 && a >= Tt[e]) || (e === 3 && a > 5.35)) {
              ((t.g.style.opacity = `0`), (t.prev = null));
              continue;
            }
            let n = x(e),
              r = H[e].r * te,
              i,
              s,
              c,
              l,
              u = 1;
            if (e < 3) {
              let t = $(X(a, Dt[e], Tt[e])),
                o = ee[e].parts[wt[e][0]].el.getPointAtLength(0),
                [u, d] = h(o.x, o.y),
                p = u - n[0],
                g = d - n[1],
                _ = Math.hypot(p, g) || 1,
                v = Math.sin(Math.PI * t) * (e - 1) * 120 * f;
              ((i = Z(n[0], u, t) - (g / _) * v),
                (s = Z(n[1], d, t) + (p / _) * v),
                (c = Z(r, 11 * m, t)),
                (l = nt(H[e].c, V[e], $(X(a, Dt[e], Tt[e])))));
            } else {
              let e = $(X(a, 3.25, 4.7)),
                [t, o] = h(Ge[0], Ge[1]);
              ((i = Z(n[0], t, e)),
                (s = Z(n[1], o, e)),
                (c = Z(r, 120 * m, $(X(a, 3.5, 5.300000000000001)))),
                (l = nt(Qe, `#6c63ff`, $(X(a, 3.4000000000000004, 4.7)))),
                (u = 1 - $(X(a, 4.1000000000000005, 5.300000000000001))));
            }
            if (
              (j && (u = 0),
              (t.g.style.opacity = `${u}`),
              R(t.c, `cx`, i.toFixed(1)),
              R(t.c, `cy`, s.toFixed(1)),
              R(t.c, `r`, Math.max(0.1, c).toFixed(2)),
              R(t.c, `fill`, l),
              R(t.hl, `cx`, i.toFixed(1)),
              R(t.hl, `cy`, s.toFixed(1)),
              R(t.hl, `r`, Math.max(0.1, c).toFixed(2)),
              R(t.glow, `cx`, i.toFixed(1)),
              R(t.glow, `cy`, s.toFixed(1)),
              R(t.glow, `r`, Math.max(0.1, c * 2.2).toFixed(2)),
              R(t.stop, `stop-color`, l),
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
                  R(t.tail, `x`, (-d).toFixed(1)),
                  R(t.tail, `y`, (-c).toFixed(1)),
                  R(t.tail, `width`, d.toFixed(1)),
                  R(t.tail, `height`, (2 * c).toFixed(1)),
                  R(t.tail, `rx`, c.toFixed(1)),
                  R(
                    t.tail,
                    `transform`,
                    `translate(${i.toFixed(1)} ${s.toFixed(1)}) rotate(${p.toFixed(1)})`,
                  ))
                : (t.tail.style.opacity = `0`));
          }
          let [S, C] = h(Ge[0], Ge[1]),
            de = [
              [1.1500000000000001, b[0], b[1], 130, `#f7f7f2`, 0.8],
              [bt, b[0], b[1], 80, `#f7f7f2`, 0.55],
              [4.5, S, C, (240 * m) / f, `#6c63ff`, 1.6],
            ];
          if (
            (oe.forEach((e, t) => {
              let [n, r, i, o, s, c] = de[t],
                l = X(a, n, n + c);
              j || l <= 0 || l >= 1
                ? (e.style.opacity = `0`)
                : (R(e, `cx`, r.toFixed(1)),
                  R(e, `cy`, i.toFixed(1)),
                  R(e, `r`, (10 + o * f * Q(l)).toFixed(1)),
                  R(e, `stroke`, s),
                  (e.style.opacity = `${(1 - l) * 0.5}`));
            }),
            k)
          ) {
            let t = k.offsetWidth,
              r = se.offsetHeight,
              i = N / 2 - t / 2,
              o = _[1] + (e ? 62 : 82) * f,
              s = $(X(a, bt, 3.9000000000000004)),
              c = i,
              u = o,
              d = 1,
              p =
                l.querySelector(n) ||
                l.querySelector(`.ed-crumbs [aria-current]`) ||
                l.querySelector(`.ed-eyebrow`);
            if (p && s > 0) {
              let e = p.getBoundingClientRect(),
                t = ce.offsetHeight || 1,
                n = Math.max(0.08, Math.min(1, (e.height * 1.35) / t));
              ((c = Z(i, e.left, s)),
                (u = Z(o, e.top - r * n, s)),
                (d = Z(1, n, s)));
            }
            k.style.transform = `translate(${c.toFixed(1)}px, ${u.toFixed(1)}px) scale(${d.toFixed(4)})`;
            let m = Q(X(a, 1.8199999999999998, 2.55));
            ((ce.style.transform = `translateY(${((1 - m) * 105).toFixed(1)}%)`),
              (se.style.transform = `translateY(${((1 - Q(X(a, yt, 2.3))) * 12).toFixed(1)}px)`),
              (se.style.opacity = `${X(a, yt, 2.15) * (1 - X(a, bt, 3.4000000000000004))}`),
              (k.style.opacity = j
                ? `0`
                : `${a >= yt ? 1 - X(a, 3.6999999999999997, 4) : 0}`));
          }
          if (le) {
            let e =
              Math.min(X(a, 0.3, 0.6), 1 - X(a, 6.795, 7.194999999999999)) *
              (A ? 1 - X(i, A.r, A.r + 0.2) : 1);
            ((le.style.opacity = `${j ? 0 : e}`),
              (le.style.pointerEvents = e > 0.5 && !j ? `auto` : `none`),
              ue &&
                (ue.style.strokeDashoffset = `${(69.1 * (1 - It(a / 7.194999999999999))).toFixed(1)}`));
          }
        }
        !p && ge && (M = requestAnimationFrame(xe));
      }
      return (
        p ? xe(performance.now()) : (M = requestAnimationFrame(xe)),
        () => {
          (cancelAnimationFrame(M),
            L.disconnect(),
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
    T = () => {
      let e = a.current;
      e && (e.style.setProperty(`--mx`, `0`), e.style.setProperty(`--my`, `0`));
    },
    E = p >= 0 ? J[p] : null;
  return (
    <>
      <div
        ref={a}
        className={`ch-stage fh-stage hh-stage${d ? ` is-ready` : ``}`}
        data-active={p}
        onPointerMove={w}
        onPointerLeave={T}
      >
        <div className="ch-aura" />
        <div className="ch-tilt">
          <svg
            ref={o}
            className="ch-svg"
            viewBox={`${U.x} ${U.y} ${U.w} ${U.h}`}
            role="img"
            aria-label="A hospital in rounded isometric line art on a glass base: a two-storey block with a tower, a medical cross and a helipad, a canopied staff entrance, garden trees and an HR wing. Three Bubbl hotspots: attendance at the shift clock, entry at the staff door reader, salary details in the HR wing."
          >
            <defs>
              {V.map((e, t) => (
                <>
                  <radialGradient id={`chab${t}`} cx="34%" cy="30%" r="78%">
                    <stop offset="0%" stopColor={Ze[t]} />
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
              <radialGradient id="hhTree" cx="35%" cy="30%" r="75%">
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
              <path d={fe} fill="url(#fhPlinth)" />
              <path d={ue} fill="#2a2468" />
              <ellipse
                cx={Ge[0]}
                cy={Ge[1] + 90}
                rx="360"
                ry="150"
                fill="url(#fhFloor)"
              />
              {Fe.map((e, t) => (
                <path key={`ts${t}`} d={e} fill="rgba(20,18,60,.55)" />
              ))}
              <path d={rt.front} fill="url(#fhWall)" />
              <path d={rt.side} fill="url(#fhWall2)" />
              <path d={rt.top} fill="#1d1d46" />
              <path d={j} fill="rgba(143,136,255,.22)" />
              <path d={M} fill="rgba(143,136,255,.18)" />
              <path d={he} fill="rgba(143,136,255,.2)" />
              <path d={R} className="ch-attfill" />
              <path d={it.front} fill="url(#fhWall)" />
              <path d={it.side} fill="url(#fhWall2)" />
              <path d={it.top} fill="#25235a" />
              {P.map((e, t) => (
                <path key={`tw${t}`} d={e} fill="rgba(143,136,255,.2)" />
              ))}
              <path d={ve} fill="url(#fhRoof)" />
              <path d={_e} fill="rgba(247,247,242,.92)" />
              <path d={at.front} fill="rgba(143,136,255,.2)" />
              <path d={at.top} fill="rgba(143,136,255,.28)" />
              <path d={ot.front} fill="url(#fhWall)" />
              <path d={ot.side} fill="url(#fhWall2)" />
              <path d={ot.top} fill="#1d1d46" />
              <path d={Re} className="ch-salfill" />
              <path d={De} fill="rgba(143,136,255,.24)" />
              <path d={Te} fill="#3a3482" />
              {Pe.map((e, t) => (
                <path key={`tf${t}`} d={e} fill="url(#hhTree)" />
              ))}
            </g>
            {W.map((e, t) =>
              e.map((e, n) => (
                <path
                  key={`${t}-${n}`}
                  data-pen={t}
                  className={`ch-line ch-p${t} ${ut[t][n] || ``}`}
                  d={e}
                />
              )),
            )}
            {pt.map((e, t) => (
              <path
                key={t}
                data-lead={t}
                className={`ch-lead ch-p${t}`}
                d={e}
                stroke={V[t]}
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
                cx={G[e][0]}
                cy={G[e][1]}
                r={16}
                fill="none"
                stroke={V[e]}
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
                  cx={G[e][0]}
                  cy={G[e][1]}
                  r={30}
                  fill={V[e]}
                  stroke={V[e]}
                />
                <circle
                  className="ch-halo2"
                  cx={G[e][0]}
                  cy={G[e][1]}
                  r={30}
                  stroke={V[e]}
                />
                <circle
                  className="ch-hitarea"
                  cx={G[e][0]}
                  cy={G[e][1]}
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
          {mt.map((e, t) => (
            <button
              key={t}
              data-label={t}
              className={`ch-label ${e.cls}${p === t ? ` is-on` : ``}`}
              style={{
                ...Ht(e.x, e.y),
                "--c": V[t],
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
              className={`ch-card ${gt[e].cls}${p === e ? ` is-on` : ``}`}
              style={{
                ...Ht(gt[e].x, gt[e].y),
                "--c": V[e],
              }}
              aria-hidden={p !== e}
            >
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {J[e].title}
              </div>
              <p>{J[e].body}</p>
              <Ut kind={J[e].kind} color={V[e]} />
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
                "--c": V[e],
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
          className={`ch-mcard${E ? ` is-on` : ``}`}
          style={{
            "--c": E ? V[p] : V[0],
          }}
          aria-live="polite"
        >
          {E && (
            <div key={p} className="ch-mcard-in">
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {E.title}
              </div>
              <p>{E.body}</p>
              <Ut kind={E.kind} color={V[p]} />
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
                  {H.map((e, t) => (
                    <circle key={t} data-lg={t} fill={e.c} />
                  ))}
                  <circle
                    data-lbridge
                    cx={et.x - 100}
                    cy={et.y - 95}
                    r={0}
                    fill="#8a3fb0"
                  />
                </g>
                <g data-ltg>
                  {H.map((e, t) => (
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
                      stopColor={e === 3 ? `#ff6b4a` : V[e]}
                      stopOpacity="0"
                    />
                    <stop
                      offset="100%"
                      stopColor={e === 3 ? `#ff6b4a` : V[e]}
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
var qt = {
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
  Jt = `healthcare`,
  Yt = class extends g.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          menuOpen: false,
        }));
    }
    componentDidMount() {
      try {
        document.title = `Hospital Staff Attendance & Entry — Bubbl`;
        let e = document.querySelector(`meta[name="description"]`);
        e &&
          e.setAttribute(
            `content`,
            `Track staff attendance, manage entry permissions and check salary details across hospitals, clinics and shifts with Bubbl.`,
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
            t = document.querySelector(`svg.hc-plant-svg`);
          (e && t && (t.pauseAnimations(), t.setCurrentTime(6.5)),
            (this._iv = setInterval(() => {
              let e = document.querySelector(`.hc-plant[data-chs]`),
                t = e && e.querySelector(`svg.hc-plant-svg`);
              if (!t || !t.getCurrentTime) return;
              let n = t.getCurrentTime() % 14,
                r = 0;
              (qt[Jt].forEach((e, t) => {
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
            from: Jt,
          },
        }));
    }
    renderVals() {
      let e = qt[Jt];
      return {
        chs: e.map((e) => e[1]).join(`,`),
        chBtns: e.map((e) => ({
          l: e[0],
          pick: (t) => {
            try {
              let n = t.target.closest(`.hc-plant`),
                r = n && n.querySelector(`svg.hc-plant-svg`);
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
            className="hc-site"
            id="top"
            style={{
              fontFamily: `'Manrope',sans-serif`,
              background: `#10131c`,
            }}
          >
            <section className="hc-scene hc-scene-dark hc-scene-shift hc-dhero ch-host ch-on">
              <Cmp_u selector=".hc-nav" />
              <nav
                className="hc-nav hc-container"
                aria-label="Main"
                onKeyDown={e.navKey}
              >
                <a
                  className="hc-nav-logo"
                  href="/"
                  aria-label="Bubbl home"
                  onClick={(e) => this.go(e, `/`)}
                >
                  <img src={s} alt="Bubbl" />
                </a>
                <div
                  className="hc-nav-links"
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
                      className="hc-chev"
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
                      <div className="hc-mega">
                        <div>
                          <p className="hc-mega-label">BY INDUSTRY</p>
                          <a
                            className="hc-mega-link"
                            href="/industries/manufacturing"
                            onClick={(e) =>
                              this.go(e, `/industries/manufacturing`)
                            }
                          >
                            <strong>Manufacturing</strong>
                            <span>For factories and shift workers</span>
                          </a>
                          <a
                            className="hc-mega-link"
                            href="/industries/logistics"
                            onClick={(e) => this.go(e, `/industries/logistics`)}
                          >
                            <strong>Logistics</strong>
                            <span>
                              For warehouses, delivery centres and field staff
                            </span>
                          </a>
                          <a
                            className="hc-mega-link"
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
                            className="hc-mega-link"
                            href="/industries/staffing-facilities"
                            onClick={(e) =>
                              this.go(e, `/industries/staffing-facilities`)
                            }
                          >
                            <strong>{"Staffing & Facilities"}</strong>
                            <span>For staff working at customer locations</span>
                          </a>
                          <a
                            className="hc-mega-link"
                            href="/industries/education"
                            onClick={(e) => this.go(e, `/industries/education`)}
                          >
                            <strong>Educational Institutions</strong>
                            <span>For schools, teachers and support staff</span>
                          </a>
                          <a
                            className="hc-mega-link"
                            href="/industries/it-saas"
                            onClick={(e) => this.go(e, `/industries/it-saas`)}
                          >
                            <strong>IT / SaaS</strong>
                            <span>For IT and software companies</span>
                          </a>
                        </div>
                        <div>
                          <p className="hc-mega-label">BY PROFESSION</p>
                          <a
                            className="hc-mega-link"
                            href="/solutions/hr"
                            onClick={(e) => this.go(e, `/solutions/hr`)}
                          >
                            <strong>HR</strong>
                            <span>
                              Check attendance and resolve salary questions.
                            </span>
                          </a>
                          <a
                            className="hc-mega-link"
                            href="/solutions/admin"
                            onClick={(e) => this.go(e, `/solutions/admin`)}
                          >
                            <strong>Admin</strong>
                            <span>Manage staff IDs and building entry.</span>
                          </a>
                          <a
                            className="hc-mega-link"
                            href="/solutions/it"
                            onClick={(e) => this.go(e, `/solutions/it`)}
                          >
                            <strong>IT</strong>
                            <span>
                              Connect your systems and manage permissions.
                            </span>
                          </a>
                          <a
                            className="hc-mega-link"
                            href="/solutions/finance"
                            onClick={(e) => this.go(e, `/solutions/finance`)}
                          >
                            <strong>Finance</strong>
                            <span>
                              Check the attendance used to calculate salaries.
                            </span>
                          </a>
                          <a
                            className="hc-mega-link hc-mega-all"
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
                        <div className="hc-mega-feature">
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
                            className="hc-button hc-button-split-hover"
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
                  className="hc-button hc-button-split-hover"
                  href="/contact"
                  onClick={(e) => this.go(e, `/contact`)}
                >
                  <span>Book a trial</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <Cmp_a />
              </nav>
              <div className="hc-container hc-dhero-grid">
                <div className="hc-dhero-copy">
                  <ol className="hc-crumbs" aria-label="Breadcrumb">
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
                    <li aria-current="page">Healthcare</li>
                  </ol>
                  <h1>
                    {"Track staff attendance "}
                    <span className="hc-lime">across every shift.</span>
                  </h1>
                  <p className="hc-body hc-muted">
                    Bubbl helps hospitals and clinics track staff attendance,
                    manage entry and prepare salary details. HR and
                    administrators can see attendance for each shift and
                    location.
                  </p>
                  <div className="hc-actions">
                    <a
                      className="hc-button hc-button-split-hover"
                      href="/contact"
                      onClick={(e) => this.go(e, `/contact`)}
                    >
                      <span>Book a trial</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      className="hc-button hc-button-secondary hc-button-split-hover"
                      href="#workflow"
                    >
                      <span>See how it works for your staff</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <Kt
                  category="By industry"
                  title="Healthcare"
                  labelTarget=".hc-crumbs [aria-current]"
                  storageKey="bubbl-intro-healthcare"
                />
              </div>
              <p className="hc-scroll-cue">
                {"Scroll to follow the shift "}
                <span>↓</span>
              </p>
            </section>
            <section
              className="hc-scene hc-scene-light hc-scene-shift hc-who"
              id="who"
            >
              <div className="hc-container">
                <Cmp_m k="healthcare" />
              </div>
            </section>
            <section
              className="hc-scene hc-scene-dark hc-scene-shift hc-work"
              id="how-they-work"
            >
              <div className="hc-container">
                <Cmp_f k="healthcare" />
              </div>
            </section>
            <section
              className="hc-scene hc-scene-light hc-scene-shift hc-fit"
              id="workflow"
            >
              <div className="hc-container">
                <Cmp_h k="healthcare" />
              </div>
            </section>
            <section
              className="hc-scene hc-scene-dark hc-scene-shift hc-value"
              id="value"
            >
              <div className="hc-container">
                <Cmp_p k="healthcare" go={(e, t) => this.go(e, t)} />
              </div>
            </section>
            <section
              className="hc-scene hc-scene-light hc-scene-shift hc-faqs"
              id="faqs"
            >
              <div className="hc-container hc-faq-grid">
                <div>
                  <h2>Before you start.</h2>
                </div>
                <div>
                  <details className="hc-faq">
                    <summary>
                      Does Bubbl manage patient records?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      No. This solution manages staff attendance, entry and
                      salary preparation. It does not manage patient records or
                      treatment information.
                    </p>
                  </details>
                  <details className="hc-faq">
                    <summary>
                      Can different staff have different entry permissions?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Yes. You can set which connected doors and areas each
                      person can enter. We check your requirements and reader
                      support during setup.
                    </p>
                  </details>
                  <details className="hc-faq">
                    <summary>
                      Can we test Bubbl with changing shifts?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Yes. Include your usual shift changes, leave requests and
                      attendance corrections in the trial.
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section
              className="hc-scene hc-scene-dark cta-band-sec"
              id="closing"
            >
              <div className="hc-container">
                <Cmp_d
                  title="Try Bubbl"
                  accent="at one hospital or clinic."
                  body="Plan a trial around your staff shifts, entry permissions and salary checks."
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
function Xt() {
  let t = e(),
    n = i();
  return <Yt navigate={t} navType={n} />;
}
export { Xt as HealthcarePage };
