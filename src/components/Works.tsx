import type { CSSProperties } from "react";
import { links, works } from "../data/content";
import { ArrowUpRight } from "./Icons";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Works() {
  return (
    <section id="works" className="section section--line">
      <div className="container">
        <div className="works__head">
          <div className="section-meta">
            <span className="section-meta__idx">05</span>
            <span>Recent Works</span>
          </div>
          <div className="works__head-copy" data-reveal>
            <h2 className="display-2">Recent Works</h2>
            <p className="lead">
              A selection of celebrations composed by The F Lab across Asia &amp; Vietnam.
            </p>
          </div>
          <a
            className="text-link"
            href={links.portfolio}
            target="_blank"
            rel="noopener noreferrer"
          >
            View all our Works <ArrowUpRight />
          </a>
        </div>

        <div className="works__grid">
          {works.map((work, i) => (
            <a
              key={work.title}
              className="work"
              href={links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={delay((i % 3) * 90)}
              aria-label={`${work.category}: ${work.title} — view portfolio`}
            >
              <img src={work.image} alt="" loading="lazy" decoding="async" />
              <span className="work__idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="work__overlay">
                <span className="work__cat">{work.category}</span>
                <span className="work__name">{work.title}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
