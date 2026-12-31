import { useMemo, useState } from "react";
import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { Reveal } from "../components/Reveal";
import { NotFound } from "./NotFound";
import { services } from "../data/content";
import { workImages } from "../data/siteAssets";
import { useQuote } from "../lib/quote";

export function ServiceDetail({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug);
  const { openQuote } = useQuote();
  const [lbIndex, setLbIndex] = useState<number | null>(null);

  const items: LightboxItem[] = useMemo(() => {
    if (!service) return [];
    return service.works
      .map((w) => ({
        src: workImages[w.slug] ?? "",
        title: w.title ?? null,
        category: service.name,
        href: "/portfolio/" + w.slug,
      }))
      .filter((i) => i.src);
  }, [service]);

  if (!service) return <NotFound />;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <Link to="/services">Services</Link><span className="sep">/</span>
            <span aria-current="page">{service.name}</span>
          </nav>
          <p className="eyebrow">Service</p>
          <h1 className="page-title">{service.name}</h1>
          <div className="page-hero-grid" style={{ marginTop: 8 }}>
            <p className="page-hero-lead">{service.detail}</p>
            <p className="svc-tagline" style={{ margin: 0 }}>{service.tagline}</p>
          </div>
          <div className="svc-hero-media">
            <img src={service.image} alt={service.name + " by The F Lab"} />
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Recent Works</p>
            <h2 className="section-title">Recent <em>Works</em></h2>
          </div>
          <div className="work-grid">
            {service.works.map((w, i) => {
              const src = workImages[w.slug];
              if (!src) return null;
              return (
                <Reveal key={w.slug} delay={(i % 3) * 90}>
                  <button type="button" className="work-card" style={{ width: "100%", textAlign: "left", background: "none", border: 0, padding: 0, cursor: "zoom-in" }} onClick={() => setLbIndex(i)}>
                    <span className="wc-media"><img src={src} alt={w.title ?? service.name} loading="lazy" decoding="async" /></span>
                    {w.title ? <h3>{w.title}</h3> : <h3 className="wc-untitled">{service.name}</h3>}
                    <span className="wc-cat">{service.name}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <div className="center-actions">
            <Link to="/portfolio" className="btn btn--outline">Full portfolio <Icon name="arrow-right" size={14} /></Link>
            <button type="button" className="btn btn--primary" onClick={() => openQuote(service.name)}>
              Plan my {service.name} <Icon name="arrow-right" size={14} />
            </button>
          </div>
        </div>
      </section>

      <Lightbox items={items} index={lbIndex} onClose={() => setLbIndex(null)} onIndex={setLbIndex} />
    </>
  );
}
