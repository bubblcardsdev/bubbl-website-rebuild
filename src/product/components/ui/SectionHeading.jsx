/** Eyebrow + h2 on the left, supporting copy on the right. */
export function SectionHeading({ eyebrow, title, children }) {
  return (
    <>
      <div>
        <p className="pp-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children ? <p>{children}</p> : null}
    </>
  );
}
