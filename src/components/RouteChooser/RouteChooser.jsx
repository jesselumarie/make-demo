import Eyebrow from "../Eyebrow/Eyebrow.jsx";
import RouteTab from "../RouteTab/RouteTab.jsx";

function EditableHeading({ children }) {
  const breakAt = "outside";
  const breakIndex = children.indexOf(breakAt);

  if (breakIndex === -1) {
    return children;
  }

  const lineEnd = breakIndex + breakAt.length;
  return (
    <>
      {children.slice(0, lineEnd)}
      <br />
      {children.slice(lineEnd).trimStart()}
    </>
  );
}

export default function RouteChooser({
  eyebrow = "Pick a feeling, not a destination",
  heading = "What kind of outside do you need?",
  routes,
  activeRouteId,
  onSelect,
}) {
  return (
    <section className="route-chooser" id="routes">
      <div className="section-intro">
        <Eyebrow label={eyebrow} />
        <h2><EditableHeading>{heading}</EditableHeading></h2>
      </div>
      <div className="route-tabs" role="tablist" aria-label="Choose a route mood">
        {routes.map((route) => (
          <RouteTab
            key={route.id}
            routeId={route.id}
            symbol={route.symbol}
            label={route.label}
            bestFor={route.bestFor}
            active={route.id === activeRouteId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
