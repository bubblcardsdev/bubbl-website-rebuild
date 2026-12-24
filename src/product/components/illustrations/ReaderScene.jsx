import { PhoneMockup } from "./PhoneMockup";
import { HERO_STEPS } from "../../lib/constants";
import { cssVars } from "../../lib/animations";

/** Hero illustration: workforce ID phone tapping an NFC terminal, with the sync sequence beneath. */
export function ReaderScene() {
  return (
    <div
      className="pp-reader-scene"
      data-continuous-motion="true"
      aria-label="A Bubbl workforce ID tapping an NFC terminal and being verified on an iPhone"
    >
      <div className="pp-reader-aura" />
      <PhoneMockup />
      <div className="pp-tap-terminal" aria-hidden="true">
        <span className="pp-terminal-edge" />
        <div className="pp-terminal-face">
          <div className="pp-terminal-contactless">
            <span className="pp-contactless-dot" />
          </div>
          <span className="pp-terminal-prompt">TAP CREDENTIAL</span>
          <div className="pp-terminal-lights">
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="pp-terminal-reflection" />
        </div>
      </div>
      <ol className="pp-sync-list">
        {HERO_STEPS.map((step, index) => (
          <li
            key={step}
            style={cssVars({
              "--i": index,
            })}
          >
            <i />
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <div className="pp-data-orbit pp-orbit-one" />
      <div className="pp-data-orbit pp-orbit-two" />
    </div>
  );
}
