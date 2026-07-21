import Icon from "../Icon/Icon.jsx";

export default function IconButton({
  label = "Open menu",
  icon = "menu",
  expanded = false,
  disabled = false,
  className = "",
  onClick,
}) {
  return (
    <button
      className={["menu-toggle", className].filter(Boolean).join(" ")}
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon name={icon} />
    </button>
  );
}
