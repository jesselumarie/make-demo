import Button from "../Button/Button.jsx";
import Eyebrow from "../Eyebrow/Eyebrow.jsx";
import RouteMap from "../RouteMap/RouteMap.jsx";
import Stat from "../Stat/Stat.jsx";
import { routes } from "../../routes.js";

export default function Hero({
  eyebrow = "Small plans for open days",
  title = "Go where the day",
  emphasis = "gets wider.",
  description =
    "Thoughtful micro-adventures for when you have a free afternoon, a little energy, and no desire to over-plan it.",
  primaryLabel = "Choose your pace",
  secondaryLabel = "See how it works",
  routeCount = 12,
  durationLabel = "2–4h",
  reservationCount = 0,
  route = routes[0],
}) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <Eyebrow label={eyebrow} />
        <h1>{title} <em>{emphasis}</em></h1>
        <p className="hero-lede">{description}</p>
        <div className="hero-actions">
          <Button
            label={primaryLabel}
            variant="primary"
            icon="arrow"
            href="#routes"
          />
          <Button
            label={secondaryLabel}
            variant="text"
            icon="down-right"
            href="#ritual"
          />
        </div>
        <dl className="hero-proof" aria-label="Route collection highlights">
          <Stat value={String(routeCount)} label="local routes" />
          <Stat value={durationLabel} label="door to door" />
          <Stat value={String(reservationCount)} label="reservations" />
        </dl>
      </div>

      <RouteMap
        route={route}
        mapLabel={route.mapLabel}
        routeNumber={route.symbol}
        routeName={route.title}
      />
    </section>
  );
}
