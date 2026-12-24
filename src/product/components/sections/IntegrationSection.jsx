import { Logo } from "../ui/Logo";
import { Button } from "../ui/Button";
import { Scene } from "../ui/Scene";
import {
  NETWORK_SPOKES,
  SYSTEMS_LEFT,
  SYSTEMS_RIGHT,
} from "../../lib/constants";
export function IntegrationSection() {
  return (
    <Scene
      className="pp-integration"
      id="solutions"
      tone="light"
      scroll="pinned"
      phases={3}
    >
      <div className="pp-sticky-frame">
        <div className="pp-container pp-integration-grid">
          <div
            className="pp-system-map"
            aria-label="Bubbl connecting existing systems"
          >
            <div className="pp-system-network-lines" aria-hidden="true">
              <svg viewBox="0 0 640 600" preserveAspectRatio="none">
                {NETWORK_SPOKES.map((d) => (
                  <path key={d} pathLength={1} d={d} />
                ))}
              </svg>
            </div>
            <small className="pp-system-group-label pp-system-group-label-left">
              Your existing setup
            </small>
            {SYSTEMS_LEFT.map((name, index) => (
              <span
                className={`pp-system-cell pp-system-cell-left pp-system-cell-left-${index + 1}`}
                key={name}
              >
                {name}
              </span>
            ))}
            <div className="pp-bubbl-hub">
              <Logo variant="mark" compact />
              <span>
                CONNECTED
                <br />
                WORKFORCE
                <br />
                LAYER
              </span>
            </div>
            <small className="pp-system-group-label pp-system-group-label-right">
              Your systems
            </small>
            {SYSTEMS_RIGHT.map((name, index) => (
              <span
                className={`pp-system-cell pp-system-cell-right pp-system-cell-right-${index + 1}`}
                key={name}
              >
                {name}
              </span>
            ))}
          </div>
          <div className="pp-integration-copy">
            <p className="pp-eyebrow">Plug and play</p>
            <h2>
              No need to replace anything. Bubbl sits between the systems you
              already run.
            </h2>
            <p>
              A central, auditable identity layer connects site hardware to
              attendance, HRMS and payroll.
            </p>
            <Button href="#pilot" secondary splitHover>
              Explore integrations
            </Button>
          </div>
        </div>
      </div>
    </Scene>
  );
}
