import { links } from "../data/content";
import { ArrowRight } from "./Icons";
import BlurWords from "./BlurWords";

const tags = ["Planning", "Management", "Design", "Production"];

export default function Team() {
  return (
    <section id="team" className="section section--line">
      <div className="container">
        <div className="split split--media-first">
          <div className="split__media" data-reveal>
            <figure className="figure">
              <img
                className="figure__img figure__img--tall"
                src="/images/team-large.jpg"
                alt="The F Lab team in a hall dressed with cascading greenery and white florals"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="figure__caption">
                <span>The F Lab — Our team</span>
                <span>Fig. 02</span>
              </figcaption>
            </figure>
          </div>

          <div className="split__text" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="section-meta">
              <span className="section-meta__idx">02</span>
              <span>Our Team</span>
            </div>
            <h2 className="display-2"><BlurWords text="Our Incredible Team" /></h2>
            <p className="lead">
              Behind each &amp; every beautiful moment is our talented and passionate team.
              We all have unique perspectives &amp; expertise.
            </p>

            <ul className="tag-row" aria-label="What we do">
              {tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="split__actions">
              <a
                className="text-link"
                href={links.about}
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn more <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
