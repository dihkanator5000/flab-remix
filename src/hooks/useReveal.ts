import { useEffect } from "react";

/**
 * Scroll-reveal: adds .is-visible to [data-reveal] elements as they enter the
 * viewport. Falls back to "everything visible" when reduced motion is on or
 * IntersectionObserver is unavailable.
 *
 * A passive scroll fallback also reveals any element that has already been
 * scrolled past (e.g. after an End-key jump or anchor navigation), so nothing
 * can be left stranded in its hidden state above the viewport.
 */
export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || typeof IntersectionObserver === "undefined") {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const reveal = (node: Element) => node.classList.add("is-visible");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));

    let ticking = false;
    const sweep = () => {
      ticking = false;
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach((node) => {
          const rect = node.getBoundingClientRect();
          // Already scrolled past (above the viewport) — reveal so it is
          // visible if the user scrolls back up.
          if (rect.bottom < 0) {
            reveal(node);
            observer.unobserve(node);
          }
        });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(sweep);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}
