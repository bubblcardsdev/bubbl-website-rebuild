// Stand-in for react-router-dom inside the legacy home bundle.
// The compiled site owns routing, so a click pushes the URL and tells its router (popstate).
// Site base path: "/" normally, "/<repo>/" on GitHub Pages.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const withBase = (to) =>
  /^(https?:|mailto:|tel:|#)/.test(to) || !to.startsWith("/") ? to : BASE + to;

export function Link({ to, children, onClick, ...rest }) {
  const target = withBase(to);
  const handle = (e) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target ||
      /^(https?:|mailto:|tel:)/.test(to)
    )
      return;
    e.preventDefault();
    window.history.pushState({}, "", target);
    window.dispatchEvent(new PopStateEvent("popstate"));
    if (!to.includes("#")) window.scrollTo(0, 0);
  };
  return (
    <a href={target} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
