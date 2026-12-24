import { workflowIcons } from "../illustrations/WorkflowIcons";
import { Scene } from "../ui/Scene";
import { WORKFLOW } from "../../lib/constants";
import { cssVars } from "../../lib/animations";
export function WorkflowSection() {
  return (
    <Scene
      className="pp-workflow-section"
      id="workflow"
      tone="dark"
      scroll="pinned"
      phases={6}
    >
      <div className="pp-sticky-frame pp-workflow-frame">
        <div className="pp-container pp-workflow-heading">
          <div>
            <p className="pp-eyebrow">The Bubbl workflow</p>
            <h2>One tap. Six coordinated moves.</h2>
          </div>
          <p>Vertical scroll guides every record from issue to exit.</p>
        </div>
        <div className="pp-workflow-viewport">
          <div className="pp-workflow-track">
            {WORKFLOW.map((step, index) => {
              const Icon = workflowIcons[index];
              return (
                <article
                  className={`pp-workflow-card pp-workflow-${index + 1}`}
                  key={step.title}
                  style={cssVars({
                    "--i": index,
                  })}
                >
                  <div
                    className={`pp-workflow-visual pp-workflow-visual-${index + 1}`}
                    aria-hidden="true"
                  >
                    {Icon ? <Icon /> : null}
                  </div>
                  <div>
                    <h3>{step.title}</h3>
                    <ul className="pp-workflow-points">
                      {step.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <div className="pp-workflow-progress">
          <span />
        </div>
      </div>
    </Scene>
  );
}
