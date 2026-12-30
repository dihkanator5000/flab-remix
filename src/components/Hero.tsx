import { useState, useEffect, useRef } from "react";

const slides = [
  {
    kicker: "WEDDING & EVENTS",
    title: "Your dream day,",
    desc: "Planned with global taste and local expertise across Vietnam.",
  },
  {
    kicker: "CITY WEDDING",
    title: "Hanoi in bloom,",
    desc: "Ceremonies that feel like the city you love.",
  },
  {
    kicker: "DESTINATION EVENT",
    title: "Wherever you say yes,",
    desc: "We design the magic around you.",
  },
  {
    kicker: "TRADITIONAL CEREMONY",
    title: "Honoring every ritual,",
    desc: "With elegance and care.",
  },
  {
    kicker: "ANNIVERSARY",
    title: "Celebrate love again,",
    desc: "Beautifully, every year.",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const next = () => setActive((p) => (p + 1) % slides.length);
  const prev = () => setActive((p) => (p + slides.length - 1) % slides.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    intervalRef.current = window.setInterval(next, 5000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [next]);

  return (
    <section id="home" className="hero">
      <div className="hero-carousel">
        <div className="slide-track">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`slide ${i === active ? "is-active" : ""}`}
              style={{ transform: `translateX(${(i - active) * 100}%)` }}
              aria-hidden={i !== active}
            >
              <div className="slide-content">
                <span className="slide-kicker">{s.kicker}</span>
                <h1 className="slide-title fade-in">{s.title}</h1>
                <p className="slide-desc fade-in" style={{ animationDelay: "120ms" }}>
                  {s.desc}
                </p>
              </div>
              <div
                className="slide-media"
                style={{
                  background: i % 2 === 0 ? "#e8e0d8" : "#efe7df",
                  backgroundImage:
                    "radial-gradient(circle at 70% 30%, rgba(192,138,110,0.12) 0%, transparent 45%), linear-gradient(135deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.01) 100%)",
                }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
        <button
          className="btn btn--text"
          onClick={prev}
          aria-label="Previous slide"
          style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", padding: "0.5rem 0.75rem" }}
        >
          ‹
        </button>
        <button
          className="btn btn--text"
          onClick={next}
          aria-label="Next slide"
          style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", padding: "0.5rem 0.75rem" }}
        >
          ›
        </button>
      </div>
      <div className="carousel-nav" role="tablist" aria-label="Slides">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`nav-dot ${i === active ? "is-active" : ""}`}
            onClick={() => setActive(i)}
            role="tab"
            aria-selected={i === active}
          />
        ))}
      </div>
      <div className="hero-cta">
        <a href="#works" className="btn btn--primary mt-4">
          See our Portfolio
        </a>
        <a href="#contact" className="btn btn--outline mt-4">
          Get Quote
        </a>
      </div>
    </section>
  );
}
