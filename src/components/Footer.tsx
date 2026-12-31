import { Link } from "../lib/router";
import { useQuote } from "../lib/quote";
import { siteInfo, services, introText } from "../data/content";
import { Icon } from "./Icon";
import type { IconName } from "./Icon";
import { FooterWord } from "./motion/FooterWord";
import { requestScrollTop } from "../lib/scroll";

const SOCIAL_ICON: Record<string, IconName> = {
  Instagram: "instagram",
  Facebook: "facebook",
  YouTube: "youtube",
  TikTok: "tiktok",
};

export function Footer() {
  const { openQuote } = useQuote();
  return (
    <footer className="site-footer">
      <div className="cta-band">
        <div className="container cta-inner">
          <p className="eyebrow">Ready to Chat?</p>
          <h2>Let’s Make the Magic <em>Happen Together</em></h2>
          <p>Share your story and allow us to plan your special day the way you’d dream of.</p>
          <div className="cta-actions">
            <button type="button" className="btn btn--white-solid" onClick={() => openQuote()}>
              Get a Quote <Icon name="arrow-right" size={14} />
            </button>
            <Link to="/contact" className="btn btn--white-outline">Contact Us</Link>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img className="brand-mark" src={siteInfo.logo} alt="The F Lab monogram" />
            <span className="brand-name">THE F LAB</span>
            <p>{introText}</p>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-links">
              {services.map((s) => (
                <li key={s.slug}><Link to={"/services/" + s.slug}>{s.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><Link to="/portfolio">Our Portfolio</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Address</h4>
            <div className="footer-address">
              {siteInfo.addresses.map((a) => (
                <p key={a}><Icon name="pin" size={15} /><span>{a}</span></p>
              ))}
              <p><Icon name="phone" size={15} /><a href={siteInfo.phones[0].href}>{siteInfo.phones[0].label}</a></p>
              <p><Icon name="mail" size={15} /><a href={"mailto:" + siteInfo.email}>{siteInfo.email}</a></p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>{siteInfo.fullName}, Copyright 2024, All right reserved</span>
            <button type="button" className="footer-top" onClick={() => requestScrollTop(true)}>
              Back to top <Icon name="arrow-up" size={13} />
            </button>
          </div>
          <div className="footer-socials">
            {siteInfo.socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
                <Icon name={SOCIAL_ICON[s.name] ?? "external"} size={15} />
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <FooterWord />
    </footer>
  );
}
