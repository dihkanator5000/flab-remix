import { contact, footerResources, footerServices } from "../data/content";
import { ArrowUp, ArrowUpRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <a href="#contact" className="footer-cta">
          <span className="footer-cta__title">
            Let&rsquo;s make the magic happen
            <ArrowUpRight size={40} />
          </span>
          <span className="btn btn--dark">Start a conversation</span>
        </a>

        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand" aria-label="The F Lab — back to top">
              <img className="brand__mark" src="/images/logo.svg" alt="" width={24} height={29} />
              <span className="brand__text">
                <span className="brand__name">The F Lab</span>
                <span className="brand__sub">Wedding &amp; Events</span>
              </span>
            </a>
            <p>
              A creative consultation team specializing in high-level bespoke wedding &amp; event
              planning, design and production — local &amp; worldwide.
            </p>
          </div>

          <div className="footer-col">
            <h3>Our Services</h3>
            <ul>
              {footerServices.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Resources</h3>
            <ul>
              {footerResources.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Inquiries</h3>
            <ul className="footer-contact">
              <li>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>{contact.addresses[0]}</li>
              <li>{contact.addresses[1]}</li>
              <li>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                  {contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2024 The F Lab Company Limited. All rights reserved.</span>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            }}
          >
            Back to top <ArrowUp />
          </a>
        </div>
      </div>

      <div className="footer-giant-wrap" aria-hidden="true">
        <span className="footer-giant">THE F LAB</span>
      </div>
    </footer>
  );
}