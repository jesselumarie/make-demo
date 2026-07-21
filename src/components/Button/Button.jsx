import Icon from "../Icon/Icon.jsx";

const variantClassNames = {
  primary: "button button-primary",
  text: "text-link",
  header: "header-cta",
  save: "save-route",
};

function ButtonIcon({ name }) {
  if (name === "down-right") {
    return <span className="button-glyph" aria-hidden="true">↘</span>;
  }

  return <Icon name={name} />;
}

export default function Button({
  label = "Button",
  variant = "primary",
  icon = "arrow",
  showIcon = true,
  active = false,
  disabled = false,
  href,
  className = "",
  onClick,
}) {
  const classes = [
    variantClassNames[variant] ?? variantClassNames.primary,
    active && "is-saved",
    className,
  ].filter(Boolean).join(" ");
  const iconElement = showIcon ? <ButtonIcon name={icon} /> : null;
  const content = variant === "save"
    ? <>{iconElement}{label}</>
    : <>{label}{iconElement}</>;

  if (href) {
    const handleClick = disabled
      ? (event) => event.preventDefault()
      : onClick;

    return (
      <a
        className={classes}
        href={href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type="button"
      aria-pressed={variant === "save" ? active : undefined}
      disabled={disabled}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
