const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 18 18",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.25,
  "aria-hidden": true,
} as const;

export const PlusIcon = () => (
  <svg {...base}>
    <path d="M9 2.5v13M2.5 9h13" />
  </svg>
);

export const CheckIcon = () => (
  <svg {...base}>
    <path d="m2.5 9.5 4.3 4.3L15.5 4.5" />
  </svg>
);
