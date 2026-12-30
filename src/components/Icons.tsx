import type { ServiceIcon } from "../data/content";

interface IconProps {
  className?: string;
  size?: number;
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function ArrowRight({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className, size = 14 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowUp({ className, size = 14 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 20V5" />
      <path d="M6 11l6-6 6 6" />
    </svg>
  );
}

export function ArrowLeft({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M20 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </svg>
  );
}

export function ServiceGlyph({ name, className, size = 40 }: IconProps & { name: ServiceIcon }) {
  const props = { ...base(size), className, strokeWidth: 1 };

  switch (name) {
    case "ceremony":
      return (
        <svg {...props}>
          <path d="M12 3v2.2" />
          <path d="M8.4 5.2h7.2" />
          <path d="M7.2 8.6h9.6l1.2 6.2H6l1.2-6.2Z" />
          <path d="M9.2 14.8v2.6h5.6v-2.6" />
          <path d="M12 17.4V21" />
        </svg>
      );
    case "city":
      return (
        <svg {...props}>
          <path d="M3 21h18" />
          <path d="M5 21V11l4.5-2.2V21" />
          <path d="M13.5 21V4l5.5 2.8V21" />
          <path d="M7.2 13.4h.1M7.2 16.4h.1M16 9.2h.1M16 12.4h.1M16 15.6h.1M16 18.6h.1" />
        </svg>
      );
    case "destination":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c3 3.2 3 14.8 0 18-3-3.2-3-14.8 0-18Z" />
          <path d="M5 7.2c2 1 4.2 1.5 7 1.5s5-.5 7-1.5M5 16.8c2-1 4.2-1.5 7-1.5s5 .5 7 1.5" />
        </svg>
      );
    case "decoration":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.1" />
          <path d="M12 9.9C12 7.3 10.6 5.6 8.7 5.4c-1 1.9-.2 3.8 1.3 4.9" />
          <path d="M14.1 12c2.6 0 4.3-1.4 4.5-3.3-1.9-1-3.8-.2-4.9 1.3" />
          <path d="M12 14.1c0 2.6 1.4 4.3 3.3 4.5 1-1.9.2-3.8-1.3-4.9" />
          <path d="M9.9 12c-2.6 0-4.3 1.4-4.5 3.3 1.9 1 3.8.2 4.9-1.3" />
        </svg>
      );
    case "anniversary":
      return (
        <svg {...props}>
          <circle cx="9.4" cy="13.4" r="5.4" />
          <circle cx="14.6" cy="13.4" r="5.4" />
          <path d="M12 9.1c.7-1.4 1.9-2.3 3.1-2.9" />
        </svg>
      );
  }
}
