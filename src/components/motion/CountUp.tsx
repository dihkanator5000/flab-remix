import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const numeric = Number(value.replace(/[^0-9]/g, ""));
    if (!Number.isFinite(numeric) || numeric > 100 || prefersReducedMotion()) {
      setDisplay(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    setDisplay("0");
    const state = { n: 0 };
    const tween = gsap.to(state, {
      n: numeric,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => setDisplay(String(Math.round(state.n))),
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value]);

  return <span ref={ref} className="count-up">{display}</span>;
}
