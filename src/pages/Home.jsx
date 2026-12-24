import { useEffect, useRef } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Hero from "../sections/Hero";
import Problem from "../sections/Problem";
import Workflow from "../sections/Workflow";
import Integration from "../sections/Integration";
import Stakeholders from "../sections/Stakeholders";
import Industries from "../sections/Industries";
import Roi from "../sections/Roi";
import Pilot from "../sections/Pilot";
import { useScrollScenes } from "../hooks/useScrollScenes";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

// The landing page ("/"). Each section lives in src/sections/ -
// open one of those files to change its text, markup or layout.
export default function Home() {
  const mainRef = useRef(null);
  useScrollScenes(mainRef);
  useSmoothScroll();

  useEffect(() => {
    document.title =
      "Bubbl | One credential for attendance, access and payroll";
  }, []);

  return (
    <main id="top" ref={mainRef}>
      <Nav />
      <Hero />
      <Problem />
      <Workflow />
      <Integration />
      <Stakeholders />
      <Industries />
      <Roi />
      <Pilot />
      <Footer onHome />
    </main>
  );
}
