import { useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { services } from "../data/content";

interface PreviewState { visible: boolean; x: number; y: number; src: string; }

export function Services() {
  const [preview, setPreview] = useState<PreviewState>({ visible: false, x: 0, y: 0, src: "" });
  const frame = useRef<HTMLDivElement | null>(null);

  const onMove = (e: ReactMouseEvent<HTMLAnchorElement>, src: string) => {
    const pad = 24;
    const w = 300;
    const h = 400;
    let x = e.clientX + pad;
    let y = e.clientY - h / 2;
    if (x + w > window.innerWidth - 12) x = e.clientX - w - pad;
    y = Math.max(12, Math.min(y, window.innerHeight - h - 12));
    setPreview({ visible: true, x, y, src });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span aria-current="page">Services</span>
          </nav>
          <p className="eyebrow">What We Do</p>
          <h1 className="page-title">Our Services</h1>
          <p className="page-hero-lead">
            Immerse yourselves in the rich cultural heritage of Vietnam, as we create a wedding experience that
            beautifully blends tradition and modernity.
          </p>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="service-index">
              {services.map((s, i) => (
                <Link
                  key={s.slug}
                  to={"/services/" + s.slug}
                  className="service-row"
                  onMouseMove={(e) => onMove(e, s.image)}
                  onMouseLeave={() => setPreview((p) => ({ ...p, visible: false }))}
                >
                  <span className="sr-num">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="sr-name">{s.name}</h2>
                  <p className="sr-desc">{s.short}</p>
                  <span className="sr-arrow"><Icon name="arrow-up-right" /></span>
                </Link>
              ))}
            </div>
          </Reveal>

          <div className="center-actions">
            <Link to="/portfolio" className="btn btn--outline">See the works behind each service <Icon name="arrow-right" size={14} /></Link>
          </div>
        </div>
      </section>

      <div
        ref={frame}
        className={"service-preview" + (preview.visible ? " is-visible" : "")}
        style={{ left: preview.x, top: preview.y }}
        aria-hidden="true"
      >
        {preview.src && <img src={preview.src} alt="" />}
      </div>
    </>
  );
}
