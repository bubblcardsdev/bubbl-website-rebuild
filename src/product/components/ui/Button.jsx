import { Link } from "react-router-dom";

/** Pill button with the arrow chip. "#hash" and mailto: links are plain anchors, "/path" links use the router. */
export function Button({
  children,
  href = "#pilot",
  secondary = false,
  splitHover = false,
}) {
  const className = [
    "pp-button",
    secondary ? "pp-button-secondary" : "",
    splitHover ? "pp-button-split-hover" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </>
  );
  return href.startsWith("/") ? (
    <Link className={className} to={href}>
      {content}
    </Link>
  ) : (
    <a className={className} href={href}>
      {content}
    </a>
  );
}
