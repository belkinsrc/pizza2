const COUNT_BUTTON_SIZE = {
  sm: {
    root: "w-22",
    button: "icon",
    buttonClassName: "rounded-[10px]",
  },
  xl: {
    root: "w-32",
    button: "icon-xl",
    buttonClassName: "",
  },
} as const;

type TCountButtonSize = keyof typeof COUNT_BUTTON_SIZE;

export { COUNT_BUTTON_SIZE };
export type { TCountButtonSize };
