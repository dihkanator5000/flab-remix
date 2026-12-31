import { Link } from "../lib/router";
import { useQuote } from "../lib/quote";
import { HeroSlider } from "../components/HeroSlider";
import { Reveal } from "../components/Reveal";
import { Icon } from "../components/Icon";
import { CountUp } from "../components/motion/CountUp";
import { ScrubWords } from "../components/motion/ScrubWords";
import { markdownExcerpt } from "../components/Markdown";
import { postBody } from "../data/bodies";
import {
  heroContent, introText, pillars, stats, favoriteWorks, reviews, posts, blogIntro,
} from "../data/content";

export function Home() {
  const { openQuote } = useQuote();
  const marqueeImages = heroContent.slides.flat().slice(0, 14);
  const featurePost = posts[0];

  return (
    <>
      {/* ---------- Hero (real centered composition + real slider) ---------- */}
      <section className="hero">
        <div className="hero-center">
          <p className="hero-eyebrow">{heroContent.eyebrow}</p>
          <h1
            className="hero-title"
            aria-label={`${heroContent.title} — ${heroContent.italicWord} ${heroContent.subtitle}`}
          >
            {heroContent.title}
            <span className="hero-title-line2" aria-hidden="true">
              <em>{heroContent.italicWord}</em> {heroContent.subtitle}
            </span>
          </h1>
          <div className="hero-actions">
            <Link to="/portfolio" className="btn btn--primary">
              See our Portfolio <Icon name="arrow-right" size={14} />
            </Link>
            <button type="button" className="btn btn--outline" onClick={() => openQuote()}>
              Get Quote
            </button>
          </div>
        </div>
        <HeroSlider slides={heroContent.slides} />
      </section>

      {/* ---------- Introduction ---------- */}
      <section className="intro-block">
        <div className="container intro-grid">
          <p className="intro-label">Introduction</p>
          <ScrubWords text={introText} className="intro-statement" />
        </div>
      </section>

      {/* ---------- Pillars ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">The F Lab</p>
            <h2 className="section-title">A team of <em>truthful friends</em></h2>
          </div>
          <div className="pillars">
            {pillars.map((p) => (
              <Reveal key={p.index} className="pillar-row">
                <div className="pillar-copy">
                  <span className="pillar-index">{p.index} / 03</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <Link to={p.to} className="text-link text-link--burgundy">
                    {p.cta} <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
                <div className="pillar-media">
                  <div className="img-frame">
                    <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                  </div>
                  <span className="img-tag">The F Lab</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="stats-strip" aria-label="The F Lab in numbers">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value"><CountUp value={s.value} /></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Favorite works ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <p className="eyebrow">Works</p>
              <h2 className="section-title">Our Favorite <em>Works</em></h2>
            </div>
            <p className="section-lead">
              Our mission is to deliver the highest level of personalized weddings that are not just bold and
              innovative, but also worry-free through cooperative, transparent and punctual work processes.
            </p>
          </div>

          <Link to="/portfolio" className="works-feature" ariaLabel="Open the full portfolio">
            <div className="works-feature-media">
              <span className="wf-index">FEATURED — 01</span>
              <img src={favoriteWorks[0].image} alt={favoriteWorks[0].title ?? favoriteWorks[0].category} loading="lazy" decoding="async" />
            </div>
            <div className="works-feature-copy">
              <span className="wf-category">{favoriteWorks[0].category}</span>
              <h3>{favoriteWorks[0].title ?? favoriteWorks[0].category}</h3>
              <span className="text-link text-link--burgundy">
                View Work <Icon name="arrow-right" size={14} />
              </span>
            </div>
          </Link>

          <div className="snap-row">
            {favoriteWorks.slice(1).map((w) => (
              <Link key={w.slug} to="/portfolio" className="work-mini">
                <div className="wm-media">
                  <img src={w.image} alt={w.title ?? w.category} loading="lazy" decoding="async" />
                  <span className="wm-tag">{w.category}</span>
                </div>
                <h4>{w.title ?? w.category}</h4>
                <span className="wm-cat">{w.category}</span>
              </Link>
            ))}
          </div>

          <div className="center-actions">
            <Link to="/portfolio" className="btn btn--outline">View all 19 works <Icon name="arrow-right" size={14} /></Link>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Testimonial</p>
            <h2 className="section-title">From Our <em>Clients</em></h2>
          </div>

          <div className="quote-feature">
            <div className="quote-feature-media">
              <img src={reviews[0].image} alt={reviews[0].couple} loading="lazy" decoding="async" />
            </div>
            <blockquote>
              <span className="q-mark" aria-hidden="true">“</span>
              <p className="q-text">{reviews[0].quote}</p>
              <footer>
                <div className="q-who">{reviews[0].couple}</div>
                <div className="q-meta">{reviews[0].type} · {reviews[0].location}</div>
                <Link to={"/testimonials/" + reviews[0].slug} className="text-link text-link--burgundy" style={{ marginTop: 18 }}>
                  Read their story <Icon name="arrow-right" size={14} />
                </Link>
              </footer>
            </blockquote>
          </div>

          <div className="quote-index">
            {reviews.slice(1, 5).map((r) => (
              <Link key={r.slug} to={"/testimonials/" + r.slug}>
                <span className="qi-thumb"><img src={r.image} alt="" loading="lazy" decoding="async" /></span>
                <span>
                  <span className="qi-who">{r.couple}</span>
                  <p className="qi-text">{r.quote}</p>
                </span>
                <Icon name="arrow-right" className="qi-arrow" />
              </Link>
            ))}
          </div>

          <div className="center-actions">
            <Link to="/testimonials" className="btn btn--outline">Read all testimonials <Icon name="arrow-right" size={14} /></Link>
          </div>
        </div>
      </section>

      {/* ---------- Journal ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <p className="eyebrow">Blog</p>
              <h2 className="section-title">Behind The <em>Brides</em></h2>
            </div>
            <p className="section-lead">{blogIntro}</p>
          </div>

          <div className="journal-grid">
            <Link to={"/blog/" + featurePost.slug} className="journal-feature">
              <div className="jf-media">
                <img src={featurePost.cover} alt={featurePost.title} loading="lazy" decoding="async" />
              </div>
              <span className="j-cat">{featurePost.category}</span>
              <h3>{featurePost.title}</h3>
              <p>{markdownExcerpt(postBody(featurePost.slug), 170)}</p>
              <span className="text-link text-link--burgundy">Read more <Icon name="arrow-right" size={14} /></span>
            </Link>

            <div className="journal-side">
              {posts.slice(1, 4).map((p) => (
                <Link key={p.slug} to={"/blog/" + p.slug} className="journal-row">
                  <span className="jr-media"><img src={p.cover} alt={p.title} loading="lazy" decoding="async" /></span>
                  <span>
                    <span className="j-cat">{p.category}</span>
                    <h4>{p.title}</h4>
                    <span className="text-link" style={{ fontSize: 11, paddingBottom: 2 }}>Read article</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="center-actions">
            <Link to="/blog" className="btn btn--outline">Visit the journal <Icon name="arrow-right" size={14} /></Link>
          </div>
        </div>
      </section>

      {/* ---------- Marquee filmstrip ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <div className="mq-group">
            {marqueeImages.map((src, i) => <img key={"a" + i} src={src} alt="" loading="lazy" decoding="async" />)}
          </div>
          <div className="mq-group">
            {marqueeImages.map((src, i) => <img key={"b" + i} src={src} alt="" loading="lazy" decoding="async" />)}
          </div>
        </div>
      </div>
    </>
  );
}
