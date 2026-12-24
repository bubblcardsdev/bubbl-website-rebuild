import Typewriter from "../components/Typewriter";

export default function Roi() {
  return (
    <section
      className="scene scene-dark roi"
      id="proof"
      data-scroll="pinned"
      data-phases="4"
    >
      <div className="sticky-frame roi-frame">
        <div className="roi-transition-trail" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div className="metric-stream" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div className="container roi-grid">
          <div className="roi-copy">
            <h2>Connected data becomes visible value.</h2>
            <p>
              Real-world data from customer discussions and internal modelling.
            </p>
            <a className="text-link" href="/solutions/finance">
              Calculate potential savings <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="metric-grid">
            <article
              className="metric-card"
              data-roi-type-card="true"
              style={{ "--i": "0" }}
            >
              <small>
                <Typewriter delay="0">01</Typewriter>
              </small>
              <div className="metric-viz" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <b></b>
              </div>
              <strong>
                <Typewriter delay="0.12">8–30</Typewriter>
              </strong>
              <em>
                <Typewriter delay="0.28">hrs / month</Typewriter>
              </em>
              <span>
                <Typewriter delay="0.42">reconciliation reported</Typewriter>
              </span>
            </article>
            <article
              className="metric-card"
              data-roi-type-card="true"
              style={{ "--i": "1" }}
            >
              <small>
                <Typewriter delay="0">02</Typewriter>
              </small>
              <div className="metric-viz" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <b></b>
              </div>
              <strong>
                <Typewriter delay="0.12">₹38L</Typewriter>
              </strong>
              <em>
                <Typewriter delay="0.28">per year</Typewriter>
              </em>
              <span>
                <Typewriter delay="0.42">
                  modelled leakage for 500 people
                </Typewriter>
              </span>
            </article>
            <article
              className="metric-card"
              data-roi-type-card="true"
              style={{ "--i": "2" }}
            >
              <small>
                <Typewriter delay="0">03</Typewriter>
              </small>
              <div className="metric-viz" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <b></b>
              </div>
              <strong>
                <Typewriter delay="0.12">₹200</Typewriter>
              </strong>
              <em>
                <Typewriter delay="0.28">PEPM</Typewriter>
              </em>
              <span>
                <Typewriter delay="0.42">target list price</Typewriter>
              </span>
            </article>
            <article
              className="metric-card"
              data-roi-type-card="true"
              style={{ "--i": "3" }}
            >
              <small>
                <Typewriter delay="0">04</Typewriter>
              </small>
              <div className="metric-viz" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <b></b>
              </div>
              <strong>
                <Typewriter delay="0.12">&lt;6</Typewriter>
              </strong>
              <em>
                <Typewriter delay="0.28">months</Typewriter>
              </em>
              <span>
                <Typewriter delay="0.42">modelled payback</Typewriter>
              </span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
