import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { markdownExcerpt } from "../components/Markdown";
import { postBody } from "../data/bodies";
import { posts, blogIntro } from "../data/content";

export function Blog() {
  const [feature, ...rest] = posts;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span aria-current="page">Blog</span>
          </nav>
          <p className="eyebrow">The Journal</p>
          <h1 className="page-title">Our Blogs</h1>
          <p className="page-hero-lead">{blogIntro}</p>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <Link to={"/blog/" + feature.slug} className="blog-feature">
              <div className="bf-media">
                <img src={feature.cover} alt={feature.title} loading="lazy" decoding="async" />
              </div>
              <div>
                <span className="j-cat">{feature.category}</span>
                <h2>{feature.title}</h2>
                <p>{markdownExcerpt(postBody(feature.slug), 230)}</p>
                <span className="text-link text-link--burgundy">
                  Read article <Icon name="arrow-right" size={14} />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="blog-list">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90}>
                <article className="post-card">
                  <Link to={"/blog/" + p.slug} className="pc-media" tabIndex={-1} aria-hidden="true">
                    <img src={p.cover} alt="" loading="lazy" decoding="async" />
                  </Link>
                  <span className="j-cat">{p.category}</span>
                  <h3><Link to={"/blog/" + p.slug}>{p.title}</Link></h3>
                  <p>{markdownExcerpt(postBody(p.slug), 130)}</p>
                  <Link to={"/blog/" + p.slug} className="text-link">
                    Read more <Icon name="arrow-right" size={13} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
