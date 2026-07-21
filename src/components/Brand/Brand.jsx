import Icon from "../Icon/Icon.jsx";

export default function Brand({
  label = "Wayfinder",
  href = "#top",
  showMark = true,
  variant = "header",
}) {
  const classes = ["brand", variant === "footer" && "footer-brand"]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} href={href} aria-label={`${label} home`}>
      {showMark && (
        <span className="brand-mark">
          <Icon name="compass" />
        </span>
      )}
      <span>{label}</span>
    </a>
  );
}
