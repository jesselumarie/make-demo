export default function NavLink({
  label = "Routes",
  href = "#routes",
  suffix = "",
  onClick,
}) {
  return (
    <a href={href} onClick={onClick}>
      {label}
      {suffix && <> <span aria-hidden="true">{suffix}</span></>}
    </a>
  );
}
