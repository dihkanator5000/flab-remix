import type { CSSProperties } from "react";
import { links } from "../data/content";
import { ArrowRight } from "./Icons";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Vision() {
  return (
    <section id="vision" className="section section--line">
      <div className="container">
        <div className="split">
          <div className="split__text" data-reveal>
            <div className="section-meta">
              <span className="section-meta__idx">03</span>
              <span>Our Vision</span>
            </div>
            <h2 className="display-2">
              Global Taste,
              <br />
              Local Expertise
            </h2>
            <p className="vision__quote">
              Our vision is to create memories that last for a lifetime while staying
              relevant to cultural and current trends.
            </p>
            <a
              className="text-link"
              href={links.services}
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn more <ArrowRight size={14} />
            </a>
          </div>

          <div className="split__media" data-reveal style={delay(120)}>
            <figure className="figure">
              <img
                className="figure__img figure__img--portrait"
                src="/images/work-7.jpg"
                alt="A couple at a candlelit celebration decorated with florals"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="figure__caption">
                <span>Global taste — local expertise</span>
                <span>Fig. 03</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
