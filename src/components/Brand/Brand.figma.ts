export default {
  codeProperties: {
    label: {
      type: "string",
      label: "Label",
      defaultValue: "Fieldnote",
    },
    showMark: {
      type: "boolean",
      label: "Show mark",
      defaultValue: true,
    },
    variant: {
      type: "string",
      label: "Variant",
      defaultValue: "header",
      control: "select",
      options: [
        { value: "header", label: "Header" },
        { value: "footer", label: "Footer" },
      ],
    },
  },
}
