import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

interface HeroSliderProps {
  slides: string[][];
}

const AUTOPLAY_MS = 4000;

export function HeroSlider({ slides }: HeroSliderProps) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);
  const regionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (reduced || paused || count <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduced, paused, count, index]);

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="hs-viewport"
        ref={regionRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="The F Lab wedding photography filmstrip"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); next(); }
          if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
        }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 44) { if (dx < 0) next(); else prev(); }
          touchX.current = null;
        }}
      >
        {slides.map((images, si) => {
          const active = si === index;
          return (
            <div
              key={si}
              className={"hs-slide" + (active ? " is-active" : "")}
              role="group"
              aria-roledescription="slide"
              aria-label={"Slide " + (si + 1) + " of " + count}
              aria-hidden={!active}
            >
              <div className="hs-row">
                {images.slice(0, 4).map((src, ii) => (
                  <div className={"hs-item hs-item-" + (ii + 1)} key={ii}>
                    <img
                      src={src}
                      alt=""
                      loading={si === 0 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <button type="button" className="hs-arrow hs-prev" aria-label="Previous slide" onClick={prev}>
          <Icon name="arrow-left" />
        </button>
        <button type="button" className="hs-arrow hs-next" aria-label="Next slide" onClick={next}>
          <Icon name="arrow-right" />
        </button>

        <div className="hs-count" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </div>
        <div className="hs-progress" aria-hidden="true">
          <span key={index + (paused ? "-p" : "-r")} className={!reduced && !paused ? "is-running" : ""} />
        </div>
      </div>
    </div>
  );
}
