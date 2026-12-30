import { useCallback, useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import { links, slides } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { ArrowLeft, ArrowRight } from "./Icons";

const AUTOPLAY_MS = 6500;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const count = slides.length;

  const go = useCallback(
    (target: number) => setIndex(((target % count) + count) % count),
    [count]
  );
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduced, paused, count]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">Welcome to</p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-main">The F Lab</span>
            <span className="hero__title-sub">your Wedding &amp; Events Planner</span>
          </h1>
          <p className="hero__desc">
            High-level bespoke planning, design and production for weddings &amp; events —
            composed with global taste and local expertise in Vietnam.
          </p>

          <div className="hero__actions">
            <a
              className="btn btn--dark"
              href={links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
            >
              See our Portfolio <ArrowRight size={14} />
            </a>
            <a
              className="btn btn--outline"
              href={links.contact}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Quote
            </a>
          </div>

          <div className="hero__meta">
            <div>
              <strong>Hanoi · Saigon</strong>
              <span className="mono">Based in Vietnam</span>
            </div>
            <div>
              <strong>8+ years</strong>
              <span className="mono">Of experience</span>
            </div>
            <div>
              <strong>Local &amp; worldwide</strong>
              <span className="mono">Wherever you marry</span>
            </div>
          </div>
        </div>

        <div
          className="carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected wedding and event moments"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="carousel__stage">
            {slides.map((slide, i) => (
              <div
                key={slide.title}
                className={`carousel__slide${i === index ? " is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${slide.category} — ${slide.title}`}
                aria-hidden={i !== index}
              >
                <img
                  className="carousel__img"
                  src={slide.image}
                  alt={`${slide.category} — ${slide.title}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <div className="carousel__shade" />
                <span className="carousel__chip">{slide.category}</span>
                <div className="carousel__caption">
                  <div>
                    <p className="mono" style={{ color: "rgba(255,255,255,0.78)" }}>
                      The F Lab — Selected work
                    </p>
                    <p className="carousel__caption-title">{slide.title}</p>
                  </div>
                  <span className="carousel__count">
                    {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="carousel__controls">
            <div className="carousel__dots" role="tablist" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show slide ${i + 1}: ${slide.title}`}
                  className={`carousel__dot${i === index ? " is-active" : ""}`}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <div className="carousel__arrows">
              <button type="button" className="carousel__arrow" onClick={prev} aria-label="Previous slide">
                <ArrowLeft />
              </button>
              <button type="button" className="carousel__arrow" onClick={next} aria-label="Next slide">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
