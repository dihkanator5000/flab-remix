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

export interface CircularGalleryItem {
  src: string;
  label: string;
  sublabel?: string | null;
}

interface CircularGalleryProps {
  items: CircularGalleryItem[];
  onOpen: (index: number) => void;
  ariaLabel?: string;
}

// DOM port of the ReactBits CircularGallery mechanics (curved cylinder
// gallery you drag, scroll or tab through; activating the front card opens
// the full image). The original is a WebGL canvas; this keeps real buttons,
// labels and keyboard support instead of pixels a screen reader cannot see.
export function CircularGallery({ items, onOpen, ariaLabel }: CircularGalleryProps) {
  const count = items.length;
  const step = 360 / Math.max(count, 1);
  const { ref: stageRef, width } = useElementWidth<HTMLDivElement>();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const angleRef = useRef(0);
  const animRef = useRef(0);
  const dragRef = useRef<{ pointerId: number; startX: number; startAngle: number; lastX: number; lastT: number; velocity: number; moved: boolean } | null>(null);
  const snapTimerRef = useRef(0);
  const lastMovedRef = useRef(false);
  const introDoneRef = useRef(false);
  const [front, setFront] = useState(0);
  const reduced = useRef(prefersReducedMotion());

  const cardW = clamp(width * 0.3, 176, 288);
  const cardH = cardW / 0.78;
  const radius = ringRadius(count, cardW, 30);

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
  }, []);

  const animateTo = useCallback((target: number, duration = 550) => {
    cancelAnim();
    const from = angleRef.current;
    if (reduced.current || duration <= 0) {
      applyAngle(target);
      return;
    }
    const started = performance.now();
    const tick = (now: number) => {
      const t = clamp((now - started) / duration, 0, 1);
      applyAngle(from + (target - from) * easeOutCubic(t));
      if (t < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        animRef.current = 0;
      }
    };
    animRef.current = requestAnimationFrame(tick);
  }, [applyAngle, cancelAnim]);

  const snap = useCallback((extraVelocity = 0) => {
    const stepDeg = 360 / Math.max(count, 1);
    const projected = angleRef.current + extraVelocity * 160;
    animateTo(nearestSnapAngle(projected, stepDeg), reduced.current ? 0 : 520);
  }, [animateTo, count]);

  // Keep ring transform in sync when layout radius changes (resize).
  useEffect(() => {
    if (width > 0) applyAngle(angleRef.current);
  }, [width, applyAngle]);

  // Latest callbacks for the mount-once effect below (avoids effect churn
  // from radius changes cancelling the intro tween).
  const liveRef = useRef({ applyAngle, animateTo, snap, cancelAnim });
  liveRef.current = { applyAngle, animateTo, snap, cancelAnim };

  // Intro settle + wheel handling (non-passive so the gallery can take the wheel).
  // Mounts once; all animation work goes through liveRef so resizes never
  // cancel the intro tween.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const live = liveRef.current;
    let introTimer = 0;
    if (!reduced.current && !introDoneRef.current) {
      live.applyAngle(-step * 0.85);
      introTimer = window.setTimeout(() => {
        introDoneRef.current = true;
        liveRef.current.animateTo(0, 950);
      }, 60);
    }
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      liveRef.current.cancelAnim();
      const delta = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      liveRef.current.applyAngle(angleRef.current - delta * 0.06);
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(
        () => liveRef.current.snap(),
        reduced.current ? 60 : 220,
      );
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.clearTimeout(introTimer);
      stage.removeEventListener("wheel", onWheel);
      liveRef.current.cancelAnim();
      window.clearTimeout(snapTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageRef]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && Math.abs(e.movementX) < 0) return;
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

  const rotateToCard = (index: number) => {
    animateTo(angleForCard(index, step, angleRef.current), reduced.current ? 0 : 560);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      animateTo(nearestSnapAngle(angleRef.current, step) - step, reduced.current ? 0 : 480);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      animateTo(nearestSnapAngle(angleRef.current, step) + step, reduced.current ? 0 : 480);
    }
  };

  const frontItem = items[front];

  return (
    <div className="circular-gallery-wrap">
      <div
        ref={stageRef}
        className="circular-gallery"
        role="region"
        aria-label={ariaLabel || "Circular gallery. Drag, scroll or use the arrow keys to browse. Activate the front photo to enlarge it."}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ height: cardH + 46 }}
      >
        <div ref={ringRef} className="cg-ring">
          {items.map((item, i) => (
            <button
              key={item.src + "-" + i}
              type="button"
              className="cg-card"
              style={{
                width: cardW,
                height: cardH,
                transform:
                  "translate(-50%, -50%) rotateY(" + i * step + "deg) translateZ(" + radius + "px)",
              }}
              aria-label={front === i ? "Open photo: " + item.label : "Show photo: " + item.label}
              onFocus={() => rotateToCard(i)}
              onClick={() => {
                if (lastMovedRef.current) { lastMovedRef.current = false; return; }
                if (front === i) onOpen(i);
                else rotateToCard(i);
              }}
            >
              <img src={item.src} alt="" loading="lazy" decoding="async" draggable={false} />
            </button>
          ))}
        </div>
      </div>
      <div className="cg-front-label" aria-live="polite">
        {frontItem && (
          <>
            <span className="cg-front-title">{frontItem.label}</span>
            {frontItem.sublabel && <span className="cg-front-sub">{frontItem.sublabel}</span>}
          </>
        )}
      </div>
      <span className="visually-hidden">
        Showing photo {front + 1} of {count}
        {frontItem ? ": " + frontItem.label : ""}
      </span>
    </div>
  );
}
