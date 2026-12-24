export function Logo({ variant = "mark-with-name", compact = false }) {
  const full = variant === "full";
  const classes = [
    "pp-logo",
    full ? "pp-header-logo" : "",
    compact ? "pp-logo-compact" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <a className={classes} href="#top" aria-label="Bubbl home">
      <img
        className={full ? "pp-logo-on-dark" : undefined}
        src={
          full
            ? `${import.meta.env.BASE_URL}product/images/bubbl-logo.png`
            : `${import.meta.env.BASE_URL}product/images/bubbl-mark.png`
        }
        alt={full ? "Bubbl" : ""}
        width={full ? 762 : 204}
        height={191}
      />
      {full && (
        <img
          className="pp-logo-on-light"
          src={`${import.meta.env.BASE_URL}product/images/bubbl-logo-dark.png`}
          alt=""
          width={762}
          height={191}
          aria-hidden="true"
        />
      )}
      {variant === "mark-with-name" && !compact && <span>bubbl</span>}
    </a>
  );
}
