import type { CSSProperties } from "react";
import { links } from "../data/content";
import { ArrowRight } from "./Icons";
import { LiquidGlass } from "./LiquidGlass";

const delay = (ms: number, extra?: CSSProperties): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms`, ...extra }) as CSSProperties;

export default function Introduction() {
  return (
    <section id="introduction" className="section section--line">
      <div className="container">
        <div className="split">
          <div className="split__text" data-reveal>
            <div className="section-meta">
              <span className="section-meta__idx">01</span>
              <span>Introduction</span>
            </div>

            <p className="intro__lead">
              The F Lab is a creative consultation team that specializes in{" "}
              <em>high-level bespoke services</em>, dedicated to the planning, management,
              design and production of weddings, &amp; events local &amp; worldwide.
            </p>

            <a
              className="btn btn--dark"
              href={links.contact}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start planning <ArrowRight size={14} />
            </a>
          </div>

          <div className="split__media" data-reveal style={delay(120)}>
            <figure className="figure">
              <img
                className="figure__img figure__img--tall"
                src="/images/intro.jpg"
                alt="A bride in an embroidered gown — The F Lab wedding"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="figure__caption">
                <span>The F Lab — Selected weddings</span>
                <span>Fig. 01</span>
              </figcaption>
            </figure>
            <LiquidGlass
              className="badge-glass"
              radius={3}
              tint={0.72}
              bevelDepth={10}
              scale={26}
              aria-hidden="true"
            >
              <img src="/images/logo.svg" alt="" width={16} height={20} />
              <span>Hanoi — Ho Chi Minh City</span>
            </LiquidGlass>
          </div>
        </div>
      </div>
    </section>
  );
}
