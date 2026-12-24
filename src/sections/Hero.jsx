export default function Hero() {
  return (
    <section
      className="scene scene-dark hero"
      data-scroll="pinned"
      data-phases="4"
    >
      <div className="sticky-frame hero-frame">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>
              One credential for <span className="coral">attendance,</span>{" "}
              <span className="indigo">access</span> and{" "}
              <span className="lime">payroll</span> reconciliation.
            </h1>
            <p>
              Bubbl turns every workforce tap into clean, payroll-ready data —
              without storing biometrics or replacing your existing HRMS.
            </p>
            <div className="hero-actions">
              <a className="button  button-split-hover" href="/contact">
                <span>Book a Design Partner Pilot</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#proof">
                Calculate payroll leakage <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="hero-note">
              Attendance. Access. Payroll. All connected.
            </p>
          </div>
          <div
            className="reader-scene"
            data-continuous-motion="true"
            aria-label="A Bubbl workforce ID tapping an NFC terminal and being verified on an iPhone"
          >
            <div className="reader-aura"></div>
            <div className="reader" aria-hidden="true">
              <span className="iphone-side-button iphone-side-button-top"></span>
              <span className="iphone-side-button iphone-side-button-bottom"></span>
              <div className="iphone-screen">
                <span className="iphone-island"></span>
                <div className="iphone-status-bar">
                  <span>9:41</span>
                  <span className="iphone-signal">
                    <i></i>
                    <i></i>
                    <i></i>
                  </span>
                </div>
                <div className="iphone-app">
                  <a
                    className="logo logo-compact"
                    href="#top"
                    aria-label="Bubbl home"
                  >
                    <img alt="" src="/logo.png" />
                  </a>
                  <span className="iphone-app-name">Bubbl attendance</span>
                </div>
                <div className="iphone-attendance">
                  <span className="iphone-kicker">SITE CHECK-IN</span>
                  <div className="iphone-tap-mark">
                    <span></span>
                    <i></i>
                    <i></i>
                  </div>
                  <div className="iphone-state iphone-state-ready">
                    <strong>Ready to tap</strong>
                    <span>Hold your workforce ID near the terminal</span>
                  </div>
                  <div className="iphone-state iphone-state-verified">
                    <strong>Credential verified</strong>
                    <span>Attendance recorded · 09:41</span>
                  </div>
                </div>
                <div className="iphone-worker">
                  <span>AM</span>
                  <div>
                    <strong>Alex Morgan</strong>
                    <small>Production · Shift A</small>
                  </div>
                </div>
                <span className="iphone-home-bar"></span>
                <span className="reader-reflection"></span>
              </div>
            </div>
            <div className="tap-terminal" aria-hidden="true">
              <span className="terminal-edge"></span>
              <div className="terminal-face">
                <div className="terminal-contactless">
                  <span className="contactless-dot"></span>
                </div>
                <span className="terminal-prompt">TAP CREDENTIAL</span>
                <div className="terminal-lights">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span className="terminal-reflection"></span>
              </div>
            </div>
            <ol className="sync-list">
              <li style={{ "--i": "0" }}>
                <i></i>
                <span>Tap</span>
              </li>
              <li style={{ "--i": "1" }}>
                <i></i>
                <span>Verify</span>
              </li>
              <li style={{ "--i": "2" }}>
                <i></i>
                <span>Sync</span>
              </li>
              <li style={{ "--i": "3" }}>
                <i></i>
                <span>Reconcile</span>
              </li>
            </ol>
            <div className="data-orbit orbit-one"></div>
            <div className="data-orbit orbit-two"></div>
          </div>
        </div>
        <p className="scroll-cue">
          Scroll to follow the record <span>↓</span>
        </p>
      </div>
    </section>
  );
}
