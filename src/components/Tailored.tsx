import { links } from "../data/content";
import { ArrowRight } from "./Icons";
import BlurWords from "./BlurWords";

export default function Tailored() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="quote-band" data-reveal>
          <div className="section-meta section-meta--center">
            <span className="section-meta__idx">04</span>
            <span>Bespoke Approach</span>
          </div>
          <h2 className="display-2"><BlurWords text="Tailored to You" /></h2>
          <p className="quote-band__text">
            It&rsquo;s our biggest honor and privilege to turn our clients&rsquo; dreams into
            everlasting memories.
          </p>
          <a
            className="text-link"
            href={links.testimonials}
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
