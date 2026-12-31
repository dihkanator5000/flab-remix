import { useCallback, useEffect, useRef, useState } from "react";
import {
  angleForCard,
  clamp,
  easeOutCubic,
  frontIndexFromAngle,
  nearestSnapAngle,
  ringRadius,
  useElementWidth,
} from "./ring";
import { prefersReducedMotion } from "../../lib/motion";
import { Icon } from "../Icon";

export interface CircularCarouselItem {
  src: string;
  alt: string;
  /** Real destination route for the front-facing card. */
  to: string;
}

interface CircularCarouselProps {
  items: CircularCarouselItem[];
  ariaLabel?: string;
  /** Degrees per second of idle drift. */
  speed?: number;
}

function DigitReel({ value }: { value: number }) {
  const digits = String(value).padStart(2, "0").split("");
  return (
    <span className="cc-digits" aria-hidden="true">
      {digits.map((digit, i) => (
        <span key={i} className="cc-digit">
          <span
            className="cc-reel"
            style={{ transform: "translateY(" + -Number(digit) * 10 + "%)" }}
          >
            {"0123456789".split("").map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

// Compact port of the ReactBits CircularCarousel cylinder preset: 3D ring
// with bendable cards, momentum drag, snapping, click-to-focus, idle drift
// autoplay and a digit-reel counter. Cards keep the sharp 4px radius of
// this site's design system instead of the demo's default rounding.
export function CircularCarousel({ items, ariaLabel, speed = 6 }: CircularCarouselProps) {
  const count = items.length;
  const step = 360 / Math.max(count, 1);
  const { ref: stageRef, width } = useElementWidth<HTMLDivElement>();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const angleRef = useRef(0);
  const animRef = useRef(0);
  const dragRef = useRef<{ pointerId: number; startX: number; startAngle: number; lastX: number; lastT: number; velocity: number; moved: boolean } | null>(null);
  const pausedRef = useRef(false);
  const snappingRef = useRef(false);
  const snapTimerRef = useRef(0);
  const lastMovedRef = useRef(false);
  const reduced = useRef(prefersReducedMotion());
  const [front, setFront] = useState(0);

  const cardW = clamp(width * 0.17, 132, 212);
  const cardH = cardW * 1.22;
  const radius = ringRadius(count, cardW, 18);

  const applyAngle = useCallback((angle: number) => {
    angleRef.current = angle;
    const ring = ringRef.current;
    if (ring) {
      ring.style.transform = "translateZ(" + -radius + "px) rotateY(" + angle + "deg)";
    }
    const idx = frontIndexFromAngle(angle, count);
    setFront((prev) => (prev === idx ? prev : idx));
  }, [count, radius]);

  const cancelAnim = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = 0;
    snappingRef.current = false;
  }, []);

  const animateTo = useCallback((target: number, duration = 520) => {
    cancelAnim();
    const from = angleRef.current;
    if (reduced.current || duration <= 0) {
      applyAngle(target);
      return;
    }
    snappingRef.current = true;
    const started = performance.now();
    const tick = (now: number) => {
      const t = clamp((now - started) / duration, 0, 1);
      applyAngle(from + (target - from) * easeOutCubic(t));
      if (t < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        animRef.current = 0;
        snappingRef.current = false;
      }
    };
    animRef.current = requestAnimationFrame(tick);
  }, [applyAngle, cancelAnim]);

  const snap = useCallback((extraVelocity = 0) => {
    const projected = angleRef.current + extraVelocity * 160;
    animateTo(nearestSnapAngle(projected, step), reduced.current ? 0 : 520);
  }, [animateTo, step]);

  // Idle drift loop (autoplay), paused on hover/focus/drag/snap/reduced-motion.
  useEffect(() => {
    if (reduced.current) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = clamp(now - last, 0, 50);
      last = now;
      if (!pausedRef.current && !dragRef.current && !snappingRef.current) {
        applyAngle(angleRef.current - (speed * dt) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [applyAngle, speed]);

  // Resize keeps the ring glued to its radius.
  useEffect(() => {
    if (width > 0) applyAngle(angleRef.current);
  }, [width, applyAngle]);

  // Wheel rotates the ring while the pointer is over it.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cancelAnim();
      const delta = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      applyAngle(angleRef.current - delta * 0.055);
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => snap(), reduced.current ? 60 : 220);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      stage.removeEventListener("wheel", onWheel);
      cancelAnim();
      window.clearTimeout(snapTimerRef.current);
    };
  }, [applyAngle, cancelAnim, snap, stageRef]);

  const rotateToCard = (index: number) => {
    animateTo(angleForCard(index, step, angleRef.current), reduced.current ? 0 : 560);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    cancelAnim();
    window.clearTimeout(snapTimerRef.current);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startAngle: angleRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
      moved: false,
    };
    stageRef.current?.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 7) drag.moved = true;
    const now = performance.now();
    const dt = Math.max(now - drag.lastT, 1);
    drag.velocity = ((e.clientX - drag.lastX) / dt) * 1000 * 0.12;
    drag.lastX = e.clientX;
    drag.lastT = now;
    const degPerPx = step / Math.max(cardW, 1);
    applyAngle(drag.startAngle + dx * degPerPx);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;
    dragRef.current = null;
    try {
      stageRef.current?.releasePointerCapture?.(e.pointerId);
    } catch {
      // capture already released
    }
    lastMovedRef.current = drag.moved;
    if (drag.moved) snap(reduced.current ? 0 : clamp(drag.velocity, -140, 140) / 60);
  };

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  return (
    <section className="circular-carousel-band" aria-label={ariaLabel || "Selected frames from The F Lab weddings and events"}>
      <span className="cc-backword" aria-hidden="true">Wedding &amp; Events</span>
      <div
        ref={stageRef}
        className="circular-carousel"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={pause}
        onPointerLeave={resume}
        onFocus={pause}
        onBlur={resume}
        style={{ height: cardH + 30 }}
      >
        <div className="cc-tilt">
          <div ref={ringRef} className="cc-ring">
            {items.map((item, i) => (
              <a
                key={item.src + "-" + i}
                href={"#" + item.to}
                className="cc-card"
                aria-label={item.alt ? item.alt : "Frame " + (i + 1) + " of " + count + ". Open the portfolio."}
                style={{
                  width: cardW,
                  height: cardH,
                  transform:
                    "translate(-50%, -50%) rotateY(" + i * step + "deg) translateZ(" + radius + "px)",
                }}
                onClick={(e) => {
                  if (lastMovedRef.current) {
                    lastMovedRef.current = false;
                    e.preventDefault();
                    return;
                  }
                  if (front !== i) {
                    e.preventDefault();
                    rotateToCard(i);
                  }
                }}
              >
                <img src={item.src} alt="" loading="lazy" decoding="async" draggable={false} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="cc-controls">
        <button
          type="button"
          className="cc-nav"
          aria-label="Previous frame"
          onClick={() => animateTo(nearestSnapAngle(angleRef.current, step) + step, reduced.current ? 0 : 520)}
        >
          <Icon name="arrow-left" size={16} />
        </button>
        <span className="cc-counter">
          <DigitReel value={front + 1} />
          <span className="cc-counter-total">/ {String(count).padStart(2, "0")}</span>
        </span>
        <button
          type="button"
          className="cc-nav"
          aria-label="Next frame"
          onClick={() => animateTo(nearestSnapAngle(angleRef.current, step) - step, reduced.current ? 0 : 520)}
        >
          <Icon name="arrow-right" size={16} />
        </button>
      </div>
      <span className="visually-hidden" aria-live="polite">
        Frame {front + 1} of {count}
      </span>
    </section>
  );
}
