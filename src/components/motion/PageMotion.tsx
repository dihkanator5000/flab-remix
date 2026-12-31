import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

const HERO_SELECTOR = [
  ".breadcrumbs",
  ".page-hero .eyebrow",
  ".page-title",
  ".page-hero-lead",
  ".page-hero-meta",
  ".page-hero-actions",
  ".hero-actions",
  ".svc-hero-media",
  ".post-hero-media",
  ".hero-center > *",
].join(",");

const REVEAL_SELECTOR = [
  ".section-title",
  ".section-lead",
  ".section-head .eyebrow",
  ".stat",
  ".work-card",
  ".work-mini",
  ".masonry-item",
  ".service-row",
  ".team-card",
  ".review-feature-card",
  ".review-row",
  ".post-card",
  ".blog-feature",
  ".meta-card",
  ".contact-info-block",
  ".detail-meta-line",
  ".detail-layout > article",
  ".detail-layout > aside",
  ".about-split > *",
  ".pmv",
  ".g-item",
  ".quote-feature",
  ".journal-feature",
].join(",");

export function PageMotion() {
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root) return;

    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        root,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity" },
      );

      const hero = root.querySelector(".hero, .page-hero");
      if (hero) {
        const heroItems = Array.from(hero.querySelectorAll<HTMLElement>(HERO_SELECTOR));
        if (heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.065,
              clearProps: "transform,opacity",
            },
          );
        }
      }

      const revealItems = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))
        .filter((el) => !el.classList.contains("reveal"));

      if (revealItems.length > 0) {
        // Pre-hide so items don't flash visible before their batch fires.
        gsap.set(revealItems, { y: 34, opacity: 0 });
        ScrollTrigger.batch(revealItems, {
          start: "top 89%",
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: 34, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.055,
                clearProps: "transform,opacity",
              },
            );
          },
        });
      }

      root.querySelectorAll<HTMLElement>(".scrub-words").forEach((el) => {
        const words = Array.from(el.querySelectorAll<HTMLElement>(".scrub-word"));
        if (words.length === 0) return;
        gsap.fromTo(
          words,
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
      });
    }, root);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 420);
    const images = Array.from(root.querySelectorAll("img"));
    const onImageLoad = (): void => ScrollTrigger.refresh();
    images.forEach((img) => {
      if (!img.complete) img.addEventListener("load", onImageLoad, { once: true });
    });

    let fontsCancelled = false;
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!fontsCancelled) ScrollTrigger.refresh();
      }).catch(() => {});
    }

    return () => {
      fontsCancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      images.forEach((img) => img.removeEventListener("load", onImageLoad));
      context.revert();
    };
  }, []);

  return null;
}
