export default function Industries() {
  return (
    <section className="scene scene-light industries" data-scroll="section">
      <div className="container industries-grid">
        <div className="industries-copy">
          <h2>Built for shift-heavy, multi-site teams.</h2>
          <p>
            Proven value in distributed workforces where attendance directly
            impacts payroll.
          </p>
          <a className="text-link" href="/solutions">
            View all industries <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="industry-list">
          <a
            className="industry-card"
            aria-label="Bubbl for Manufacturing"
            href="/industries/manufacturing"
            style={{ "--i": "0" }}
          >
            <div
              className="industry-visual industry-visual-1"
              aria-hidden="true"
            >
              <svg
                className="industry-icon-svg industry-icon-svg-1"
                viewBox="0 0 180 300"
                aria-hidden="true"
              >
                <g className="industry-icon-mark">
                  <circle
                    className="industry-icon-quiet ind-smoke ind-smoke-1"
                    cx="121"
                    cy="84"
                    r="4"
                  ></circle>
                  <circle
                    className="industry-icon-quiet ind-smoke ind-smoke-2"
                    cx="127"
                    cy="84"
                    r="3"
                  ></circle>
                  <path
                    className="industry-icon-quiet"
                    d="M39 181V128l26 15v-27l27 16V96h38v85z"
                  ></path>
                  <path className="ind-win ind-win-1" d="M52 157h13"></path>
                  <path className="ind-win ind-win-2" d="M78 157h13"></path>
                  <path className="ind-win ind-win-3" d="M105 157h13"></path>
                  <path
                    className="industry-icon-accent-line ind-glint"
                    d="M49 196h82"
                  ></path>
                </g>
              </svg>
            </div>
            <span>01</span>
            <h3>Manufacturing</h3>
          </a>
          <a
            className="industry-card"
            aria-label="Bubbl for Logistics"
            href="/industries/logistics"
            style={{ "--i": "1" }}
          >
            <div
              className="industry-visual industry-visual-2"
              aria-hidden="true"
            >
              <svg
                className="industry-icon-svg industry-icon-svg-2"
                viewBox="0 0 180 300"
                aria-hidden="true"
              >
                <g className="industry-icon-mark">
                  <g className="ind-arrow">
                    <path
                      className="industry-icon-accent-line"
                      d="M43 105h72"
                    ></path>
                    <path
                      className="industry-icon-accent-line"
                      d="M124 96l14 9-14 9"
                    ></path>
                  </g>
                  <g className="ind-truck">
                    <rect
                      className="industry-icon-quiet"
                      x="36"
                      y="137"
                      width="62"
                      height="31"
                      rx="8"
                    ></rect>
                    <path
                      className="industry-icon-quiet"
                      d="M107 137h18l17 20v11h-35z"
                    ></path>
                    <circle cx="58" cy="185" r="10"></circle>
                    <circle cx="123" cy="185" r="10"></circle>
                    <path
                      className="ind-spoke"
                      d="M58 185v-6"
                      style={{ transformOrigin: "58px 185px" }}
                    ></path>
                    <path
                      className="ind-spoke"
                      d="M123 185v-6"
                      style={{ transformOrigin: "123px 185px" }}
                    ></path>
                  </g>
                </g>
              </svg>
            </div>
            <span>02</span>
            <h3>Logistics</h3>
          </a>
          <a
            className="industry-card"
            aria-label="Bubbl for Healthcare"
            href="/industries/healthcare"
            style={{ "--i": "2" }}
          >
            <div
              className="industry-visual industry-visual-3"
              aria-hidden="true"
            >
              <svg
                className="industry-icon-svg industry-icon-svg-3"
                viewBox="0 0 180 300"
                aria-hidden="true"
              >
                <g className="industry-icon-mark">
                  <path
                    className="industry-icon-quiet ind-shield"
                    d="M90 84l44 16v34c0 32-17 56-44 70-27-14-44-38-44-70v-34z"
                  ></path>
                  <path
                    className="industry-icon-accent-fill ind-plus"
                    d="M84 111h12v17h17v12H96v17H84v-17H67v-12h17z"
                  ></path>
                  <path
                    className="industry-icon-accent-line ind-glint"
                    d="M69 220h42"
                  ></path>
                </g>
              </svg>
            </div>
            <span>03</span>
            <h3>Healthcare</h3>
          </a>
          <a
            className="industry-card"
            aria-label="Bubbl for Staffing / facilities"
            href="/industries/staffing-facilities"
            style={{ "--i": "3" }}
          >
            <div
              className="industry-visual industry-visual-4"
              aria-hidden="true"
            >
              <svg
                className="industry-icon-svg industry-icon-svg-4"
                viewBox="0 0 180 300"
                aria-hidden="true"
              >
                <g className="industry-icon-mark">
                  <rect
                    className="industry-icon-quiet"
                    x="45"
                    y="91"
                    width="90"
                    height="91"
                    rx="12"
                  ></rect>
                  <rect
                    className="ind-cell ind-cell-1"
                    x="60"
                    y="108"
                    width="17"
                    height="15"
                    rx="4"
                  ></rect>
                  <rect
                    className="ind-cell ind-cell-2"
                    x="103"
                    y="108"
                    width="17"
                    height="15"
                    rx="4"
                  ></rect>
                  <rect
                    className="ind-cell ind-cell-3"
                    x="60"
                    y="137"
                    width="17"
                    height="15"
                    rx="4"
                  ></rect>
                  <rect
                    className="ind-cell ind-cell-4"
                    x="103"
                    y="137"
                    width="17"
                    height="15"
                    rx="4"
                  ></rect>
                  <rect
                    className="industry-icon-accent-fill ind-door"
                    x="83"
                    y="153"
                    width="14"
                    height="22"
                    rx="5"
                  ></rect>
                  <path
                    className="industry-icon-accent-line ind-glint"
                    d="M54 198h72"
                  ></path>
                </g>
              </svg>
            </div>
            <span>04</span>
            <h3>Staffing / facilities</h3>
          </a>
        </div>
      </div>
    </section>
  );
}
