export default function Problem() {
  return (
    <section
      className="scene scene-light problem"
      id="product"
      data-scroll="pinned"
      data-phases="4"
    >
      <div className="sticky-frame">
        <div className="container problem-grid">
          <div className="problem-copy">
            <h2>
              Punch-in is easy.{" "}
              <span className="coral">Everything after it is not.</span>
            </h2>
            <p>
              Fragmented records, delayed exits and disconnected systems turn
              one simple event into hours of manual payroll work.
            </p>
          </div>
          <div
            className="record-field"
            aria-label="Fragmented records becoming one payroll record"
          >
            <article className="record record-1" style={{ "--i": "0" }}>
              <small>01</small>
              <h3>Manual reconciliation</h3>
              <p>8–30 hours are lost rebuilding records by hand.</p>
            </article>
            <article className="record record-2" style={{ "--i": "1" }}>
              <small>02</small>
              <h3>Proxy attendance</h3>
              <p>Unverified punches quietly become payroll leakage.</p>
            </article>
            <article className="record record-3" style={{ "--i": "2" }}>
              <small>03</small>
              <h3>Exit lag</h3>
              <p>Access and payroll remain live after the employee leaves.</p>
            </article>
            <article className="record record-4" style={{ "--i": "3" }}>
              <small>04</small>
              <h3>System drift</h3>
              <p>Attendance and HRMS records fall out of sync.</p>
            </article>
            <article className="clean-record">
              <div className="clean-record-head">
                <a
                  className="logo logo-compact"
                  href="#top"
                  aria-label="Bubbl home"
                >
                  <img alt="" src="/logo.png" />
                </a>
                <span>PAYROLL READY</span>
              </div>
              <strong>One trusted record</strong>
              <div className="record-value">
                <span>Employee verified</span>
                <b>Matched</b>
              </div>
              <div className="record-value">
                <span>Shift + site</span>
                <b>Confirmed</b>
              </div>
              <div className="record-value">
                <span>Payroll export</span>
                <b>Ready</b>
              </div>
            </article>
          </div>
        </div>
        <div className="flow-trail trail-problem"></div>
      </div>
    </section>
  );
}
