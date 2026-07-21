export default {
  codeProperties: {
    routeNumber: {
      type: "string",
      label: "Route number",
      defaultValue: "01",
    },
    terrain: {
      type: "string",
      label: "Terrain",
      defaultValue: "Mostly flat",
    },
    title: {
      type: "string",
      label: "Title",
      defaultValue: "Creekside & old pines",
    },
    description: {
      type: "string",
      label: "Description",
      defaultValue: "A low-stakes wander through cottonwood shade, with a bakery start and a long creekside pause built in.",
    },
    distance: {
      type: "number",
      label: "Distance",
      defaultValue: 5.2,
    },
    duration: {
      type: "number",
      label: "Duration",
      defaultValue: 2.5,
    },
    stopCount: {
      type: "number",
      label: "Stop count",
      defaultValue: 4,
    },
    isSaved: {
      type: "boolean",
      label: "Saved",
      defaultValue: false,
    },
  },
}
