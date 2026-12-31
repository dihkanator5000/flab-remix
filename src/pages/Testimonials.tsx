import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { reviews } from "../data/content";

export function Testimonials() {
  const longForm = reviews.filter((r) => r.longForm);
  const clientReviews = reviews.filter((r) => !r.longForm);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span aria-current="page">Testimonials</span>
          </nav>
          <p className="eyebrow">Testimonials</p>
          <h1 className="page-title">Testimonials</h1>
          <p className="page-hero-lead">
            It’s our biggest honor and privilege to turn our clients’ dreams into everlasting memories.
          </p>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">In their words</p>
            <h2 className="section-title">Long-form <em>letters</em></h2>
          </div>
          <div className="review-feature-grid">
            {longForm.map((r, i) => (
              <Reveal key={r.slug} delay={i * 100}>
                <article className="review-feature-card">
                  <Link to={"/testimonials/" + r.slug} className="rfc-media" tabIndex={-1} aria-hidden="true">
                    <img src={r.image} alt="" loading="lazy" decoding="async" />
                  </Link>
                  <div className="rfc-body">
                    <blockquote>{r.quote}</blockquote>
                    <div className="rfc-who">{r.couple}</div>
                    <div className="rfc-meta">{r.type} · {r.location}</div>
                    <Link to={"/testimonials/" + r.slug} className="text-link text-link--burgundy">
                      Read the letter <Icon name="arrow-right" size={13} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Client reviews</p>
            <h2 className="section-title">More happy <em>clients</em></h2>
          </div>
          <div className="review-list">
            {clientReviews.map((r) => (
              <Link key={r.slug} to={"/testimonials/" + r.slug} className="review-row">
                <span className="rr-thumb"><img src={r.image} alt="" loading="lazy" decoding="async" /></span>
                <span className="rr-body">
                  <h3>{r.couple}</h3>
                  <p>{r.quote}</p>
                  <span className="rr-meta">
                    <span><b>{r.type}</b></span>
                    <span>{r.location}</span>
                    <span>Planner · {r.planner}</span>
                  </span>
                </span>
                <Icon name="arrow-right" className="rr-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
