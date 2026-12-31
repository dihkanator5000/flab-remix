import { contact, links } from "../data/content";
import { ArrowRight } from "./Icons";
import BlurWords from "./BlurWords";

const socials = [
  { label: "Instagram", href: contact.instagram },
  { label: "Facebook", href: contact.facebook },
  { label: "YouTube", href: contact.youtube },
  { label: "TikTok", href: contact.tiktok },
];

export default function Contact() {
  return (
    <section id="contact" className="section section--line">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__intro" data-reveal>
            <div className="section-meta">
              <span className="section-meta__idx">11</span>
              <span>Contact Us</span>
            </div>
            <h2 className="display-2"><BlurWords text="Let's Talk About Your Dream Wedding Today!" /></h2>
            <p className="lead">
              Share your story and allow us to plan your special day the way you&rsquo;d dream
              of.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <span className="contact-row__label">Phone</span>
                <a className="contact-row__value" href={contact.phoneHref}>
                  {contact.phone}
                </a>
              </div>
              <div className="contact-row">
                <span className="contact-row__label">Email</span>
                <a className="contact-row__value" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </div>
              <div className="contact-row">
                <span className="contact-row__label">Studios</span>
                <p className="contact-row__value">
                  {contact.addresses.map((address) => (
                    <span key={address}>{address}</span>
                  ))}
                </p>
              </div>
            </div>

            <div className="socials" aria-label="Follow The F Lab">
              {socials.map((social) => (
                <a
                  key={social.label}
                  className="social-pill"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <aside className="contact-card" data-reveal style={{ ["--reveal-delay" as string]: "140ms" }}>
            <div className="contact-card__mark" aria-hidden="true" />
            <div>
              <p className="contact-card__kicker">The dream wedding is real</p>
              <h3 className="contact-card__title">The Dream Wedding Is Real</h3>
              <p className="contact-card__copy">
                With more than 8 years of experience in our hands, we can deliver the best
                services.
              </p>
            </div>
            <div className="contact-card__foot">
              <a
                className="btn btn--rose"
                href={links.contact}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact Us <ArrowRight size={14} />
              </a>
              <a
                className="contact-card__handle"
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow {contact.instagramHandle}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
