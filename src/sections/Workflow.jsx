import WorkflowNav from "../components/WorkflowNav";

export default function Workflow() {
  return (
    <section
      className="scene scene-dark workflow-section"
      id="workflow"
      data-scroll="pinned"
      data-phases="6"
    >
      <div className="sticky-frame workflow-frame">
        <div className="container workflow-heading">
          <div>
            <h2>One tap. Six coordinated moves.</h2>
          </div>
          <p>Vertical scroll guides every record from issue to exit.</p>
        </div>
        <div className="workflow-viewport">
          <div className="workflow-track">
            <article
              className="workflow-card workflow-1"
              style={{ "--i": "0" }}
            >
              <span className="workflow-number">01</span>
              <div
                className="workflow-visual workflow-visual-1"
                aria-hidden="true"
              >
                <svg
                  className="workflow-icon-svg"
                  viewBox="0 0 170 142"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="issue-tile"
                      x1="18"
                      y1="8"
                      x2="148"
                      y2="136"
                    >
                      <stop stopColor="#202942"></stop>
                      <stop offset=".55" stopColor="#111522"></stop>
                      <stop offset="1" stopColor="#25131B"></stop>
                    </linearGradient>
                    <linearGradient
                      id="issue-card"
                      x1="48"
                      y1="31"
                      x2="126"
                      y2="108"
                    >
                      <stop stopColor="#334165"></stop>
                      <stop offset="1" stopColor="#151925"></stop>
                    </linearGradient>
                  </defs>
                  <rect
                    className="workflow-icon-tile"
                    x="16"
                    y="5"
                    width="138"
                    height="132"
                    rx="25"
                    fill="url(#issue-tile)"
                  ></rect>
                  <g className="workflow-icon-issue-tray">
                    <path
                      d="M43 111h84l-8 10H51z"
                      fill="#141A29"
                      stroke="#2878FF"
                      strokeOpacity=".56"
                    ></path>
                    <path
                      d="M57 111h56"
                      stroke="#6C63FF"
                      strokeWidth="3"
                      strokeLinecap="round"
                    ></path>
                    <path
                      className="workflow-icon-issue-beam"
                      d="M62 105V39M108 105V39"
                      stroke="#2878FF"
                      strokeOpacity=".22"
                      strokeWidth="2"
                    ></path>
                  </g>
                  <g className="workflow-icon-float">
                    <g transform="rotate(-7 85 69)">
                      <rect
                        x="44"
                        y="30"
                        width="82"
                        height="78"
                        rx="13"
                        fill="url(#issue-card)"
                        stroke="#7186D5"
                        strokeOpacity=".65"
                      ></rect>
                      <circle cx="61" cy="50" r="6" fill="#FF6B4A"></circle>
                      <circle cx="70" cy="50" r="6" fill="#6C63FF"></circle>
                      <circle cx="65.5" cy="58" r="6" fill="#2878FF"></circle>
                      <path
                        d="M83 48h25M55 72h50M55 84h38"
                        stroke="#8790AA"
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity=".58"
                      ></path>
                    </g>
                    <g className="workflow-icon-pulse">
                      <circle cx="124" cy="94" r="17" fill="#D7FF5F"></circle>
                      <path
                        d="M124 85.5v17M115.5 94h17"
                        stroke="#10131C"
                        strokeWidth="4.6"
                        strokeLinecap="round"
                      ></path>
                    </g>
                  </g>
                </svg>
              </div>
              <div>
                <h3>Issue</h3>
                <p>A secure Bubbl credential is issued at the site.</p>
              </div>
            </article>
            <article
              className="workflow-card workflow-2"
              style={{ "--i": "1" }}
            >
              <span className="workflow-number">02</span>
              <div
                className="workflow-visual workflow-visual-2"
                aria-hidden="true"
              >
                <svg
                  className="workflow-icon-svg"
                  viewBox="0 0 170 142"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="bind-tile"
                      x1="18"
                      y1="7"
                      x2="151"
                      y2="137"
                    >
                      <stop stopColor="#202941"></stop>
                      <stop offset=".55" stopColor="#101522"></stop>
                      <stop offset="1" stopColor="#171432"></stop>
                    </linearGradient>
                    <linearGradient
                      id="bind-card-a"
                      x1="37"
                      y1="43"
                      x2="94"
                      y2="110"
                    >
                      <stop stopColor="#34456B"></stop>
                      <stop offset="1" stopColor="#171D2E"></stop>
                    </linearGradient>
                    <linearGradient
                      id="bind-card-b"
                      x1="89"
                      y1="28"
                      x2="137"
                      y2="113"
                    >
                      <stop stopColor="#30286E"></stop>
                      <stop offset="1" stopColor="#191A3A"></stop>
                    </linearGradient>
                  </defs>
                  <rect
                    className="workflow-icon-tile"
                    x="16"
                    y="5"
                    width="138"
                    height="132"
                    rx="25"
                    fill="url(#bind-tile)"
                  ></rect>
                  <path
                    className="workflow-icon-bind-orbit"
                    d="M31 75c16-37 92-54 111-13 17 37-49 63-95 44"
                    fill="none"
                    stroke="#2878FF"
                    strokeOpacity=".36"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  ></path>
                  <g className="workflow-icon-float">
                    <g transform="rotate(-12 66 76)">
                      <rect
                        x="34"
                        y="39"
                        width="58"
                        height="72"
                        rx="13"
                        fill="url(#bind-card-a)"
                        stroke="#7098FF"
                        strokeOpacity=".72"
                      ></rect>
                      <circle cx="49" cy="58" r="6" fill="#FF6B4A"></circle>
                      <circle cx="57" cy="58" r="6" fill="#6C63FF"></circle>
                      <circle cx="53" cy="66" r="6" fill="#2878FF"></circle>
                    </g>
                    <g transform="rotate(9 111 70)">
                      <rect
                        x="84"
                        y="27"
                        width="55"
                        height="85"
                        rx="16"
                        fill="url(#bind-card-b)"
                        stroke="#6C63FF"
                        strokeOpacity=".75"
                      ></rect>
                      <circle
                        cx="112"
                        cy="52"
                        r="12"
                        fill="#7775A8"
                        opacity=".72"
                      ></circle>
                      <path
                        d="M96 87c4-13 28-13 32 0"
                        fill="#67658F"
                        opacity=".72"
                      ></path>
                    </g>
                    <g className="workflow-icon-link">
                      <path
                        d="M73 75l11-11c5-5 13 3 8 8l-6 6M99 65l-11 11c-5 5-13-3-8-8l6-6"
                        fill="none"
                        stroke="#E5E7F2"
                        strokeWidth="5"
                        strokeLinecap="round"
                      ></path>
                    </g>
                  </g>
                </svg>
              </div>
              <div>
                <h3>Bind</h3>
                <p>Identity is bound without storing biometric data.</p>
              </div>
            </article>
            <article
              className="workflow-card workflow-3"
              style={{ "--i": "2" }}
            >
              <span className="workflow-number">03</span>
              <div
                className="workflow-visual workflow-visual-3"
                aria-hidden="true"
              >
                <svg
                  className="workflow-icon-svg"
                  viewBox="0 0 170 142"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="tap-tile"
                      x1="18"
                      y1="7"
                      x2="151"
                      y2="137"
                    >
                      <stop stopColor="#212A41"></stop>
                      <stop offset=".58" stopColor="#101521"></stop>
                      <stop offset="1" stopColor="#131A2D"></stop>
                    </linearGradient>
                    <linearGradient
                      id="tap-reader"
                      x1="99"
                      y1="28"
                      x2="137"
                      y2="111"
                    >
                      <stop stopColor="#3A4665"></stop>
                      <stop offset="1" stopColor="#121724"></stop>
                    </linearGradient>
                  </defs>
                  <rect
                    className="workflow-icon-tile"
                    x="16"
                    y="5"
                    width="138"
                    height="132"
                    rx="25"
                    fill="url(#tap-tile)"
                  ></rect>
                  <g className="workflow-icon-tap-context">
                    <path
                      d="M34 115c23 8 75 8 102-2"
                      fill="none"
                      stroke="#2878FF"
                      strokeOpacity=".3"
                      strokeWidth="1.5"
                    ></path>
                    <circle
                      cx="91"
                      cy="78"
                      r="19"
                      fill="none"
                      stroke="#6C63FF"
                      strokeOpacity=".28"
                      strokeWidth="2"
                    ></circle>
                  </g>
                  <g className="workflow-icon-float">
                    <g
                      className="workflow-icon-tap-card"
                      transform="rotate(-14 55 80)"
                    >
                      <rect
                        x="29.5"
                        y="59"
                        width="51"
                        height="42"
                        rx="10"
                        fill="#202A41"
                        stroke="#547FD8"
                        strokeOpacity=".75"
                      ></rect>
                      <circle cx="43" cy="73" r="5.4" fill="#FF6B4A"></circle>
                      <circle cx="50.5" cy="73" r="5.4" fill="#6C63FF"></circle>
                      <circle
                        cx="46.7"
                        cy="80.5"
                        r="5.4"
                        fill="#2878FF"
                      ></circle>
                    </g>
                    <g className="workflow-icon-tap-waves">
                      <path
                        className="workflow-icon-wave workflow-icon-wave-1"
                        d="M86 49c10 12 10 33 0 45"
                        fill="none"
                        stroke="#F7F7F2"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      ></path>
                      <path
                        className="workflow-icon-wave workflow-icon-wave-2"
                        d="M92.5 55c8 9 8 25 0 34"
                        fill="none"
                        stroke="#F7F7F2"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      ></path>
                      <path
                        className="workflow-icon-wave workflow-icon-wave-3"
                        d="M98.5 61c6 7 6 19 0 26"
                        fill="none"
                        stroke="#F7F7F2"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      ></path>
                    </g>
                    <g transform="rotate(2 123 66)">
                      <rect
                        x="105"
                        y="21"
                        width="37"
                        height="88"
                        rx="12"
                        fill="url(#tap-reader)"
                        stroke="#7186D5"
                        strokeOpacity=".56"
                      ></rect>
                      <rect
                        x="113"
                        y="31"
                        width="21"
                        height="5"
                        rx="2.5"
                        fill="#D7FF5F"
                      ></rect>
                    </g>
                  </g>
                </svg>
              </div>
              <div>
                <h3>Tap</h3>
                <p>The workforce tap is captured at the existing reader.</p>
              </div>
            </article>
            <article
              className="workflow-card workflow-4"
              style={{ "--i": "3" }}
            >
              <span className="workflow-number">04</span>
              <div
                className="workflow-visual workflow-visual-4"
                aria-hidden="true"
              >
                <svg
                  className="workflow-icon-svg"
                  viewBox="0 0 170 142"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="verify-tile">
                      <stop stopColor="#27362A"></stop>
                      <stop offset=".58" stopColor="#111A1D"></stop>
                      <stop offset="1" stopColor="#111521"></stop>
                    </radialGradient>
                  </defs>
                  <rect
                    className="workflow-icon-tile"
                    x="16"
                    y="5"
                    width="138"
                    height="132"
                    rx="25"
                    fill="url(#verify-tile)"
                  ></rect>
                  <g className="workflow-icon-rule-nodes">
                    <path
                      d="M85 22v11M85 107v11M37 70h11M122 70h11"
                      stroke="#D7FF5F"
                      strokeOpacity=".34"
                      strokeWidth="1.5"
                    ></path>
                    <circle cx="85" cy="20" r="3" fill="#2878FF"></circle>
                    <circle cx="85" cy="120" r="3" fill="#6C63FF"></circle>
                    <circle cx="35" cy="70" r="3" fill="#FF6B4A"></circle>
                    <circle cx="135" cy="70" r="3" fill="#D7FF5F"></circle>
                  </g>
                  <circle
                    className="workflow-icon-verify-halo"
                    cx="85"
                    cy="70"
                    r="43"
                    fill="none"
                    stroke="#D7FF5F"
                    strokeOpacity=".2"
                    strokeWidth="13"
                  ></circle>
                  <circle
                    cx="85"
                    cy="70"
                    r="33"
                    fill="#1F3019"
                    opacity=".55"
                  ></circle>
                  <circle
                    className="workflow-icon-verify-ring"
                    cx="85"
                    cy="70"
                    r="36"
                    fill="none"
                    stroke="#D7FF5F"
                    strokeWidth="5"
                  ></circle>
                  <path
                    className="workflow-icon-check"
                    d="M68 70l11 11 24-27"
                    fill="none"
                    stroke="#D7FF5F"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div>
                <h3>Verify</h3>
                <p>Rules validate identity, site, time and exceptions.</p>
              </div>
            </article>
            <article
              className="workflow-card workflow-5"
              style={{ "--i": "4" }}
            >
              <span className="workflow-number">05</span>
              <div
                className="workflow-visual workflow-visual-5"
                aria-hidden="true"
              >
                <svg
                  className="workflow-icon-svg"
                  viewBox="0 0 170 142"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="reconcile-tile"
                      x1="18"
                      y1="7"
                      x2="151"
                      y2="137"
                    >
                      <stop stopColor="#202941"></stop>
                      <stop offset=".58" stopColor="#101521"></stop>
                      <stop offset="1" stopColor="#171333"></stop>
                    </linearGradient>
                    <linearGradient
                      id="reconcile-row"
                      x1="44"
                      y1="40"
                      x2="128"
                      y2="91"
                    >
                      <stop stopColor="#37456A"></stop>
                      <stop offset="1" stopColor="#151A2A"></stop>
                    </linearGradient>
                  </defs>
                  <rect
                    className="workflow-icon-tile"
                    x="16"
                    y="5"
                    width="138"
                    height="132"
                    rx="25"
                    fill="url(#reconcile-tile)"
                  ></rect>
                  <g className="workflow-icon-data-flow">
                    <path
                      d="M28 49h14M28 76h14M128 62h14M128 89h14"
                      stroke="#2878FF"
                      strokeOpacity=".38"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                    <circle cx="30" cy="49" r="3" fill="#FF6B4A"></circle>
                    <circle cx="30" cy="76" r="3" fill="#6C63FF"></circle>
                    <circle cx="140" cy="62" r="3" fill="#2878FF"></circle>
                    <circle cx="140" cy="89" r="3" fill="#D7FF5F"></circle>
                  </g>
                  <g className="workflow-icon-float">
                    <g className="workflow-icon-server workflow-icon-server-1">
                      <rect
                        x="42"
                        y="35"
                        width="86"
                        height="23"
                        rx="8"
                        fill="url(#reconcile-row)"
                        stroke="#6279C8"
                        strokeOpacity=".62"
                      ></rect>
                      <circle cx="112" cy="46.5" r="4" fill="#2878FF"></circle>
                      <circle cx="122" cy="46.5" r="4" fill="#6C63FF"></circle>
                    </g>
                    <g className="workflow-icon-server workflow-icon-server-2">
                      <rect
                        x="42"
                        y="62"
                        width="86"
                        height="23"
                        rx="8"
                        fill="url(#reconcile-row)"
                        stroke="#6279C8"
                        strokeOpacity=".62"
                      ></rect>
                      <circle cx="112" cy="73.5" r="4" fill="#2878FF"></circle>
                      <circle cx="122" cy="73.5" r="4" fill="#6C63FF"></circle>
                    </g>
                    <g className="workflow-icon-server workflow-icon-server-3">
                      <rect
                        x="42"
                        y="89"
                        width="86"
                        height="23"
                        rx="8"
                        fill="url(#reconcile-row)"
                        stroke="#6279C8"
                        strokeOpacity=".62"
                      ></rect>
                      <circle cx="112" cy="100.5" r="4" fill="#2878FF"></circle>
                      <circle cx="122" cy="100.5" r="4" fill="#6C63FF"></circle>
                    </g>
                  </g>
                </svg>
              </div>
              <div>
                <h3>Reconcile</h3>
                <p>Clean records are matched to attendance and payroll.</p>
              </div>
            </article>
            <article
              className="workflow-card workflow-6"
              style={{ "--i": "5" }}
            >
              <span className="workflow-number">06</span>
              <div
                className="workflow-visual workflow-visual-6"
                aria-hidden="true"
              >
                <svg
                  className="workflow-icon-svg"
                  viewBox="0 0 170 142"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="revoke-tile"
                      x1="18"
                      y1="7"
                      x2="151"
                      y2="137"
                    >
                      <stop stopColor="#202840"></stop>
                      <stop offset=".55" stopColor="#111521"></stop>
                      <stop offset="1" stopColor="#29151D"></stop>
                    </linearGradient>
                    <linearGradient
                      id="revoke-card"
                      x1="42"
                      y1="32"
                      x2="126"
                      y2="104"
                    >
                      <stop stopColor="#35415F"></stop>
                      <stop offset="1" stopColor="#171B27"></stop>
                    </linearGradient>
                  </defs>
                  <rect
                    className="workflow-icon-tile"
                    x="16"
                    y="5"
                    width="138"
                    height="132"
                    rx="25"
                    fill="url(#revoke-tile)"
                  ></rect>
                  <g className="workflow-icon-access-cutoff">
                    <path
                      d="M27 111h48M95 111h48"
                      stroke="#FF6B4A"
                      strokeOpacity=".44"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                    <path
                      d="M80 105l10 12"
                      stroke="#FF6B4A"
                      strokeWidth="3"
                      strokeLinecap="round"
                    ></path>
                    <circle cx="27" cy="111" r="3" fill="#2878FF"></circle>
                    <circle cx="143" cy="111" r="3" fill="#FF6B4A"></circle>
                  </g>
                  <g className="workflow-icon-float">
                    <g transform="rotate(5 84 68)">
                      <rect
                        x="40"
                        y="30"
                        width="88"
                        height="76"
                        rx="13"
                        fill="url(#revoke-card)"
                        stroke="#7476B8"
                        strokeOpacity=".66"
                      ></rect>
                      <circle cx="61" cy="52" r="10" fill="#8F91A4"></circle>
                      <path d="M48 72c3-12 23-12 26 0" fill="#737687"></path>
                      <path
                        d="M84 51h27M84 65h22M51 88h47"
                        stroke="#8B90A3"
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity=".62"
                      ></path>
                    </g>
                    <g className="workflow-icon-revoke-pulse">
                      <circle cx="126" cy="94" r="17" fill="#FF5B50"></circle>
                      <path
                        d="M118 94h16"
                        stroke="#fff"
                        strokeWidth="4"
                        strokeLinecap="round"
                      ></path>
                    </g>
                  </g>
                </svg>
              </div>
              <div>
                <h3>Revoke</h3>
                <p>Access closes everywhere the moment employment ends.</p>
              </div>
            </article>
          </div>
        </div>
        <WorkflowNav total={6} />
        <div className="workflow-progress">
          <span></span>
        </div>
      </div>
    </section>
  );
}
