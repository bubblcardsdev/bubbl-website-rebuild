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
import "./LogisticsPage.css";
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
  ie = (e, t, n, r, i, a, o) =>
    ne(e, t, n, r, i, o).map(([e, t]) => b(...a(e, t))),
  ae = (e, t, n, r, i, a, o) => S(ie(e, t, n, r, i, a, o), true),
  oe = (e, t, n, r, i = 32) =>
    Array.from(
      {
        length: i,
      },
      (a, o) => {
        let s = (o / i) * Math.PI * 2;
        return b(e + n * Math.cos(s), t + n * Math.sin(s), r);
      },
    );
function se(e) {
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
function ce(e, t) {
  let n = se(t),
    r = e.reduce((e, t) => (t[0] < e[0] ? t : e)),
    i = e.reduce((e, t) => (t[0] > e[0] ? t : e));
  return S([r, ...n, i]);
}
function le(e, t, n = 0.6, r = 6) {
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
  return (i.push(e[e.length - 1]), S(i.map(([e, n]) => b(e, n, t))));
}
function ue(e, t, n, r, i, a, o = 0.18) {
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
    top: ae(e, n, t, r, o, w(a), 4),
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
var de = ie(0, 0, 20, 13, 2, w(0), 8),
  fe = ie(0, 0, 20, 13, 2, w(-1), 8),
  pe = S(de, true),
  me = ce(de, fe),
  he = S(fe, true),
  E = 2.5,
  D = 11.5,
  O = 1.8,
  k = 7.2,
  A = 3.1,
  j = 7,
  ge = 9 / 2 / Math.sin(Math.PI / 4),
  _e = A - ge * Math.sin(Math.PI / 4),
  M = (e, t) => [
    j + ge * Math.cos((e * Math.PI) / 180),
    t,
    _e + ge * Math.sin((e * Math.PI) / 180),
  ],
  N = (e, t, n, r = 22) =>
    Array.from(
      {
        length: r + 1,
      },
      (i, a) => M(e + ((t - e) * a) / r, n),
    ),
  ve = C([
    [E, k, 0],
    [D, k, 0],
    [D, O, 0],
  ]),
  ye = [
    C([
      [E, k, 0],
      [E, k, A],
    ]),
    C([
      [D, k, 0],
      [D, k, A],
    ]),
    C([
      [D, O, 0],
      [D, O, A],
    ]),
  ],
  be = C([
    [E, k, A],
    [D, k, A],
    [D, O, A],
  ]),
  xe = C(N(135, 45, k)),
  Se = C(N(135, 45, O, 18)),
  Ce = C([M(135, k), M(135, O)]),
  we = [70, 90, 110].map((e) => C([M(e, k), M(e, O)])),
  P = C([...N(45, 135, k), ...N(135, 45, O)], true),
  Te = C([[E, k, 0], [D, k, 0], ...N(45, 135, k)], true),
  Ee = C(
    [
      [D, O, 0],
      [D, k, 0],
      [D, k, A],
      [D, O, A],
    ],
    true,
  ),
  De = [3.3, 7.4].map((e) => ae(e, 0, e + 3.3, 2.45, 0.32, re(k), 3)),
  Oe = [3.3, 7.4].flatMap((e) =>
    [0.75, 1.3, 1.85].map((t) =>
      C([
        [e + 0.35, k, t],
        [e + 2.95, k, t],
      ]),
    ),
  ),
  ke = ae(2.2, 0, 3.4, 2.15, 0.3, T(D), 3),
  Ae = ae(3.75, 1.15, 4.55, 1.95, 0.18, T(D), 3),
  je = C([
    [D, 3.95, 1.4],
    [D, 4.35, 1.4],
  ]),
  Me = [ue(3, 4.2, 7.7, 8.9, 0, 1.1), ue(4.45, 5.25, 8.1, 8.9, 0, 0.72)],
  Ne = Me.flatMap((e) => [e.base, ...e.v, e.top]),
  Pe = [
    C([
      [3.6, 8.9, 0.15],
      [3.6, 8.9, 0.95],
    ]),
    C([
      [3.6, 7.7, 1.1],
      [3.6, 8.9, 1.1],
    ]),
  ],
  F = [2.8, 11.6],
  Fe = 1.4,
  Ie = 0.3,
  Le = oe(F[0], F[1], Fe, Ie),
  Re = oe(F[0], F[1], Fe, 0),
  ze = S(Le, true),
  Be = ce(Le, Re),
  Ve = S(Re, true),
  He = S(oe(F[0], F[1], 0.85, Ie), true),
  Ue = b(F[0], F[1], Ie),
  We = 24,
  Ge = 72,
  I = [Ue[0], Ue[1] - Ge],
  Ke = Math.acos(We / Ge),
  qe = Math.sin(Ke) * We,
  Je = Math.cos(Ke) * We,
  Ye = `M${x(Ue[0])} ${x(Ue[1])}L${x(I[0] - qe)} ${x(I[1] + Je)}A${We} ${We} 0 1 1 ${x(I[0] + qe)} ${x(I[1] + Je)}Z`,
  Xe = `M${x(I[0] - 8.5)} ${x(I[1])}a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0`,
  Ze = S(oe(F[0], F[1], 0.32, Ie, 20), true),
  Qe = 15,
  $e = 19,
  et = 2.8,
  L = 7.2,
  tt = ue(Qe, $e, et, L, 0, 2.6, 0.5),
  nt = tt.base,
  rt = tt.v,
  it = tt.top,
  at = tt.front,
  ot = tt.side,
  st = ae(15.5, 0.55, 18.5, 2.15, 0.32, re(L), 3),
  ct = [1.8, 1.35, 0.9].map((e) =>
    C([
      [16.45, L, e],
      [18.05, L, e],
    ]),
  ),
  lt = [1.8, 1.35, 0.9].map((e) =>
    C([
      [15.9, L, e],
      [16.1, L, e],
    ]),
  ),
  ut = C([
    [15.5, L, 2.95],
    [18.5, L, 2.95],
  ]),
  dt = le(
    [
      [7, 7.3],
      [7, 8.7],
      [16, 8.7],
      [16, 7.3],
    ],
    0.02,
  ),
  ft = le(
    [
      [F[0] + Fe + 0.05, F[1]],
      [17.8, F[1]],
      [17.8, 7.3],
    ],
    0.02,
  ),
  pt = (e) => e.map((e) => Math.round(e)),
  mt = [pt(b(D, 4.15, 1.55)), pt(I), pt(b(17, L, 1.35))],
  ht = pt(b(9, 6, 1.5)),
  gt = [74, 384],
  _t = pt(b(7, 8.7, 0)),
  vt = pt(b(16, 8.7, 0)),
  yt = pt(b(7, k, 0.6)),
  bt = [gt, mt[1], yt, _t, vt, mt[2]],
  xt = [2, 1, 5],
  R = o(),
  z = [`#ff6b4a`, `#6c63ff`, `#d7ff5f`],
  St = [`#ffb7a6`, `#c9c5ff`, `#f1ffc4`],
  Ct = `#ec5a2a`,
  wt = `#2338e6`,
  B = [
    {
      x: 91,
      y: 31,
      r: 30,
      c: Ct,
      pop: 0.08,
    },
    {
      x: 167,
      y: 46,
      r: 33,
      c: wt,
      pop: 0.42,
    },
    {
      x: 168,
      y: 112,
      r: 17,
      c: wt,
      pop: 0.58,
    },
    {
      x: 64,
      y: 125,
      r: 62.5,
      c: Ct,
      pop: 0.22,
    },
  ],
  Tt = {
    x: 128,
    y: 72,
    r: 17,
  },
  Et = (e) => [
    parseInt(e.slice(1, 3), 16),
    parseInt(e.slice(3, 5), 16),
    parseInt(e.slice(5, 7), 16),
  ],
  Dt = (e, t, n) => {
    let r = Et(e),
      i = Et(t);
    return `rgb(${r.map((e, t) => Math.round(e + (i[t] - e) * n)).join(`,`)})`;
  },
  V = {
    x: 10,
    y: 22,
    w: 1110,
    h: 690,
  },
  H = [
    [
      ve,
      ...ye,
      be,
      xe,
      Se,
      Ce,
      ...we,
      ...De,
      ...Oe,
      ke,
      ...Ne,
      ...Pe,
      dt,
      Ae,
      je,
    ],
    [pe, me, ze, Be, He, ft, Ye, Xe],
    [nt, ...rt, it, ut, ...lt, ...ct, st],
  ],
  Ot = H[0].length,
  kt = [
    H[0].map((e, t) =>
      t >= 5 && t <= 10
        ? `ch-roofline`
        : t === Ot - 3
          ? `ch-route ch-route-c`
          : t >= Ot - 2
            ? `ch-attwin`
            : ``,
    ),
    H[1].map((e, t) =>
      t === 5 ? `ch-route ch-route-i` : t >= 6 ? `ch-gateline` : ``,
    ),
    H[2].map((e, t) =>
      t === H[2].length - 1 ? `ch-salwin` : t >= 6 ? `ch-salrow` : ``,
    ),
  ],
  U = mt,
  [W, G, K] = U,
  At = [
    `M${W[0] + 18} ${W[1] - 13}L${W[0] + 112} ${W[1] - 80}`,
    `M${G[0]} ${G[1] - 30}V${G[1] - 92}`,
    `M${K[0]} ${K[1] + 26}V${K[1] + 168}`,
  ],
  jt = [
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
  q = gt,
  Mt = bt,
  J = [
    {
      name: `Attendance`,
      title: `Warehouse shifts`,
      body: `Warehouse and delivery centre check-ins land on the right shift.`,
      kind: `shift`,
    },
    {
      name: `Field check-in`,
      title: `Field check-in`,
      body: `Field staff check in from the job, with the location recorded.`,
      kind: `field`,
    },
    {
      name: `Salary`,
      title: `Salary details`,
      body: `Records from every location, checked in one place before salaries.`,
      kind: `salary`,
    },
  ],
  Nt = [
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
  Pt = 1.35,
  Ft = [1.35, 2],
  It = 1.7,
  Lt = 3.2,
  Y = 3.7,
  Rt = 1.9,
  zt = (e, t, n, r) =>
    Array.from(
      {
        length: e,
      },
      (i, a) => {
        let o = t + ((n - t - r) * a) / Math.max(1, e - 1);
        return [o, o + r];
      },
    ),
  Bt = [
    [...zt(H[0].length - 2, 0.3, 1.5, 0.42), [1.35, 1.6], [1.42, 1.65]],
    [
      [0, 0.95],
      [0.25, 1],
      [0.5, 0.95],
      [0.6, 1.05],
      [0.75, 1.1],
      [0.85, 1.35],
      [1.1, 1.5],
      [1.3, 1.55],
    ],
    [...zt(H[2].length - 1, 0.6, 1.45, 0.38), [1.35, 1.65]],
  ].map((e) => e.map(([e, t]) => [e * Rt, t * Rt])),
  Vt = [[Ot - 2], [6], [0, H[2].length - 1]],
  Ht = Vt.map((e, t) => Y + Bt[t][e[0]][0]),
  Ut = Vt.map((e, t) => Y + Bt[t][e[e.length - 1]][1]),
  Wt = [3.4000000000000004, 3.3000000000000003, 3.5],
  Gt = [5.98, 7.595],
  Kt = 0.7,
  qt = [7.694999999999999, 8.645],
  Jt = 3.8,
  Yt = 7.295,
  Xt = 7.795,
  Zt = 8.495,
  Qt = 0.8,
  $t = (e) => (e < 0 ? 0 : e > 1 ? 1 : e),
  X = (e, t, n) => $t((e - t) / (n - t)),
  Z = (e, t, n) => e + (t - e) * n,
  Q = (e) => 1 - (1 - e) ** 3,
  $ = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  en = (e) => -(Math.cos(Math.PI * e) - 1) / 2,
  tn = (e) => (e <= 0 ? 0 : 1 - Math.exp(-7 * e) * Math.cos(10 * e)),
  nn = (e, t) => {
    let n = [],
      r = 0;
    for (let t = 1; t < e.length; t++) {
      let i = Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
      (n.push(i), (r += i));
    }
    let i = $t(t) * r;
    for (let t = 0; t < n.length; t++) {
      if (i <= n[t]) {
        let r = i / n[t];
        return [Z(e[t][0], e[t + 1][0], r), Z(e[t][1], e[t + 1][1], r)];
      }
      i -= n[t];
    }
    return e[e.length - 1];
  },
  rn = (() => {
    let e = 0,
      t = [0];
    for (let n = 1; n < Mt.length; n++)
      ((e += Math.hypot(Mt[n][0] - Mt[n - 1][0], Mt[n][1] - Mt[n - 1][1])),
        t.push(e));
    return t.map((t) => t / e);
  })(),
  an = xt,
  on = (e, t) => ({
    left: `${((e - V.x) / V.w) * 100}%`,
    top: `${((t - V.y) / V.h) * 100}%`,
  });
function Cmp_sn({ kind: e, color: t }) {
  return e === `shift` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>Warehouse 2</span>
      <span className="ch-dim">06:00</span>
      <b
        style={{
          color: t,
        }}
      >
        On shift ✓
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
      <span>Site visit</span>
      <span className="ch-dim">10:42</span>
      <b
        style={{
          color: t,
        }}
      >
        Location ✓
      </b>
    </div>
  ) : (
    <div className="ch-mini ch-mini-hours">
      <div className="ch-mini-row">
        <span>Locations checked</span>
        <b>3 / 3</b>
      </div>
      <div className="ch-bar">
        <i
          style={{
            background: t,
          }}
        />
      </div>
      <div className="ch-mini-row ch-dim">
        <span>Warehouse · Hub · Field</span>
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
var cn = new Set(),
  ln = 3.5;
function Cmp_un({
  category: e = `By industry`,
  title: t = `Logistics`,
  labelTarget: n = `.ed-eyebrow`,
  storageKey: i = `bubbl-intro-logistics`,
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
    [te] = g.useState(() => cn.has(i));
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
        ie = r ? r.querySelector(`[data-lbridge]`) : null,
        ae = r ? r.querySelector(`[data-lglow]`) : null,
        oe = r ? r.querySelector(`[data-limg]`) : null,
        se = r ? r.querySelector(`[data-ltg]`) : null,
        ce = r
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
        le = r ? Array.from(r.querySelectorAll(`[data-ring]`)) : [],
        ue = r ? r.querySelector(`.ch-title`) : null,
        de = r ? r.querySelector(`.ch-title-eye`) : null,
        fe = r ? r.querySelector(`.ch-title-main`) : null,
        pe = r ? r.querySelector(`.ch-skip`) : null,
        me = r ? r.querySelector(`[data-skipring]`) : null;
      l.classList.add(`ch-host`, `ch-on`);
      let he = {
          label: false,
          copy: false,
          nav: false,
          ready: false,
        },
        E = (e, t) => {
          he[e] || ((he[e] = true), l.classList.add(t));
        },
        D = performance.now(),
        O = null,
        k = Qt,
        A = false,
        j = 0,
        ge = -1,
        _e = true,
        M = 0,
        N = 0;
      ((A = !d && !p && te), cn.add(i));
      let ve = (e) => {
          if (p) return 38.495;
          if (!O) return A ? e + ln : e;
          let t = $t((e - O.r) / k);
          return t < 1
            ? O.t + (Zt - O.t) * (A ? Q(t) : $(t))
            : Zt + (e - O.r - k);
        },
        ye = 0,
        be = 0,
        xe = () => {
          !O &&
            ye < 8.194999999999999 &&
            ((O = {
              r: be,
              t: ye,
            }),
            (k = Qt));
        };
      c.current = xe;
      let Se = (e) => {
          [`ArrowDown`, `PageDown`, ` `, `End`, `Escape`].includes(e.key) &&
            xe();
        },
        Ce = () => xe();
      (window.addEventListener(`wheel`, Ce, {
        passive: true,
      }),
        window.addEventListener(`touchmove`, Ce, {
          passive: true,
        }),
        window.addEventListener(`keydown`, Se));
      let we = new IntersectionObserver(
        (e) => {
          ((_e = e[0].isIntersecting),
            _e && !j && (j = requestAnimationFrame(Te)));
        },
        {
          threshold: 0,
        },
      );
      we.observe(e);
      let P = (e, t, n) => e && e.setAttribute(t, n);
      function Te(e) {
        j = 0;
        let i = (e - D) / 1e3,
          a = ve(i);
        ((ye = a), (be = i));
        let o = ge < 0 ? 1 / 60 : Math.max(1 / 240, (e - ge) / 1e3);
        ((ge = e),
          A &&
            (E(`label`, `ch-ph-label`),
            E(`nav`, `ch-ph-nav`),
            a >= 3.8 && E(`copy`, `ch-ph-copy`)),
          a >= Jt && E(`label`, `ch-ph-label`),
          a >= Yt && E(`copy`, `ch-ph-copy`),
          a >= Xt && E(`nav`, `ch-ph-nav`),
          a >= Zt &&
            !he.ready &&
            ((he.ready = true), f(true), setTimeout(() => u(false), 50)));
        let s = (e, t, n) => {
          let r = ee[e].parts[t],
            i = r.el.getPointAtLength(r.len * n);
          return [i.x, i.y];
        };
        (H.forEach((e, n) => {
          ee[n].parts.forEach((e, t) => {
            let r = en(X(a, Y + Bt[n][t][0], Y + Bt[n][t][1]));
            ((e.el.style.strokeDashoffset = `${(e.len * (1 - r)).toFixed(2)}`),
              (e.el.style.visibility = r > 0.001 ? `visible` : `hidden`));
          });
          let r = _[n];
          if (a < Ht[n]) {
            r.style.opacity = `0`;
            return;
          }
          let i,
            o,
            c = 11,
            l = Vt[n];
          if (a < Ut[n])
            for (let e = 0; e < l.length; e++) {
              let [t, r] = Bt[n][l[e]];
              if (a <= Y + r) {
                if (a >= Y + t) [i, o] = s(n, l[e], en(X(a, Y + t, Y + r)));
                else {
                  let r = Y + Bt[n][l[e - 1]][1],
                    c = $(X(a, r, Y + t)),
                    u = s(n, l[e - 1], 1),
                    d = s(n, l[e], 0);
                  ((i = Z(u[0], d[0], c)), (o = Z(u[1], d[1], c)));
                }
                break;
              }
            }
          else {
            let e = $(X(a, Ut[n], Ut[n] + Kt)),
              t = s(n, l[l.length - 1], 1);
            ((i = Z(t[0], U[n][0], e)),
              (o = Z(t[1], U[n][1], e)),
              (c = Z(11, 15, e)));
          }
          ((r.style.opacity = A ? `${$(X(a, Ht[n], Ht[n] + 0.35))}` : `1`),
            P(
              r,
              `transform`,
              `translate(${i.toFixed(2)} ${o.toFixed(2)}) scale(${(c / 15).toFixed(3)})`,
            ));
          let u = Ut[n] + Kt;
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
          (S.style.opacity = `${Q(X(a, Gt[0], Gt[1]))}`),
          (x.style.opacity = `${Q(X(a, 4.3, 5.1))}`));
        let c = -1;
        if (a >= qt[0] && a < qt[1] + 0.2) c = (a - qt[0]) / (qt[1] - qt[0]);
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
            let [r, i] = nn(Mt, n);
            (P(e, `cx`, r.toFixed(1)),
              P(e, `cy`, i.toFixed(1)),
              (e.style.opacity = `${(1 - t / y.length) * (1 - X(c, 1, 1.25))}`));
          }),
          b.forEach((e, t) => {
            let n = rn[an[t]],
              r = c < 0 ? 0 : X(c, n, n + 0.4);
            r <= 0 || r >= 1
              ? (e.style.opacity = `0`)
              : (P(e, `r`, (16 + 44 * Q(r)).toFixed(1)),
                (e.style.opacity = `${(1 - r) * 0.8}`));
          }),
          r && ne && a < 8.594999999999999)
        ) {
          (M !== innerWidth || N !== innerHeight) &&
            ((M = innerWidth),
            (N = innerHeight),
            ne.setAttribute(`viewBox`, `0 0 ${M} ${N}`));
          let e = M < 700,
            s = l.getBoundingClientRect(),
            c = Math.max(0, s.top),
            u = Math.min(N, s.bottom),
            d = Math.max(240, u - c);
          r.style.clipPath = `inset(${c.toFixed(0)}px 0 ${Math.max(0, N - u).toFixed(0)}px 0)`;
          let f = e
            ? Math.max(0.7, Math.min(1, M / 430))
            : Math.max(0.6, Math.min(1.25, Math.min(M / 1440, d / 800)));
          pe && (pe.style.top = `${(u - (e ? 64 : 72)).toFixed(0)}px`);
          let p = t.getScreenCTM(),
            m = p ? p.a : 1,
            h = (e, t) =>
              p ? [p.a * e + p.c * t + p.e, p.b * e + p.d * t + p.f] : [e, t],
            g = [M / 2, c + d * 0.5],
            _ = [M / 2, c + d * 0.5 - (e ? 92 : 118) * f],
            v = $(X(a, Ft[0], Ft[1])),
            te = Z((e ? 0.58 : 0.66) * f, (e ? 0.4 : 0.44) * f, v),
            y = 1 + 0.035 * Math.sin(Math.PI * X(a, 0.95, Pt)),
            b = [
              Z(g[0], _[0], v),
              Z(g[1], _[1], v) +
                (a > Ft[1] ? Math.sin((a - Ft[1]) * 2.6) * 2.5 * f : 0),
            ],
            x = (e) => [
              b[0] + (B[e].x - 100) * te * y,
              b[1] + (B[e].y - 95) * te * y,
            ];
          if (a < 3.5500000000000003 && !A) {
            ((w.style.opacity = `1`),
              B.forEach((e, t) => {
                let n = tn(a - e.pop),
                  r =
                    t === 1 || t === 2
                      ? (1 - Q(X(a, e.pop, e.pop + 0.6))) * 26
                      : 0,
                  i = e.r * $t(n) * (n > 1 ? n : 1);
                [re[t], T[t]].forEach((t) => {
                  (P(t, `cx`, (e.x - 100 + r).toFixed(2)),
                    P(t, `cy`, (e.y - 95 - r * 0.4).toFixed(2)),
                    P(t, `r`, Math.max(0.01, i).toFixed(2)));
                });
              }));
            let e = Q(X(a, 0.72, 1.12));
            (P(ie, `r`, (Tt.r * e).toFixed(2)),
              P(
                w,
                `transform`,
                `translate(${b[0].toFixed(1)} ${b[1].toFixed(1)}) scale(${(te * y).toFixed(4)})`,
              ),
              (ae.style.opacity = `${0.55 * X(a, 0.2, 0.9)}`));
            let t = Q(X(a, 0.95, 1.3)),
              n = 1 - Q(X(a, Lt, 3.5500000000000003));
            ((oe.style.opacity = `${t * n}`),
              (w.style.opacity = `${n}`),
              (se.style.opacity = `${1 - t}`));
          } else w.style.opacity = `0`;
          for (let e = 0; e < 4; e++) {
            let t = ce[e];
            if (a < Lt || (e < 3 && a >= Ht[e]) || (e === 3 && a > 5.35)) {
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
              let t = $(X(a, Wt[e], Ht[e])),
                o = ee[e].parts[Vt[e][0]].el.getPointAtLength(0),
                [u, d] = h(o.x, o.y),
                p = u - n[0],
                g = d - n[1],
                _ = Math.hypot(p, g) || 1,
                v = Math.sin(Math.PI * t) * (e - 1) * 120 * f;
              ((i = Z(n[0], u, t) - (g / _) * v),
                (s = Z(n[1], d, t) + (p / _) * v),
                (c = Z(r, 11 * m, t)),
                (l = Dt(B[e].c, z[e], $(X(a, Wt[e], Ht[e])))));
            } else {
              let e = $(X(a, 3.25, 4.7)),
                [t, o] = h(ht[0], ht[1]);
              ((i = Z(n[0], t, e)),
                (s = Z(n[1], o, e)),
                (c = Z(r, 120 * m, $(X(a, 3.5, 5.300000000000001)))),
                (l = Dt(Ct, `#6c63ff`, $(X(a, 3.4000000000000004, 4.7)))),
                (u = 1 - $(X(a, 4.1000000000000005, 5.300000000000001))));
            }
            if (
              (A && (u = 0),
              (t.g.style.opacity = `${u}`),
              P(t.c, `cx`, i.toFixed(1)),
              P(t.c, `cy`, s.toFixed(1)),
              P(t.c, `r`, Math.max(0.1, c).toFixed(2)),
              P(t.c, `fill`, l),
              P(t.hl, `cx`, i.toFixed(1)),
              P(t.hl, `cy`, s.toFixed(1)),
              P(t.hl, `r`, Math.max(0.1, c).toFixed(2)),
              P(t.glow, `cx`, i.toFixed(1)),
              P(t.glow, `cy`, s.toFixed(1)),
              P(t.glow, `r`, Math.max(0.1, c * 2.2).toFixed(2)),
              P(t.stop, `stop-color`, l),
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
                  P(t.tail, `x`, (-d).toFixed(1)),
                  P(t.tail, `y`, (-c).toFixed(1)),
                  P(t.tail, `width`, d.toFixed(1)),
                  P(t.tail, `height`, (2 * c).toFixed(1)),
                  P(t.tail, `rx`, c.toFixed(1)),
                  P(
                    t.tail,
                    `transform`,
                    `translate(${i.toFixed(1)} ${s.toFixed(1)}) rotate(${p.toFixed(1)})`,
                  ))
                : (t.tail.style.opacity = `0`));
          }
          let [S, C] = h(ht[0], ht[1]),
            he = [
              [1.1500000000000001, b[0], b[1], 130, `#f7f7f2`, 0.8],
              [Lt, b[0], b[1], 80, `#f7f7f2`, 0.55],
              [4.5, S, C, (240 * m) / f, `#6c63ff`, 1.6],
            ];
          if (
            (le.forEach((e, t) => {
              let [n, r, i, o, s, c] = he[t],
                l = X(a, n, n + c);
              A || l <= 0 || l >= 1
                ? (e.style.opacity = `0`)
                : (P(e, `cx`, r.toFixed(1)),
                  P(e, `cy`, i.toFixed(1)),
                  P(e, `r`, (10 + o * f * Q(l)).toFixed(1)),
                  P(e, `stroke`, s),
                  (e.style.opacity = `${(1 - l) * 0.5}`));
            }),
            ue)
          ) {
            let t = ue.offsetWidth,
              r = de.offsetHeight,
              i = M / 2 - t / 2,
              o = _[1] + (e ? 62 : 82) * f,
              s = $(X(a, Lt, 3.9000000000000004)),
              c = i,
              u = o,
              d = 1,
              p =
                l.querySelector(n) ||
                l.querySelector(`.ed-crumbs [aria-current]`) ||
                l.querySelector(`.ed-eyebrow`);
            if (p && s > 0) {
              let e = p.getBoundingClientRect(),
                t = fe.offsetHeight || 1,
                n = Math.max(0.08, Math.min(1, (e.height * 1.35) / t));
              ((c = Z(i, e.left, s)),
                (u = Z(o, e.top - r * n, s)),
                (d = Z(1, n, s)));
            }
            ue.style.transform = `translate(${c.toFixed(1)}px, ${u.toFixed(1)}px) scale(${d.toFixed(4)})`;
            let m = Q(X(a, 1.8199999999999998, 2.55));
            ((fe.style.transform = `translateY(${((1 - m) * 105).toFixed(1)}%)`),
              (de.style.transform = `translateY(${((1 - Q(X(a, It, 2.3))) * 12).toFixed(1)}px)`),
              (de.style.opacity = `${X(a, It, 2.15) * (1 - X(a, Lt, 3.4000000000000004))}`),
              (ue.style.opacity = A
                ? `0`
                : `${a >= It ? 1 - X(a, 3.6999999999999997, 4) : 0}`));
          }
          if (pe) {
            let e =
              Math.min(X(a, 0.3, 0.6), 1 - X(a, 6.795, 7.194999999999999)) *
              (O ? 1 - X(i, O.r, O.r + 0.2) : 1);
            ((pe.style.opacity = `${A ? 0 : e}`),
              (pe.style.pointerEvents = e > 0.5 && !A ? `auto` : `none`),
              me &&
                (me.style.strokeDashoffset = `${(69.1 * (1 - $t(a / 7.194999999999999))).toFixed(1)}`));
          }
        }
        !p && _e && (j = requestAnimationFrame(Te));
      }
      return (
        p ? Te(performance.now()) : (j = requestAnimationFrame(Te)),
        () => {
          (cancelAnimationFrame(j),
            we.disconnect(),
            window.removeEventListener(`wheel`, Ce),
            window.removeEventListener(`touchmove`, Ce),
            window.removeEventListener(`keydown`, Se),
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
        className={`ch-stage fh-stage lh-stage${d ? ` is-ready` : ``}`}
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
            aria-label="A logistics scene in rounded isometric line art on a glass base: a warehouse with dock doors and a shift reader, a field pad with a map pin and a review cabin. Three Bubbl hotspots: attendance at the warehouse, field check-in at the pin, salary details at the review cabin."
          >
            <defs>
              {z.map((e, t) => (
                <>
                  <radialGradient id={`chab${t}`} cx="34%" cy="30%" r="78%">
                    <stop offset="0%" stopColor={St[t]} />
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
              <path d={he} fill="url(#fhPlinth)" />
              <path d={pe} fill="#2a2468" />
              <ellipse
                cx={ht[0]}
                cy={ht[1] + 90}
                rx="360"
                ry="150"
                fill="url(#fhFloor)"
              />
              <path d={Ve} fill="#3a2ba8" />
              <path d={ze} fill="#332c86" />
              <path d={P} fill="#1c1a3f" />
              <path d={P} fill="url(#fhRoof)" />
              <path d={Ee} fill="url(#fhWall2)" />
              <path d={Te} fill="url(#fhWall)" />
              {we.map((e, t) => (
                <path key={`rb${t}`} d={e} className="ch-glowline" />
              ))}
              {De.map((e, t) => (
                <path key={`dr${t}`} d={e} fill="rgba(143,136,255,.16)" />
              ))}
              <path d={ke} fill="rgba(143,136,255,.14)" />
              <path d={Ae} className="ch-attfill" />
              {Me.map((e, t) => (
                <g key={`bx${t}`}>
                  <path d={e.front} fill="#3b3172" />
                  <path d={e.side} fill="#2c2561" />
                  <path d={e.top} fill="#4b43a6" />
                </g>
              ))}
              <path d={at} fill="url(#fhWall)" />
              <path d={ot} fill="url(#fhWall2)" />
              <path d={it} fill="#1d1d46" />
              <path d={st} className="ch-salfill" />
              <path d={Ze} fill="rgba(108,99,255,.55)" />
              <path d={Ye} fill="#4b43c9" />
              <path d={Ye} className="ch-gateglow" />
              <path d={Xe} fill="#14162e" />
            </g>
            {H.map((e, t) =>
              e.map((e, n) => (
                <path
                  key={`${t}-${n}`}
                  data-pen={t}
                  className={`ch-line ch-p${t} ${kt[t][n] || ``}`}
                  d={e}
                />
              )),
            )}
            {At.map((e, t) => (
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
          {jt.map((e, t) => (
            <button
              key={t}
              data-label={t}
              className={`ch-label ${e.cls}${p === t ? ` is-on` : ``}`}
              style={{
                ...on(e.x, e.y),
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
              className={`ch-card ${Nt[e].cls}${p === e ? ` is-on` : ``}`}
              style={{
                ...on(Nt[e].x, Nt[e].y),
                "--c": z[e],
              }}
              aria-hidden={p !== e}
            >
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {J[e].title}
              </div>
              <p>{J[e].body}</p>
              <Cmp_sn kind={J[e].kind} color={z[e]} />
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
              <Cmp_sn kind={T.kind} color={z[p]} />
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
                    cx={Tt.x - 100}
                    cy={Tt.y - 95}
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
var dn = {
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
  fn = `logistics`,
  Cmp_pn = class extends g.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          menuOpen: false,
        }));
    }
    componentDidMount() {
      try {
        document.title = `Attendance for Logistics Teams — Bubbl`;
        let e = document.querySelector(`meta[name="description"]`);
        e &&
          e.setAttribute(
            `content`,
            `See attendance for warehouse, delivery centre and field staff in one place. Check records before preparing salaries with Bubbl.`,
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
            t = document.querySelector(`svg.lg-plant-svg`);
          (e && t && (t.pauseAnimations(), t.setCurrentTime(6.5)),
            (this._iv = setInterval(() => {
              let e = document.querySelector(`.lg-plant[data-chs]`),
                t = e && e.querySelector(`svg.lg-plant-svg`);
              if (!t || !t.getCurrentTime) return;
              let n = t.getCurrentTime() % 14,
                r = 0;
              (dn[fn].forEach((e, t) => {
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
            from: fn,
          },
        }));
    }
    renderVals() {
      let e = dn[fn];
      return {
        chs: e.map((e) => e[1]).join(`,`),
        chBtns: e.map((e) => ({
          l: e[0],
          pick: (t) => {
            try {
              let n = t.target.closest(`.lg-plant`),
                r = n && n.querySelector(`svg.lg-plant-svg`);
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
            className="lg-site"
            id="top"
            style={{
              fontFamily: `'Manrope',sans-serif`,
              background: `#10131c`,
            }}
          >
            <section className="lg-scene lg-scene-dark lg-scene-shift lg-dhero ch-host ch-on">
              <Cmp_u selector=".lg-nav" />
              <nav
                className="lg-nav lg-container"
                aria-label="Main"
                onKeyDown={e.navKey}
              >
                <a
                  className="lg-nav-logo"
                  href="/"
                  aria-label="Bubbl home"
                  onClick={(e) => this.go(e, `/`)}
                >
                  <img src={s} alt="Bubbl" />
                </a>
                <div
                  className="lg-nav-links"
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
                      className="lg-chev"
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
                      <div className="lg-mega">
                        <div>
                          <p className="lg-mega-label">BY INDUSTRY</p>
                          <a
                            className="lg-mega-link"
                            href="/industries/manufacturing"
                            onClick={(e) =>
                              this.go(e, `/industries/manufacturing`)
                            }
                          >
                            <strong>Manufacturing</strong>
                            <span>For factories and shift workers</span>
                          </a>
                          <a
                            className="lg-mega-link"
                            href="/industries/logistics"
                            onClick={(e) => this.go(e, `/industries/logistics`)}
                          >
                            <strong>Logistics</strong>
                            <span>
                              For warehouses, delivery centres and field staff
                            </span>
                          </a>
                          <a
                            className="lg-mega-link"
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
                            className="lg-mega-link"
                            href="/industries/staffing-facilities"
                            onClick={(e) =>
                              this.go(e, `/industries/staffing-facilities`)
                            }
                          >
                            <strong>{"Staffing & Facilities"}</strong>
                            <span>For staff working at customer locations</span>
                          </a>
                          <a
                            className="lg-mega-link"
                            href="/industries/education"
                            onClick={(e) => this.go(e, `/industries/education`)}
                          >
                            <strong>Educational Institutions</strong>
                            <span>For schools, teachers and support staff</span>
                          </a>
                          <a
                            className="lg-mega-link"
                            href="/industries/it-saas"
                            onClick={(e) => this.go(e, `/industries/it-saas`)}
                          >
                            <strong>IT / SaaS</strong>
                            <span>For IT and software companies</span>
                          </a>
                        </div>
                        <div>
                          <p className="lg-mega-label">BY PROFESSION</p>
                          <a
                            className="lg-mega-link"
                            href="/solutions/hr"
                            onClick={(e) => this.go(e, `/solutions/hr`)}
                          >
                            <strong>HR</strong>
                            <span>
                              Check attendance and resolve salary questions.
                            </span>
                          </a>
                          <a
                            className="lg-mega-link"
                            href="/solutions/admin"
                            onClick={(e) => this.go(e, `/solutions/admin`)}
                          >
                            <strong>Admin</strong>
                            <span>Manage staff IDs and building entry.</span>
                          </a>
                          <a
                            className="lg-mega-link"
                            href="/solutions/it"
                            onClick={(e) => this.go(e, `/solutions/it`)}
                          >
                            <strong>IT</strong>
                            <span>
                              Connect your systems and manage permissions.
                            </span>
                          </a>
                          <a
                            className="lg-mega-link"
                            href="/solutions/finance"
                            onClick={(e) => this.go(e, `/solutions/finance`)}
                          >
                            <strong>Finance</strong>
                            <span>
                              Check the attendance used to calculate salaries.
                            </span>
                          </a>
                          <a
                            className="lg-mega-link lg-mega-all"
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
                        <div className="lg-mega-feature">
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
                            className="lg-button lg-button-split-hover"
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
                  className="lg-button lg-button-split-hover"
                  href="/contact"
                  onClick={(e) => this.go(e, `/contact`)}
                >
                  <span>Book a trial</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <Cmp_a />
              </nav>
              <div className="lg-container lg-dhero-grid">
                <div className="lg-dhero-copy">
                  <ol className="lg-crumbs" aria-label="Breadcrumb">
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
                    <li aria-current="page">Logistics</li>
                  </ol>
                  <h1>
                    {"Track attendance across "}
                    <span className="lg-lime">warehouses and field teams.</span>
                  </h1>
                  <p className="lg-body lg-muted">
                    Bubbl brings attendance from warehouses, delivery centres
                    and field staff into one place. Site managers, HR and salary
                    teams can check the records they need.
                  </p>
                  <div className="lg-actions">
                    <a
                      className="lg-button lg-button-split-hover"
                      href="/contact"
                      onClick={(e) => this.go(e, `/contact`)}
                    >
                      <span>Book a trial</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      className="lg-button lg-button-secondary lg-button-split-hover"
                      href="#workflow"
                    >
                      <span>See how it works across locations</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <Cmp_un
                  category="By industry"
                  title="Logistics"
                  labelTarget=".lg-crumbs [aria-current]"
                  storageKey="bubbl-intro-logistics"
                />
              </div>
              <p className="lg-scroll-cue">
                {"Scroll to follow the record "}
                <span>↓</span>
              </p>
            </section>
            <section
              className="lg-scene lg-scene-light lg-scene-shift lg-who"
              id="who"
            >
              <div className="lg-container">
                <Cmp_m k="logistics" />
              </div>
            </section>
            <section
              className="lg-scene lg-scene-dark lg-scene-shift lg-work"
              id="how-they-work"
            >
              <div className="lg-container">
                <Cmp_f k="logistics" />
              </div>
            </section>
            <section
              className="lg-scene lg-scene-light lg-scene-shift lg-fit"
              id="workflow"
            >
              <div className="lg-container">
                <Cmp_h k="logistics" />
              </div>
            </section>
            <section
              className="lg-scene lg-scene-dark lg-scene-shift lg-value"
              id="value"
            >
              <div className="lg-container">
                <Cmp_p k="logistics" go={(e, t) => this.go(e, t)} />
              </div>
            </section>
            <section
              className="lg-scene lg-scene-light lg-scene-shift lg-faqs"
              id="faqs"
            >
              <div className="lg-container lg-faq-grid">
                <div>
                  <h2>Before you start.</h2>
                </div>
                <div>
                  <details className="lg-faq">
                    <summary>
                      Can field staff check in away from a warehouse?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Yes. Bubbl includes field check-ins that record location.
                      During the trial, agree where staff can use this and how
                      managers will check the records.
                    </p>
                  </details>
                  <details className="lg-faq">
                    <summary>
                      Does Bubbl track vehicles or deliveries?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      This solution covers staff attendance, entry and salary
                      details. It does not include vehicle tracking, delivery
                      route planning or delivery confirmation.
                    </p>
                  </details>
                  <details className="lg-faq">
                    <summary>
                      Can we compare attendance across delivery centres?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Yes. Attendance screens and reports let you review records
                      by location. During setup, agree how locations are
                      organised and who can view each report.
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section
              className="lg-scene lg-scene-dark cta-band-sec"
              id="closing"
            >
              <div className="lg-container">
                <Cmp_d
                  title="Try Bubbl"
                  accent="at one delivery centre."
                  body="See how on-site and field attendance records help your team prepare salaries."
                  support="Include your *site managers*, *HR* and *salary teams* in the trial."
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
function mn() {
  let t = e(),
    n = i();
  return <Cmp_pn navigate={t} navType={n} />;
}
export { mn as LogisticsPage };
