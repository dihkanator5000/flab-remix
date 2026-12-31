import { useMemo, useState } from "react";
import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Markdown } from "../components/Markdown";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { NotFound } from "./NotFound";
import { posts } from "../data/content";
import { postBody } from "../data/bodies";

export function PostDetail({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug);
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const body = post ? postBody(post.slug) : "";
  const others = posts.filter((p) => p.slug !== slug).slice(0, 5);

  const galleryItems: LightboxItem[] = useMemo(
    () => (post?.gallery ?? []).map((src) => ({ src, title: post?.title ?? null, category: post?.category ?? null })),
    [post],
  );

  if (!post) return <NotFound />;

  return (
    <div className="post-detail">
      <section className="page-hero detail-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <Link to="/blog">Blog</Link><span className="sep">/</span>
            <span aria-current="page">Article</span>
          </nav>
          <div className="post-meta-row">
            <span className="j-cat">{post.category}</span>
            <span className="post-author"><span className="pa-dot">G</span>By Giang Bui</span>
          </div>
          <h1 className="page-title">{post.title}</h1>
          <div className="post-hero-media">
            <img src={post.cover} alt={post.title} />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container detail-layout">
          <article>
            <Markdown source={body} />
            {post.gallery.length > 0 && (
              <>
                <h3 style={{ marginTop: "1.6em" }}>From the story</h3>
                <div className="detail-gallery">
                  {post.gallery.map((src, i) => (
                    <button key={src} type="button" className="g-item" onClick={() => setLbIndex(i)} aria-label={"Open image " + (i + 1)}>
                      <img src={src} alt={post.title + " — image " + (i + 1)} loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </article>

          <aside className="detail-aside">
            <div className="meta-card">
              <h3>Latest Posts</h3>
              <div className="other-list">
                {others.map((p) => (
                  <Link key={p.slug} to={"/blog/" + p.slug}>
                    {p.title.length > 34 ? p.title.slice(0, 34) + "…" : p.title}
                    <Icon name="arrow-up-right" size={14} />
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/blog" className="text-link">
              <Icon name="arrow-left" size={14} /> All posts
            </Link>
          </aside>
        </div>
      </section>

      <Lightbox items={galleryItems} index={lbIndex} onClose={() => setLbIndex(null)} onIndex={setLbIndex} />
    </div>
  );
}
