import "./styles.css";
import { getRoute, getRouteMetrics, routes } from "./routes.js";

const app = document.querySelector("#app");
const icon = (name) => {
  const icons = {
    arrow:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>',
    bookmark:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 3.5h9v13l-4.5-3-4.5 3v-13Z"/></svg>',
    check:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3.2 3.2L15.5 6"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m15.3 8.7-1.9 4.7-4.7 1.9 1.9-4.7 4.7-1.9Z"/></svg>',
    menu:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14"/></svg>',
    close:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>',
  };

  return icons[name];
};

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="Fieldnote home">
      <span class="brand-mark">${icon("compass")}</span>
      <span>Fieldnote</span>
    </a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="#routes">Routes</a>
      <a href="#ritual">The ritual</a>
      <a href="#field-notes">Field notes</a>
    </nav>
    <a class="header-cta" href="#routes">Find a route ${icon("arrow")}</a>
    <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
      ${icon("menu")}
    </button>
    <div class="mobile-nav" aria-hidden="true">
      <a href="#routes">Routes</a>
      <a href="#ritual">The ritual</a>
      <a href="#field-notes">Field notes</a>
    </div>
  </header>

  <main id="main-content">
    <section class="hero" id="top">
      <div class="hero-copy">
        <p class="eyebrow"><span></span> Small plans for open days</p>
        <h1>Go where the day <em>gets wider.</em></h1>
        <p class="hero-lede">
          Thoughtful micro-adventures for when you have a free afternoon, a little energy,
          and no desire to over-plan it.
        </p>
        <div class="hero-actions">
          <a class="button button-primary" href="#routes">Choose your pace ${icon("arrow")}</a>
          <a class="text-link" href="#ritual">See how it works <span>↘</span></a>
        </div>
        <dl class="hero-proof" aria-label="Route collection highlights">
          <div><dt>12</dt><dd>local routes</dd></div>
          <div><dt>2–4h</dt><dd>door to door</dd></div>
          <div><dt>0</dt><dd>reservations</dd></div>
        </dl>
      </div>

      <div class="map-wrap" aria-label="Illustrated route map">
        <div class="sun-disc" aria-hidden="true"></div>
        <div class="map-card">
          <div class="map-card-head">
            <p>Today’s pocket escape</p>
            <span>40.0150° N</span>
          </div>
          <svg class="route-map" viewBox="0 0 500 370" role="img" aria-labelledby="map-title map-description">
            <title id="map-title">Route map</title>
            <desc id="map-description">An illustrated line map with four route stops.</desc>
            <g class="contours" aria-hidden="true">
              <path d="M-24 330C41 289 74 344 133 308s102-38 164-5 120-4 225-63"/>
              <path d="M-31 287c75-46 104 15 169-17s112-32 165-3 115-12 217-76"/>
              <path d="M-29 243c73-39 116 4 174-27s91-46 151-15 122-7 222-78"/>
              <path d="M-40 195c83-28 113-4 172-32s105-43 164-14 116-14 217-80"/>
              <path d="M-35 146c73-20 119-8 172-39s99-35 157-12S408 81 515 22"/>
              <path d="M-22 99c66-11 108-15 158-47s106-24 157-6S413 39 492 1"/>
              <path d="M65 366c19-55 69-45 98-91 25-40 2-82 45-109 48-29 65-64 68-131"/>
              <path d="M303 378c-13-64 36-80 45-129 8-48-30-65-2-109 25-39 75-45 86-102"/>
            </g>
            <path class="map-route-shadow" d="" />
            <path class="map-route" d="" />
            <g class="map-points"></g>
            <text class="map-place" x="40" y="344"></text>
          </svg>
          <div class="map-caption">
            <div>
              <span class="map-number">Route 01</span>
              <strong class="map-route-name">Creekside & old pines</strong>
            </div>
            <span class="map-stamp">GOOD<br />OUTSIDE</span>
          </div>
        </div>
        <p class="margin-note margin-note-top">Made for a<br />half-full day</p>
        <p class="margin-note margin-note-bottom">↳ No heroic<br />effort required</p>
      </div>
    </section>

    <section class="route-chooser" id="routes">
      <div class="section-intro">
        <p class="eyebrow"><span></span> Pick a feeling, not a destination</p>
        <h2>What kind of outside<br />do you need?</h2>
      </div>
      <div class="route-tabs" role="tablist" aria-label="Choose a route mood">
        ${routes
          .map(
            (route) => `
              <button
                class="route-tab"
                type="button"
                role="tab"
                aria-selected="false"
                data-route-id="${route.id}"
              >
                <span class="route-tab-number">${route.symbol}</span>
                <span class="route-tab-copy">
                  <strong>${route.label}</strong>
                  <small>${route.bestFor}</small>
                </span>
                <span class="route-tab-arrow">↗</span>
              </button>
            `,
          )
          .join("")}
      </div>
    </section>

    <section class="route-detail" aria-live="polite">
      <div class="route-summary"></div>
      <div class="route-itinerary"></div>
    </section>

    <section class="ritual" id="ritual">
      <div class="ritual-heading">
        <p class="eyebrow eyebrow-light"><span></span> The fieldnote ritual</p>
        <h2>Less planning.<br /><em>More noticing.</em></h2>
      </div>
      <ol class="ritual-steps">
        <li><span>01</span><div><h3>Pick your pace</h3><p>Start with the feeling you want, not a list of landmarks.</p></div></li>
        <li><span>02</span><div><h3>Pack one good thing</h3><p>A peach, a paperback, a tiny flask—something worth pausing for.</p></div></li>
        <li><span>03</span><div><h3>Leave room in the plan</h3><p>Every route has shape, but none of them need to become a schedule.</p></div></li>
      </ol>
    </section>

    <section class="field-note" id="field-notes">
      <div class="field-note-card">
        <p class="eyebrow"><span></span> Note from the trail</p>
        <blockquote>“The afternoon doesn’t need to be productive to be well spent.”</blockquote>
        <p class="field-note-meta">FIELDNOTE NO. 07 · JULY</p>
      </div>
      <div class="field-note-art" aria-hidden="true">
        <div class="moon"></div>
        <div class="hill hill-back"></div>
        <div class="hill hill-front"></div>
        <span class="art-star star-one">✦</span>
        <span class="art-star star-two">✦</span>
        <span class="art-caption">STAY OUT<br />A LITTLE LONGER</span>
      </div>
    </section>
  </main>

  <footer>
    <a class="brand footer-brand" href="#top"><span class="brand-mark">${icon("compass")}</span><span>Fieldnote</span></a>
    <p>Small routes for big-feeling days.</p>
    <a href="#top">Back to the top ↑</a>
  </footer>

  <div class="toast" role="status" aria-live="polite"></div>
