import { getReact as e, toESM as t, jsxRuntime as n } from "../legacy/shim.jsx";
const V = {};
function Cmp_ga({ x: e, y: t, s: n = 1 }) {
  return (
    <g transform={`translate(${e} ${t}) scale(${n})`}>
      <circle cx="-7" cy="0" r="7" fill="#ff6b4a" />
      <circle cx="7" cy="-3" r="7" fill="#6c63ff" />
      <circle cx="2" cy="10" r="7" fill="#2878ff" />
    </g>
  );
}
function _a({ kind: e }) {
  let t = `role-grad-${e}`;
  return (
    <svg
      className={`role-icon role-icon-${e + 1}`}
      viewBox="0 0 260 250"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={t} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#343d60" />
          <stop offset="1" stopColor="#222942" />
        </linearGradient>
        <clipPath id={`role-avatar-${e}`}>
          <circle cx="48" cy="-34" r="26" />
        </clipPath>
      </defs>
      <rect
        className="role-frame"
        x="2"
        y="2"
        width="256"
        height="240"
        rx="40"
      />
      <g className="role-base">
        <path d="M66 208h128l-15 15H81z" />
        <path className="role-base-line" d="M88 208h84" />
      </g>
      {e === 0 && (
        <>
          <g transform="translate(150 104) rotate(9)">
            <rect
              className="role-back"
              x="-52"
              y="-66"
              width="104"
              height="124"
              rx="14"
              fill="#3b3585"
            />
          </g>
          <g transform="translate(130 112) rotate(-8)">
            <g className="role-float">
              <rect
                className="role-card"
                x="-92"
                y="-62"
                width="184"
                height="124"
                rx="16"
                fill={`url(#${t})`}
              />
              <Cmp_ga x={-66} y={-38} />
              <circle cx="48" cy="-34" r="26" fill="#2b2a72" />
              <g clipPath={`url(#role-avatar-${e})`}>
                <circle cx="48" cy="-42" r="9.5" fill="#bdb8ee" />
                <path d="M26 -8c0-18 44-18 44 0z" fill="#bdb8ee" />
              </g>
              <rect
                className="role-line"
                x="-66"
                y="4"
                width="76"
                height="7"
                rx="3.5"
              />
              <rect
                className="role-line"
                x="-64"
                y="22"
                width="92"
                height="7"
                rx="3.5"
              />
              <g className="role-accent role-badge">
                <circle cx="58" cy="40" r="10" fill="#d7ff5f" />
                <circle cx="80" cy="40" r="10" fill="#d7ff5f" />
                <circle cx="69" cy="29" r="12" fill="#d7ff5f" />
                <rect
                  x="50"
                  y="42"
                  width="40"
                  height="10"
                  rx="4"
                  fill="#d7ff5f"
                />
                <path
                  d="M63 36l6 5 6-5"
                  fill="none"
                  stroke="#1d2338"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </g>
        </>
      )}
      {e === 1 && (
        <>
          <g transform="translate(92 120) rotate(-10)">
            <rect
              className="role-back"
              x="-50"
              y="-62"
              width="100"
              height="124"
              rx="14"
              fill="#2c3563"
            />
          </g>
          <g transform="translate(136 128) rotate(5)">
            <g className="role-float">
              <rect
                className="role-card"
                x="-62"
                y="-66"
                width="124"
                height="138"
                rx="14"
                fill={`url(#${t})`}
              />
              <g className="role-lock">
                <path
                  d="M-11 -78v-10a11 11 0 0 1 22 0v10"
                  fill="none"
                  stroke="#6c63ff"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <rect
                  x="-21"
                  y="-80"
                  width="42"
                  height="28"
                  rx="6"
                  fill="#6c63ff"
                />
              </g>
              <Cmp_ga x={-42} y={-50} s={0.9} />
              {[0, 1, 2].map((e) => (
                <g key={e} transform={`translate(0 ${-18 + e * 30})`}>
                  <path
                    className="role-check"
                    pathLength={1}
                    style={{
                      "--k": e,
                    }}
                    d="M-44 4l9 9 17-20"
                    fill="none"
                    stroke="#d7ff5f"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    className="role-line"
                    x="-8"
                    y="-2"
                    width={56 - e * 2}
                    height="8"
                    rx="4"
                  />
                </g>
              ))}
            </g>
          </g>
        </>
      )}
      {e === 2 && (
        <g transform="translate(130 118)">
          <g className="role-float">
            <path
              className="role-handle"
              d="M-42 -76q0-18 20-18h44q20 0 20 18"
              fill="none"
            />
            <rect
              className="role-card"
              x="-86"
              y="-76"
              width="172"
              height="116"
              rx="16"
              fill={`url(#${t})`}
            />
            <rect
              x="-72"
              y="-62"
              width="144"
              height="86"
              rx="9"
              fill="#141a2c"
            />
            <Cmp_ga x={-52} y={-46} s={0.9} />
            <g
              className="role-code"
              fill="none"
              stroke="#6c63ff"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M-14 -32l-17 17 17 17" />
              <path d="M14 -32l17 17-17 17" />
              <path d="M5 -38l-10 46" />
            </g>
            <path className="role-deck" d="M-100 40h200l-10 14h-180z" />
            <g className="role-accent role-gear" transform="translate(82 40)">
              <g className="role-gear-spin">
                {Array.from({
                  length: 8,
                }).map((e, t) => (
                  <rect
                    key={t}
                    x="-3.5"
                    y="-17"
                    width="7"
                    height="8"
                    rx="2"
                    fill="#d7ff5f"
                    transform={`rotate(${t * 45})`}
                  />
                ))}
                <circle r="12.5" fill="#d7ff5f" />
                <circle r="5.5" fill="#1d2338" />
                <circle r="2.4" fill="#d7ff5f" />
              </g>
            </g>
          </g>
        </g>
      )}
      {e === 3 && (
        <>
          <g transform="translate(150 100) rotate(10)">
            <rect
              className="role-back"
              x="-60"
              y="-66"
              width="120"
              height="120"
              rx="14"
              fill="#3b3585"
            />
          </g>
          <g transform="translate(138 106) rotate(5)">
            <rect
              className="role-back"
              x="-66"
              y="-64"
              width="132"
              height="124"
              rx="14"
              fill="#2c3563"
            />
          </g>
          <g transform="translate(130 114) rotate(-8)">
            <g className="role-float">
              <rect
                className="role-card"
                x="-84"
                y="-62"
                width="168"
                height="124"
                rx="14"
                fill={`url(#${t})`}
              />
              <Cmp_ga x={-62} y={-38} />
              <rect
                className="role-bar"
                style={{
                  "--k": 0,
                }}
                x="-24"
                y="10"
                width="17"
                height="30"
                rx="5"
              />
              <rect
                className="role-bar"
                style={{
                  "--k": 1,
                }}
                x="2"
                y="-10"
                width="17"
                height="50"
                rx="5"
              />
              <rect
                className="role-bar"
                style={{
                  "--k": 2,
                }}
                x="28"
                y="-36"
                width="17"
                height="76"
                rx="5"
              />
              <circle
                className="role-accent role-coin"
                cx="76"
                cy="40"
                r="30"
                fill="#d7ff5f"
              />
            </g>
          </g>
        </>
      )}
    </svg>
  );
}
export { _a as RoleIcon };
