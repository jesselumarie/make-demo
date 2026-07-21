import { routes } from "../../routes.js";

function SplitNote({ text, marker, prefix = "" }) {
  const markerIndex = text.indexOf(marker);

  if (markerIndex === -1) {
    return <>{prefix}{text}</>;
  }

  return (
    <>
      {prefix}{text.slice(0, markerIndex)}
      <br />
      {text.slice(markerIndex).trimStart()}
    </>
  );
}

export default function RouteMap({
  route = routes[0],
  cardLabel = "Today’s pocket escape",
  coordinate = "40.0150° N",
  mapLabel = "BOULDER CREEK",
  routeNumber = "01",
  routeName = "Creekside & old pines",
  stamp = "GOOD OUTSIDE",
  topNote = "Made for a half-full day",
  bottomNote = "No heroic effort required",
}) {
  const stampWords = stamp.split(" ");

  return (
    <div className="map-wrap" aria-label="Illustrated route map" data-route={route.id}>
      <div className="sun-disc" aria-hidden="true" />
      <div className="map-card">
        <div className="map-card-head">
          <p>{cardLabel}</p>
          <span>{coordinate}</span>
        </div>
        <svg
          className="route-map"
          viewBox="0 0 500 370"
          role="img"
          aria-labelledby="map-title map-description"
        >
          <title id="map-title">Route map</title>
          <desc id="map-description">An illustrated line map with four route stops.</desc>
          <g className="contours" aria-hidden="true">
            <path d="M-24 330C41 289 74 344 133 308s102-38 164-5 120-4 225-63" />
            <path d="M-31 287c75-46 104 15 169-17s112-32 165-3 115-12 217-76" />
            <path d="M-29 243c73-39 116 4 174-27s91-46 151-15 122-7 222-78" />
            <path d="M-40 195c83-28 113-4 172-32s105-43 164-14 116-14 217-80" />
            <path d="M-35 146c73-20 119-8 172-39s99-35 157-12S408 81 515 22" />
            <path d="M-22 99c66-11 108-15 158-47s106-24 157-6S413 39 492 1" />
            <path d="M65 366c19-55 69-45 98-91 25-40 2-82 45-109 48-29 65-64 68-131" />
            <path d="M303 378c-13-64 36-80 45-129 8-48-30-65-2-109 25-39 75-45 86-102" />
          </g>
          <path className="map-route-shadow" d={route.path} />
          <path className="map-route" d={route.path} />
          <g className="map-points">
            {route.points.map(([x, y], index) => (
              <g transform={`translate(${x} ${y})`} key={`${x}-${y}`}>
                <circle r="12" />
                <text textAnchor="middle" y="4">{index + 1}</text>
              </g>
            ))}
          </g>
          <text className="map-place" x="40" y="344">{mapLabel}</text>
        </svg>
        <div className="map-caption">
          <div>
            <span className="map-number">Route {routeNumber}</span>
            <strong className="map-route-name">{routeName}</strong>
          </div>
          <span className="map-stamp">
            {stampWords.map((word, index) => (
              <span key={`${word}-${index}`}>{index > 0 && <br />}{word}</span>
            ))}
          </span>
        </div>
      </div>
      <p className="margin-note margin-note-top">
        <SplitNote text={topNote} marker="a " />
      </p>
      <p className="margin-note margin-note-bottom">
        <SplitNote text={bottomNote} marker="effort " prefix="↳ " />
      </p>
    </div>
  );
}
