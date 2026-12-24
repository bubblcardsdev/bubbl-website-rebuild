import { Link } from "react-router-dom";

// The pill "Book a trial" style button used in the nav, menus and footer.
export default function Button({
  children,
  href = "/contact",
  secondary = false,
  splitHover = false,
}) {
  const className = [
    "button",
    secondary && "button-secondary",
    splitHover && "button-split-hover",
  ]
    .filter(Boolean)
    .join(" ");
  const internal = href.startsWith("/");
  const Tag = internal ? Link : "a";
  return (
    <Tag className={className} {...{ [internal ? "to" : "href"]: href }}>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </Tag>
  );
}
