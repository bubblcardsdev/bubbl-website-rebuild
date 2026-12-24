import { useEffect } from "react";
import "./Product.css";
import Nav from "../components/Nav";
import SiteFooter from "../components/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { ProductSection } from "./components/sections/ProductSection";
import { IntegrationSection } from "./components/sections/IntegrationSection";
import { StakeholderSection } from "./components/sections/StakeholderSection";
import { IndustriesSection } from "./components/sections/IndustriesSection";
import { RoiSection } from "./components/sections/RoiSection";
import { PilotSection } from "./components/sections/PilotSection";
import { ScrollEngine } from "./components/ui/ScrollEngine";
import { MobileReveal } from "./components/ui/MobileReveal";

// Product page ("/product"): ported 1:1 from the standalone bubbl-site project.
// Sections: ./components/sections   Text/data: ./lib/constants.js   Styles: ./Product.css
// Every CSS class starts with pp- so it cannot clash with the rest of the website.
export default function Product() {
  useEffect(() => {
    document.title =
      "Bubbl | One credential for attendance, access and payroll";
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      html.style.scrollBehavior = "smooth";
    return () => {
      html.style.scrollBehavior = previous;
    };
  }, []);

  return (
    <>
      {/* the site-wide navbar (Solutions menu, Resources, Product, Company) */}
      <Nav />
      <div className="pp-root">
        <a className="pp-skip-link" href="#product">
          Skip to content
        </a>
        <main id="top">
          <HeroSection />
          <div className="pp-scene-gap pp-scene-light" aria-hidden="true" />
          <ProductSection />
          <IntegrationSection />
          <StakeholderSection />
          <IndustriesSection />
          <RoiSection />
          <PilotSection />
        </main>
        <ScrollEngine />
        <MobileReveal />
      </div>
      {/* the site-wide footer */}
      <SiteFooter onHome />
    </>
  );
}
