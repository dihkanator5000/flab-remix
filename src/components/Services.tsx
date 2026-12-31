import type { CSSProperties } from "react";
import { links, services, type Service } from "../data/content";
import { ArrowRight, ArrowUpRight, ServiceGlyph } from "./Icons";
import { useTilt } from "../hooks/useTilt";
import BlurWords from "./BlurWords";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const tilt = useTilt<HTMLAnchorElement>({ max: 7, scale: 1.015 });

  return (
    <div className="services__item" data-reveal style={delay((index % 3) * 90)}>
      <a
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        onPointerCancel={tilt.onPointerCancel}
        className="service-card tilt"
        href={service.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="tilt__glare tilt__glare--warm" aria-hidden="true" />
        <div className="service-card__top">
          <span className="service-card__idx">{service.index}</span>
          <span className="service-card__icon">
            <ServiceGlyph name={service.icon} />
          </span>
        </div>
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.desc}</p>
        <span className="service-card__link">
          Explore <ArrowUpRight />
        </span>
      </a>
    </div>
  );
}

export default function Services() {
  const ctaTilt = useTilt<HTMLAnchorElement>({ max: 6, scale: 1.012 });

  return (
    <section id="services" className="section section--line">
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="section-meta section-meta--center">
            <span className="section-meta__idx">06</span>
            <span>What We Do</span>
          </div>
          <h2 className="display-2">
            <BlurWords text="Our Services" />
          </h2>
          <p className="lead">
            The F Lab is a creative consultation team that specializes in high-level bespoke
            services, dedicated to the planning, management, design and production of weddings,
            &amp; events local &amp; worldwide.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}

          <div className="services__item" data-reveal style={delay(180)}>
            <a
              ref={ctaTilt.ref}
              onPointerMove={ctaTilt.onPointerMove}
              onPointerLeave={ctaTilt.onPointerLeave}
              onPointerCancel={ctaTilt.onPointerCancel}
              className="service-card service-card--cta tilt"
              href={links.contact}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="tilt__glare" aria-hidden="true" />
              <div className="service-card__top">
                <span className="service-card__idx" style={{ color: "rgba(251,248,243,0.6)" }}>
                  06
                </span>
                <span className="service-card__icon">
                  <ServiceGlyph name="decoration" />
                </span>
              </div>
              <h3 className="service-card__title">Have a vision in mind?</h3>
              <p className="service-card__desc">
                Tell us your story and we&rsquo;ll shape the day around it — from the first
                conversation to the last dance.
              </p>
              <span className="service-card__link">
                Get Quote <ArrowRight />
              </span>
            </a>
          </div>
        </div>

        <div className="services__foot" data-reveal>
          <a className="text-link" href={links.services} target="_blank" rel="noopener noreferrer">
            Learn more about our services <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}