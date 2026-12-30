import type { CSSProperties } from "react";
import { links, services } from "../data/content";
import { ArrowRight, ArrowUpRight, ServiceGlyph } from "./Icons";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Services() {
  return (
    <section id="services" className="section section--line">
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="section-meta section-meta--center">
            <span className="section-meta__idx">06</span>
            <span>What We Do</span>
          </div>
          <h2 className="display-2">Our Services</h2>
          <p className="lead">
            The F Lab is a creative consultation team that specializes in high-level bespoke
            services, dedicated to the planning, management, design and production of
            weddings, &amp; events local &amp; worldwide.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <a
              key={service.title}
              className="service-card"
              href={service.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={delay((i % 3) * 90)}
            >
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
          ))}

          <a
            className="service-card service-card--cta"
            href={links.contact}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            style={delay(180)}
          >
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

        <div className="services__foot" data-reveal>
          <a
            className="text-link"
            href={links.services}
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more about our services <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
