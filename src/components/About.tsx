import type { CSSProperties } from "react";
import { links } from "../data/content";
import { ArrowRight } from "./Icons";
import BlurWords from "./BlurWords";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function About() {
  return (
    <section id="about" className="section section--line">
      <div className="container">
        <div className="split split--media-first">
          <div className="split__media about__media" data-reveal>
            <figure className="figure">
              <img
                className="figure__img figure__img--tall"
                src="/images/work-5.jpg"
                alt="A couple celebrating their wedding surrounded by flowers and guests"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="figure__caption">
                <span>We are The F Lab</span>
                <span>Fig. 10</span>
              </figcaption>
            </figure>
          </div>

          <div className="split__text" data-reveal style={delay(120)}>
            <div className="section-meta">
              <span className="section-meta__idx">10</span>
              <span>About Us</span>
            </div>
            <h2 className="display-2"><BlurWords text="The F Lab" /></h2>
            <p className="lead">
              Behind each &amp; every beautiful moment is our talented and passionate team.
              We all have unique perspectives &amp; expertise.
            </p>
            <div className="split__actions">
              <a
                className="btn btn--dark"
                href={links.about}
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn More About Us <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
