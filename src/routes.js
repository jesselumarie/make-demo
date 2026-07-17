export const routes = [
  {
    id: "slow-roam",
    label: "Slow roam",
    symbol: "01",
    title: "Creekside & old pines",
    description:
      "A low-stakes wander through cottonwood shade, with a bakery start and a long creekside pause built in.",
    accent: "#d95c36",
    accentSoft: "#f4c9b9",
    distance: 5.2,
    duration: 2.5,
    terrain: "Mostly flat",
    bestFor: "A gentle reset",
    path: "M68 310 C112 265 120 212 174 205 C226 198 228 125 296 126 C354 128 370 72 430 58",
    mapLabel: "BOULDER CREEK",
    points: [
      [68, 310],
      [174, 205],
      [296, 126],
      [430, 58],
    ],
    stops: [
      {
        time: "10:30",
        title: "Warm pastry, no rush",
        note: "Start at Moxie Bread Co. and tuck something sweet into your bag for later.",
      },
      {
        time: "11:10",
        title: "Follow the creek west",
        note: "Take the shaded path past Eben G. Fine Park, keeping the water on your left.",
      },
      {
        time: "12:05",
        title: "Find the quiet bend",
        note: "Settle near the old pines for your pastry, a sketch, or twenty minutes of nothing.",
      },
      {
        time: "12:40",
        title: "Loop home softly",
        note: "Cross at the footbridge and return through the neighborhood lanes.",
      },
    ],
  },
  {
    id: "wild-dip",
    label: "Wild dip",
    symbol: "02",
    title: "Reservoir & ridge air",
    description:
      "A bright climb, a cold swim, and just enough elevation to make the view feel earned before lunch.",
    accent: "#176c67",
    accentSoft: "#acd5cd",
    distance: 8.4,
    duration: 3,
    terrain: "Rolling trail",
    bestFor: "A clean reboot",
    path: "M56 294 C102 280 102 211 159 222 C222 236 230 156 273 160 C325 164 326 102 371 98 C405 94 426 66 445 42",
    mapLabel: "BOLDER RESERVOIR",
    points: [
      [56, 294],
      [159, 222],
      [273, 160],
      [445, 42],
    ],
    stops: [
      {
        time: "08:00",
        title: "Pedal out early",
        note: "Take the gravel path north while the foothills are still holding the morning blue.",
      },
      {
        time: "08:45",
        title: "Climb the little ridge",
        note: "Lock up at the trailhead and follow the short rise for the wide-open view.",
      },
      {
        time: "09:30",
        title: "Take the cold way in",
        note: "Drop to the swim beach, check conditions, and make it a quick, bracing dip.",
      },
      {
        time: "10:20",
        title: "Coast toward coffee",
        note: "Ride back by the farm roads and finish with something hot at Spruce Confections.",
      },
    ],
  },
  {
    id: "golden-hour",
    label: "Golden hour",
    symbol: "03",
    title: "Mesa light & picnic",
    description:
      "A late-day foothill loop timed for long shadows, sandstone glow, and dinner eaten from a blanket.",
    accent: "#b37416",
    accentSoft: "#efd494",
    distance: 6.7,
    duration: 2.75,
    terrain: "Steady incline",
    bestFor: "Ending well",
    path: "M54 286 C91 258 139 285 167 239 C195 192 224 213 257 173 C286 139 309 150 345 116 C377 86 404 90 445 45",
    mapLabel: "MESA TRAIL",
    points: [
      [54, 286],
      [167, 239],
      [257, 173],
      [445, 45],
    ],
    stops: [
      {
        time: "17:00",
        title: "Pack the good snacks",
        note: "Bread, sharp cheese, late peaches, and one fizzy thing—keep the picnic uncomplicated.",
      },
      {
        time: "17:35",
        title: "Climb into the light",
        note: "Take the Shanahan connector at an easy pace and let the day cool around you.",
      },
      {
        time: "18:25",
        title: "Claim a flat rock",
        note: "Pause where the mesa opens west. Eat first; sunset photographs can wait.",
      },
      {
        time: "19:15",
        title: "Follow dusk downhill",
        note: "Return on the loop before dark, with a small light ready in your pocket.",
      },
    ],
  },
];

export function getRoute(id) {
  return routes.find((route) => route.id === id) ?? routes[0];
}

export function getRouteMetrics(route) {
  return [
    { label: "Distance", value: `${route.distance} km` },
    { label: "Time", value: `${route.duration} hr` },
    { label: "Stops", value: `${route.stops.length}` },
  ];
}
