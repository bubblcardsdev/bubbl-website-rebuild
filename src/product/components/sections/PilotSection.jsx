import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { Scene } from "../ui/Scene";
import { CONTACT_EMAIL, PILOT_STEPS, pad2 } from "../../lib/constants";
import { cssVars } from "../../lib/animations";
export function PilotSection() {
  return (
    <Scene
      className="pp-pilot"
      id="pilot"
      tone="light"
      scroll="pinned"
      phases={3}
    >
      <div className="pp-sticky-frame">
        <div className="pp-container pp-pilot-layout">
          <div className="pp-pilot-copy">
            <p className="pp-eyebrow">Design partner pilot</p>
            <h2>A decisive 90 days.</h2>
            <p>
              Prove attendance accuracy, reconciliation time and leakage
              reduction at one site.
            </p>
            <div className="pp-hero-actions">
              <Button href="#pilot" splitHover>
                Book a Design Partner Pilot
              </Button>
              <Button href={`mailto:${CONTACT_EMAIL}`} secondary splitHover>
                Talk to our team
              </Button>
            </div>
          </div>
          <div className="pp-pilot-journey">
            {PILOT_STEPS.map((step, index) => (
              <article
                className={`pp-pilot-step pp-pilot-step-${index + 1}`}
                key={step.title}
                style={cssVars({
                  "--i": index,
                })}
              >
                <small>
                  {pad2(index + 1)} / {pad2(PILOT_STEPS.length)}
                </small>
                <div className="pp-pilot-object" aria-hidden="true">
                  <i />
                  <i />
                  <b />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
            <div className="pp-pilot-orbit">
              <Logo variant="mark" compact />
              <span>
                90
                <br />
                DAYS
              </span>
            </div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
