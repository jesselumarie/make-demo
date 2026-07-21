export default {
  codeProperties: {
    name: {
      type: "string",
      label: "Icon",
      defaultValue: "arrow",
      control: "select",
      options: [
        { value: "arrow", label: "Arrow" },
        { value: "bookmark", label: "Bookmark" },
        { value: "check", label: "Check" },
        { value: "compass", label: "Compass" },
        { value: "close", label: "Close" },
        { value: "menu", label: "Menu" },
      ],
    },
  },
}
