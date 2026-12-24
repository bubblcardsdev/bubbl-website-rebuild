import { ProblemSection } from "./ProblemSection";
import { WorkflowSection } from "./WorkflowSection";

/** Product narrative: the problem, then the six-stage Bubbl workflow that resolves it. */
export function ProductSection() {
  return (
    <>
      <ProblemSection />
      <WorkflowSection />
    </>
  );
}
