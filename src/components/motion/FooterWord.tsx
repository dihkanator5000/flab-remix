import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function FooterWord() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const fill = el?.querySelector<HTMLElement>(".fw-fill");
    if (!el || !fill) return;

    if (prefersReducedMotion()) {
      fill.style.clipPath = "inset(0 0 0 0)";
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        fill,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          // Trigger on the whole footer: the word sits at the very end of
          // the document, so its own top edge can never travel far enough
          // for a "top X%" -> "top Y%" range to complete before max scroll.
          scrollTrigger: {
            trigger: el.closest(".site-footer") || el,
            start: "top 92%",
            end: "bottom bottom",
            scrub: 0.75,
          },
        },
      );

      gsap.fromTo(
        el,
        { y: 42, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest(".site-footer") || el,
            start: "top 96%",
            end: "top 55%",
            scrub: 0.75,
          },
        },
      );
    }, el);

    return () => context.revert();
  }, []);

  return (
    <div className="footer-word" ref={ref} aria-hidden="true">
      <span className="fw-layer fw-base">THE F LAB</span>
      <span className="fw-layer fw-fill">THE F LAB</span>
    </div>
  );
}
