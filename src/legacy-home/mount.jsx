import { createRoot } from "react-dom/client";
import "../product/Product.css";
import { HeroSection } from "../product/components/sections/HeroSection";
import { ProductSection } from "../product/components/sections/ProductSection";
import { StakeholderSection } from "../product/components/sections/StakeholderSection";
import { IndustriesSection } from "../product/components/sections/IndustriesSection";
import { ScrollEngine } from "../product/components/ui/ScrollEngine";
import { MobileReveal } from "../product/components/ui/MobileReveal";

// The earlier home page body (sections + its scroll animations), without its own navbar/footer.
// It is split in two so the compiled site can place the updated Integration section between them:
//   "top"    = hero, problem, workflow (+ the scroll engine that drives every [data-scroll] scene)
//   "bottom" = stakeholders, industries (the old ROI and "decisive 90 days" sections were replaced by the Vercel ones)
function LegacyHomeBody({ part }) {
  return (
    <div className="pp-root">
      <main id={`legacy-${part}`}>
        {part === "top" ? (
          <>
            <HeroSection />
            <div className="pp-scene-gap pp-scene-light" aria-hidden="true" />
            <ProductSection />
          </>
        ) : (
          <>
            <StakeholderSection />
            <IndustriesSection />
          </>
        )}
      </main>
      {part === "top" && <ScrollEngine />}
      <MobileReveal />
    </div>
  );
}

export function mount(el, part = "top") {
  const root = createRoot(el);
  root.render(<LegacyHomeBody part={part} />);
  return () => root.unmount();
}
