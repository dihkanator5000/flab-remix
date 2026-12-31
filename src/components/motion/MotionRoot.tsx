import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SCROLL_TOP_EVENT } from "../../lib/scroll";
import { prefersReducedMotion } from "../../lib/motion";
import { initPointerPhysics } from "./interactions";

gsap.registerPlugin(ScrollTrigger);

const LOCK_CLASSES = ["menu-lock", "drawer-lock", "lightbox-lock"];

export function MotionRoot() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.35,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add("lenis-ready");
    }

    const onScrollTop = (event: Event): void => {
      const detail = (event as CustomEvent<{ smooth?: boolean }>).detail;
      const smooth = detail?.smooth === true;
      if (lenis) {
        lenis.scrollTo(0, {
          immediate: !smooth,
          duration: smooth ? 1.35 : 0,
          force: true,
        });
      } else {
        window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      }
    };

    window.addEventListener(SCROLL_TOP_EVENT, onScrollTop);

    const observer = new MutationObserver(() => {
      if (!lenis) return;
      const locked = LOCK_CLASSES.some((name) => document.body.classList.contains(name));
      if (locked) lenis.stop();
      else lenis.start();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    const onLoad = (): void => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 700);
    const cleanupPhysics = initPointerPhysics();

    return () => {
      window.removeEventListener(SCROLL_TOP_EVENT, onScrollTop);
      window.removeEventListener("load", onLoad);
      window.clearTimeout(refreshTimer);
      observer.disconnect();
      cleanupPhysics();
      if (lenis && tick) {
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
      document.documentElement.classList.remove("lenis-ready");
    };
  }, []);

  return null;
}
