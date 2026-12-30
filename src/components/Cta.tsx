import { contact, links } from "../data/content";
import { ArrowRight } from "./Icons";

export default function Cta() {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta-band" data-reveal>
          <div className="cta-band__mark" aria-hidden="true" />
          <div className="cta-band__content">
            <div className="section-meta section-meta--center">
              <span className="section-meta__idx">08</span>
              <span>Ready to chat?</span>
            </div>
            <h2 className="cta-band__title">Let&rsquo;s Make the Magic Happen Together</h2>
            <p className="cta-band__desc">
              Share your story and allow us to plan your special day the way you dream of.
            </p>
            <div className="cta-band__actions">
              <a
                className="btn btn--dark"
                href={links.contact}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact Us <ArrowRight size={14} />
              </a>
              <a className="btn btn--outline" href={contact.phoneHref}>
                {contact.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
