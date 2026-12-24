import { ReaderScene } from "../illustrations/ReaderScene";
import { Button } from "../ui/Button";
import { Scene } from "../ui/Scene";
export function HeroSection() {
  return (
    <Scene className="pp-hero" tone="dark" scroll="pinned" phases={4} visible>
      <div className="pp-sticky-frame pp-hero-frame">
        <div className="pp-container pp-hero-grid">
          <div className="pp-hero-copy">
            <p className="pp-eyebrow">
              Attendance. Access. Payroll. All connected.
            </p>
            <h1>
              One credential for <span className="pp-coral">attendance,</span>{" "}
              <span className="pp-indigo">access</span> and{" "}
              <span className="pp-lime">payroll</span> reconciliation.
            </h1>
            <p>
              Bubbl turns every workforce tap into clean data that is ready for
              payroll, without storing biometrics or replacing your existing
              HRMS.
            </p>
            <div className="pp-hero-actions">
              <Button href="#pilot" splitHover>
                Book a Design Partner Pilot
              </Button>
              <Button href="#proof" secondary splitHover>
                Calculate payroll leakage
              </Button>
            </div>
          </div>
          <ReaderScene />
        </div>
        <p className="pp-scroll-cue">
          Scroll to follow the record <span>↓</span>
        </p>
      </div>
    </Scene>
  );
}
