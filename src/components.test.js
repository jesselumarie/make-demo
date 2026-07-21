import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";

import { routes } from "./routes.js";

let vite;

test.before(async () => {
  vite = await createServer({
    appType: "custom",
    configFile: false,
    plugins: [react()],
    server: { middlewareMode: true },
  });
});

test.after(async () => {
  await vite.close();
});

async function renderComponent(componentName, props) {
  const module = await vite.ssrLoadModule(
    `/src/components/${componentName}/${componentName}.jsx`,
  );

  return renderToStaticMarkup(createElement(module.default, props));
}

test("SiteHeader exposes editable brand and CTA copy while preserving menu state", async () => {
  const markup = await renderComponent("SiteHeader", {
    brand: "Trailbook",
    ctaLabel: "Explore",
    links: [
      { href: "#routes", label: "Routes" },
      { href: "#ritual", label: "The ritual" },
    ],
    menuOpen: true,
    onMenuToggle() {},
  });

  assert.match(markup, /Trailbook/);
  assert.match(markup, /Explore/);
  assert.match(markup, /aria-expanded="true"/);
  assert.match(markup, /aria-label="Close menu"/);
  assert.match(markup, /mobile-nav is-open/);
});

test("editable primitives render their semantic and visual variants", async () => {
  const [button, iconButton, brand, eyebrow, stat, navLink] = await Promise.all([
    renderComponent("Button", {
      label: "Save this walk",
      variant: "save",
      icon: "check",
      showIcon: true,
      active: true,
    }),
    renderComponent("IconButton", {
      label: "Close menu",
      icon: "close",
      expanded: true,
    }),
    renderComponent("Brand", {
      label: "Trailbook",
      href: "#top",
      showMark: false,
    }),
    renderComponent("Eyebrow", {
      label: "The wayfinder ritual",
      tone: "light",
      showRule: true,
    }),
    renderComponent("Stat", { value: "12", label: "local routes" }),
    renderComponent("NavLink", {
      label: "Back to the top",
      href: "#top",
      suffix: "↑",
    }),
  ]);

  assert.match(button, /<button class="save-route is-saved"/);
  assert.match(button, /aria-pressed="true"/);
  assert.match(button, /Save this walk/);
  assert.match(button, /m5 10 3\.2 3\.2L15\.5 6/);
  assert.match(iconButton, /aria-expanded="true"/);
  assert.match(iconButton, /aria-label="Close menu"/);
  assert.match(brand, /Trailbook/);
  assert.doesNotMatch(brand, /brand-mark/);
  assert.match(eyebrow, /eyebrow eyebrow-light/);
  assert.match(eyebrow, /The wayfinder ritual/);
  assert.match(stat, /<dt>12<\/dt><dd>local routes<\/dd>/);
  assert.match(navLink, /Back to the top/);
  assert.match(navLink, /aria-hidden="true">↑/);
});

test("page sections compose editable primitives instead of raw action markup", async () => {
  const expectedUsages = {
    "Hero/Hero.jsx": ["Button", "Eyebrow", "Stat"],
    "RouteChooser/RouteChooser.jsx": ["Eyebrow"],
    "RouteDetail/RouteDetail.jsx": ["Button", "Stat"],
    "Ritual/Ritual.jsx": ["Eyebrow"],
    "Wayfinder/Wayfinder.jsx": ["Eyebrow"],
    "SiteHeader/SiteHeader.jsx": ["Brand", "Button", "IconButton", "NavLink"],
    "SiteFooter/SiteFooter.jsx": ["Brand", "NavLink"],
  };

  for (const [relativePath, componentNames] of Object.entries(expectedUsages)) {
    const source = await readFile(
      new URL(`./components/${relativePath}`, import.meta.url),
      "utf8",
    );

    for (const componentName of componentNames) {
      assert.match(source, new RegExp(`<${componentName}\\b`), relativePath);
    }
  }
});

