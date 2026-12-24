import { WorkforceCredential } from "../illustrations/WorkforceCredential";
import { Scene } from "../ui/Scene";
import { PROBLEMS, pad2 } from "../../lib/constants";
import { cssVars } from "../../lib/animations";
export function ProblemSection() {
  return (
    <Scene
      className="pp-problem"
      id="product"
      tone="light"
      scroll="pinned"
      phases={4}
    >
      <div className="pp-sticky-frame">
        <div className="pp-container pp-problem-grid">
          <div className="pp-problem-copy">
            <p className="pp-eyebrow">The problem</p>
            <h2>
              Punch-in is easy.{" "}
              <span className="pp-coral">Everything after it is not.</span>
            </h2>
            <p>
              Fragmented records, delayed exits and disconnected systems turn
              one simple event into hours of manual payroll work.
            </p>
          </div>
          <div
            className="pp-record-field"
            aria-label="Fragmented records becoming one payroll record"
          >
            {PROBLEMS.map((problem, index) => (
              <article
                className={`pp-record pp-record-${index + 1}`}
                key={problem.title}
                style={cssVars({
                  "--i": index,
                })}
              >
                <small>{pad2(index + 1)}</small>
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </article>
            ))}
            <WorkforceCredential />
          </div>
        </div>
        <div className="pp-flow-trail pp-trail-problem" />
      </div>
    </Scene>
  );
}
