export default function Stakeholders() {
  return (
    <section className="scene scene-dark stakeholders" data-scroll="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>
              One product.
              <br />
              Four reasons to say yes.
            </h2>
          </div>
          <p>
            Different stakeholders. One outcome: accurate attendance and
            protected payroll.
          </p>
        </div>
        <div className="stakeholder-grid">
          <a
            className="stakeholder-card"
            aria-label="Bubbl for HR"
            href="/solutions/hr"
            style={{ "--i": "0" }}
          >
            <div className="role-visual" aria-hidden="true">
              <svg
                className="role-icon role-icon-1"
                viewBox="0 0 260 250"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="role-grad-0" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#343d60"></stop>
                    <stop offset="1" stopColor="#222942"></stop>
                  </linearGradient>
                  <clipPath id="role-avatar-0">
                    <circle cx="48" cy="-34" r="26"></circle>
                  </clipPath>
                </defs>
                <rect
                  className="role-frame"
                  x="2"
                  y="2"
                  width="256"
                  height="240"
                  rx="40"
                ></rect>
                <g className="role-base">
                  <path d="M66 208h128l-15 15H81z"></path>
                  <path className="role-base-line" d="M88 208h84"></path>
                </g>
                <g transform="translate(150 104) rotate(9)">
                  <rect
                    className="role-back"
                    x="-52"
                    y="-66"
                    width="104"
                    height="124"
                    rx="14"
                    fill="#3b3585"
                  ></rect>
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
                      fill="url(#role-grad-0)"
                    ></rect>
                    <g transform="translate(-66 -38) scale(1)">
                      <circle cx="-7" cy="0" r="7" fill="#ff6b4a"></circle>
                      <circle cx="7" cy="-3" r="7" fill="#6c63ff"></circle>
                      <circle cx="2" cy="10" r="7" fill="#2878ff"></circle>
                    </g>
                    <circle cx="48" cy="-34" r="26" fill="#2b2a72"></circle>
                    <g clipPath="url(#role-avatar-0)">
                      <circle cx="48" cy="-42" r="9.5" fill="#bdb8ee"></circle>
                      <path d="M26 -8c0-18 44-18 44 0z" fill="#bdb8ee"></path>
                    </g>
                    <rect
                      className="role-line"
                      x="-66"
                      y="4"
                      width="76"
                      height="7"
                      rx="3.5"
                    ></rect>
                    <rect
                      className="role-line"
                      x="-64"
                      y="22"
                      width="92"
                      height="7"
                      rx="3.5"
                    ></rect>
                    <g className="role-accent role-badge">
                      <circle cx="58" cy="40" r="10" fill="#d7ff5f"></circle>
                      <circle cx="80" cy="40" r="10" fill="#d7ff5f"></circle>
                      <circle cx="69" cy="29" r="12" fill="#d7ff5f"></circle>
                      <rect
                        x="50"
                        y="42"
                        width="40"
                        height="10"
                        rx="4"
                        fill="#d7ff5f"
                      ></rect>
                      <path
                        d="M63 36l6 5 6-5"
                        fill="none"
                        stroke="#1d2338"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </g>
                  </g>
                </g>
              </svg>
            </div>
            <div className="stakeholder-content">
              <small>01</small>
              <h3>HR</h3>
              <p>
                Stop reconciling attendance by hand and reduce payroll disputes.
              </p>
              <span aria-hidden="true">↗</span>
            </div>
          </a>
          <a
            className="stakeholder-card"
            aria-label="Bubbl for Admin"
            href="/solutions/admin"
            style={{ "--i": "1" }}
          >
            <div className="role-visual" aria-hidden="true">
              <svg
                className="role-icon role-icon-2"
                viewBox="0 0 260 250"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="role-grad-1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#343d60"></stop>
                    <stop offset="1" stopColor="#222942"></stop>
                  </linearGradient>
                  <clipPath id="role-avatar-1">
                    <circle cx="48" cy="-34" r="26"></circle>
                  </clipPath>
                </defs>
                <rect
                  className="role-frame"
                  x="2"
                  y="2"
                  width="256"
                  height="240"
                  rx="40"
                ></rect>
                <g className="role-base">
                  <path d="M66 208h128l-15 15H81z"></path>
                  <path className="role-base-line" d="M88 208h84"></path>
                </g>
                <g transform="translate(92 120) rotate(-10)">
                  <rect
                    className="role-back"
                    x="-50"
                    y="-62"
                    width="100"
                    height="124"
                    rx="14"
                    fill="#2c3563"
                  ></rect>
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
                      fill="url(#role-grad-1)"
                    ></rect>
                    <g className="role-lock">
                      <path
                        d="M-11 -78v-10a11 11 0 0 1 22 0v10"
                        fill="none"
                        stroke="#6c63ff"
                        strokeWidth="6"
                        strokeLinecap="round"
                      ></path>
                      <rect
                        x="-21"
                        y="-80"
                        width="42"
                        height="28"
                        rx="6"
                        fill="#6c63ff"
                      ></rect>
                    </g>
                    <g transform="translate(-42 -50) scale(0.9)">
                      <circle cx="-7" cy="0" r="7" fill="#ff6b4a"></circle>
                      <circle cx="7" cy="-3" r="7" fill="#6c63ff"></circle>
                      <circle cx="2" cy="10" r="7" fill="#2878ff"></circle>
                    </g>
                    <g transform="translate(0 -18)">
                      <path
                        className="role-check"
                        pathLength="1"
                        d="M-44 4l9 9 17-20"
                        fill="none"
                        stroke="#d7ff5f"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ "--k": "0" }}
                      ></path>
                      <rect
                        className="role-line"
                        x="-8"
                        y="-2"
                        width="56"
                        height="8"
                        rx="4"
                      ></rect>
                    </g>
                    <g transform="translate(0 12)">
                      <path
                        className="role-check"
                        pathLength="1"
                        d="M-44 4l9 9 17-20"
                        fill="none"
                        stroke="#d7ff5f"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ "--k": "1" }}
                      ></path>
                      <rect
                        className="role-line"
                        x="-8"
                        y="-2"
                        width="54"
                        height="8"
                        rx="4"
                      ></rect>
                    </g>
                    <g transform="translate(0 42)">
                      <path
                        className="role-check"
                        pathLength="1"
                        d="M-44 4l9 9 17-20"
                        fill="none"
                        stroke="#d7ff5f"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ "--k": "2" }}
                      ></path>
                      <rect
                        className="role-line"
                        x="-8"
                        y="-2"
                        width="52"
                        height="8"
                        rx="4"
                      ></rect>
                    </g>
                  </g>
                </g>
              </svg>
            </div>
            <div className="stakeholder-content">
              <small>02</small>
              <h3>Admin</h3>
              <p>
                Use one credential across existing readers, doors and sites.
              </p>
              <span aria-hidden="true">↗</span>
            </div>
          </a>
          <a
            className="stakeholder-card"
            aria-label="Bubbl for IT"
            href="/solutions/it"
            style={{ "--i": "2" }}
          >
            <div className="role-visual" aria-hidden="true">
              <svg
                className="role-icon role-icon-3"
                viewBox="0 0 260 250"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="role-grad-2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#343d60"></stop>
                    <stop offset="1" stopColor="#222942"></stop>
                  </linearGradient>
                  <clipPath id="role-avatar-2">
                    <circle cx="48" cy="-34" r="26"></circle>
                  </clipPath>
                </defs>
                <rect
                  className="role-frame"
                  x="2"
                  y="2"
                  width="256"
                  height="240"
                  rx="40"
                ></rect>
                <g className="role-base">
                  <path d="M66 208h128l-15 15H81z"></path>
                  <path className="role-base-line" d="M88 208h84"></path>
                </g>
                <g transform="translate(130 118)">
                  <g className="role-float">
                    <path
                      className="role-handle"
                      d="M-42 -76q0-18 20-18h44q20 0 20 18"
                      fill="none"
                    ></path>
                    <rect
                      className="role-card"
                      x="-86"
                      y="-76"
                      width="172"
                      height="116"
                      rx="16"
                      fill="url(#role-grad-2)"
                    ></rect>
                    <rect
                      x="-72"
                      y="-62"
                      width="144"
                      height="86"
                      rx="9"
                      fill="#141a2c"
                    ></rect>
                    <g transform="translate(-52 -46) scale(0.9)">
                      <circle cx="-7" cy="0" r="7" fill="#ff6b4a"></circle>
                      <circle cx="7" cy="-3" r="7" fill="#6c63ff"></circle>
                      <circle cx="2" cy="10" r="7" fill="#2878ff"></circle>
                    </g>
                    <g
                      className="role-code"
                      fill="none"
                      stroke="#6c63ff"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M-14 -32l-17 17 17 17"></path>
                      <path d="M14 -32l17 17-17 17"></path>
                      <path d="M5 -38l-10 46"></path>
                    </g>
                    <path
                      className="role-deck"
                      d="M-100 40h200l-10 14h-180z"
                    ></path>
                    <g
                      className="role-accent role-gear"
                      transform="translate(82 40)"
                    >
                      <g className="role-gear-spin">
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(0)"
                        ></rect>
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(45)"
                        ></rect>
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(90)"
                        ></rect>
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(135)"
                        ></rect>
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(180)"
                        ></rect>
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(225)"
                        ></rect>
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(270)"
                        ></rect>
                        <rect
                          x="-3.5"
                          y="-17"
                          width="7"
                          height="8"
                          rx="2"
                          fill="#d7ff5f"
                          transform="rotate(315)"
                        ></rect>
                        <circle r="12.5" fill="#d7ff5f"></circle>
                        <circle r="5.5" fill="#1d2338"></circle>
                        <circle r="2.4" fill="#d7ff5f"></circle>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
            </div>
            <div className="stakeholder-content">
              <small>03</small>
              <h3>IT</h3>
              <p>
                Non-biometric, SSO-ready, audit-logged and security-review
                friendly.
              </p>
              <span aria-hidden="true">↗</span>
            </div>
          </a>
          <a
            className="stakeholder-card"
            aria-label="Bubbl for Finance"
            href="/solutions/finance"
            style={{ "--i": "3" }}
          >
            <div className="role-visual" aria-hidden="true">
              <svg
                className="role-icon role-icon-4"
                viewBox="0 0 260 250"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="role-grad-3" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#343d60"></stop>
                    <stop offset="1" stopColor="#222942"></stop>
                  </linearGradient>
                  <clipPath id="role-avatar-3">
                    <circle cx="48" cy="-34" r="26"></circle>
                  </clipPath>
                </defs>
                <rect
                  className="role-frame"
                  x="2"
                  y="2"
                  width="256"
                  height="240"
                  rx="40"
                ></rect>
                <g className="role-base">
                  <path d="M66 208h128l-15 15H81z"></path>
                  <path className="role-base-line" d="M88 208h84"></path>
                </g>
                <g transform="translate(150 100) rotate(10)">
                  <rect
                    className="role-back"
                    x="-60"
                    y="-66"
                    width="120"
                    height="120"
                    rx="14"
                    fill="#3b3585"
                  ></rect>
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
                  ></rect>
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
                      fill="url(#role-grad-3)"
                    ></rect>
                    <g transform="translate(-62 -38) scale(1)">
                      <circle cx="-7" cy="0" r="7" fill="#ff6b4a"></circle>
                      <circle cx="7" cy="-3" r="7" fill="#6c63ff"></circle>
                      <circle cx="2" cy="10" r="7" fill="#2878ff"></circle>
                    </g>
                    <rect
                      className="role-bar"
                      x="-24"
                      y="10"
                      width="17"
                      height="30"
                      rx="5"
                      style={{ "--k": "0" }}
                    ></rect>
                    <rect
                      className="role-bar"
                      x="2"
                      y="-10"
                      width="17"
                      height="50"
                      rx="5"
                      style={{ "--k": "1" }}
                    ></rect>
                    <rect
                      className="role-bar"
                      x="28"
                      y="-36"
                      width="17"
                      height="76"
                      rx="5"
                      style={{ "--k": "2" }}
                    ></rect>
                    <circle
                      className="role-accent role-coin"
                      cx="76"
                      cy="40"
                      r="30"
                      fill="#d7ff5f"
                    ></circle>
                  </g>
                </g>
              </svg>
            </div>
            <div className="stakeholder-content">
              <small>04</small>
              <h3>Finance</h3>
              <p>Reduce leakage, prove ROI and protect payroll integrity.</p>
              <span aria-hidden="true">↗</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
