export default function Eyebrow({
  label = "Small plans for open days",
  tone = "default",
  showRule = true,
}) {
  const classes = ["eyebrow", tone === "light" && "eyebrow-light"]
    .filter(Boolean)
    .join(" ");

  return (
    <p className={classes}>
      {showRule && <span aria-hidden="true" />}
      {label}
    </p>
  );
}
