export default function Integration() {
  return (
    <section
      className="scene scene-light integration"
      id="solutions"
      data-scroll="pinned"
      data-phases="3"
    >
      <div className="sticky-frame">
        <div className="container integration-grid">
          <div
            className="system-map"
            aria-label="Bubbl connecting existing systems"
          >
            <div className="system-network-lines" aria-hidden="true">
              <svg viewBox="0 0 640 600" preserveAspectRatio="none">
                <path pathLength="1" d="M150 130L320 300"></path>
                <path pathLength="1" d="M150 270L320 300"></path>
                <path pathLength="1" d="M150 410L320 300"></path>
                <path pathLength="1" d="M490 65L320 300"></path>
                <path pathLength="1" d="M490 155L320 300"></path>
                <path pathLength="1" d="M490 245L320 300"></path>
                <path pathLength="1" d="M490 345L320 300"></path>
                <path pathLength="1" d="M490 435L320 300"></path>
                <path pathLength="1" d="M490 525L320 300"></path>
              </svg>
            </div>
            <small className="system-group-label system-group-label-left">
              Your existing setup
            </small>
            <span className="system-cell system-cell-left system-cell-left-1">
              Access readers
            </span>
            <span className="system-cell system-cell-left system-cell-left-2">
              Attendance tools
            </span>
            <span className="system-cell system-cell-left system-cell-left-3">
              Site infrastructure
            </span>
            <div className="bubbl-hub">
              <a
                className="logo logo-compact"
                href="#top"
                aria-label="Bubbl home"
              >
                <img alt="" src="/logo.png" />
              </a>
              <span>
                CONNECTED
                <br />
                WORKFORCE
                <br />
                LAYER
              </span>
            </div>
            <small className="system-group-label system-group-label-right">
              Your systems
            </small>
            <span className="system-cell system-cell-right system-cell-right-1">
              ZOHO
            </span>
            <span className="system-cell system-cell-right system-cell-right-2">
              keka
            </span>
            <span className="system-cell system-cell-right system-cell-right-3">
              greytHR
            </span>
            <span className="system-cell system-cell-right system-cell-right-4">
              Darwinbox
            </span>
            <span className="system-cell system-cell-right system-cell-right-5">
              SAP
            </span>
            <span className="system-cell system-cell-right system-cell-right-6">
              + more
            </span>
          </div>
          <div className="integration-copy">
            <h2>
              No rip-and-replace. Bubbl sits between the systems you already
              run.
            </h2>
            <p>
              A central, auditable identity layer connects site hardware to
              attendance, HRMS and payroll.
            </p>
            <a className="text-link" href="/solutions/it">
              Explore integrations <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
