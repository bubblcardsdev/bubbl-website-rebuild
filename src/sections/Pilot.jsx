export default function Pilot() {
  return (
    <section
      className="scene scene-light pilot"
      id="pilot"
      data-scroll="pinned"
      data-phases="3"
    >
      <div className="sticky-frame">
        <div className="container pilot-layout">
          <div className="pilot-copy">
            <h2>A decisive 90 days.</h2>
            <p>
              Prove attendance accuracy, reconciliation time and leakage
              reduction at one site.
            </p>
            <div className="hero-actions">
              <a className="button  button-split-hover" href="/contact">
                <span>Book a Design Partner Pilot</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="mailto:hello@bubbl.work">
                Talk to our team <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="pilot-journey">
            <article className="pilot-step pilot-step-1" style={{ "--i": "0" }}>
              <small>01 / 03</small>
              <div className="pilot-object" aria-hidden="true">
                <i></i>
                <i></i>
                <b></b>
              </div>
              <h3>Measure</h3>
              <p>Baseline payroll leakage, disputes and reconciliation time.</p>
            </article>
            <article className="pilot-step pilot-step-2" style={{ "--i": "1" }}>
              <small>02 / 03</small>
              <div className="pilot-object" aria-hidden="true">
                <i></i>
                <i></i>
                <b></b>
              </div>
              <h3>Prove</h3>
              <p>Run Bubbl at one site with 200–500 employees.</p>
            </article>
            <article className="pilot-step pilot-step-3" style={{ "--i": "2" }}>
              <small>03 / 03</small>
              <div className="pilot-object" aria-hidden="true">
                <i></i>
                <i></i>
                <b></b>
              </div>
              <h3>Decide</h3>
              <p>Convert with evidence — or stop without lock-in.</p>
            </article>
            <div className="pilot-orbit">
              <a
                className="logo logo-compact"
                href="#top"
                aria-label="Bubbl home"
              >
                <img alt="" src="/logo.png" />
              </a>
              <span>
                90
                <br />
                DAYS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
