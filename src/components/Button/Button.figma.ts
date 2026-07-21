export default {
  codeProperties: {
    label: {
      type: "string",
      label: "Label",
      defaultValue: "Button",
    },
    variant: {
      type: "string",
      label: "Variant",
      defaultValue: "primary",
      control: "select",
      options: [
        { value: "primary", label: "Primary" },
        { value: "text", label: "Text" },
        { value: "header", label: "Header" },
        { value: "save", label: "Save" },
      ],
    },
    icon: {
      type: "string",
      label: "Icon",
      defaultValue: "arrow",
      control: "select",
      options: [
        { value: "arrow", label: "Arrow" },
        { value: "down-right", label: "Down right" },
        { value: "bookmark", label: "Bookmark" },
        { value: "check", label: "Check" },
      ],
    },
    showIcon: {
      type: "boolean",
      label: "Show icon",
      defaultValue: true,
    },
    active: {
      type: "boolean",
      label: "Active",
      defaultValue: false,
    },
    disabled: {
      type: "boolean",
      label: "Disabled",
      defaultValue: false,
    },
  },
}
