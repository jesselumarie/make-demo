export default function RouteTab({
  routeId,
  symbol = "01",
  label = "Slow roam",
  bestFor = "A gentle reset",
  active = false,
  onSelect,
}) {
  return (
    <button
      className={`route-tab${active ? " is-active" : ""}`}
      type="button"
      role="tab"
      aria-selected={active}
      data-route-id={routeId}
      onClick={() => onSelect(routeId)}
    >
      <span className="route-tab-number">{symbol}</span>
      <span className="route-tab-copy">
        <strong>{label}</strong>
        <small>{bestFor}</small>
      </span>
      <span className="route-tab-arrow">↗</span>
    </button>
  );
}