test("Hero renders supplied copy and the selected route map", async () => {
  const markup = await renderComponent("Hero", {
    eyebrow: "Open the afternoon",
    title: "A wider",
    emphasis: "horizon.",
    description: "A deliberately editable hero.",
    primaryLabel: "Choose a route",
    secondaryLabel: "Learn more",
    routeCount: 12,
    durationLabel: "2–4h",
    reservationCount: 0,
    route: routes[1],
  });

  assert.match(markup, /Open the afternoon/);
  assert.match(markup, /A wider/);
  assert.match(markup, /horizon\./);
  assert.match(markup, /Reservoir &amp; ridge air/);
  assert.match(markup, new RegExp(routes[1].path));
});

test("RouteChooser maps the selected route to its accessible tab state", async () => {
  const markup = await renderComponent("RouteChooser", {
    eyebrow: "Choose",
    heading: "Pick a pace",
    routes,
    activeRouteId: "wild-dip",
    onSelect() {},
  });

  assert.match(markup, /Pick a pace/);
  assert.match(
    markup,
    /class="route-tab is-active"[^>]*aria-selected="true"[^>]*data-route-id="wild-dip"/,
  );
});

test("RouteDetail exposes route copy, metrics, stops, and saved state", async () => {
  const route = routes[2];
  const markup = await renderComponent("RouteDetail", {
    routeNumber: route.symbol,
    terrain: route.terrain,
    title: route.title,
    description: route.description,
    distance: route.distance,
    duration: route.duration,
    stops: route.stops,
    isSaved: true,
    onToggleSaved() {},
  });

  assert.match(markup, /Mesa light &amp; picnic/);
  assert.match(markup, /6\.7 km/);
  assert.match(markup, /4 small moments/);
  assert.match(markup, /Saved for later/);
});

test("Make configuration discovers React components and property sidecars", async () => {
  const config = JSON.parse(await readFile(new URL("../figma.config.json", import.meta.url)));

  assert.deepEqual(config.codeConnect, {
    parser: "react",
    include: ["src/**/*.figma.ts", "src/**/*.jsx"],
  });

  const sidecarSource = await readFile(
    new URL("./components/Hero/Hero.figma.ts", import.meta.url),
    "utf8",
  );
  assert.match(sidecarSource, /codeProperties/);
  assert.match(sidecarSource, /primaryLabel/);
  assert.doesNotMatch(sidecarSource, /url=https:\/\/figma\.com/);
});

test("every exposed component has valid Make-only primitive property metadata", async () => {
  const expectedProperties = {
    Brand: ["label", "showMark", "variant"],
    Button: ["label", "variant", "icon", "showIcon", "active", "disabled"],
    Eyebrow: ["label", "tone", "showRule"],
    Wayfinder: ["eyebrow", "quote", "meta", "artCaption"],
    Hero: [
      "eyebrow",
      "title",
      "emphasis",
      "description",
      "primaryLabel",
      "secondaryLabel",
      "routeCount",
      "durationLabel",
      "reservationCount",
    ],
    Icon: ["name"],
    IconButton: ["label", "icon", "expanded", "disabled"],
    NavLink: ["label", "suffix"],
    Ritual: ["eyebrow", "heading", "emphasis"],
    RouteChooser: ["eyebrow", "heading"],
    RouteDetail: [
      "routeNumber",
      "terrain",
      "title",
      "description",
      "distance",
      "duration",
      "stopCount",
      "isSaved",
    ],
    RouteMap: [
      "cardLabel",
      "coordinate",
      "mapLabel",
      "routeNumber",
      "routeName",
      "stamp",
      "topNote",
      "bottomNote",
    ],
    RouteTab: ["symbol", "label", "bestFor", "active"],
    SiteFooter: ["brand", "tagline", "backLabel"],
    SiteHeader: ["brand", "ctaLabel"],
    Stat: ["value", "label"],
  };

  for (const [componentName, propertyNames] of Object.entries(expectedProperties)) {
    const sidecar = await import(
      `./components/${componentName}/${componentName}.figma.ts`
    );
    const properties = sidecar.default.codeProperties;

    assert.deepEqual(Object.keys(properties), propertyNames, componentName);
    for (const property of Object.values(properties)) {
      assert.ok(["string", "number", "boolean"].includes(property.type));
      assert.equal(typeof property.label, "string");
      assert.ok("defaultValue" in property);
      if (property.control === "select") {
        assert.ok(Array.isArray(property.options));
        assert.ok(property.options.length > 1);
      }
    }
  }
});
