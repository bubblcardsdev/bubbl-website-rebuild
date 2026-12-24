// Text that "types itself" as the ROI section scrolls in.
// The scroll hook (useScrollScenes) fills the value span.
export default function Typewriter({ children, delay = 0 }) {
  return (
    <span
      className="roi-typewriter"
      data-roi-type-text={children}
      data-roi-type-delay={Number(delay)}
      aria-label={children}
    >
      <span className="roi-typewriter-ghost" aria-hidden="true">
        {children}
      </span>
      <span
        className="roi-typewriter-value"
        data-roi-type-value="true"
        aria-hidden="true"
      />
    </span>
  );
}
