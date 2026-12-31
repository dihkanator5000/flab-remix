import type { CSSProperties } from "react";
import { links, works, type Work } from "../data/content";
import { ArrowUpRight } from "./Icons";
import { useTilt } from "../hooks/useTilt";
import BlurWords from "./BlurWords";

const delay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

const pad2 = (n: number) => String(n).padStart(2, "0");

function WorkCard({ work, index }: { work: Work; index: number }) {
  const tilt = useTilt<HTMLAnchorElement>({ max: 9, scale: 1.02 });

  return (
    <div className="works__item" data-reveal style={delay((index % 3) * 90)}>
      <a
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        onPointerCancel={tilt.onPointerCancel}
        className="work tilt"
        href={links.portfolio}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${work.category}: ${work.title} — view portfolio`}
      >
        <img
          className="work__img"
          src={work.image}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <span className="tilt__glare" aria-hidden="true" />
        <span className="work__idx">{pad2(index + 1)}</span>
        <span className="work__overlay">
          <span className="work__cat">{work.category}</span>
          <span className="work__name">{work.title}</span>
        </span>
      </a>
    </div>
  );
}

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
            <h2 className="display-2">
              <BlurWords text="Recent Works" />
            </h2>
            <p className="lead">
              A selection of celebrations composed by The F Lab across Asia &amp; Vietnam.
            </p>
          </div>
          <a className="text-link" href={links.portfolio} target="_blank" rel="noopener noreferrer">
            View all our Works <ArrowUpRight />
          </a>
        </div>

        <div className="works__grid">
          {works.map((work, i) => (
            <WorkCard key={work.title} work={work} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}