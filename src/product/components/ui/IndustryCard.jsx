import { useRef, useState } from "react";
import { cssVars } from "../../lib/animations";
/** Industry card: the line icon is the resting state, a looping motion clip plays on hover, focus or tap. */
export function IndustryCard({ index, name, video, children }) {
  const videoRef = useRef(null);
  const pointerType = useRef("mouse");
  const resetTimer = useRef(0);
  const [playing, setPlaying] = useState(false);
  const play = () => {
    const el = videoRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    window.clearTimeout(resetTimer.current);
    setPlaying(true);
    void el.play().catch(() => setPlaying(false));
  };
  const stop = () => {
    const el = videoRef.current;
    setPlaying(false);
    if (!el) return;
    // Let the clip fade out before rewinding so the first frame never flashes.
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      el.pause();
      el.currentTime = 0;
    }, 500);
  };
  return (
    <article
      className="pp-industry-card"
      data-playing={playing}
      style={cssVars({
        "--i": index,
      })}
      tabIndex={0}
      aria-label={name}
      onPointerDown={(event) => {
        pointerType.current = event.pointerType;
      }}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") play();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") stop();
      }}
      onClick={() => {
        if (pointerType.current === "touch") (playing ? stop : play)();
      }}
      onFocus={play}
      onBlur={stop}
    >
      <div
        className={`pp-industry-visual pp-industry-visual-${index + 1}`}
        aria-hidden="true"
      >
        {children}
      </div>
      <video
        ref={videoRef}
        className="pp-industry-video"
        src={video}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      <h3>{name}</h3>
    </article>
  );
}
