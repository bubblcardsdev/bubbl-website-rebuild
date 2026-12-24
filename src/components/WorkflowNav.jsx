import { useEffect, useState } from "react";

// "1 / 6" counter with Previous / Next buttons for the workflow cards.
// On small screens the cards scroll sideways; this also lets you drag them with a mouse.
export default function WorkflowNav({ total }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const viewport = document.querySelector(".workflow-viewport");
    if (!viewport) return;
    const step = () => {
      const card = viewport.querySelector(".workflow-card");
      return card ? card.offsetWidth + 14 : viewport.clientWidth * 0.8;
    };
    const onScroll = () => {
      const i = Math.round(viewport.scrollLeft / step());
      setIndex(Math.max(0, Math.min(total - 1, i)));
    };

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    const isSmall = () => window.matchMedia("(max-width: 1000px)").matches;
    const onDown = (e) => {
      if (e.pointerType === "mouse" && isSmall()) {
        dragging = true;
        moved = false;
        startX = e.clientX;
        startLeft = viewport.scrollLeft;
      }
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) {
        moved = true;
        viewport.setAttribute("data-drag", "true");
      }
      viewport.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      viewport.removeAttribute("data-drag");
      if (moved) {
        viewport.scrollTo({
          left: Math.round(viewport.scrollLeft / step()) * step(),
          behavior: "smooth",
        });
      }
    };

    viewport.addEventListener("scroll", onScroll, { passive: true });
    viewport.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    onScroll();
    return () => {
      viewport.removeEventListener("scroll", onScroll);
      viewport.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [total]);

  const scrollByCard = (direction) => {
    const viewport = document.querySelector(".workflow-viewport");
    const card = viewport?.querySelector(".workflow-card");
    if (viewport && card) {
      viewport.scrollBy({
        left: direction * (card.offsetWidth + 14),
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      className="workflow-nav"
      role="group"
      aria-label="Browse workflow steps"
    >
      <button
        type="button"
        aria-label="Previous step"
        disabled={index === 0}
        onClick={() => scrollByCard(-1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.5 5.5 8 12l6.5 6.5" />
        </svg>
      </button>
      <span className="workflow-count" aria-live="polite">
        <b>{index + 1}</b> / {total}
      </span>
      <button
        type="button"
        aria-label="Next step"
        disabled={index === total - 1}
        onClick={() => scrollByCard(1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9.5 5.5 16 12l-6.5 6.5" />
        </svg>
      </button>
    </div>
  );
}
