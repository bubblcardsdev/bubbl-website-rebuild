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
import "./ManufacturingPage.css";
var p = n(t(), 1),
  m = o(),
  h = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function g(e, t = 0.25) {
  p.useEffect(() => {
    let n = e.current;
    if (!n) return;
    let r = Array.from(n.querySelectorAll(`[data-io]`));
    if (h() || !(`IntersectionObserver` in window)) {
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
var _ = [
    {
      k: `Morning`,
      t: `06:00 – 14:00`,
      w: 33.33,
    },
    {
      k: `Evening`,
      t: `14:00 – 22:00`,
      w: 33.33,
    },
    {
      k: `Night`,
      t: `22:00 – 06:00`,
      w: 33.34,
    },
  ],
  v = [
    [`admin`, `HR`, `Checks and corrects attendance.`],
    [
      `factory`,
      `Factory administrators`,
      `Manage staff IDs and factory entry.`,
    ],
    [`swap`, `IT`, `Connects readers and existing systems.`],
    [`payroll`, `Salary teams`, `Use checked records to prepare salaries.`],
  ];
function Cmp_y() {
  let e = p.useRef(null);
  return (
    g(e),
    (
      <div className="mw" ref={e}>
        <div className="mw-head">
          <h2 data-io className="mf-rise">
            {"For factory teams working "}
            <span className="mfx-purple-d">across shifts and locations.</span>
          </h2>
          <p data-io className="mf-rise mf-muted">
            For factories with changing shifts, multiple locations, permanent
            employees and staff assigned to different sites. HR, factory
            administrators, IT and salary teams can work from the same
            attendance records.
          </p>
        </div>
        <div
          data-io
          className="mw-strip mf-rise"
          aria-label="Three shifts in a 24-hour day"
        >
          <div className="mw-bar">
            {_.map((e, t) => (
              <div
                key={e.k}
                className={`mw-shift s${t}`}
                style={{
                  flexBasis: `${e.w}%`,
                  "--i": t,
                }}
              >
                <b>{e.k}</b>
                <em>{e.t}</em>
              </div>
            ))}
            <i className="mw-now" aria-hidden="true" />
          </div>
          <div className="mw-ticks" aria-hidden="true">
            <span>06:00</span>
            <span>14:00</span>
            <span>22:00</span>
            <span>06:00</span>
          </div>
        </div>
        <div className="mw-teams">
          {v.map((e, t) => (
            <div
              key={e[1]}
              data-io
              className="mw-team mf-rise"
              style={{
                "--i": t,
              }}
              tabIndex={0}
            >
              <Cmp_d
                name={e[0]}
                accent={t === 3 ? `lime` : `purple`}
                size={42}
              />
              <div>
                <b>{e[1]}</b>
                <span>{e[2]}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mw-note">
          One attendance record. Every team works from the same one.
        </p>
      </div>
    )
  );
}
var ee = [
  {
    icon: `clock`,
    title: `Missing check-ins.`,
    body: `HR needs to confirm when someone worked before changing their attendance.`,
    viz: `punch`,
  },
  {
    icon: `bars`,
    title: `Overtime checks.`,
    body: `Recorded overtime needs to match the hours a manager approved.`,
    viz: `ot`,
  },
  {
    icon: `factory`,
    title: `Separate factory records.`,
    body: `Salary teams need to collect attendance from each location.`,
    viz: `sheets`,
  },
];
function Cmp_b({ kind: e }) {
  return e === `punch` ? (
    <div className="mc-viz mc-punch" aria-hidden="true">
      <div className="mc-row">
        <span>Mon</span>
        <span>In 06:02</span>
        <span>Out 14:01</span>
        <em className="ok">✓</em>
      </div>
      <div className="mc-row mc-gap">
        <span>Tue</span>
        <span>In 06:05</span>
        <span className="mc-swap">
          <span className="a">Out — —</span>
          <span className="b">Out 14:03</span>
        </span>
        <em className="flag">
          <span className="a">!</span>
          <span className="b">✓</span>
        </em>
      </div>
      <div className="mc-foot">
        <span className="a">Missing check-out</span>
        <span className="b">Confirmed by manager</span>
      </div>
    </div>
  ) : e === `ot` ? (
    <div className="mc-viz mc-ot" aria-hidden="true">
      <div className="mc-otl">
        <span>Recorded</span>
        <div className="mc-track">
          <i className="rec" />
        </div>
        <b className="mc-swap">
          <span className="a">2h 40m</span>
          <span className="b">2h 00m</span>
        </b>
      </div>
      <div className="mc-otl">
        <span>Approved</span>
        <div className="mc-track">
          <i className="app" />
        </div>
        <b>2h 00m</b>
      </div>
      <div className="mc-foot">
        <span className="a">40 minutes don’t match</span>
        <span className="b">Matched to approval</span>
      </div>
    </div>
  ) : (
    <div className="mc-viz mc-sheets" aria-hidden="true">
      {[`Factory A`, `Factory B`, `Factory C`].map((e, t) => (
        <span key={e} className={`mc-sheet sh${t}`}>
          <i />
          {e}
        </span>
      ))}
      <div className="mc-foot">
        <span className="a">Three separate sheets</span>
        <span className="b">One list for all factories</span>
      </div>
    </div>
  );
}
function Cmp_x() {
  let e = p.useRef(null),
    [t, n] = p.useState(-1);
  return (
    g(e),
    (
      <div className="mk" ref={e}>
        <div className="mk-head">
          <h2 data-io className="mf-rise">
            {"Attendance errors "}
            <span className="mfx-purple">take time to fix.</span>
          </h2>
          <p data-io className="mf-rise mf-muted">
            Staff check in, change shifts and work overtime. Before calculating
            salaries, your team needs to check that attendance matches the hours
            worked.
          </p>
        </div>
        <div className="mk-cards">
          {ee.map((e, r) => (
            <div
              key={r}
              data-io
              className="mf-rise mk-card-wrap"
              style={{
                "--i": r,
              }}
            >
              <article
                className={`mk-card${t === r ? ` is-on` : ``}`}
                tabIndex={0}
                onMouseEnter={() => n(r)}
                onMouseLeave={() => n(-1)}
                onFocus={() => n(r)}
                onBlur={() => n(-1)}
                onClick={() => n((e) => (e === r ? -1 : r))}
              >
                <div className="mk-holes" aria-hidden="true">
                  {Array.from({
                    length: 9,
                  }).map((e, t) => (
                    <i key={t} />
                  ))}
                </div>
                <div className="mk-top">
                  <Cmp_d name={e.icon} accent="purple" size={42} />
                  <span className="mk-no">0{r + 1}</span>
                </div>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
                <Cmp_b kind={e.viz} />
                <span className="mk-stamp" aria-hidden="true">
                  Checked
                </span>
                <span className="mk-hint" aria-hidden="true">
                  <span className="a">Hover to check it</span>
                  <span className="b">Checked with Bubbl</span>
                </span>
              </article>
            </div>
          ))}
        </div>
      </div>
    )
  );
}
var te = [
  {
    icon: `idcard`,
    n: `01`,
    title: `Record attendance.`,
    body: `Use staff IDs and the agreed reader setup to record who checked in and where.`,
  },
  {
    icon: `check`,
    n: `02`,
    title: `Check and approve changes.`,
    body: `Review attendance corrections, leave requests and overtime.`,
  },
  {
    icon: `payroll`,
    n: `03`,
    title: `Prepare salary details.`,
    body: `Use checked attendance and approved changes to help calculate salaries.`,
  },
];
function Cmp_ne() {
  let e = p.useRef(null),
    [t, n] = p.useState(0);
  return (
    g(e, 0.15),
    p.useEffect(() => {
      let t = e.current;
      if (!t) return;
      if (h()) {
        (t.style.setProperty(`--p`, `1`), n(2));
        return;
      }
      let r = 0,
        i = () => {
          (cancelAnimationFrame(r),
            (r = requestAnimationFrame(() => {
              let e = t.querySelector(`.mt-pin`),
                r = t.getBoundingClientRect(),
                i = window.innerHeight,
                a = Math.max(1, r.height - (e ? e.offsetHeight : i)),
                o = Math.max(0, Math.min(1, -r.top / a));
              t.style.setProperty(`--p`, o.toFixed(4));
              let s = o < 0.3 ? 0 : o < 0.66 ? 1 : 2;
              n((e) => (e === s ? e : s));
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
      <div className="mt" ref={e} data-st={t}>
        <div className="mt-pin">
          <div className="mt-head">
            <h2 data-io className="mf-rise">
              {"From check-in "}
              <span className="mfx-purple-d">to salary details.</span>
            </h2>
            <p data-io className="mf-rise mf-muted">
              Follow one shift record through Bubbl.
            </p>
          </div>
          <div className="mt-line" aria-hidden="true">
            <div className="mt-belt">
              <i className="mt-belt-fill" />
            </div>
            <div className="mt-rollers">
              {Array.from({
                length: 18,
              }).map((e, t) => (
                <i key={t} />
              ))}
            </div>
            {[0, 1, 2].map((e) => (
              <span key={e} className={`mt-stop s${e}${t >= e ? ` on` : ``}`}>
                <i />
              </span>
            ))}
            <div className="mt-record">
              <div className="mt-rec-h">
                <Cmp_d
                  name="idcard"
                  accent={t === 2 ? `lime` : `purple`}
                  size={30}
                />
                <div>
                  <b>Staff ID 0412</b>
                  <em>Factory A · Shift 2</em>
                </div>
              </div>
              <div className="mt-rec-b">
                <div className={`mt-rec-s s0${t === 0 ? ` on` : ``}`}>
                  <span>In 14:02</span>
                  <span>Out 22:31</span>
                </div>
                <div className={`mt-rec-s s1${t === 1 ? ` on` : ``}`}>
                  <span>Overtime 30m</span>
                  <b>Approved</b>
                </div>
                <div className={`mt-rec-s s2${t === 2 ? ` on` : ``}`}>
                  <span>1 day + 30m overtime</span>
                  <b>Ready</b>
                </div>
              </div>
            </div>
          </div>
          <ol className="mt-stations">
            {te.map((e, n) => (
              <li
                key={e.n}
                className={`mt-st${t >= n ? ` is-done` : ``}${t === n ? ` is-on` : ``}`}
              >
                <span className="mt-dot" aria-hidden="true" />
                <Cmp_d
                  name={e.icon}
                  accent={n === 2 ? `lime` : `purple`}
                  size={46}
                />
                <em>{e.n}</em>
                <b>{e.title}</b>
                <p>{e.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-note">Illustrative record · fictitious data</p>
        </div>
      </div>
    )
  );
}
var re = [
  {
    who: `For HR`,
    icon: `admin`,
    line: `Follow clear steps to check and correct attendance.`,
    prev: `hr`,
  },
  {
    who: `For factory teams`,
    icon: `factory`,
    line: `See attendance for each shift and location.`,
    prev: `floor`,
  },
  {
    who: `For salary teams`,
    icon: `payroll`,
    line: `Get checked records of working days, leave and approved overtime.`,
    prev: `salary`,
  },
];
function Cmp_ie({ kind: e }) {
  return e === `hr` ? (
    <div className="mv-prev">
      {[
        [`Missing check-out · Tue`, true],
        [`Leave request · Thu`, true],
        [`Overtime 30m · Fri`, false],
      ].map(([e, t], n) => (
        <div
          key={e}
          className={`mv-row${t ? ` done` : ``}`}
          style={{
            "--d": `${n * 90}ms`,
          }}
        >
          <i />
          {e}
          <em>{t ? `Checked` : `To check`}</em>
        </div>
      ))}
    </div>
  ) : e === `floor` ? (
    <div className="mv-prev">
      {[
        [`Line A · Morning`, 95],
        [`Line B · Evening`, 88],
        [`Line C · Night`, 92],
      ].map(([e, t], n) => (
        <div
          key={e}
          className="mv-bar"
          style={{
            "--d": `${n * 90}ms`,
            "--v": `${t}%`,
          }}
        >
          <span>{e}</span>
          <div>
            <i />
          </div>
          <em>{t}%</em>
        </div>
      ))}
    </div>
  ) : (
    <div className="mv-prev">
      {[
        [`Working days`, `22`],
        [`Leave`, `1 day`],
        [`Approved overtime`, `6h`],
      ].map(([e, t], n) => (
        <div
          key={e}
          className="mv-kv"
          style={{
            "--d": `${n * 90}ms`,
          }}
        >
          <span>{e}</span>
          <b>{t}</b>
        </div>
      ))}
    </div>
  );
}
var ae = [
    [`check`, `Attendance`],
    [`grid`, `Shift Schedules`],
    [`clock`, `Overtime`],
    [`door`, `Entry Permissions`],
    [`payroll`, `Attendance Checks for Salaries`],
  ],
  oe = [
    [`HR`, `/solutions/hr`, `Check attendance and resolve salary questions.`],
    [`Admin`, `/solutions/admin`, `Manage staff IDs and building entry.`],
    [
      `Finance`,
      `/solutions/finance`,
      `Check the attendance used to calculate salaries.`,
    ],
  ];
function S({ go: e }) {
  let t = p.useRef(null),
    [n, r] = p.useState(0);
  return (
    g(t),
    (
      <div className="mv" ref={t}>
        <h2 data-io className="mf-rise">
          {"Spend less time "}
          <span className="mfx-purple">following up on attendance.</span>
        </h2>
        <div
          className="mv-panels"
          role="tablist"
          aria-label="What each team gets"
        >
          {re.map((e, t) => (
            <div
              key={e.who}
              role="tab"
              aria-selected={n === t}
              tabIndex={0}
              className={`mv-panel${n === t ? ` is-on` : ``}`}
              onMouseEnter={() => r(t)}
              onFocus={() => r(t)}
              onClick={() => r(t)}
            >
              <div className="mv-p-head">
                <Cmp_d
                  name={e.icon}
                  accent={n === t ? `lime` : `purple`}
                  size={44}
                />
                <small>{e.who}</small>
              </div>
              <p className="mv-line">{e.line}</p>
              <div className="mv-p-body">
                {n === t && <Cmp_ie kind={e.prev} />}
                <span className="mv-tag">Illustrative</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mv-meta">
          <div>
            <h4>Features</h4>
            <div className="mv-feats">
              {ae.map((e, t) => (
                <span
                  key={e[1]}
                  data-io
                  className="mv-feat mf-rise"
                  style={{
                    "--i": t,
                  }}
                >
                  <Cmp_d name={e[0]} accent="purple" size={26} />
                  {e[1]}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4>Related pages</h4>
            <div className="mv-rel">
              {oe.map(([t, n, r]) => (
                <a
                  key={t}
                  className="mv-rel-card"
                  href={n}
                  onClick={(t) => e && e(t, n)}
                >
                  <b>{t}</b>
                  <span>{r}</span>
                  <i aria-hidden="true">↗</i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  );
}
var se = l(),
  ce = 33,
  le = Math.cos(Math.PI / 6),
  ue = 474.5,
  de = 101,
  C = (e, t, n = 0) => [
    ue + (e - t) * le * ce,
    de + (e + t) * 0.5 * ce - n * ce,
  ],
  fe = (e) => e.toFixed(1),
  w = (e, t = false) =>
    `M` + e.map((e) => `${fe(e[0])} ${fe(e[1])}`).join(`L`) + (t ? `Z` : ``),
  T = (e, t = false) =>
    w(
      e.map((e) => C(...e)),
      t,
    );
function pe(e, t, n, r, i, a = 6) {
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
var E = (e) => (t, n) => [t, n, e],
  me = (e) => (t, n) => [t, e, n],
  he = (e) => (t, n) => [e, t, n],
  ge = (e, t, n, r, i, a, o) =>
    pe(e, t, n, r, i, o).map(([e, t]) => C(...a(e, t))),
  D = (e, t, n, r, i, a, o) => w(ge(e, t, n, r, i, a, o), true),
  _e = (e, t, n, r, i = 28) =>
    Array.from(
      {
        length: i,
      },
      (a, o) => {
        let s = (o / i) * Math.PI * 2;
        return C(e + n * Math.cos(s), t + n * Math.sin(s), r);
      },
    );
function O(e) {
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
function k(e, t) {
  let n = O(t),
    r = e.reduce((e, t) => (t[0] < e[0] ? t : e)),
    i = e.reduce((e, t) => (t[0] > e[0] ? t : e));
  return w([r, ...n, i]);
}
function ve(e, t, n, r, i) {
  let a = _e(e, t, n, i),
    o = _e(e, t, n, r);
  return {
    top: w(a, true),
    side: k(a, o),
    topPts: a,
    botPts: o,
  };
}
var ye = ge(0, 0, 20, 13, 2, E(0), 8),
  A = ge(0, 0, 20, 13, 2, E(-1), 8),
  be = w(ye, true),
  xe = k(ye, A),
  Se = w(A, true),
  j = 3,
  M = 12,
  N = 2,
  P = 7.5,
  F = 4,
  I = 5.9,
  Ce = T([
    [j, P, 0],
    [M, P, 0],
    [M, N, 0],
  ]),
  we = [
    T([
      [j, P, 0],
      [j, P, F],
    ]),
    T([
      [M, P, 0],
      [M, P, F],
    ]),
    T([
      [M, N, 0],
      [M, N, F],
    ]),
  ],
  Te = D(j, N, M, P, 0.45, E(F), 4),
  Ee = [0, 1, 2].map((e) => {
    let t = j + (e * 9) / 3,
      n = t + 3;
    return [t + 0.15, n - 0.15];
  }),
  De = Ee.map(([e, t]) =>
    T([
      [t, P, F],
      [e, P, I],
      [e, N, I],
      [t, N, F],
    ]),
  ),
  Oe = Ee.map(([e, t]) =>
    T(
      [
        [e, N, I],
        [t, N, F],
        [t, P, F],
        [e, P, I],
      ],
      true,
    ),
  ),
  ke = Ee.map(([e, t]) =>
    T(
      [
        [e, P, F],
        [e, P, I],
        [t, P, F],
      ],
      true,
    ),
  ),
  Ae = [0, 1, 2].map((e) => {
    let t = 3.7 + e * 2.25;
    return D(t, 1.3, t + 1.4, 2.9, 0.3, me(P), 3);
  }),
  je = Ae,
  Me = T(
    [
      [j, P, 0],
      [M, P, 0],
      [M, P, F],
      [j, P, F],
    ],
    true,
  ),
  Ne = T(
    [
      [M, N, 0],
      [M, P, 0],
      [M, P, F],
      [M, N, F],
    ],
    true,
  ),
  Pe = D(3.1, 1.35, 6.4, 3.25, 0.35, he(M), 4),
  Fe = [
    T([
      [M, 3.6, 2.6],
      [M, 5, 2.6],
    ]),
    T([
      [M, 3.6, 2.05],
      [M, 5.9, 2.05],
    ]),
  ],
  Ie = ve(10.4, 3.2, 0.48, 5.6000000000000005, 8.3),
  Le = Ie.top,
  Re = Ie.side,
  ze = w(Ie.topPts, true);
w(Ie.botPts, true);
var Be = 15,
  L = 19,
  Ve = 2.5,
  R = 7,
  z = 3,
  He = T([
    [Be, R, 0],
    [L, R, 0],
    [L, Ve, 0],
  ]),
  Ue = [
    T([
      [Be, R, 0],
      [Be, R, z],
    ]),
    T([
      [L, R, 0],
      [L, R, z],
    ]),
    T([
      [L, Ve, 0],
      [L, Ve, z],
    ]),
  ],
  We = D(Be, Ve, L, R, 0.5, E(z), 4),
  Ge = D(15.8, 0.8, 18.2, 2.1, 0.32, me(R), 3),
  Ke = T(
    [
      [Be, R, 0],
      [L, R, 0],
      [L, R, z],
      [Be, R, z],
    ],
    true,
  ),
  qe = T(
    [
      [L, Ve, 0],
      [L, R, 0],
      [L, R, z],
      [L, Ve, z],
    ],
    true,
  ),
  Je = ge(4, 10, 16.5, 11, 0.5, E(0.6), 5),
  Ye = ge(4, 10, 16.5, 11, 0.5, E(0), 5),
  Xe = w(Je, true),
  Ze = k(Je, Ye),
  Qe = w(Ye, true),
  $e = Array.from(
    {
      length: 8,
    },
    (e, t) => {
      let n = 5.4 + t * 1.45;
      return T([
        [n, 10.18, 0.6],
        [n, 10.82, 0.6],
      ]);
    },
  ),
  et = T([
    [16.5, 10.5, 0.6],
    [17.2, 8.6, 0.6],
    [17.2, 7.2, 0.6],
  ]),
  tt = T([
    [1.2, 1.2, 1.15],
    [1.2, 8.4, 1.15],
  ]),
  nt = [1.2, 3, 4.8, 6.6, 8.4].map((e) =>
    T([
      [1.2, e, 0],
      [1.2, e, 1.15],
    ]),
  ),
  rt = T([
    [1.2, 9.25, 0],
    ...Array.from(
      {
        length: 17,
      },
      (e, t) => {
        let n = Math.PI - (t / 16) * Math.PI;
        return [1.2, 10.5 + 1.25 * Math.cos(n), 1.55 + 1.25 * Math.sin(n)];
      },
    ),
    [1.2, 11.75, 0],
  ]),
  it = ve(2.5, 10.5, 0.26, 0, 1.35),
  at = it.side,
  ot = it.top,
  st = w(it.topPts, true),
  B = (e) => e.map((e) => Math.round(e)),
  ct = [B(C(M, 4.75, 2.3)), B(C(1.2, 10.5, 2.8)), B(C(17, R, 1.45))],
  lt = B(C(8, 5, 2)),
  ut = [74, 384],
  dt = [
    ut,
    B(C(1.6, 10.5, 0.6)),
    B(C(4.3, 10.5, 0.6)),
    B(C(10.3, 10.5, 0.6)),
    B(C(16.3, 10.5, 0.6)),
    ct[2],
  ],
  ft = [3, 1, 5],
  V = [`#ff6b4a`, `#6c63ff`, `#d7ff5f`],
  pt = [`#ffb7a6`, `#c9c5ff`, `#f1ffc4`],
  mt = `#ec5a2a`,
  ht = `#2338e6`,
  H = [
    {
      x: 91,
      y: 31,
      r: 30,
      c: mt,
      pop: 0.08,
    },
    {
      x: 167,
      y: 46,
      r: 33,
      c: ht,
      pop: 0.42,
    },
    {
      x: 168,
      y: 112,
      r: 17,
      c: ht,
      pop: 0.58,
    },
    {
      x: 64,
      y: 125,
      r: 62.5,
      c: mt,
      pop: 0.22,
    },
  ],
  gt = {
    x: 128,
    y: 72,
    r: 17,
  },
  _t = (e) => [
    parseInt(e.slice(1, 3), 16),
    parseInt(e.slice(3, 5), 16),
    parseInt(e.slice(5, 7), 16),
  ],
  vt = (e, t, n) => {
    let r = _t(e),
      i = _t(t);
    return `rgb(${r.map((e, t) => Math.round(e + (i[t] - e) * n)).join(`,`)})`;
  },
  U = {
    x: 10,
    y: 22,
    w: 1110,
    h: 690,
  },
  yt = [
    [Ce, ...we, Te, ...De, ...Ae, Re, Le, Pe, ...Fe],
    [be, xe, tt, ...nt, rt, at, ot],
    [Xe, Ze, ...$e, et, He, ...Ue, We, Ge],
  ],
  bt = [
    [
      ``,
      ``,
      ``,
      ``,
      ``,
      `ch-roofline`,
      `ch-roofline`,
      `ch-roofline`,
      ``,
      ``,
      ``,
      ``,
      ``,
      `ch-attwin`,
      `ch-attwin`,
      `ch-attwin`,
    ],
    [``, ``, ``, ``, ``, ``, ``, ``, `ch-gateline`, ``, ``],
    [
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      `ch-route`,
      ``,
      ``,
      ``,
      ``,
      ``,
      `ch-salwin`,
    ],
  ],
  W = ct,
  [G, K, xt] = W,
  St = [
    `M${G[0] + 18} ${G[1] - 13}L${G[0] + 112} ${G[1] - 80}`,
    `M${K[0]} ${K[1] - 27}V${K[1] - 96}`,
    `M${xt[0]} ${xt[1] + 26}V${xt[1] + 184}`,
  ],
  Ct = [
    {
      x: G[0] + 118,
      y: G[1] - 80,
      cls: `ch-lab-r`,
    },
    {
      x: K[0],
      y: K[1] - 102,
      cls: `ch-lab-t`,
    },
    {
      x: xt[0],
      y: xt[1] + 190,
      cls: `ch-lab-b`,
    },
  ],
  q = ut,
  wt = dt,
  J = [
    {
      name: `Attendance`,
      title: `Shift attendance`,
      body: `Every check-in and approved overtime lands on the right shift.`,
      kind: `shift`,
    },
    {
      name: `Entry`,
      title: `Factory entry`,
      body: `Staff IDs open only the doors each person is allowed to use.`,
      kind: `gate`,
    },
    {
      name: `Salary`,
      title: `Salary details`,
      body: `Working days, leave and approved overtime, checked before salaries.`,
      kind: `salary`,
    },
  ],
  Tt = [
    {
      x: G[0] - 30,
      y: G[1] + 22,
      cls: `ch-card-bl`,
    },
    {
      x: K[0] + 38,
      y: K[1] + 24,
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
  jt = [
    [
      [0.3, 0.8],
      [0.5, 0.95],
      [0.55, 1],
      [0.6, 1.05],
      [0.75, 1.2],
      [0.95, 1.35],
      [1, 1.4],
      [1.05, 1.45],
      [1.1, 1.5],
      [1.15, 1.55],
      [1.2, 1.6],
      [1.15, 1.5],
      [1.25, 1.6],
      [0.85, 1.4],
      [1.35, 1.6],
      [1.4, 1.65],
    ],
    [
      [0, 0.95],
      [0.25, 1],
      [0.5, 1],
      [0.55, 0.9],
      [0.6, 0.95],
      [0.65, 1],
      [0.7, 1.05],
      [0.75, 1.1],
      [0.9, 1.45],
      [1.2, 1.5],
      [1.25, 1.55],
    ],
    [
      [0.6, 1.15],
      [0.7, 1.15],
      [0.95, 1.15],
      [0.98, 1.18],
      [1.01, 1.21],
      [1.04, 1.24],
      [1.07, 1.27],
      [1.1, 1.3],
      [1.13, 1.33],
      [1.16, 1.36],
      [1.1, 1.3],
      [0.9, 1.3],
      [1, 1.35],
      [1.05, 1.4],
      [1.1, 1.45],
      [1.15, 1.5],
      [1.35, 1.65],
    ],
  ].map((e) => e.map(([e, t]) => [e * At, t * At])),
  Mt = [[13], [8], [0, 16]],
  Nt = Mt.map((e, t) => Y + jt[t][e[0]][0]),
  Pt = Mt.map((e, t) => Y + jt[t][e[e.length - 1]][1]),
  Ft = [3.4000000000000004, 3.3000000000000003, 3.5],
  It = [5.98, 7.595],
  Lt = 0.7,
  Rt = [7.694999999999999, 8.645],
  zt = 3.8,
  Bt = 7.295,
  Vt = 7.795,
  Ht = 8.495,
  Ut = 0.8,
  Wt = (e) => (e < 0 ? 0 : e > 1 ? 1 : e),
  X = (e, t, n) => Wt((e - t) / (n - t)),
  Z = (e, t, n) => e + (t - e) * n,
  Q = (e) => 1 - (1 - e) ** 3,
  $ = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  Gt = (e) => -(Math.cos(Math.PI * e) - 1) / 2,
  Kt = (e) => (e <= 0 ? 0 : 1 - Math.exp(-7 * e) * Math.cos(10 * e)),
  qt = (e, t) => {
    let n = [],
      r = 0;
    for (let t = 1; t < e.length; t++) {
      let i = Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
      (n.push(i), (r += i));
    }
    let i = Wt(t) * r;
    for (let t = 0; t < n.length; t++) {
      if (i <= n[t]) {
        let r = i / n[t];
        return [Z(e[t][0], e[t + 1][0], r), Z(e[t][1], e[t + 1][1], r)];
      }
      i -= n[t];
    }
    return e[e.length - 1];
  },
  Jt = (() => {
    let e = 0,
      t = [0];
    for (let n = 1; n < wt.length; n++)
      ((e += Math.hypot(wt[n][0] - wt[n - 1][0], wt[n][1] - wt[n - 1][1])),
        t.push(e));
    return t.map((t) => t / e);
  })(),
  Yt = ft,
  Xt = (e, t) => ({
    left: `${((e - U.x) / U.w) * 100}%`,
    top: `${((t - U.y) / U.h) * 100}%`,
  });
function Zt({ kind: e, color: t }) {
  return e === `shift` ? (
    <div className="ch-mini ch-mini-log">
      <span
        className="ch-dot"
        style={{
          background: t,
        }}
      />
      <span>In 14:02 · Out 22:31</span>
      <b
        style={{
          color: t,
        }}
      >
        OT 30m ✓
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
      <span>Gate 2</span>
      <span className="ch-dim">06:02</span>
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
        <span>Working days</span>
        <b>22</b>
      </div>
      <div className="ch-bar">
        <i
          style={{
            background: t,
          }}
        />
      </div>
      <div className="ch-mini-row ch-dim">
        <span>Leave 1 · Overtime 6h</span>
        <b
          style={{
            color: t,
          }}
        >
          Checked ✓
        </b>
      </div>
    </div>
  );
}
var Qt = new Set(),
  $t = 3.5;
function Cmp_en({
  category: e = `By industry`,
  title: t = `Manufacturing`,
  labelTarget: n = `.ed-eyebrow`,
  storageKey: i = `bubbl-intro-manufacturing`,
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
    [ee] = p.useState(() => Qt.has(i));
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
        g = yt.map((e, t) => {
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
        b = h(`[data-pulse]`),
        x = h(`[data-hit]`),
        te = m(`[data-card]`),
        ne = m(`[data-fills]`),
        re = Array.from(e.querySelectorAll(`[data-label]`)),
        ie = r ? r.querySelector(`svg`) : null,
        ae = r ? r.querySelector(`[data-logo]`) : null,
        oe = r ? Array.from(r.querySelectorAll(`[data-lg]`)) : [],
        S = r ? Array.from(r.querySelectorAll(`[data-lt]`)) : [],
        se = r ? r.querySelector(`[data-lbridge]`) : null,
        ce = r ? r.querySelector(`[data-lglow]`) : null,
        le = r ? r.querySelector(`[data-limg]`) : null,
        ue = r ? r.querySelector(`[data-ltg]`) : null,
        de = r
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
        C = r ? Array.from(r.querySelectorAll(`[data-ring]`)) : [],
        fe = r ? r.querySelector(`.ch-title`) : null,
        w = r ? r.querySelector(`.ch-title-eye`) : null,
        T = r ? r.querySelector(`.ch-title-main`) : null,
        pe = r ? r.querySelector(`.ch-skip`) : null,
        E = r ? r.querySelector(`[data-skipring]`) : null;
      l.classList.add(`ch-host`, `ch-on`);
      let me = {
          label: false,
          copy: false,
          nav: false,
          ready: false,
        },
        he = (e, t) => {
          me[e] || ((me[e] = true), l.classList.add(t));
        },
        ge = performance.now(),
        D = null,
        _e = Ut,
        O = false,
        k = 0,
        ve = -1,
        ye = true,
        A = 0,
        be = 0;
      ((O = !d && !p && ee), Qt.add(i));
      let xe = (e) => {
          if (p) return 38.495;
          if (!D) return O ? e + $t : e;
          let t = Wt((e - D.r) / _e);
          return t < 1
            ? D.t + (Ht - D.t) * (O ? Q(t) : $(t))
            : Ht + (e - D.r - _e);
        },
        Se = 0,
        j = 0,
        M = () => {
          !D &&
            Se < 8.194999999999999 &&
            ((D = {
              r: j,
              t: Se,
            }),
            (_e = Ut));
        };
      c.current = M;
      let N = (e) => {
          [`ArrowDown`, `PageDown`, ` `, `End`, `Escape`].includes(e.key) &&
            M();
        },
        P = () => M();
      (window.addEventListener(`wheel`, P, {
        passive: true,
      }),
        window.addEventListener(`touchmove`, P, {
          passive: true,
        }),
        window.addEventListener(`keydown`, N));
      let F = new IntersectionObserver(
        (e) => {
          ((ye = e[0].isIntersecting),
            ye && !k && (k = requestAnimationFrame(Ce)));
        },
        {
          threshold: 0,
        },
      );
      F.observe(e);
      let I = (e, t, n) => e && e.setAttribute(t, n);
      function Ce(e) {
        k = 0;
        let i = (e - ge) / 1e3,
          a = xe(i);
        ((Se = a), (j = i));
        let o = ve < 0 ? 1 / 60 : Math.max(1 / 240, (e - ve) / 1e3);
        ((ve = e),
          O &&
            (he(`label`, `ch-ph-label`),
            he(`nav`, `ch-ph-nav`),
            a >= 3.8 && he(`copy`, `ch-ph-copy`)),
          a >= zt && he(`label`, `ch-ph-label`),
          a >= Bt && he(`copy`, `ch-ph-copy`),
          a >= Vt && he(`nav`, `ch-ph-nav`),
          a >= Ht &&
            !me.ready &&
            ((me.ready = true), f(true), setTimeout(() => u(false), 50)));
        let s = (e, t, n) => {
          let r = g[e].parts[t],
            i = r.el.getPointAtLength(r.len * n);
          return [i.x, i.y];
        };
        (yt.forEach((e, n) => {
          g[n].parts.forEach((e, t) => {
            let r = Gt(X(a, Y + jt[n][t][0], Y + jt[n][t][1]));
            ((e.el.style.strokeDashoffset = `${(e.len * (1 - r)).toFixed(2)}`),
              (e.el.style.visibility = r > 0.001 ? `visible` : `hidden`));
          });
          let r = v[n];
          if (a < Nt[n]) {
            r.style.opacity = `0`;
            return;
          }
          let i,
            o,
            c = 11,
            l = Mt[n];
          if (a < Pt[n])
            for (let e = 0; e < l.length; e++) {
              let [t, r] = jt[n][l[e]];
              if (a <= Y + r) {
                if (a >= Y + t) [i, o] = s(n, l[e], Gt(X(a, Y + t, Y + r)));
                else {
                  let r = Y + jt[n][l[e - 1]][1],
                    c = $(X(a, r, Y + t)),
                    u = s(n, l[e - 1], 1),
                    d = s(n, l[e], 0);
                  ((i = Z(u[0], d[0], c)), (o = Z(u[1], d[1], c)));
                }
                break;
              }
            }
          else {
            let e = $(X(a, Pt[n], Pt[n] + Lt)),
              t = s(n, l[l.length - 1], 1);
            ((i = Z(t[0], W[n][0], e)),
              (o = Z(t[1], W[n][1], e)),
              (c = Z(11, 15, e)));
          }
          ((r.style.opacity = O ? `${$(X(a, Nt[n], Nt[n] + 0.35))}` : `1`),
            I(
              r,
              `transform`,
              `translate(${i.toFixed(2)} ${o.toFixed(2)}) scale(${(c / 15).toFixed(3)})`,
            ));
          let u = Pt[n] + Lt;
          if (a > u + 0.05) {
            let e = Q(X(a, u + 0.05, u + 0.4));
            ((y[n].el.style.strokeDashoffset = `${y[n].l * (1 - e)}`),
              (y[n].el.style.visibility = e > 0.001 ? `visible` : `hidden`));
          }
          a > u + 0.2 &&
            !re[n].dataset.in &&
            ((re[n].dataset.in = `1`),
            t.querySelector(`[data-hot="${n}"]`).setAttribute(`data-in`, `1`));
        }),
          (ne.style.opacity = `${Q(X(a, It[0], It[1]))}`),
          (te.style.opacity = `${Q(X(a, 4.3, 5.1))}`));
        let c = -1;
        if (a >= Rt[0] && a < Rt[1] + 0.2) c = (a - Rt[0]) / (Rt[1] - Rt[0]);
        else if (!p && a > 9) {
          let e = (a - 9) % 6.5;
          e < 1.1 && (c = e / 0.9);
        }
        if (
          (b.forEach((e, t) => {
            let n = c - t * 0.03;
            if (c < 0 || n < 0 || n > 1) {
              e.style.opacity = `0`;
              return;
            }
            let [r, i] = qt(wt, n);
            (I(e, `cx`, r.toFixed(1)),
              I(e, `cy`, i.toFixed(1)),
              (e.style.opacity = `${(1 - t / b.length) * (1 - X(c, 1, 1.25))}`));
          }),
          x.forEach((e, t) => {
            let n = Jt[Yt[t]],
              r = c < 0 ? 0 : X(c, n, n + 0.4);
            r <= 0 || r >= 1
              ? (e.style.opacity = `0`)
              : (I(e, `r`, (16 + 44 * Q(r)).toFixed(1)),
                (e.style.opacity = `${(1 - r) * 0.8}`));
          }),
          r && ie && a < 8.594999999999999)
        ) {
          (A !== innerWidth || be !== innerHeight) &&
            ((A = innerWidth),
            (be = innerHeight),
            ie.setAttribute(`viewBox`, `0 0 ${A} ${be}`));
          let e = A < 700,
            s = l.getBoundingClientRect(),
            c = Math.max(0, s.top),
            u = Math.min(be, s.bottom),
            d = Math.max(240, u - c);
          r.style.clipPath = `inset(${c.toFixed(0)}px 0 ${Math.max(0, be - u).toFixed(0)}px 0)`;
          let f = e
            ? Math.max(0.7, Math.min(1, A / 430))
            : Math.max(0.6, Math.min(1.25, Math.min(A / 1440, d / 800)));
          pe && (pe.style.top = `${(u - (e ? 64 : 72)).toFixed(0)}px`);
          let p = t.getScreenCTM(),
            m = p ? p.a : 1,
            h = (e, t) =>
              p ? [p.a * e + p.c * t + p.e, p.b * e + p.d * t + p.f] : [e, t],
            _ = [A / 2, c + d * 0.5],
            v = [A / 2, c + d * 0.5 - (e ? 92 : 118) * f],
            y = $(X(a, Dt[0], Dt[1])),
            ee = Z((e ? 0.58 : 0.66) * f, (e ? 0.4 : 0.44) * f, y),
            b = 1 + 0.035 * Math.sin(Math.PI * X(a, 0.95, Et)),
            x = [
              Z(_[0], v[0], y),
              Z(_[1], v[1], y) +
                (a > Dt[1] ? Math.sin((a - Dt[1]) * 2.6) * 2.5 * f : 0),
            ],
            te = (e) => [
              x[0] + (H[e].x - 100) * ee * b,
              x[1] + (H[e].y - 95) * ee * b,
            ];
          if (a < 3.5500000000000003 && !O) {
            ((ae.style.opacity = `1`),
              H.forEach((e, t) => {
                let n = Kt(a - e.pop),
                  r =
                    t === 1 || t === 2
                      ? (1 - Q(X(a, e.pop, e.pop + 0.6))) * 26
                      : 0,
                  i = e.r * Wt(n) * (n > 1 ? n : 1);
                [oe[t], S[t]].forEach((t) => {
                  (I(t, `cx`, (e.x - 100 + r).toFixed(2)),
                    I(t, `cy`, (e.y - 95 - r * 0.4).toFixed(2)),
                    I(t, `r`, Math.max(0.01, i).toFixed(2)));
                });
              }));
            let e = Q(X(a, 0.72, 1.12));
            (I(se, `r`, (gt.r * e).toFixed(2)),
              I(
                ae,
                `transform`,
                `translate(${x[0].toFixed(1)} ${x[1].toFixed(1)}) scale(${(ee * b).toFixed(4)})`,
              ),
              (ce.style.opacity = `${0.55 * X(a, 0.2, 0.9)}`));
            let t = Q(X(a, 0.95, 1.3)),
              n = 1 - Q(X(a, kt, 3.5500000000000003));
            ((le.style.opacity = `${t * n}`),
              (ae.style.opacity = `${n}`),
              (ue.style.opacity = `${1 - t}`));
          } else ae.style.opacity = `0`;
          for (let e = 0; e < 4; e++) {
            let t = de[e];
            if (a < kt || (e < 3 && a >= Nt[e]) || (e === 3 && a > 5.35)) {
              ((t.g.style.opacity = `0`), (t.prev = null));
              continue;
            }
            let n = te(e),
              r = H[e].r * ee,
              i,
              s,
              c,
              l,
              u = 1;
            if (e < 3) {
              let t = $(X(a, Ft[e], Nt[e])),
                o = g[e].parts[Mt[e][0]].el.getPointAtLength(0),
                [u, d] = h(o.x, o.y),
                p = u - n[0],
                _ = d - n[1],
                v = Math.hypot(p, _) || 1,
                y = Math.sin(Math.PI * t) * (e - 1) * 120 * f;
              ((i = Z(n[0], u, t) - (_ / v) * y),
                (s = Z(n[1], d, t) + (p / v) * y),
                (c = Z(r, 11 * m, t)),
                (l = vt(H[e].c, V[e], $(X(a, Ft[e], Nt[e])))));
            } else {
              let e = $(X(a, 3.25, 4.7)),
                [t, o] = h(lt[0], lt[1]);
              ((i = Z(n[0], t, e)),
                (s = Z(n[1], o, e)),
                (c = Z(r, 120 * m, $(X(a, 3.5, 5.300000000000001)))),
                (l = vt(mt, `#6c63ff`, $(X(a, 3.4000000000000004, 4.7)))),
                (u = 1 - $(X(a, 4.1000000000000005, 5.300000000000001))));
            }
            if (
              (O && (u = 0),
              (t.g.style.opacity = `${u}`),
              I(t.c, `cx`, i.toFixed(1)),
              I(t.c, `cy`, s.toFixed(1)),
              I(t.c, `r`, Math.max(0.1, c).toFixed(2)),
              I(t.c, `fill`, l),
              I(t.hl, `cx`, i.toFixed(1)),
              I(t.hl, `cy`, s.toFixed(1)),
              I(t.hl, `r`, Math.max(0.1, c).toFixed(2)),
              I(t.glow, `cx`, i.toFixed(1)),
              I(t.glow, `cy`, s.toFixed(1)),
              I(t.glow, `r`, Math.max(0.1, c * 2.2).toFixed(2)),
              I(t.stop, `stop-color`, l),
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
                  I(t.tail, `x`, (-d).toFixed(1)),
                  I(t.tail, `y`, (-c).toFixed(1)),
                  I(t.tail, `width`, d.toFixed(1)),
                  I(t.tail, `height`, (2 * c).toFixed(1)),
                  I(t.tail, `rx`, c.toFixed(1)),
                  I(
                    t.tail,
                    `transform`,
                    `translate(${i.toFixed(1)} ${s.toFixed(1)}) rotate(${p.toFixed(1)})`,
                  ))
                : (t.tail.style.opacity = `0`));
          }
          let [ne, re] = h(lt[0], lt[1]),
            me = [
              [1.1500000000000001, x[0], x[1], 130, `#f7f7f2`, 0.8],
              [kt, x[0], x[1], 80, `#f7f7f2`, 0.55],
              [4.5, ne, re, (240 * m) / f, `#6c63ff`, 1.6],
            ];
          if (
            (C.forEach((e, t) => {
              let [n, r, i, o, s, c] = me[t],
                l = X(a, n, n + c);
              O || l <= 0 || l >= 1
                ? (e.style.opacity = `0`)
                : (I(e, `cx`, r.toFixed(1)),
                  I(e, `cy`, i.toFixed(1)),
                  I(e, `r`, (10 + o * f * Q(l)).toFixed(1)),
                  I(e, `stroke`, s),
                  (e.style.opacity = `${(1 - l) * 0.5}`));
            }),
            fe)
          ) {
            let t = fe.offsetWidth,
              r = w.offsetHeight,
              i = A / 2 - t / 2,
              o = v[1] + (e ? 62 : 82) * f,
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
                t = T.offsetHeight || 1,
                n = Math.max(0.08, Math.min(1, (e.height * 1.35) / t));
              ((c = Z(i, e.left, s)),
                (u = Z(o, e.top - r * n, s)),
                (d = Z(1, n, s)));
            }
            fe.style.transform = `translate(${c.toFixed(1)}px, ${u.toFixed(1)}px) scale(${d.toFixed(4)})`;
            let m = Q(X(a, 1.8199999999999998, 2.55));
            ((T.style.transform = `translateY(${((1 - m) * 105).toFixed(1)}%)`),
              (w.style.transform = `translateY(${((1 - Q(X(a, Ot, 2.3))) * 12).toFixed(1)}px)`),
              (w.style.opacity = `${X(a, Ot, 2.15) * (1 - X(a, kt, 3.4000000000000004))}`),
              (fe.style.opacity = O
                ? `0`
                : `${a >= Ot ? 1 - X(a, 3.6999999999999997, 4) : 0}`));
          }
          if (pe) {
            let e =
              Math.min(X(a, 0.3, 0.6), 1 - X(a, 6.795, 7.194999999999999)) *
              (D ? 1 - X(i, D.r, D.r + 0.2) : 1);
            ((pe.style.opacity = `${O ? 0 : e}`),
              (pe.style.pointerEvents = e > 0.5 && !O ? `auto` : `none`),
              E &&
                (E.style.strokeDashoffset = `${(69.1 * (1 - Wt(a / 7.194999999999999))).toFixed(1)}`));
          }
        }
        !p && ye && (k = requestAnimationFrame(Ce));
      }
      return (
        p ? Ce(performance.now()) : (k = requestAnimationFrame(Ce)),
        () => {
          (cancelAnimationFrame(k),
            F.disconnect(),
            window.removeEventListener(`wheel`, P),
            window.removeEventListener(`touchmove`, P),
            window.removeEventListener(`keydown`, N),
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
  let b = p.useRef(0),
    x = (e) => {
      (clearTimeout(b.current), g(e));
    },
    te = () => {
      (clearTimeout(b.current), (b.current = setTimeout(() => g(-1), 160)));
    };
  p.useEffect(() => () => clearTimeout(b.current), []);
  let ne = (e) => {
      ((y.current = Date.now()), clearTimeout(b.current), g(e));
    },
    re = (e) => ({
      onPointerEnter: (t) => {
        t.pointerType === `mouse` && x(e);
      },
      onPointerLeave: (e) => {
        e.pointerType === `mouse` && te();
      },
      onClick: () => ne(e),
    }),
    ie = (e) => ({
      tabIndex: d ? 0 : -1,
      role: `button`,
      "aria-label": `${J[e].title}: ${J[e].body}`,
      "aria-pressed": h === e,
      ...re(e),
      onFocus: (t) => {
        t.target.matches && t.target.matches(`:focus-visible`) && x(e);
      },
      onBlur: () => te(),
      onKeyDown: (t) => {
        ((t.key === `Enter` || t.key === ` `) && (t.preventDefault(), ne(e)),
          t.key === `Escape` && g(-1));
      },
    }),
    ae = (e) => {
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
    oe = () => {
      let e = a.current;
      e && (e.style.setProperty(`--mx`, `0`), e.style.setProperty(`--my`, `0`));
    },
    S = h >= 0 ? J[h] : null;
  return (
    <>
      <div
        ref={a}
        className={`ch-stage fh-stage${d ? ` is-ready` : ``}`}
        data-active={h}
        onPointerMove={ae}
        onPointerLeave={oe}
      >
        <div className="ch-aura" />
        <div className="ch-tilt">
          <svg
            ref={o}
            className="ch-svg"
            viewBox={`${U.x} ${U.y} ${U.w} ${U.h}`}
            role="img"
            aria-label="A factory in rounded isometric line art on a glass base: an arched entry gate, a factory with a shift board, a conveyor and a salary desk. Three Bubbl hotspots: entry at the gate, attendance at the shift board, salary details at the desk."
          >
            <defs>
              {V.map((e, t) => (
                <>
                  <radialGradient id={`chab${t}`} cx="34%" cy="30%" r="78%">
                    <stop offset="0%" stopColor={pt[t]} />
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
              <path d={Se} fill="url(#fhPlinth)" />
              <path d={be} fill="#2a2468" />
              <ellipse
                cx={lt[0]}
                cy={lt[1] + 90}
                rx="360"
                ry="150"
                fill="url(#fhFloor)"
              />
              <path d={Me} fill="url(#fhWall)" />
              <path d={Ne} fill="url(#fhWall2)" />
              <path d={Te} fill="#1d1d46" />
              {Oe.map((e, t) => (
                <g key={`r${t}`}>
                  <path d={e} fill="#1c1a3f" />
                  <path d={e} fill="url(#fhRoof)" />
                  <path d={ke[t]} fill="#1c1a3f" />
                  <path d={ke[t]} fill="url(#fhWall2)" />
                </g>
              ))}
              {De.map((e, t) => (
                <path key={`rl${t}`} d={e} className="ch-glowline" />
              ))}
              {je.map((e, t) => (
                <path key={`w${t}`} d={e} fill="rgba(143,136,255,.22)" />
              ))}
              <path d={`${Re}Z`} fill="url(#fhWall2)" />
              <path d={ze} fill="#3a3482" />
              <path d={Pe} className="ch-attfill" />
              <path d={Ke} fill="url(#fhWall)" />
              <path d={qe} fill="url(#fhWall2)" />
              <path d={We} fill="#1d1d46" />
              <path d={Ge} className="ch-salfill" />
              <path d={Qe} fill="#1a1a3c" />
              <path d={Xe} fill="#2c2b62" />
              <path d={`${at}Z`} fill="#20234a" />
              <path d={st} fill="#6c63ff" />
              <path d={rt} className="ch-gateglow" />
            </g>
            {yt.map((e, t) =>
              e.map((e, n) => (
                <path
                  key={`${t}-${n}`}
                  data-pen={t}
                  className={`ch-line ch-p${t} ${bt[t][n] || ``}`}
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
                cx={W[e][0]}
                cy={W[e][1]}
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
                {...ie(e)}
              >
                <circle
                  className="ch-halo"
                  cx={W[e][0]}
                  cy={W[e][1]}
                  r={30}
                  fill={V[e]}
                  stroke={V[e]}
                />
                <circle
                  className="ch-halo2"
                  cx={W[e][0]}
                  cy={W[e][1]}
                  r={30}
                  stroke={V[e]}
                />
                <circle
                  className="ch-hitarea"
                  cx={W[e][0]}
                  cy={W[e][1]}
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
              className={`ch-label ${e.cls}${h === t ? ` is-on` : ``}`}
              style={{
                ...Xt(e.x, e.y),
                "--c": V[t],
              }}
              tabIndex={-1}
              aria-hidden="true"
              {...re(t)}
            >
              <span className="ch-ldot" />
              {J[t].name}
            </button>
          ))}
          {[0, 1, 2].map((e) => (
            <div
              key={e}
              className={`ch-card ${Tt[e].cls}${h === e ? ` is-on` : ``}`}
              style={{
                ...Xt(Tt[e].x, Tt[e].y),
                "--c": V[e],
              }}
              aria-hidden={h !== e}
            >
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {J[e].title}
              </div>
              <p>{J[e].body}</p>
              <Zt kind={J[e].kind} color={V[e]} />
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
                "--c": V[e],
              }}
              onClick={() => {
                ((y.current = Date.now()), g((t) => (t === e ? -1 : e)));
              }}
            >
              <span className="ch-ldot" />
              {J[e].name}
            </button>
          ))}
        </div>
        <div
          className={`ch-mcard${S ? ` is-on` : ``}`}
          style={{
            "--c": S ? V[h] : V[0],
          }}
          aria-live="polite"
        >
          {S && (
            <div key={h} className="ch-mcard-in">
              <div className="ch-card-h">
                <span className="ch-ldot" />
                {S.title}
              </div>
              <p>{S.body}</p>
              <Zt kind={S.kind} color={V[h]} />
            </div>
          )}
        </div>
      </div>
      {_ &&
        l &&
        se.createPortal(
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
                    cx={gt.x - 100}
                    cy={gt.y - 95}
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
var Cmp_tn = class extends p.Component {
  constructor(e) {
    (super(e),
      (this.state = {
        menuOpen: false,
        shift: -1,
      }));
  }
  componentDidMount() {
    try {
      document.title = `Factory Attendance & Entry Management — Bubbl`;
      let e = document.querySelector(`meta[name="description"]`);
      e &&
        e.setAttribute(
          `content`,
          `Track attendance and overtime across factories and shifts. Check staff records before preparing salaries. Explore a Bubbl trial.`,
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
  }
  componentWillUnmount() {
    (clearTimeout(this._mt), clearTimeout(this._pbt));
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
          from: `manufacturing`,
        },
      }));
  }
  renderVals() {
    let e = this.state.shift;
    return (
      !this._pb &&
        typeof window < `u` &&
        ((this._pb = true),
        (this._pbt = setTimeout(() => {
          try {
            if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
              let e = document.querySelector(`svg.mf-plant-svg`);
              e && (e.pauseAnimations(), e.setCurrentTime(6.5));
            }
          } catch {}
        }, 400))),
      {
        plantCls: e < 0 ? `p-auto` : `p-s` + e,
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
      }
    );
  }
  render() {
    let e = this.renderVals();
    return (
      <>
        <div
          className="mf-site"
          id="top"
          style={{
            fontFamily: `'Manrope',sans-serif`,
            background: `#10131c`,
          }}
        >
          <section className="mf-scene mf-scene-dark mf-scene-shift mf-dhero ch-host ch-on">
            <Cmp_u selector=".mf-nav" />
            <nav
              className="mf-nav mf-container"
              aria-label="Main"
              onKeyDown={e.navKey}
            >
              <a
                className="mf-nav-logo"
                href="/"
                aria-label="Bubbl home"
                onClick={(e) => this.go(e, `/`)}
              >
                <img src={s} alt="Bubbl" />
              </a>
              <div
                className="mf-nav-links"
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
                    className="mf-chev"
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
                <a href="/resources" onClick={(e) => this.go(e, `/resources`)}>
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
                    <div className="mf-mega">
                      <div>
                        <p className="mf-mega-label">BY INDUSTRY</p>
                        <a
                          className="mf-mega-link"
                          href="/industries/manufacturing"
                          onClick={(e) =>
                            this.go(e, `/industries/manufacturing`)
                          }
                        >
                          <strong>Manufacturing</strong>
                          <span>For factories and shift workers</span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/industries/logistics"
                          onClick={(e) => this.go(e, `/industries/logistics`)}
                        >
                          <strong>Logistics</strong>
                          <span>
                            For warehouses, delivery centres and field staff
                          </span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/industries/healthcare"
                          onClick={(e) => this.go(e, `/industries/healthcare`)}
                        >
                          <strong>Healthcare</strong>
                          <span>For hospitals, clinics and support teams</span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/industries/staffing-facilities"
                          onClick={(e) =>
                            this.go(e, `/industries/staffing-facilities`)
                          }
                        >
                          <strong>{"Staffing & Facilities"}</strong>
                          <span>For staff working at customer locations</span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/industries/education"
                          onClick={(e) => this.go(e, `/industries/education`)}
                        >
                          <strong>Educational Institutions</strong>
                          <span>For schools, teachers and support staff</span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/industries/it-saas"
                          onClick={(e) => this.go(e, `/industries/it-saas`)}
                        >
                          <strong>IT / SaaS</strong>
                          <span>For IT and software companies</span>
                        </a>
                      </div>
                      <div>
                        <p className="mf-mega-label">BY PROFESSION</p>
                        <a
                          className="mf-mega-link"
                          href="/solutions/hr"
                          onClick={(e) => this.go(e, `/solutions/hr`)}
                        >
                          <strong>HR</strong>
                          <span>
                            Check attendance and resolve salary questions.
                          </span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/solutions/admin"
                          onClick={(e) => this.go(e, `/solutions/admin`)}
                        >
                          <strong>Admin</strong>
                          <span>Manage staff IDs and building entry.</span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/solutions/it"
                          onClick={(e) => this.go(e, `/solutions/it`)}
                        >
                          <strong>IT</strong>
                          <span>
                            Connect your systems and manage permissions.
                          </span>
                        </a>
                        <a
                          className="mf-mega-link"
                          href="/solutions/finance"
                          onClick={(e) => this.go(e, `/solutions/finance`)}
                        >
                          <strong>Finance</strong>
                          <span>
                            Check the attendance used to calculate salaries.
                          </span>
                        </a>
                        <a
                          className="mf-mega-link mf-mega-all"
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
                      <div className="mf-mega-feature">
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
                          className="mf-button mf-button-split-hover"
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
                className="mf-button mf-button-split-hover"
                href="/contact"
                onClick={(e) => this.go(e, `/contact`)}
              >
                <span>Book a trial</span>
                <span aria-hidden="true">↗</span>
              </a>
              <Cmp_a />
            </nav>
            <div className="mf-container mf-dhero-grid">
              <div className="mf-dhero-copy">
                <ol className="mf-crumbs" aria-label="Breadcrumb">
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
                  <li aria-current="page">Manufacturing</li>
                </ol>
                <h1>
                  {"Track attendance across "}
                  <span className="mf-lime">every factory and shift.</span>
                </h1>
                <p className="mf-body mf-muted">
                  Bubbl helps your teams track attendance, manage factory entry
                  and check attendance before preparing salaries. HR and factory
                  managers can see the records for each shift.
                </p>
                <div className="mf-actions">
                  <a
                    className="mf-button mf-button-split-hover"
                    href="/contact"
                    onClick={(e) => this.go(e, `/contact`)}
                  >
                    <span>Book a trial</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="mf-button mf-button-secondary mf-button-split-hover"
                    href="#workflow"
                  >
                    <span>See how attendance is used for salaries</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <Cmp_en
                category="By industry"
                title="Manufacturing"
                labelTarget=".mf-crumbs [aria-current]"
                storageKey="bubbl-intro-manufacturing"
              />
            </div>
            <p className="mf-scroll-cue">
              {"Scroll to follow the shift "}
              <span>↓</span>
            </p>
          </section>
          <section
            className="mf-scene mf-scene-light mf-scene-shift mf-who"
            id="who"
          >
            <div className="mf-container">
              <Cmp_y />
            </div>
          </section>
          <section
            className="mf-scene mf-scene-dark mf-scene-shift mf-work"
            id="how-they-work"
          >
            <div className="mf-container">
              <Cmp_x />
            </div>
          </section>
          <section
            className="mf-scene mf-scene-light mf-scene-shift mf-fit"
            id="workflow"
          >
            <div className="mf-container">
              <Cmp_ne />
            </div>
          </section>
          <section
            className="mf-scene mf-scene-dark mf-scene-shift mf-value"
            id="value"
          >
            <div className="mf-container">
              <S go={(e, t) => this.go(e, t)} />
            </div>
          </section>
          <section
            className="mf-scene mf-scene-light mf-scene-shift mf-faqs"
            id="faqs"
          >
            <div className="mf-container mf-faq-grid">
              <div>
                <h2>Before you start.</h2>
              </div>
              <div>
                <details className="mf-faq">
                  <summary>
                    Can we start with one factory?
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    Yes. We can plan a trial for one factory, selected workers
                    and shifts, and the attendance details needed for salaries.
                  </p>
                </details>
                <details className="mf-faq">
                  <summary>
                    Can Bubbl work with our current readers and HR software?
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    It depends on the systems you use. We check whether they can
                    connect to Bubbl and what setup is needed before planning
                    the trial.
                  </p>
                </details>
                <details className="mf-faq">
                  <summary>
                    How does Bubbl handle overtime?
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    Bubbl includes overtime calculations, requests and records.
                    We set up and test your overtime rules and approval steps
                    before you start using them.
                  </p>
                </details>
              </div>
            </div>
          </section>
          <section className="mf-scene mf-scene-dark cta-band-sec" id="closing">
            <div className="mf-container">
              <Cmp_f
                title="Try Bubbl"
                accent="at one factory."
                body="Choose one factory, its shifts and one salary period. Agree on what you want to improve and check the results."
                support="Include your *HR*, *Admin* and *Finance* teams in the trial."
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
function nn() {
  let t = e(),
    n = i();
  return <Cmp_tn navigate={t} navType={n} />;
}
export { nn as ManufacturingPage };
