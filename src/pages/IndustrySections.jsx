import { getReact as e, toESM as t, jsxRuntime as n } from "../legacy/shim.jsx";
import { t as Cmp_r } from "./EduIcon.jsx";
import { a as i, l as a, u as o } from "./solutionsData.jsx";
import "./IndustrySections.css";
var s = t(e(), 1),
  c = n(),
  l = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function u(e, t = 0.25) {
  s.useEffect(() => {
    let n = e.current;
    if (!n) return;
    let r = Array.from(n.querySelectorAll(`[data-io]`));
    if (l() || !(`IntersectionObserver` in window)) {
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
var d = (e, t) =>
    t && e.endsWith(t) ? [e.slice(0, e.length - t.length).trim(), t] : [e, ``],
  Cmp_f = ({ text: e, accent: t, dark: n }) => {
    let [r, i] = d(e, t);
    return (
      <h2 data-io className="in-rise">
        {r} {i && <span className={n ? `in-purple` : `in-purple-d`}>{i}</span>}
      </h2>
    );
  },
  p = (e) => {
    let t = e.toLowerCase();
    return t.includes(`field`)
      ? `pin`
      : t.includes(`location`) || t.includes(`site`)
        ? `building`
        : t.includes(`shift`) || t.includes(`schedule`)
          ? `grid`
          : t.includes(`leave`)
            ? `check`
            : t.includes(`entry`) || t.includes(`permission`)
              ? `door`
              : t.includes(`salary`)
                ? `payroll`
                : t.includes(`correction`)
                  ? `swap`
                  : t.includes(`report`)
                    ? `bars`
                    : t.includes(`id card`)
                      ? `idcard`
                      : t.includes(`employee`)
                        ? `user`
                        : t.includes(`connection`)
                          ? `laptop`
                          : `check`;
  },
  m = {
    logistics: [`pin`, `grid`, `clock`],
    healthcare: [`grid`, `check`, `door`],
    staffing: [`records`, `swap`, `clock`],
    itsaas: [`user`, `door`, `idcard`],
  },
  h = {
    logistics: {
      key: `logistics`,
      card: `label`,
      track: `route`,
      whoA: `across several locations.`,
      howA: `delay salary preparation.`,
      valA: `across your locations.`,
      fitsH: `From every location to one review.`,
      fitsA: `to one review.`,
      fitsSub: `Follow one shift record across your locations.`,
      strip: {
        kind: `route`,
        nodes: [
          [`box`, `Warehouse`, `Shift check-in`],
          [`building`, `Delivery centre`, `On-site check-in`],
          [`pin`, `Field staff`, `Check-in with location`],
        ],
      },
      teams: [
        [`box`, `Check in at the warehouse.`],
        [`building`, `Run shifts at each centre.`],
        [`pin`, `Check in from where they work.`],
        [`payroll`, `Check records before salaries.`],
      ],
      note: `Every location adds to the same attendance record.`,
      viz: [
        {
          kind: `stack`,
          items: [`Card tap · Warehouse`, `Mobile · Field`, `Sheet · Centre 2`],
          a: `Three ways to check in`,
          b: `One record for every method`,
        },
        {
          kind: `rows`,
          rows: [[`Planned`, `Shift B · 14:00`]],
          gap: [`Actual`, `Shift A · 06:00`, `Shift B · 14:02`],
          a: `Doesn’t match the schedule`,
          b: `Matched to the schedule`,
        },
        {
          kind: `pending`,
          chip: `Missing check-out · Centre 2`,
          s: [`Waiting 3 days`, `Answered today`],
          a: `Salary check is on hold`,
          b: `Ready for the salary check`,
        },
      ],
      record: {
        id: `Staff ID 2207`,
        sub: `Warehouse · Field`,
        s: [
          [`In 06:01 · Warehouse`, `Recorded`],
          [`Correction`, `Approved`],
          [`5 days · 2 locations`, `Ready`],
        ],
      },
      stations: [`box`, `check`, `payroll`],
      prev: [
        {
          kind: `bars`,
          items: [
            [`Warehouse`, 96],
            [`Centre 2`, 91],
            [`Field staff`, 88],
          ],
          unit: `%`,
        },
        {
          kind: `list`,
          items: [
            [`Missing check-out · Centre 2`, true],
            [`Field check-in · Tue`, true],
            [`Shift swap · Thu`, false],
          ],
        },
        {
          kind: `kv`,
          items: [
            [`Working days`, `22`],
            [`Locations`, `3`],
            [`Approved changes`, `4`],
          ],
        },
      ],
    },
    healthcare: {
      key: `healthcare`,
      card: `chart`,
      track: `pulse`,
      whoA: `staff teams.`,
      howA: `before preparing salaries.`,
      valA: `the records it needs.`,
      fitsH: `Roster, access and payroll in one line.`,
      fitsA: `in one line.`,
      fitsSub: `Follow one staff record through a shift.`,
      strip: {
        kind: `roster`,
      },
      teams: [
        [`pulse`, `Work changing shifts.`],
        [`admin`, `Run desks and staff records.`],
        [`user`, `Cover wards and services.`],
        [`payroll`, `Checks attendance before salaries.`],
      ],
      note: `Staff records only. No patient information.`,
      viz: [
        {
          kind: `rows`,
          rows: [[`Planned`, `Day · 08:00`]],
          gap: [`Actual`, `Night · 20:00`, `Night · matched`],
          a: `Different from the roster`,
          b: `Roster updated`,
        },
        {
          kind: `pending`,
          chip: `Leave request · Ward B`,
          s: [`Waiting for manager`, `Approved by manager`],
          a: `Request with the wrong person`,
          b: `Sent to the right manager`,
        },
        {
          kind: `stack`,
          items: [`Ward A`, `Pharmacy`, `Store room`],
          a: `Old door permissions`,
          b: `Updated for new duties`,
        },
      ],
      record: {
        id: `Staff ID 3318`,
        sub: `Ward B · Night shift`,
        s: [
          [`Night 20:00 – 08:00`, `On roster`],
          [`Ward B · Store room`, `Doors set`],
          [`Shifts and leave`, `Ready`],
        ],
      },
      stations: [`grid`, `door`, `payroll`],
      prev: [
        {
          kind: `list`,
          items: [
            [`Shift change · Ward B`, true],
            [`Leave · 2 days`, true],
            [`Missing check-in · Fri`, false],
          ],
        },
        {
          kind: `kv`,
          items: [
            [`Staff IDs active`, `412`],
            [`Entry changes this week`, `9`],
            [`Locations`, `3`],
          ],
        },
        {
          kind: `kv`,
          items: [
            [`Shifts worked`, `18`],
            [`Leave`, `2 days`],
            [`Corrections`, `1`],
          ],
        },
      ],
    },
    staffing: {
      key: `staffing`,
      card: `form`,
      track: `sites`,
      whoA: `working at customer locations.`,
      howA: `arrive from different places.`,
      valA: `and salary preparation easier.`,
      fitsH: `From the client site to the payroll handover.`,
      fitsA: `to the payroll handover.`,
      fitsSub: `Follow one record from a customer site.`,
      strip: {
        kind: `sites`,
        sites: [
          [`building`, `Office tower`, `32 staff`],
          [`box`, `Shopping mall`, `18 staff`],
          [`pulse`, `Hospital`, `24 staff`],
          [`box`, `Warehouse`, `40 staff`],
        ],
      },
      teams: [
        [`user`, `Check in at customer sites.`],
        [`check`, `Confirm changes on site.`],
        [`admin`, `Check records and prepare salaries.`],
      ],
      note: `Every customer site sends records to one place.`,
      viz: [
        {
          kind: `stack`,
          items: [`Site A · Spreadsheet`, `Site B · Paper`, `Site C · App`],
          a: `A different format per site`,
          b: `One format for every site`,
        },
        {
          kind: `rows`,
          rows: [[`Week 1`, `Site A`]],
          gap: [`Week 2`, `Still Site A`, `Moved to Site C`],
          a: `Old location on the record`,
          b: `Record updated`,
        },
        {
          kind: `pending`,
          chip: `Missing check-in · Site B`,
          s: [`Waiting for approval`, `Approved`],
          a: `Salary team is waiting`,
          b: `Ready to calculate pay`,
        },
      ],
      record: {
        id: `Staff ID 5120`,
        sub: `Site C · Day shift`,
        s: [
          [`Site C · In 07:58`, `Recorded`],
          [`Correction`, `Approved`],
          [`6 days · 1 site`, `Ready`],
        ],
      },
      stations: [`building`, `check`, `payroll`],
      prev: [
        {
          kind: `list`,
          items: [
            [`Missing check-in · Site B`, true],
            [`Transfer · Site C`, true],
            [`Late check-out · Wed`, false],
          ],
        },
        {
          kind: `bars`,
          items: [
            [`Office tower`, 97],
            [`Shopping mall`, 90],
            [`Warehouse`, 93],
          ],
          unit: `%`,
        },
        {
          kind: `kv`,
          items: [
            [`Working days`, `24`],
            [`Customer sites`, `4`],
            [`Missing details`, `0`],
          ],
        },
      ],
    },
    itsaas: {
      key: `itsaas`,
      card: `window`,
      track: `pipeline`,
      whoA: `with office teams.`,
      howA: `the same employee details.`,
      valA: `easier to manage.`,
      fitsH: `One employee record, from joining to exit.`,
      fitsA: `from joining to exit.`,
      fitsSub: `Follow one employee from their first day to their last.`,
      strip: {
        kind: `lifecycle`,
        segs: [
          [`Joining`, `ID and entry set up`],
          [`Active`, `Attendance and entry records`],
          [`Leaving`, `Access removed`],
        ],
      },
      teams: [
        [`user`, `Adds and updates employee details.`],
        [`idcard`, `Manage staff IDs and office entry.`],
        [`laptop`, `Set user permissions.`],
      ],
      note: `One employee record. Every team sees what it needs.`,
      viz: [
        {
          kind: `stack`,
          items: [`HR · Details`, `Admin · ID card`, `IT · Login`],
          a: `Each team asks again`,
          b: `Same details for every team`,
        },
        {
          kind: `rows`,
          rows: [[`Role`, `Engineer → Team lead`]],
          gap: [`Floor 3`, `No access`, `Access added`],
          a: `Entry not updated`,
          b: `Entry matches the new role`,
        },
        {
          kind: `pending`,
          chip: `Last day · Friday`,
          s: [`Access still on`, `Access removed`],
          a: `Records not updated`,
          b: `Records updated`,
        },
      ],
      record: {
        id: `Employee E-1043`,
        sub: `Office 1 · Product team`,
        s: [
          [`ID card linked`, `Joined`],
          [`Entry and attendance`, `Active`],
          [`Access removed`, `Left`],
        ],
      },
      stations: [`idcard`, `door`, `laptop`],
      prev: [
        {
          kind: `list`,
          items: [
            [`New joiner · Monday`, true],
            [`Role change · Floor 3`, true],
            [`Leaver · Friday`, false],
          ],
        },
        {
          kind: `kv`,
          items: [
            [`Staff IDs active`, `268`],
            [`Entry changes this week`, `7`],
            [`Offices`, `2`],
          ],
        },
        {
          kind: `list`,
          items: [
            [`Admin role · HR team`, true],
            [`Manager role · 12 users`, true],
            [`Connection owner set`, true],
          ],
        },
      ],
    },
  };
function Cmp_g({ s: e }) {
  if (e.kind === `route`)
    return (
      <div className="in-route">
        <svg
          className="in-route-line"
          viewBox="0 0 1000 20"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M20 10H980" />
        </svg>
        <i className="in-route-dot" aria-hidden="true" />
        {e.nodes.map((e, t) => (
          <div
            key={e[1]}
            className={`in-route-node n${t}`}
            style={{
              "--i": t,
            }}
          >
            <span className="in-route-ic">
              <Cmp_r name={e[0]} accent="purple" size={72} />
            </span>
            <b>{e[1]}</b>
            <em>{e[2]}</em>
          </div>
        ))}
      </div>
    );
  if (e.kind === `roster`) {
    let e = [`Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun`],
      t = [`Day`, `Evening`, `Night`],
      n = {
        "0-2": `chg`,
        "2-4": `chg`,
        "1-5": `leave`,
      };
    return (
      <div
        className="in-roster"
        role="img"
        aria-label="A weekly staff roster with day, evening and night shifts. Two shifts changed and one leave day."
      >
        <span />
        {e.map((e) => (
          <span key={e} className="in-roster-d">
            {e}
          </span>
        ))}
        {t.map((t, r) => (
          <>
            <span className="in-roster-s">{t}</span>
            {e.map((e, t) => (
              <i
                key={e}
                className={`in-cell r${r} ${n[`${r}-${t}`] || ``}`}
                style={{
                  "--d": `${(r * 7 + t) * 30}ms`,
                }}
              />
            ))}
          </>
        ))}
        <div className="in-roster-key">
          <span>
            <i className="chg" />
            Shift changed
          </span>
          <span>
            <i className="leave" />
            Leave
          </span>
        </div>
      </div>
    );
  }
  return e.kind === `sites` ? (
    <div className="in-sites">
      {e.sites.map((e, t) => (
        <div
          key={e[1]}
          className="in-site"
          style={{
            "--i": t,
          }}
        >
          <Cmp_r name={e[0]} accent="purple" size={36} />
          <b>{e[1]}</b>
          <em>{e[2]}</em>
        </div>
      ))}
      <svg
        className="in-sites-lines"
        viewBox="0 0 400 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M50 0V30H350V0M150 0V30M250 0V30M200 30V60" />
      </svg>
      <div className="in-sites-hub">
        <Cmp_r name="admin" accent="lime" size={30} />
        <b>Your office team</b>
        <em>One place for every site</em>
      </div>
    </div>
  ) : (
    <div className="in-life">
      {e.segs.map((e, t) => (
        <div
          key={e[0]}
          className={`in-life-seg s${t}`}
          style={{
            "--i": t,
          }}
        >
          <b>{e[0]}</b>
          <em>{e[1]}</em>
        </div>
      ))}
      <i className="in-life-now" aria-hidden="true" />
    </div>
  );
}
function _({ k: e }) {
  let t = h[e],
    n = a[e],
    i = s.useRef(null);
  return (
    u(i),
    (
      <div className={`ind ind-${e} in-who`} ref={i}>
        <div className="in-head">
          <Cmp_f text={n.whoH} accent={t.whoA} />
          <p data-io className="in-rise in-sub">
            {n.whoB}
          </p>
        </div>
        <div data-io className="in-strip in-rise">
          <Cmp_g s={t.strip} />
        </div>
        <div className={`in-teams n${n.aud.length}`}>
          {n.aud.map((e, i) => (
            <div
              key={e}
              data-io
              className="in-team in-rise"
              style={{
                "--i": i,
              }}
              tabIndex={0}
            >
              <Cmp_r
                name={t.teams[i][0]}
                accent={i === n.aud.length - 1 ? `lime` : `purple`}
                size={42}
              />
              <div>
                <b>{e}</b>
                <span>{t.teams[i][1]}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="in-note">{t.note}</p>
      </div>
    )
  );
}
function Cmp_v({ v: e }) {
  let t = (
    <div className="in-foot">
      <span className="a">{e.a}</span>
      <span className="b">{e.b}</span>
    </div>
  );
  return e.kind === `rows` ? (
    <div className="in-viz in-rows">
      {e.rows.map((e) => (
        <div key={e[0]} className="in-row">
          <span>{e[0]}</span>
          <span>{e[1]}</span>
          <em className="ok">✓</em>
        </div>
      ))}
      <div className="in-row in-gap">
        <span>{e.gap[0]}</span>
        <span className="in-swap">
          <span className="a">{e.gap[1]}</span>
          <span className="b">{e.gap[2]}</span>
        </span>
        <em className="in-flag">
          <span className="a">!</span>
          <span className="b">✓</span>
        </em>
      </div>
      {t}
    </div>
  ) : e.kind === `pending` ? (
    <div className="in-viz in-pending">
      <div className="in-req">
        <Cmp_r name="clock" accent="purple" size={28} />
        <b>{e.chip}</b>
      </div>
      <div className="in-state">
        <span className="in-swap">
          <span className="a">{e.s[0]}</span>
          <span className="b">{e.s[1]}</span>
        </span>
        <i className="in-prog">
          <i />
        </i>
      </div>
      {t}
    </div>
  ) : (
    <div className="in-viz in-stack">
      {e.items.map((e, t) => (
        <span key={e} className={`in-chip c${t}`}>
          <i />
          {e}
        </span>
      ))}
      {t}
    </div>
  );
}
function y({ k: e }) {
  let t = h[e],
    n = a[e],
    i = s.useRef(null),
    [o, l] = s.useState(-1);
  return (
    u(i),
    (
      <div className={`ind ind-${e} in-work`} ref={i}>
        <div className="in-head">
          <Cmp_f text={n.howH} accent={t.howA} dark />
          <p data-io className="in-rise in-sub">
            {n.howB}
          </p>
        </div>
        <div className="in-cards">
          {n.pains.map((n, i) => (
            <div
              key={n[0]}
              data-io
              className="in-rise in-card-wrap"
              style={{
                "--i": i,
              }}
            >
              <article
                className={`in-card in-card-${t.card}${o === i ? ` is-on` : ``}`}
                tabIndex={0}
                onMouseEnter={() => l(i)}
                onMouseLeave={() => l(-1)}
                onFocus={() => l(i)}
                onBlur={() => l(-1)}
                onClick={() => l((e) => (e === i ? -1 : i))}
              >
                <div className="in-deco" aria-hidden="true">
                  {t.card === `label` &&
                    Array.from({
                      length: 26,
                    }).map((e, t) => (
                      <i
                        key={t}
                        style={{
                          width: `${[2, 1, 3, 1, 2][t % 5]}px`,
                        }}
                      />
                    ))}
                  {t.card === `chart` && (
                    <svg viewBox="0 0 200 20" preserveAspectRatio="none">
                      <path d="M0 12H70l6-9 7 16 6-12 4 5H200" />
                    </svg>
                  )}
                  {t.card === `window` && (
                    <>
                      <i />
                      <i />
                      <i />
                    </>
                  )}
                </div>
                <div className="in-card-top">
                  <Cmp_r name={m[e][i]} accent="purple" size={42} />
                  <span className="in-no">0{i + 1}</span>
                </div>
                <h3>
                  {n[0]}
                  {n[0].endsWith(`.`) ? `` : `.`}
                </h3>
                <p>{n[1]}</p>
                <Cmp_v v={t.viz[i]} />
                <span className="in-stamp" aria-hidden="true">
                  Checked
                </span>
                <span className="in-hint" aria-hidden="true">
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
function b({ k: e }) {
  let t = h[e],
    n = a[e],
    i = s.useRef(null),
    [o, d] = s.useState(0);
  (u(i, 0.15),
    s.useEffect(() => {
      let e = i.current;
      if (!e) return;
      if (l()) {
        (e.style.setProperty(`--p`, `1`), d(2));
        return;
      }
      let t = 0,
        n = () => {
          (cancelAnimationFrame(t),
            (t = requestAnimationFrame(() => {
              let t = e.querySelector(`.in-pin`),
                n = e.getBoundingClientRect(),
                r = Math.max(
                  1,
                  n.height - (t ? t.offsetHeight : window.innerHeight),
                ),
                i = Math.max(0, Math.min(1, -n.top / r));
              e.style.setProperty(`--p`, i.toFixed(4));
              let a = i < 0.3 ? 0 : i < 0.66 ? 1 : 2;
              d((e) => (e === a ? e : a));
            })));
        };
      return (
        n(),
        window.addEventListener(`scroll`, n, {
          passive: true,
        }),
        window.addEventListener(`resize`, n),
        () => {
          (cancelAnimationFrame(t),
            window.removeEventListener(`scroll`, n),
            window.removeEventListener(`resize`, n));
        }
      );
    }, []));
  let p = t.record;
  return (
    <div
      className={`ind ind-${e} in-fits in-track-${t.track}`}
      ref={i}
      data-st={o}
    >
      <div className="in-pin">
        <div className="in-head in-head-row">
          <Cmp_f text={t.fitsH} accent={t.fitsA} />
          <p data-io className="in-rise in-sub">
            {t.fitsSub}
          </p>
        </div>
        <div className="in-line" aria-hidden="true">
          <div className="in-track">
            {t.track === `route` && (
              <svg viewBox="0 0 1000 24" preserveAspectRatio="none">
                <path className="bg" d="M0 12H1000" />
                <path className="fg" pathLength={1} d="M0 12H1000" />
              </svg>
            )}
            {t.track === `pulse` && (
              <svg viewBox="0 0 1000 40" preserveAspectRatio="none">
                <path
                  className="bg"
                  d="M0 26H180l14-20 16 34 14-26 10 12H520l14-20 16 34 14-26 10 12H1000"
                />
                <path
                  className="fg"
                  pathLength={1}
                  d="M0 26H180l14-20 16 34 14-26 10 12H520l14-20 16 34 14-26 10 12H1000"
                />
              </svg>
            )}
            {t.track === `sites` && (
              <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
                <path
                  className="bg"
                  d="M0 8C120 8 140 46 260 46M0 46H1000M0 84C120 84 140 46 260 46"
                />
                <path className="fg" pathLength={1} d="M0 46H1000" />
              </svg>
            )}
            {t.track === `pipeline` && (
              <div className="in-segs">
                {[0, 1, 2].map((e) => (
                  <i key={e} className={o >= e ? `on` : ``} />
                ))}
              </div>
            )}
          </div>
          {[0, 0.5, 1].map((e, t) => (
            <span
              key={t}
              className={`in-stop${o >= t ? ` on` : ``}`}
              style={{
                left: `calc(${e} * (100% - 14px))`,
              }}
            />
          ))}
          <div className="in-record">
            <div className="in-rec-h">
              <Cmp_r
                name={t.stations[0]}
                accent={o === 2 ? `lime` : `purple`}
                size={30}
              />
              <div>
                <b>{p.id}</b>
                <em>{p.sub}</em>
              </div>
            </div>
            <div className="in-rec-b">
              {p.s.map((e, t) => (
                <div
                  key={t}
                  className={`in-rec-s s${t}${o === t ? ` on` : ``}`}
                >
                  <span>{e[0]}</span>
                  <b>{e[1]}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
        <ol className="in-stations">
          {n.fits.map((e, n) => (
            <li
              key={e[0]}
              className={`in-st${o >= n ? ` is-done` : ``}${o === n ? ` is-on` : ``}`}
            >
              <Cmp_r
                name={t.stations[n]}
                accent={n === 2 ? `lime` : `purple`}
                size={46}
              />
              <em>0{n + 1}</em>
              <b>{e[0]}</b>
              <p>{e[1]}</p>
            </li>
          ))}
        </ol>
        <p className="in-tnote">Illustrative record · fictitious data</p>
      </div>
    </div>
  );
}
function Cmp_x({ p: e }) {
  return e.kind === `list` ? (
    <div className="in-prev">
      {e.items.map(([e, t], n) => (
        <div
          key={e}
          className={`in-pr-row${t ? ` done` : ``}`}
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
  ) : e.kind === `bars` ? (
    <div className="in-prev">
      {e.items.map(([t, n], r) => (
        <div
          key={t}
          className="in-pr-bar"
          style={{
            "--d": `${r * 90}ms`,
            "--v": `${n}%`,
          }}
        >
          <span>{t}</span>
          <div>
            <i />
          </div>
          <em>
            {n}
            {e.unit}
          </em>
        </div>
      ))}
    </div>
  ) : (
    <div className="in-prev">
      {e.items.map(([e, t], n) => (
        <div
          key={e}
          className="in-pr-kv"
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
function S({ k: e, go: t }) {
  let n = h[e],
    l = a[e],
    d = s.useRef(null),
    [m, g] = s.useState(0);
  return (
    u(d),
    (
      <div className={`ind ind-${e} in-value`} ref={d}>
        <Cmp_f text={l.valH} accent={n.valA} dark />
        <div
          className="in-panels"
          role="tablist"
          aria-label="What each team gets"
        >
          {l.vals.map((e, t) => (
            <div
              key={e[0]}
              role="tab"
              aria-selected={m === t}
              tabIndex={0}
              className={`in-panel${m === t ? ` is-on` : ``}`}
              onMouseEnter={() => g(t)}
              onFocus={() => g(t)}
              onClick={() => g(t)}
            >
              <div className="in-p-head">
                <Cmp_r
                  name={n.teams[Math.min(t, n.teams.length - 1)][0]}
                  accent={m === t ? `lime` : `purple`}
                  size={44}
                />
                <small>{e[0].replace(/:$/, ``)}</small>
              </div>
              <p className="in-p-line">{e[1]}</p>
              <div className="in-p-body">
                {m === t && <Cmp_x p={n.prev[t]} />}
                <span className="in-p-tag">Illustrative</span>
              </div>
            </div>
          ))}
        </div>
        <div className="in-meta">
          <div>
            <h4>Features</h4>
            <div className="in-feats">
              {l.caps.map((e, t) => (
                <span
                  key={e}
                  data-io
                  className="in-feat in-rise"
                  style={{
                    "--i": t,
                  }}
                >
                  <Cmp_r name={p(e)} accent="purple" size={26} />
                  {e}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4>Related pages</h4>
            <div className="in-rel">
              {l.rel.map((e) => (
                <a
                  key={e}
                  className="in-rel-card"
                  href={o[e]}
                  onClick={(n) => t && t(n, o[e])}
                >
                  <b>{a[e].crumb}</b>
                  <span>{i[e]}</span>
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
export { y as i, S as n, _ as r, b as t };
