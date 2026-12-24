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
import { n as Cmp_u, t as Cmp_d } from "./EduIcon.jsx";
import { t as Cmp_f } from "./CtaBand.jsx";
import "./EducationPage.css";
var p = n(t(), 1),
  m = l(),
  h = Math.cos(Math.PI / 6),
  g = 474.5,
  _ = (e, t, n = 0) => [
    g + (e - t) * h * 33,
    101 + (e + t) * 0.5 * 33 - n * 33,
  ],
  v = (e) => e.toFixed(1),
  y = (e, t = false) =>
    `M` + e.map((e) => `${v(e[0])} ${v(e[1])}`).join(`L`) + (t ? `Z` : ``),
  b = (e, t = false) =>
    y(
      e.map((e) => _(...e)),
      t,
    );
function x(e, t, n, r, i, a = 6) {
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
var S = (e) => (t, n) => [t, n, e],
  ee = (e) => (t, n) => [t, e, n],
  te = (e) => (t, n) => [e, t, n],
  C = (e, t, n, r, i, a, o) =>
    x(e, t, n, r, i, o).map(([e, t]) => _(...a(e, t))),
  w = (e, t, n, r, i, a, o) => y(C(e, t, n, r, i, a, o), true),
  T = (e, t, n, r, i = 32) =>
    Array.from(
      {
        length: i,
      },
      (a, o) => {
        let s = (o / i) * Math.PI * 2;
        return _(...r(e + n * Math.cos(s), t + n * Math.sin(s)));
      },
    );
function ne(e) {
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
function E(e, t) {
  let n = ne(t),
    r = e.reduce((e, t) => (t[0] < e[0] ? t : e)),
    i = e.reduce((e, t) => (t[0] > e[0] ? t : e));
  return y([r, ...n, i]);
}
function re(e) {
  e = [...e].sort((e, t) => e[0] - t[0] || e[1] - t[1]);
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
}
var ie = (e, t) => {
  for (let n = 0; n < e.length; n++) {
    let r = e[n],
      i = e[(n + 1) % e.length];
    if ((i[0] - r[0]) * (t[1] - r[1]) - (i[1] - r[1]) * (t[0] - r[0]) < -0.5)
      return false;
  }
  return true;
};
function ae(e, t) {
  if (!t.length) return e;
  let n = e
      .split(`M`)
      .filter(Boolean)
      .map((e) => {
        let t = /Z\s*$/.test(e),
          n = e
            .replace(/Z\s*$/, ``)
            .split(`L`)
            .map((e) => e.trim().split(/\s+/).map(Number));
        return (t && n.push(n[0]), n);
      }),
    r = [];
  for (let e of n) {
    let n = [];
    for (let i = 0; i < e.length - 1; i++)
      for (let a = 0; a < 10; a++) {
        let o = a / 10,
          s = [
            e[i][0] + (e[i + 1][0] - e[i][0]) * o,
            e[i][1] + (e[i + 1][1] - e[i][1]) * o,
          ];
        t.some((e) => ie(e, s))
          ? (n.length > 1 && r.push(n), (n = []))
          : n.push(s);
      }
    let i = e[e.length - 1];
    (t.some((e) => ie(e, i)) || n.push(i), n.length > 1 && r.push(n));
  }
  return (
    r
      .map((e) => `M` + e.map((e) => `${v(e[0])} ${v(e[1])}`).join(`L`))
      .join(``) || `M0 0`
  );
}
function oe(e, t, n, r, i, a, o = 0.3) {
  return {
    base: b([
      [e, r, i],
      [t, r, i],
      [t, n, i],
    ]),
    v: [
      b([
        [e, r, i],
        [e, r, a],
      ]),
      b([
        [t, r, i],
        [t, r, a],
      ]),
      b([
        [t, n, i],
        [t, n, a],
      ]),
    ],
    top: w(e, n, t, r, o, S(a), 4),
    front: b(
      [
        [e, r, i],
        [t, r, i],
        [t, r, a],
        [e, r, a],
      ],
      true,
    ),
    side: b(
      [
        [t, n, i],
        [t, r, i],
        [t, r, a],
        [t, n, a],
      ],
      true,
    ),
    hull: re(
      [e, t].flatMap((e) => [n, r].flatMap((t) => [_(e, t, i), _(e, t, a)])),
    ),
  };
}
function se(e, t, n, r, i, a = 0.3, o = 0.3, s = 0.3) {
  let c = C(e - o, n - o, t + o, r + o, s, S(i + a), 4),
    l = C(e - o, n - o, t + o, r + o, s, S(i), 4);
  return {
    top: y(c, true),
    edge: E(c, l),
    bot: y(l, true),
    hull: re([...c, ...l]),
  };
}
function ce(e, t, n, r, i, a = 28) {
  let o = T(e, t, n, S(i), a),
    s = T(e, t, n, S(r), a);
  return {
    top: y(o, true),
    side: E(o, s),
    fillSide: E(o, s) + `Z`,
    hull: re([...o, ...s]),
  };
}
var le = (e, t, n) =>
    `M${v(e - n)} ${v(t)}a${n} ${n} 0 1 0 ${2 * n} 0a${n} ${n} 0 1 0 ${-2 * n} 0`,
  ue = C(0, 0, 20, 13, 2, S(0), 8),
  de = C(0, 0, 20, 13, 2, S(-1), 8),
  fe = y(ue, true),
  pe = E(ue, de),
  me = y(de, true),
  D = (e, t, n = 1) => {
    let [r, i] = _(e, t, 0),
      a = 17 * n,
      o = i - 22 * n - a;
    return {
      line: `M${v(r)} ${v(i)}V${v(i - 22 * n)}` + le(r, o, a),
      fill: le(r, o, a),
      shadow: y(T(e, t, 0.5, S(0.01), 20), true),
    };
  },
  he = (e) => e.map((e) => Math.round(e)),
  O = 6.8,
  k = 13.2,
  A = 7.4,
  j = 10.2,
  ge = 3.3,
  M = 3.85,
  N = 5.3,
  P = 10,
  _e = oe(O, k, A, j, ge, M, 0.12),
  ve = [7.5, 9.1, 10.9, 12.5].map((e) => ce(e, 9.75, 0.28, 0, ge, 22)),
  ye = b([
    [O, j, M],
    [P, j, N],
    [k, j, M],
  ]),
  be = b(
    [
      [O, j, M],
      [P, j, N],
      [k, j, M],
    ],
    true,
  ),
  xe = [
    b([
      [P, j, N],
      [P, A, N],
    ]),
    b([
      [k, j, M],
      [k, A, M],
    ]),
  ],
  Se = b(
    [
      [P, j, N],
      [k, j, M],
      [k, A, M],
      [P, A, N],
    ],
    true,
  ),
  Ce = b(
    [
      [P, j, N],
      [O, j, M],
      [O, A, M],
      [P, A, N],
    ],
    true,
  ),
  F = re([
    ...[O, k].flatMap((e) => [A, j].flatMap((t) => [_(e, t, 0), _(e, t, M)])),
    _(P, j, N),
    _(P, A, N),
  ]),
  we = 3,
  Te = 17,
  Ee = 3,
  De = 7.4,
  Oe = 3.6,
  ke = oe(we, Te, Ee, De, 0, Oe, 0.1),
  Ae = se(we, Te, Ee, De, Oe, 0.3, 0.3, 0.35),
  je = 3.9,
  I = [P, 5.2],
  Me = 1.5,
  Ne = je,
  Pe = 4.7,
  Fe = ce(I[0], I[1], Me, Ne, Pe, 32),
  L = _(I[0], I[1], Pe),
  R = Me * 33,
  Ie = 1.15,
  Le = Array.from(
    {
      length: 33,
    },
    (e, t) => {
      let n = Math.PI - (t / 32) * Math.PI;
      return [L[0] + R * Math.cos(n), L[1] - R * Ie * Math.sin(n)];
    },
  ),
  Re = y(Le),
  ze = y(
    [
      ...Le,
      ...Array.from(
        {
          length: 17,
        },
        (e, t) => {
          let n = (t / 16) * Math.PI;
          return [L[0] + R * Math.cos(n), L[1] + R * 0.5 * Math.sin(n)];
        },
      ),
    ],
    true,
  ),
  Be = y(
    Array.from(
      {
        length: 17,
      },
      (e, t) => {
        let n = ((t / 16) * Math.PI) / 2;
        return [
          L[0] - R * 0.12 * Math.sin(n * 2),
          L[1] + R * 0.5 * Math.cos(n) - R * Ie * Math.sin(n),
        ];
      },
    ),
  ),
  Ve = `M${v(L[0])} ${v(L[1] - R * Ie)}L${v(L[0])} ${v(L[1] - R * Ie - 16)}`,
  He = re([
    ...T(I[0], I[1], Me, S(Ne), 24).concat(T(I[0], I[1], Me, S(Pe), 24)),
    [L[0], L[1] - R * Ie],
  ]),
  Ue = (e) => ae(e, [F]),
  We = (e) => ae(e, [F, He]),
  Ge = [3.6, 4.9, 14, 15.3],
  Ke = [0.7, 2.15].flatMap((e) =>
    Ge.map((t) => w(t, e, t + 0.8, e + 0.95, 0.22, ee(De), 3)),
  ),
  qe = [0.7, 2.15].map((e) => w(3.8, e, 4.6, e + 0.95, 0.22, te(Te), 3)),
  Je = w(5.1, 2.15, 5.9, 3.1, 0.22, te(Te), 3),
  Ye = w(5.1, 0.7, 5.9, 1.65, 0.22, te(Te), 3),
  Xe = 9.4,
  Ze = 10.6,
  Qe = 1.3,
  $e = 1.1999999999999993 / 2,
  et = [
    [Xe, 0],
    [Xe, Qe],
    ...Array.from(
      {
        length: 13,
      },
      (e, t) => {
        let n = Math.PI - (t / 12) * Math.PI;
        return [P + $e * Math.cos(n), Qe + $e * Math.sin(n)];
      },
    ),
    [Ze, Qe],
    [Ze, 0],
  ],
  tt = y(et.map(([e, t]) => _(e, De, t))),
  nt = y(
    et.map(([e, t]) => _(e, De, t)),
    true,
  ),
  z = [P, 4.45],
  rt = y(T(z[0], z[1], 0.42, ee(j), 28), true),
  it = b([
    [z[0] - 0.2, j, z[1] + 0.03],
    [z[0], j, z[1]],
    [z[0] + 0.03, j, z[1] + 0.28],
  ]),
  at = [0, 1, 2].map((e) => ({
    x0: 6.3 + e * 0.25,
    x1: 13.7 - e * 0.25,
    yF: 11.5 - e * 0.43,
    z: 0.12 * (e + 1),
  })),
  ot = at.map(({ x0: e, x1: t, yF: n, z: r }) =>
    b([
      [e, n, r],
      [t, n, r],
      [t, 10, r],
    ]),
  ),
  st = at.map(({ x0: e, x1: t, yF: n, z: r }) => [
    b(
      [
        [e, n, r - 0.12],
        [t, n, r - 0.12],
        [t, n, r],
        [e, n, r],
      ],
      true,
    ),
    b(
      [
        [e, A, r],
        [t, A, r],
        [t, n, r],
        [e, n, r],
      ],
      true,
    ),
  ]),
  ct = [
    D(1.9, 9.8, 1.05),
    D(2.7, 11.7, 0.9),
    D(16.8, 9.8, 1),
    D(18.2, 8.2, 0.85),
  ],
  lt = [
    ke.base,
    ke.v[0],
    ke.v[1],
    ke.v[2],
    Ae.top,
    Ae.edge,
    ...Ke,
    ...qe,
    Ye,
  ].map(We),
  ut = [Fe.side, Re, Be, Ve].map(Ue),
  dt = [
    [...lt, ...ut, _e.base, ..._e.v, ye, ...xe, it, rt],
    [fe, pe, ...ot, ...ve.map((e) => e.side), tt],
    [...ct.map((e) => e.line), Je],
  ],
  ft = [
    dt[0].map((e, t, n) => (t >= n.length - 2 ? `ch-attwin` : ``)),
    dt[1].map((e, t, n) => (t === n.length - 1 ? `ch-gateline` : ``)),
    dt[2].map((e, t, n) => (t === n.length - 1 ? `ch-salwin` : ``)),
  ],
  pt = [
    {
      d: me,
      fill: `url(#fhPlinth)`,
    },
    {
      d: fe,
      fill: `#2a2468`,
    },
    ...ct.map((e) => ({
      d: e.shadow,
      fill: `rgba(20,18,60,.55)`,
    })),
    {
      d: ke.front,
      fill: `url(#fhWall)`,
    },
    {
      d: ke.side,
      fill: `url(#fhWall2)`,
    },
    ...[...Ke, ...qe, Ye].map((e) => ({
      d: e,
      fill: `rgba(143,136,255,.2)`,
    })),
    {
      d: Je,
      cls: `ch-salfill`,
    },
    {
      d: Ae.bot,
      fill: `#3a2ba8`,
    },
    {
      d: Ae.top,
      fill: `url(#fhRoof)`,
    },
    {
      d: Fe.fillSide,
      fill: `url(#fhWall2)`,
    },
    {
      d: ze,
      fill: `#3a2ba8`,
    },
    {
      d: ze,
      fill: `url(#fhRoof)`,
    },
    {
      d: nt,
      fill: `rgba(108,99,255,.45)`,
    },
    ...ve.map((e) => ({
      d: e.fillSide,
      fill: `#4a43a8`,
    })),
    {
      d: _e.front,
      fill: `url(#fhWall)`,
    },
    {
      d: _e.side,
      fill: `url(#fhWall2)`,
    },
    {
      d: be,
      fill: `url(#fhWall2)`,
    },
    {
      d: Ce,
      fill: `#3a2ba8`,
    },
    {
      d: Se,
      fill: `#3a2ba8`,
    },
    {
      d: Se,
      fill: `url(#fhRoof)`,
    },
    {
      d: rt,
      cls: `ch-attfill`,
    },
    ...st.flatMap(([e, t]) => [
      {
        d: e,
        fill: `#3a3482`,
      },
      {
        d: t,
        fill: `#4b43a6`,
      },
    ]),
    ...ct.map((e) => ({
      d: e.fill,
      fill: `url(#eoLeaf)`,
    })),
  ],
  mt = [he(_(z[0], j, z[1])), he(_(P, De, 0.85)), he(_(Te, 5.5, 2.62))],
  [B, V, H] = mt,
  ht = [
    `M${B[0] - 18} ${B[1] - 12}L${B[0] - 124} ${B[1] - 60}`,
    `M${V[0]} ${V[1] + 26}V${V[1] + 168}`,
    `M${H[0] + 18} ${H[1] - 13}L${H[0] + 112} ${H[1] - 60}`,
  ],
  gt = [
    {
      x: B[0] - 130,
      y: B[1] - 60,
      cls: `ch-lab-l`,
    },
    {
      x: V[0],
      y: V[1] + 174,
      cls: `ch-lab-b`,
    },
    {
      x: H[0] + 118,
      y: H[1] - 60,
      cls: `ch-lab-r`,
    },
  ],
  _t = [
    {
      x: B[0] + 38,
      y: B[1] + 10,
      cls: `ch-card-r`,
    },
    {
      x: V[0] - 38,
      y: V[1] + 30,
      cls: `ch-card-l`,
    },
    {
      x: H[0] - 38,
      y: H[1] + 10,
      cls: `ch-card-l`,
    },
  ],
  vt = he(_(10, 6.5, 1.5)),
  yt = [74, 384],
  bt = [yt, he(_(P, 11.8, 0)), V, B, H],
  xt = [3, 2, 4],
  St = `A college building in rounded isometric line art on a glass base: a wide block with a columned portico, pediment and broad steps, and a dome on the roof. Three Bubbl hotspots: attendance at the pediment clock, access at the entrance door, payroll at the lit staff-room window.`,
  U = o(),
  W = [`#ff6b4a`, `#6c63ff`, `#d7ff5f`],
  Ct = [`#ffb7a6`, `#c9c5ff`, `#f1ffc4`],
  wt = `#ec5a2a`,
  Tt = `#2338e6`,
  Et = [
    {
      x: 91,
      y: 31,
      r: 30,
      c: wt,
      pop: 0.08,
    },
    {
      x: 167,
      y: 46,
      r: 33,
      c: Tt,
      pop: 0.42,
    },
    {
      x: 168,
      y: 112,
      r: 17,
      c: Tt,
      pop: 0.58,
    },
    {
      x: 64,
      y: 125,
      r: 62.5,
      c: wt,
      pop: 0.22,
    },
  ],
  Dt = {
    x: 128,
    y: 72,
    r: 17,
  },
  Ot = (e) => [
    parseInt(e.slice(1, 3), 16),
    parseInt(e.slice(3, 5), 16),
    parseInt(e.slice(5, 7), 16),
  ],
  kt = (e, t, n) => {
    let r = Ot(e),
      i = Ot(t);
    return `rgb(${r.map((e, t) => Math.round(e + (i[t] - e) * n)).join(`,`)})`;
  },
  G = {
    x: 10,
    y: 22,
    w: 1110,
    h: 690,
  },
  At = dt,
  jt = At[0].length,
  Mt = At[1].length,
  Nt = At[2].length,
  Pt = ft,
  K = mt,
  Ft = ht,
  It = gt,
  q = yt,
  Lt = bt,
  Rt = [
    {
      name: `Attendance`,
      title: `Class attendance`,
      body: `Marked every period from the same tap. No roll calls, no paper registers.`,
      kind: `periods`,
    },
    {
      name: `Access`,
      title: `Campus access`,
      body: `Students and staff tap in at the gate. No biometrics stored.`,
      kind: `log`,
    },
    {
      name: `Payroll`,
      title: `Staff payroll`,
      body: `Teaching and support hours flow straight into payroll-ready records.`,
      kind: `hours`,
    },
  ],
  zt = _t,
  Bt = 1.35,
  Vt = [1.35, 2],
  Ht = 1.7,
  Ut = 3.2,
  J = 3.7,
  Wt = 1.9,
  Gt = (e, t, n, r) =>
    Array.from(
      {
        length: e,
      },
      (i, a) => {
        let o = t + ((n - t - r) * a) / Math.max(1, e - 1);
        return [o, o + r];
      },
    ),
  Kt = [
    [...Gt(jt - 1, 0.3, 1.5, 0.38), [1.38, 1.65]],
    [[0, 0.95], [0.25, 1], ...Gt(Mt - 3, 0.75, 1.3, 0.3), [1.2, 1.6]],
    [...Gt(Nt - 1, 0.9, 1.35, 0.4), [1.3, 1.65]],
  ].map((e) => e.map(([e, t]) => [e * Wt, t * Wt])),
  qt = [[jt - 1], [Mt - 1], [0, Nt - 1]],
  Jt = qt.map((e, t) => J + Kt[t][e[0]][0]),
  Yt = qt.map((e, t) => J + Kt[t][e[e.length - 1]][1]),
  Xt = [3.4000000000000004, 3.3000000000000003, 3.5],
  Zt = [5.98, 7.595],
  Qt = 0.7,
  $t = [7.694999999999999, 8.645],
  en = 3.8,
  tn = 7.295,
  nn = 7.795,
  rn = 8.495,
  an = 0.8,
  on = (e) => (e < 0 ? 0 : e > 1 ? 1 : e),
  Y = (e, t, n) => on((e - t) / (n - t)),
  X = (e, t, n) => e + (t - e) * n,
  Z = (e) => 1 - (1 - e) ** 3,
  Q = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  sn = (e) => -(Math.cos(Math.PI * e) - 1) / 2,
  cn = (e) => (e <= 0 ? 0 : 1 - Math.exp(-7 * e) * Math.cos(10 * e)),
  ln = (e, t) => {
    let n = [],
      r = 0;
    for (let t = 1; t < e.length; t++) {
      let i = Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
      (n.push(i), (r += i));
    }
    let i = on(t) * r;
    for (let t = 0; t < n.length; t++) {
      if (i <= n[t]) {
        let r = i / n[t];
        return [X(e[t][0], e[t + 1][0], r), X(e[t][1], e[t + 1][1], r)];
      }
      i -= n[t];
    }
    return e[e.length - 1];
  },
  un = (() => {
    let e = 0,
      t = [0];
    for (let n = 1; n < Lt.length; n++)
      ((e += Math.hypot(Lt[n][0] - Lt[n - 1][0], Lt[n][1] - Lt[n - 1][1])),
        t.push(e));
    return t.map((t) => t / e);
  })(),
  dn = xt,
  fn = (e, t) => ({
    left: `${((e - G.x) / G.w) * 100}%`,
    top: `${((t - G.y) / G.h) * 100}%`,
  });
function Cmp_pn({ kind: e, color: t }) {
  return e === `periods` ? (
    <div className="ch-mini ch-mini-periods">
      {[`P1`, `P2`, `P3`, `P4`, `P5`, `P6`].map((e, n) => (
        <span
          key={e}
          style={{
            "--d": `${n * 70}ms`,
            "--c": t,
          }}
          className={n < 4 ? `on` : ``}
        >
          {e}
        </span>
      ))}
    </div>
  ) : e === `log` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>Main gate</span>
      <span className="ch-dim">08:02</span>
      <b
        style={{
          color: t,
        }}
      >
        Verified ✓
      </b>
    </div>
  ) : (
    <div className="ch-mini ch-mini-hours">
      <div className="ch-mini-row">
        <span>Hours logged</span>
        <b>164h</b>
      </div>
      <div className="ch-bar">
        <i
          style={{
            background: t,
          }}
        />
      </div>
      <div className="ch-mini-row ch-dim">
        <span>Payroll-ready</span>
        <b
          style={{
            color: t,
          }}
        >
          ✓
        </b>
      </div>
    </div>
  );
}
var mn = new Set(),
  hn = 3.5;
function Cmp_gn({
  category: e = `By industry`,
  title: t = `Educational Institutions`,
  labelTarget: n = `.ed-eyebrow`,
  storageKey: i = `bubbl-intro-education`,
}) {
  let a = p.useRef(null),
    o = p.useRef(null),
    s = p.useRef(null),
    c = p.useRef(() => {}),
    [l, u] = p.useState(true),
    [d, f] = p.useState(false),
    [h, g] = p.useState(-1),
    [_, v] = p.useState(false),
    y = p.useRef(0),
    [b] = p.useState(() => mn.has(i));
  (p.useEffect(() => v(true), []),
    p.useEffect(() => {
      if (!_) return;
      let e = a.current,
        t = o.current,
        r = s.current;
      if (!e || !t) return;
      let l = e.closest(`section`) || document.body,
        d = new URLSearchParams(window.location.search).has(`intro`),
        p = !d && window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        m = (e) => t.querySelector(e),
        h = (e) => Array.from(t.querySelectorAll(e)),
        g = At.map((e, t) => {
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
        v = [0, 1, 2].map((e) => m(`[data-head="${e}"]`)),
        y = h(`[data-lead]`).map((e) => {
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
        x = h(`[data-pulse]`),
        S = h(`[data-hit]`),
        ee = m(`[data-card]`),
        te = m(`[data-fills]`),
        C = Array.from(e.querySelectorAll(`[data-label]`)),
        w = r ? r.querySelector(`svg`) : null,
        T = r ? r.querySelector(`[data-logo]`) : null,
        ne = r ? Array.from(r.querySelectorAll(`[data-lg]`)) : [],
        E = r ? Array.from(r.querySelectorAll(`[data-lt]`)) : [],
        re = r ? r.querySelector(`[data-lbridge]`) : null,
        ie = r ? r.querySelector(`[data-lglow]`) : null,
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
        le = r ? r.querySelector(`.ch-title`) : null,
        ue = r ? r.querySelector(`.ch-title-eye`) : null,
        de = r ? r.querySelector(`.ch-title-main`) : null,
        fe = r ? r.querySelector(`.ch-skip`) : null,
        pe = r ? r.querySelector(`[data-skipring]`) : null;
      l.classList.add(`ch-host`, `ch-on`);
      let me = {
          label: false,
          copy: false,
          nav: false,
          ready: false,
        },
        D = (e, t) => {
          me[e] || ((me[e] = true), l.classList.add(t));
        },
        he = performance.now(),
        O = null,
        k = an,
        A = false,
        j = 0,
        ge = -1,
        M = true,
        N = 0,
        P = 0;
      ((A = !d && !p && b), mn.add(i));
      let _e = (e) => {
          if (p) return 38.495;
          if (!O) return A ? e + hn : e;
          let t = on((e - O.r) / k);
          return t < 1
            ? O.t + (rn - O.t) * (A ? Z(t) : Q(t))
            : rn + (e - O.r - k);
        },
        ve = 0,
        ye = 0,
        be = () => {
          !O &&
            ve < 8.194999999999999 &&
            ((O = {
              r: ye,
              t: ve,
            }),
            (k = an));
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
          ((M = e[0].isIntersecting),
            M && !j && (j = requestAnimationFrame(we)));
        },
        {
          threshold: 0,
        },
      );
      Ce.observe(e);
      let F = (e, t, n) => e && e.setAttribute(t, n);
      function we(e) {
        j = 0;
        let i = (e - he) / 1e3,
          a = _e(i);
        ((ve = a), (ye = i));
        let o = ge < 0 ? 1 / 60 : Math.max(1 / 240, (e - ge) / 1e3);
        ((ge = e),
          A &&
            (D(`label`, `ch-ph-label`),
            D(`nav`, `ch-ph-nav`),
            a >= 3.8 && D(`copy`, `ch-ph-copy`)),
          a >= en && D(`label`, `ch-ph-label`),
          a >= tn && D(`copy`, `ch-ph-copy`),
          a >= nn && D(`nav`, `ch-ph-nav`),
          a >= rn &&
            !me.ready &&
            ((me.ready = true), f(true), setTimeout(() => u(false), 50)));
        let s = (e, t, n) => {
          let r = g[e].parts[t],
            i = r.el.getPointAtLength(r.len * n);
          return [i.x, i.y];
        };
        (At.forEach((e, n) => {
          g[n].parts.forEach((e, t) => {
            let r = sn(Y(a, J + Kt[n][t][0], J + Kt[n][t][1]));
            ((e.el.style.strokeDashoffset = `${(e.len * (1 - r)).toFixed(2)}`),
              (e.el.style.visibility = r > 0.001 ? `visible` : `hidden`));
          });
          let r = v[n];
          if (a < Jt[n]) {
            r.style.opacity = `0`;
            return;
          }
          let i,
            o,
            c = 11,
            l = qt[n];
          if (a < Yt[n])
            for (let e = 0; e < l.length; e++) {
              let [t, r] = Kt[n][l[e]];
              if (a <= J + r) {
                if (a >= J + t) [i, o] = s(n, l[e], sn(Y(a, J + t, J + r)));
                else {
                  let r = J + Kt[n][l[e - 1]][1],
                    c = Q(Y(a, r, J + t)),
                    u = s(n, l[e - 1], 1),
                    d = s(n, l[e], 0);
                  ((i = X(u[0], d[0], c)), (o = X(u[1], d[1], c)));
                }
                break;
              }
            }
          else {
            let e = Q(Y(a, Yt[n], Yt[n] + Qt)),
              t = s(n, l[l.length - 1], 1);
            ((i = X(t[0], K[n][0], e)),
              (o = X(t[1], K[n][1], e)),
              (c = X(11, 15, e)));
          }
          ((r.style.opacity = A ? `${Q(Y(a, Jt[n], Jt[n] + 0.35))}` : `1`),
            F(
              r,
              `transform`,
              `translate(${i.toFixed(2)} ${o.toFixed(2)}) scale(${(c / 15).toFixed(3)})`,
            ));
          let u = Yt[n] + Qt;
          if (a > u + 0.05) {
            let e = Z(Y(a, u + 0.05, u + 0.4));
            ((y[n].el.style.strokeDashoffset = `${y[n].l * (1 - e)}`),
              (y[n].el.style.visibility = e > 0.001 ? `visible` : `hidden`));
          }
          a > u + 0.2 &&
            !C[n].dataset.in &&
            ((C[n].dataset.in = `1`),
            t.querySelector(`[data-hot="${n}"]`).setAttribute(`data-in`, `1`));
        }),
          (te.style.opacity = `${Z(Y(a, Zt[0], Zt[1]))}`),
          (ee.style.opacity = `${Z(Y(a, 4.3, 5.1))}`));
        let c = -1;
        if (a >= $t[0] && a < $t[1] + 0.2) c = (a - $t[0]) / ($t[1] - $t[0]);
        else if (!p && a > 9) {
          let e = (a - 9) % 6.5;
          e < 1.1 && (c = e / 0.9);
        }
        if (
          (x.forEach((e, t) => {
            let n = c - t * 0.03;
            if (c < 0 || n < 0 || n > 1) {
              e.style.opacity = `0`;
              return;
            }
            let [r, i] = ln(Lt, n);
            (F(e, `cx`, r.toFixed(1)),
              F(e, `cy`, i.toFixed(1)),
              (e.style.opacity = `${(1 - t / x.length) * (1 - Y(c, 1, 1.25))}`));
          }),
          S.forEach((e, t) => {
            let n = un[dn[t]],
              r = c < 0 ? 0 : Y(c, n, n + 0.4);
            r <= 0 || r >= 1
              ? (e.style.opacity = `0`)
              : (F(e, `r`, (16 + 44 * Z(r)).toFixed(1)),
                (e.style.opacity = `${(1 - r) * 0.8}`));
          }),
          r && w && a < 8.594999999999999)
        ) {
          (N !== innerWidth || P !== innerHeight) &&
            ((N = innerWidth),
            (P = innerHeight),
            w.setAttribute(`viewBox`, `0 0 ${N} ${P}`));
          let e = N < 700,
            s = l.getBoundingClientRect(),
            c = Math.max(0, s.top),
            u = Math.min(P, s.bottom),
            d = Math.max(240, u - c);
          r.style.clipPath = `inset(${c.toFixed(0)}px 0 ${Math.max(0, P - u).toFixed(0)}px 0)`;
          let f = e
            ? Math.max(0.7, Math.min(1, N / 430))
            : Math.max(0.6, Math.min(1.25, Math.min(N / 1440, d / 800)));
          fe && (fe.style.top = `${(u - (e ? 64 : 72)).toFixed(0)}px`);
          let p = t.getScreenCTM(),
            m = p ? p.a : 1,
            h = (e, t) =>
              p ? [p.a * e + p.c * t + p.e, p.b * e + p.d * t + p.f] : [e, t],
            _ = [N / 2, c + d * 0.5],
            v = [N / 2, c + d * 0.5 - (e ? 92 : 118) * f],
            y = Q(Y(a, Vt[0], Vt[1])),
            b = X((e ? 0.58 : 0.66) * f, (e ? 0.4 : 0.44) * f, y),
            x = 1 + 0.035 * Math.sin(Math.PI * Y(a, 0.95, Bt)),
            S = [
              X(_[0], v[0], y),
              X(_[1], v[1], y) +
                (a > Vt[1] ? Math.sin((a - Vt[1]) * 2.6) * 2.5 * f : 0),
            ],
            ee = (e) => [
              S[0] + (Et[e].x - 100) * b * x,
              S[1] + (Et[e].y - 95) * b * x,
            ];
          if (a < 3.5500000000000003 && !A) {
            ((T.style.opacity = `1`),
              Et.forEach((e, t) => {
                let n = cn(a - e.pop),
                  r =
                    t === 1 || t === 2
                      ? (1 - Z(Y(a, e.pop, e.pop + 0.6))) * 26
                      : 0,
                  i = e.r * on(n) * (n > 1 ? n : 1);
                [ne[t], E[t]].forEach((t) => {
                  (F(t, `cx`, (e.x - 100 + r).toFixed(2)),
                    F(t, `cy`, (e.y - 95 - r * 0.4).toFixed(2)),
                    F(t, `r`, Math.max(0.01, i).toFixed(2)));
                });
              }));
            let e = Z(Y(a, 0.72, 1.12));
            (F(re, `r`, (Dt.r * e).toFixed(2)),
              F(
                T,
                `transform`,
                `translate(${S[0].toFixed(1)} ${S[1].toFixed(1)}) scale(${(b * x).toFixed(4)})`,
              ),
              (ie.style.opacity = `${0.55 * Y(a, 0.2, 0.9)}`));
            let t = Z(Y(a, 0.95, 1.3)),
              n = 1 - Z(Y(a, Ut, 3.5500000000000003));
            ((ae.style.opacity = `${t * n}`),
              (T.style.opacity = `${n}`),
              (oe.style.opacity = `${1 - t}`));
          } else T.style.opacity = `0`;
          for (let e = 0; e < 4; e++) {
            let t = se[e];
            if (a < Ut || (e < 3 && a >= Jt[e]) || (e === 3 && a > 5.35)) {
              ((t.g.style.opacity = `0`), (t.prev = null));
              continue;
            }
            let n = ee(e),
              r = Et[e].r * b,
              i,
              s,
              c,
              l,
              u = 1;
            if (e < 3) {
              let t = Q(Y(a, Xt[e], Jt[e])),
                o = g[e].parts[qt[e][0]].el.getPointAtLength(0),
                [u, d] = h(o.x, o.y),
                p = u - n[0],
                _ = d - n[1],
                v = Math.hypot(p, _) || 1,
                y = Math.sin(Math.PI * t) * (e - 1) * 120 * f;
              ((i = X(n[0], u, t) - (_ / v) * y),
                (s = X(n[1], d, t) + (p / v) * y),
                (c = X(r, 11 * m, t)),
                (l = kt(Et[e].c, W[e], Q(Y(a, Xt[e], Jt[e])))));
            } else {
              let e = Q(Y(a, 3.25, 4.7)),
                [t, o] = h(vt[0], vt[1]);
              ((i = X(n[0], t, e)),
                (s = X(n[1], o, e)),
                (c = X(r, 120 * m, Q(Y(a, 3.5, 5.300000000000001)))),
                (l = kt(wt, `#6c63ff`, Q(Y(a, 3.4000000000000004, 4.7)))),
                (u = 1 - Q(Y(a, 4.1000000000000005, 5.300000000000001))));
            }
            if (
              (A && (u = 0),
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
              let e = `${1 - Z(Y(a, 3.3000000000000003, 3.8000000000000003))}`;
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
          let [te, C] = h(vt[0], vt[1]),
            me = [
              [1.1500000000000001, S[0], S[1], 130, `#f7f7f2`, 0.8],
              [Ut, S[0], S[1], 80, `#f7f7f2`, 0.55],
              [4.5, te, C, (240 * m) / f, `#6c63ff`, 1.6],
            ];
          if (
            (ce.forEach((e, t) => {
              let [n, r, i, o, s, c] = me[t],
                l = Y(a, n, n + c);
              A || l <= 0 || l >= 1
                ? (e.style.opacity = `0`)
                : (F(e, `cx`, r.toFixed(1)),
                  F(e, `cy`, i.toFixed(1)),
                  F(e, `r`, (10 + o * f * Z(l)).toFixed(1)),
                  F(e, `stroke`, s),
                  (e.style.opacity = `${(1 - l) * 0.5}`));
            }),
            le)
          ) {
            let t = le.offsetWidth,
              r = ue.offsetHeight,
              i = N / 2 - t / 2,
              o = v[1] + (e ? 62 : 82) * f,
              s = Q(Y(a, Ut, 3.9000000000000004)),
              c = i,
              u = o,
              d = 1,
              p =
                l.querySelector(n) ||
                l.querySelector(`.ed-crumbs [aria-current]`) ||
                l.querySelector(`.ed-eyebrow`);
            if (p && s > 0) {
              let e = p.getBoundingClientRect(),
                t = de.offsetHeight || 1,
                n = Math.max(0.08, Math.min(1, (e.height * 1.35) / t));
              ((c = X(i, e.left, s)),
                (u = X(o, e.top - r * n, s)),
                (d = X(1, n, s)));
            }
            le.style.transform = `translate(${c.toFixed(1)}px, ${u.toFixed(1)}px) scale(${d.toFixed(4)})`;
            let m = Z(Y(a, 1.8199999999999998, 2.55));
            ((de.style.transform = `translateY(${((1 - m) * 105).toFixed(1)}%)`),
              (ue.style.transform = `translateY(${((1 - Z(Y(a, Ht, 2.3))) * 12).toFixed(1)}px)`),
              (ue.style.opacity = `${Y(a, Ht, 2.15) * (1 - Y(a, Ut, 3.4000000000000004))}`),
              (le.style.opacity = A
                ? `0`
                : `${a >= Ht ? 1 - Y(a, 3.6999999999999997, 4) : 0}`));
          }
          if (fe) {
            let e =
              Math.min(Y(a, 0.3, 0.6), 1 - Y(a, 6.795, 7.194999999999999)) *
              (O ? 1 - Y(i, O.r, O.r + 0.2) : 1);
            ((fe.style.opacity = `${A ? 0 : e}`),
              (fe.style.pointerEvents = e > 0.5 && !A ? `auto` : `none`),
              pe &&
                (pe.style.strokeDashoffset = `${(69.1 * (1 - on(a / 7.194999999999999))).toFixed(1)}`));
          }
        }
        !p && M && (j = requestAnimationFrame(we));
      }
      return (
        p ? we(performance.now()) : (j = requestAnimationFrame(we)),
        () => {
          (cancelAnimationFrame(j),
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
    }, [_]),
    p.useEffect(() => {
      if (
        !d ||
        window.matchMedia(`(hover: hover) and (pointer: fine)`).matches ||
        window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      )
        return;
      let e = 0,
        t = setInterval(() => {
          Date.now() - y.current < 8e3 || g([1, 0, 2][e++ % 3]);
        }, 3400);
      return () => clearInterval(t);
    }, [d]));
  let x = p.useRef(0),
    S = (e) => {
      (clearTimeout(x.current), g(e));
    },
    ee = () => {
      (clearTimeout(x.current), (x.current = setTimeout(() => g(-1), 160)));
    };
  p.useEffect(() => () => clearTimeout(x.current), []);
  let te = (e) => {
      ((y.current = Date.now()), clearTimeout(x.current), g(e));
    },
    C = (e) => ({
      onPointerEnter: (t) => {
        t.pointerType === `mouse` && S(e);
      },
      onPointerLeave: (e) => {
        e.pointerType === `mouse` && ee();
      },
      onClick: () => te(e),
    }),
    w = (e) => ({
      tabIndex: d ? 0 : -1,
      role: `button`,
      "aria-label": `${Rt[e].title}: ${Rt[e].body}`,
      "aria-pressed": h === e,
      ...C(e),
      onFocus: (t) => {
        t.target.matches && t.target.matches(`:focus-visible`) && S(e);
      },
      onBlur: () => ee(),
      onKeyDown: (t) => {
        ((t.key === `Enter` || t.key === ` `) && (t.preventDefault(), te(e)),
          t.key === `Escape` && g(-1));
      },
    }),
    T = (e) => {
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
    ne = () => {
      let e = a.current;
      e && (e.style.setProperty(`--mx`, `0`), e.style.setProperty(`--my`, `0`));
    },
    E = h >= 0 ? Rt[h] : null;
  return (
    <>
      <div
        ref={a}
        className={`ch-stage fh-stage eh-stage${d ? ` is-ready` : ``}`}
        data-active={h}
        onPointerMove={T}
        onPointerLeave={ne}
      >
        <div className="ch-aura" />
        <div className="ch-tilt">
          <svg
            ref={o}
            className="ch-svg"
            viewBox={`${G.x} ${G.y} ${G.w} ${G.h}`}
            role="img"
            aria-label={St}
          >
            <defs>
              {W.map((e, t) => (
                <>
                  <radialGradient id={`chab${t}`} cx="34%" cy="30%" r="78%">
                    <stop offset="0%" stopColor={Ct[t]} />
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
              <radialGradient id="eoLeaf" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#c9f26a" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#5b8a2a" stopOpacity="0.35" />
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
              <ellipse
                cx={vt[0]}
                cy={vt[1] + 90}
                rx="360"
                ry="150"
                fill="url(#fhFloor)"
              />
              {pt.map((e, t) =>
                e.cls ? (
                  <path key={t} d={e.d} className={e.cls} />
                ) : (
                  <path key={t} d={e.d} fill={e.fill} />
                ),
              )}
            </g>
            {At.map((e, t) =>
              e.map((e, n) => (
                <path
                  key={`${t}-${n}`}
                  data-pen={t}
                  className={`ch-line ch-p${t} ${Pt[t][n] || ``}`}
                  d={e}
                />
              )),
            )}
            {Ft.map((e, t) => (
              <path
                key={t}
                data-lead={t}
                className={`ch-lead ch-p${t}`}
                d={e}
                stroke={W[t]}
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
                cx={K[e][0]}
                cy={K[e][1]}
                r={16}
                fill="none"
                stroke={W[e]}
                strokeWidth={2.5}
                style={{
                  opacity: 0,
                }}
              />
            ))}
            {[0, 1, 2].map((e) => (
              <g key={e} data-hot={e} className={`ch-hot ch-hot${e}`} {...w(e)}>
                <circle
                  className="ch-halo"
                  cx={K[e][0]}
                  cy={K[e][1]}
                  r={30}
                  fill={W[e]}
                  stroke={W[e]}
                />
                <circle
                  className="ch-halo2"
                  cx={K[e][0]}
                  cy={K[e][1]}
                  r={30}
                  stroke={W[e]}
                />
                <circle
                  className="ch-hitarea"
                  cx={K[e][0]}
                  cy={K[e][1]}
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
          {It.map((e, t) => (
            <button
              key={t}
              data-label={t}
              className={`ch-label ${e.cls}${h === t ? ` is-on` : ``}`}
              style={{
                ...fn(e.x, e.y),
                "--c": W[t],
              }}
              tabIndex={-1}
              aria-hidden="true"
              {...C(t)}
            >
              <span className="ch-ldot" />
              {Rt[t].name}
            </button>
          ))}
          {[0, 1, 2].map((e) => (
            <div
              key={e}
              className={`ch-card ${zt[e].cls}${h === e ? ` is-on` : ``}`}
              style={{
                ...fn(zt[e].x, zt[e].y),
                "--c": W[e],
              }}
              aria-hidden={h !== e}
            >
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {Rt[e].title}
              </div>
              <p>{Rt[e].body}</p>
              <Cmp_pn kind={Rt[e].kind} color={W[e]} />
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
              className={`ch-chipbtn${h === e ? ` is-on` : ``}`}
              style={{
                "--c": W[e],
              }}
              onClick={() => {
                ((y.current = Date.now()), g((t) => (t === e ? -1 : e)));
              }}
            >
              <span className="ch-ldot" />
              {Rt[e].name}
            </button>
          ))}
        </div>
        <div
          className={`ch-mcard${E ? ` is-on` : ``}`}
          style={{
            "--c": E ? W[h] : W[0],
          }}
          aria-live="polite"
        >
          {E && (
            <div key={h} className="ch-mcard-in">
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {E.title}
              </div>
              <p>{E.body}</p>
              <Cmp_pn kind={E.kind} color={W[h]} />
            </div>
          )}
        </div>
      </div>
      {_ &&
        l &&
        m.createPortal(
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
                  {Et.map((e, t) => (
                    <circle key={t} data-lg={t} fill={e.c} />
                  ))}
                  <circle
                    data-lbridge
                    cx={Dt.x - 100}
                    cy={Dt.y - 95}
                    r={0}
                    fill="#8a3fb0"
                  />
                </g>
                <g data-ltg>
                  {Et.map((e, t) => (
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
                      stopColor={e === 3 ? `#ff6b4a` : W[e]}
                      stopOpacity="0"
                    />
                    <stop
                      offset="100%"
                      stopColor={e === 3 ? `#ff6b4a` : W[e]}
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
var _n = () =>
  typeof window < `u` &&
  window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function vn(e, t = 0.25) {
  p.useEffect(() => {
    let n = e.current;
    if (!n) return;
    let r = Array.from(n.querySelectorAll(`[data-io]`));
    if (_n() || !(`IntersectionObserver` in window)) {
      r.forEach((e) => e.classList.add(`is-in`));
      return;
    }
    let i = new IntersectionObserver(
      (e) =>
        e.forEach((e) => {
          e.isIntersecting &&
            (e.target.classList.add(`is-in`), i.unobserve(e.target));
        }),
      {
        threshold: t,
        rootMargin: `0px 0px -8% 0px`,
      },
    );
    return (r.forEach((e) => i.observe(e)), () => i.disconnect());
  }, [e, t]);
}
var yn = [
  {
    at: 0.16,
    time: `08:05`,
    when: `Arrival`,
    icon: `records`,
    title: `Separate records`,
    body: `Student and staff details are stored in different places.`,
    viz: `records`,
  },
  {
    at: 0.5,
    time: `11:20`,
    when: `Mid-day`,
    icon: `swap`,
    title: `Schedule changes`,
    body: `When a teacher is absent, someone needs to arrange a replacement.`,
    viz: `cover`,
  },
  {
    at: 0.84,
    time: `15:30`,
    when: `After school`,
    icon: `chat`,
    title: `Parent updates`,
    body: `Parents need an easy way to check their children’s attendance.`,
    viz: `parents`,
  },
];
function Cmp_bn({ kind: e }) {
  return e === `records` ? (
    <div className="dr-viz dr-viz-records" aria-hidden="true">
      <span className="dr-doc d1">
        <i />
        Student file
      </span>
      <span className="dr-doc d2">
        <i />
        Staff sheet
      </span>
      <span className="dr-doc d3">
        <i />
        Parent contacts
      </span>
      <span className="dr-one">One linked record ✓</span>
    </div>
  ) : e === `cover` ? (
    <div className="dr-viz dr-viz-cover" aria-hidden="true">
      <div className="dr-tt">
        <b>P1</b>
        <span>Maths</span>
        <em>✓</em>
      </div>
      <div className="dr-tt">
        <b>P2</b>
        <span>Science</span>
        <em>✓</em>
      </div>
      <div className="dr-tt dr-tt-gap">
        <b>P3</b>
        <span className="dr-swap">
          <span className="dr-a">Teacher on leave</span>
          <span className="dr-b">Cover assigned</span>
        </span>
        <em>!</em>
      </div>
    </div>
  ) : (
    <div className="dr-viz dr-viz-parents" aria-hidden="true">
      <span className="dr-msg m1">Was she in class today?</span>
      <span className="dr-msg m2">Any update on attendance?</span>
      <span className="dr-msg m3">Please confirm…</span>
      <span className="dr-pv">
        <i />
        Parent view · Present · 08:02
      </span>
    </div>
  );
}
function Cmp_xn() {
  let e = p.useRef(null),
    [t, n] = p.useState(0),
    [r, i] = p.useState(-1);
  return (
    vn(e),
    p.useEffect(() => {
      let t = e.current;
      if (!t) return;
      if (_n()) {
        (t.style.setProperty(`--p`, `1`), n(3));
        return;
      }
      let r = 0,
        i = () => {
          (cancelAnimationFrame(r),
            (r = requestAnimationFrame(() => {
              let e = t.querySelector(`.dr-rail`),
                r = (
                  e && e.offsetParent ? e : t.querySelector(`.dr-cards`)
                ).getBoundingClientRect(),
                i = window.innerHeight,
                a = Math.max(0, Math.min(1, (i * 0.88 - r.top) / (i * 0.53)));
              t.style.setProperty(`--p`, a.toFixed(3));
              let o = yn.filter((e) => a >= e.at - 0.06).length;
              n((e) => (e === o ? e : o));
            })));
        };
      return (
        i(),
        window.addEventListener(`scroll`, i, {
          passive: true,
        }),
        window.addEventListener(`resize`, i),
        () => {
          (cancelAnimationFrame(r),
            window.removeEventListener(`scroll`, i),
            window.removeEventListener(`resize`, i));
        }
      );
    }, []),
    (
      <div className="dr" ref={e}>
        <div className="dr-head">
          <h2 data-io className="dr-rise">
            {"School records need "}
            <span className="edu-purple">updating every day.</span>
          </h2>
          <p data-io className="dr-rise ed-muted">
            Teachers mark attendance, timetables change and absent staff need
            cover. Schools need to keep these details up to date throughout the
            day.
          </p>
        </div>
        <div className="dr-rail" aria-hidden="true">
          <div className="dr-line">
            <i className="dr-fill" />
            <i className="dr-sun" />
          </div>
          {yn.map((e, n) => (
            <span
              key={n}
              className={`dr-pin${t > n ? ` is-on` : ``}`}
              style={{
                left: `${e.at * 100}%`,
              }}
            >
              <b>{e.time}</b>
              <em>{e.when}</em>
            </span>
          ))}
        </div>
        <div className="dr-cards">
          {yn.map((e, n) => (
            <article
              key={n}
              className={`dr-card${t > n ? ` is-on` : ``}${r === n ? ` is-fix` : ``}`}
              style={{
                "--i": n,
              }}
              tabIndex={0}
              onMouseEnter={() => i(n)}
              onMouseLeave={() => i(-1)}
              onFocus={() => i(n)}
              onBlur={() => i(-1)}
              onClick={() => i((e) => (e === n ? -1 : n))}
            >
              <div className="dr-card-top">
                <Cmp_d name={e.icon} accent="purple" size={44} />
                <span className="dr-time">
                  {e.time}
                  <em>{e.when}</em>
                </span>
              </div>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <Cmp_bn kind={e.viz} />
              <div className="dr-toggle">
                <span className="dr-t0">Today</span>
                <span className="dr-t1">With Bubbl</span>
                <i />
              </div>
            </article>
          ))}
        </div>
      </div>
    )
  );
}
var $ = [
    {
      n: `01`,
      icon: `tree`,
      title: `Keep school records together.`,
      body: `Organise student, teacher and support-staff details by class and section. Link parents to their children’s records.`,
    },
    {
      n: `02`,
      icon: `swap`,
      title: `Manage attendance and timetables.`,
      body: `Mark class attendance, plan timetables and arrange substitute teachers.`,
    },
    {
      n: `03`,
      icon: `eye`,
      title: `Show each person the information they need.`,
      body: `Teachers can view their timetable, parents can check their children’s attendance, and administrators can manage school records. Staff attendance is handled separately for salary preparation.`,
    },
  ],
  Sn = [
    {
      k: `Teacher`,
      icon: `teacher`,
      lane: `s`,
      rows: [
        [`grid`, `Today’s timetable`, `P1 · P3 · P5`],
        [`check`, `Mark attendance`, `Class 6A`],
        [`swap`, `Cover duty`, `P4 · 7B`],
      ],
    },
    {
      k: `Parent`,
      icon: `parent`,
      lane: `s`,
      rows: [
        [`check`, `Your child today`, `Present · 08:02`],
        [`grid`, `This month`, `18 / 19 days`],
        [`chat`, `Class updates`, `2 new`],
      ],
    },
    {
      k: `Admin`,
      icon: `admin`,
      lane: `s`,
      rows: [
        [`records`, `Student records`, `Classes & sections`],
        [`teacher`, `Staff records`, `Teaching · support`],
        [`swap`, `Substitutions today`, `2 assigned`],
      ],
    },
    {
      k: `Staff`,
      icon: `payroll`,
      lane: `e`,
      rows: [
        [`check`, `Staff attendance`, `Recorded daily`],
        [`payroll`, `Payroll`, `Separate workflow`],
        [`gate`, `Campus access`, `Same credential`],
      ],
    },
  ];
function Cn() {
  let e = p.useRef(null),
    [t, n] = p.useState(0),
    r = p.useRef(false);
  p.useEffect(() => {
    let t = e.current;
    if (!t || _n()) return;
    let i = 0,
      a = new IntersectionObserver(
        ([e]) => {
          (clearInterval(i),
            e.isIntersecting &&
              (i = setInterval(() => {
                r.current || n((e) => (e + 1) % Sn.length);
              }, 2800)));
        },
        {
          threshold: 0.4,
        },
      );
    return (
      a.observe(t),
      () => {
        (clearInterval(i), a.disconnect());
      }
    );
  }, []);
  let i = Sn[t];
  return (
    <div className="ws-views" ref={e}>
      <div className="ws-tabs" role="tablist" aria-label="Views by role">
        {Sn.map((e, i) => (
          <button
            key={e.k}
            role="tab"
            aria-selected={t === i}
            className={`ws-tab${t === i ? ` is-on` : ``}${e.lane === `e` ? ` is-e` : ``}`}
            onClick={() => {
              ((r.current = true), n(i));
            }}
            onMouseEnter={() => {
              ((r.current = true), n(i));
            }}
          >
            {e.k}
          </button>
        ))}
      </div>
      <div key={i.k} className={`ws-screen${i.lane === `e` ? ` is-e` : ``}`}>
        <div className="ws-screen-h">
          <Cmp_d
            name={i.icon}
            accent={i.lane === `e` ? `lime` : `purple`}
            size={36}
          />
          <div>
            <b>
              {i.k}
              {" view"}
            </b>
            <em>
              {i.lane === `e`
                ? `Employee · attendance · payroll`
                : `Student · class · parent`}
            </em>
          </div>
        </div>
        {i.rows.map((e, t) => (
          <div
            key={t}
            className="ws-row"
            style={{
              "--d": `${t * 70}ms`,
            }}
          >
            <Cmp_d
              name={e[0]}
              accent={i.lane === `e` ? `lime` : `purple`}
              size={28}
            />
            <span>{e[1]}</span>
            <em>{e[2]}</em>
          </div>
        ))}
      </div>
      <p className="ws-note">Illustrative view · fictitious records</p>
    </div>
  );
}
function Cmp_wn() {
  let e = p.useRef(null),
    [t, n] = p.useState(0),
    [r, i] = p.useState([false, false, false]),
    [a, o] = p.useState(
      () =>
        typeof window < `u` && window.matchMedia(`(min-width: 1001px)`).matches,
    );
  (vn(e, 0.2),
    p.useEffect(() => {
      let e = window.matchMedia(`(min-width: 1001px)`),
        t = () => o(e.matches);
      return (
        e.addEventListener(`change`, t),
        () => e.removeEventListener(`change`, t)
      );
    }, []),
    p.useEffect(() => {
      let t = e.current;
      if (!t) return;
      if (!a) {
        let e = Array.from(t.querySelectorAll(`[data-scene]`)),
          r = new IntersectionObserver(
            (e) =>
              e.forEach((e) => {
                if (e.isIntersecting) {
                  let t = Number(e.target.dataset.scene);
                  (i((e) => (e[t] ? e : e.map((e, n) => n === t || e))), n(t));
                }
              }),
            {
              threshold: 0.3,
            },
          );
        return (e.forEach((e) => r.observe(e)), () => r.disconnect());
      }
      let r = 0,
        o = () => {
          (cancelAnimationFrame(r),
            (r = requestAnimationFrame(() => {
              let e = t.querySelector(`.ws-pin`),
                r = t.getBoundingClientRect(),
                i = Math.max(
                  1,
                  r.height - (e ? e.offsetHeight : window.innerHeight),
                ),
                a = Math.max(0, Math.min(0.999, -r.top / i));
              t.style.setProperty(`--p`, a.toFixed(4));
              let o = Math.floor(a * 3);
              n((e) => (e === o ? e : o));
            })));
        };
      return (
        o(),
        window.addEventListener(`scroll`, o, {
          passive: true,
        }),
        window.addEventListener(`resize`, o),
        () => {
          (cancelAnimationFrame(r),
            window.removeEventListener(`scroll`, o),
            window.removeEventListener(`resize`, o));
        }
      );
    }, [a]));
  let s = (t) => {
      let n = e.current;
      if (!n) return;
      let r = n.querySelector(`.ws-pin`),
        i = n.getBoundingClientRect().top + window.scrollY,
        a = n.offsetHeight - (r ? r.offsetHeight : window.innerHeight);
      window.scrollTo({
        top: i + a * ((t + 0.5) / 3),
        behavior: _n() ? `auto` : `smooth`,
      });
    },
    c = (e) => `ws-scene${(a ? t === e : r[e]) ? ` is-on is-in` : ``}`;
  return (
    <div className="ws" ref={e}>
      <div className="ws-pin">
        <div className="ws-head">
          <h2 data-io className="dr-rise">
            {"Two workflows. "}
            <span className="edu-purple-d">Kept distinct.</span>
          </h2>
          <div
            data-io
            className="ws-lanes dr-rise"
            aria-label="Two separate workflows"
          >
            <span className="ws-lane-chip s">
              <i />
              Student workflow
            </span>
            <svg
              viewBox="0 0 220 40"
              className="ws-lane-svg"
              aria-hidden="true"
            >
              <path className="ws-lp s" d="M4 12H216" />
              <path className="ws-lp e" d="M4 28H216" />
            </svg>
            <span className="ws-lane-chip e">
              <i />
              Staff workflow
            </span>
          </div>
        </div>
        <div className="ws-grid">
          <aside className="ws-steps" aria-label="Steps">
            <div className="ws-prog">
              <i
                style={{
                  height: `${((t + 1) / $.length) * 100}%`,
                }}
              />
            </div>
            {$.map((e, n) => (
              <button
                key={e.n}
                className={`ws-step${t === n ? ` is-on` : ``}`}
                onClick={() => s(n)}
              >
                <Cmp_d
                  name={e.icon}
                  accent={n === 2 ? `lime` : `purple`}
                  size={46}
                />
                <span className="ws-step-t">
                  <em>{e.n}</em>
                  <b>{e.title}</b>
                  <span className="ws-step-p">
                    <span>{e.body}</span>
                  </span>
                </span>
              </button>
            ))}
          </aside>
          <div className="ws-scenes">
            <section className={c(0)} data-scene="0">
              <div className="ws-m">
                <em>01</em>
                <b>{$[0].title}</b>
                <p>{$[0].body}</p>
              </div>
              <div className="ws-card">
                <small className="ws-k">School structure</small>
                <div className="ws-tree">
                  <div className="ws-col">
                    <span className="ws-col-t s">Student workflow</span>
                    {[
                      [`school`, `School`],
                      [`tree`, `Classes & sections`],
                      [`student`, `Students`],
                      [`parent`, `Parents · own child only`],
                    ].map((e, t) => (
                      <div
                        key={t}
                        className="ws-node"
                        style={{
                          "--d": `${120 + t * 110}ms`,
                        }}
                      >
                        <Cmp_d name={e[0]} size={30} />
                        <span>{e[1]}</span>
                      </div>
                    ))}
                  </div>
                  <div className="ws-split" aria-hidden="true">
                    <span>kept apart</span>
                  </div>
                  <div className="ws-col">
                    <span className="ws-col-t e">Staff workflow</span>
                    {[
                      [`teacher`, `Teachers`],
                      [`admin`, `Support staff`],
                    ].map((e, t) => (
                      <div
                        key={t}
                        className="ws-node is-e"
                        style={{
                          "--d": `${560 + t * 110}ms`,
                        }}
                      >
                        <Cmp_d name={e[0]} accent="lime" size={30} />
                        <span>{e[1]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <section className={c(1)} data-scene="1">
              <div className="ws-m">
                <em>02</em>
                <b>{$[1].title}</b>
                <p>{$[1].body}</p>
              </div>
              <div className="ws-card">
                <small className="ws-k">The school day</small>
                <div className="ws-flow">
                  {[
                    [`check`, `Class attendance`, `Marked by the teacher`],
                    [`grid`, `Timetable`, `Changes reflected`],
                    [`swap`, `Substitution`, `Cover assigned`],
                  ].map((e, t) => (
                    <>
                      {t > 0 && (
                        <span
                          className="ws-link"
                          style={{
                            "--d": `${t * 260}ms`,
                          }}
                        >
                          <i />
                        </span>
                      )}
                      <div
                        className={`ws-fnode${t === 2 ? ` is-hot` : ``}`}
                        style={{
                          "--d": `${120 + t * 260}ms`,
                        }}
                      >
                        <Cmp_d
                          name={e[0]}
                          accent={t === 2 ? `lime` : `purple`}
                          size={40}
                        />
                        <b>{e[1]}</b>
                        <em>{e[2]}</em>
                      </div>
                    </>
                  ))}
                </div>
                <div className="ws-period">
                  <span className="ws-pb">P3 · Maths · Class 7B</span>
                  <span className="ws-ps">
                    <span className="s1">Teacher on leave</span>
                    <span className="s2">Timetable updated</span>
                    <span className="s3">Cover assigned ✓</span>
                  </span>
                </div>
              </div>
            </section>
            <section className={c(2)} data-scene="2">
              <div className="ws-m">
                <em>03</em>
                <b>{$[2].title}</b>
                <p>{$[2].body}</p>
              </div>
              <div className="ws-card">
                <small className="ws-k">Views by role</small>
                <Cn />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
var Tn = [
    [`records`, `Student Records`],
    [`check`, `Class Attendance`],
    [`grid`, `Timetables & Substitute Teachers`],
    [`parent`, `Parent Dashboard`],
    [`gate`, `Campus Entry`],
    [`payroll`, `Staff Salary Preparation`],
  ],
  En = [
    {
      k: `Administrators`,
      icon: `admin`,
      line: `Keep student and staff records organised in one place.`,
      caps: [0, 4, 5],
      gain: [
        [`Records in one place`, `records`],
        [`Access & payroll handled`, `payroll`],
      ],
    },
    {
      k: `Teachers`,
      icon: `teacher`,
      line: `Find class attendance and timetable details easily.`,
      caps: [1, 2],
      gain: [
        [`Attendance in a tap`, `check`],
        [`Cover changes, instantly`, `swap`],
      ],
    },
    {
      k: `Parents`,
      icon: `parent`,
      line: `Check their children’s details and attendance through their own login.`,
      caps: [3, 1],
      gain: [
        [`Own child only`, `parent`],
        [`Fewer calls to school`, `chat`],
      ],
    },
  ];
function Dn({ go: e }) {
  let t = p.useRef(null),
    [n, r] = p.useState(0),
    [i, a] = p.useState(-1);
  vn(t);
  let o = En[n],
    s = (e) => {
      a(e);
      let t = En.findIndex((t) => t.caps.includes(e));
      t >= 0 && r(t);
    };
  return (
    <div className="rs" ref={t}>
      <h2 data-io className="dr-rise">
        {"Spend less time "}
        <span className="ed-lime">looking for school information.</span>
      </h2>
      <div className="rs-grid">
        <div
          className="rs-roles dr-rise"
          data-io
          role="tablist"
          aria-label="Who it helps"
        >
          {En.map((e, t) => (
            <button
              key={e.k}
              role="tab"
              aria-selected={n === t}
              className={`rs-role${n === t ? ` is-on` : ``}`}
              onMouseEnter={() => r(t)}
              onFocus={() => r(t)}
              onClick={() => r(t)}
            >
              <Cmp_d
                name={e.icon}
                accent={n === t ? `lime` : `purple`}
                size={46}
              />
              <span>
                <em>For</em>
                <b>{e.k}</b>
              </span>
              <i aria-hidden="true">→</i>
            </button>
          ))}
        </div>
        <div key={o.k} className="rs-panel" data-io>
          <div className="rs-glow" aria-hidden="true" />
          <small>
            {"For "}
            {o.k.toLowerCase()}
          </small>
          <p className="rs-line">{o.line}</p>
          <div className="rs-gains">
            {o.gain.map((e, t) => (
              <span
                key={e[0]}
                className="rs-gain"
                style={{
                  "--d": `${120 + t * 90}ms`,
                }}
              >
                <Cmp_d name={e[1]} accent="lime" size={30} />
                {e[0]}
              </span>
            ))}
          </div>
          <div className="rs-uses">
            <em>Uses</em>
            {o.caps.map((e) => (
              <span key={e}>{Tn[e][1]}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="rs-meta">
        <div>
          <h4>Capabilities</h4>
          <div className="rs-caps">
            {Tn.map((e, t) => (
              <span
                key={e[1]}
                className={`rs-cap${o.caps.includes(t) ? ` is-on` : ``}${i === t ? ` is-hover` : ``}`}
                onMouseEnter={() => s(t)}
                onMouseLeave={() => a(-1)}
                onClick={() => s(t)}
              >
                <Cmp_d name={e[0]} accent="purple" size={26} />
                {e[1]}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4>Related pages</h4>
          <div className="ed-related">
            {[
              [`Admin`, `/solutions/admin`],
              [`HR`, `/solutions/hr`],
              [`IT`, `/solutions/it`],
            ].map(([t, n]) => (
              <a
                key={t}
                className="ed-rel rs-rel"
                href={n}
                onClick={(t) => e && e(t, n)}
              >
                {t} <i aria-hidden="true">↗</i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
var On = {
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
  kn = `education`,
  An = class extends p.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          menuOpen: false,
        }));
    }
    componentDidMount() {
      try {
        document.title = `School Attendance & Staff Records — Bubbl`;
        let e = document.querySelector(`meta[name="description"]`);
        e &&
          e.setAttribute(
            `content`,
            `Manage student attendance, staff details, timetables and campus entry. Give parents access to their children’s attendance with Bubbl.`,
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
            t = document.querySelector(`svg.ed-plant-svg`);
          (e && t && (t.pauseAnimations(), t.setCurrentTime(6.5)),
            (this._iv = setInterval(() => {
              let e = document.querySelector(`.ed-plant[data-chs]`),
                t = e && e.querySelector(`svg.ed-plant-svg`);
              if (!t || !t.getCurrentTime) return;
              let n = t.getCurrentTime() % 14,
                r = 0;
              (On[kn].forEach((e, t) => {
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
            from: kn,
          },
        }));
    }
    renderVals() {
      let e = On[kn];
      return {
        chs: e.map((e) => e[1]).join(`,`),
        chBtns: e.map((e) => ({
          l: e[0],
          pick: (t) => {
            try {
              let n = t.target.closest(`.ed-plant`),
                r = n && n.querySelector(`svg.ed-plant-svg`);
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
            className="ed-site"
            id="top"
            style={{
              fontFamily: `'Manrope',sans-serif`,
              background: `#10131c`,
            }}
          >
            <section className="ed-scene ed-scene-dark ed-scene-shift ed-dhero ch-host ch-on">
              <Cmp_u selector=".ed-nav" />
              <nav
                className="ed-nav ed-container"
                aria-label="Main"
                onKeyDown={e.navKey}
              >
                <a
                  className="ed-nav-logo"
                  href="/"
                  aria-label="Bubbl home"
                  onClick={(e) => this.go(e, `/`)}
                >
                  <img src={s} alt="Bubbl" />
                </a>
                <div
                  className="ed-nav-links"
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
                      className="ed-chev"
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
                      <div className="ed-mega">
                        <div>
                          <p className="ed-mega-label">BY INDUSTRY</p>
                          <a
                            className="ed-mega-link"
                            href="/industries/manufacturing"
                            onClick={(e) =>
                              this.go(e, `/industries/manufacturing`)
                            }
                          >
                            <strong>Manufacturing</strong>
                            <span>For factories and shift workers</span>
                          </a>
                          <a
                            className="ed-mega-link"
                            href="/industries/logistics"
                            onClick={(e) => this.go(e, `/industries/logistics`)}
                          >
                            <strong>Logistics</strong>
                            <span>
                              For warehouses, delivery centres and field staff
                            </span>
                          </a>
                          <a
                            className="ed-mega-link"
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
                            className="ed-mega-link"
                            href="/industries/staffing-facilities"
                            onClick={(e) =>
                              this.go(e, `/industries/staffing-facilities`)
                            }
                          >
                            <strong>{"Staffing & Facilities"}</strong>
                            <span>For staff working at customer locations</span>
                          </a>
                          <a
                            className="ed-mega-link"
                            href="/industries/education"
                            onClick={(e) => this.go(e, `/industries/education`)}
                          >
                            <strong>Educational Institutions</strong>
                            <span>For schools, teachers and support staff</span>
                          </a>
                          <a
                            className="ed-mega-link"
                            href="/industries/it-saas"
                            onClick={(e) => this.go(e, `/industries/it-saas`)}
                          >
                            <strong>IT / SaaS</strong>
                            <span>For IT and software companies</span>
                          </a>
                        </div>
                        <div>
                          <p className="ed-mega-label">BY PROFESSION</p>
                          <a
                            className="ed-mega-link"
                            href="/solutions/hr"
                            onClick={(e) => this.go(e, `/solutions/hr`)}
                          >
                            <strong>HR</strong>
                            <span>
                              Check attendance and resolve salary questions.
                            </span>
                          </a>
                          <a
                            className="ed-mega-link"
                            href="/solutions/admin"
                            onClick={(e) => this.go(e, `/solutions/admin`)}
                          >
                            <strong>Admin</strong>
                            <span>Manage staff IDs and building entry.</span>
                          </a>
                          <a
                            className="ed-mega-link"
                            href="/solutions/it"
                            onClick={(e) => this.go(e, `/solutions/it`)}
                          >
                            <strong>IT</strong>
                            <span>
                              Connect your systems and manage permissions.
                            </span>
                          </a>
                          <a
                            className="ed-mega-link"
                            href="/solutions/finance"
                            onClick={(e) => this.go(e, `/solutions/finance`)}
                          >
                            <strong>Finance</strong>
                            <span>
                              Check the attendance used to calculate salaries.
                            </span>
                          </a>
                          <a
                            className="ed-mega-link ed-mega-all"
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
                        <div className="ed-mega-feature">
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
                            className="ed-button ed-button-split-hover"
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
                  className="ed-button ed-button-split-hover"
                  href="/contact"
                  onClick={(e) => this.go(e, `/contact`)}
                >
                  <span>Book a trial</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <Cmp_a />
              </nav>
              <div className="ed-container ed-dhero-grid">
                <div className="ed-dhero-copy">
                  <ol className="ed-crumbs" aria-label="Breadcrumb">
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
                    <li aria-current="page">Educational Institutions</li>
                  </ol>
                  <h1>
                    {"Manage student attendance, staff records "}
                    <span className="ed-lime">
                      and campus entry in one place.
                    </span>
                  </h1>
                  <p className="ed-body ed-muted">
                    Bubbl helps schools track attendance, manage timetables and
                    keep student and staff details organised. Teachers,
                    administrators and parents can find the information they
                    need.
                  </p>
                  <div className="ed-actions">
                    <a
                      className="ed-button ed-button-split-hover"
                      href="/contact"
                      onClick={(e) => this.go(e, `/contact`)}
                    >
                      <span>Book a trial</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      className="ed-button ed-button-secondary ed-button-split-hover"
                      href="#workflow"
                    >
                      <span>See how it works for your school</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <Cmp_gn
                  category="By industry"
                  title="Educational Institutions"
                  labelTarget=".ed-crumbs [aria-current]"
                  storageKey="bubbl-intro-education"
                />
              </div>
              <p className="ed-scroll-cue">
                {"Scroll to follow the school day "}
                <span>↓</span>
              </p>
            </section>
            <section
              className="ed-scene ed-scene-light ed-scene-shift ed-who"
              id="who"
            >
              <div className="ed-container ed-who-grid">
                <div>
                  <h2>For school administrators, teachers and parents.</h2>
                </div>
                <p className="ed-body ed-muted ed-reveal">
                  For schools managing students, teachers and support staff
                  across classes and campus buildings. Administrators manage
                  records, teachers mark attendance, and parents check their
                  children’s details.
                </p>
              </div>
            </section>
            <section
              className="ed-scene ed-scene-dark ed-scene-shift ed-work"
              id="how-they-work"
            >
              <div className="ed-container">
                <Cmp_xn />
              </div>
            </section>
            <section
              className="ed-scene ed-scene-light ed-scene-shift ed-fit"
              id="workflow"
            >
              <div className="ed-container">
                <Cmp_wn />
              </div>
            </section>
            <section
              className="ed-scene ed-scene-dark ed-scene-shift ed-value"
              id="value"
            >
              <div className="ed-container">
                <Dn go={(e, t) => this.go(e, t)} />
              </div>
            </section>
            <section
              className="ed-scene ed-scene-light ed-scene-shift ed-faqs"
              id="faqs"
            >
              <div className="ed-container ed-faq-grid">
                <div>
                  <h2>Before you start.</h2>
                </div>
                <div>
                  <details className="ed-faq">
                    <summary>
                      Does Bubbl manage both student and staff records?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Yes. Student records include class details and attendance.
                      Teacher and support-staff records include employment
                      details and staff attendance. These are kept separate.
                    </p>
                  </details>
                  <details className="ed-faq">
                    <summary>
                      What can parents see?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      Parents can log in to view their own children’s details
                      and attendance.
                    </p>
                  </details>
                  <details className="ed-faq">
                    <summary>
                      Can colleges and universities use Bubbl?
                      <i aria-hidden="true" />
                    </summary>
                    <p>
                      The current school features are built around classes,
                      sections and school routines. Share your institution’s
                      needs so we can check whether Bubbl is suitable before
                      planning a trial.
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section
              className="ed-scene ed-scene-dark cta-band-sec"
              id="closing"
            >
              <div className="ed-container">
                <Cmp_f
                  title="Try Bubbl"
                  accent="at your school."
                  body="Start with a trial to see how Bubbl helps you manage student attendance, staff records and campus entry."
                  support="Include your *administrators*, *teachers* and *HR team* in the trial."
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
function jn() {
  let t = e(),
    n = i();
  return <An navigate={t} navType={n} />;
}
export { jn as EducationPage };
