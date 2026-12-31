import { prefersReducedMotion } from "../../lib/motion";

const TILT_SELECTOR = [
  ".work-card",
  ".team-card",
  ".review-feature-card",
  ".post-card",
  ".blog-feature",
  ".masonry-item",
  ".g-item",
  ".meta-card",
  ".contact-info-block",
  ".about-gallery-strip > div",
  ".pillar-media .img-frame",
].join(",");

const MAGNET_SELECTOR = [
  ".btn--primary",
  ".btn--white-solid",
  ".btn--light",
  ".btn--outline",
  "[data-magnetic]",
].join(",");

function resetTilt(el: HTMLElement): void {
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
  el.classList.remove("is-tilt-active");
}

function resetMagnet(el: HTMLElement): void {
  el.style.setProperty("--mx", "0px");
  el.style.setProperty("--my", "0px");
}

// Event delegation keeps this alive across hash-route page swaps and avoids
// wrapping every card in another component that could disturb grid layout.
export function initPointerPhysics(): () => void {
  if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) {
    return () => {};
  }

  let tiltEl: HTMLElement | null = null;
  let magnetEl: HTMLElement | null = null;

  const onPointerMove = (event: PointerEvent): void => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    const node = event.target as Element | null;

    const nextTilt = node ? node.closest<HTMLElement>(TILT_SELECTOR) : null;
    if (nextTilt !== tiltEl) {
      if (tiltEl) resetTilt(tiltEl);
      tiltEl = nextTilt;
    }
    if (tiltEl) {
      const rect = tiltEl.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      tiltEl.classList.add("tilt-card");
      tiltEl.style.setProperty("--rx", (-py * 4.5).toFixed(2) + "deg");
      tiltEl.style.setProperty("--ry", (px * 6.5).toFixed(2) + "deg");
    }

    const nextMagnet = node ? node.closest<HTMLElement>(MAGNET_SELECTOR) : null;
    if (nextMagnet !== magnetEl) {
      if (magnetEl) resetMagnet(magnetEl);
      magnetEl = nextMagnet;
    }
    if (magnetEl) {
      const rect = magnetEl.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      magnetEl.style.setProperty("--mx", (dx * 0.16).toFixed(1) + "px");
      magnetEl.style.setProperty("--my", (dy * 0.2).toFixed(1) + "px");
    }
  };

  const onPointerLeave = (): void => {
    if (tiltEl) resetTilt(tiltEl);
    if (magnetEl) resetMagnet(magnetEl);
    tiltEl = null;
    magnetEl = null;
  };

  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave);

  return () => {
    document.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    if (tiltEl) resetTilt(tiltEl);
    if (magnetEl) resetMagnet(magnetEl);
  };
}
