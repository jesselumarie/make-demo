export default {
  codeProperties: {
    label: {
      type: "string",
      label: "Accessible label",
      defaultValue: "Open menu",
    },
    icon: {
      type: "string",
      label: "Icon",
      defaultValue: "menu",
      control: "select",
      options: [
        { value: "menu", label: "Menu" },
        { value: "close", label: "Close" },
        { value: "arrow", label: "Arrow" },
        { value: "bookmark", label: "Bookmark" },
        { value: "check", label: "Check" },
      ],
    },
    expanded: {
      type: "boolean",
      label: "Expanded",
      defaultValue: false,
    },
    disabled: {
      type: "boolean",
      label: "Disabled",
      defaultValue: false,
    },
  },
}
