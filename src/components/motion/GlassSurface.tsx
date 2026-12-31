import { useId, useMemo } from "react";
import type { CSSProperties, ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  displacementScale?: number;
  blur?: number;
}

// Lightweight port of the ReactBits GlassSurface pattern: an SVG
// feTurbulence + feDisplacementMap filter applied to the backdrop, so the
// surface genuinely bends the light behind it. Browsers without SVG
// backdrop filters fall back to a classic frosted blur. The current
// ReactBits build is a very large canvas physics engine; this keeps the
// visual contract at near-zero runtime cost and never distorts children.
export function GlassSurface({
  children,
  className,
  style,
  displacementScale = 64,
  blur = 16,
}: GlassSurfaceProps) {
  const rawId = useId().replace(/[^A-Za-z0-9_-]/g, "");
  const filterId = "glass-distortion-" + rawId;

  const svgBackdrop = useMemo(
    () =>
      typeof CSS !== "undefined" &&
      CSS.supports("backdrop-filter", "url(#glass-distortion)"),
    [],
  );

  const glassStyle: CSSProperties = {
    backdropFilter: svgBackdrop
      ? "url(#" + filterId + ") saturate(1.35) brightness(1.04)"
      : "blur(" + blur + "px) saturate(1.5) brightness(1.03)",
    WebkitBackdropFilter: svgBackdrop
      ? "saturate(1.35) brightness(1.04)"
      : "blur(" + blur + "px) saturate(1.5) brightness(1.03)",
    ...style,
  };

  return (
    <div className={"glass-surface" + (className ? " " + className : "")} style={glassStyle}>
      <svg
        aria-hidden="true"
        focusable="false"
        style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
      >
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves={2} seed={7} result="noise" />
            <feGaussianBlur in="noise" stdDeviation={2} result="blurNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="blurNoise"
              scale={displacementScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}
