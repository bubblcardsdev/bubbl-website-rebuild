import {
  useNavigate as t,
  useNavigationType as a,
  useLocation as l,
} from "react-router-dom";
import {
  getReact as n,
  toESM as r,
  jsxRuntime as s,
  LOGO as i,
  LOGO_FULL as c,
  MobileNav as Cmp_o,
  Footer as Cmp_u,
} from "../legacy/shim.jsx";
import { RoleIcon as Cmp_e } from "../legacy/RoleIcon.jsx";
import { t as Cmp_d } from "./CtaBand.jsx";
import {
  _ as f,
  a as p,
  c as m,
  d as h,
  f as g,
  g as _,
  h as v,
  i as y,
  l as b,
  m as x,
  n as S,
  o as C,
  p as w,
  r as T,
  s as E,
  t as D,
  u as O,
  v as k,
  y as A,
} from "./solutionsData.jsx";
import "./SolutionsSite.css";
import "./SolutionsForm.css";
import FormSelect from "./FormSelect.jsx";
var j = r(n(), 1),
  M = s(),
  N = (e) =>
    String(e || ``)
      .split(/\s+/)
      .filter(Boolean)
      .map((e) => `sl-` + e)
      .join(` `),
  P = (e) => (e && e.href) || `#`,
  F = class extends j.Component {
    constructor(e) {
      if (
        (super(e),
        (this.state = {
          menuOpen: false,
          faq: 0,
          fit: 0,
          veil: ``,
          shift: -1,
          dial: 0,
          net: 0,
          roster: x.slice(),
          fan: 0,
          ring: 0,
          inbox: [0, 0, 0, 0],
          rooms: [1, 1, 0, 1, 0],
          credOn: true,
          boundary: 0,
          step: 1,
          submitted: false,
          tried1: false,
          tried2: false,
          from: ``,
          form: {
            name: ``,
            email: ``,
            org: ``,
            role: ``,
            industry: ``,
            phone: ``,
            size: ``,
            sites: ``,
            hrms: ``,
            method: ``,
            students: ``,
            prove: ``,
            needs: [],
          },
        }),
        e.route === `pilot` && e.fromRoute && b[e.fromRoute])
      ) {
        let t = b[e.fromRoute];
        (t.kind === `industry` &&
          ((this.state.form.industry = t.industry),
          (this.state.from = t.crumb)),
          t.kind === `profession` &&
            ((this.state.form.role = t.role),
            (this.state.from = `Bubbl for ` + t.crumb)));
      }
    }
    go(e) {
      if (this._busy) return;
      let t = O[e];
      if (!t) return;
      if (t === this.props.path) {
        this.applyRoute(this.props.route);
        return;
      }
      let n = () => this.props.navigate(t);
      e === `home` ||
      e === `resources` ||
      e === `company` ||
      this._reduce ||
      typeof window > `u`
        ? n()
        : ((this._busy = true),
          this.setState({
            veil: `in`,
            menuOpen: false,
          }),
          setTimeout(() => {
            (n(),
              setTimeout(
                () =>
                  this.setState({
                    veil: `out`,
                  }),
                80,
              ),
              setTimeout(() => {
                (this.setState({
                  veil: ``,
                }),
                  (this._busy = false));
              }, 760));
          }, 560));
    }
    componentDidMount() {
      if ((this.boot(), this.setTitle(), this.props.navType !== `POP`))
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
    componentDidUpdate(e) {
      e.route !== this.props.route &&
        (this.applyRoute(e.route, this.props.navType !== `POP`),
        this.setTitle());
    }
    componentWillUnmount() {
      (clearTimeout(this._mt),
        (this._off || []).forEach((e) => {
          try {
            e();
          } catch {}
        }),
        (this._off = []),
        (this._booted = false));
    }
    setTitle() {
      try {
        document.title = A[this.props.route] || `Bubbl`;
        let e = document.querySelector(`meta[name="description"]`);
        e &&
          S[this.props.route] &&
          e.setAttribute(`content`, S[this.props.route]);
      } catch {}
    }
    boot() {
      if (this._booted || typeof window > `u` || typeof document > `u`) return;
      ((this._booted = true), (this._off = []));
      let e = (e, t, n) =>
          Math.max(t === void 0 ? 0 : t, Math.min(n === void 0 ? 1 : n, e)),
        t = !!(
          window.matchMedia &&
          window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
        );
      this._reduce = t;
      let n = (e, t, n) => {
          let r = `__` + t;
          e[r] !== n && ((e[r] = n), e.style.setProperty(t, n));
        },
        r = window.pageYOffset || 0,
        i = false,
        a = () => {
          i = false;
          let a = window.innerHeight || 800,
            o = Math.min(a, 880),
            s = document.documentElement,
            c = window.pageYOffset || s.scrollTop || 0,
            l = Math.max(1, (s.scrollHeight || 1) - a),
            u = document.getElementById(`pgbar`);
          u && n(u, `--pg`, e(c / l).toFixed(4));
          let d = document.getElementById(`navwrap`);
          if (d) {
            let e = c > r + 3,
              t = c < r - 3,
              n = d.getAttribute(`data-nav`) || `top`;
            (this.state.menuOpen || c < 90
              ? (n = c < 40 ? `top` : `solid`)
              : e && c > 260
                ? (n = `hide`)
                : t && (n = `solid`),
              d.getAttribute(`data-nav`) !== n &&
                d.setAttribute(`data-nav`, n));
          }
          r = c;
          let f = document.querySelectorAll(`[data-scene]`);
          for (let t = 0; t < f.length; t++) {
            let r = f[t],
              i = r.getBoundingClientRect(),
              s = Math.max(1, i.height);
            if (i.bottom < -a * 0.5 || i.top > a * 1.5) continue;
            (n(r, `--in`, e((a - i.top) / (a * 0.8)).toFixed(3)),
              n(r, `--out`, e(-i.top / s).toFixed(3)),
              n(r, `--p`, e((a - i.top) / (a + s)).toFixed(3)));
            let c = s - o;
            n(r, `--pin`, c > 40 ? e(-i.top / c).toFixed(3) : `0`);
          }
          if (t) {
            let e = document.querySelectorAll(`svg.sl-plant-svg`);
            for (let t = 0; t < e.length; t++)
              if (!e[t].__p) {
                e[t].__p = 1;
                try {
                  (e[t].pauseAnimations(), e[t].setCurrentTime(6.5));
                } catch {}
              }
          }
          let p = document.querySelectorAll(`[data-words]`);
          for (let e = 0; e < p.length; e++)
            n(p[e], `--n`, String(p[e].children.length));
          let m = document.querySelectorAll(`.sl-rz`);
          for (let r = 0; r < m.length; r++) {
            let i = m[r],
              o = i.getBoundingClientRect();
            i.__i === void 0 &&
              (i.__i = Math.min(
                6,
                Array.prototype.indexOf.call(
                  i.parentNode ? i.parentNode.children : [],
                  i,
                ),
              ));
            let s = t ? 1 : e((a * 0.96 - o.top) / (a * 0.26) - i.__i * 0.22);
            n(i, `--r`, s.toFixed(3));
          }
          if (!t) {
            let t = document.querySelectorAll(`[data-plx]`);
            for (let r = 0; r < t.length; r++) {
              let i = t[r],
                o = (i.parentElement || i).getBoundingClientRect(),
                s = parseFloat(i.getAttribute(`data-plx`)) || 0.1;
              n(
                i,
                `--py`,
                e(-(o.top + o.height / 2 - a / 2) * s, -70, 70).toFixed(1),
              );
            }
          }
          let h = document.querySelector(`[data-fits]`),
            g = b[this.props.route];
          if (h && g && window.innerWidth > 1e3) {
            let t = h.getBoundingClientRect(),
              n = t.height - o;
            if (n > 40) {
              let r = e(-t.top / n),
                i = g.fits.length,
                o = Math.min(i - 1, Math.floor(r * i * 0.999));
              o !== this.state.fit &&
                Date.now() - (this._ht || 0) > 1400 &&
                t.top < a &&
                t.bottom > 0 &&
                this.setState({
                  fit: o,
                });
            }
          }
        },
        o = () => {
          i || ((i = true), (window.requestAnimationFrame || setTimeout)(a));
        };
      (window.addEventListener(`scroll`, o, {
        passive: true,
        capture: true,
      }),
        this._off.push(() =>
          window.removeEventListener(`scroll`, o, {
            capture: true,
          }),
        ),
        window.addEventListener(`resize`, o),
        this._off.push(() => window.removeEventListener(`resize`, o)),
        o(),
        setTimeout(o, 300));
      let s = setInterval(() => {
        let e = document.querySelectorAll(`.sl-plant[data-chs]`);
        for (let t = 0; t < e.length; t++) {
          let n = e[t],
            r = n.querySelector(`svg.sl-plant-svg`);
          if (!r || !r.getCurrentTime) continue;
          let i = r.getCurrentTime() % 14,
            a = (n.getAttribute(`data-chs`) || `0`).split(`,`).map(Number),
            o = 0;
          (a.forEach((e, t) => {
            i >= e && (o = t);
          }),
            n.getAttribute(`data-i`) !== String(o) &&
              n.setAttribute(`data-i`, String(o)));
        }
      }, 400);
      if ((this._off.push(() => clearInterval(s)), !t)) {
        let e = null,
          t = (t) => {
            if (t.pointerType && t.pointerType !== `mouse`) return;
            let n =
              t.target && t.target.closest
                ? t.target.closest(`.sl-tilt,.sl-industry-card,.sl-stake-card`)
                : null;
            if (
              (e &&
                e !== n &&
                (e.style.setProperty(`--rx`, `0`),
                e.style.setProperty(`--ry`, `0`)),
              (e = n),
              !n)
            )
              return;
            let r = n.getBoundingClientRect(),
              i = (t.clientX - r.left) / Math.max(1, r.width),
              a = (t.clientY - r.top) / Math.max(1, r.height),
              o = r.width > 480 ? 3 : 8;
            (n.style.setProperty(`--rx`, ((i - 0.5) * o).toFixed(2)),
              n.style.setProperty(`--ry`, (-(a - 0.5) * o).toFixed(2)),
              n.style.setProperty(`--mx`, (i * 100).toFixed(1) + `%`),
              n.style.setProperty(`--my`, (a * 100).toFixed(1) + `%`));
          };
        (document.addEventListener(`pointermove`, t, {
          passive: true,
        }),
          this._off.push(() => document.removeEventListener(`pointermove`, t)));
      }
    }
    applyRoute(e, t = true) {
      let n = this.props.route,
        r = b[e],
        i = {
          ...this.state.form,
        },
        a = ``;
      if (
        (n === `pilot` &&
          (r &&
            r.kind === `industry` &&
            ((i.industry = r.industry), (a = r.crumb)),
          r &&
            r.kind === `profession` &&
            ((i.role = r.role), (a = `Bubbl for ` + r.crumb))),
        this.setState({
          menuOpen: false,
          faq: 0,
          fit: 0,
          step: 1,
          submitted: false,
          tried1: false,
          tried2: false,
          form: i,
          from: n === `pilot` ? a : this.state.from,
        }),
        t)
      )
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
    setField(e, t) {
      let n = t && t.target ? t.target.value : ``;
      this.setState({
        form: {
          ...this.state.form,
          [e]: n,
        },
      });
    }
    validate1() {
      let e = this.state.form,
        t = {};
      return (
        e.name.trim() || (t.name = `Enter your full name.`),
        e.email.trim()
          ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email.trim()) ||
            (t.email = `Enter a valid email address.`)
          : (t.email = `Enter your work email.`),
        e.org.trim() || (t.org = `Enter your organisation name.`),
        e.role || (t.role = `Choose your role.`),
        e.industry || (t.industry = `Choose your industry.`),
        t
      );
    }
    validate2() {
      let e = this.state.form,
        t = {};
      return (
        e.size || (t.size = `Choose your workforce size.`),
        e.sites || (t.sites = `Choose the number of sites.`),
        t
      );
    }
    renderVals() {
      let e = this.state,
        t = this.props.route,
        n = b[t] || null,
        r = (e) => (t) => {
          (t && t.preventDefault && t.preventDefault(), e());
        },
        i = {
          overview: r(() => this.go(`overview`)),
          pilot: r(() => this.go(`pilot`)),
        };
      (Object.keys(b).forEach((e) => {
        i[e] = r(() => this.go(e));
      }),
        (i.home = r(() => this.go(`home`))),
        (i.resources = r(() => this.go(`resources`))),
        (i.product = r(() => this.go(`product`))),
        (i.company = r(() => this.go(`company`))),
        Object.keys(i).forEach((e) => {
          i[e].href = O[e];
        }));
      let a = T.map((e) => ({
          name: b[e].crumb,
          desc: p[e],
          go: i[e],
        })),
        o = h.map((e) => ({
          name: b[e].crumb,
          desc: p[e],
          go: i[e],
        })),
        s = h.map((e, t) => ({
          n: t + 1,
          name: b[e].crumb,
          body: g[e][0],
          link: g[e][1],
          aria: g[e][1],
          go: i[e],
        })),
        c = {
          accentKey: t === `overview` || t === `pilot` ? `` : t,
          isOverview: t === `overview`,
          isPage: !!n,
          isPilot: t === `pilot`,
          menuOpen: e.menuOpen,
          veil: e.veil || ``,
          nav: i,
          noop: (e) => {
            e && e.preventDefault && e.preventDefault();
          },
          toggleMenu: () => {
            typeof window < `u` &&
            window.matchMedia &&
            window.matchMedia(`(hover: hover) and (pointer: fine)`).matches
              ? this.go(`overview`)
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
          megaIndustries: a,
          megaProfessions: o,
          professionCards: s,
        };
      if (n) {
        let r = e.fit;
        c.p = n;
        let a = C[t],
          o = a.hero,
          s = o === `dark` ? `light` : `dark`,
          l = (e) => `scene-` + (e % 2 == 0 ? o : s);
        ((c.t = {
          hero: l(0),
          who: l(1),
          band: l(2),
          how: l(3),
          fits: l(4),
          value: l(5),
          faq: l(6),
        }),
          (c.m = {
            heroCls:
              a.layout === `flip`
                ? `h-flip`
                : a.layout === `center`
                  ? `h-center`
                  : ``,
            whoStatement: a.who === `statement`,
            whoSplit: a.who !== `statement`,
            howPinned: a.how === `pinned`,
            howConverge: a.how === `converge`,
            howStack: a.how === `stack`,
            howRows: a.how === `rows`,
            valBig: a.val === `big`,
            valTiles: a.val === `tiles`,
            faqAcc: a.faq === `acc`,
            faqTabs: a.faq === `tabs`,
            iris: a.iris,
          }));
        let u = a.stage;
        ((c.st = {
          plant: u === `plant`,
          dial: u === `dial`,
          net: u === `net`,
          roster: u === `roster`,
          fan: u === `fan`,
          lanes: u === `lanes`,
          ring: u === `ring`,
          inbox: u === `inbox`,
          floor: u === `floor`,
          boundary: u === `boundary`,
          compare: u === `compare`,
        }),
          (c.stg = Object.assign(
            {
              cls: ``,
            },
            k[u],
          )),
          (c.sc = {}),
          v.forEach((e) => {
            c.sc[e] = u === e;
          }),
          (c.st.scn = v.indexOf(u) > -1),
          c.st.scn &&
            ((c.chs = D[u].map((e) => e[1]).join(`,`)),
            (c.chBtns = D[u].map((e) => ({
              l: e[0],
              pick: (t) => {
                try {
                  let n = t.target.closest(`.sl-plant`),
                    r = n && n.querySelector(`svg.sl-plant-svg`);
                  r && (r.setCurrentTime(e[1]), r.unpauseAnimations());
                } catch {}
              },
            })))));
        let d = (e) => e.split(/\s+/).filter(Boolean);
        ((c.heroWords = d(n.h1a)
          .map((e) => ({
            t: e,
            cls: ``,
          }))
          .concat(
            d(n.h1b).map((e) => ({
              t: e,
              cls: `accent`,
            })),
          )),
          (c.whoWords = d(n.whoB).map((e) => ({
            t: e,
          }))));
        let f = n.caps.concat(n.caps).concat(n.caps);
        ((c.bandA = f.map((e) => ({
          l: e,
        }))),
          (c.bandB = f
            .slice()
            .reverse()
            .map((e) => ({
              l: e,
            }))));
        let p = this.state;
        if (
          (u === `plant` &&
            ((c.plantCls = p.shift < 0 ? `p-auto` : `p-s` + p.shift),
            (c.shiftBtns = [`Shift A`, `Shift B`, `Shift C`].map((e, t) => ({
              l: e,
              on: p.shift === t,
              cls: p.shift === t ? `on` : ``,
              pick: () =>
                this.setState({
                  shift: this.state.shift === t ? -1 : t,
                }),
            })))),
          u === `dial` &&
            ((c.dialCls = `d` + p.dial),
            (c.dialInfo = [
              {
                k: `SHIFT A`,
                t: `Morning handover`,
                s: `Corrections routed to the plant reviewer.`,
              },
              {
                k: `SHIFT B`,
                t: `Afternoon overlap`,
                s: `Overtime requests waiting for approval.`,
              },
              {
                k: `SHIFT C`,
                t: `Night close`,
                s: `Reviewed records ready for payroll preparation.`,
              },
            ][p.dial]),
            (c.dialBtns = [`Shift A`, `Shift B`, `Shift C`].map((e, t) => ({
              l: e,
              on: p.dial === t,
              cls: `db` + (t + 1) + (p.dial === t ? ` on` : ``),
              pick: () =>
                this.setState({
                  dial: t,
                }),
            })))),
          u === `net` &&
            ((c.netSrc = [
              [`Warehouse`, `Shift attendance`],
              [`Distribution hub`, `Handover records`],
              [`Field team`, `Location check-ins`],
            ].map((e, t) => ({
              l: e[0],
              s: e[1],
              on: p.net === t,
              cls: `ns` + (t + 1) + (p.net === t ? ` on` : ``),
              lcls: `nl` + (t + 1) + (p.net === t ? ` on` : ``),
              pick: () => {
                this.state.net !== t &&
                  this.setState({
                    net: t,
                  });
              },
            }))),
            (c.netInfo = [
              `Warehouse shift attendance, reviewed in one place.`,
              `Hub handovers, matched to the person and site.`,
              `Field check-ins, reviewed with the rest.`,
            ][p.net])),
          u === `roster`)
        ) {
          let e = [`MON`, `TUE`, `WED`, `THU`, `FRI`, `SAT`, `SUN`],
            t = [`Shift A`, `Shift B`, `Shift C`],
            n = [
              {
                isH: true,
                t: ``,
              },
            ].concat(
              e.map((e) => ({
                isH: true,
                t: e,
              })),
            );
          (t.forEach((t, r) => {
            n.push({
              isR: true,
              t,
            });
            for (let i = 0; i < 7; i++) {
              let a = r * 7 + i,
                o = p.roster[a];
              n.push({
                isC: true,
                t: o === 2 ? `✓` : o === 1 ? `!` : `·`,
                cls: o === 2 ? `done` : o === 1 ? `flag` : ``,
                aria:
                  e[i] +
                  `, ` +
                  t +
                  (o === 1
                    ? `, needs review`
                    : o === 2
                      ? `, reviewed`
                      : `, clear`),
                pick: () => {
                  if (this.state.roster[a] === 1) {
                    let e = this.state.roster.slice();
                    ((e[a] = 2),
                      this.setState({
                        roster: e,
                      }));
                  }
                },
              });
            }
          }),
            (c.roCells = n));
          let r = p.roster.filter((e) => e === 1).length,
            i = p.roster.filter((e) => e === 2).length;
          ((c.roLeft = r + ` to review`),
            (c.roDone = i + ` reviewed`),
            (c.roFill = `fw` + i));
        }
        if (
          (u === `fan` &&
            ((c.fanCards = [
              [
                `CLIENT SITE A`,
                `Site A`,
                `Attendance captured where the team is deployed.`,
              ],
              [`CLIENT SITE B`, `Site B`, `Each site keeps its own pattern.`],
              [
                `CLIENT SITE C`,
                `Site C`,
                `Records stay linked to the right client.`,
              ],
              [`CLIENT SITE D`, `Site D`, `One view across every deployment.`],
            ].map((e, t) => {
              let n = (t - p.fan + 4) % 4;
              return {
                k: e[0],
                t: e[1],
                s: e[2],
                cls: `fr` + n,
                aria: e[1] + `, bring forward`,
                pick: () =>
                  this.setState({
                    fan: t,
                  }),
              };
            })),
            (c.fanRail = [0, 1, 2, 3].map((e) => ({
              cls: e === p.fan ? `on` : ``,
            })))),
          u === `ring` &&
            ((c.orbCred = {
              k: `CREDENTIAL`,
              t: [`Issued`, `Active`, `Withdrawn`][p.ring],
            }),
            (c.orbBtns = [`Joining`, `Active`, `Exit`].map((e, t) => ({
              l: e,
              on: p.ring === t,
              cls: `on` + (t + 1) + (p.ring === t ? ` on` : ``),
              pick: () =>
                this.setState({
                  ring: t,
                }),
            }))),
            (c.orbInfo = [
              `A new joiner is issued a credential and the right access from day one.`,
              `Access follows the person’s role and site as they work.`,
              `When someone leaves, the credential is withdrawn and access closes with it.`,
            ][p.ring])),
          u === `inbox`)
        ) {
          let e = [
              [`MO`, `Missing out-punch`, `Site 1 · Shift A`],
              [`LV`, `Leave overlap`, `Site 2 · Shift B`],
              [`SW`, `Shift swap`, `Site 1 · Shift C`],
              [`LT`, `Late arrival`, `Site 3 · Shift A`],
            ],
            t = [`Requested`, `Reviewed`, `Finalised`];
          ((c.ibRows = e.map((e, n) => ({
            av: e[0],
            t: e[1],
            s: e[2],
            state: t[p.inbox[n]],
            cls: `ib-s` + p.inbox[n],
            aria: e[1] + `, ` + t[p.inbox[n]] + `, advance`,
            pick: () => {
              let e = this.state.inbox.slice();
              ((e[n] = (e[n] + 1) % 3),
                this.setState({
                  inbox: e,
                }));
            },
          }))),
            (c.ibSum =
              p.inbox.filter((e) => e === 2).length + ` of 4 finalised`));
        }
        (u === `floor` &&
          ((c.rooms = [
            `Main gate`,
            `Office`,
            `Stores`,
            `Workshop`,
            `Canteen`,
          ].map((e, t) => {
            let n = p.credOn && p.rooms[t] === 1;
            return {
              t: e,
              on: n,
              state: n ? `ALLOWED` : `NO ACCESS`,
              cls: `rm` + (t + 1) + (n ? `` : ` off`),
              pick: () => {
                let e = this.state.rooms.slice();
                ((e[t] = +!e[t]),
                  this.setState({
                    rooms: e,
                  }));
              },
            };
          })),
          (c.floorInfo = p.credOn
            ? p.rooms.filter((e) => e === 1).length + ` of 5 areas allowed`
            : `Credential withdrawn · all access closed`),
          (c.credLabel = p.credOn
            ? `Withdraw credential`
            : `Reissue credential`),
          (c.credToggle = () =>
            this.setState({
              credOn: !this.state.credOn,
            }))),
          u === `boundary` &&
            ((c.bdCls = `b` + p.boundary),
            (c.bdTabs = [
              `What connects?`,
              `Who can access?`,
              `What leaves Bubbl?`,
            ].map((e, t) => ({
              l: e,
              on: p.boundary === t,
              cls: p.boundary === t ? `on` : ``,
              pick: () =>
                this.setState({
                  boundary: t,
                }),
            }))),
            (c.bdAns = [
              `Readers send events into Bubbl. Compatibility with your reader models is reviewed before the pilot.`,
              `Permissions are configured in Bubbl by role and site, so access follows the person.`,
              `Reviewed records pass to your HRMS through the integration agreed for your setup.`,
            ][p.boundary])),
          u === `compare` &&
            ((c.cmpRows = n.vis.rows.map((e) => ({
              ...e,
              tcls: `t-` + e.tag.toLowerCase(),
            }))),
            (c.cmpInput = (e) => {
              try {
                let t = e.target,
                  n = t.closest(`.sl-st-cmp`);
                n && n.style.setProperty(`--cmp`, t.value);
              } catch {}
            })),
          (c.heroChips = n.caps.slice(0, 3).map((e) => ({
            l: e,
          }))),
          (c.audChips = n.aud.map((e) => ({
            l: e,
          }))),
          (c.pains = n.pains.map((e, t) => ({
            n: `0` + (t + 1),
            t: e[0],
            x: e[1],
            hasX: !!e[1],
          }))),
          (c.fits = n.fits.map((e, t) => ({
            n: `0` + (t + 1),
            t: e[0],
            x: e[1],
            on: t === r,
            cls: t === r ? `on` : ``,
            pick: () => {
              ((this._ht = Date.now()),
                this.state.fit !== t &&
                  this.setState({
                    fit: t,
                  }));
            },
          }))),
          (c.values = n.vals.map((e, t) => ({
            n: `0` + (t + 1),
            who: e[0],
            hasWho: !!e[0],
            x: e[1],
          }))),
          (c.caps = n.caps.map((e) => ({
            l: e,
          }))),
          (c.related = n.rel.map((e) => ({
            l: b[e].crumb,
            go: i[e],
          }))),
          (c.faqs = n.faqs.map((t, n) => ({
            q: t[0],
            a: t[1],
            open: e.faq === n,
            n: `0` + (n + 1),
            cls: e.faq === n ? `on` : ``,
            pick: () => {
              this.state.faq !== n &&
                this.setState({
                  faq: n,
                });
            },
            toggle: () =>
              this.setState({
                faq: this.state.faq === n ? -1 : n,
              }),
          }))),
          (c.faqCur = {
            q: n.faqs[Math.max(0, e.faq)][0],
            a: n.faqs[Math.max(0, e.faq)][1],
          }));
        let m = n.vis,
          h = (e) => (e === r ? `is-on` : ``),
          g = {
            title: m.title,
            isFlow: m.layout === `flow`,
            isMerge: m.layout === `merge`,
            isLanes: m.layout === `lanes`,
            isHub: m.layout === `hub`,
            isCompare: m.layout === `compare`,
          };
        (g.isFlow &&
          (g.nodes = m.nodes.map((e, t) => ({
            ...e,
            cls: h(t),
            hasChips: !!e.chips,
            chips: (e.chips || []).map((e) => ({
              c: e,
            })),
          }))),
          g.isHub &&
            ((g.center = m.center),
            (g.nodes = m.nodes.map((e, t) => ({
              ...e,
              cls: h(t),
            })))),
          g.isMerge &&
            ((g.sources = m.sources.map((e) => ({
              ...e,
              cls: h(0),
            }))),
            (g.queue = {
              ...m.queue,
              cls: h(1),
            }),
            (g.done = {
              ...m.done,
              cls: h(2),
            })),
          g.isLanes &&
            (g.lanes = m.lanes.map((e) => ({
              label: e.label,
              nodes: e.nodes.map((e, t) => ({
                ...e,
                cls: h(t),
              })),
            }))),
          g.isCompare &&
            (g.rows = m.rows.map((e, t) => ({
              ...e,
              cls: h(t),
              tcls: `t-` + e.tag.toLowerCase(),
            }))),
          (c.v = g));
      }
      if (t === `pilot`) {
        let t = e.form,
          n = e.tried1 ? this.validate1() : {},
          r = e.tried2 ? this.validate2() : {},
          i = (e, t) =>
            [
              {
                v: ``,
                l: t,
              },
            ].concat(
              e.map((e) => ({
                v: e,
                l: e,
              })),
            ),
          a = t.industry === `Educational Institutions`,
          o = (e, n, r, i, a, o) =>
            Object.assign(
              {
                id: `f-` + e,
                label: n,
                type: r,
                value: t[e],
                isInput: i === `input`,
                isSelect: i === `select`,
                isArea: i === `area`,
                invalid: !!a,
                error: a || ``,
                cls: a ? `bad` : ``,
                required: false,
                optional: false,
                options: [],
                onChange: (t) => this.setField(e, t),
              },
              o || {},
            );
        ((c.step1 = [
          o(`name`, `Full name`, `text`, `input`, n.name, {
            required: true,
          }),
          o(`email`, `Work email`, `email`, `input`, n.email, {
            required: true,
          }),
          o(`org`, `Organisation name`, `text`, `input`, n.org, {
            required: true,
          }),
          o(`role`, `Your role`, `text`, `select`, n.role, {
            required: true,
            options: i(w, `Choose your role`),
          }),
          o(`industry`, `Industry`, `text`, `select`, n.industry, {
            required: true,
            options: i(y, `Choose your industry`),
          }),
          o(`phone`, `Phone number`, `tel`, `input`, ``, {
            optional: true,
          }),
        ]),
          (c.step2 = [
            o(
              `size`,
              a ? `Teaching and support staff` : `Number of employees`,
              `text`,
              `select`,
              r.size,
              {
                required: true,
                options: i(f, `Choose a range`),
              },
            ),
            o(`sites`, `Number of work locations`, `text`, `select`, r.sites, {
              required: true,
              options: i(_, `Choose a range`),
            }),
            o(`hrms`, `Current HR or salary software`, `text`, `input`, ``, {}),
            o(`method`, `How do you record attendance?`, `text`, `select`, ``, {
              options: i(E, `Choose a method`),
            }),
          ].concat(
            a
              ? [
                  o(`students`, `Student count`, `number`, `input`, ``, {
                    optional: true,
                  }),
                ]
              : [],
            [
              o(
                `prove`,
                `What would you like to test during the trial?`,
                `text`,
                `area`,
                ``,
                {
                  optional: true,
                  cls: `wide`,
                },
              ),
            ],
          )),
          (c.needs = m
            .filter((e) => e !== `School attendance` || a)
            .map((e) => {
              let n = t.needs.indexOf(e) > -1;
              return {
                label: e,
                checked: n,
                cls: n ? `on` : ``,
                toggle: () => {
                  let t = this.state.form.needs,
                    n =
                      t.indexOf(e) > -1
                        ? t.filter((t) => t !== e)
                        : t.concat([e]);
                  this.setState({
                    form: {
                      ...this.state.form,
                      needs: n,
                    },
                  });
                },
              };
            })),
          (c.submitted = e.submitted),
          (c.showForm = !e.submitted),
          (c.isStep1 = e.step === 1),
          (c.isStep2 = e.step === 2),
          (c.stepNum = e.step),
          (c.bar1 = `on`),
          (c.bar2 = e.step === 2 ? `on` : ``),
          (c.hasErrors = Object.keys(e.step === 1 ? n : r).length > 0),
          (c.pilotFromLabel = e.from),
          (c.toStep2 = () => {
            let e = this.validate1();
            Object.keys(e).length
              ? this.setState({
                  tried1: true,
                })
              : this.setState({
                  step: 2,
                });
          }),
          (c.toStep1 = () =>
            this.setState({
              step: 1,
            })),
          (c.submit = () => {
            let e = this.validate2();
            Object.keys(e).length
              ? this.setState({
                  tried2: true,
                })
              : this.setState({
                  submitted: true,
                });
          }));
      }
      return c;
    }
    render() {
      let t = this.renderVals();
      return (
        <>
          <div
            className="sl-site"
            id="top"
            data-accent={t.accentKey}
            data-veil={t.veil}
          >
            <div id="pgbar" aria-hidden="true" />
            <div className="sl-veil" aria-hidden="true">
              <img src={i} alt="" />
            </div>
            <div className="sl-navwrap" id="navwrap" data-nav="top">
              <header className="sl-nav sl-container" onKeyDown={t.navKey}>
                <a
                  className="sl-nav-logo"
                  onClick={t.nav.home}
                  aria-label="Bubbl home"
                  href={P(t.nav.home)}
                >
                  <img src={c} alt="Bubbl" />
                </a>
                <nav
                  className="sl-nav-links"
                  aria-label="Main"
                  onMouseEnter={t.keepMenu}
                  onMouseLeave={t.closeMenu}
                >
                  <button
                    aria-haspopup="true"
                    aria-expanded={t.menuOpen}
                    onClick={t.toggleMenu}
                    onMouseEnter={t.openMenu}
                    style={{
                      color: `#d7ff5f`,
                    }}
                  >
                    {"Solutions "}
                    <svg
                      className="sl-chev"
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
                  <a onClick={t.nav.resources} href={P(t.nav.resources)}>
                    Resources
                  </a>
                  <a onClick={t.nav.product} href={P(t.nav.product)}>
                    Product
                  </a>
                  <a onClick={t.nav.company} href={P(t.nav.company)}>
                    Company
                  </a>
                  {t.menuOpen ? (
                    <>
                      <div className="sl-mega">
                        <div>
                          <p className="sl-mega-label">BY INDUSTRY</p>
                          {(t.megaIndustries || []).map((e, t) => (
                            <>
                              <a
                                className="sl-mega-link"
                                onClick={e.go}
                                href={P(e.go)}
                              >
                                <strong>{e.name}</strong>
                                <span>{e.desc}</span>
                              </a>
                            </>
                          ))}
                        </div>
                        <div>
                          <p className="sl-mega-label">BY PROFESSION</p>
                          {(t.megaProfessions || []).map((e, t) => (
                            <>
                              <a
                                className="sl-mega-link"
                                onClick={e.go}
                                href={P(e.go)}
                              >
                                <strong>{e.name}</strong>
                                <span>{e.desc}</span>
                              </a>
                            </>
                          ))}
                          <a
                            className="sl-mega-link sl-mega-all"
                            onClick={t.nav.overview}
                            href={P(t.nav.overview)}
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
                        <div className="sl-mega-feature">
                          <div>
                            <img src={i} alt="" />
                            <h4>Try Bubbl at one location.</h4>
                            <p>
                              See how Bubbl helps you record attendance, manage
                              entry and check salary details. Start with a trial
                              at one location.
                            </p>
                          </div>
                          <a
                            className="sl-button sl-button-split-hover"
                            onClick={t.nav.pilot}
                            href={P(t.nav.pilot)}
                          >
                            <span>Book a trial</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                    </>
                  ) : null}
                </nav>
                <a
                  className="sl-button sl-button-split-hover"
                  onClick={t.nav.pilot}
                  href={P(t.nav.pilot)}
                >
                  <span>Book a trial</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <Cmp_o />
              </header>
            </div>
            {t.isOverview ? (
              <>
                <div>
                  <section
                    className="sl-scene sl-scene-dark sl-hero sl-depth"
                    data-scene=""
                  >
                    <div className="sl-container sl-hero-grid">
                      <div className="sl-hero-copy">
                        <h1>
                          {"Manage attendance and entry "}
                          <span className="sl-lime">in one place.</span>
                        </h1>
                        <p className="sl-muted">
                          Bubbl helps factories, offices and schools track
                          attendance and manage who can enter. HR and finance
                          teams can use checked staff attendance records to
                          prepare salaries.
                        </p>
                        <div className="sl-actions">
                          <a
                            className="sl-button sl-button-split-hover"
                            href="#industries"
                          >
                            <span>Explore by industry</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                          <a
                            className="sl-button sl-button-secondary sl-button-split-hover"
                            href="#professions"
                          >
                            <span>Explore by role</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                      <div
                        className="sl-cred-scene"
                        role="img"
                        aria-label="One Bubbl credential at the centre, connected to six working environments: Manufacturing, Logistics, Healthcare, Staffing and Facilities, Education, and IT and SaaS"
                      >
                        <div className="sl-aura" />
                        <div className="sl-ring sl-ring-1" />
                        <div className="sl-ring sl-ring-2" />
                        <svg
                          className="sl-cred-lines"
                          viewBox="0 0 600 560"
                          aria-hidden="true"
                        >
                          <path d="M300 280 L132 67" />
                          <path d="M300 280 L444 56" />
                          <path d="M300 280 L540 213" />
                          <path d="M300 280 L432 493" />
                          <path d="M300 280 L132 470" />
                          <path d="M300 280 L48 280" />
                        </svg>
                        <div className="sl-credential">
                          <div className="sl-cred-top">
                            <img src={i} alt="" />
                            <span className="sl-cred-tag">WORKFORCE ID</span>
                          </div>
                          <div className="sl-cred-lines-text">
                            <i
                              style={{
                                width: `70%`,
                              }}
                            />
                            <i
                              style={{
                                width: `46%`,
                              }}
                            />
                          </div>
                          <div className="sl-cred-bottom">
                            <span className="sl-chip-lime">NON-BIOMETRIC</span>
                            <svg
                              width="26"
                              height="26"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#f7f7f2"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              aria-hidden="true"
                            >
                              <path d="M6 8.5a5.5 5.5 0 0 1 0 7" />
                              <path d="M10 6a9 9 0 0 1 0 12" />
                              <path d="M14 3.5a12.5 12.5 0 0 1 0 17" />
                            </svg>
                          </div>
                        </div>
                        <span
                          className="sl-pill"
                          style={{
                            left: `22%`,
                            top: `12%`,
                            "--i": `0`,
                          }}
                        >
                          <i
                            style={{
                              background: `#ff6b4a`,
                            }}
                          />
                          Manufacturing
                        </span>
                        <span
                          className="sl-pill"
                          style={{
                            left: `74%`,
                            top: `10%`,
                            "--i": `1`,
                          }}
                        >
                          <i
                            style={{
                              background: `#6c63ff`,
                            }}
                          />
                          Logistics
                        </span>
                        <span
                          className="sl-pill"
                          style={{
                            left: `88%`,
                            top: `38%`,
                            "--i": `2`,
                          }}
                        >
                          <i
                            style={{
                              background: `#2878ff`,
                            }}
                          />
                          Healthcare
                        </span>
                        <span
                          className="sl-pill"
                          style={{
                            left: `68%`,
                            top: `88%`,
                            "--i": `3`,
                          }}
                        >
                          <i
                            style={{
                              background: `#d7ff5f`,
                            }}
                          />
                          {"Staffing & Facilities"}
                        </span>
                        <span
                          className="sl-pill"
                          style={{
                            left: `22%`,
                            top: `84%`,
                            "--i": `4`,
                          }}
                        >
                          <i
                            style={{
                              background: `#ff6b4a`,
                            }}
                          />
                          Education
                        </span>
                        <span
                          className="sl-pill"
                          style={{
                            left: `9%`,
                            top: `50%`,
                            "--i": `5`,
                          }}
                        >
                          <i
                            style={{
                              background: `#6c63ff`,
                            }}
                          />
                          IT / SaaS
                        </span>
                      </div>
                    </div>
                    <p className="sl-scroll-cue">
                      {"Scroll to find your workflow "}
                      <span>↓</span>
                    </p>
                  </section>
                  <section
                    className="sl-scene sl-scene-light sl-sheet sl-sheet-x sl-industries"
                    id="industries"
                    data-scene=""
                  >
                    <div className="sl-container">
                      <div className="sl-section-heading">
                        <div>
                          <h2>Find Bubbl for your industry.</h2>
                        </div>
                        <p className="sl-muted">
                          Choose your industry to see how Bubbl can help with
                          your daily work.
                        </p>
                      </div>
                      <div className="sl-industry-grid">
                        <a
                          className="sl-industry-card sl-reveal"
                          onClick={t.nav.manufacturing}
                          aria-label="Explore manufacturing"
                          href={P(t.nav.manufacturing)}
                        >
                          <div className="sl-industry-visual">
                            <div className="sl-industry-base" />
                            <svg
                              className="sl-industry-icon"
                              viewBox="0 40 180 220"
                              aria-hidden="true"
                            >
                              <g className="sl-im">
                                <path
                                  className="sl-q"
                                  d="M39 181V128l26 15v-27l27 16V96h38v85z"
                                />
                                <path d="M52 157h13M78 157h13M105 157h13" />
                                <path className="sl-al" d="M49 196h82" />
                                <circle
                                  className="sl-nd"
                                  cx="131"
                                  cy="96"
                                  r="5"
                                />
                              </g>
                            </svg>
                          </div>
                          <div className="sl-industry-body">
                            <small>01</small>
                            <h3>Manufacturing</h3>
                            <p>
                              Track attendance and overtime across factories,
                              and check the records used to prepare salaries.
                            </p>
                            <span className="sl-card-link">
                              {"Explore manufacturing "}
                              <i aria-hidden="true">↗</i>
                            </span>
                          </div>
                        </a>
                        <a
                          className="sl-industry-card sl-reveal"
                          onClick={t.nav.logistics}
                          aria-label="Explore logistics"
                          href={P(t.nav.logistics)}
                        >
                          <div className="sl-industry-visual">
                            <div className="sl-industry-base" />
                            <svg
                              className="sl-industry-icon"
                              viewBox="0 40 180 220"
                              aria-hidden="true"
                            >
                              <g className="sl-im">
                                <path className="sl-al" d="M43 105h72" />
                                <path className="sl-al" d="M124 96l14 9-14 9" />
                                <rect
                                  className="sl-q"
                                  x="36"
                                  y="137"
                                  width="62"
                                  height="31"
                                  rx="8"
                                />
                                <path
                                  className="sl-q"
                                  d="M107 137h18l17 20v11h-35z"
                                />
                                <circle cx="58" cy="185" r="10" />
                                <circle cx="123" cy="185" r="10" />
                              </g>
                            </svg>
                          </div>
                          <div className="sl-industry-body">
                            <small>02</small>
                            <h3>Logistics</h3>
                            <p>
                              See attendance for warehouse, delivery centre and
                              field staff in one place.
                            </p>
                            <span className="sl-card-link">
                              {"Explore logistics "}
                              <i aria-hidden="true">↗</i>
                            </span>
                          </div>
                        </a>
                        <a
                          className="sl-industry-card sl-reveal"
                          onClick={t.nav.healthcare}
                          aria-label="Explore healthcare"
                          href={P(t.nav.healthcare)}
                        >
                          <div className="sl-industry-visual">
                            <div className="sl-industry-base" />
                            <svg
                              className="sl-industry-icon"
                              viewBox="0 40 180 220"
                              aria-hidden="true"
                            >
                              <g className="sl-im">
                                <path
                                  className="sl-q"
                                  d="M90 84l44 16v34c0 32-17 56-44 70-27-14-44-38-44-70v-34z"
                                />
                                <path
                                  className="sl-af"
                                  d="M84 111h12v17h17v12H96v17H84v-17H67v-12h17z"
                                />
                                <path className="sl-al" d="M69 220h42" />
                              </g>
                            </svg>
                          </div>
                          <div className="sl-industry-body">
                            <small>03</small>
                            <h3>Healthcare</h3>
                            <p>
                              Track staff attendance and manage entry across
                              hospitals, clinics and shifts.
                            </p>
                            <span className="sl-card-link">
                              {"Explore healthcare "}
                              <i aria-hidden="true">↗</i>
                            </span>
                          </div>
                        </a>
                        <a
                          className="sl-industry-card sl-reveal"
                          onClick={t.nav.staffing}
                          aria-label="Explore staffing and facilities"
                          href={P(t.nav.staffing)}
                        >
                          <div className="sl-industry-visual">
                            <div className="sl-industry-base" />
                            <svg
                              className="sl-industry-icon"
                              viewBox="0 40 180 220"
                              aria-hidden="true"
                            >
                              <g className="sl-im">
                                <rect
                                  className="sl-q"
                                  x="45"
                                  y="91"
                                  width="90"
                                  height="91"
                                  rx="12"
                                />
                                <rect
                                  x="60"
                                  y="108"
                                  width="17"
                                  height="15"
                                  rx="4"
                                />
                                <rect
                                  x="103"
                                  y="108"
                                  width="17"
                                  height="15"
                                  rx="4"
                                />
                                <rect
                                  x="60"
                                  y="137"
                                  width="17"
                                  height="15"
                                  rx="4"
                                />
                                <rect
                                  x="103"
                                  y="137"
                                  width="17"
                                  height="15"
                                  rx="4"
                                />
                                <rect
                                  className="sl-af"
                                  x="83"
                                  y="153"
                                  width="14"
                                  height="22"
                                  rx="5"
                                />
                                <path className="sl-al" d="M54 198h72" />
                              </g>
                            </svg>
                          </div>
                          <div className="sl-industry-body">
                            <small>04</small>
                            <h3>{"Staffing & Facilities"}</h3>
                            <p>
                              Track staff attendance at customer locations and
                              use checked records to prepare salaries.
                            </p>
                            <span className="sl-card-link">
                              {"Explore staffing & facilities "}
                              <i aria-hidden="true">↗</i>
                            </span>
                          </div>
                        </a>
                        <a
                          className="sl-industry-card sl-reveal"
                          onClick={t.nav.education}
                          aria-label="Explore educational institutions"
                          href={P(t.nav.education)}
                        >
                          <div className="sl-industry-visual">
                            <div className="sl-industry-base" />
                            <svg
                              className="sl-industry-icon"
                              viewBox="0 40 180 220"
                              aria-hidden="true"
                            >
                              <g className="sl-im">
                                <path
                                  className="sl-q"
                                  d="M90 96l54 26-54 26-54-26z"
                                />
                                <path
                                  className="sl-q"
                                  d="M62 138v28c0 14 56 14 56 0v-28"
                                />
                                <path className="sl-al" d="M144 122v38" />
                                <circle
                                  className="sl-nc"
                                  cx="144"
                                  cy="166"
                                  r="6"
                                />
                                <path className="sl-al" d="M60 204h60" />
                              </g>
                            </svg>
                          </div>
                          <div className="sl-industry-body">
                            <small>05</small>
                            <h3>Educational Institutions</h3>
                            <p>
                              Manage student attendance, staff details and
                              campus entry.
                            </p>
                            <span className="sl-card-link">
                              {"Explore education "}
                              <i aria-hidden="true">↗</i>
                            </span>
                          </div>
                        </a>
                        <a
                          className="sl-industry-card sl-reveal"
                          onClick={t.nav.itsaas}
                          aria-label="Explore IT and SaaS"
                          href={P(t.nav.itsaas)}
                        >
                          <div className="sl-industry-visual">
                            <div className="sl-industry-base" />
                            <svg
                              className="sl-industry-icon"
                              viewBox="0 40 180 220"
                              aria-hidden="true"
                            >
                              <g className="sl-im">
                                <rect
                                  className="sl-q"
                                  x="42"
                                  y="96"
                                  width="96"
                                  height="36"
                                  rx="11"
                                />
                                <rect
                                  className="sl-q"
                                  x="42"
                                  y="142"
                                  width="96"
                                  height="36"
                                  rx="11"
                                />
                                <circle
                                  className="sl-af"
                                  cx="62"
                                  cy="114"
                                  r="4"
                                />
                                <circle
                                  className="sl-af"
                                  cx="62"
                                  cy="160"
                                  r="4"
                                />
                                <path d="M80 114h38M80 160h38" />
                                <path
                                  className="sl-al"
                                  d="M90 178v26M66 204h48"
                                />
                                <circle
                                  className="sl-nd"
                                  cx="66"
                                  cy="204"
                                  r="5"
                                />
                                <circle
                                  className="sl-nd"
                                  cx="114"
                                  cy="204"
                                  r="5"
                                />
                              </g>
                            </svg>
                          </div>
                          <div className="sl-industry-body">
                            <small>06</small>
                            <h3>IT / SaaS</h3>
                            <p>
                              Manage staff IDs, office entry and attendance
                              across your offices.
                            </p>
                            <span className="sl-card-link">
                              {"Explore IT / SaaS "}
                              <i aria-hidden="true">↗</i>
                            </span>
                          </div>
                        </a>
                      </div>
                    </div>
                  </section>
                  <section
                    className="sl-scene sl-scene-dark sl-sheet sl-professions"
                    id="professions"
                    data-scene=""
                  >
                    <div className="sl-container">
                      <div className="sl-section-heading">
                        <div>
                          <h2>
                            See how Bubbl
                            <br />
                            helps your team.
                          </h2>
                        </div>
                        <p className="sl-muted">
                          Find the information and tools your team needs for its
                          daily work.
                        </p>
                      </div>
                      <div className="sl-stake-grid">
                        {(t.professionCards || []).map((t, n) => (
                          <>
                            <a
                              className="sl-stake-card sl-reveal"
                              onClick={t.go}
                              aria-label={t.aria}
                              href={P(t.go)}
                            >
                              <div
                                className="sl-role-visual"
                                aria-hidden="true"
                              >
                                <Cmp_e kind={Number(t.n) - 1} />
                              </div>
                              <div className="sl-stake-content">
                                <small>0{t.n}</small>
                                <h3>{t.name}</h3>
                                <p>{t.body}</p>
                                <span className="sl-card-link">
                                  {t.link} <i aria-hidden="true">↗</i>
                                </span>
                              </div>
                            </a>
                          </>
                        ))}
                      </div>
                    </div>
                  </section>
                  <section
                    className="sl-scene sl-scene-light sl-sheet sl-sheet-x sl-connection"
                    id="connection"
                    data-scene=""
                  >
                    <div className="sl-container sl-conn-grid">
                      <div className="sl-conn-copy">
                        <h2>
                          {"From attendance "}
                          <span className="sl-coral">
                            to salary preparation.
                          </span>
                        </h2>
                        <p className="sl-muted">
                          Bubbl records who checked in and where. Your team can
                          check missing or incorrect entries, approve changes
                          and use the updated attendance to prepare salaries.
                        </p>
                        <ul className="sl-captions">
                          <li>
                            <b
                              style={{
                                background: `#ff6b4a`,
                              }}
                            >
                              1
                            </b>
                            <span>
                              <strong>Record attendance.</strong>
                              <span className="sl-muted">
                                See who checked in and at which location.
                              </span>
                            </span>
                          </li>
                          <li>
                            <b
                              style={{
                                background: `#918aff`,
                              }}
                            >
                              2
                            </b>
                            <span>
                              <strong>Check errors.</strong>
                              <span className="sl-muted">
                                Review missing or incorrect attendance entries.
                              </span>
                            </span>
                          </li>
                          <li>
                            <b
                              style={{
                                background: `#d7ff5f`,
                              }}
                            >
                              3
                            </b>
                            <span>
                              <strong>Prepare salaries.</strong>
                              <span className="sl-muted">
                                Use checked staff attendance records for salary
                                calculations.
                              </span>
                            </span>
                          </li>
                        </ul>
                        <div className="sl-actions">
                          <a
                            className="sl-button sl-button-secondary sl-button-split-hover"
                            onClick={t.noop}
                            href={P(t.noop)}
                          >
                            <span>See how Bubbl works</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                      <div className="sl-record-stack">
                        <span className="sl-record-spine" aria-hidden="true" />
                        <article
                          className="sl-step"
                          style={{
                            "--dot": `#ff6b4a`,
                          }}
                        >
                          <small>01 / CAPTURED</small>
                          <h4>One tap becomes a record</h4>
                          <p>
                            The event is matched to the person and the site.
                          </p>
                          <div className="sl-step-row">
                            <span className="sl-avatar">AM</span>
                            <div>
                              <strong>Alex Morgan</strong>
                              <small>
                                Production · Shift A · Site 1 · In 09:41
                              </small>
                            </div>
                          </div>
                        </article>
                        <article
                          className="sl-step"
                          style={{
                            "--dot": `#6c63ff`,
                          }}
                        >
                          <small>02 / REVIEWED</small>
                          <h4>An exception gets a reviewer</h4>
                          <p>
                            A missing out-punch is routed, reviewed and decided,
                            not guessed.
                          </p>
                          <div className="sl-states">
                            <span className="sl-state sl-state-warn">
                              Missing out-punch
                            </span>
                            <span className="sl-state sl-state-on">
                              Manager review
                            </span>
                            <span className="sl-state">HR review</span>
                          </div>
                        </article>
                        <article
                          className="sl-step"
                          style={{
                            "--dot": `#2878ff`,
                          }}
                        >
                          <small>03 / PAYROLL PREPARED</small>
                          <h4>A reviewed record moves forward</h4>
                          <p>
                            Only finalised attendance and approved adjustments
                            reach payroll preparation.
                          </p>
                          <div
                            style={{
                              marginTop: `12px`,
                            }}
                          >
                            <div className="sl-kv">
                              <span>Employee verified</span>
                              <b>Matched</b>
                            </div>
                            <div className="sl-kv">
                              <span>Shift + site</span>
                              <b>Confirmed</b>
                            </div>
                            <div className="sl-kv">
                              <span>Adjustment</span>
                              <b>Approved</b>
                            </div>
                          </div>
                        </article>
                      </div>
                    </div>
                  </section>
                  <section
                    className="sl-scene sl-scene-dark sl-sheet sl-ctab-sec"
                    id="closing"
                    data-scene=""
                  >
                    <div className="sl-container">
                      <div className="sl-ctab sl-reveal">
                        <div className="sl-ctab-copy">
                          <h2>
                            {"Try Bubbl "}
                            <span className="sl-lime">at one location.</span>
                          </h2>
                          <p className="sl-muted">
                            Tell us how you track attendance, manage entry and
                            prepare salaries. We’ll plan a trial around the
                            problems you want to solve.
                          </p>
                        </div>
                        <div className="sl-ctab-act">
                          <a
                            className="sl-button sl-button-split-hover"
                            onClick={t.nav.pilot}
                            href={P(t.nav.pilot)}
                          >
                            <span>Book a trial</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                          <p className="sl-ctab-sup">
                            {"Include your "}
                            <b>HR</b>
                            {", "}
                            <b>Admin</b>
                            {", "}
                            <b>IT</b>
                            {" and "}
                            <b>Finance</b>
                            {" teams in the trial."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>
                  <Cmp_u />
                </div>
              </>
            ) : null}
            {t.isPage ? (
              <>
                <div>
                  <section
                    className={N(
                      `scene ` + t.t.hero + ` dh ` + t.m.heroCls + ` depth`,
                    )}
                    data-scene=""
                  >
                    <div className="sl-dh-glow" aria-hidden="true" />
                    <div className="sl-container sl-dgrid2">
                      <div className="sl-hero-copy">
                        <nav
                          className="sl-crumbs sl-hrise sl-hr1"
                          aria-label="Breadcrumb"
                        >
                          <a onClick={t.nav.home} href={P(t.nav.home)}>
                            Home
                          </a>
                          <span aria-hidden="true">/</span>
                          <a onClick={t.nav.overview} href={P(t.nav.overview)}>
                            Solutions
                          </a>
                          <span aria-hidden="true">/</span>
                          <span aria-current="page">{t.p.crumb}</span>
                        </nav>
                        <h1>
                          {(t.heroWords || []).map((e, t) => (
                            <>
                              <span className="sl-hwm">
                                <span className={N(`hw ` + e.cls)}>{e.t}</span>
                              </span>
                            </>
                          ))}
                        </h1>
                        <p
                          className="sl-muted sl-hrise sl-hr2"
                          style={{
                            maxWidth: `600px`,
                            fontSize: `19px`,
                          }}
                        >
                          {t.p.body}
                        </p>
                        <div className="sl-actions sl-hrise sl-hr3">
                          <a
                            className="sl-button sl-button-split-hover"
                            onClick={t.nav.pilot}
                            href={P(t.nav.pilot)}
                          >
                            <span>Book a trial</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                          <a
                            className="sl-button sl-button-secondary sl-button-split-hover"
                            href="#workflow"
                          >
                            <span>{t.p.cta2}</span>
                            <span aria-hidden="true">↓</span>
                          </a>
                        </div>
                      </div>
                      <div className="sl-stagewrap sl-plx" data-plx="0.12">
                        <div className={N(`stage tilt stage-in ` + t.stg.cls)}>
                          <span className="sl-stage-tag">{t.stg.tag}</span>
                          {t.st.scn ? (
                            <>
                              <div
                                className="sl-plant"
                                data-chs={t.chs}
                                style={{
                                  position: `absolute`,
                                  inset: `0`,
                                }}
                              >
                                <div className="sl-aura" />
                                <div className="sl-ring sl-ring-1" />
                                <div className="sl-ring sl-ring-2" />
                                {t.sc.logistics ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="An isometric network. Warehouse, hub and field records travel along routes that converge on one review queue, then flow to a payroll-ready ledger."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="253.7,185.0 314.3,220.0 269.2,246.0 208.6,211.0"
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="215.6,211.0 267.5,241.0 267.5,211.0 215.6,181.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="305.6,219.0 267.5,241.0 267.5,211.0 305.6,189.0"
                                          />
                                          <polygon
                                            className="sl-top"
                                            points="253.7,159.0 305.6,189.0 267.5,211.0 215.6,181.0"
                                          />
                                          <polygon
                                            className="sl-door"
                                            points="220.8,214.0 231.1,220.0 231.1,204.0 220.8,198.0"
                                          />
                                          <polygon
                                            className="sl-door"
                                            points="238.1,224.0 248.5,230.0 248.5,214.0 238.1,208.0"
                                          />
                                          <polygon
                                            className="sl-door"
                                            points="255.4,234.0 262.3,238.0 262.3,222.0 255.4,218.0"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="200.0,224.0 255.4,256.0 200.0,288.0 144.5,256.0"
                                          />
                                          <polygon
                                            className="sl-pad"
                                            points="227.7,272.0 219.6,275.6 210.1,277.9 200.0,278.6 189.8,277.9 180.4,275.6 172.3,272.0 166.0,267.3 162.1,261.9 160.8,256.0 162.1,250.1 166.0,244.7 172.3,240.0 180.4,236.4 189.8,234.1 200.0,233.4 210.1,234.1 219.6,236.4 227.7,240.0 233.9,244.7 237.8,250.1 239.2,256.0 237.8,261.9 233.9,267.3"
                                          />
                                          <polygon
                                            className="sl-pad2"
                                            points="217.3,263.0 212.2,265.2 206.3,266.7 200.0,267.1 193.6,266.7 187.7,265.2 182.6,263.0 178.8,260.1 176.3,256.7 175.5,253.0 176.3,249.3 178.8,245.9 182.6,243.0 187.7,240.8 193.6,239.3 200.0,238.9 206.3,239.3 212.2,240.8 217.3,243.0 221.2,245.9 223.6,249.3 224.5,253.0 223.6,256.7 221.2,260.1"
                                          />
                                          <path
                                            className="sl-post"
                                            d="M200.0 253.0 L200.0 216.0"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="200.0"
                                            cy="216.0"
                                            r="4.5"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="125.5,269.0 177.5,299.0 141.1,320.0 89.1,290.0"
                                          />
                                          <polygon
                                            className="sl-pad"
                                            points="125.5,273.0 170.5,299.0 141.1,316.0 96.0,290.0"
                                          />
                                          <path
                                            className="sl-post"
                                            d="M133.3 294.5 L133.3 260.5"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="133.3"
                                            cy="260.5"
                                            r="4.5"
                                            style={{
                                              fill: `#ff6b4a`,
                                            }}
                                          />
                                          <polygon
                                            className="sl-al-r"
                                            points="145.4,300.5 141.1,302.3 136.0,303.3 130.6,303.3 125.5,302.3 121.2,300.5 118.0,298.0 116.4,295.0 116.4,292.0 118.0,289.0 121.2,286.5 125.5,284.7 130.6,283.7 136.0,283.7 141.1,284.7 145.4,286.5 148.6,289.0 150.2,292.0 150.2,295.0 148.6,298.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <path
                                          className="sl-track"
                                          d="M288.3 230.0 L343.7 262.0 L277.9 300.0 L333.3 332.0"
                                        />
                                        <path
                                          className="sl-track"
                                          d="M229.4 272.0 L333.3 332.0"
                                        />
                                        <path
                                          className="sl-track"
                                          d="M156.7 308.0 L210.4 339.0 L277.9 300.0"
                                        />
                                        <g className="sl-hot sl-hot-4">
                                          <polygon
                                            className="sl-hit"
                                            points="357.6,315.0 413.0,347.0 357.6,379.0 302.2,347.0"
                                          />
                                          <polygon
                                            className="sl-bay"
                                            points="357.6,319.0 406.1,347.0 357.6,375.0 309.1,347.0"
                                          />
                                          <polygon
                                            className="sl-sl-f"
                                            points="329.9,347.0 357.6,363.0 357.6,357.0 329.9,341.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="385.3,347.0 357.6,363.0 357.6,357.0 385.3,341.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="357.6,325.0 385.3,341.0 357.6,357.0 329.9,341.0"
                                          />
                                        </g>
                                        <path
                                          className="sl-track"
                                          d="M381.8 360.0 L426.9 386.0"
                                        />
                                        <ellipse
                                          className="sl-stamp"
                                          cx="357.6"
                                          cy="339.0"
                                          rx="30"
                                          ry="15"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.95;0;0"
                                            keyTimes="0.000;0.520;0.580;0.680;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="rx"
                                            values="10;10;38;46;46"
                                            keyTimes="0.000;0.520;0.580;0.680;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="5;5;19;23;23"
                                            keyTimes="0.000;0.520;0.580;0.680;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="246.7"
                                          cy="229.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#2878ff`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.040;0.040;0.130;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.040;0.040;0.130;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.040;0.040;0.130;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="200.0"
                                          cy="253.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#2878ff`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.089;0.090;0.180;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.089;0.090;0.180;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.089;0.090;0.180;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="133.3"
                                          cy="294.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#2878ff`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.140;0.140;0.230;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.140;0.140;0.230;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.140;0.140;0.230;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-4.3,-6.5 16.5,5.5 4.3,12.5 -16.5,0.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-4.3,-9.5 16.5,2.5 4.3,9.5 -16.5,-2.5"
                                              fill="#2878ff"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#2878ff;#2878ff;#2878ff;#2878ff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.000;0.000;0.580;0.600;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.045;0.055;0.795;0.805;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.2042;0.4467;0.6788;0.7426;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.0500;0.1600;0.2700;0.4000;0.6200;0.7000;0.8000;1.0000"
                                            path="M288.3 219.0 L343.7 251.0 L277.9 289.0 L345.5 316.0 L362.8 326.0 L426.9 375.0 L426.9 375.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-4.3,-6.5 16.5,5.5 4.3,12.5 -16.5,0.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-4.3,-9.5 16.5,2.5 4.3,9.5 -16.5,-2.5"
                                              fill="#2878ff"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#2878ff;#2878ff;#ff6b4a;#ff6b4a;#918aff;#918aff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.350;0.370;0.520;0.540;0.580;0.600;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                            <g>
                                              <animate
                                                attributeName="opacity"
                                                values="0;0;1;1;0;0"
                                                keyTimes="0.000;0.370;0.380;0.530;0.540;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                              <circle
                                                className="sl-badge"
                                                cx="0"
                                                cy="-17"
                                                r="7"
                                              />
                                              <text
                                                className="sl-badge-t"
                                                x="0"
                                                y="-13.5"
                                                textAnchor="middle"
                                              >
                                                !
                                              </text>
                                            </g>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.095;0.105;0.835;0.845;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.5965;0.6404;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.1000;0.3600;0.6200;0.7400;0.8400;1.0000"
                                            path="M229.4 261.0 L347.2 329.0 L355.8 334.0 L426.9 375.0 L426.9 375.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-4.3,-6.5 16.5,5.5 4.3,12.5 -16.5,0.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-4.3,-9.5 16.5,2.5 4.3,9.5 -16.5,-2.5"
                                              fill="#2878ff"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#2878ff;#2878ff;#2878ff;#2878ff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.000;0.000;0.600;0.620;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.145;0.155;0.855;0.865;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.1978;0.4466;0.6409;0.7047;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.1500;0.2600;0.3400;0.4200;0.6400;0.7400;0.8600;1.0000"
                                            path="M156.7 297.0 L210.4 328.0 L277.9 289.0 L324.7 328.0 L342.0 338.0 L426.9 375.0 L426.9 375.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <g className="sl-hot sl-hot-5">
                                          <polygon
                                            className="sl-hit"
                                            points="440.7,375.0 475.4,395.0 440.7,415.0 406.1,395.0"
                                          />
                                          <polygon
                                            className="sl-sl-f"
                                            points="413.0,395.0 440.7,411.0 440.7,398.0 413.0,382.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="468.4,395.0 440.7,411.0 440.7,398.0 468.4,382.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="440.7,366.0 468.4,382.0 440.7,398.0 413.0,382.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="413.0,395.0 440.7,411.0 440.7,398.0 413.0,382.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="468.4,395.0 440.7,411.0 440.7,398.0 468.4,382.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="440.7,366.0 468.4,382.0 440.7,398.0 413.0,382.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.769;0.800;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <polygon
                                            className="sl-sl-f"
                                            points="413.0,378.0 440.7,394.0 440.7,381.0 413.0,365.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="468.4,378.0 440.7,394.0 440.7,381.0 468.4,365.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="440.7,349.0 468.4,365.0 440.7,381.0 413.0,365.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="413.0,378.0 440.7,394.0 440.7,381.0 413.0,365.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="468.4,378.0 440.7,394.0 440.7,381.0 468.4,365.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="440.7,349.0 468.4,365.0 440.7,381.0 413.0,365.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.839;0.870;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <polygon
                                            className="sl-sl-f"
                                            points="413.0,361.0 440.7,377.0 440.7,364.0 413.0,348.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="468.4,361.0 440.7,377.0 440.7,364.0 468.4,348.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="440.7,332.0 468.4,348.0 440.7,364.0 413.0,348.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="413.0,361.0 440.7,377.0 440.7,364.0 413.0,348.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="468.4,361.0 440.7,377.0 440.7,364.0 468.4,348.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="440.7,332.0 468.4,348.0 440.7,364.0 413.0,348.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.909;0.940;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                        </g>
                                        <circle
                                          className="sl-beacon"
                                          cx="440.7"
                                          cy="336.0"
                                          r="5"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.920;0.950;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(260.6 157.0)"
                                        >
                                          <rect
                                            x="-98.0"
                                            y="-15"
                                            width="196.1"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Warehouse · site attendance
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(220.0 190.0)"
                                        >
                                          <rect
                                            x="-123.2"
                                            y="-15"
                                            width="246.5"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Distribution hub · handover records
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(153.3 236.5)"
                                        >
                                          <rect
                                            x="-110.6"
                                            y="-15"
                                            width="221.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Field team · location check-ins
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-4"
                                          transform="translate(351.6 297.0)"
                                        >
                                          <rect
                                            x="-151.6"
                                            y="-15"
                                            width="303.2"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            One review queue · by person, shift
                                            and site
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-5"
                                          transform="translate(410.7 305.0)"
                                        >
                                          <rect
                                            x="-123.2"
                                            y="-15"
                                            width="246.5"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Payroll inputs · reviewed time only
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#2878ff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#2878ff"
                                          >
                                            01 · CAPTURE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Records start where work begins.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.270;0.295;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#918aff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#918aff"
                                          >
                                            02 · CONVERGE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Three routes meet in one queue.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.300;0.325;0.490;0.515;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            03 · REVIEW
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            One exception, decided once.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.520;0.545;0.730;0.755;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            04 · PAYROLL-READY
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Reviewed time carries forward.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.760;0.785;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.healthcare ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="A hospital ward in isometric view surrounded by a 24-hour roster ring. A baton token circles the ring and staff markers hand over at three points. No patient information is shown."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <polygon
                                          className="sl-pad"
                                          points="394.0,368.0 378.8,375.5 361.7,381.5 343.2,385.9 323.8,388.6 303.9,389.5 284.0,388.6 264.5,385.9 246.1,381.5 229.0,375.5 213.8,368.0 200.8,359.2 190.4,349.4 182.8,338.7 178.1,327.5 176.5,316.0 178.1,304.5 182.8,293.3 190.4,282.6 200.8,272.8 213.8,264.0 229.0,256.5 246.1,250.5 264.5,246.1 284.0,243.4 303.9,242.5 323.8,243.4 343.2,246.1 361.7,250.5 378.8,256.5 394.0,264.0 406.9,272.8 417.4,282.6 425.0,293.3 429.7,304.5 431.3,316.0 429.7,327.5 425.0,338.7 417.4,349.4 406.9,359.2"
                                        />
                                        <path
                                          className="sl-arc"
                                          d="M333.0 377.8 L318.6 379.5 L303.9 380.1 L289.2 379.5 L274.7 377.8 L260.8 375.1 L247.6 371.3 L235.3 366.6 L224.2 361.0 L214.5 354.6 L206.3 347.5 L199.8 339.9 L195.1 331.8 L192.2 323.5 L191.2 315.0 L192.2 306.5 L195.1 298.2"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        />
                                        <path
                                          className="sl-arc"
                                          d="M195.1 298.2 L199.8 290.1 L206.3 282.5 L214.5 275.4 L224.2 269.0 L235.3 263.4 L247.6 258.7 L260.8 254.9 L274.7 252.2 L289.2 250.5 L303.9 249.9 L318.6 250.5 L333.0 252.2 L347.0 254.9 L360.2 258.7 L372.5 263.4 L383.6 269.0"
                                          style={{
                                            stroke: `#918aff`,
                                          }}
                                        />
                                        <path
                                          className="sl-arc"
                                          d="M383.6 269.0 L393.3 275.4 L401.5 282.5 L408.0 290.1 L412.7 298.2 L415.6 306.5 L416.6 315.0 L415.6 323.5 L412.7 331.8 L408.0 339.9 L401.5 347.5 L393.3 354.6 L383.6 361.0 L372.5 366.6 L360.2 371.3 L347.0 375.1 L333.0 377.8"
                                          style={{
                                            stroke: `#2878ff`,
                                          }}
                                        />
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="298.7,275.0 376.6,320.0 310.8,358.0 232.9,313.0"
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="239.8,313.0 310.8,354.0 310.8,308.0 239.8,267.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="369.7,320.0 310.8,354.0 310.8,308.0 369.7,274.0"
                                          />
                                          <polygon
                                            className="sl-top"
                                            points="298.7,233.0 369.7,274.0 310.8,308.0 239.8,267.0"
                                          />
                                          <polygon
                                            className="sl-plus"
                                            points="299.6,263.5 306.5,267.5 313.4,263.5 320.3,267.5 313.4,271.5 320.3,275.5 313.4,279.5 306.5,275.5 299.6,279.5 292.6,275.5 299.6,271.5 292.6,267.5"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="248.5,304.0 262.3,312.0 262.3,292.0 248.5,284.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="269.2,316.0 283.1,324.0 283.1,304.0 269.2,296.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="290.0,328.0 303.9,336.0 303.9,316.0 290.0,308.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <ellipse
                                          className="sl-slot sl-hot-3"
                                          cx="224.2"
                                          cy="361.0"
                                          rx="15"
                                          ry="7.5"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        />
                                        <g transform="translate(224.2 361.0)">
                                          <g>
                                            <g className="sl-worker">
                                              <ellipse
                                                className="sl-w-sh"
                                                cx="0"
                                                cy="0"
                                                rx="6"
                                                ry="3"
                                              />
                                              <circle
                                                className="sl-w-h"
                                                cx="0"
                                                cy="-12"
                                                r="4.5"
                                                style={{
                                                  fill: `#8f92a0`,
                                                }}
                                              />
                                              <path
                                                className="sl-w-b"
                                                d="M-5 -2 q5 -9 10 0"
                                                style={{
                                                  stroke: `#8f92a0`,
                                                }}
                                              />
                                            </g>
                                            <animate
                                              attributeName="opacity"
                                              values="1;1;0;0;1"
                                              keyTimes="0.000;0.167;0.217;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <g opacity="0">
                                            <g className="sl-worker">
                                              <ellipse
                                                className="sl-w-sh"
                                                cx="0"
                                                cy="0"
                                                rx="6"
                                                ry="3"
                                              />
                                              <circle
                                                className="sl-w-h"
                                                cx="0"
                                                cy="-12"
                                                r="4.5"
                                                style={{
                                                  fill: `#f7f7f2`,
                                                }}
                                              />
                                              <path
                                                className="sl-w-b"
                                                d="M-5 -2 q5 -9 10 0"
                                                style={{
                                                  stroke: `#f7f7f2`,
                                                }}
                                              />
                                            </g>
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.147;0.207;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                        </g>
                                        <ellipse
                                          className="sl-slot sl-hot-3"
                                          cx="274.7"
                                          cy="252.2"
                                          rx="15"
                                          ry="7.5"
                                        >
                                          <animate
                                            attributeName="stroke"
                                            values="#d7ff5f;#d7ff5f;#ff6b4a;#ff6b4a;#d7ff5f;#d7ff5f"
                                            keyTimes="0.000;0.500;0.520;0.640;0.660;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <g transform="translate(274.7 252.2)">
                                          <g>
                                            <g className="sl-worker">
                                              <ellipse
                                                className="sl-w-sh"
                                                cx="0"
                                                cy="0"
                                                rx="6"
                                                ry="3"
                                              />
                                              <circle
                                                className="sl-w-h"
                                                cx="0"
                                                cy="-12"
                                                r="4.5"
                                                style={{
                                                  fill: `#8f92a0`,
                                                }}
                                              />
                                              <path
                                                className="sl-w-b"
                                                d="M-5 -2 q5 -9 10 0"
                                                style={{
                                                  stroke: `#8f92a0`,
                                                }}
                                              />
                                            </g>
                                            <animate
                                              attributeName="opacity"
                                              values="1;1;0;0;1"
                                              keyTimes="0.000;0.500;0.550;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <g opacity="0">
                                            <g className="sl-worker">
                                              <ellipse
                                                className="sl-w-sh"
                                                cx="0"
                                                cy="0"
                                                rx="6"
                                                ry="3"
                                              />
                                              <circle
                                                className="sl-w-h"
                                                cx="0"
                                                cy="-12"
                                                r="4.5"
                                                style={{
                                                  fill: `#f7f7f2`,
                                                }}
                                              />
                                              <path
                                                className="sl-w-b"
                                                d="M-5 -2 q5 -9 10 0"
                                                style={{
                                                  stroke: `#f7f7f2`,
                                                }}
                                              />
                                            </g>
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.480;0.540;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                        </g>
                                        <ellipse
                                          className="sl-slot sl-hot-3"
                                          cx="412.7"
                                          cy="331.8"
                                          rx="15"
                                          ry="7.5"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        />
                                        <g transform="translate(412.7 331.8)">
                                          <g>
                                            <g className="sl-worker">
                                              <ellipse
                                                className="sl-w-sh"
                                                cx="0"
                                                cy="0"
                                                rx="6"
                                                ry="3"
                                              />
                                              <circle
                                                className="sl-w-h"
                                                cx="0"
                                                cy="-12"
                                                r="4.5"
                                                style={{
                                                  fill: `#8f92a0`,
                                                }}
                                              />
                                              <path
                                                className="sl-w-b"
                                                d="M-5 -2 q5 -9 10 0"
                                                style={{
                                                  stroke: `#8f92a0`,
                                                }}
                                              />
                                            </g>
                                            <animate
                                              attributeName="opacity"
                                              values="1;1;0;0;1"
                                              keyTimes="0.000;0.833;0.883;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <g opacity="0">
                                            <g className="sl-worker">
                                              <ellipse
                                                className="sl-w-sh"
                                                cx="0"
                                                cy="0"
                                                rx="6"
                                                ry="3"
                                              />
                                              <circle
                                                className="sl-w-h"
                                                cx="0"
                                                cy="-12"
                                                r="4.5"
                                                style={{
                                                  fill: `#f7f7f2`,
                                                }}
                                              />
                                              <path
                                                className="sl-w-b"
                                                d="M-5 -2 q5 -9 10 0"
                                                style={{
                                                  stroke: `#f7f7f2`,
                                                }}
                                              />
                                            </g>
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.813;0.873;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                        </g>
                                        <g opacity="1">
                                          <g>
                                            <circle
                                              className="sl-tok"
                                              r="6"
                                              cx="0"
                                              cy="-6"
                                            />
                                            <circle
                                              className="sl-tok-g"
                                              r="11"
                                              cx="0"
                                              cy="-6"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0"
                                            keyTimes="0.000;0.005;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0308;0.0619;0.0929;0.1232;0.1523;0.1799;0.2057;0.2294;0.2511;0.2710;0.2895;0.3075;0.3258;0.3452;0.3662;0.3893;0.4143;0.4414;0.4700;0.5000;0.5308;0.5619;0.5929;0.6232;0.6523;0.6799;0.7057;0.7294;0.7511;0.7710;0.7895;0.8075;0.8258;0.8452;0.8662;0.8893;0.9143;0.9414;0.9700;1.0000"
                                            keyTimes="0.0000;0.0250;0.0500;0.0750;0.1000;0.1250;0.1500;0.1750;0.2000;0.2250;0.2500;0.2750;0.3000;0.3250;0.3500;0.3750;0.4000;0.4250;0.4500;0.4750;0.5000;0.5250;0.5500;0.5750;0.6000;0.6250;0.6500;0.6750;0.7000;0.7250;0.7500;0.7750;0.8000;0.8250;0.8500;0.8750;0.9000;0.9250;0.9500;0.9750;1.0000"
                                            path="M333.0 377.8 L315.7 379.7 L298.0 380.0 L280.5 378.6 L263.5 375.7 L247.6 371.3 L233.0 365.6 L220.2 358.5 L209.4 350.4 L201.0 341.5 L195.1 331.8 L191.8 321.8 L191.4 311.6 L193.7 301.5 L198.7 291.7 L206.3 282.5 L216.3 274.1 L228.5 266.7 L242.5 260.4 L258.1 255.6 L274.7 252.2 L292.1 250.3 L309.8 250.0 L327.3 251.4 L344.3 254.3 L360.2 258.7 L374.8 264.4 L387.6 271.5 L398.4 279.6 L406.8 288.5 L412.7 298.2 L415.9 308.2 L416.4 318.4 L414.1 328.5 L409.1 338.3 L401.5 347.5 L391.5 355.9 L379.3 363.3 L365.3 369.6 L349.7 374.4 L333.0 377.8"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <circle
                                          className="sl-beacon"
                                          cx="306.5"
                                          cy="257.5"
                                          r="6"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.860;0.900;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="306.5"
                                          cy="271.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;40;40"
                                            keyTimes="0.000;0.860;0.860;0.950;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;20.0;20.0"
                                            keyTimes="0.000;0.860;0.860;0.950;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.860;0.860;0.950;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(284.2 338.0)"
                                        >
                                          <rect
                                            x="-104.3"
                                            y="-15"
                                            width="208.7"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            24-hour roster · three shifts
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(307.4 238.0)"
                                        >
                                          <rect
                                            x="-104.3"
                                            y="-15"
                                            width="208.7"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Ward and station · staff only
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(194.2 316.0)"
                                        >
                                          <rect
                                            x="-110.6"
                                            y="-15"
                                            width="221.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Handover · outgoing to incoming
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            01 · A SHIFT BEGINS
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Staff arrive and tap in.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.130;0.155;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#918aff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#918aff"
                                          >
                                            02 · THE HANDOVER
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            The outgoing shift passes to the
                                            next.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.160;0.185;0.470;0.495;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            03 · A GAP IS FLAGGED
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            An open slot waits for a reviewer.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.500;0.525;0.730;0.755;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            04 · ROSTER COMPLETE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Every slot reviewed before payroll.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.760;0.785;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.staffing ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="A skyline of three client sites. A team token deploys between them. Threads from each site pull back to one ledger, which fills as records are reviewed."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="271.0,201.0 329.9,235.0 279.6,264.0 220.8,230.0"
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="227.7,230.0 279.6,260.0 279.6,216.0 227.7,186.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="322.9,235.0 279.6,260.0 279.6,216.0 322.9,191.0"
                                          />
                                          <polygon
                                            className="sl-top"
                                            points="271.0,161.0 322.9,191.0 279.6,216.0 227.7,186.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="234.6,226.0 243.3,231.0 243.3,221.0 234.6,216.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="250.2,235.0 258.9,240.0 258.9,230.0 250.2,225.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="265.8,244.0 274.4,249.0 274.4,239.0 265.8,234.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="234.6,206.0 243.3,211.0 243.3,201.0 234.6,196.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="250.2,215.0 258.9,220.0 258.9,210.0 250.2,205.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="265.8,224.0 274.4,229.0 274.4,219.0 265.8,214.0"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="357.6,251.0 416.5,285.0 366.2,314.0 307.4,280.0"
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="314.3,280.0 366.2,310.0 366.2,236.0 314.3,206.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="409.5,285.0 366.2,310.0 366.2,236.0 409.5,211.0"
                                          />
                                          <polygon
                                            className="sl-top"
                                            points="357.6,181.0 409.5,211.0 366.2,236.0 314.3,206.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="321.2,276.0 329.9,281.0 329.9,271.0 321.2,266.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="336.8,285.0 345.5,290.0 345.5,280.0 336.8,275.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="352.4,294.0 361.0,299.0 361.0,289.0 352.4,284.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="321.2,256.0 329.9,261.0 329.9,251.0 321.2,246.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="336.8,265.0 345.5,270.0 345.5,260.0 336.8,255.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="352.4,274.0 361.0,279.0 361.0,269.0 352.4,264.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="321.2,236.0 329.9,241.0 329.9,231.0 321.2,226.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="336.8,245.0 345.5,250.0 345.5,240.0 336.8,235.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="352.4,254.0 361.0,259.0 361.0,249.0 352.4,244.0"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="444.2,301.0 503.1,335.0 452.8,364.0 394.0,330.0"
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="400.9,330.0 452.8,360.0 452.8,324.0 400.9,294.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="496.1,335.0 452.8,360.0 452.8,324.0 496.1,299.0"
                                          />
                                          <polygon
                                            className="sl-top"
                                            points="444.2,269.0 496.1,299.0 452.8,324.0 400.9,294.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="407.8,326.0 416.5,331.0 416.5,321.0 407.8,316.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="423.4,335.0 432.1,340.0 432.1,330.0 423.4,325.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="439.0,344.0 447.6,349.0 447.6,339.0 439.0,334.0"
                                          />
                                        </g>
                                        <polygon
                                          className="sl-bay"
                                          points="236.3,305.0 322.9,355.0 271.0,385.0 184.4,335.0"
                                        />
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <path
                                          className="sl-thread"
                                          d="M241.5 251.0 L210.4 269.0 L297.0 319.0 L272.7 333.0"
                                          pathLength="1"
                                          strokeDasharray="1"
                                          strokeDashoffset="1"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="stroke-dashoffset"
                                            values="1;1;0;0;1"
                                            keyTimes="0.000;0.200;0.300;0.980;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.195;0.200;0.980;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="stroke"
                                            values="#918aff;#918aff;#d7ff5f;#d7ff5f"
                                            keyTimes="0.000;0.680;0.700;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </path>
                                        <path
                                          className="sl-thread"
                                          d="M328.1 301.0 L297.0 319.0 L297.0 319.0 L272.7 333.0"
                                          pathLength="1"
                                          strokeDasharray="1"
                                          strokeDashoffset="1"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="stroke-dashoffset"
                                            values="1;1;0;0;1"
                                            keyTimes="0.000;0.380;0.500;0.980;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.375;0.380;0.980;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="stroke"
                                            values="#ff6b4a;#ff6b4a;#918aff;#918aff;#d7ff5f;#d7ff5f"
                                            keyTimes="0.000;0.500;0.520;0.580;0.600;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </path>
                                        <path
                                          className="sl-thread"
                                          d="M414.7 351.0 L383.6 369.0 L297.0 319.0 L272.7 333.0"
                                          pathLength="1"
                                          strokeDasharray="1"
                                          strokeDashoffset="1"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="stroke-dashoffset"
                                            values="1;1;0;0;1"
                                            keyTimes="0.000;0.580;0.680;0.980;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.575;0.580;0.980;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="stroke"
                                            values="#918aff;#918aff;#d7ff5f;#d7ff5f"
                                            keyTimes="0.000;0.680;0.700;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </path>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="241.5"
                                          cy="252.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.160;0.160;0.250;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.160;0.160;0.250;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.160;0.160;0.250;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="328.1"
                                          cy="302.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#ff6b4a`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.320;0.320;0.410;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.320;0.320;0.410;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.320;0.320;0.410;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="414.7"
                                          cy="352.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.540;0.540;0.630;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.540;0.540;0.630;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.540;0.540;0.630;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <g opacity="0">
                                          <g className="sl-worker">
                                            <ellipse
                                              className="sl-w-sh"
                                              cx="0"
                                              cy="0"
                                              rx="14"
                                              ry="5"
                                            />
                                            <circle
                                              className="sl-w-h"
                                              cx="-8"
                                              cy="-10"
                                              r="4"
                                            />
                                            <circle
                                              className="sl-w-h"
                                              cx="0"
                                              cy="-13"
                                              r="4.5"
                                            />
                                            <circle
                                              className="sl-w-h"
                                              cx="8"
                                              cy="-10"
                                              r="4"
                                            />
                                            <path
                                              className="sl-w-b"
                                              d="M-12 -2 q4 -7 8 0 M-4 -2 q4 -9 8 0 M4 -2 q4 -7 8 0"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.015;0.025;0.795;0.805;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.2041;0.2041;0.4382;0.4382;0.6723;0.6723;1.0000;1.0000"
                                            keyTimes="0.0000;0.0300;0.1600;0.2400;0.3200;0.4000;0.5400;0.6200;0.7600;1.0000"
                                            path="M271.0 335.0 L236.3 255.0 L236.3 255.0 L322.9 305.0 L322.9 305.0 L409.5 355.0 L409.5 355.0 L271.0 335.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g>
                                            <circle
                                              cx="328.1"
                                              cy="212.0"
                                              r="7"
                                              className="sl-badge"
                                            />
                                            <text
                                              className="sl-badge-t"
                                              x="328.1"
                                              y="215.5"
                                              textAnchor="middle"
                                            >
                                              !
                                            </text>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.320;0.330;0.520;0.530;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <g className="sl-hot sl-hot-4">
                                          <polygon
                                            className="sl-hit"
                                            points="245.0,316.0 303.9,350.0 262.3,374.0 203.4,340.0"
                                          />
                                          <polygon
                                            className="sl-sl-f"
                                            points="210.4,340.0 262.3,370.0 262.3,359.0 210.4,329.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="297.0,350.0 262.3,370.0 262.3,359.0 297.0,339.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="245.0,309.0 297.0,339.0 262.3,359.0 210.4,329.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="210.4,340.0 262.3,370.0 262.3,359.0 210.4,329.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="297.0,350.0 262.3,370.0 262.3,359.0 297.0,339.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="245.0,309.0 297.0,339.0 262.3,359.0 210.4,329.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.309;0.340;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <polygon
                                            className="sl-sl-f"
                                            points="210.4,325.0 262.3,355.0 262.3,344.0 210.4,314.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="297.0,335.0 262.3,355.0 262.3,344.0 297.0,324.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="245.0,294.0 297.0,324.0 262.3,344.0 210.4,314.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="210.4,325.0 262.3,355.0 262.3,344.0 210.4,314.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="297.0,335.0 262.3,355.0 262.3,344.0 297.0,324.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="245.0,294.0 297.0,324.0 262.3,344.0 210.4,314.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.489;0.520;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <polygon
                                            className="sl-sl-f"
                                            points="210.4,310.0 262.3,340.0 262.3,329.0 210.4,299.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="297.0,320.0 262.3,340.0 262.3,329.0 297.0,309.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="245.0,279.0 297.0,309.0 262.3,329.0 210.4,299.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="210.4,310.0 262.3,340.0 262.3,329.0 210.4,299.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="297.0,320.0 262.3,340.0 262.3,329.0 297.0,309.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="245.0,279.0 297.0,309.0 262.3,329.0 210.4,299.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.689;0.720;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                        </g>
                                        <circle
                                          className="sl-beacon"
                                          cx="253.7"
                                          cy="294.0"
                                          r="5"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.860;0.890;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(297.0 150.0)"
                                        >
                                          <rect
                                            x="-104.3"
                                            y="-15"
                                            width="208.7"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Client site A · deployed team
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(383.6 170.0)"
                                        >
                                          <rect
                                            x="-110.6"
                                            y="-15"
                                            width="221.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Client site B · its own pattern
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(470.2 258.0)"
                                        >
                                          <rect
                                            x="-145.3"
                                            y="-15"
                                            width="290.6"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Client site C · linked to the right
                                            client
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-4"
                                          transform="translate(273.7 265.0)"
                                        >
                                          <rect
                                            x="-117.0"
                                            y="-15"
                                            width="233.9"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            One ledger · every site, one view
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            01 · DEPLOY
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            A team arrives at a client site.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.230;0.255;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            02 · EACH SITE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Records stay linked to the right
                                            client.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.260;0.285;0.490;0.515;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#918aff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#918aff"
                                          >
                                            03 · THREADS PULL TOGETHER
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Every site joins one ledger.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.520;0.545;0.730;0.755;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            04 · PAYROLL-READY
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            One view across every deployment.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.760;0.785;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.education ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="A school with a bell tower. A sweep moves across two rows of period tiles for teaching and support staff, lighting each as attendance is recorded."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="333.3,225.0 461.5,299.0 411.3,328.0 283.1,254.0"
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="290.0,254.0 411.3,324.0 411.3,286.0 290.0,216.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="454.6,299.0 411.3,324.0 411.3,286.0 454.6,261.0"
                                          />
                                          <polygon
                                            className="sl-top"
                                            points="333.3,191.0 454.6,261.0 411.3,286.0 290.0,216.0"
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="355.8,236.0 376.6,248.0 376.6,208.0 355.8,196.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="399.1,235.0 376.6,248.0 376.6,208.0 399.1,195.0"
                                          />
                                          <polygon
                                            className="sl-top"
                                            points="378.4,183.0 399.1,195.0 376.6,208.0 355.8,196.0"
                                          />
                                          <polygon
                                            className="sl-clock"
                                            points="372.3,221.5 371.7,218.1 370.0,214.7 367.6,212.0 364.9,210.4 362.5,210.3 360.8,211.8 360.2,214.5 360.8,217.9 362.5,221.3 364.9,224.0 367.6,225.6 370.0,225.7 371.7,224.2"
                                          />
                                          <path
                                            className="sl-hand"
                                            d="M366.2 218.0 L366.2 212.0"
                                          />
                                          <path
                                            className="sl-hand"
                                            d="M366.2 218.0 L369.7 220.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="298.7,249.0 310.8,256.0 310.8,238.0 298.7,231.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="319.5,261.0 331.6,268.0 331.6,250.0 319.5,243.0"
                                          />
                                          <polygon
                                            className="sl-win-g"
                                            points="381.8,297.0 394.0,304.0 394.0,286.0 381.8,279.0"
                                          />
                                        </g>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="377.5"
                                          cy="193.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;36;36"
                                            keyTimes="0.000;0.050;0.050;0.140;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;18.0;18.0"
                                            keyTimes="0.000;0.050;0.050;0.140;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.050;0.050;0.140;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="377.5"
                                          cy="193.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;36;36"
                                            keyTimes="0.000;0.270;0.270;0.360;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;18.0;18.0"
                                            keyTimes="0.000;0.270;0.270;0.360;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.270;0.270;0.360;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="377.5"
                                          cy="193.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;36;36"
                                            keyTimes="0.000;0.489;0.490;0.580;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;18.0;18.0"
                                            keyTimes="0.000;0.489;0.490;0.580;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.489;0.490;0.580;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="377.5"
                                          cy="193.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;36;36"
                                            keyTimes="0.000;0.710;0.710;0.800;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;18.0;18.0"
                                            keyTimes="0.000;0.710;0.710;0.800;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.710;0.710;0.800;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="198.2,235.0 433.8,371.0 362.8,412.0 127.2,276.0"
                                          />
                                          <polygon
                                            className="sl-tile"
                                            points="198.2,237.0 229.4,255.0 206.9,268.0 175.7,250.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.132;0.152;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="236.3,259.0 267.5,277.0 245.0,290.0 213.8,272.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.235;0.255;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="274.4,281.0 305.6,299.0 283.1,312.0 251.9,294.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.338;0.358;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="312.5,303.0 343.7,321.0 321.2,334.0 290.0,316.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.442;0.462;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="350.7,325.0 381.8,343.0 359.3,356.0 328.1,338.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.545;0.565;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="388.8,347.0 419.9,365.0 397.4,378.0 366.2,360.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.648;0.668;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="156.7,261.0 187.8,279.0 165.3,292.0 134.2,274.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.132;0.152;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="194.8,283.0 225.9,301.0 203.4,314.0 172.3,296.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.235;0.255;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="232.9,305.0 264.1,323.0 241.5,336.0 210.4,318.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.338;0.358;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="271.0,327.0 302.2,345.0 279.6,358.0 248.5,340.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#ff6b4a;#ff6b4a;#918aff;#918aff;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.442;0.462;0.540;0.560;0.660;0.680;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="309.1,349.0 340.3,367.0 317.7,380.0 286.6,362.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.545;0.565;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                          <polygon
                                            className="sl-tile"
                                            points="347.2,371.0 378.4,389.0 355.8,402.0 324.7,384.0"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.648;0.668;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </polygon>
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sweep"
                                            points="172.3,212.0 177.5,215.0 97.8,261.0 92.6,258.0"
                                          />
                                          <polygon
                                            className="sl-sweep"
                                            points="172.3,212.0 172.3,192.0 92.6,238.0 92.6,258.0"
                                          />
                                          <polygon
                                            className="sl-sweep-t"
                                            points="172.3,192.0 177.5,195.0 97.8,241.0 92.6,238.0"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.095;0.105;0.725;0.735;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0;0;1;1"
                                            keyTimes="0;.10;.72;1"
                                            path="M31.2 18.0 L291.0 168.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="437.3,377.0 471.9,397.0 437.3,417.0 402.6,397.0"
                                          />
                                          <polygon
                                            className="sl-sl-f"
                                            points="409.5,397.0 437.3,413.0 437.3,400.0 409.5,384.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="465.0,397.0 437.3,413.0 437.3,400.0 465.0,384.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="437.3,368.0 465.0,384.0 437.3,400.0 409.5,384.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="409.5,397.0 437.3,413.0 437.3,400.0 409.5,384.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="465.0,397.0 437.3,413.0 437.3,400.0 465.0,384.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="437.3,368.0 465.0,384.0 437.3,400.0 409.5,384.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.779;0.810;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <polygon
                                            className="sl-sl-f"
                                            points="409.5,380.0 437.3,396.0 437.3,383.0 409.5,367.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="465.0,380.0 437.3,396.0 437.3,383.0 465.0,367.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="437.3,351.0 465.0,367.0 437.3,383.0 409.5,367.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="409.5,380.0 437.3,396.0 437.3,383.0 409.5,367.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="465.0,380.0 437.3,396.0 437.3,383.0 465.0,367.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="437.3,351.0 465.0,367.0 437.3,383.0 409.5,367.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.839;0.870;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                          <polygon
                                            className="sl-sl-f"
                                            points="409.5,363.0 437.3,379.0 437.3,366.0 409.5,350.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="465.0,363.0 437.3,379.0 437.3,366.0 465.0,350.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="437.3,334.0 465.0,350.0 437.3,366.0 409.5,350.0"
                                          />
                                          <g opacity="0">
                                            <polygon
                                              className="sl-lf"
                                              points="409.5,363.0 437.3,379.0 437.3,366.0 409.5,350.0"
                                            />
                                            <polygon
                                              className="sl-lf2"
                                              points="465.0,363.0 437.3,379.0 437.3,366.0 465.0,350.0"
                                            />
                                            <polygon
                                              className="sl-lf3"
                                              points="437.3,334.0 465.0,350.0 437.3,366.0 409.5,350.0"
                                            />
                                            <animate
                                              attributeName="opacity"
                                              values="0;0;1;1;0"
                                              keyTimes="0.000;0.899;0.930;0.985;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                        </g>
                                        <circle
                                          className="sl-beacon"
                                          cx="437.3"
                                          cy="338.0"
                                          r="5"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.920;0.950;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(384.9 165.0)"
                                        >
                                          <rect
                                            x="-113.8"
                                            y="-15"
                                            width="227.6"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Campus bell · the day in periods
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(288.3 275.0)"
                                        >
                                          <rect
                                            x="-142.2"
                                            y="-15"
                                            width="284.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Teaching and support staff · side by
                                            side
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(407.3 305.0)"
                                        >
                                          <rect
                                            x="-132.7"
                                            y="-15"
                                            width="265.4"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Daily record · reviewed before
                                            payroll
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            01 · THE BELL RINGS
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Teaching and support, side by side.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.230;0.255;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#2878ff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#2878ff"
                                          >
                                            02 · PERIOD BY PERIOD
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Attendance fills in as the day
                                            moves.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.260;0.285;0.470;0.495;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            03 · ONE ABSENCE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Flagged, reviewed, not guessed.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.500;0.525;0.730;0.755;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            04 · THE DAY IS COMPLETE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            One record, ready for payroll.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.760;0.785;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.itsaas ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="An office floor with a door reader, a desk and a meeting area. A joiner is issued a credential, access nodes light up, then the credential is withdrawn at exit and the nodes go dark."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <path
                                          className="sl-lime-l"
                                          d="M99.5 294.0 L342.0 434.0"
                                          style={{
                                            opacity: `.4`,
                                          }}
                                        />
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="314.3,246.0 381.8,285.0 336.8,311.0 269.2,272.0"
                                          />
                                          <polygon
                                            className="sl-desk-f"
                                            points="276.2,272.0 336.8,307.0 336.8,293.0 276.2,258.0"
                                          />
                                          <polygon
                                            className="sl-desk-r"
                                            points="374.9,285.0 336.8,307.0 336.8,293.0 374.9,271.0"
                                          />
                                          <polygon
                                            className="sl-desk-t"
                                            points="314.3,236.0 374.9,271.0 336.8,293.0 276.2,258.0"
                                          />
                                          <polygon
                                            className="sl-desk-f"
                                            points="317.7,254.0 342.0,268.0 342.0,254.0 317.7,240.0"
                                          />
                                          <polygon
                                            className="sl-desk-r"
                                            points="350.7,263.0 342.0,268.0 342.0,254.0 350.7,249.0"
                                          />
                                          <polygon
                                            className="sl-desk-t"
                                            points="326.4,235.0 350.7,249.0 342.0,254.0 317.7,240.0"
                                          />
                                          <polygon
                                            className="sl-screen"
                                            points="319.5,249.0 340.3,261.0 340.3,247.0 319.5,235.0"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="421.7,304.0 496.1,347.0 433.8,383.0 359.3,340.0"
                                          />
                                          <polygon
                                            className="sl-bay"
                                            points="421.7,308.0 489.2,347.0 433.8,379.0 366.2,340.0"
                                          />
                                          <polygon
                                            className="sl-desk-t"
                                            points="441.6,343.5 436.0,345.8 429.4,346.8 422.7,346.4 416.5,344.8 411.7,342.0 408.8,338.4 408.2,334.5 410.0,330.7 413.9,327.5 419.4,325.2 426.0,324.2 432.8,324.6 439.0,326.2 443.8,329.0 446.7,332.6 447.2,336.5 445.5,340.3"
                                          />
                                          <path
                                            className="sl-post"
                                            d="M427.7 343.5 L427.7 335.5"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="193.0,230.0 210.4,240.0 175.7,260.0 158.4,250.0"
                                          />
                                          <path
                                            className="sl-post"
                                            d="M196.5 238.0 L196.5 202.0"
                                          />
                                          <path
                                            className="sl-post"
                                            d="M172.3 252.0 L172.3 216.0"
                                          />
                                          <path
                                            className="sl-post sl-al"
                                            d="M196.5 202.0 L172.3 216.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <circle
                                          className="sl-nd"
                                          cx="184.4"
                                          cy="209.0"
                                          r="5.5"
                                          fill="#2a3350"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="#2a3350;#2a3350;#d7ff5f;#d7ff5f;#ff6b4a;#ff6b4a;#2a3350;#2a3350"
                                            keyTimes="0.000;0.060;0.080;0.780;0.800;0.860;0.880;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                        <circle
                                          className="sl-nd"
                                          cx="325.5"
                                          cy="234.5"
                                          r="5.5"
                                          fill="#2a3350"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="#2a3350;#2a3350;#d7ff5f;#d7ff5f;#ff6b4a;#ff6b4a;#2a3350;#2a3350"
                                            keyTimes="0.000;0.240;0.260;0.740;0.760;0.820;0.840;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                        <circle
                                          className="sl-nd"
                                          cx="427.7"
                                          cy="313.5"
                                          r="5.5"
                                          fill="#2a3350"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="#2a3350;#2a3350;#d7ff5f;#d7ff5f;#ff6b4a;#ff6b4a;#2a3350;#2a3350"
                                            keyTimes="0.000;0.420;0.440;0.700;0.720;0.780;0.800;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="184.4"
                                          cy="245.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.080;0.080;0.170;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.080;0.080;0.170;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.080;0.080;0.170;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="184.4"
                                          cy="245.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#ff6b4a`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.800;0.800;0.890;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.800;0.800;0.890;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.800;0.800;0.890;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <g opacity="0">
                                          <g className="sl-worker">
                                            <ellipse
                                              className="sl-w-sh"
                                              cx="0"
                                              cy="0"
                                              rx="6"
                                              ry="3"
                                            />
                                            <circle
                                              className="sl-w-h"
                                              cx="0"
                                              cy="-12"
                                              r="4.5"
                                            />
                                            <path
                                              className="sl-w-b"
                                              d="M-5 -2 q5 -9 10 0"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.005;0.915;0.925;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.1378;0.1575;0.1575;0.3240;0.3240;0.5018;0.5018;0.8342;0.8491;1.0000;1.0000"
                                            keyTimes="0.0000;0.0500;0.0800;0.1400;0.2600;0.3200;0.4400;0.5000;0.6600;0.8000;0.9000;1.0000"
                                            path="M83.9 291.0 L168.8 242.0 L182.6 244.0 L182.6 244.0 L290.0 294.0 L290.0 294.0 L404.3 348.0 L404.3 348.0 L187.8 253.0 L180.9 245.0 L83.9 291.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#d7ff5f"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#d7ff5f;#d7ff5f;#d7ff5f;#d7ff5f;#ff6b4a;#ff6b4a"
                                                keyTimes="0.000;0.000;0.000;0.780;0.800;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.075;0.085;0.855;0.865;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.0000;0.2431;0.2431;0.5005;0.5005;0.9786;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.0800;0.1400;0.2600;0.3200;0.4400;0.5000;0.6600;0.8000;0.8600;1.0000"
                                            path="M182.6 204.0 L182.6 204.0 L290.0 258.0 L290.0 258.0 L404.3 314.0 L404.3 314.0 L187.8 219.0 L180.9 211.0 L180.9 211.0"
                                          />
                                        </g>
                                        <g opacity="1">
                                          <circle
                                            className="sl-tok"
                                            cx="0"
                                            cy="0"
                                            r="5"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0"
                                            keyTimes="0.000;0.005;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;1.0000"
                                            keyTimes="0.0000;1.0000"
                                            path="M99.5 292.0 L342.0 432.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <text
                                          className="sl-axl"
                                          x="99.5"
                                          y="308.0"
                                          textAnchor="middle"
                                        >
                                          JOINING
                                        </text>
                                        <text
                                          className="sl-axl"
                                          x="220.8"
                                          y="378.0"
                                          textAnchor="middle"
                                        >
                                          ACTIVE
                                        </text>
                                        <text
                                          className="sl-axl"
                                          x="342.0"
                                          y="448.0"
                                          textAnchor="middle"
                                        >
                                          EXIT
                                        </text>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(224.4 183.0)"
                                        >
                                          <rect
                                            x="-139.0"
                                            y="-15"
                                            width="278.0"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Door reader · the credential starts
                                            here
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(325.5 208.5)"
                                        >
                                          <rect
                                            x="-129.6"
                                            y="-15"
                                            width="259.1"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Workstation · access follows the
                                            role
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(427.7 281.5)"
                                        >
                                          <rect
                                            x="-123.2"
                                            y="-15"
                                            width="246.5"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Meeting area · scoped to the person
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            01 · JOINING
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            A credential is issued on day one.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.230;0.255;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#2878ff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#2878ff"
                                          >
                                            02 · ACTIVE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Access follows the role and the
                                            site.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.260;0.285;0.590;0.615;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#918aff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#918aff"
                                          >
                                            03 · MOVING ON
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            The person heads for the door.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.620;0.645;0.770;0.795;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            04 · EXIT
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            The credential is withdrawn. Access
                                            closes.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.800;0.825;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.hr ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="An HR desk with three trays. Exception cards arrive from an inbox, are sorted into Requested, stamped into Reviewed, and settle in Finalised until the desk is clear."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="154.9,254.0 196.5,278.0 163.6,297.0 122.0,273.0"
                                          />
                                          <polygon
                                            className="sl-sl-f"
                                            points="129.0,273.0 163.6,293.0 163.6,287.0 129.0,267.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="189.6,278.0 163.6,293.0 163.6,287.0 189.6,272.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="154.9,252.0 189.6,272.0 163.6,287.0 129.0,267.0"
                                          />
                                          <polygon
                                            className="sl-sl-f"
                                            points="132.4,267.0 163.6,285.0 163.6,280.0 132.4,262.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="186.1,272.0 163.6,285.0 163.6,280.0 186.1,267.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="154.9,249.0 186.1,267.0 163.6,280.0 132.4,262.0"
                                          />
                                        </g>
                                        <polygon
                                          className="sl-desk-f"
                                          points="165.3,320.0 361.0,433.0 361.0,419.0 165.3,306.0"
                                        />
                                        <polygon
                                          className="sl-desk-r"
                                          points="418.2,400.0 361.0,433.0 361.0,419.0 418.2,386.0"
                                        />
                                        <polygon
                                          className="sl-desk-t"
                                          points="222.5,273.0 418.2,386.0 361.0,419.0 165.3,306.0"
                                        />
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="221.6,286.5 275.3,317.5 238.9,338.5 185.2,307.5"
                                          />
                                          <polygon
                                            className="sl-tray"
                                            points="220.8,290.0 269.2,318.0 239.8,335.0 191.3,307.0"
                                            style={{
                                              stroke: `#ff6b4a`,
                                            }}
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="191.3,307.0 239.8,335.0 239.8,325.0 191.3,297.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="269.2,318.0 239.8,335.0 239.8,325.0 269.2,308.0"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="282.2,321.5 335.9,352.5 299.6,373.5 245.9,342.5"
                                          />
                                          <polygon
                                            className="sl-tray"
                                            points="281.4,325.0 329.9,353.0 300.4,370.0 251.9,342.0"
                                            style={{
                                              stroke: `#918aff`,
                                            }}
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="251.9,342.0 300.4,370.0 300.4,360.0 251.9,332.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="329.9,353.0 300.4,370.0 300.4,360.0 329.9,343.0"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-4">
                                          <polygon
                                            className="sl-hit"
                                            points="341.1,355.5 394.8,386.5 358.4,407.5 304.8,376.5"
                                          />
                                          <polygon
                                            className="sl-tray"
                                            points="340.3,359.0 388.8,387.0 359.3,404.0 310.8,376.0"
                                            style={{
                                              stroke: `#d7ff5f`,
                                            }}
                                          />
                                          <polygon
                                            className="sl-fa"
                                            points="310.8,376.0 359.3,404.0 359.3,394.0 310.8,366.0"
                                          />
                                          <polygon
                                            className="sl-fb"
                                            points="388.8,387.0 359.3,404.0 359.3,394.0 388.8,377.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <g transform="translate(322.9 303.0)">
                                          <g>
                                            <path
                                              className="sl-post"
                                              d="M0 0 L0 -18"
                                            />
                                            <ellipse
                                              cx="0"
                                              cy="-20"
                                              rx="6"
                                              ry="3"
                                              className="sl-rev-h"
                                            />
                                            <rect
                                              x="-8"
                                              y="-4"
                                              width="16"
                                              height="6"
                                              rx="2"
                                              className="sl-stamp-h"
                                            />
                                            <animateTransform
                                              attributeName="transform"
                                              type="translate"
                                              values="0 0;0 0;0 8;0 0;0 8;0 0;0 8;0 0;0 0"
                                              keyTimes="0;.38;.41;.44;.47;.50;.53;.56;1"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </g>
                                        </g>
                                        <ellipse
                                          className="sl-stamp"
                                          cx="290.9"
                                          cy="343.5"
                                          rx="30"
                                          ry="15"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.95;0;0;0.95;0;0;0.95;0;0"
                                            keyTimes="0.000;0.400;0.420;0.460;0.470;0.500;0.520;0.530;0.560;0.600;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="rx"
                                            values="10;10;34;44;10;34;44;10;34;44;44"
                                            keyTimes="0.000;0.400;0.420;0.460;0.470;0.500;0.520;0.530;0.560;0.600;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="5;5;17;22;5;17;22;5;17;22;22"
                                            keyTimes="0.000;0.400;0.420;0.460;0.470;0.500;0.520;0.530;0.560;0.600;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-3.5,-4.6 13.2,5.0 3.5,10.6 -13.2,1.0"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-3.5,-7.6 13.2,2.0 3.5,7.6 -13.2,-2.0"
                                              fill="#ff6b4a"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#ff6b4a;#ff6b4a;#ff6b4a;#ff6b4a;#918aff;#918aff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.000;0.000;0.360;0.380;0.620;0.640;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.015;0.025;0.935;0.945;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.1617;0.4117;0.4117;0.5235;0.7088;0.7088;0.8180;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.0200;0.0800;0.1400;0.3500;0.3750;0.4000;0.6100;0.6350;0.6600;0.9200;1.0000"
                                            path="M159.3 257.5 L201.7 243.0 L238.1 302.0 L238.1 302.0 L268.4 295.5 L298.7 337.0 L298.7 337.0 L328.1 330.0 L357.6 371.0 L357.6 371.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-3.5,-4.6 13.2,5.0 3.5,10.6 -13.2,1.0"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-3.5,-7.6 13.2,2.0 3.5,7.6 -13.2,-2.0"
                                              fill="#ff6b4a"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#ff6b4a;#ff6b4a;#ff6b4a;#ff6b4a;#918aff;#918aff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.000;0.000;0.420;0.440;0.680;0.700;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.095;0.105;0.935;0.945;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.1615;0.4126;0.4126;0.5242;0.7093;0.7093;0.8182;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.1000;0.1600;0.2200;0.4100;0.4350;0.4600;0.6700;0.6950;0.7200;0.9200;1.0000"
                                            path="M159.3 257.5 L201.7 243.0 L229.4 307.0 L229.4 307.0 L259.7 300.5 L290.0 342.0 L290.0 342.0 L319.5 335.0 L348.9 376.0 L348.9 376.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-3.5,-4.6 13.2,5.0 3.5,10.6 -13.2,1.0"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-3.5,-7.6 13.2,2.0 3.5,7.6 -13.2,-2.0"
                                              fill="#ff6b4a"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#ff6b4a;#ff6b4a;#ff6b4a;#ff6b4a;#918aff;#918aff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.000;0.000;0.480;0.500;0.740;0.760;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.175;0.185;0.935;0.945;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.1604;0.4165;0.4165;0.5274;0.7112;0.7112;0.8194;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.1800;0.2400;0.3000;0.4700;0.4950;0.5200;0.7300;0.7550;0.7800;0.9200;1.0000"
                                            path="M159.3 257.5 L201.7 243.0 L220.8 312.0 L220.8 312.0 L251.1 305.5 L281.4 347.0 L281.4 347.0 L310.8 340.0 L340.3 381.0 L340.3 381.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <g opacity="0">
                                          <path
                                            className="sl-lime-l"
                                            d="M222.5 273.0 L418.2 386.0 L361.0 419.0 L165.3 306.0 Z"
                                            fill="none"
                                            style={{
                                              strokeWidth: `3`,
                                            }}
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.820;0.840;0.965;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="292.6"
                                          cy="346.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;60;60"
                                            keyTimes="0.000;0.840;0.840;0.960;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;30.0;30.0"
                                            keyTimes="0.000;0.840;0.840;0.960;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.840;0.840;0.960;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(169.3 223.5)"
                                        >
                                          <rect
                                            x="-161.0"
                                            y="-15"
                                            width="322.1"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Exception inbox · missing punches,
                                            leave, swaps
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(230.3 276.5)"
                                        >
                                          <rect
                                            x="-120.1"
                                            y="-15"
                                            width="240.2"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Requested · waiting for a reviewer
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(290.9 295.5)"
                                        >
                                          <rect
                                            x="-120.1"
                                            y="-15"
                                            width="240.2"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Reviewed · a decision, not a guess
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-4"
                                          transform="translate(349.8 345.5)"
                                        >
                                          <rect
                                            x="-142.2"
                                            y="-15"
                                            width="284.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Finalised · ready for payroll
                                            preparation
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            01 · EXCEPTIONS ARRIVE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            A missing punch, a leave overlap, a
                                            swap.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.270;0.295;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#918aff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#918aff"
                                          >
                                            02 · SORTED FOR REVIEW
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Each lands in the right tray.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.300;0.325;0.520;0.545;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            03 · REVIEWED AND FINALISED
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            A decision, recorded.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.550;0.575;0.770;0.795;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            04 · A CLEAR DESK
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Every exception has an answer.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.800;0.825;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.admin ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="A site floor plan with three rooms. A credential opens the gate and the stores door, the workshop door stays locked, and withdrawing the credential locks every door in a ripple."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="303.9,236.0 503.1,351.0 503.1,337.0 303.9,222.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="506.5,349.0 503.1,351.0 503.1,337.0 506.5,335.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="307.4,220.0 506.5,335.0 503.1,337.0 303.9,222.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="362.8,428.0 366.2,430.0 366.2,416.0 362.8,414.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="503.1,351.0 366.2,430.0 366.2,416.0 503.1,337.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="499.6,335.0 503.1,337.0 366.2,416.0 362.8,414.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="250.2,267.0 253.7,269.0 253.7,255.0 250.2,253.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="307.4,238.0 253.7,269.0 253.7,255.0 307.4,224.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="303.9,222.0 307.4,224.0 253.7,255.0 250.2,253.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="167.1,315.0 170.5,317.0 170.5,303.0 167.1,301.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="225.9,285.0 170.5,317.0 170.5,303.0 225.9,271.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="222.5,269.0 225.9,271.0 170.5,303.0 167.1,301.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="374.9,307.0 378.4,309.0 378.4,295.0 374.9,293.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="404.3,294.0 378.4,309.0 378.4,295.0 404.3,280.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="400.9,278.0 404.3,280.0 378.4,295.0 374.9,293.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="264.1,371.0 267.5,373.0 267.5,359.0 264.1,357.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="361.0,319.0 267.5,373.0 267.5,359.0 361.0,305.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="357.6,303.0 361.0,305.0 267.5,359.0 264.1,357.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="335.1,334.0 366.2,352.0 366.2,338.0 335.1,320.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="369.7,350.0 366.2,352.0 366.2,338.0 369.7,336.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="338.5,318.0 369.7,336.0 366.2,338.0 335.1,320.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="385.3,363.0 430.3,389.0 430.3,375.0 385.3,349.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="433.8,387.0 430.3,389.0 430.3,375.0 433.8,373.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="388.8,347.0 433.8,373.0 430.3,375.0 385.3,349.0"
                                        />
                                        <polygon
                                          className="sl-wf"
                                          points="165.3,316.0 364.5,431.0 364.5,417.0 165.3,302.0"
                                        />
                                        <polygon
                                          className="sl-wr"
                                          points="368.0,429.0 364.5,431.0 364.5,417.0 368.0,415.0"
                                        />
                                        <polygon
                                          className="sl-wtop"
                                          points="168.8,300.0 368.0,415.0 364.5,417.0 165.3,302.0"
                                        />
                                        <polygon
                                          className="sl-room"
                                          points="307.4,238.0 400.9,292.0 265.8,370.0 172.3,316.0"
                                          fill="rgba(215,255,95,.0)"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="rgba(215,255,95,0);rgba(215,255,95,0);rgba(215,255,95,.16);rgba(215,255,95,.16);rgba(215,255,95,0);rgba(215,255,95,0)"
                                            keyTimes="0.000;0.100;0.140;0.740;0.800;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </polygon>
                                        <polygon
                                          className="sl-room"
                                          points="400.9,296.0 496.1,351.0 433.8,387.0 338.5,332.0"
                                          fill="rgba(215,255,95,.0)"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="rgba(215,255,95,0);rgba(215,255,95,0);rgba(215,255,95,.16);rgba(215,255,95,.16);rgba(215,255,95,0);rgba(215,255,95,0)"
                                            keyTimes="0.000;0.340;0.380;0.700;0.760;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </polygon>
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="248.5,262.0 262.3,270.0 227.7,290.0 213.8,282.0"
                                          />
                                          <path
                                            className="sl-post"
                                            d="M246.7 269.0 L246.7 235.0"
                                          />
                                          <path
                                            className="sl-post"
                                            d="M225.9 281.0 L225.9 247.0"
                                          />
                                          <path
                                            className="sl-post sl-al"
                                            d="M246.7 235.0 L225.9 247.0"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="371.4,305.0 381.8,311.0 364.5,321.0 354.1,315.0"
                                          />
                                          <circle
                                            className="sl-lamp-ring"
                                            cx="368.0"
                                            cy="291.0"
                                            r="9"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="373.2,348.0 392.2,359.0 381.8,365.0 362.8,354.0"
                                          />
                                          <circle
                                            className="sl-lamp-ring"
                                            cx="377.5"
                                            cy="334.5"
                                            r="9"
                                          />
                                        </g>
                                        <circle
                                          className="sl-lamp"
                                          cx="236.3"
                                          cy="235.0"
                                          r="5"
                                          fill="#ff6b4a"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="#ff6b4a;#ff6b4a;#d7ff5f;#d7ff5f;#ff6b4a;#ff6b4a"
                                            keyTimes="0.000;0.080;0.100;0.720;0.740;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                        <circle
                                          className="sl-lamp"
                                          cx="368.0"
                                          cy="291.0"
                                          r="5"
                                          fill="#ff6b4a"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="#ff6b4a;#ff6b4a;#d7ff5f;#d7ff5f;#ff6b4a;#ff6b4a"
                                            keyTimes="0.000;0.320;0.340;0.700;0.720;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                        <circle
                                          className="sl-lamp"
                                          cx="377.5"
                                          cy="334.5"
                                          r="5"
                                          fill="#ff6b4a"
                                        >
                                          <animate
                                            attributeName="fill"
                                            values="#ff6b4a;#ff6b4a;#ff6b4a;#ff6b4a;#ff6b4a;#ff6b4a"
                                            keyTimes="0.000;0.480;0.500;0.880;0.900;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </circle>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="236.3"
                                          cy="275.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#d7ff5f`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;34;34"
                                            keyTimes="0.000;0.100;0.100;0.190;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;17.0;17.0"
                                            keyTimes="0.000;0.100;0.100;0.190;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.100;0.100;0.190;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="377.5"
                                          cy="356.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#ff6b4a`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;30;30"
                                            keyTimes="0.000;0.520;0.520;0.610;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;15.0;15.0"
                                            keyTimes="0.000;0.520;0.520;0.610;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.520;0.520;0.610;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="377.5"
                                          cy="356.5"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#ff6b4a`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;30;30"
                                            keyTimes="0.000;0.760;0.760;0.880;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;15.0;15.0"
                                            keyTimes="0.000;0.760;0.760;0.880;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.760;0.760;0.880;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="368.0"
                                          cy="313.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#ff6b4a`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;30;30"
                                            keyTimes="0.000;0.790;0.790;0.910;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;15.0;15.0"
                                            keyTimes="0.000;0.790;0.790;0.910;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.790;0.790;0.910;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <ellipse
                                          className="sl-ripple"
                                          cx="236.3"
                                          cy="275.0"
                                          rx="6"
                                          ry="3"
                                          opacity="0"
                                          style={{
                                            stroke: `#ff6b4a`,
                                          }}
                                        >
                                          <animate
                                            attributeName="rx"
                                            values="6;6;6;30;30"
                                            keyTimes="0.000;0.820;0.820;0.940;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="3;3;3;15.0;15.0"
                                            keyTimes="0.000;0.820;0.820;0.940;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.9;0;0"
                                            keyTimes="0.000;0.820;0.820;0.940;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                        <g opacity="0">
                                          <g className="sl-worker">
                                            <ellipse
                                              className="sl-w-sh"
                                              cx="0"
                                              cy="0"
                                              rx="6"
                                              ry="3"
                                            />
                                            <circle
                                              className="sl-w-h"
                                              cx="0"
                                              cy="-12"
                                              r="4.5"
                                            />
                                            <path
                                              className="sl-w-b"
                                              d="M-5 -2 q5 -9 10 0"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.005;0.935;0.945;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.1637;0.2104;0.2104;0.3145;0.3987;0.4577;0.4577;0.4996;0.5164;0.5332;0.5555;0.7405;0.8363;1.0000;1.0000"
                                            keyTimes="0.0000;0.0700;0.1000;0.1600;0.2400;0.3000;0.3800;0.4400;0.4800;0.5200;0.5700;0.6400;0.7200;0.8200;0.9200;1.0000"
                                            path="M119.4 302.5 L217.3 270.0 L245.0 280.0 L245.0 280.0 L305.6 305.0 L358.4 309.5 L392.2 325.0 L392.2 325.0 L374.9 345.0 L381.8 353.0 L378.4 343.0 L383.6 330.0 L272.7 294.0 L217.3 270.0 L119.4 302.5"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <text
                                          className="sl-axl"
                                          x="377.5"
                                          y="316.5"
                                          textAnchor="middle"
                                          opacity="0"
                                        >
                                          NO ACCESS
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.520;0.530;0.610;0.620;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </text>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(276.3 215.0)"
                                        >
                                          <rect
                                            x="-148.4"
                                            y="-15"
                                            width="296.9"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Gate reader · access starts at the
                                            entrance
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(388.0 261.0)"
                                        >
                                          <rect
                                            x="-110.6"
                                            y="-15"
                                            width="221.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Stores door · open to this role
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(377.5 306.5)"
                                        >
                                          <rect
                                            x="-117.0"
                                            y="-15"
                                            width="233.9"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Workshop door · not for this role
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            01 · ACCESS AT THE GATE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            The credential opens the entrance.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.270;0.295;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#2878ff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#2878ff"
                                          >
                                            02 · DOORS OPEN BY ROLE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Stores opens. The workshop does not.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.300;0.325;0.490;0.515;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            03 · NOT EVERY DOOR
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Access follows the person.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.520;0.545;0.690;0.715;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            04 · WITHDRAWN EVERYWHERE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            One change, every door.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.720;0.745;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.it ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="A technical blueprint. Reader events travel along wires through a glass boundary labelled Bubbl. One event is turned back, the permitted ones reach the HRMS."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="225.9,207.0 246.7,219.0 135.9,283.0 115.1,271.0"
                                          />
                                          <polygon
                                            className="sl-rd-f"
                                            points="212.1,219.0 225.9,227.0 225.9,209.0 212.1,201.0"
                                          />
                                          <polygon
                                            className="sl-rd-r"
                                            points="239.8,219.0 225.9,227.0 225.9,209.0 239.8,201.0"
                                          />
                                          <polygon
                                            className="sl-rd-t"
                                            points="225.9,193.0 239.8,201.0 225.9,209.0 212.1,201.0"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="225.9"
                                            cy="195.0"
                                            r="3.5"
                                          />
                                          <polygon
                                            className="sl-rd-f"
                                            points="167.1,245.0 180.9,253.0 180.9,235.0 167.1,227.0"
                                          />
                                          <polygon
                                            className="sl-rd-r"
                                            points="194.8,245.0 180.9,253.0 180.9,235.0 194.8,227.0"
                                          />
                                          <polygon
                                            className="sl-rd-t"
                                            points="180.9,219.0 194.8,227.0 180.9,235.0 167.1,227.0"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="180.9"
                                            cy="221.0"
                                            r="3.5"
                                          />
                                          <polygon
                                            className="sl-rd-f"
                                            points="122.0,271.0 135.9,279.0 135.9,261.0 122.0,253.0"
                                          />
                                          <polygon
                                            className="sl-rd-r"
                                            points="149.7,271.0 135.9,279.0 135.9,261.0 149.7,253.0"
                                          />
                                          <polygon
                                            className="sl-rd-t"
                                            points="135.9,245.0 149.7,253.0 135.9,261.0 122.0,253.0"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="135.9"
                                            cy="247.0"
                                            r="3.5"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="340.3,281.0 378.4,303.0 281.4,359.0 243.3,337.0"
                                          />
                                          <polygon
                                            className="sl-membrane"
                                            points="340.3,285.0 250.2,337.0 250.2,277.0 340.3,225.0"
                                          />
                                          <polygon
                                            className="sl-bay"
                                            points="340.3,285.0 371.4,303.0 281.4,355.0 250.2,337.0"
                                          />
                                          <path
                                            className="sl-post sl-al"
                                            d="M340.3 285.0 L340.3 225.0"
                                          />
                                          <path
                                            className="sl-post sl-al"
                                            d="M250.2 337.0 L250.2 277.0"
                                          />
                                          <path
                                            className="sl-post sl-al"
                                            d="M340.3 225.0 L250.2 277.0"
                                          />
                                        </g>
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="421.7,360.0 466.7,386.0 425.1,410.0 380.1,384.0"
                                          />
                                          <polygon
                                            className="sl-sl-f"
                                            points="387.0,384.0 425.1,406.0 425.1,390.0 387.0,368.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="459.8,386.0 425.1,406.0 425.1,390.0 459.8,370.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="421.7,348.0 459.8,370.0 425.1,390.0 387.0,368.0"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="390.5"
                                            cy="378.0"
                                            r="3"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.600;0.620;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </circle>
                                          <polygon
                                            className="sl-sl-f"
                                            points="387.0,364.0 425.1,386.0 425.1,370.0 387.0,348.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="459.8,366.0 425.1,386.0 425.1,370.0 459.8,350.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="421.7,328.0 459.8,350.0 425.1,370.0 387.0,348.0"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="390.5"
                                            cy="358.0"
                                            r="3"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.670;0.690;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </circle>
                                          <polygon
                                            className="sl-sl-f"
                                            points="387.0,344.0 425.1,366.0 425.1,350.0 387.0,328.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="459.8,346.0 425.1,366.0 425.1,350.0 459.8,330.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="421.7,308.0 459.8,330.0 425.1,350.0 387.0,328.0"
                                          />
                                          <circle
                                            className="sl-nd"
                                            cx="390.5"
                                            cy="338.0"
                                            r="3"
                                            fill="#2a3350"
                                          >
                                            <animate
                                              attributeName="fill"
                                              values="#2a3350;#2a3350;#d7ff5f;#d7ff5f"
                                              keyTimes="0.000;0.740;0.760;1.000"
                                              dur="14s"
                                              repeatCount="indefinite"
                                            />
                                          </circle>
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <path
                                          className="sl-track"
                                          d="M234.6 223.0 L340.3 284.0 L305.6 304.0"
                                        />
                                        <path
                                          className="sl-track"
                                          d="M189.6 249.0 L295.2 310.0"
                                        />
                                        <path
                                          className="sl-track"
                                          d="M144.5 275.0 L250.2 336.0 L284.8 316.0"
                                        />
                                        <path
                                          className="sl-track"
                                          d="M326.4 328.0 L404.3 373.0"
                                        />
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.4,-2.2 9.0,4.4 2.4,8.2 -9.0,1.6"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.4,-5.2 9.0,1.4 2.4,5.2 -9.0,-1.4"
                                              fill="#2878ff"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#2878ff;#2878ff;#2878ff;#2878ff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.320;0.340;0.380;0.400;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.075;0.085;0.735;0.745;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.4067;0.5400;0.5800;0.7000;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.0800;0.2000;0.2600;0.3400;0.5200;0.6400;0.7200;1.0000"
                                            path="M234.6 214.0 L340.3 275.0 L305.6 295.0 L295.2 301.0 L326.4 319.0 L404.3 364.0 L404.3 364.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.4,-2.2 9.0,4.4 2.4,8.2 -9.0,1.6"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.4,-5.2 9.0,1.4 2.4,5.2 -9.0,-1.4"
                                              fill="#2878ff"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#2878ff;#2878ff;#ff6b4a;#ff6b4a"
                                                keyTimes="0.000;0.360;0.380;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.135;0.145;0.515;0.525;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.5000;0.5000;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.1400;0.3400;0.4000;0.4600;0.5000;1.0000"
                                            path="M189.6 240.0 L291.8 299.0 L291.8 299.0 L189.6 240.0 L189.6 240.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.4,-2.2 9.0,4.4 2.4,8.2 -9.0,1.6"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.4,-5.2 9.0,1.4 2.4,5.2 -9.0,-1.4"
                                              fill="#2878ff"
                                            >
                                              <animate
                                                attributeName="fill"
                                                values="#2878ff;#2878ff;#2878ff;#2878ff;#d7ff5f;#d7ff5f"
                                                keyTimes="0.000;0.440;0.460;0.480;0.500;1.000"
                                                dur="14s"
                                                repeatCount="indefinite"
                                              />
                                            </polygon>
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.215;0.225;0.795;0.805;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;0.4067;0.5400;0.5800;0.7000;1.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.2200;0.3200;0.3800;0.4600;0.5800;0.7000;0.7800;1.0000"
                                            path="M144.5 266.0 L250.2 327.0 L284.8 307.0 L295.2 301.0 L326.4 319.0 L404.3 364.0 L404.3 364.0"
                                          />
                                        </g>
                                        <ellipse
                                          className="sl-stamp"
                                          cx="295.2"
                                          cy="301.0"
                                          rx="20"
                                          ry="10"
                                          opacity="0"
                                        >
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;0.95;0;0;0.95;0;0"
                                            keyTimes="0.000;0.340;0.380;0.430;0.460;0.500;0.540;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="rx"
                                            values="8;8;22;28;8;22;28;28"
                                            keyTimes="0.000;0.340;0.380;0.430;0.460;0.500;0.540;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animate
                                            attributeName="ry"
                                            values="4;4;11;14;4;11;14;14"
                                            keyTimes="0.000;0.340;0.380;0.430;0.460;0.500;0.540;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </ellipse>
                                      </g>
                                      <g className="sl-ly sl-ly3">
                                        <text
                                          className="sl-axl"
                                          x="113.4"
                                          y="296.0"
                                          textAnchor="middle"
                                        >
                                          READERS
                                        </text>
                                        <text
                                          className="sl-axl"
                                          x="243.3"
                                          y="371.0"
                                          textAnchor="middle"
                                        >
                                          BUBBL
                                        </text>
                                        <text
                                          className="sl-axl"
                                          x="381.8"
                                          y="421.0"
                                          textAnchor="middle"
                                        >
                                          YOUR HRMS
                                        </text>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(200.9 195.0)"
                                        >
                                          <rect
                                            x="-88.6"
                                            y="-15"
                                            width="177.2"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Readers · events flow in
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(310.8 236.0)"
                                        >
                                          <rect
                                            x="-139.0"
                                            y="-15"
                                            width="278.0"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Bubbl · the boundary decides what
                                            passes
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(403.4 311.0)"
                                        >
                                          <rect
                                            x="-117.0"
                                            y="-15"
                                            width="233.9"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Your HRMS · reviewed records only
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#2878ff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#2878ff"
                                          >
                                            01 · READERS SEND EVENTS
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Compatibility is reviewed up front.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.250;0.275;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            02 · THE BOUNDARY
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Bubbl checks every event.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.280;0.305;0.490;0.515;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ff6b4a"
                                          >
                                            03 · ONLY WHAT IS PERMITTED
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Anything else turns back.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.520;0.545;0.730;0.755;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            04 · REVIEWED RECORDS
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            They reach your HRMS.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.760;0.785;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                {t.sc.finance ? (
                                  <>
                                    <svg
                                      className="sl-plant-svg sl-scn"
                                      viewBox="40 200 540 350"
                                      role="img"
                                      aria-label="Three pairs of columns on a ledger floor, each with a ghosted baseline and a pilot column that builds up as attendance records fall in. Each pilot figure is tagged observed, estimated or unverified. Illustrative placeholders only."
                                    >
                                      <g className="sl-ly sl-ly1">
                                        <path
                                          className="sl-fl-side2"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 10)"
                                        />
                                        <path
                                          className="sl-fl-side"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                          transform="translate(0 5)"
                                        />
                                        <path
                                          className="sl-fl-top"
                                          d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M279.6 190.0 L89.1 300.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M314.3 210.0 L123.8 320.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M348.9 230.0 L158.4 340.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M383.6 250.0 L193.0 360.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M418.2 270.0 L227.7 380.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M452.8 290.0 L262.3 400.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M487.5 310.0 L297.0 420.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M522.1 330.0 L331.6 440.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M210.4 190.0 L522.1 370.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M175.7 210.0 L487.5 390.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M141.1 230.0 L452.8 410.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M106.4 250.0 L418.2 430.0"
                                        />
                                        <path
                                          className="sl-grid"
                                          d="M71.8 270.0 L383.6 450.0"
                                        />
                                        <polygon
                                          className="sl-ghost-f"
                                          points="210.4,250.0 239.8,267.0 239.8,209.0 210.4,192.0"
                                        />
                                        <polygon
                                          className="sl-ghost-r"
                                          points="269.2,250.0 239.8,267.0 239.8,209.0 269.2,192.0"
                                        />
                                        <polygon
                                          className="sl-ghost-t"
                                          points="239.8,175.0 269.2,192.0 239.8,209.0 210.4,192.0"
                                        />
                                        <g className="sl-hot sl-hot-1">
                                          <polygon
                                            className="sl-hit"
                                            points="239.8,229.0 276.2,250.0 193.0,298.0 156.7,277.0"
                                          />
                                          <polygon
                                            className="sl-ghost-f"
                                            points="210.4,250.0 239.8,267.0 239.8,209.0 210.4,192.0"
                                          />
                                          <polygon
                                            className="sl-ghost-r"
                                            points="269.2,250.0 239.8,267.0 239.8,209.0 269.2,192.0"
                                          />
                                          <polygon
                                            className="sl-ghost-t"
                                            points="239.8,175.0 269.2,192.0 239.8,209.0 210.4,192.0"
                                          />
                                          <polygon
                                            className="sl-outl-f"
                                            points="163.6,277.0 193.0,294.0 193.0,242.0 163.6,225.0"
                                          />
                                          <polygon
                                            className="sl-outl-r"
                                            points="222.5,277.0 193.0,294.0 193.0,242.0 222.5,225.0"
                                          />
                                          <polygon
                                            className="sl-outl-t"
                                            points="193.0,208.0 222.5,225.0 193.0,242.0 163.6,225.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="163.6,277.0 193.0,294.0 193.0,278.7 163.6,261.7"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="222.5,277.0 193.0,294.0 193.0,278.7 222.5,261.7"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="193.0,244.7 222.5,261.7 193.0,278.7 163.6,261.7"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="163.6,277.0 193.0,294.0 193.0,278.7 163.6,261.7"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="222.5,277.0 193.0,294.0 193.0,278.7 222.5,261.7"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="193.0,244.7 222.5,261.7 193.0,278.7 163.6,261.7"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.200;0.220;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="163.6,259.7 193.0,276.7 193.0,261.3 163.6,244.3"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="222.5,259.7 193.0,276.7 193.0,261.3 222.5,244.3"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="193.0,227.3 222.5,244.3 193.0,261.3 163.6,244.3"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="163.6,259.7 193.0,276.7 193.0,261.3 163.6,244.3"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="222.5,259.7 193.0,276.7 193.0,261.3 222.5,244.3"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="193.0,227.3 222.5,244.3 193.0,261.3 163.6,244.3"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.235;0.255;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="163.6,242.3 193.0,259.3 193.0,244.0 163.6,227.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="222.5,242.3 193.0,259.3 193.0,244.0 222.5,227.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="193.0,210.0 222.5,227.0 193.0,244.0 163.6,227.0"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="163.6,242.3 193.0,259.3 193.0,244.0 163.6,227.0"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="222.5,242.3 193.0,259.3 193.0,244.0 222.5,227.0"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="193.0,210.0 222.5,227.0 193.0,244.0 163.6,227.0"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.270;0.290;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <polygon
                                          className="sl-ghost-f"
                                          points="297.0,300.0 326.4,317.0 326.4,271.0 297.0,254.0"
                                        />
                                        <polygon
                                          className="sl-ghost-r"
                                          points="355.8,300.0 326.4,317.0 326.4,271.0 355.8,254.0"
                                        />
                                        <polygon
                                          className="sl-ghost-t"
                                          points="326.4,237.0 355.8,254.0 326.4,271.0 297.0,254.0"
                                        />
                                        <g className="sl-hot sl-hot-2">
                                          <polygon
                                            className="sl-hit"
                                            points="326.4,279.0 362.8,300.0 279.6,348.0 243.3,327.0"
                                          />
                                          <polygon
                                            className="sl-ghost-f"
                                            points="297.0,300.0 326.4,317.0 326.4,271.0 297.0,254.0"
                                          />
                                          <polygon
                                            className="sl-ghost-r"
                                            points="355.8,300.0 326.4,317.0 326.4,271.0 355.8,254.0"
                                          />
                                          <polygon
                                            className="sl-ghost-t"
                                            points="326.4,237.0 355.8,254.0 326.4,271.0 297.0,254.0"
                                          />
                                          <polygon
                                            className="sl-outl-f"
                                            points="250.2,327.0 279.6,344.0 279.6,282.0 250.2,265.0"
                                          />
                                          <polygon
                                            className="sl-outl-r"
                                            points="309.1,327.0 279.6,344.0 279.6,282.0 309.1,265.0"
                                          />
                                          <polygon
                                            className="sl-outl-t"
                                            points="279.6,248.0 309.1,265.0 279.6,282.0 250.2,265.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="250.2,327.0 279.6,344.0 279.6,325.3 250.2,308.3"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="309.1,327.0 279.6,344.0 279.6,325.3 309.1,308.3"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="279.6,291.3 309.1,308.3 279.6,325.3 250.2,308.3"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="250.2,327.0 279.6,344.0 279.6,325.3 250.2,308.3"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="309.1,327.0 279.6,344.0 279.6,325.3 309.1,308.3"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="279.6,291.3 309.1,308.3 279.6,325.3 250.2,308.3"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.310;0.330;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="250.2,306.3 279.6,323.3 279.6,304.7 250.2,287.7"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="309.1,306.3 279.6,323.3 279.6,304.7 309.1,287.7"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="279.6,270.7 309.1,287.7 279.6,304.7 250.2,287.7"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="250.2,306.3 279.6,323.3 279.6,304.7 250.2,287.7"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="309.1,306.3 279.6,323.3 279.6,304.7 309.1,287.7"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="279.6,270.7 309.1,287.7 279.6,304.7 250.2,287.7"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.345;0.365;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="250.2,285.7 279.6,302.7 279.6,284.0 250.2,267.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="309.1,285.7 279.6,302.7 279.6,284.0 309.1,267.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="279.6,250.0 309.1,267.0 279.6,284.0 250.2,267.0"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="250.2,285.7 279.6,302.7 279.6,284.0 250.2,267.0"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="309.1,285.7 279.6,302.7 279.6,284.0 309.1,267.0"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="279.6,250.0 309.1,267.0 279.6,284.0 250.2,267.0"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.380;0.400;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <polygon
                                          className="sl-ghost-f"
                                          points="383.6,350.0 413.0,367.0 413.0,315.0 383.6,298.0"
                                        />
                                        <polygon
                                          className="sl-ghost-r"
                                          points="442.4,350.0 413.0,367.0 413.0,315.0 442.4,298.0"
                                        />
                                        <polygon
                                          className="sl-ghost-t"
                                          points="413.0,281.0 442.4,298.0 413.0,315.0 383.6,298.0"
                                        />
                                        <g className="sl-hot sl-hot-3">
                                          <polygon
                                            className="sl-hit"
                                            points="413.0,329.0 449.4,350.0 366.2,398.0 329.9,377.0"
                                          />
                                          <polygon
                                            className="sl-ghost-f"
                                            points="383.6,350.0 413.0,367.0 413.0,315.0 383.6,298.0"
                                          />
                                          <polygon
                                            className="sl-ghost-r"
                                            points="442.4,350.0 413.0,367.0 413.0,315.0 442.4,298.0"
                                          />
                                          <polygon
                                            className="sl-ghost-t"
                                            points="413.0,281.0 442.4,298.0 413.0,315.0 383.6,298.0"
                                          />
                                          <polygon
                                            className="sl-outl-f"
                                            points="336.8,377.0 366.2,394.0 366.2,354.0 336.8,337.0"
                                          />
                                          <polygon
                                            className="sl-outl-r"
                                            points="395.7,377.0 366.2,394.0 366.2,354.0 395.7,337.0"
                                          />
                                          <polygon
                                            className="sl-outl-t"
                                            points="366.2,320.0 395.7,337.0 366.2,354.0 336.8,337.0"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="336.8,377.0 366.2,394.0 366.2,382.7 336.8,365.7"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="395.7,377.0 366.2,394.0 366.2,382.7 395.7,365.7"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="366.2,348.7 395.7,365.7 366.2,382.7 336.8,365.7"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="336.8,377.0 366.2,394.0 366.2,382.7 336.8,365.7"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="395.7,377.0 366.2,394.0 366.2,382.7 395.7,365.7"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="366.2,348.7 395.7,365.7 366.2,382.7 336.8,365.7"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.420;0.440;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="336.8,363.7 366.2,380.7 366.2,369.3 336.8,352.3"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="395.7,363.7 366.2,380.7 366.2,369.3 395.7,352.3"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="366.2,335.3 395.7,352.3 366.2,369.3 336.8,352.3"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="336.8,363.7 366.2,380.7 366.2,369.3 336.8,352.3"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="395.7,363.7 366.2,380.7 366.2,369.3 395.7,352.3"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="366.2,335.3 395.7,352.3 366.2,369.3 336.8,352.3"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.455;0.475;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <polygon
                                            className="sl-sl-f"
                                            points="336.8,350.3 366.2,367.3 366.2,356.0 336.8,339.0"
                                          />
                                          <polygon
                                            className="sl-sl-r"
                                            points="395.7,350.3 366.2,367.3 366.2,356.0 395.7,339.0"
                                          />
                                          <polygon
                                            className="sl-sl-t"
                                            points="366.2,322.0 395.7,339.0 366.2,356.0 336.8,339.0"
                                          />
                                          <polygon
                                            className="sl-lf"
                                            points="336.8,350.3 366.2,367.3 366.2,356.0 336.8,339.0"
                                          />
                                          <polygon
                                            className="sl-lf2"
                                            points="395.7,350.3 366.2,367.3 366.2,356.0 395.7,339.0"
                                          />
                                          <polygon
                                            className="sl-lf3"
                                            points="366.2,322.0 395.7,339.0 366.2,356.0 336.8,339.0"
                                          />
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0"
                                            keyTimes="0.000;0.490;0.510;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-ly sl-ly2">
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.125;0.135;0.200;0.210;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.1300;0.2000;1.0000"
                                            path="M193.0 157.0 L193.0 257.7"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.160;0.170;0.235;0.245;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.1650;0.2350;1.0000"
                                            path="M193.0 157.0 L193.0 240.3"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.195;0.205;0.270;0.280;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.2000;0.2700;1.0000"
                                            path="M193.0 157.0 L193.0 223.0"
                                          />
                                        </g>
                                        <g
                                          opacity="0"
                                          transform="translate(193.0 199.0)"
                                        >
                                          <rect
                                            x="-33.8"
                                            y="-11"
                                            width="67.6"
                                            height="22"
                                            rx="11"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-tagt"
                                            x="0"
                                            y="4"
                                            textAnchor="middle"
                                          >
                                            Observed
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.780;0.800;0.965;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <text
                                          className="sl-axl"
                                          x="164.5"
                                          y="307.5"
                                          textAnchor="middle"
                                        >
                                          REVIEW TIME
                                        </text>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.235;0.245;0.310;0.320;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.2400;0.3100;1.0000"
                                            path="M279.6 207.0 L279.6 304.3"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.270;0.280;0.345;0.355;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.2750;0.3450;1.0000"
                                            path="M279.6 207.0 L279.6 283.7"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.305;0.315;0.380;0.390;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.3100;0.3800;1.0000"
                                            path="M279.6 207.0 L279.6 263.0"
                                          />
                                        </g>
                                        <g
                                          opacity="0"
                                          transform="translate(279.6 239.0)"
                                        >
                                          <rect
                                            x="-36.9"
                                            y="-11"
                                            width="73.8"
                                            height="22"
                                            rx="11"
                                            fill="#ffd27a"
                                          />
                                          <text
                                            className="sl-tagt"
                                            x="0"
                                            y="4"
                                            textAnchor="middle"
                                          >
                                            Estimated
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.820;0.840;0.965;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <text
                                          className="sl-axl"
                                          x="251.1"
                                          y="357.5"
                                          textAnchor="middle"
                                        >
                                          CORRECTIONS
                                        </text>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.345;0.355;0.420;0.430;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.3500;0.4200;1.0000"
                                            path="M366.2 257.0 L366.2 361.7"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.380;0.390;0.455;0.465;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.3850;0.4550;1.0000"
                                            path="M366.2 257.0 L366.2 348.3"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <g className="sl-card">
                                            <polygon
                                              className="sl-card-s"
                                              points="-2.6,-2.7 9.9,4.5 2.6,8.7 -9.9,1.5"
                                            />
                                            <polygon
                                              className="sl-card-t"
                                              points="-2.6,-5.7 9.9,1.5 2.6,5.7 -9.9,-1.5"
                                              fill="#2878ff"
                                            />
                                          </g>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.415;0.425;0.490;0.500;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                          <animateMotion
                                            dur="14s"
                                            repeatCount="indefinite"
                                            calcMode="linear"
                                            keyPoints="0.0000;0.0000;1.0000;1.0000"
                                            keyTimes="0.0000;0.4200;0.4900;1.0000"
                                            path="M366.2 257.0 L366.2 335.0"
                                          />
                                        </g>
                                        <g
                                          opacity="0"
                                          transform="translate(366.2 311.0)"
                                        >
                                          <rect
                                            x="-40.0"
                                            y="-11"
                                            width="80.0"
                                            height="22"
                                            rx="11"
                                            fill="#ff6b4a"
                                          />
                                          <text
                                            className="sl-tagt"
                                            x="0"
                                            y="4"
                                            textAnchor="middle"
                                          >
                                            Unverified
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.860;0.880;0.965;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <text
                                          className="sl-axl"
                                          x="337.7"
                                          y="407.5"
                                          textAnchor="middle"
                                        >
                                          DISCREPANCIES
                                        </text>
                                        <g opacity="0">
                                          <text
                                            className="sl-axl"
                                            x="254.5"
                                            y="175.5"
                                            textAnchor="middle"
                                          >
                                            [BASELINE]
                                          </text>
                                          <text
                                            className="sl-axl"
                                            x="341.1"
                                            y="237.5"
                                            textAnchor="middle"
                                          >
                                            [BASELINE]
                                          </text>
                                          <text
                                            className="sl-axl"
                                            x="427.7"
                                            y="281.5"
                                            textAnchor="middle"
                                          >
                                            [BASELINE]
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.040;0.070;0.955;0.985;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                      <g className="sl-tips">
                                        <g
                                          className="sl-tip sl-tip-1"
                                          transform="translate(193.0 181.0)"
                                        >
                                          <rect
                                            x="-110.6"
                                            y="-15"
                                            width="221.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Review time · baseline vs pilot
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-2"
                                          transform="translate(279.6 227.0)"
                                        >
                                          <rect
                                            x="-110.6"
                                            y="-15"
                                            width="221.3"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Corrections · baseline vs pilot
                                          </text>
                                        </g>
                                        <g
                                          className="sl-tip sl-tip-3"
                                          transform="translate(366.2 291.0)"
                                        >
                                          <rect
                                            x="-117.0"
                                            y="-15"
                                            width="233.9"
                                            height="30"
                                            rx="15"
                                          />
                                          <text
                                            x="0"
                                            y="4.5"
                                            textAnchor="middle"
                                          >
                                            Discrepancies · placeholders only
                                          </text>
                                        </g>
                                      </g>
                                      <g className="sl-scap">
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#9ea1ad"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#9ea1ad"
                                          >
                                            01 · START WITH A BASELINE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Your own numbers, measured first.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;1;1;0;0"
                                            keyTimes="0.000;0.020;0.190;0.215;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#2878ff"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#2878ff"
                                          >
                                            02 · RUN THE PILOT
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Attendance flows into payroll
                                            inputs.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.220;0.245;0.570;0.595;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#d7ff5f"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#d7ff5f"
                                          >
                                            03 · COMPARE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Baseline and pilot, side by side.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.600;0.625;0.770;0.795;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                        <g opacity="0">
                                          <circle
                                            cx="62"
                                            cy="509"
                                            r="4"
                                            fill="#ffd27a"
                                          />
                                          <text
                                            className="sl-cp-l"
                                            x="74"
                                            y="513"
                                            fill="#ffd27a"
                                          >
                                            04 · LABEL EVERY FIGURE
                                          </text>
                                          <text
                                            className="sl-cp-t"
                                            x="62"
                                            y="536"
                                          >
                                            Observed, estimated or unverified.
                                          </text>
                                          <animate
                                            attributeName="opacity"
                                            values="0;0;1;1;0;0"
                                            keyTimes="0.000;0.800;0.825;0.970;0.995;1.000"
                                            dur="14s"
                                            repeatCount="indefinite"
                                          />
                                        </g>
                                      </g>
                                    </svg>
                                  </>
                                ) : null}
                                <div
                                  className="sl-shiftpills"
                                  role="group"
                                  aria-label="Chapters"
                                >
                                  {(t.chBtns || []).map((e, t) => (
                                    <>
                                      <button
                                        className="sl-chp"
                                        onClick={e.pick}
                                      >
                                        {e.l}
                                      </button>
                                    </>
                                  ))}
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.plant ? (
                            <>
                              <div
                                className={N(`plant ` + t.plantCls)}
                                style={{
                                  position: `absolute`,
                                  inset: `0`,
                                }}
                              >
                                <div className="sl-aura" />
                                <div className="sl-ring sl-ring-1" />
                                <div className="sl-ring sl-ring-2" />
                                <svg
                                  className="sl-plant-svg"
                                  viewBox="40 200 540 290"
                                  role="img"
                                  aria-label="An isometric plant. Attendance records travel along a conveyor from the gate reader. One flagged record is diverted to a review bay, then rejoins the line and fills a payroll-ready ledger."
                                >
                                  <g className="sl-ly sl-ly1">
                                    <path
                                      className="sl-fl-side2"
                                      d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                      transform="translate(0 10)"
                                    />
                                    <path
                                      className="sl-fl-side"
                                      d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                      transform="translate(0 5)"
                                    />
                                    <path
                                      className="sl-fl-top"
                                      d="M203.4 194.0Q245.0 170.0 286.6 194.0L515.2 326.0Q556.8 350.0 515.2 374.0L407.8 436.0Q366.2 460.0 324.6 436.0L96.1 304.0Q54.5 280.0 96.1 256.0Z"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M279.6 190.0 L89.1 300.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M314.3 210.0 L123.8 320.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M348.9 230.0 L158.4 340.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M383.6 250.0 L193.0 360.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M418.2 270.0 L227.7 380.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M452.8 290.0 L262.3 400.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M487.5 310.0 L297.0 420.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M522.1 330.0 L331.6 440.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M210.4 190.0 L522.1 370.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M175.7 210.0 L487.5 390.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M141.1 230.0 L452.8 410.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M106.4 250.0 L418.2 430.0"
                                    />
                                    <path
                                      className="sl-grid"
                                      d="M71.8 270.0 L383.6 450.0"
                                    />
                                    <path
                                      className="sl-walk"
                                      d="M83.9 291.0 L170.5 241.0"
                                    />
                                    <g className="sl-hot sl-hot-plant">
                                      <polygon
                                        className="sl-hit"
                                        points="324.7,220.0 504.8,324.0 442.4,360.0 262.3,256.0"
                                      />
                                      <polygon
                                        className="sl-wall-f"
                                        points="269.2,256.0 442.4,356.0 442.4,296.0 269.2,196.0"
                                      />
                                      <polygon
                                        className="sl-wall-r"
                                        points="496.1,325.0 442.4,356.0 442.4,296.0 496.1,265.0"
                                      />
                                      <polygon
                                        className="sl-wall-top"
                                        points="322.9,165.0 496.1,265.0 442.4,296.0 269.2,196.0"
                                      />
                                      <polygon
                                        className="sl-slope"
                                        points="322.9,165.0 269.2,196.0 327.0,209.3 380.7,178.3"
                                      />
                                      <polygon
                                        className="sl-gable"
                                        points="269.2,196.0 327.0,229.3 327.0,209.3"
                                      />
                                      <polygon
                                        className="sl-glaze"
                                        points="380.7,198.3 327.0,229.3 327.0,209.3 380.7,178.3"
                                      />
                                      <polygon
                                        className="sl-slope"
                                        points="380.7,198.3 327.0,229.3 384.7,242.7 438.4,211.7"
                                      />
                                      <polygon
                                        className="sl-gable"
                                        points="327.0,229.3 384.7,262.7 384.7,242.7"
                                      />
                                      <polygon
                                        className="sl-glaze"
                                        points="438.4,231.7 384.7,262.7 384.7,242.7 438.4,211.7"
                                      />
                                      <polygon
                                        className="sl-slope"
                                        points="438.4,231.7 384.7,262.7 442.4,276.0 496.1,245.0"
                                      />
                                      <polygon
                                        className="sl-gable"
                                        points="384.7,262.7 442.4,296.0 442.4,276.0"
                                      />
                                      <polygon
                                        className="sl-glaze"
                                        points="496.1,265.0 442.4,296.0 442.4,276.0 496.1,245.0"
                                      />
                                      <g className="sl-win-day">
                                        <polygon
                                          className=""
                                          points="279.6,242.0 297.0,252.0 297.0,230.0 279.6,220.0"
                                        />
                                        <polygon
                                          className=""
                                          points="306.5,257.5 323.8,267.5 323.8,245.5 306.5,235.5"
                                        />
                                        <polygon
                                          className=""
                                          points="333.3,273.0 350.7,283.0 350.7,261.0 333.3,251.0"
                                        />
                                        <polygon
                                          className=""
                                          points="360.2,288.5 377.5,298.5 377.5,276.5 360.2,266.5"
                                        />
                                        <polygon
                                          className=""
                                          points="387.0,304.0 404.3,314.0 404.3,292.0 387.0,282.0"
                                        />
                                        <polygon
                                          className=""
                                          points="413.9,319.5 431.2,329.5 431.2,307.5 413.9,297.5"
                                        />
                                        <polygon
                                          className=""
                                          points="380.7,198.3 327.0,229.3 327.0,209.3 380.7,178.3"
                                        />
                                        <polygon
                                          className=""
                                          points="438.4,231.7 384.7,262.7 384.7,242.7 438.4,211.7"
                                        />
                                        <polygon
                                          className=""
                                          points="496.1,265.0 442.4,296.0 442.4,276.0 496.1,245.0"
                                        />
                                      </g>
                                      <g className="sl-win-night">
                                        <polygon
                                          className=""
                                          points="279.6,242.0 297.0,252.0 297.0,230.0 279.6,220.0"
                                        />
                                        <polygon
                                          className=""
                                          points="306.5,257.5 323.8,267.5 323.8,245.5 306.5,235.5"
                                        />
                                        <polygon
                                          className=""
                                          points="333.3,273.0 350.7,283.0 350.7,261.0 333.3,251.0"
                                        />
                                        <polygon
                                          className=""
                                          points="360.2,288.5 377.5,298.5 377.5,276.5 360.2,266.5"
                                        />
                                        <polygon
                                          className=""
                                          points="387.0,304.0 404.3,314.0 404.3,292.0 387.0,282.0"
                                        />
                                        <polygon
                                          className=""
                                          points="413.9,319.5 431.2,329.5 431.2,307.5 413.9,297.5"
                                        />
                                        <polygon
                                          className=""
                                          points="380.7,198.3 327.0,229.3 327.0,209.3 380.7,178.3"
                                        />
                                        <polygon
                                          className=""
                                          points="438.4,231.7 384.7,262.7 384.7,242.7 438.4,211.7"
                                        />
                                        <polygon
                                          className=""
                                          points="496.1,265.0 442.4,296.0 442.4,276.0 496.1,245.0"
                                        />
                                      </g>
                                      <path
                                        className="sl-lime-l"
                                        d="M269.2 248.0 L442.4 348.0"
                                      />
                                    </g>
                                  </g>
                                  <g className="sl-ly sl-ly2">
                                    <g className="sl-hot sl-hot-belt">
                                      <polygon
                                        className="sl-hit"
                                        points="176.6,221.5 438.1,372.5 419.1,383.5 157.5,232.5"
                                      />
                                      <polygon
                                        className="sl-belt-f"
                                        points="157.5,232.5 419.1,383.5 419.1,391.5 157.5,240.5"
                                      />
                                      <polygon
                                        className="sl-belt-top"
                                        points="176.6,221.5 438.1,372.5 419.1,383.5 157.5,232.5"
                                      />
                                      <path
                                        className="sl-belt-run"
                                        d="M167.1 227.0 L428.6 378.0"
                                      />
                                      <path
                                        className="sl-tick"
                                        d="M183.5 255.5 L183.5 247.5"
                                      />
                                      <path
                                        className="sl-tick"
                                        d="M230.3 282.5 L230.3 274.5"
                                      />
                                      <path
                                        className="sl-tick"
                                        d="M277.0 309.5 L277.0 301.5"
                                      />
                                      <path
                                        className="sl-tick"
                                        d="M323.8 336.5 L323.8 328.5"
                                      />
                                      <path
                                        className="sl-tick"
                                        d="M370.6 363.5 L370.6 355.5"
                                      />
                                      <path
                                        className="sl-tick"
                                        d="M417.3 390.5 L417.3 382.5"
                                      />
                                    </g>
                                    <path
                                      className="sl-track"
                                      d="M305.6 318.0 L278.8 337.5"
                                    />
                                    <circle
                                      className="sl-switch"
                                      cx="305.6"
                                      cy="318.0"
                                      r="4.5"
                                    >
                                      <animate
                                        attributeName="fill"
                                        values="#2878ff;#2878ff;#ff6b4a;#ff6b4a;#2878ff;#2878ff"
                                        keyTimes="0;.28;.31;.42;.46;1"
                                        dur="14s"
                                        repeatCount="indefinite"
                                      />
                                    </circle>
                                    <g className="sl-hot sl-hot-bay">
                                      <polygon
                                        className="sl-hit"
                                        points="260.6,329.0 300.4,352.0 257.1,377.0 217.3,354.0"
                                      />
                                      <polygon
                                        className="sl-bay"
                                        points="260.6,326.0 300.4,349.0 257.1,374.0 217.3,351.0"
                                      />
                                      <polygon
                                        className="sl-desk-f"
                                        points="236.3,354.0 251.9,363.0 251.9,353.0 236.3,344.0"
                                      />
                                      <polygon
                                        className="sl-desk-r"
                                        points="264.1,356.0 251.9,363.0 251.9,353.0 264.1,346.0"
                                      />
                                      <polygon
                                        className="sl-desk-t"
                                        points="248.5,337.0 264.1,346.0 251.9,353.0 236.3,344.0"
                                      />
                                      <polygon
                                        className="sl-screen"
                                        points="250.2,338.0 262.3,345.0 262.3,333.0 250.2,326.0"
                                      />
                                      <g className="sl-rev">
                                        <circle
                                          cx="266.6"
                                          cy="328.5"
                                          r="5.5"
                                          className="sl-rev-h"
                                        />
                                        <path
                                          className="sl-rev-b"
                                          d="M260.6 337.5 q6 -9 12 0"
                                        />
                                      </g>
                                    </g>
                                    <ellipse
                                      className="sl-stamp"
                                      cx="271.8"
                                      cy="342.5"
                                      rx="30"
                                      ry="15"
                                    >
                                      <animate
                                        attributeName="opacity"
                                        values="0;0;.95;0;0"
                                        keyTimes="0;.5;.56;.66;1"
                                        dur="14s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="rx"
                                        values="10;10;36;44;44"
                                        keyTimes="0;.5;.56;.66;1"
                                        dur="14s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="ry"
                                        values="5;5;18;22;22"
                                        keyTimes="0;.5;.56;.66;1"
                                        dur="14s"
                                        repeatCount="indefinite"
                                      />
                                    </ellipse>
                                    <ellipse
                                      className="sl-ripple"
                                      cx="184.4"
                                      cy="245.0"
                                      rx="6"
                                      ry="3"
                                      opacity="0"
                                    >
                                      <animate
                                        attributeName="rx"
                                        values="6;6;40;40"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="0s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="ry"
                                        values="3;3;20;20"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="0s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;.9;0;0"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="0s"
                                        repeatCount="indefinite"
                                      />
                                    </ellipse>
                                    <ellipse
                                      className="sl-ripple"
                                      cx="184.4"
                                      cy="245.0"
                                      rx="6"
                                      ry="3"
                                      opacity="0"
                                    >
                                      <animate
                                        attributeName="rx"
                                        values="6;6;40;40"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-3.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="ry"
                                        values="3;3;20;20"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-3.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;.9;0;0"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-3.5s"
                                        repeatCount="indefinite"
                                      />
                                    </ellipse>
                                    <ellipse
                                      className="sl-ripple"
                                      cx="184.4"
                                      cy="245.0"
                                      rx="6"
                                      ry="3"
                                      opacity="0"
                                    >
                                      <animate
                                        attributeName="rx"
                                        values="6;6;40;40"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-7s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="ry"
                                        values="3;3;20;20"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-7s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;.9;0;0"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-7s"
                                        repeatCount="indefinite"
                                      />
                                    </ellipse>
                                    <ellipse
                                      className="sl-ripple"
                                      cx="184.4"
                                      cy="245.0"
                                      rx="6"
                                      ry="3"
                                      opacity="0"
                                    >
                                      <animate
                                        attributeName="rx"
                                        values="6;6;40;40"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-10.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="ry"
                                        values="3;3;20;20"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-10.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;.9;0;0"
                                        keyTimes="0;.02;.1;1"
                                        dur="14s"
                                        begin="-10.5s"
                                        repeatCount="indefinite"
                                      />
                                    </ellipse>
                                    <g className="sl-worker">
                                      <ellipse
                                        className="sl-w-sh"
                                        cx="0"
                                        cy="0"
                                        rx="6"
                                        ry="3"
                                      />
                                      <circle
                                        className="sl-w-h"
                                        cx="0"
                                        cy="-12"
                                        r="4.5"
                                      />
                                      <path
                                        className="sl-w-b"
                                        d="M-5 -2 q5 -9 10 0"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.01;.06;.07;1"
                                        dur="14s"
                                        begin="-1.0s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="-1.0s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0;1;1"
                                        keyTimes="0;.07;1"
                                        path="M83.9 291.0 L170.5 241.0 L182.6 244.0"
                                      />
                                    </g>
                                    <g className="sl-worker">
                                      <ellipse
                                        className="sl-w-sh"
                                        cx="0"
                                        cy="0"
                                        rx="6"
                                        ry="3"
                                      />
                                      <circle
                                        className="sl-w-h"
                                        cx="0"
                                        cy="-12"
                                        r="4.5"
                                      />
                                      <path
                                        className="sl-w-b"
                                        d="M-5 -2 q5 -9 10 0"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.01;.06;.07;1"
                                        dur="14s"
                                        begin="-4.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="-4.5s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0;1;1"
                                        keyTimes="0;.07;1"
                                        path="M83.9 291.0 L170.5 241.0 L182.6 244.0"
                                      />
                                    </g>
                                    <g className="sl-worker">
                                      <ellipse
                                        className="sl-w-sh"
                                        cx="0"
                                        cy="0"
                                        rx="6"
                                        ry="3"
                                      />
                                      <circle
                                        className="sl-w-h"
                                        cx="0"
                                        cy="-12"
                                        r="4.5"
                                      />
                                      <path
                                        className="sl-w-b"
                                        d="M-5 -2 q5 -9 10 0"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.01;.06;.07;1"
                                        dur="14s"
                                        begin="-8.0s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="-8.0s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0;1;1"
                                        keyTimes="0;.07;1"
                                        path="M83.9 291.0 L170.5 241.0 L182.6 244.0"
                                      />
                                    </g>
                                    <g className="sl-worker">
                                      <ellipse
                                        className="sl-w-sh"
                                        cx="0"
                                        cy="0"
                                        rx="6"
                                        ry="3"
                                      />
                                      <circle
                                        className="sl-w-h"
                                        cx="0"
                                        cy="-12"
                                        r="4.5"
                                      />
                                      <path
                                        className="sl-w-b"
                                        d="M-5 -2 q5 -9 10 0"
                                      />
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.01;.06;.07;1"
                                        dur="14s"
                                        begin="-11.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="-11.5s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0;1;1"
                                        keyTimes="0;.07;1"
                                        path="M83.9 291.0 L170.5 241.0 L182.6 244.0"
                                      />
                                    </g>
                                    <g className="sl-card sl-exc">
                                      <polygon
                                        className="sl-card-s"
                                        points="-4.3,-6.5 16.5,5.5 4.3,12.5 -16.5,0.5"
                                      />
                                      <polygon
                                        className="sl-card-t"
                                        points="-4.3,-9.5 16.5,2.5 4.3,9.5 -16.5,-2.5"
                                      >
                                        <animate
                                          attributeName="fill"
                                          values="#2878ff;#2878ff;#ff6b4a;#ff6b4a;#918aff;#d7ff5f;#d7ff5f"
                                          keyTimes="0;.28;.31;.56;.6;.66;1"
                                          dur="14s"
                                          begin="0s"
                                          repeatCount="indefinite"
                                        />
                                      </polygon>
                                      <g>
                                        <circle
                                          className="sl-badge"
                                          cx="0"
                                          cy="-17"
                                          r="7"
                                        />
                                        <text
                                          className="sl-badge-t"
                                          x="0"
                                          y="-13.5"
                                          textAnchor="middle"
                                        >
                                          !
                                        </text>
                                        <animate
                                          attributeName="opacity"
                                          values="0;0;1;1;0;0"
                                          keyTimes="0;.29;.32;.55;.58;1"
                                          dur="14s"
                                          begin="0s"
                                          repeatCount="indefinite"
                                        />
                                      </g>
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.02;.9;.95;1"
                                        dur="14s"
                                        begin="0s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="0s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0.0000;0.0000;0.4140;0.5532;0.5532;0.7649;1.0000;1.0000"
                                        keyTimes="0;.02;.30;.40;.60;.70;.90;1"
                                        path="M180.9 231.0 L315.1 308.5 L271.8 337.5 L350.7 329.0 L426.9 373.0"
                                      />
                                    </g>
                                    <g className="sl-card">
                                      <polygon
                                        className="sl-card-s"
                                        points="-4.3,-6.5 16.5,5.5 4.3,12.5 -16.5,0.5"
                                      />
                                      <polygon
                                        className="sl-card-t"
                                        points="-4.3,-9.5 16.5,2.5 4.3,9.5 -16.5,-2.5"
                                      >
                                        <animate
                                          attributeName="fill"
                                          values="#2878ff;#2878ff;#d7ff5f;#d7ff5f"
                                          keyTimes="0;.74;.8;1"
                                          dur="14s"
                                          begin="-3.5s"
                                          repeatCount="indefinite"
                                        />
                                      </polygon>
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.02;.88;.93;1"
                                        dur="14s"
                                        begin="-3.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="-3.5s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0;0;1;1"
                                        keyTimes="0;.02;.88;1"
                                        path="M180.9 231.0 L426.9 373.0"
                                      />
                                    </g>
                                    <g className="sl-card">
                                      <polygon
                                        className="sl-card-s"
                                        points="-4.3,-6.5 16.5,5.5 4.3,12.5 -16.5,0.5"
                                      />
                                      <polygon
                                        className="sl-card-t"
                                        points="-4.3,-9.5 16.5,2.5 4.3,9.5 -16.5,-2.5"
                                      >
                                        <animate
                                          attributeName="fill"
                                          values="#2878ff;#2878ff;#d7ff5f;#d7ff5f"
                                          keyTimes="0;.74;.8;1"
                                          dur="14s"
                                          begin="-7s"
                                          repeatCount="indefinite"
                                        />
                                      </polygon>
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.02;.88;.93;1"
                                        dur="14s"
                                        begin="-7s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="-7s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0;0;1;1"
                                        keyTimes="0;.02;.88;1"
                                        path="M180.9 231.0 L426.9 373.0"
                                      />
                                    </g>
                                    <g className="sl-card">
                                      <polygon
                                        className="sl-card-s"
                                        points="-4.3,-6.5 16.5,5.5 4.3,12.5 -16.5,0.5"
                                      />
                                      <polygon
                                        className="sl-card-t"
                                        points="-4.3,-9.5 16.5,2.5 4.3,9.5 -16.5,-2.5"
                                      >
                                        <animate
                                          attributeName="fill"
                                          values="#2878ff;#2878ff;#d7ff5f;#d7ff5f"
                                          keyTimes="0;.74;.8;1"
                                          dur="14s"
                                          begin="-10.5s"
                                          repeatCount="indefinite"
                                        />
                                      </polygon>
                                      <animate
                                        attributeName="opacity"
                                        values="0;1;1;0;0"
                                        keyTimes="0;.02;.88;.93;1"
                                        dur="14s"
                                        begin="-10.5s"
                                        repeatCount="indefinite"
                                      />
                                      <animateMotion
                                        dur="14s"
                                        begin="-10.5s"
                                        repeatCount="indefinite"
                                        calcMode="linear"
                                        keyPoints="0;0;1;1"
                                        keyTimes="0;.02;.88;1"
                                        path="M180.9 231.0 L426.9 373.0"
                                      />
                                    </g>
                                  </g>
                                  <g className="sl-ly sl-ly3">
                                    <g className="sl-hot sl-hot-gate">
                                      <polygon
                                        className="sl-hit"
                                        points="193.0,230.0 210.4,240.0 175.7,260.0 158.4,250.0"
                                      />
                                      <path
                                        className="sl-post"
                                        d="M196.5 238.0 L196.5 202.0"
                                      />
                                      <path
                                        className="sl-post"
                                        d="M172.3 252.0 L172.3 216.0"
                                      />
                                      <path
                                        className="sl-post sl-al"
                                        d="M196.5 202.0 L172.3 216.0"
                                      />
                                      <polygon
                                        className="sl-rd-f"
                                        points="166.2,231.5 173.1,235.5 173.1,224.5 166.2,220.5"
                                      />
                                      <polygon
                                        className="sl-rd-r"
                                        points="178.3,232.5 173.1,235.5 173.1,224.5 178.3,221.5"
                                      />
                                      <polygon
                                        className="sl-rd-t"
                                        points="171.4,217.5 178.3,221.5 173.1,224.5 166.2,220.5"
                                      />
                                      <circle
                                        className="sl-nd"
                                        cx="184.4"
                                        cy="209.0"
                                        r="4.5"
                                      />
                                    </g>
                                    <g className="sl-hot sl-hot-ledger">
                                      <polygon
                                        className="sl-hit"
                                        points="444.2,373.0 478.8,393.0 442.4,414.0 407.8,394.0"
                                      />
                                      <polygon
                                        className="sl-sl-f"
                                        points="414.7,394.0 442.4,410.0 442.4,397.0 414.7,381.0"
                                      />
                                      <polygon
                                        className="sl-sl-r"
                                        points="470.2,394.0 442.4,410.0 442.4,397.0 470.2,381.0"
                                      />
                                      <polygon
                                        className="sl-sl-t"
                                        points="442.4,365.0 470.2,381.0 442.4,397.0 414.7,381.0"
                                      />
                                      <g className="sl-slfill" opacity="0">
                                        <polygon
                                          className="sl-lf"
                                          points="414.7,394.0 442.4,410.0 442.4,397.0 414.7,381.0"
                                        />
                                        <polygon
                                          className="sl-lf2"
                                          points="470.2,394.0 442.4,410.0 442.4,397.0 470.2,381.0"
                                        />
                                        <polygon
                                          className="sl-lf3"
                                          points="442.4,365.0 470.2,381.0 442.4,397.0 414.7,381.0"
                                        />
                                        <animate
                                          attributeName="opacity"
                                          values="0;0;1;1;0"
                                          keyTimes="0;0.17;0.20;.985;1"
                                          dur="14s"
                                          repeatCount="indefinite"
                                        />
                                      </g>
                                      <polygon
                                        className="sl-sl-f"
                                        points="414.7,377.0 442.4,393.0 442.4,380.0 414.7,364.0"
                                      />
                                      <polygon
                                        className="sl-sl-r"
                                        points="470.2,377.0 442.4,393.0 442.4,380.0 470.2,364.0"
                                      />
                                      <polygon
                                        className="sl-sl-t"
                                        points="442.4,348.0 470.2,364.0 442.4,380.0 414.7,364.0"
                                      />
                                      <g className="sl-slfill" opacity="0">
                                        <polygon
                                          className="sl-lf"
                                          points="414.7,377.0 442.4,393.0 442.4,380.0 414.7,364.0"
                                        />
                                        <polygon
                                          className="sl-lf2"
                                          points="470.2,377.0 442.4,393.0 442.4,380.0 470.2,364.0"
                                        />
                                        <polygon
                                          className="sl-lf3"
                                          points="442.4,348.0 470.2,364.0 442.4,380.0 414.7,364.0"
                                        />
                                        <animate
                                          attributeName="opacity"
                                          values="0;0;1;1;0"
                                          keyTimes="0;0.42;0.45;.985;1"
                                          dur="14s"
                                          repeatCount="indefinite"
                                        />
                                      </g>
                                      <polygon
                                        className="sl-sl-f"
                                        points="414.7,360.0 442.4,376.0 442.4,363.0 414.7,347.0"
                                      />
                                      <polygon
                                        className="sl-sl-r"
                                        points="470.2,360.0 442.4,376.0 442.4,363.0 470.2,347.0"
                                      />
                                      <polygon
                                        className="sl-sl-t"
                                        points="442.4,331.0 470.2,347.0 442.4,363.0 414.7,347.0"
                                      />
                                      <g className="sl-slfill" opacity="0">
                                        <polygon
                                          className="sl-lf"
                                          points="414.7,360.0 442.4,376.0 442.4,363.0 414.7,347.0"
                                        />
                                        <polygon
                                          className="sl-lf2"
                                          points="470.2,360.0 442.4,376.0 442.4,363.0 470.2,347.0"
                                        />
                                        <polygon
                                          className="sl-lf3"
                                          points="442.4,331.0 470.2,347.0 442.4,363.0 414.7,347.0"
                                        />
                                        <animate
                                          attributeName="opacity"
                                          values="0;0;1;1;0"
                                          keyTimes="0;0.67;0.70;.985;1"
                                          dur="14s"
                                          repeatCount="indefinite"
                                        />
                                      </g>
                                      <polygon
                                        className="sl-sl-f"
                                        points="414.7,343.0 442.4,359.0 442.4,346.0 414.7,330.0"
                                      />
                                      <polygon
                                        className="sl-sl-r"
                                        points="470.2,343.0 442.4,359.0 442.4,346.0 470.2,330.0"
                                      />
                                      <polygon
                                        className="sl-sl-t"
                                        points="442.4,314.0 470.2,330.0 442.4,346.0 414.7,330.0"
                                      />
                                      <g className="sl-slfill" opacity="0">
                                        <polygon
                                          className="sl-lf"
                                          points="414.7,343.0 442.4,359.0 442.4,346.0 414.7,330.0"
                                        />
                                        <polygon
                                          className="sl-lf2"
                                          points="470.2,343.0 442.4,359.0 442.4,346.0 470.2,330.0"
                                        />
                                        <polygon
                                          className="sl-lf3"
                                          points="442.4,314.0 470.2,330.0 442.4,346.0 414.7,330.0"
                                        />
                                        <animate
                                          attributeName="opacity"
                                          values="0;0;1;1;0"
                                          keyTimes="0;0.92;0.95;.985;1"
                                          dur="14s"
                                          repeatCount="indefinite"
                                        />
                                      </g>
                                      <circle
                                        className="sl-beacon"
                                        cx="442.4"
                                        cy="318.0"
                                        r="5"
                                      >
                                        <animate
                                          attributeName="opacity"
                                          values="0;0;1;1;0"
                                          keyTimes="0;.91;.94;.985;1"
                                          dur="14s"
                                          repeatCount="indefinite"
                                        />
                                      </circle>
                                    </g>
                                  </g>
                                  <g className="sl-tips">
                                    <g
                                      className="sl-tip sl-tip-gate"
                                      transform="translate(222.4 183.0)"
                                    >
                                      <rect
                                        x="-139.0"
                                        y="-15"
                                        width="278.0"
                                        height="30"
                                        rx="15"
                                      />
                                      <text x="0" y="4.5" textAnchor="middle">
                                        Gate reader · every tap becomes a record
                                      </text>
                                    </g>
                                    <g
                                      className="sl-tip sl-tip-belt"
                                      transform="translate(271.0 249.0)"
                                    >
                                      <rect
                                        x="-157.9"
                                        y="-15"
                                        width="315.8"
                                        height="30"
                                        rx="15"
                                      />
                                      <text x="0" y="4.5" textAnchor="middle">
                                        Attendance record · matched to person
                                        and site
                                      </text>
                                    </g>
                                    <g
                                      className="sl-tip sl-tip-bay"
                                      transform="translate(235.9 316.5)"
                                    >
                                      <rect
                                        x="-151.6"
                                        y="-15"
                                        width="303.2"
                                        height="30"
                                        rx="15"
                                      />
                                      <text x="0" y="4.5" textAnchor="middle">
                                        Review bay · a reviewer decides, not a
                                        guess
                                      </text>
                                    </g>
                                    <g
                                      className="sl-tip sl-tip-ledger"
                                      transform="translate(412.4 282.0)"
                                    >
                                      <rect
                                        x="-148.4"
                                        y="-15"
                                        width="296.9"
                                        height="30"
                                        rx="15"
                                      />
                                      <text x="0" y="4.5" textAnchor="middle">
                                        Payroll preparation · reviewed records
                                        only
                                      </text>
                                    </g>
                                    <g
                                      className="sl-tip sl-tip-plant"
                                      transform="translate(392.2 173.0)"
                                    >
                                      <rect
                                        x="-126.4"
                                        y="-15"
                                        width="252.8"
                                        height="30"
                                        rx="15"
                                      />
                                      <text x="0" y="4.5" textAnchor="middle">
                                        One site · three shifts · one record
                                      </text>
                                    </g>
                                  </g>
                                </svg>
                                <div className="sl-caps" aria-hidden="true">
                                  <div className="sl-cap">
                                    <small>
                                      <i />
                                      01 · CAPTURE
                                    </small>
                                    <span>Every tap becomes a record.</span>
                                  </div>
                                  <div className="sl-cap">
                                    <small>
                                      <i />
                                      02 · EXCEPTION
                                    </small>
                                    <span>A missing out-punch is flagged.</span>
                                  </div>
                                  <div className="sl-cap">
                                    <small>
                                      <i />
                                      03 · REVIEW
                                    </small>
                                    <span>
                                      A reviewer decides, not a guess.
                                    </span>
                                  </div>
                                  <div className="sl-cap">
                                    <small>
                                      <i />
                                      04 · PAYROLL-READY
                                    </small>
                                    <span>Reviewed records move forward.</span>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.dial ? (
                            <>
                              <div className={N(`st-dial ` + t.dialCls)}>
                                <span className="sl-arc sl-a1" />
                                <span className="sl-arc sl-a2" />
                                <span className="sl-arc sl-a3" />
                                <i className="sl-dial-hand" />
                                <div className="sl-dial-core">
                                  <small>{t.dialInfo.k}</small>
                                  <strong>{t.dialInfo.t}</strong>
                                  <span>{t.dialInfo.s}</span>
                                </div>
                                {(t.dialBtns || []).map((e, t) => (
                                  <>
                                    <button
                                      className={N(`dial-btn ` + e.cls)}
                                      aria-pressed={e.on}
                                      onClick={e.pick}
                                    >
                                      {e.l}
                                    </button>
                                  </>
                                ))}
                              </div>
                            </>
                          ) : null}
                          {t.st.net ? (
                            <>
                              <div className="sl-st-net">
                                {(t.netSrc || []).map((e, t) => (
                                  <>
                                    <button
                                      className={N(`net-src ` + e.cls)}
                                      aria-pressed={e.on}
                                      onClick={e.pick}
                                      onMouseEnter={e.pick}
                                    >
                                      {e.l}
                                      <small>{e.s}</small>
                                    </button>
                                    <span
                                      className={N(`net-line ` + e.lcls)}
                                      aria-hidden="true"
                                    />
                                  </>
                                ))}
                                <div className="sl-net-hub">
                                  <small>REVIEW QUEUE</small>
                                  <strong>One view</strong>
                                  <span>{t.netInfo}</span>
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.roster ? (
                            <>
                              <div className="sl-st-roster">
                                <div className="sl-ro-grid">
                                  {(t.roCells || []).map((e, t) => (
                                    <>
                                      {e.isH ? (
                                        <>
                                          <span className="sl-ro-h">{e.t}</span>
                                        </>
                                      ) : null}
                                      {e.isR ? (
                                        <>
                                          <span className="sl-ro-r">{e.t}</span>
                                        </>
                                      ) : null}
                                      {e.isC ? (
                                        <>
                                          <button
                                            className={N(`ro-c ` + e.cls)}
                                            aria-label={e.aria}
                                            onClick={e.pick}
                                          >
                                            {e.t}
                                          </button>
                                        </>
                                      ) : null}
                                    </>
                                  ))}
                                </div>
                                <div className="sl-ro-sum">
                                  <span>{t.roLeft}</span>
                                  <span className="sl-lime">{t.roDone}</span>
                                </div>
                                <div className="sl-ro-bar">
                                  <i className={N(`ro-fill ` + t.roFill)} />
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.fan ? (
                            <>
                              <div className="sl-st-fan">
                                {(t.fanCards || []).map((e, t) => (
                                  <>
                                    <button
                                      className={N(`fcard ` + e.cls)}
                                      onClick={e.pick}
                                      aria-label={e.aria}
                                    >
                                      <span>
                                        <small>{e.k}</small>
                                        <strong>{e.t}</strong>
                                      </span>
                                      <span>
                                        <span className="sl-s">{e.s}</span>
                                        <i
                                          style={{
                                            width: `80%`,
                                          }}
                                        />
                                        <i
                                          style={{
                                            width: `55%`,
                                          }}
                                        />
                                      </span>
                                    </button>
                                  </>
                                ))}
                                <div className="sl-fan-rail" aria-hidden="true">
                                  {(t.fanRail || []).map((e, t) => (
                                    <>
                                      <i className={N(e.cls)} />
                                    </>
                                  ))}
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.lanes ? (
                            <>
                              <div className="sl-st-lanes">
                                <div className="sl-lane">
                                  <b>TEACHING STAFF</b>
                                  <div className="sl-lane-track">
                                    <span>
                                      Class attendance<em>Marked by period</em>
                                    </span>
                                    <span>
                                      Substitute cover
                                      <em>Routed for approval</em>
                                    </span>
                                    <span>
                                      Leave requests
                                      <em>Reviewed before payroll</em>
                                    </span>
                                    <span>
                                      Timetable changes
                                      <em>Reflected in the record</em>
                                    </span>
                                    <span>
                                      Class attendance<em>Marked by period</em>
                                    </span>
                                    <span>
                                      Substitute cover
                                      <em>Routed for approval</em>
                                    </span>
                                    <span>
                                      Leave requests
                                      <em>Reviewed before payroll</em>
                                    </span>
                                    <span>
                                      Timetable changes
                                      <em>Reflected in the record</em>
                                    </span>
                                  </div>
                                </div>
                                <div className="sl-lane sl-r">
                                  <b>SUPPORT STAFF</b>
                                  <div className="sl-lane-track">
                                    <span>
                                      Gate access<em>By role and shift</em>
                                    </span>
                                    <span>
                                      Lab and library access
                                      <em>Scoped to the person</em>
                                    </span>
                                    <span>
                                      Transport shifts
                                      <em>Captured at the depot</em>
                                    </span>
                                    <span>
                                      Facilities rounds<em>Recorded by site</em>
                                    </span>
                                    <span>
                                      Gate access<em>By role and shift</em>
                                    </span>
                                    <span>
                                      Lab and library access
                                      <em>Scoped to the person</em>
                                    </span>
                                    <span>
                                      Transport shifts
                                      <em>Captured at the depot</em>
                                    </span>
                                    <span>
                                      Facilities rounds<em>Recorded by site</em>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.ring ? (
                            <>
                              <div className="sl-st-orbit">
                                <span className="sl-orb-ring" />
                                <div className="sl-orb-cred">
                                  <img src={i} alt="" />
                                  <div>
                                    <small>{t.orbCred.k}</small>
                                    <strong>{t.orbCred.t}</strong>
                                  </div>
                                </div>
                                {(t.orbBtns || []).map((e, t) => (
                                  <>
                                    <button
                                      className={N(`orb-n ` + e.cls)}
                                      aria-pressed={e.on}
                                      onClick={e.pick}
                                    >
                                      {e.l}
                                    </button>
                                  </>
                                ))}
                                <p className="sl-orb-info">{t.orbInfo}</p>
                              </div>
                            </>
                          ) : null}
                          {t.st.inbox ? (
                            <>
                              <div className="sl-st-inbox">
                                {(t.ibRows || []).map((e, t) => (
                                  <>
                                    <button
                                      className={N(`ib-row ` + e.cls)}
                                      onClick={e.pick}
                                      aria-label={e.aria}
                                    >
                                      <span className="sl-av">{e.av}</span>
                                      <span>
                                        <strong>{e.t}</strong>
                                        <small>{e.s}</small>
                                      </span>
                                      <span className="sl-ib-pill">
                                        {e.state}
                                      </span>
                                    </button>
                                  </>
                                ))}
                                <div className="sl-ro-sum">
                                  <span>{t.ibSum}</span>
                                  <span className="sl-lime">
                                    Click a row to move it forward
                                  </span>
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.floor ? (
                            <>
                              <div>
                                <div className="sl-st-floor">
                                  {(t.rooms || []).map((e, t) => (
                                    <>
                                      <button
                                        className={N(`rm ` + e.cls)}
                                        aria-pressed={e.on}
                                        onClick={e.pick}
                                      >
                                        <small>{e.state}</small>
                                        <strong>{e.t}</strong>
                                      </button>
                                    </>
                                  ))}
                                </div>
                                <div className="sl-fl-ctl">
                                  <span
                                    className="sl-vtitle"
                                    style={{
                                      margin: `0`,
                                    }}
                                  >
                                    {t.floorInfo}
                                  </span>
                                  <button
                                    className="sl-fl-btn"
                                    onClick={t.credToggle}
                                  >
                                    {t.credLabel}
                                  </button>
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.st.boundary ? (
                            <>
                              <div className={N(`st-bound ` + t.bdCls)}>
                                <div className="sl-bd-row">
                                  <div className="sl-bd-box">
                                    <small>INPUT</small>Readers
                                  </div>
                                  <i className="sl-bd-ar" />
                                  <div className="sl-bd-box sl-bd-mid">
                                    <small>BUBBL</small>Credentials and access
                                  </div>
                                  <i className="sl-bd-ar sl-bd-ar2" />
                                  <div className="sl-bd-box sl-bd-end">
                                    <small>OUTPUT</small>Your HRMS
                                  </div>
                                </div>
                                <div
                                  className="sl-bd-tabs"
                                  role="group"
                                  aria-label="Questions"
                                >
                                  {(t.bdTabs || []).map((e, t) => (
                                    <>
                                      <button
                                        className={N(`bd-tab ` + e.cls)}
                                        aria-pressed={e.on}
                                        onClick={e.pick}
                                      >
                                        {e.l}
                                      </button>
                                    </>
                                  ))}
                                </div>
                                <p className="sl-bd-ans">{t.bdAns}</p>
                              </div>
                            </>
                          ) : null}
                          {t.st.compare ? (
                            <>
                              <div className="sl-st-cmp">
                                <div className="sl-cmp-l">
                                  <b>BASELINE</b>
                                  {(t.cmpRows || []).map((e, t) => (
                                    <>
                                      <div className="sl-cmp-r">
                                        <strong>{e.label}</strong>
                                        <em>{e.base}</em>
                                        <span />
                                      </div>
                                    </>
                                  ))}
                                </div>
                                <div className="sl-cmp-l sl-pilot">
                                  <b>PILOT</b>
                                  {(t.cmpRows || []).map((e, t) => (
                                    <>
                                      <div className="sl-cmp-r">
                                        <strong>{e.label}</strong>
                                        <em>{e.pilot}</em>
                                        <span
                                          className={N(`vtagpill ` + e.tcls)}
                                        >
                                          {e.tag}
                                        </span>
                                      </div>
                                    </>
                                  ))}
                                </div>
                                <input
                                  type="range"
                                  min="0"
                                  max="100"
                                  defaultValue="50"
                                  aria-label="Compare baseline with pilot"
                                  onInput={t.cmpInput}
                                  onChange={t.cmpInput}
                                />
                                <i className="sl-cmp-bar" />
                              </div>
                            </>
                          ) : null}
                          <p className="sl-stage-note">{t.stg.note}</p>
                        </div>
                      </div>
                    </div>
                  </section>
                  {t.m.whoStatement ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.who + ` sheet pin-who`)}
                        data-scene=""
                      >
                        <div className="sl-pin-in">
                          <div className="sl-container">
                            <h3 className="sl-who-h2">{t.p.whoH}</h3>
                            <p className="sl-stm" data-words="">
                              {(t.whoWords || []).map((e, t) => (
                                <>
                                  <span className="sl-wd">{e.t}</span>
                                </>
                              ))}
                            </p>
                            <div className="sl-chips sl-stm-meta">
                              {(t.audChips || []).map((e, t) => (
                                <>
                                  <span className="sl-chip">{e.l}</span>
                                </>
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.whoSplit ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.who + ` sheet who`)}
                        data-scene=""
                      >
                        <div className="sl-container sl-who-grid">
                          <div className="sl-rz">
                            <h2>{t.p.whoH}</h2>
                          </div>
                          <div>
                            <p className="sl-muted sl-rz">{t.p.whoB}</p>
                            <div className="sl-chips">
                              {(t.audChips || []).map((e, t) => (
                                <>
                                  <span className="sl-chip sl-rz">{e.l}</span>
                                </>
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.howPinned ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.how + ` sheet pin-how`)}
                        data-scene=""
                      >
                        <div
                          className="sl-pin-in"
                          style={{
                            overflow: `hidden`,
                          }}
                        >
                          <div className="sl-htrack">
                            <div className="sl-hhead">
                              <h2>{t.p.howH}</h2>
                              <p className="sl-muted">{t.p.howB}</p>
                            </div>
                            {(t.pains || []).map((e, t) => (
                              <>
                                <article className="sl-pain sl-tilt">
                                  <small>{e.n}</small>
                                  <h3>{e.t}</h3>
                                  {e.hasX ? (
                                    <>
                                      <p>{e.x}</p>
                                    </>
                                  ) : null}
                                </article>
                              </>
                            ))}
                          </div>
                          <span className="sl-pbar" aria-hidden="true" />
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.howConverge ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.how + ` sheet how`)}
                        data-scene=""
                      >
                        <div className="sl-container">
                          <div className="sl-how-head sl-rz">
                            <h2>{t.p.howH}</h2>
                            <p className="sl-muted">{t.p.howB}</p>
                          </div>
                          <div className="sl-cv-grid">
                            {(t.pains || []).map((e, t) => (
                              <>
                                <article className="sl-pain sl-tilt">
                                  <small>{e.n}</small>
                                  <h3>{e.t}</h3>
                                  {e.hasX ? (
                                    <>
                                      <p>{e.x}</p>
                                    </>
                                  ) : null}
                                </article>
                              </>
                            ))}
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.howStack ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.how + ` sheet how`)}
                        data-scene=""
                      >
                        <div className="sl-container sl-stk-grid">
                          <div className="sl-stk-head">
                            <h2>{t.p.howH}</h2>
                            <p className="sl-muted">{t.p.howB}</p>
                          </div>
                          <div className="sl-stk">
                            {(t.pains || []).map((e, t) => (
                              <>
                                <article className="sl-pain sl-tilt">
                                  <small>{e.n}</small>
                                  <h3>{e.t}</h3>
                                  {e.hasX ? (
                                    <>
                                      <p>{e.x}</p>
                                    </>
                                  ) : null}
                                </article>
                              </>
                            ))}
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.howRows ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.how + ` sheet how`)}
                        data-scene=""
                      >
                        <div className="sl-container">
                          <div className="sl-how-head sl-rz">
                            <h2>{t.p.howH}</h2>
                            <p className="sl-muted">{t.p.howB}</p>
                          </div>
                          <div className="sl-rows">
                            {(t.pains || []).map((e, t) => (
                              <>
                                <div className="sl-prow sl-rz">
                                  <small>{e.n}</small>
                                  <h3>{e.t}</h3>
                                  <p className="sl-muted">{e.x}</p>
                                </div>
                              </>
                            ))}
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  <section
                    className={N(`scene ` + t.t.fits + ` sheet pin-fits`)}
                    id="workflow"
                    data-scene=""
                    data-fits=""
                  >
                    <div className="sl-pin-in">
                      <div className="sl-container sl-fits-grid">
                        <div>
                          <h2>
                            {"Three moves. "}
                            <span className="sl-accent">One record.</span>
                          </h2>
                          <div>
                            {(t.fits || []).map((e, t) => (
                              <>
                                <button
                                  className={N(`fit ` + e.cls)}
                                  aria-pressed={e.on}
                                  onClick={e.pick}
                                  onMouseEnter={e.pick}
                                  onFocus={e.pick}
                                >
                                  <span className="sl-fit-n">{e.n}</span>
                                  <h3>{e.t}</h3>
                                  <p>{e.x}</p>
                                </button>
                              </>
                            ))}
                          </div>
                        </div>
                        <div
                          className="sl-vpanel"
                          role="group"
                          aria-label="Illustrative workflow"
                        >
                          <div className="sl-vhead">
                            <span className="sl-vtag">
                              Illustrative workflow
                            </span>
                          </div>
                          <p className="sl-vtitle">{t.v.title}</p>
                          {t.v.isFlow ? (
                            <>
                              <div
                                style={{
                                  display: `flex`,
                                  flexDirection: `column`,
                                  gap: `16px`,
                                }}
                              >
                                {(t.v.nodes || []).map((e, t) => (
                                  <>
                                    <div className={N(`vnode ` + e.cls)}>
                                      <small>{e.k}</small>
                                      <strong>{e.t}</strong>
                                      <span className="sl-s">{e.s}</span>
                                      {e.hasChips ? (
                                        <>
                                          <div className="sl-vchips">
                                            {(e.chips || []).map((e, t) => (
                                              <>
                                                <span>{e.c}</span>
                                              </>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                    <div
                                      className="sl-vconn"
                                      aria-hidden="true"
                                    >
                                      <i />
                                    </div>
                                  </>
                                ))}
                              </div>
                            </>
                          ) : null}
                          {t.v.isMerge ? (
                            <>
                              <div
                                style={{
                                  display: `flex`,
                                  flexDirection: `column`,
                                  gap: `12px`,
                                }}
                              >
                                <div className="sl-vgrid3">
                                  {(t.v.sources || []).map((e, t) => (
                                    <>
                                      <div className={N(`vnode ` + e.cls)}>
                                        <small>LOCATION</small>
                                        <strong>{e.t}</strong>
                                        <span className="sl-s">{e.s}</span>
                                      </div>
                                    </>
                                  ))}
                                </div>
                                <div className="sl-vconn" aria-hidden="true">
                                  <i />
                                </div>
                                <div className={N(`vnode ` + t.v.queue.cls)}>
                                  <small>{t.v.queue.k}</small>
                                  <strong>{t.v.queue.t}</strong>
                                  <span className="sl-s">{t.v.queue.s}</span>
                                </div>
                                <div className="sl-vconn" aria-hidden="true">
                                  <i />
                                </div>
                                <div className={N(`vnode ` + t.v.done.cls)}>
                                  <small>{t.v.done.k}</small>
                                  <strong>{t.v.done.t}</strong>
                                  <span className="sl-s">{t.v.done.s}</span>
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.v.isLanes ? (
                            <>
                              <div
                                style={{
                                  display: `flex`,
                                  flexDirection: `column`,
                                  gap: `14px`,
                                }}
                              >
                                {(t.v.lanes || []).map((e, t) => (
                                  <>
                                    <div className="sl-vlane">
                                      <b>{e.label}</b>
                                      <div className="sl-vgrid3">
                                        {(e.nodes || []).map((e, t) => (
                                          <>
                                            <div
                                              className={N(`vnode ` + e.cls)}
                                            >
                                              <strong>{e.t}</strong>
                                              <span className="sl-s">
                                                {e.s}
                                              </span>
                                            </div>
                                          </>
                                        ))}
                                      </div>
                                    </div>
                                  </>
                                ))}
                              </div>
                            </>
                          ) : null}
                          {t.v.isHub ? (
                            <>
                              <div
                                style={{
                                  display: `flex`,
                                  flexDirection: `column`,
                                  gap: `12px`,
                                }}
                              >
                                <div
                                  className="sl-vnode sl-is-on"
                                  style={{
                                    transform: `none`,
                                  }}
                                >
                                  <small>{t.v.center.k}</small>
                                  <strong>{t.v.center.t}</strong>
                                  <span className="sl-s">{t.v.center.s}</span>
                                </div>
                                <div className="sl-vconn" aria-hidden="true">
                                  <i />
                                </div>
                                <div className="sl-vgrid3">
                                  {(t.v.nodes || []).map((e, t) => (
                                    <>
                                      <div className={N(`vnode ` + e.cls)}>
                                        <small>{e.k}</small>
                                        <strong>{e.t}</strong>
                                        <span className="sl-s">{e.s}</span>
                                      </div>
                                    </>
                                  ))}
                                </div>
                              </div>
                            </>
                          ) : null}
                          {t.v.isCompare ? (
                            <>
                              <div
                                style={{
                                  display: `flex`,
                                  flexDirection: `column`,
                                  gap: `10px`,
                                }}
                              >
                                <div className="sl-vrow sl-vh">
                                  <span>MEASURE</span>
                                  <span>BASELINE</span>
                                  <span>PILOT</span>
                                  <span>STATUS</span>
                                </div>
                                {(t.v.rows || []).map((e, t) => (
                                  <>
                                    <div className={N(`vrow ` + e.cls)}>
                                      <strong>{e.label}</strong>
                                      <span>{e.base}</span>
                                      <span>{e.pilot}</span>
                                      <span className={N(`vtagpill ` + e.tcls)}>
                                        {e.tag}
                                      </span>
                                    </div>
                                  </>
                                ))}
                                <p className="sl-vnote">
                                  Placeholders only. Modelled savings are never
                                  shown as a customer result.
                                </p>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </section>
                  {t.m.valBig ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.value + ` sheet value`)}
                        data-scene=""
                      >
                        <div className="sl-container sl-value-grid sl-vbigw">
                          <div className="sl-rz">
                            <h2>{t.p.valH}</h2>
                            <div className="sl-meta">
                              <div>
                                <h4>Capabilities</h4>
                                <div className="sl-chips">
                                  {(t.caps || []).map((e, t) => (
                                    <>
                                      <span className="sl-chip">{e.l}</span>
                                    </>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h4>{t.p.relLabel}</h4>
                                <div className="sl-chips">
                                  {(t.related || []).map((e, t) => (
                                    <>
                                      <button className="sl-rel" onClick={e.go}>
                                        {e.l} <span aria-hidden="true">→</span>
                                      </button>
                                    </>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="sl-vals sl-vbig">
                            {(t.values || []).map((e, t) => (
                              <>
                                <div className="sl-val sl-rz">
                                  <b aria-hidden="true">{e.n}</b>
                                  <p>
                                    {e.hasWho ? (
                                      <>
                                        <strong>{e.who}</strong>{" "}
                                      </>
                                    ) : null}
                                    {e.x}
                                  </p>
                                </div>
                              </>
                            ))}
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.valTiles ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.value + ` sheet value`)}
                        data-scene=""
                      >
                        <div className="sl-container sl-vwrap">
                          <div className="sl-vtop sl-rz">
                            <div>
                              <h2>{t.p.valH}</h2>
                            </div>
                            <div className="sl-vmeta">
                              <div className="sl-meta">
                                <h4>Capabilities</h4>
                                <div className="sl-chips">
                                  {(t.caps || []).map((e, t) => (
                                    <>
                                      <span className="sl-chip">{e.l}</span>
                                    </>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="sl-vtiles">
                            {(t.values || []).map((e, t) => (
                              <>
                                <article className="sl-vtile sl-tilt sl-rz">
                                  <small>{e.n}</small>
                                  <div>
                                    {e.hasWho ? (
                                      <>
                                        <strong>{e.who}</strong>
                                      </>
                                    ) : null}
                                    <p>{e.x}</p>
                                  </div>
                                </article>
                              </>
                            ))}
                          </div>
                          <div className="sl-meta sl-rz">
                            <h4>{t.p.relLabel}</h4>
                            <div className="sl-chips">
                              {(t.related || []).map((e, t) => (
                                <>
                                  <button className="sl-rel" onClick={e.go}>
                                    {e.l} <span aria-hidden="true">→</span>
                                  </button>
                                </>
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.faqAcc ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.faq + ` sheet faq`)}
                        data-scene=""
                      >
                        <div className="sl-container sl-faq-grid">
                          <div className="sl-rz">
                            <h2>Common questions.</h2>
                          </div>
                          <div>
                            {(t.faqs || []).map((e, t) => (
                              <>
                                <div className="sl-faq-item">
                                  <button
                                    className="sl-faq-q"
                                    aria-expanded={e.open}
                                    onClick={e.toggle}
                                  >
                                    <span>{e.q}</span>
                                    <i aria-hidden="true">+</i>
                                  </button>
                                  {e.open ? (
                                    <>
                                      <p className="sl-faq-a">{e.a}</p>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ))}
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  {t.m.faqTabs ? (
                    <>
                      <section
                        className={N(`scene ` + t.t.faq + ` sheet faq`)}
                        data-scene=""
                      >
                        <div className="sl-container">
                          <div
                            className="sl-rz"
                            style={{
                              marginBottom: `48px`,
                            }}
                          >
                            <h2
                              style={{
                                margin: `0`,
                              }}
                            >
                              Common questions.
                            </h2>
                          </div>
                          <div className="sl-fq-tabs">
                            <div className="sl-fq-list">
                              {(t.faqs || []).map((e, t) => (
                                <>
                                  <button
                                    className={N(`fq-t ` + e.cls)}
                                    aria-pressed={e.open}
                                    onClick={e.pick}
                                    onMouseEnter={e.pick}
                                  >
                                    <i>{e.n}</i>
                                    <span>{e.q}</span>
                                  </button>
                                </>
                              ))}
                            </div>
                            <div className="sl-fq-ans" aria-live="polite">
                              <small>ANSWER</small>
                              <h3>{t.faqCur.q}</h3>
                              <p>{t.faqCur.a}</p>
                            </div>
                          </div>
                        </div>
                      </section>
                    </>
                  ) : null}
                  <section
                    className="sl-scene sl-scene-dark sl-sheet cta-band-sec"
                    data-scene=""
                    id="closing"
                  >
                    <div className="sl-container">
                      <Cmp_d
                        title={t.p.closeT || ``}
                        accent={t.p.closeA || t.p.closeH}
                        body={t.p.closeB}
                        support={t.p.closeS}
                        href={P(t.nav.pilot)}
                        onCta={t.nav.pilot}
                      />
                    </div>
                  </section>
                  <Cmp_u />
                </div>
              </>
            ) : null}
            {t.isPilot ? (
              <>
                <div>
                  <section className="sl-scene sl-scene-dark sl-pilot">
                    <div className="sl-closing-glow" aria-hidden="true" />
                    <div className="sl-container sl-pilot-grid">
                      <div className="sl-pilot-copy">
                        <nav className="sl-crumbs" aria-label="Breadcrumb">
                          <a onClick={t.nav.home} href={P(t.nav.home)}>
                            Home
                          </a>
                          <span aria-hidden="true">/</span>
                          <a onClick={t.nav.overview} href={P(t.nav.overview)}>
                            Solutions
                          </a>
                          <span aria-hidden="true">/</span>
                          <span aria-current="page">Book a trial</span>
                        </nav>
                        <h1>
                          {"Tell us how "}
                          <span className="sl-lime">your team works.</span>
                        </h1>
                        <p className="sl-muted">
                          How do you record attendance, manage entry and prepare
                          salaries? Share a few details so we can discuss a
                          trial that fits your needs.
                        </p>
                        {t.pilotFromLabel ? (
                          <>
                            <span className="sl-from">
                              {"Starting from · "}
                              {t.pilotFromLabel}
                            </span>
                          </>
                        ) : null}
                      </div>
                      <div className="sl-form-card">
                        {t.submitted ? (
                          <>
                            <div className="sl-success" role="status">
                              <div className="sl-tick">
                                <svg
                                  width="34"
                                  height="34"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#10131c"
                                  strokeWidth="2.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                                </svg>
                              </div>
                              <h3>We’ve received your enquiry.</h3>
                              <p>
                                Thank you for sharing your details. The Bubbl
                                team will review them and contact you to discuss
                                the next step.
                              </p>
                              <a
                                className="sl-button sl-button-split-hover"
                                onClick={t.nav.overview}
                                href={P(t.nav.overview)}
                              >
                                <span>Back to Solutions</span>
                                <span aria-hidden="true">↗</span>
                              </a>
                            </div>
                          </>
                        ) : null}
                        {t.showForm ? (
                          <>
                            <div>
                              <div
                                className="sl-progress"
                                aria-label="Form progress"
                              >
                                <span>
                                  {"STEP "}
                                  {t.stepNum}
                                  {" OF 2"}
                                </span>
                                <i className={N(t.bar1)} />
                                <i className={N(t.bar2)} />
                              </div>
                              {t.hasErrors ? (
                                <>
                                  <p className="sl-banner" role="alert">
                                    Please complete the highlighted fields.
                                  </p>
                                </>
                              ) : null}
                              {t.isStep1 ? (
                                <>
                                  <div>
                                    <h3>Your organisation</h3>
                                    <div className="sl-fields">
                                      {(t.step1 || []).map((e, t) => (
                                        <>
                                          <div className={N(`field ` + e.cls)}>
                                            <label htmlFor={e.id}>
                                              {e.label}
                                              {e.required ? (
                                                <>
                                                  <em aria-hidden="true">*</em>
                                                </>
                                              ) : null}
                                              {e.optional ? (
                                                <>
                                                  <span>(optional)</span>
                                                </>
                                              ) : null}
                                            </label>
                                            {e.isInput ? (
                                              <>
                                                <input
                                                  id={e.id}
                                                  type={e.type}
                                                  value={e.value}
                                                  onChange={e.onChange}
                                                  aria-invalid={e.invalid}
                                                />
                                              </>
                                            ) : null}
                                            {e.isSelect ? (
                                              <>
                                                <FormSelect
                                                  id={e.id}
                                                  value={e.value}
                                                  onChange={e.onChange}
                                                  invalid={e.invalid}
                                                  options={e.options || []}
                                                />
                                              </>
                                            ) : null}
                                            {e.invalid ? (
                                              <>
                                                <p className="sl-err">
                                                  {e.error}
                                                </p>
                                              </>
                                            ) : null}
                                          </div>
                                        </>
                                      ))}
                                    </div>
                                    <div className="sl-form-actions">
                                      <button
                                        className="sl-button sl-button-split-hover"
                                        onClick={t.toStep2}
                                      >
                                        <span>Continue</span>
                                        <span aria-hidden="true">→</span>
                                      </button>
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {t.isStep2 ? (
                                <>
                                  <div>
                                    <h3>Your workflow</h3>
                                    <div className="sl-fields">
                                      {(t.step2 || []).map((e, t) => (
                                        <>
                                          <div className={N(`field ` + e.cls)}>
                                            <label htmlFor={e.id}>
                                              {e.label}
                                              {e.required ? (
                                                <>
                                                  <em aria-hidden="true">*</em>
                                                </>
                                              ) : null}
                                              {e.optional ? (
                                                <>
                                                  <span>(optional)</span>
                                                </>
                                              ) : null}
                                            </label>
                                            {e.isInput ? (
                                              <>
                                                <input
                                                  id={e.id}
                                                  type={e.type}
                                                  value={e.value}
                                                  onChange={e.onChange}
                                                  aria-invalid={e.invalid}
                                                />
                                              </>
                                            ) : null}
                                            {e.isSelect ? (
                                              <>
                                                <FormSelect
                                                  id={e.id}
                                                  value={e.value}
                                                  onChange={e.onChange}
                                                  invalid={e.invalid}
                                                  options={e.options || []}
                                                />
                                              </>
                                            ) : null}
                                            {e.isArea ? (
                                              <>
                                                <textarea
                                                  id={e.id}
                                                  value={e.value}
                                                  onChange={e.onChange}
                                                />
                                              </>
                                            ) : null}
                                            {e.invalid ? (
                                              <>
                                                <p className="sl-err">
                                                  {e.error}
                                                </p>
                                              </>
                                            ) : null}
                                          </div>
                                        </>
                                      ))}
                                      <div className="sl-field sl-wide">
                                        <span
                                          className="sl-label"
                                          style={{
                                            fontSize: `13px`,
                                            fontWeight: `700`,
                                          }}
                                          id="needs-label"
                                        >
                                          {"What do you need help with? "}
                                          <span
                                            style={{
                                              fontWeight: `500`,
                                              color: `#5d5f67`,
                                            }}
                                          >
                                            (select all that apply)
                                          </span>
                                        </span>
                                        <div
                                          className="sl-checks"
                                          role="group"
                                          aria-labelledby="needs-label"
                                        >
                                          {(t.needs || []).map((e, t) => (
                                            <>
                                              <label
                                                className={N(`check ` + e.cls)}
                                              >
                                                <input
                                                  type="checkbox"
                                                  checked={e.checked}
                                                  onChange={e.toggle}
                                                />
                                                {e.label}
                                              </label>
                                            </>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="sl-form-actions">
                                      <button
                                        className="sl-btn-plain"
                                        onClick={t.toStep1}
                                      >
                                        Back
                                      </button>
                                      <button
                                        className="sl-button sl-button-split-hover"
                                        onClick={t.submit}
                                      >
                                        <span>Ask about a trial</span>
                                        <span aria-hidden="true">↗</span>
                                      </button>
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              <p className="sl-privacy">
                                {
                                  "We’ll use these details to respond to your enquiry. Read our "
                                }
                                <a onClick={t.noop} href={P(t.noop)}>
                                  Privacy Policy
                                </a>
                                .
                              </p>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </section>
                  <section
                    className="sl-scene sl-scene-dark"
                    style={{
                      padding: `0 0 70px`,
                    }}
                  >
                    <div className="sl-container" />
                  </section>
                  <Cmp_u />
                </div>
              </>
            ) : null}
          </div>
        </>
      );
    }
  };
function I({ route: e }) {
  let n = t(),
    r = l(),
    i = a();
  return (
    <F
      route={e}
      path={r.pathname}
      navigate={n}
      navType={i}
      fromRoute={r.state?.from}
    />
  );
}
export { I as SolutionsSite };
