export default {
  codeProperties: {
    label: {
      type: "string",
      label: "Label",
      defaultValue: "Small plans for open days",
    },
    tone: {
      type: "string",
      label: "Tone",
      defaultValue: "default",
      control: "select",
      options: [
        { value: "default", label: "Default" },
        { value: "light", label: "Light" },
      ],
    },
    showRule: {
      type: "boolean",
      label: "Show rule",
      defaultValue: true,
    },
  },
}
