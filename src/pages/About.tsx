import { useState } from "react";
import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { CircularGallery } from "../components/motion/CircularGallery";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { ScrubWords } from "../components/motion/ScrubWords";
import { aboutContent, teamMembers, favoriteWorks } from "../data/content";
import { teamImages } from "../data/siteAssets";

export function About() {
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const galleryItems: LightboxItem[] = favoriteWorks.map((w) => ({
    src: w.image,
    title: w.title ?? null,
    category: w.category,
  }));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span aria-current="page">About Us</span>
          </nav>
          <p className="eyebrow">{aboutContent.eyebrow}</p>
          <h1 className="page-title">
            {aboutContent.titleA} <em>{aboutContent.titleB}</em> {aboutContent.titleC}
          </h1>
          <div style={{ marginTop: 28 }}>
            <Link to="/contact" className="btn btn--primary">
              Contact Us! <Icon name="arrow-right" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container about-split">
          <div className="about-body">
            <ScrubWords text={aboutContent.lead} className="about-lead" />
            <div className="about-provider">
              <h3>{aboutContent.providerTitle}</h3>
              <p>{aboutContent.providerBody}</p>
            </div>
          </div>
          <div className="about-media">
            <div className="img-frame">
              <img src={teamImages.group} alt="The F Lab team" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="pmv-grid">
              <div className="pmv">
                <p className="pmv-label">Passion</p>
                <p>{aboutContent.mission}</p>
              </div>
              <div className="pmv">
                <p className="pmv-label">Vision</p>
                <p>{aboutContent.vision}</p>
              </div>
              <div className="pmv">
                <p className="pmv-label">Philosophy</p>
                <p>{aboutContent.philosophy}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="mission-line">{aboutContent.missionLine}</p>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <Link to="/contact" className="text-link text-link--burgundy">• work with us</Link>
          </div>

          <div className="section-head">
            <p className="eyebrow">{aboutContent.teamEyebrow}</p>
            <h2 className="section-title">{aboutContent.teamTitle}</h2>
            <p className="section-lead" style={{ marginTop: 16 }}>{aboutContent.teamLead}</p>
          </div>

          <div className="team-grid">
            {teamMembers.map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <article className="team-card">
                  <div className="tc-media">
                    <img src={m.image} alt={m.name + ", " + m.role} loading="lazy" decoding="async" />
                  </div>
                  <h3>{m.name}</h3>
                  <div className="tc-role">{m.role}</div>
                  <p>{m.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="eyebrow" style={{ justifyContent: "center" }}>Gallery</p>
          <h2 className="section-title">{aboutContent.galleryTitle}</h2>
          <p className="section-lead" style={{ margin: "0 auto 38px" }}>{aboutContent.galleryLead}</p>
          <CircularGallery
            items={favoriteWorks.map((w) => ({
              src: w.image,
              label: w.title ?? w.category,
              sublabel: w.title ? w.category : null,
            }))}
            onOpen={setLbIndex}
            ariaLabel="Curved gallery of selected F Lab works. Drag, scroll or use the arrow keys to browse; activate the front photo to enlarge it."
          />
          <Link to="/portfolio" className="btn btn--primary">
            View Our Full Portfolio <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </section>

      <Lightbox items={galleryItems} index={lbIndex} onClose={() => setLbIndex(null)} onIndex={setLbIndex} />
    </>
  );
}
