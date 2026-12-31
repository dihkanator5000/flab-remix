import { useMemo, useState } from "react";
import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { Reveal } from "../components/Reveal";
import { services } from "../data/content";
import { workImages } from "../data/siteAssets";

// Exact 19-work order recovered from the real /portfolio rendered HTML.
const PORTFOLIO_SLUGS = [
  "giang-lenny-wedding", "hanh-phong-wedding", "tram-trinh-wedding",
  "linh-duc-melia-wedding", "trang-quang-traditional-1", "giang-tu-lotte-wedding",
  "ted-sarah-wedding", "uyen-phi-wedding", "linh-duc-traditional-1",
  "giang-tu-sapa-wedding", "jp-bill-wedding", "trinh-phuc-wedding",
  "nhi-tom-wedding", "ha-ton-wedding", "mi-an-wedding", "huong-khonganh-wedding",
  "tien-phuc-wedding", "ha-louis-anniversary", "ha-laurent-wedding",
];

export function Portfolio() {
  const [lbIndex, setLbIndex] = useState<number | null>(null);

  const metaBySlug = useMemo(() => {
    const map = new Map<string, { title?: string; category?: string; categoryTo?: string }>();
    for (const s of services) {
      for (const w of s.works) {
        const prev = map.get(w.slug) ?? {};
        map.set(w.slug, {
          title: prev.title ?? w.title,
          category: prev.category ?? s.name,
          categoryTo: prev.categoryTo ?? "/services/" + s.slug,
        });
      }
    }
    return map;
  }, []);

  const items: LightboxItem[] = useMemo(
    () =>
      PORTFOLIO_SLUGS.map((slug) => {
        const meta = metaBySlug.get(slug);
        return {
          src: workImages[slug] ?? "",
          title: meta?.title ?? null,
          category: meta?.category ?? null,
          href: "/portfolio/" + slug,
        };
      }).filter((i) => i.src),
    [metaBySlug],
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span aria-current="page">Portfolio</span>
          </nav>
          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">The F Lab Works</p>
              <h1 className="page-title">Our Portfolio</h1>
            </div>
            <p className="page-hero-lead">
              Nineteen featured weddings, ceremonies, anniversaries and decorations — planned, designed and
              produced by The F Lab across Vietnam and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cat-row" role="navigation" aria-label="Browse works by service">
            {services.map((s) => (
              <Link key={s.slug} to={"/services/" + s.slug} className="cat-btn">
                {s.name} <Icon name="arrow-right" size={13} />
              </Link>
            ))}
          </div>

          <Reveal>
            <div className="masonry">
              {items.map((item, i) => (
                <button
                  type="button"
                  key={item.href}
                  className="masonry-item"
                  onClick={() => setLbIndex(i)}
                  aria-label={"View work " + (i + 1) + (item.title ? ": " + item.title : "")}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                  <span className="mi-overlay">
                    <span className="mi-view">View Work</span>
                    {item.title && <span className="mi-name">{item.title}</span>}
                    {item.category && <span className="mi-cat">{item.category}</span>}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <p className="portfolio-note">
            <span>Photography remains the property of The F Lab and its partner studios; images are loaded from the original theflab.co CDN for this non-commercial remix.</span>
            <Link to="/services" className="text-link text-link--burgundy">Browse by service <Icon name="arrow-right" size={13} /></Link>
          </p>
        </div>
      </section>

      <Lightbox items={items} index={lbIndex} onClose={() => setLbIndex(null)} onIndex={setLbIndex} />
    </>
  );
}
