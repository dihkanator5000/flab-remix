import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface RevealProps { children: ReactNode; className?: string; delay?: number; }

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) { setShown(true); io.disconnect(); } }
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={"reveal" + (shown ? " is-in" : "") + (className ? " " + className : "")} style={delay ? { transitionDelay: delay + "ms" } : undefined}>
      {children}
    </div>
  );
}
