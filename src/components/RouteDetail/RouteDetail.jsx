import Button from "../Button/Button.jsx";
import Stat from "../Stat/Stat.jsx";

export default function RouteDetail({
  routeNumber = "01",
  terrain = "Mostly flat",
  title = "Creekside & old pines",
  description =
    "A low-stakes wander through cottonwood shade, with a bakery start and a long creekside pause built in.",
  distance = 5.2,
  duration = 2.5,
  stopCount = 4,
  stops = [],
  isSaved = false,
  onToggleSaved,
}) {
  const metrics = [
    { label: "Distance", value: `${distance} km` },
    { label: "Time", value: `${duration} hr` },
    { label: "Stops", value: `${stopCount}` },
  ];

  return (
    <section className="route-detail" aria-live="polite">
      <div className="route-summary">
        <p className="route-kicker">Route {routeNumber} · {terrain}</p>
        <h2>{title}</h2>
        <p className="route-description">{description}</p>
        <dl className="route-metrics">
          {metrics.map((metric) => (
            <Stat key={metric.label} label={metric.label} value={metric.value} />
          ))}
        </dl>
        <Button
          label={isSaved ? "Saved for later" : "Save this route"}
          variant="save"
          icon={isSaved ? "check" : "bookmark"}
          active={isSaved}
          onClick={onToggleSaved}
        />
      </div>

      <div className="route-itinerary">
        <div className="itinerary-head">
          <span>Your loose plan</span>
          <span>{stopCount} small moments</span>
        </div>
        <ol>
          {stops.map((stop, index) => (
            <li key={`${stop.time}-${stop.title}`}>
              <span className="stop-marker">{String(index + 1).padStart(2, "0")}</span>
              <time>{stop.time}</time>
              <div><h3>{stop.title}</h3><p>{stop.note}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
