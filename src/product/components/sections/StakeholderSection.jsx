import { roleIcons } from "../illustrations/RoleIcons";
import { Scene } from "../ui/Scene";
import { SectionHeading } from "../ui/SectionHeading";
import { STAKEHOLDERS } from "../../lib/constants";
import { cssVars } from "../../lib/animations";
export function StakeholderSection() {
  return (
    <Scene className="pp-stakeholders" tone="dark" scroll="pinned">
      <div className="pp-sticky-frame">
        <div className="pp-container">
          <div className="pp-section-heading">
            <SectionHeading
              eyebrow="Built for every stakeholder"
              title={
                <>
                  One product.
                  <br />
                  Four reasons to say yes.
                </>
              }
            >
              Different stakeholders. One outcome: accurate attendance and
              protected payroll.
            </SectionHeading>
          </div>
          <div className="pp-stakeholder-grid">
            {STAKEHOLDERS.map((role, index) => {
              const Icon = roleIcons[index];
              return (
                <article
                  className="pp-stakeholder-card"
                  key={role.title}
                  style={cssVars({
                    "--i": index,
                  })}
                >
                  <div
                    className={`pp-role-visual pp-role-visual-${index + 1}`}
                    aria-hidden="true"
                  >
                    {Icon ? <Icon /> : null}
                  </div>
                  <div className="pp-stakeholder-content">
                    <h3>{role.title}</h3>
                    <p>{role.text}</p>
                    <span aria-hidden="true">↗</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </Scene>
  );
}
