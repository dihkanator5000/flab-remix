import type { CSSProperties } from "react";
import { links, posts } from "../data/content";
import { ArrowRight, ArrowUpRight } from "./Icons";
import BlurWords from "./BlurWords";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Blog() {
  return (
    <section id="journal" className="section section--line">
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="section-meta section-meta--center">
            <span className="section-meta__idx">09</span>
            <span>Blog</span>
          </div>
          <h2 className="display-2"><BlurWords text="Stay Updated" /></h2>
          <p className="lead">
            Inspiration, tips and stories from weddings and events across Vietnam.
          </p>
        </div>

        <div className="journal__grid">
          {posts.map((post, i) => (
            <a
              key={post.title}
              className="post-card"
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={delay(i * 110)}
            >
              <div className="post-card__media">
                <img src={post.image} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="post-card__body">
                <span className="post-card__cat">{post.category}</span>
                <h3 className="post-card__title">{post.title}</h3>
                <span className="post-card__more">
                  Read more <ArrowUpRight />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="journal__foot" data-reveal>
          <a
            className="text-link"
            href={links.blog}
            target="_blank"
            rel="noopener noreferrer"
          >
            Check Our Full Blog Posts <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
