import { Logo } from "../ui/Logo";

/** CSS-built iPhone showing the Bubbl attendance check-in states (ready → verified). */
export function PhoneMockup() {
  return (
    <div className="pp-reader" aria-hidden="true">
      <span className="pp-iphone-side-button pp-iphone-side-button-top" />
      <span className="pp-iphone-side-button pp-iphone-side-button-bottom" />
      <div className="pp-iphone-screen">
        <span className="pp-iphone-island" />
        <div className="pp-iphone-status-bar">
          <span>9:41</span>
          <span className="pp-iphone-signal">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="pp-iphone-app">
          <Logo variant="mark" compact />
          <span className="pp-iphone-app-name">Bubbl</span>
        </div>
        <div className="pp-iphone-attendance">
          <span className="pp-iphone-kicker">SITE ENTRY</span>
          <div className="pp-iphone-tap-mark">
            <span />
            <i />
            <i />
          </div>
          <div className="pp-iphone-state pp-iphone-state-ready">
            <strong>Ready to tap</strong>
            <span>Hold your workforce ID near the terminal</span>
          </div>
          <div className="pp-iphone-state pp-iphone-state-verified">
            <strong>Credential verified</strong>
            <span>Attendance recorded · 09:41</span>
          </div>
          <div className="pp-iphone-state pp-iphone-state-synced">
            <strong>Syncing to HRMS</strong>
            <span>Record sent to attendance and payroll</span>
          </div>
          <div className="pp-iphone-state pp-iphone-state-reconciled">
            <strong>Payroll reconciled</strong>
            <span>Record matched · export ready</span>
          </div>
        </div>
        <div className="pp-iphone-worker">
          <span>AM</span>
          <div>
            <strong>Alex Morgan</strong>
            <small>Production · Shift A</small>
          </div>
        </div>
        <span className="pp-iphone-home-bar" />
        <span className="pp-reader-reflection" />
      </div>
    </div>
  );
}
