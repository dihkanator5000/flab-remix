import { contact, links } from "../data/content";
import { ArrowRight } from "./Icons";
import { LiquidGlass } from "./LiquidGlass";
import BlurWords from "./BlurWords";

export default function Cta() {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta-band" data-reveal>
          <img
            className="cta-band__bg"
            src="/images/work-13.jpg"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div className="cta-band__scrim" aria-hidden="true" />

          <LiquidGlass
            className="cta-band__panel"
            radius={6}
            tint={0.66}
            bevelDepth={30}
            scale={56}
            aberration={5}
          >
            <div className="section-meta section-meta--center">
              <span className="section-meta__idx">08</span>
              <span>Ready to chat?</span>
            </div>
            <h2 className="cta-band__title">
              <BlurWords text="Let's Make the Magic Happen Together" />
            </h2>
            <p className="cta-band__desc">
              Share your story and allow us to plan your special day the way you dream of.
            </p>
            <div className="cta-band__actions">
              <a className="btn btn--dark" href={links.contact} target="_blank" rel="noopener noreferrer">
                Contact Us <ArrowRight size={14} />
              </a>
              <a className="btn btn--outline" href={contact.phoneHref}>
                {contact.phone}
              </a>
            </div>
          </LiquidGlass>
        </div>
      </div>
    </section>
  );
}