import { useMemo, useState } from "react";
import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Markdown } from "../components/Markdown";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { NotFound } from "./NotFound";
import { reviews } from "../data/content";
import { reviewBody } from "../data/bodies";

export function ReviewDetail({ slug }: { slug: string }) {
  const review = reviews.find((r) => r.slug === slug);
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const body = review ? reviewBody(review.slug) : "";
  const others = reviews.filter((r) => r.slug !== slug).slice(0, 5);

  const galleryItems: LightboxItem[] = useMemo(
    () => (review?.gallery ?? []).map((src) => ({
      src,
      title: review?.couple ?? null,
      category: review?.type ?? null,
    })),
    [review],
  );

  if (!review) return <NotFound />;

  return (
    <>
      <section className="page-hero detail-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <Link to="/testimonials">Testimonials</Link><span className="sep">/</span>
            <span aria-current="page">{review.couple}</span>
          </nav>
          <p className="eyebrow">{review.type}</p>
          <h1 className="page-title">{review.couple}</h1>
          <div className="detail-meta-line">
            <span><b>Project Type</b>{review.type}</span>
            <span><b>Location</b>{review.location}</span>
            <span><b>Lead Planner</b>{review.planner}</span>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container detail-layout">
          <article>
            {review.gallery.length === 0 && review.image && (
              <figure className="detail-single">
                <img src={review.image} alt={review.couple} loading="eager" decoding="async" />
              </figure>
            )}
            <Markdown source={body} />
            {review.gallery.length > 0 && (
              <>
                <h3 style={{ marginTop: "1.6em" }}>From their day</h3>
                <div className="detail-gallery">
                  {review.gallery.map((src, i) => (
                    <button key={src} type="button" className="g-item" onClick={() => setLbIndex(i)} aria-label={"Open photo " + (i + 1)}>
                      <img src={src} alt={review.couple + " — photo " + (i + 1)} loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </article>

          <aside className="detail-aside">
            <div className="meta-card">
              <h3>Project details</h3>
              <dl>
                <div><dt>Project Type</dt><dd>{review.type}</dd></div>
                <div><dt>Location</dt><dd>{review.location}</dd></div>
                <div><dt>Lead Planner</dt><dd>{review.planner}</dd></div>
              </dl>
            </div>
            <div className="meta-card">
              <h3>Other Happy Clients</h3>
              <div className="other-list">
                {others.map((o) => (
                  <Link key={o.slug} to={"/testimonials/" + o.slug}>
                    {o.couple} <Icon name="arrow-up-right" size={14} />
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/testimonials" className="text-link">
              <Icon name="arrow-left" size={14} /> All testimonials
            </Link>
          </aside>
        </div>
      </section>

      <Lightbox items={galleryItems} index={lbIndex} onClose={() => setLbIndex(null)} onIndex={setLbIndex} />
    </>
  );
}
