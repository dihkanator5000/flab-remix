import { useEffect, useState } from "react";
import { contact, links, navLinks } from "../data/content";
import { ArrowRight } from "./Icons";

const SECTION_IDS = ["home", "about", "works", "services", "testimonials", "journal", "contact"] as const;
const ID_TO_HREF: Record<string, string> = { home: "#top" };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");

  // Strong dark shadow once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy: highlight the nav item for the section crossing the middle.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(ID_TO_HREF[entry.target.id] ?? `#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));

    // Edge fallbacks: the thin spy band can rest on an unobserved zone
    // (the intro/team/stats story, or the footer at absolute bottom).
    const onEdge = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (y < 120) setActive("#top");
      else if (y >= max - 140) setActive("#contact");
    };
    window.addEventListener("scroll", onEdge, { passive: true });
    onEdge();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onEdge);
    };
  }, []);

  // Lock scroll while the mobile menu is open + close on Escape.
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

  // Close the overlay if the viewport grows to desktop.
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
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__group">
            <span className="topbar__item">
              <span className="topbar__dot" aria-hidden="true" />
              Hanoi · Ho Chi Minh City
            </span>
            <span className="topbar__item topbar__item--hide-sm">Wedding &amp; Events Planner</span>
          </div>
          <div className="topbar__group">
            <a className="topbar__link" href={contact.phoneHref}>
              {contact.phone}
            </a>
            <a className="topbar__link topbar__item--hide-sm" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container site-header__inner">
          <a href="#top" className="brand" aria-label="The F Lab — back to top" onClick={() => setOpen(false)}>
            <img className="brand__mark" src="/images/logo.svg" alt="" width={24} height={29} />
            <span className="brand__text">
              <span className="brand__name">The F Lab</span>
              <span className="brand__sub">Wedding &amp; Events</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link${active === link.href ? " is-active" : ""}`}
                aria-current={active === link.href ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
            <a className="btn btn--dark btn--small" href={links.contact} target="_blank" rel="noopener noreferrer">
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

      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ul className="mobile-menu__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-menu__link"
                  aria-current={active === link.href ? "location" : undefined}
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
            className="btn btn--dark"
            href={links.contact}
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