`;

const routeTabs = [...document.querySelectorAll(".route-tab")];
const summary = document.querySelector(".route-summary");
const itinerary = document.querySelector(".route-itinerary");
const toast = document.querySelector(".toast");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

let activeRoute = getRoute(window.localStorage.getItem("fieldnote-active-route"));
const savedRoutes = new Set(JSON.parse(window.localStorage.getItem("fieldnote-saved-routes") ?? "[]"));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function renderRoute(routeId) {
  activeRoute = getRoute(routeId);
  window.localStorage.setItem("fieldnote-active-route", activeRoute.id);
  document.documentElement.style.setProperty("--route-accent", activeRoute.accent);
  document.documentElement.style.setProperty("--route-accent-soft", activeRoute.accentSoft);

  routeTabs.forEach((tab) => {
    const isActive = tab.dataset.routeId === activeRoute.id;
    tab.setAttribute("aria-selected", `${isActive}`);
    tab.classList.toggle("is-active", isActive);
  });

  const metrics = getRouteMetrics(activeRoute);
  const isSaved = savedRoutes.has(activeRoute.id);

  summary.innerHTML = `
    <p class="route-kicker">Route ${activeRoute.symbol} · ${activeRoute.terrain}</p>
    <h2>${activeRoute.title}</h2>
    <p class="route-description">${activeRoute.description}</p>
    <dl class="route-metrics">
      ${metrics.map((metric) => `<div><dt>${metric.label}</dt><dd>${metric.value}</dd></div>`).join("")}
    </dl>
    <button class="save-route ${isSaved ? "is-saved" : ""}" type="button">
      ${icon(isSaved ? "check" : "bookmark")}
      <span>${isSaved ? "Saved for later" : "Save this route"}</span>
    </button>
  `;

  itinerary.innerHTML = `
    <div class="itinerary-head"><span>Your loose plan</span><span>${activeRoute.stops.length} small moments</span></div>
    <ol>
      ${activeRoute.stops
        .map(
          (stop, index) => `
            <li>
              <span class="stop-marker">${String(index + 1).padStart(2, "0")}</span>
              <time>${stop.time}</time>
              <div><h3>${stop.title}</h3><p>${stop.note}</p></div>
            </li>
          `,
        )
        .join("")}
    </ol>
  `;

  const mapPath = document.querySelector(".map-route");
  const mapShadow = document.querySelector(".map-route-shadow");
  mapPath.setAttribute("d", activeRoute.path);
  mapShadow.setAttribute("d", activeRoute.path);
  document.querySelector(".map-points").innerHTML = activeRoute.points
    .map(
      ([x, y], index) => `
        <g transform="translate(${x} ${y})">
          <circle r="12"></circle>
          <text text-anchor="middle" y="4">${index + 1}</text>
        </g>
      `,
    )
    .join("");
  document.querySelector(".map-place").textContent = activeRoute.mapLabel;
  document.querySelector(".map-number").textContent = `Route ${activeRoute.symbol}`;
  document.querySelector(".map-route-name").textContent = activeRoute.title;
  document.querySelector(".map-wrap").dataset.route = activeRoute.id;

  summary.querySelector(".save-route").addEventListener("click", () => {
    if (savedRoutes.has(activeRoute.id)) {
      savedRoutes.delete(activeRoute.id);
      showToast("Route removed from your fieldnotes.");
    } else {
      savedRoutes.add(activeRoute.id);
      showToast("Route tucked away for later.");
    }
    window.localStorage.setItem("fieldnote-saved-routes", JSON.stringify([...savedRoutes]));
    renderRoute(activeRoute.id);
  });
}

routeTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderRoute(tab.dataset.routeId));
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", `${!isOpen}`);
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  menuToggle.innerHTML = icon(isOpen ? "menu" : "close");
  mobileNav.classList.toggle("is-open", !isOpen);
  mobileNav.setAttribute("aria-hidden", `${isOpen}`);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => menuToggle.click());
});

renderRoute(activeRoute.id);
