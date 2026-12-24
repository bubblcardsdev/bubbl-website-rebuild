import { industryIcons } from "../illustrations/IndustryIcons";
import { Button } from "../ui/Button";
import { IndustryCard } from "../ui/IndustryCard";
import { Scene } from "../ui/Scene";
import { INDUSTRIES } from "../../lib/constants";
export function IndustriesSection() {
  return (
    <Scene className="pp-industries" tone="light" scroll="pinned">
      <div className="pp-sticky-frame">
        <div className="pp-container pp-industries-grid">
          <div className="pp-industries-copy">
            <p className="pp-eyebrow">Where Bubbl wins first</p>
            <h2>Built for teams that run shifts across many sites.</h2>
            <p>
              Proven value in distributed workforces where attendance directly
              impacts payroll.
            </p>
            <Button href="#pilot" secondary splitHover>
              View all industries
            </Button>
          </div>
          <div className="pp-industry-list">
            {INDUSTRIES.map((industry, index) => {
              const Icon = industryIcons[index];
              return (
                <IndustryCard
                  key={industry.name}
                  index={index}
                  name={industry.name}
                  video={industry.video}
                >
                  {Icon ? <Icon /> : null}
                </IndustryCard>
              );
            })}
          </div>
        </div>
      </div>
    </Scene>
  );
}
