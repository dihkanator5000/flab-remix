import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

interface StatTickerProps {
  to: number;
  suffix?: string;
  prefix?: string;
  pad?: number;
  duration?: number;
}

/** Number that counts up (ease-out quart) the first time it scrolls into view. */
export default function StatTicker({
  to,
  suffix = "",
  prefix = "",
  pad = 0,
  duration = 1800,
}: StatTickerProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  const display = pad > 0 ? String(value).padStart(pad, "0") : String(value);

  return (
    <span ref={ref} className="stat__num">
      {prefix}
      <span className="stat__value">{display}</span>
      {suffix ? <span className="stat__suffix">{suffix}</span> : null}
    </span>
  );
}