import { useRef, type PointerEvent as ReactPointerEvent } from "react";

interface TiltOptions {
  /** Max rotation in degrees. */
  max?: number;
  /** Scale applied while tilting. */
  scale?: number;
}

/**
 * Pointer-tracked 3D tilt for cards. Writes transform + --mx/--my (glare
 * position) and --px/--py (inner parallax) custom properties. Touch pointers
 * and reduced-motion users get no transform.
 */
export function useTilt<T extends HTMLElement = HTMLElement>(options?: TiltOptions) {
  const max = options?.max ?? 8;
  const scale = options?.scale ?? 1.015;
  const ref = useRef<T | null>(null);

  const onPointerMove = (event: ReactPointerEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * max;
    const rotateY = (px - 0.5) * max;

    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px) scale(${scale})`;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--px", `${((px - 0.5) * -16).toFixed(1)}px`);
    el.style.setProperty("--py", `${((py - 0.5) * -12).toFixed(1)}px`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");
  };

  return {
    ref,
    onPointerMove,
    onPointerLeave: reset,
    onPointerCancel: reset,
  };
}