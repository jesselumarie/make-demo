import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import FieldNote from "./components/FieldNote/FieldNote.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Ritual from "./components/Ritual/Ritual.jsx";
import RouteChooser from "./components/RouteChooser/RouteChooser.jsx";
import RouteDetail from "./components/RouteDetail/RouteDetail.jsx";
import SiteFooter from "./components/SiteFooter/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader/SiteHeader.jsx";
import { toggleSavedRoute } from "./app-state.js";
import { getRoute, routes } from "./routes.js";

const navigationLinks = [
  { href: "#routes", label: "Routes" },
  { href: "#ritual", label: "The ritual" },
  { href: "#field-notes", label: "Field notes" },
];

const ritualSteps = [
  {
    title: "Pick your pace",
    description: "Start with the feeling you want, not a list of landmarks.",
  },
  {
    title: "Pack one good thing",
    description: "A peach, a paperback, a tiny flask—something worth pausing for.",
  },
  {
    title: "Leave room in the plan",
    description: "Every route has shape, but none of them need to become a schedule.",
  },
];

function getInitialRouteId() {
  return getRoute(window.localStorage.getItem("fieldnote-active-route")).id;
}

function getInitialSavedRoutes() {
  return new Set(JSON.parse(window.localStorage.getItem("fieldnote-saved-routes") ?? "[]"));
}

export default function App() {
  const [activeRouteId, setActiveRouteId] = useState(getInitialRouteId);
  const [savedRoutes, setSavedRoutes] = useState(getInitialSavedRoutes);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimeout = useRef();
  const activeRoute = getRoute(activeRouteId);
  const isSaved = savedRoutes.has(activeRoute.id);

  useLayoutEffect(() => {
    document.documentElement.style.setProperty("--route-accent", activeRoute.accent);
    document.documentElement.style.setProperty("--route-accent-soft", activeRoute.accentSoft);
    window.localStorage.setItem("fieldnote-active-route", activeRoute.id);
  }, [activeRoute]);

  useEffect(() => () => window.clearTimeout(toastTimeout.current), []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(toastTimeout.current);
    toastTimeout.current = window.setTimeout(() => setToastMessage(""), 2200);
  }, []);

  const handleToggleSaved = () => {
    const next = toggleSavedRoute(savedRoutes, activeRoute.id);
    const nowSaved = next.has(activeRoute.id);

    setSavedRoutes(next);
    window.localStorage.setItem("fieldnote-saved-routes", JSON.stringify([...next]));
    showToast(
      nowSaved ? "Route tucked away for later." : "Route removed from your fieldnotes.",
    );
  };

  return (
    <>
      <SiteHeader
        brand="Fieldnote"
        ctaLabel="Find a route"
        links={navigationLinks}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
      />

      <main id="main-content">
        <Hero
          eyebrow="Small plans for open days"
          title="Go where the day"
          emphasis="gets wider."
          description="Thoughtful micro-adventures for when you have a free afternoon, a little energy, and no desire to over-plan it."
          primaryLabel="Choose your pace"
          secondaryLabel="See how it works"
          routeCount={12}
          durationLabel="2–4h"
          reservationCount={0}
          route={activeRoute}
        />

        <RouteChooser
          eyebrow="Pick a feeling, not a destination"
          heading="What kind of outside do you need?"
          routes={routes}
          activeRouteId={activeRoute.id}
          onSelect={setActiveRouteId}
        />

        <RouteDetail
          routeNumber={activeRoute.symbol}
          terrain={activeRoute.terrain}
          title={activeRoute.title}
          description={activeRoute.description}
          distance={activeRoute.distance}
          duration={activeRoute.duration}
          stopCount={activeRoute.stops.length}
          stops={activeRoute.stops}
          isSaved={isSaved}
          onToggleSaved={handleToggleSaved}
        />

        <Ritual
          eyebrow="The fieldnote ritual"
          heading="Less planning."
          emphasis="More noticing."
          steps={ritualSteps}
        />

        <FieldNote
          eyebrow="Note from the trail"
          quote="“The afternoon doesn’t need to be productive to be well spent.”"
          meta="FIELDNOTE NO. 07 · JULY"
          artCaption="STAY OUT A LITTLE LONGER"
        />
      </main>

      <SiteFooter
        brand="Fieldnote"
        tagline="Small routes for big-feeling days."
        backLabel="Back to the top"
      />

      <div
        className={`toast${toastMessage ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}
