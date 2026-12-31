import { useEffect, useRef, useState } from "react";

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

// Radius so adjacent cards sit (cardW + gap) apart on the ring circumference.
export function ringRadius(count: number, cardW: number, gap: number): number {
  if (count < 3) return cardW * 1.4;
  return (cardW / 2 + gap) / Math.tan(Math.PI / count);
}

export function frontIndexFromAngle(angleDeg: number, count: number): number {
  const step = 360 / count;
  const idx = Math.round(-angleDeg / step);
  return ((idx % count) + count) % count;
}

export function nearestSnapAngle(angleDeg: number, step: number): number {
  return Math.round(angleDeg / step) * step;
}

// Angle (near current) that brings the given card index to the front.
export function angleForCard(index: number, step: number, currentAngle: number): number {
  const base = -index * step;
  const turns = Math.round((currentAngle - base) / 360);
  return base + turns * 360;
}

export function useElementWidth<T extends HTMLElement>(): {
  ref: React.RefObject<T | null>;
  width: number;
} {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, width };
}

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
