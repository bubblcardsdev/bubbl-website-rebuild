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
  t as Cmp_ee,
} from "./IndustrySections.jsx";
import "./StaffingPage.css";
var h = n(t(), 1),
  te = l(),
  g = 33,
  _ = Math.cos(Math.PI / 6),
  ne = 474.5,
  v = 101,
  y = (e, t, n = 0) => [ne + (e - t) * _ * g, v + (e + t) * 0.5 * g - n * g],
  b = (e) => e.toFixed(1),
  x = (e, t = false) =>
    `M` + e.map((e) => `${b(e[0])} ${b(e[1])}`).join(`L`) + (t ? `Z` : ``),
  S = (e, t = false) =>
    x(
      e.map((e) => y(...e)),
      t,
    );
function re(e, t, n, r, i, a = 6) {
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
var C = (e) => (t, n) => [t, n, e],
  w = (e) => (t, n) => [t, e, n],
  T = (e) => (t, n) => [e, t, n],
  ie = (e, t, n, r, i, a, o) =>
    re(e, t, n, r, i, o).map(([e, t]) => y(...a(e, t))),
  E = (e, t, n, r, i, a, o) => x(ie(e, t, n, r, i, a, o), true),
  ae = (e, t, n, r, i = 32) =>
    Array.from(
      {
        length: i,
      },
      (a, o) => {
        let s = (o / i) * Math.PI * 2;
        return y(...r(e + n * Math.cos(s), t + n * Math.sin(s)));
      },
    );
function oe(e) {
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
function se(e, t) {
  let n = oe(t),
    r = e.reduce((e, t) => (t[0] < e[0] ? t : e)),
    i = e.reduce((e, t) => (t[0] > e[0] ? t : e));
  return x([r, ...n, i]);
}
function ce(e, t, n = 0.6, r = 6) {
  let i = [e[0]];
  for (let t = 1; t < e.length - 1; t++) {
    let [a, o] = e[t - 1],
      [s, c] = e[t],
      [l, u] = e[t + 1],
      d = Math.hypot(s - a, c - o),
      f = Math.hypot(l - s, u - c),
      p = [s - ((s - a) / d) * n, c - ((c - o) / d) * n],
      m = [s + ((l - s) / f) * n, c + ((u - c) / f) * n];
    for (let e = 0; e <= r; e++) {
      let t = e / r,
        n = 1 - t;
      i.push([
        n * n * p[0] + 2 * n * t * s + t * t * m[0],
        n * n * p[1] + 2 * n * t * c + t * t * m[1],
      ]);
    }
  }
  return (i.push(e[e.length - 1]), x(i.map(([e, n]) => y(e, n, t))));
}
function D(e, t, n, r, i, a, o = 0.4) {
  return {
    base: S([
      [e, r, i],
      [t, r, i],
      [t, n, i],
    ]),
    v: [
      S([
        [e, r, i],
        [e, r, a],
      ]),
      S([
        [t, r, i],
        [t, r, a],
      ]),
      S([
        [t, n, i],
        [t, n, a],
      ]),
    ],
    top: E(e, n, t, r, o, C(a), 4),
    front: S(
      [
        [e, r, i],
        [t, r, i],
        [t, r, a],
        [e, r, a],
      ],
      true,
    ),
    side: S(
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
var le = ie(0, 0, 20, 13, 2, C(0), 8),
  ue = ie(0, 0, 20, 13, 2, C(-1), 8),
  O = x(le, true),
  de = se(le, ue),
  fe = x(ue, true),
  k = D(2, 5.5, 1.5, 5, 0, 4.6, 0.4),
  pe = E(2.45, 1.55, 5.05, 4.2, 0.25, w(5), 3),
  A = [3.3, 4.2].map((e) =>
    S([
      [e, 5, 1.6],
      [e, 5, 4.15],
    ]),
  ),
  me = E(3.15, 0, 4.35, 1.22, 0.2, w(5), 3),
  j = E(1.9, 1.75, 4.65, 4.2, 0.25, T(5.5), 3),
  M = [2.8, 3.7].map((e) =>
    S([
      [5.5, e, 1.8],
      [5.5, e, 4.15],
    ]),
  ),
  he = E(3.55, 0.72, 4.2, 1.38, 0.15, T(5.5), 3),
  ge = D(7, 11, 1.5, 4.5, 0, 2.4, 0.35),
  N = E(7.5, 0.35, 10.5, 1.5, 0.25, w(4.5), 3),
  P = S(
    [
      [7.3, 4.5, 2.05],
      [10.7, 4.5, 2.05],
      [10.7, 5.35, 1.62],
      [7.3, 5.35, 1.62],
    ],
    true,
  ),
  _e = [8, 8.7, 9.4, 10.1].map((e) =>
    S([
      [e, 4.5, 2.05],
      [e, 5.35, 1.62],
    ]),
  ),
  ve = D(14.5, 18.7, 4, 7.2, 0, 2.6, 0.4),
  ye = E(15.2, 0, 17.3, 1.65, 0.22, w(7.2), 3),
  be = [0.55, 1.05].map((e) =>
    S([
      [15.5, 7.2, e],
      [17, 7.2, e],
    ]),
  ),
  xe = E(17.7, 0.9, 18.4, 1.7, 0.16, w(7.2), 3),
  Se = [
    D(15.2, 16.4, 4.6, 5.8, 2.6, 3.25, 0.15),
    D(17, 18.2, 4.6, 5.8, 2.6, 3.25, 0.15),
  ],
  Ce = [
    [15.8, 5.2],
    [17.6, 5.2],
  ].map(([e, t]) => x(ae(e, t, 0.4, C(3.25), 24), true)),
  F = 10.5,
  we = 15.5,
  Te = 8.5,
  I = 11.8,
  Ee = 2.2,
  De = D(F, we, Te, I, 0, Ee, 0.5),
  Oe = E(11.1, 0.5, 14.9, 1.6, 0.3, w(I), 3),
  ke = [1.3, 0.85].map((e) =>
    S([
      [12.1, I, e],
      [14.3, I, e],
    ]),
  ),
  Ae = [1.3, 0.85].map((e) =>
    S([
      [11.55, I, e],
      [11.75, I, e],
    ]),
  ),
  je = S([
    [11, I, 2.55],
    [15, I, 2.55],
  ]),
  L = [3.5, 10.4],
  Me = 1.15,
  Ne = 0.25,
  Pe = ae(L[0], L[1], Me, C(Ne)),
  Fe = ae(L[0], L[1], Me, C(0)),
  Ie = x(Pe, true),
  Le = se(Pe, Fe),
  Re = x(Fe, true),
  ze = y(L[0], L[1], Ne),
  R = ze[0],
  z = ze[1],
  B = 1.25,
  Be = `M${b(R - 17 * B)} ${b(z - 6)}L${b(R - 17 * B)} ${b(z - 22 * B)}Q${b(R - 17 * B)} ${b(z - 42 * B)} ${b(R)} ${b(z - 42 * B)}Q${b(R + 17 * B)} ${b(z - 42 * B)} ${b(R + 17 * B)} ${b(z - 22 * B)}L${b(R + 17 * B)} ${b(z - 6)}Z`,
  Ve = `M${b(R - 10 * B)} ${b(z - 57 * B)}a${10 * B} ${10 * B} 0 1 0 ${20 * B} 0a${10 * B} ${10 * B} 0 1 0 ${-20 * B} 0`,
  He = `M${b(R + 3 * B)} ${b(z - 31 * B)}h${b(10 * B)}v${b(8 * B)}h${b(-10 * B)}Z`,
  Ue = Be + Ve,
  We = (() => {
    let e = [];
    for (let t of [F, we])
      for (let n of [Te, I]) for (let r of [0, Ee]) e.push(y(t, n, r));
    e.sort((e, t) => e[0] - t[0] || e[1] - t[1]);
    let t = (e, t, n) =>
        (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]),
      n = [],
      r = [];
    for (let r of e) {
      for (; n.length >= 2 && t(n[n.length - 2], n[n.length - 1], r) <= 0;)
        n.pop();
      n.push(r);
    }
    for (let n of [...e].reverse()) {
      for (; r.length >= 2 && t(r[r.length - 2], r[r.length - 1], n) <= 0;)
        r.pop();
      r.push(n);
    }
    return n.slice(0, -1).concat(r.slice(0, -1));
  })(),
  Ge = (e) => {
    for (let t = 0; t < We.length; t++) {
      let n = We[t],
        r = We[(t + 1) % We.length];
      if ((r[0] - n[0]) * (e[1] - n[1]) - (r[1] - n[1]) * (e[0] - n[0]) < 0)
        return false;
    }
    return true;
  };
function Ke(e, t = 0.02) {
  let n = ce(e, t)
      .slice(1)
      .split(`L`)
      .map((e) => e.split(` `).map(Number)),
    r = [];
  for (let e = 0; e < n.length - 1; e++)
    for (let t = 0; t < 8; t++) {
      let i = t / 8;
      r.push([
        n[e][0] + (n[e + 1][0] - n[e][0]) * i,
        n[e][1] + (n[e + 1][1] - n[e][1]) * i,
      ]);
    }
  r.push(n[n.length - 1]);
  let i = r.findIndex(Ge);
  return (
    `M` +
    (i < 0 ? r : r.slice(0, Math.max(2, i)))
      .map((e) => `${b(e[0])} ${b(e[1])}`)
      .join(`L`)
  );
}
var qe = Ke([
  [3.75, 5.1],
  [3.75, 7.3],
  [11.6, 7.3],
  [11.6, 8.6],
]);
Ke([
  [9, 5.45],
  [9, 7.3],
]);
var Je = Ke([
    [16.6, 7.3],
    [16.6, 9.9],
    [15.55, 9.9],
  ]),
  Ye = Ke([
    [L[0] + Me + 0.05, L[1]],
    [10.45, L[1]],
  ]),
  Xe = [11.6, 7.3],
  Ze = (e) => e.map((e) => Math.round(e)),
  Qe = [Ze(y(5.5, 3.88, 1.05)), Ze([R, z - 40]), Ze(y(13, I, 1.05))],
  $e = Ze(y(10, 6.5, 1.2)),
  et = [74, 384],
  tt = Ze(y(3.75, 7.3, 0)),
  nt = Ze(y(Xe[0], Xe[1], 0)),
  rt = [et, Qe[1], tt, Qe[0], nt, Qe[2]],
  it = [3, 1, 5],
  V = o(),
  H = [`#ff6b4a`, `#6c63ff`, `#d7ff5f`],
  at = [`#ffb7a6`, `#c9c5ff`, `#f1ffc4`],
  ot = `#ec5a2a`,
  st = `#2338e6`,
  ct = [
    {
      x: 91,
      y: 31,
      r: 30,
      c: ot,
      pop: 0.08,
    },
    {
      x: 167,
      y: 46,
      r: 33,
      c: st,
      pop: 0.42,
    },
    {
      x: 168,
      y: 112,
      r: 17,
      c: st,
      pop: 0.58,
    },
    {
      x: 64,
      y: 125,
      r: 62.5,
      c: ot,
      pop: 0.22,
    },
  ],
  lt = {
    x: 128,
    y: 72,
    r: 17,
  },
  ut = (e) => [
    parseInt(e.slice(1, 3), 16),
    parseInt(e.slice(3, 5), 16),
    parseInt(e.slice(5, 7), 16),
  ],
  dt = (e, t, n) => {
    let r = ut(e),
      i = ut(t);
    return `rgb(${r.map((e, t) => Math.round(e + (i[t] - e) * n)).join(`,`)})`;
  },
  U = {
    x: 10,
    y: 22,
    w: 1110,
    h: 690,
  },
  ft = k,
  pt = ge,
  mt = ve,
  ht = De,
  W = [
    [
      ft.base,
      ...ft.v,
      ft.top,
      pe,
      ...A,
      me,
      j,
      ...M,
      pt.base,
      ...pt.v,
      pt.top,
      N,
      P,
      ..._e,
      mt.base,
      ...mt.v,
      mt.top,
      ye,
      ...be,
      xe,
      ...Se.flatMap((e) => [e.base, ...e.v, e.top]),
      ...Ce,
      qe,
      he,
    ],
    [O, de, Ie, Le, Je, Ye, He, Ue],
    [ht.base, ...ht.v, ht.top, je, ...Ae, ...ke, Oe],
  ],
  gt = W[0].length,
  _t = W[1].length,
  vt = W[2].length,
  yt = [
    W[0].map((e, t) =>
      t === gt - 2 ? `ch-route ch-route-c` : t === gt - 1 ? `ch-attwin` : ``,
    ),
    W[1].map((e, t) =>
      t >= 4 && t <= 5 ? `ch-route ch-route-i` : t >= 6 ? `ch-gateline` : ``,
    ),
    W[2].map((e, t) =>
      t === vt - 1 ? `ch-salwin` : t >= 5 ? `ch-salrow` : ``,
    ),
  ],
  G = Qe,
  [K, bt, xt] = G,
  St = [
    `M${K[0] + 18} ${K[1] - 13}L${K[0] + 112} ${K[1] - 80}`,
    `M${bt[0]} ${bt[1] - 30}V${bt[1] - 92}`,
    `M${xt[0]} ${xt[1] + 26}V${xt[1] + 168}`,
  ],
  Ct = [
    {
      x: K[0] + 118,
      y: K[1] - 80,
      cls: `ch-lab-r`,
    },
    {
      x: bt[0],
      y: bt[1] - 98,
      cls: `ch-lab-t`,
    },
    {
      x: xt[0],
      y: xt[1] + 174,
      cls: `ch-lab-b`,
    },
  ],
  q = et,
  wt = rt,
  J = [
    {
      name: `Attendance`,
      title: `Site attendance`,
      body: `Staff check in at each customer location, on the agreed setup.`,
      kind: `shift`,
    },
    {
      name: `Staff transfer`,
      title: `Staff transfers`,
      body: `When someone moves to another location, their records follow.`,
      kind: `field`,
    },
    {
      name: `Salary`,
      title: `Salary details`,
      body: `Checked records from every location, ready for salary preparation.`,
      kind: `salary`,
    },
  ],
  Tt = [
    {
      x: K[0] - 30,
      y: K[1] + 22,
      cls: `ch-card-bl`,
    },
    {
      x: bt[0] + 38,
      y: bt[1] + 24,
      cls: `ch-card-r`,
    },
    {
      x: xt[0] - 38,
      y: xt[1],
      cls: `ch-card-l`,
    },
  ],
  Et = 1.35,
  Dt = [1.35, 2],
  Ot = 1.7,
  kt = 3.2,
  Y = 3.7,
  At = 1.9,
  jt = (e, t, n, r) =>
    Array.from(
      {
        length: e,
      },
      (i, a) => {
        let o = t + ((n - t - r) * a) / Math.max(1, e - 1);
        return [o, o + r];
      },
    ),
  Mt = [
    [...jt(gt - 2, 0.3, 1.5, 0.36), [1.3, 1.55], [1.4, 1.65]],
    [
      [0, 0.95],
      [0.25, 1],
      [0.5, 0.95],
      [0.6, 1.05],
      [0.9, 1.3],
      [0.95, 1.4],
      [1.2, 1.45],
      [1.25, 1.6],
    ],
    [...jt(vt - 1, 0.6, 1.45, 0.36), [1.35, 1.65]],
  ].map((e) => e.map(([e, t]) => [e * At, t * At])),
  Nt = [[gt - 1], [_t - 1], [0, vt - 1]],
  Pt = Nt.map((e, t) => Y + Mt[t][e[0]][0]),
  Ft = Nt.map((e, t) => Y + Mt[t][e[e.length - 1]][1]),
  It = [3.4000000000000004, 3.3000000000000003, 3.5],
  Lt = [5.98, 7.595],
  Rt = 0.7,
  zt = [7.694999999999999, 8.645],
  Bt = 3.8,
  Vt = 7.295,
  Ht = 7.795,
  Ut = 8.495,
  Wt = 0.8,
  Gt = (e) => (e < 0 ? 0 : e > 1 ? 1 : e),
  X = (e, t, n) => Gt((e - t) / (n - t)),
  Z = (e, t, n) => e + (t - e) * n,
  Q = (e) => 1 - (1 - e) ** 3,
  $ = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  Kt = (e) => -(Math.cos(Math.PI * e) - 1) / 2,
  qt = (e) => (e <= 0 ? 0 : 1 - Math.exp(-7 * e) * Math.cos(10 * e)),
  Jt = (e, t) => {
    let n = [],
      r = 0;
    for (let t = 1; t < e.length; t++) {
      let i = Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
      (n.push(i), (r += i));
    }
    let i = Gt(t) * r;
    for (let t = 0; t < n.length; t++) {
      if (i <= n[t]) {
        let r = i / n[t];
        return [Z(e[t][0], e[t + 1][0], r), Z(e[t][1], e[t + 1][1], r)];
      }
      i -= n[t];
    }
    return e[e.length - 1];
  },
  Yt = (() => {
    let e = 0,
      t = [0];
    for (let n = 1; n < wt.length; n++)
      ((e += Math.hypot(wt[n][0] - wt[n - 1][0], wt[n][1] - wt[n - 1][1])),
        t.push(e));
    return t.map((t) => t / e);
  })(),
  Xt = it,
  Zt = (e, t) => ({
    left: `${((e - U.x) / U.w) * 100}%`,
    top: `${((t - U.y) / U.h) * 100}%`,
  });
function Qt({ kind: e, color: t }) {
  return e === `shift` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>City Mall site</span>
      <span className="ch-dim">08:00</span>
      <b
        style={{
          color: t,
        }}
      >
        Checked in ✓
      </b>
    </div>
  ) : e === `field` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>Site 2 → Site 4</span>
      <span className="ch-dim">Mon</span>
      <b
        style={{
          color: t,
        }}
      >
        Updated ✓
      </b>
    </div>
  ) : (
    <div className="ch-mini ch-mini-hours">
      <div className="ch-mini-row">
        <span>Locations checked</span>
        <b>12 / 12</b>
      </div>
      <div className="ch-bar">
        <i
          style={{
            background: t,
          }}
        />
      </div>
      <div className="ch-mini-row ch-dim">
        <span>Corrections approved</span>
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
var $t = new Set(),
  en = 3.5;
function Cmp_tn({
  category: e = `By industry`,
  title: t = `Staffing & Facilities`,
  labelTarget: n = `.ed-eyebrow`,
  storageKey: i = `bubbl-intro-staffing`,
}) {
  let a = h.useRef(null),
    o = h.useRef(null),
    s = h.useRef(null),
    c = h.useRef(() => {}),
    [l, u] = h.useState(true),
    [d, f] = h.useState(false),
    [p, m] = h.useState(-1),
    [ee, g] = h.useState(false),
    _ = h.useRef(0),
    [ne] = h.useState(() => $t.has(i));
  (h.useEffect(() => g(true), []),
    h.useEffect(() => {
      if (!ee) return;
      let e = a.current,
        t = o.current,
        r = s.current;
      if (!e || !t) return;
      let l = e.closest(`section`) || document.body,
        d = new URLSearchParams(window.location.search).has(`intro`),
        p = !d && window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        m = (e) => t.querySelector(e),
        h = (e) => Array.from(t.querySelectorAll(e)),
        te = W.map((e, t) => {
          let n = h(`[data-pen="${t}"]`),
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
        g = [0, 1, 2].map((e) => m(`[data-head="${e}"]`)),
        _ = h(`[data-lead]`).map((e) => {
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
        v = h(`[data-pulse]`),
        y = h(`[data-hit]`),
        b = m(`[data-card]`),
        x = m(`[data-fills]`),
        S = Array.from(e.querySelectorAll(`[data-label]`)),
        re = r ? r.querySelector(`svg`) : null,
        C = r ? r.querySelector(`[data-logo]`) : null,
        w = r ? Array.from(r.querySelectorAll(`[data-lg]`)) : [],
        T = r ? Array.from(r.querySelectorAll(`[data-lt]`)) : [],
        ie = r ? r.querySelector(`[data-lbridge]`) : null,
        E = r ? r.querySelector(`[data-lglow]`) : null,
        ae = r ? r.querySelector(`[data-limg]`) : null,
        oe = r ? r.querySelector(`[data-ltg]`) : null,
        se = r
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
        ce = r ? Array.from(r.querySelectorAll(`[data-ring]`)) : [],
        D = r ? r.querySelector(`.ch-title`) : null,
        le = r ? r.querySelector(`.ch-title-eye`) : null,
        ue = r ? r.querySelector(`.ch-title-main`) : null,
        O = r ? r.querySelector(`.ch-skip`) : null,
        de = r ? r.querySelector(`[data-skipring]`) : null;
      l.classList.add(`ch-host`, `ch-on`);
      let fe = {
          label: false,
          copy: false,
          nav: false,
          ready: false,
        },
        k = (e, t) => {
          fe[e] || ((fe[e] = true), l.classList.add(t));
        },
        pe = performance.now(),
        A = null,
        me = Wt,
        j = false,
        M = 0,
        he = -1,
        ge = true,
        N = 0,
        P = 0;
      ((j = !d && !p && ne), $t.add(i));
      let _e = (e) => {
          if (p) return 38.495;
          if (!A) return j ? e + en : e;
          let t = Gt((e - A.r) / me);
          return t < 1
            ? A.t + (Ut - A.t) * (j ? Q(t) : $(t))
            : Ut + (e - A.r - me);
        },
        ve = 0,
        ye = 0,
        be = () => {
          !A &&
            ve < 8.194999999999999 &&
            ((A = {
              r: ye,
              t: ve,
            }),
            (me = Wt));
        };
      c.current = be;
      let xe = (e) => {
          [`ArrowDown`, `PageDown`, ` `, `End`, `Escape`].includes(e.key) &&
            be();
        },
        Se = () => be();
      (window.addEventListener(`wheel`, Se, {
        passive: true,
      }),
        window.addEventListener(`touchmove`, Se, {
          passive: true,
        }),
        window.addEventListener(`keydown`, xe));
      let Ce = new IntersectionObserver(
        (e) => {
          ((ge = e[0].isIntersecting),
            ge && !M && (M = requestAnimationFrame(we)));
        },
        {
          threshold: 0,
        },
      );
      Ce.observe(e);
      let F = (e, t, n) => e && e.setAttribute(t, n);
      function we(e) {
        M = 0;
        let i = (e - pe) / 1e3,
          a = _e(i);
        ((ve = a), (ye = i));
        let o = he < 0 ? 1 / 60 : Math.max(1 / 240, (e - he) / 1e3);
        ((he = e),
          j &&
            (k(`label`, `ch-ph-label`),
            k(`nav`, `ch-ph-nav`),
            a >= 3.8 && k(`copy`, `ch-ph-copy`)),
          a >= Bt && k(`label`, `ch-ph-label`),
          a >= Vt && k(`copy`, `ch-ph-copy`),
          a >= Ht && k(`nav`, `ch-ph-nav`),
          a >= Ut &&
            !fe.ready &&
            ((fe.ready = true), f(true), setTimeout(() => u(false), 50)));
        let s = (e, t, n) => {
          let r = te[e].parts[t],
            i = r.el.getPointAtLength(r.len * n);
          return [i.x, i.y];
        };
        (W.forEach((e, n) => {
          te[n].parts.forEach((e, t) => {
            let r = Kt(X(a, Y + Mt[n][t][0], Y + Mt[n][t][1]));
            ((e.el.style.strokeDashoffset = `${(e.len * (1 - r)).toFixed(2)}`),
              (e.el.style.visibility = r > 0.001 ? `visible` : `hidden`));
          });
          let r = g[n];
          if (a < Pt[n]) {
            r.style.opacity = `0`;
            return;
          }
          let i,
            o,
            c = 11,
            l = Nt[n];
          if (a < Ft[n])
            for (let e = 0; e < l.length; e++) {
              let [t, r] = Mt[n][l[e]];
              if (a <= Y + r) {
                if (a >= Y + t) [i, o] = s(n, l[e], Kt(X(a, Y + t, Y + r)));
                else {
                  let r = Y + Mt[n][l[e - 1]][1],
                    c = $(X(a, r, Y + t)),
                    u = s(n, l[e - 1], 1),
                    d = s(n, l[e], 0);
                  ((i = Z(u[0], d[0], c)), (o = Z(u[1], d[1], c)));
                }
                break;
              }
            }
          else {
            let e = $(X(a, Ft[n], Ft[n] + Rt)),
              t = s(n, l[l.length - 1], 1);
            ((i = Z(t[0], G[n][0], e)),
              (o = Z(t[1], G[n][1], e)),
              (c = Z(11, 15, e)));
          }
          ((r.style.opacity = j ? `${$(X(a, Pt[n], Pt[n] + 0.35))}` : `1`),
            F(
              r,
              `transform`,
              `translate(${i.toFixed(2)} ${o.toFixed(2)}) scale(${(c / 15).toFixed(3)})`,
            ));
          let u = Ft[n] + Rt;
          if (a > u + 0.05) {
            let e = Q(X(a, u + 0.05, u + 0.4));
            ((_[n].el.style.strokeDashoffset = `${_[n].l * (1 - e)}`),
              (_[n].el.style.visibility = e > 0.001 ? `visible` : `hidden`));
          }
          a > u + 0.2 &&
            !S[n].dataset.in &&
            ((S[n].dataset.in = `1`),
            t.querySelector(`[data-hot="${n}"]`).setAttribute(`data-in`, `1`));
        }),
          (x.style.opacity = `${Q(X(a, Lt[0], Lt[1]))}`),
          (b.style.opacity = `${Q(X(a, 4.3, 5.1))}`));
        let c = -1;
        if (a >= zt[0] && a < zt[1] + 0.2) c = (a - zt[0]) / (zt[1] - zt[0]);
        else if (!p && a > 9) {
          let e = (a - 9) % 6.5;
          e < 1.1 && (c = e / 0.9);
        }
        if (
          (v.forEach((e, t) => {
            let n = c - t * 0.03;
            if (c < 0 || n < 0 || n > 1) {
              e.style.opacity = `0`;
              return;
            }
            let [r, i] = Jt(wt, n);
            (F(e, `cx`, r.toFixed(1)),
              F(e, `cy`, i.toFixed(1)),
              (e.style.opacity = `${(1 - t / v.length) * (1 - X(c, 1, 1.25))}`));
          }),
          y.forEach((e, t) => {
            let n = Yt[Xt[t]],
              r = c < 0 ? 0 : X(c, n, n + 0.4);
            r <= 0 || r >= 1
              ? (e.style.opacity = `0`)
              : (F(e, `r`, (16 + 44 * Q(r)).toFixed(1)),
                (e.style.opacity = `${(1 - r) * 0.8}`));
          }),
          r && re && a < 8.594999999999999)
        ) {
          (N !== innerWidth || P !== innerHeight) &&
            ((N = innerWidth),
            (P = innerHeight),
            re.setAttribute(`viewBox`, `0 0 ${N} ${P}`));
          let e = N < 700,
            s = l.getBoundingClientRect(),
            c = Math.max(0, s.top),
            u = Math.min(P, s.bottom),
            d = Math.max(240, u - c);
          r.style.clipPath = `inset(${c.toFixed(0)}px 0 ${Math.max(0, P - u).toFixed(0)}px 0)`;
          let f = e
            ? Math.max(0.7, Math.min(1, N / 430))
            : Math.max(0.6, Math.min(1.25, Math.min(N / 1440, d / 800)));
          O && (O.style.top = `${(u - (e ? 64 : 72)).toFixed(0)}px`);
          let p = t.getScreenCTM(),
            m = p ? p.a : 1,
            ee = (e, t) =>
              p ? [p.a * e + p.c * t + p.e, p.b * e + p.d * t + p.f] : [e, t],
            h = [N / 2, c + d * 0.5],
            g = [N / 2, c + d * 0.5 - (e ? 92 : 118) * f],
            _ = $(X(a, Dt[0], Dt[1])),
            ne = Z((e ? 0.58 : 0.66) * f, (e ? 0.4 : 0.44) * f, _),
            v = 1 + 0.035 * Math.sin(Math.PI * X(a, 0.95, Et)),
            y = [
              Z(h[0], g[0], _),
              Z(h[1], g[1], _) +
                (a > Dt[1] ? Math.sin((a - Dt[1]) * 2.6) * 2.5 * f : 0),
            ],
            b = (e) => [
              y[0] + (ct[e].x - 100) * ne * v,
              y[1] + (ct[e].y - 95) * ne * v,
            ];
          if (a < 3.5500000000000003 && !j) {
            ((C.style.opacity = `1`),
              ct.forEach((e, t) => {
                let n = qt(a - e.pop),
                  r =
                    t === 1 || t === 2
                      ? (1 - Q(X(a, e.pop, e.pop + 0.6))) * 26
                      : 0,
                  i = e.r * Gt(n) * (n > 1 ? n : 1);
                [w[t], T[t]].forEach((t) => {
                  (F(t, `cx`, (e.x - 100 + r).toFixed(2)),
                    F(t, `cy`, (e.y - 95 - r * 0.4).toFixed(2)),
                    F(t, `r`, Math.max(0.01, i).toFixed(2)));
                });
              }));
            let e = Q(X(a, 0.72, 1.12));
            (F(ie, `r`, (lt.r * e).toFixed(2)),
              F(
                C,
                `transform`,
                `translate(${y[0].toFixed(1)} ${y[1].toFixed(1)}) scale(${(ne * v).toFixed(4)})`,
              ),
              (E.style.opacity = `${0.55 * X(a, 0.2, 0.9)}`));
            let t = Q(X(a, 0.95, 1.3)),
              n = 1 - Q(X(a, kt, 3.5500000000000003));
            ((ae.style.opacity = `${t * n}`),
              (C.style.opacity = `${n}`),
              (oe.style.opacity = `${1 - t}`));
          } else C.style.opacity = `0`;
          for (let e = 0; e < 4; e++) {
            let t = se[e];
            if (a < kt || (e < 3 && a >= Pt[e]) || (e === 3 && a > 5.35)) {
              ((t.g.style.opacity = `0`), (t.prev = null));
              continue;
            }
            let n = b(e),
              r = ct[e].r * ne,
              i,
              s,
              c,
              l,
              u = 1;
            if (e < 3) {
              let t = $(X(a, It[e], Pt[e])),
                o = te[e].parts[Nt[e][0]].el.getPointAtLength(0),
                [u, d] = ee(o.x, o.y),
                p = u - n[0],
                h = d - n[1],
                g = Math.hypot(p, h) || 1,
                _ = Math.sin(Math.PI * t) * (e - 1) * 120 * f;
              ((i = Z(n[0], u, t) - (h / g) * _),
                (s = Z(n[1], d, t) + (p / g) * _),
                (c = Z(r, 11 * m, t)),
                (l = dt(ct[e].c, H[e], $(X(a, It[e], Pt[e])))));
            } else {
              let e = $(X(a, 3.25, 4.7)),
                [t, o] = ee($e[0], $e[1]);
              ((i = Z(n[0], t, e)),
                (s = Z(n[1], o, e)),
                (c = Z(r, 120 * m, $(X(a, 3.5, 5.300000000000001)))),
                (l = dt(ot, `#6c63ff`, $(X(a, 3.4000000000000004, 4.7)))),
                (u = 1 - $(X(a, 4.1000000000000005, 5.300000000000001))));
            }
            if (
              (j && (u = 0),
              (t.g.style.opacity = `${u}`),
              F(t.c, `cx`, i.toFixed(1)),
              F(t.c, `cy`, s.toFixed(1)),
              F(t.c, `r`, Math.max(0.1, c).toFixed(2)),
              F(t.c, `fill`, l),
              F(t.hl, `cx`, i.toFixed(1)),
              F(t.hl, `cy`, s.toFixed(1)),
              F(t.hl, `r`, Math.max(0.1, c).toFixed(2)),
              F(t.glow, `cx`, i.toFixed(1)),
              F(t.glow, `cy`, s.toFixed(1)),
              F(t.glow, `r`, Math.max(0.1, c * 2.2).toFixed(2)),
              F(t.stop, `stop-color`, l),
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
                  F(t.tail, `x`, (-d).toFixed(1)),
                  F(t.tail, `y`, (-c).toFixed(1)),
                  F(t.tail, `width`, d.toFixed(1)),
                  F(t.tail, `height`, (2 * c).toFixed(1)),
                  F(t.tail, `rx`, c.toFixed(1)),
                  F(
                    t.tail,
                    `transform`,
                    `translate(${i.toFixed(1)} ${s.toFixed(1)}) rotate(${p.toFixed(1)})`,
                  ))
                : (t.tail.style.opacity = `0`));
          }
          let [x, S] = ee($e[0], $e[1]),
            fe = [
              [1.1500000000000001, y[0], y[1], 130, `#f7f7f2`, 0.8],
              [kt, y[0], y[1], 80, `#f7f7f2`, 0.55],
              [4.5, x, S, (240 * m) / f, `#6c63ff`, 1.6],
            ];
          if (
            (ce.forEach((e, t) => {
              let [n, r, i, o, s, c] = fe[t],
                l = X(a, n, n + c);
              j || l <= 0 || l >= 1
                ? (e.style.opacity = `0`)
                : (F(e, `cx`, r.toFixed(1)),
                  F(e, `cy`, i.toFixed(1)),
                  F(e, `r`, (10 + o * f * Q(l)).toFixed(1)),
                  F(e, `stroke`, s),
                  (e.style.opacity = `${(1 - l) * 0.5}`));
            }),
            D)
          ) {
            let t = D.offsetWidth,
              r = le.offsetHeight,
              i = N / 2 - t / 2,
              o = g[1] + (e ? 62 : 82) * f,
              s = $(X(a, kt, 3.9000000000000004)),
              c = i,
              u = o,
              d = 1,
              p =
                l.querySelector(n) ||
                l.querySelector(`.ed-crumbs [aria-current]`) ||
                l.querySelector(`.ed-eyebrow`);
            if (p && s > 0) {
              let e = p.getBoundingClientRect(),
                t = ue.offsetHeight || 1,
                n = Math.max(0.08, Math.min(1, (e.height * 1.35) / t));
              ((c = Z(i, e.left, s)),
                (u = Z(o, e.top - r * n, s)),
                (d = Z(1, n, s)));
            }
            D.style.transform = `translate(${c.toFixed(1)}px, ${u.toFixed(1)}px) scale(${d.toFixed(4)})`;
            let m = Q(X(a, 1.8199999999999998, 2.55));
            ((ue.style.transform = `translateY(${((1 - m) * 105).toFixed(1)}%)`),
              (le.style.transform = `translateY(${((1 - Q(X(a, Ot, 2.3))) * 12).toFixed(1)}px)`),
              (le.style.opacity = `${X(a, Ot, 2.15) * (1 - X(a, kt, 3.4000000000000004))}`),
              (D.style.opacity = j
                ? `0`
                : `${a >= Ot ? 1 - X(a, 3.6999999999999997, 4) : 0}`));
          }
          if (O) {
            let e =
              Math.min(X(a, 0.3, 0.6), 1 - X(a, 6.795, 7.194999999999999)) *
              (A ? 1 - X(i, A.r, A.r + 0.2) : 1);
            ((O.style.opacity = `${j ? 0 : e}`),
              (O.style.pointerEvents = e > 0.5 && !j ? `auto` : `none`),
              de &&
                (de.style.strokeDashoffset = `${(69.1 * (1 - Gt(a / 7.194999999999999))).toFixed(1)}`));
          }
        }
        !p && ge && (M = requestAnimationFrame(we));
      }
      return (
        p ? we(performance.now()) : (M = requestAnimationFrame(we)),
        () => {
          (cancelAnimationFrame(M),
            Ce.disconnect(),
            window.removeEventListener(`wheel`, Se),
            window.removeEventListener(`touchmove`, Se),
            window.removeEventListener(`keydown`, xe),
            l.classList.remove(
              `ch-host`,
              `ch-on`,
              `ch-ph-label`,
              `ch-ph-copy`,
              `ch-ph-nav`,
            ));
        }
      );
    }, [ee]),
    h.useEffect(() => {
      if (
        !d ||
        window.matchMedia(`(hover: hover) and (pointer: fine)`).matches ||
        window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      )
        return;
      let e = 0,
        t = setInterval(() => {
          Date.now() - _.current < 8e3 || m([1, 0, 2][e++ % 3]);
        }, 3400);
      return () => clearInterval(t);
    }, [d]));
  let v = h.useRef(0),
    y = (e) => {
      (clearTimeout(v.current), m(e));
    },
    b = () => {
      (clearTimeout(v.current), (v.current = setTimeout(() => m(-1), 160)));
    };
  h.useEffect(() => () => clearTimeout(v.current), []);
  let x = (e) => {
      ((_.current = Date.now()), clearTimeout(v.current), m(e));
    },
    S = (e) => ({
      onPointerEnter: (t) => {
        t.pointerType === `mouse` && y(e);
      },
      onPointerLeave: (e) => {
        e.pointerType === `mouse` && b();
      },
      onClick: () => x(e),
    }),
    re = (e) => ({
      tabIndex: d ? 0 : -1,
      role: `button`,
      "aria-label": `${J[e].title}: ${J[e].body}`,
      "aria-pressed": p === e,
      ...S(e),
      onFocus: (t) => {
        t.target.matches && t.target.matches(`:focus-visible`) && y(e);
      },
      onBlur: () => b(),
      onKeyDown: (t) => {
        ((t.key === `Enter` || t.key === ` `) && (t.preventDefault(), x(e)),
          t.key === `Escape` && m(-1));
      },
    }),
    C = (e) => {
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
    w = () => {
      let e = a.current;
      e && (e.style.setProperty(`--mx`, `0`), e.style.setProperty(`--my`, `0`));
    },
    T = p >= 0 ? J[p] : null;
  return (
    <>
      <div
        ref={a}
        className={`ch-stage fh-stage sh-stage${d ? ` is-ready` : ``}`}
        data-active={p}
        onPointerMove={C}
        onPointerLeave={w}
      >
        <div className="ch-aura" />
        <div className="ch-tilt">
          <svg
            ref={o}
            className="ch-svg"
            viewBox={`${U.x} ${U.y} ${U.w} ${U.h}`}
            role="img"
            aria-label="Customer locations in rounded isometric line art on a glass base: a glass office tower, a shop with an awning and a facility with rooftop units, all linked to your office at the front, with a staff badge figure on a pad. Three Bubbl hotspots: attendance at the tower reader, staff transfers at the badge figure, salary details at your office."
          >
            <defs>
              {H.map((e, t) => (
                <>
                  <radialGradient id={`chab${t}`} cx="34%" cy="30%" r="78%">
                    <stop offset="0%" stopColor={at[t]} />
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
              <path d={O} fill="#2a2468" />
              <ellipse
                cx={$e[0]}
                cy={$e[1] + 90}
                rx="360"
                ry="150"
                fill="url(#fhFloor)"
              />
              <path d={Re} fill="#3a2ba8" />
              <path d={Ie} fill="#332c86" />
              <path d={ft.front} fill="url(#fhWall)" />
              <path d={ft.side} fill="url(#fhWall2)" />
              <path d={ft.top} fill="#25235a" />
              <path d={pe} fill="rgba(143,136,255,.2)" />
              <path d={j} fill="rgba(143,136,255,.16)" />
              <path d={me} fill="rgba(143,136,255,.22)" />
              <path d={he} className="ch-attfill" />
              <path d={pt.front} fill="url(#fhWall)" />
              <path d={pt.side} fill="url(#fhWall2)" />
              <path d={pt.top} fill="#1d1d46" />
              <path d={N} fill="rgba(143,136,255,.2)" />
              <path d={P} fill="#1c1a3f" />
              <path d={P} fill="url(#fhRoof)" />
              <path d={mt.front} fill="url(#fhWall)" />
              <path d={mt.side} fill="url(#fhWall2)" />
              <path d={mt.top} fill="#1d1d46" />
              <path d={ye} fill="rgba(143,136,255,.16)" />
              {Se.map((e, t) => (
                <g key={`u${t}`}>
                  <path d={e.front} fill="#2c2561" />
                  <path d={e.side} fill="#241f52" />
                  <path d={e.top} fill="#3a3380" />
                </g>
              ))}
              {Ce.map((e, t) => (
                <path key={`fn${t}`} d={e} fill="rgba(143,136,255,.25)" />
              ))}
              <path d={ht.front} fill="url(#fhWall)" />
              <path d={ht.side} fill="url(#fhWall2)" />
              <path d={ht.top} fill="#1d1d46" />
              <path d={Oe} className="ch-salfill" />
              <path d={Ue} fill="#4b43c9" />
              <path d={Ue} className="ch-gateglow" />
            </g>
            {W.map((e, t) =>
              e.map((e, n) => (
                <path
                  key={`${t}-${n}`}
                  data-pen={t}
                  className={`ch-line ch-p${t} ${yt[t][n] || ``}`}
                  d={e}
                />
              )),
            )}
            {St.map((e, t) => (
              <path
                key={t}
                data-lead={t}
                className={`ch-lead ch-p${t}`}
                d={e}
                stroke={H[t]}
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
                stroke={H[e]}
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
                {...re(e)}
              >
                <circle
                  className="ch-halo"
                  cx={G[e][0]}
                  cy={G[e][1]}
                  r={30}
                  fill={H[e]}
                  stroke={H[e]}
                />
                <circle
                  className="ch-halo2"
                  cx={G[e][0]}
                  cy={G[e][1]}
                  r={30}
                  stroke={H[e]}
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
          {Ct.map((e, t) => (
            <button
              key={t}
              data-label={t}
              className={`ch-label ${e.cls}${p === t ? ` is-on` : ``}`}
              style={{
                ...Zt(e.x, e.y),
                "--c": H[t],
              }}
              tabIndex={-1}
              aria-hidden="true"
              {...S(t)}
            >
              <span className="ch-ldot" />
              {J[t].name}
            </button>
          ))}
          {[0, 1, 2].map((e) => (
            <div
              key={e}
              className={`ch-card ${Tt[e].cls}${p === e ? ` is-on` : ``}`}
              style={{
                ...Zt(Tt[e].x, Tt[e].y),
                "--c": H[e],
              }}
              aria-hidden={p !== e}
            >
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {J[e].title}
              </div>
              <p>{J[e].body}</p>
              <Qt kind={J[e].kind} color={H[e]} />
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
                "--c": H[e],
              }}
              onClick={() => {
                ((_.current = Date.now()), m((t) => (t === e ? -1 : e)));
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
            "--c": T ? H[p] : H[0],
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
              <Qt kind={T.kind} color={H[p]} />
            </div>
          )}
        </div>
      </div>
      {ee &&
        l &&
        te.createPortal(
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
                  {ct.map((e, t) => (
                    <circle key={t} data-lg={t} fill={e.c} />
                  ))}
                  <circle
                    data-lbridge
                    cx={lt.x - 100}
                    cy={lt.y - 95}
                    r={0}
                    fill="#8a3fb0"
                  />
                </g>
                <g data-ltg>
                  {ct.map((e, t) => (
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
                      stopColor={e === 3 ? `#ff6b4a` : H[e]}
                      stopOpacity="0"
                    />
                    <stop
                      offset="100%"
                      stopColor={e === 3 ? `#ff6b4a` : H[e]}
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
var nn = {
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
  rn = `staffing`,
  Cmp_an = class extends h.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          menuOpen: false,
        }));
    }
    componentDidMount() {
      try {
        document.title = `Staff Attendance Across Customer Sites — Bubbl`;
        let e = document.querySelector(`meta[name="description"]`);
        e &&
          e.setAttribute(
            `content`,
            `Track staff attendance across customer locations. Review corrections and use checked records to prepare salaries with Bubbl.`,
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
            t = document.querySelector(`svg.sf-plant-svg`);
          (e && t && (t.pauseAnimations(), t.setCurrentTime(6.5)),
            (this._iv = setInterval(() => {
              let e = document.querySelector(`.sf-plant[data-chs]`),
                t = e && e.querySelector(`svg.sf-plant-svg`);
              if (!t || !t.getCurrentTime) return;
              let n = t.getCurrentTime() % 14,
                r = 0;
              (nn[rn].forEach((e, t) => {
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
            from: rn,
          },
        }));
    }
    renderVals() {
      let e = nn[rn];
      return {
        chs: e.map((e) => e[1]).join(`,`),
        chBtns: e.map((e) => ({
          l: e[0],
          pick: (t) => {
            try {
              let n = t.target.closest(`.sf-plant`),
                r = n && n.querySelector(`svg.sf-plant-svg`);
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
            className="sf-site"
            id="top"
            style={{
              fontFamily: `'Manrope',sans-serif`,
              background: `#10131c`,
            }}
          >
            <section className="sf-scene sf-scene-dark sf-scene-shift sf-dhero ch-host ch-on">
              <Cmp_u selector=".sf-nav" />
              <nav
                className="sf-nav sf-container"
                aria-label="Main"
                onKeyDown={e.navKey}
              >
                <a
                  className="sf-nav-logo"
                  href="/"
                  aria-label="Bubbl home"
                  onClick={(e) => this.go(e, `/`)}
                >
                  <img src={s} alt="Bubbl" />
                </a>
                <div
                  className="sf-nav-links"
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
                      className="sf-chev"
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
                      <div className="sf-mega">
                        <div>
                          <p className="sf-mega-label">BY INDUSTRY</p>
                          <a
                            className="sf-mega-link"
                            href="/industries/manufacturing"
                            onClick={(e) =>
                              this.go(e, `/industries/manufacturing`)
                            }
                          >
                            <strong>Manufacturing</strong>
                            <span>For factories and shift workers</span>
                          </a>
                          <a
                            className="sf-mega-link"
                            href="/industries/logistics"
                            onClick={(e) => this.go(e, `/industries/logistics`)}
                          >
                            <strong>Logistics</strong>
                            <span>
                              For warehouses, delivery centres and field staff
                            </span>
                          </a>
                          <a
                            className="sf-mega-link"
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
                            className="sf-mega-link"
                            href="/industries/staffing-facilities"
                            onClick={(e) =>
                              this.go(e, `/industries/staffing-facilities`)
                            }
                          >
                            <strong>{"Staffing & Facilities"}</strong>
                            <span>For staff working at customer locations</span>
                          </a>
                          <a
                            className="sf-mega-link"
                            href="/industries/education"
                            onClick={(e) => this.go(e, `/industries/education`)}
                          >
                            <strong>Educational Institutions</strong>
                            <span>For schools, teachers and support staff</span>
                          </a>
                          <a
                            className="sf-mega-link"
                            href="/industries/it-saas"
                            onClick={(e) => this.go(e, `/industries/it-saas`)}
                          >
                            <strong>IT / SaaS</strong>
                            <span>For IT and software companies</span>
                          </a>
                        </div>
                        <div>
                          <p className="sf-mega-label">BY PROFESSION</p>
                          <a
                            className="sf-mega-link"
                            href="/solutions/hr"
                            onClick={(e) => this.go(e, `/solutions/hr`)}
                          >
                            <strong>HR</strong>
                            <span>
                              Check attendance and resolve salary questions.
                            </span>
                          </a>
                          <a
                            className="sf-mega-link"
                            href="/solutions/admin"
                            onClick={(e) => this.go(e, `/solutions/admin`)}
                          >
                            <strong>Admin</strong>
                            <span>Manage staff IDs and building entry.</span>
                          </a>
                          <a
                            className="sf-mega-link"
                            href="/solutions/it"
                            onClick={(e) => this.go(e, `/solutions/it`)}
                          >
                            <strong>IT</strong>
                            <span>
                              Connect your systems and manage permissions.
                            </span>
                          </a>
                          <a
                            className="sf-mega-link"
                            href="/solutions/finance"
                            onClick={(e) => this.go(e, `/solutions/finance`)}
                          >
                            <strong>Finance</strong>
                            <span>
                              Check the attendance used to calculate salaries.
                            </span>
                          </a>
                          <a
                            className="sf-mega-link sf-mega-all"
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
                        <div className="sf-mega-feature">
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
                            className="sf-button sf-button-split-hover"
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
                  className="sf-button sf-button-split-hover"
                  href="/contact"
                  onClick={(e) => this.go(e, `/contact`)}
                >
                  <span>Book a trial</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <Cmp_a />
              </nav>
              <div className="sf-container sf-dhero-grid">
                <div className="sf-dhero-copy">
                  <ol className="sf-crumbs" aria-label="Breadcrumb">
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
                    <li aria-current="page">{"Staffing & Facilities"}</li>
                  </ol>
                  <h1>
                    {"Track staff attendance "}
                    <span className="sf-lime">across customer locations.</span>
                  </h1>
                  <p className="sf-body sf-muted">
                    Bubbl brings attendance records from your customer locations
                    together. HR, administrators and salary teams can check the
                    details before preparing salaries.
                  </p>
                  <div className="sf-actions">
                    <a
                      className="sf-button sf-button-split-hover"
                      href="/contact"
                      onClick={(e) => this.go(e, `/contact`)}
                    >
                      <span>Book a trial</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      className="sf-button sf-button-secondary sf-button-split-hover"
                      href="#workflow"
                    >
                      <span>See how it works across locations</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <Cmp_tn
                  category="By industry"
                  title={`Staffing & Facilities`}
                  labelTarget=".sf-crumbs [aria-current]"
                  storageKey="bubbl-intro-staffing"
                />
              </div>
              <p className="sf-scroll-cue">
                {"Scroll to follow the deployment "}
                <span>↓</span>
              </p>
            </section>
            <section
              className="sf-scene sf-scene-light sf-scene-shift sf-who"
              id="who"
            >
              <div className="sf-container">
                <Cmp_m k="staffing" />
              </div>
            </section>
            <section
              className="sf-scene sf-scene-dark sf-scene-shift sf-work"
              id="how-they-work"
            >
              <div className="sf-container">
                <Cmp_f k="staffing" />
              </div>
            </section>
            <section
              className="sf-scene sf-scene-light sf-scene-shift sf-fit"
              id="workflow"
            >
              <div className="sf-container">
                <Cmp_ee k="staffing" />
              </div>
            </section>
            <section
              className="sf-scene sf-scene-dark sf-scene-shift sf-value"
              id="value"
            >
              <div className="sf-container">
                <Cmp_p k="staffing" go={(e, t) => this.go(e, t)} />
              </div>
            </section>
            <section
              className="sf-scene sf-scene-light sf-scene-shift sf-faqs"
              id="faqs"
            >
              <div className="sf-container sf-faq-grid">
                <div>
                  <h2>Before you start.</h2>
                </div>
                <div>
                  <details className="sf-faq">
                    <summary>
                      Can Bubbl cover several customer locations?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Yes. Bubbl supports multiple work locations. During the
                      trial, we agree who manages the account, which customer
                      records stay separate and who can see them.
                    </p>
                  </details>
                  <details className="sf-faq">
                    <summary>
                      Will customer managers be able to see our records?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      This depends on the account setup and permissions. We
                      agree which records they can see before giving them
                      access.
                    </p>
                  </details>
                  <details className="sf-faq">
                    <summary>
                      Can Bubbl calculate customer invoices from attendance?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      This solution covers staff records and salary preparation.
                      We need to confirm separately whether it supports your
                      customer billing rules and agreed rates.
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section
              className="sf-scene sf-scene-dark cta-band-sec"
              id="closing"
            >
              <div className="sf-container">
                <Cmp_d
                  title="Try Bubbl"
                  accent="at one customer location."
                  body="Start with one location and the team that checks its attendance. Plan a trial around how they record attendance, approve changes and prepare salary details."
                  support="Include your *supervisors*, *HR* and *salary teams* in the trial."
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
function on() {
  let t = e(),
    n = i();
  return <Cmp_an navigate={t} navType={n} />;
}
export { on as StaffingPage };
