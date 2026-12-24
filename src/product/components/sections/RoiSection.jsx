import { metricIcons } from "../illustrations/MetricIcons";
import { Button } from "../ui/Button";
import { Scene } from "../ui/Scene";
import { METRICS } from "../../lib/constants";
import { cssVars, roiSceneStyle } from "../../lib/animations";
/**
 * Typewriter text. The ghost span reserves the final layout (and carries the accessible label);
 * ScrollEngine types the value span in as the section scrolls.
 */
function RoiTypeText({ children, delay }) {
  return (
    <span
      className="pp-roi-typewriter"
      data-roi-type-text={children}
      data-roi-type-delay={delay}
      data-writing="false"
      aria-label={children}
    >
      <span className="pp-roi-typewriter-ghost" aria-hidden="true">
        {children}
      </span>
      <span
        className="pp-roi-typewriter-value"
        data-roi-type-value="true"
        aria-hidden="true"
      />
    </span>
  );
}
export function RoiSection() {
  return (
    <Scene
      className="pp-roi"
      id="proof"
      tone="dark"
      scroll="pinned"
      phases={4}
      style={roiSceneStyle}
    >
      <div className="pp-sticky-frame pp-roi-frame">
        <div className="pp-roi-transition-trail" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="pp-container pp-roi-grid">
          <div className="pp-roi-copy">
            <p className="pp-eyebrow">ROI / leakage proof</p>
            <h2>Connected data becomes visible value.</h2>
            <p>Data from real customer discussions and internal modelling.</p>
            <Button href="#pilot" secondary splitHover>
              Calculate potential savings
            </Button>
          </div>
          <div className="pp-metric-grid">
            {METRICS.map((metric, index) => {
              const Icon = metricIcons[index];
              return (
                <article
                  className="pp-metric-card"
                  data-roi-type-card="true"
                  key={metric.value}
                  style={cssVars({
                    "--i": index,
                  })}
                >
                  <div className="pp-metric-viz" aria-hidden="true">
                    {Icon ? <Icon /> : null}
                  </div>
                  <strong>
                    <RoiTypeText delay={0.12}>{metric.value}</RoiTypeText>
                  </strong>
                  <em>
                    <RoiTypeText delay={0.28}>{metric.unit}</RoiTypeText>
                  </em>
                  <span>
                    <RoiTypeText delay={0.42}>{metric.caption}</RoiTypeText>
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </Scene>
  );
}
