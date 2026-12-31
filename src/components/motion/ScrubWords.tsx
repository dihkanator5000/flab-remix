import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface ScrubWordsProps {
  text: string;
  className?: string;
}

export function ScrubWords({ text, className }: ScrubWordsProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const wordEls = Array.from(el.querySelectorAll<HTMLElement>(".scrub-word"));
    const context = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0.16, y: 9, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            end: "bottom 55%",
            scrub: 0.65,
          },
        },
      );
    }, el);

    return () => context.revert();
  }, [text]);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={index} className="scrub-word" aria-hidden="true">
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
