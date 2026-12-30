import { useEffect, useState } from "react";
import { contact, links, navLinks } from "../data/content";
import { ArrowRight } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open + close on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Never leave the overlay hanging when the viewport grows to desktop.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1040px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a
            href="#top"
            className="brand"
            aria-label="The F Lab — back to top"
            onClick={() => setOpen(false)}
          >
            <img className="brand__mark" src="/images/logo.svg" alt="" width={24} height={29} />
            <span className="brand__text">
              <span className="brand__name">The F Lab</span>
              <span className="brand__sub">Wedding &amp; Events</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
            <a
              href={links.contact}
              className="btn btn--dark btn--small"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Quote
            </a>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          <ul className="mobile-menu__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-menu__link"
                  onClick={() => setOpen(false)}
                >
                  <span className="num">{link.index}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu__foot">
          <a
            href={links.contact}
            className="btn btn--dark"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Get Quote <ArrowRight size={14} />
          </a>
          <div className="mobile-menu__meta">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}
