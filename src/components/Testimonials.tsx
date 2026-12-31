import type { CSSProperties } from "react";
import { links, testimonials } from "../data/content";
import { ArrowRight, ArrowUpRight } from "./Icons";
import BlurWords from "./BlurWords";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section--line">
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="section-meta section-meta--center">
            <span className="section-meta__idx">07</span>
            <span>Testimonials</span>
          </div>
          <h2 className="display-2"><BlurWords text="Our Happy Clients" /></h2>
          <p className="lead">
            With more than 8 years of experience in our hands, we can deliver the best
            services.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((item, i) => (
            <article
              key={item.name}
              className="testimonial"
              data-reveal
              style={delay(i * 100)}
            >
              <blockquote className="testimonial__quote">{item.quote}</blockquote>
              <div className="testimonial__divider" />
              <p className="testimonial__name">{item.name}</p>
              <a
                className="text-link testimonial__link"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read the full review from ${item.name}`}
              >
                Read More <ArrowUpRight size={12} />
              </a>
            </article>
          ))}
        </div>

        <div className="testimonials__foot" data-reveal>
          <a
            className="text-link"
            href={links.testimonials}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Other Testimonials <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
