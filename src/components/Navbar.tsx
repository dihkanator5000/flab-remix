import { useEffect, useState } from "react";
import { Link, useRouter } from "../lib/router";
import { useQuote } from "../lib/quote";
import { navLinks, siteInfo } from "../data/content";
import { Icon } from "./Icon";

export function Navbar() {
  const { path } = useRouter();
  const { openQuote } = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [path]);

  useEffect(() => {
    document.body.classList.toggle("menu-lock", menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-lock");
    };
  }, [menuOpen]);

  const isActive = (to: string) =>
    to === "/" ? path === "/" : path === to || path.startsWith(to + "/");

  return (
    <>
      <header className={"site-header" + (scrolled || menuOpen ? " is-scrolled" : "")}>
        <div className="header-inner">
          <Link to="/" className="brand" ariaLabel="The F Lab — home">
            <img className="brand-mark" src={siteInfo.logo} alt="" width={40} height={46} />
            <span className="brand-text">
              <span className="brand-name">THE F LAB</span>
              <span className="brand-sub">Wedding &amp; Events</span>
            </span>
          </Link>
          <div className="header-actions">
            <button type="button" className="btn btn--primary btn--sm header-quote" onClick={() => openQuote()}>
              Get Quote <Icon name="arrow-right" size={13} />
            </button>
            <button
              type="button"
              className={"burger" + (menuOpen ? " is-open" : "")}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={"menu-prelayer" + (menuOpen ? " is-open" : "")} aria-hidden="true" />

      <div
        className={"menu-overlay" + (menuOpen ? " is-open" : "")}
        id="primary-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
      >
        <div className="menu-inner">
          <nav aria-label="Primary">
            <ul className="menu-list">
              {navLinks.map((l, i) => (
                <li key={l.to}>
                  <Link to={l.to} className={isActive(l.to) ? "is-active" : ""} ariaLabel={l.label}>
                    <span className="menu-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className="menu-link-text">{l.label}</span>
                    <Icon name="arrow-up-right" className="menu-arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-side">
            <p className="eyebrow eyebrow--plain">Get in touch</p>
            <div className="menu-contact">
              <p>
                <Icon name="pin" />
                <span>{siteInfo.addresses[0]}<br />{siteInfo.addresses[1]}</span>
              </p>
              <a href={siteInfo.phones[0].href}><Icon name="phone" />{siteInfo.phones[0].label}</a>
              <a href={"mailto:" + siteInfo.email}><Icon name="mail" />{siteInfo.email}</a>
            </div>
            <div className="menu-socials">
              {siteInfo.socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>
              ))}
            </div>
            <button type="button" className="btn btn--primary" onClick={() => { setMenuOpen(false); openQuote(); }}>
              Get a Quote <Icon name="arrow-right" size={14} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
