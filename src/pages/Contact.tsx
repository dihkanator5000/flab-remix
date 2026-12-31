import { Link } from "../lib/router";
import { Icon } from "../components/Icon";
import { QuoteForm } from "../components/QuoteForm";
import { Reveal } from "../components/Reveal";
import { GlassSurface } from "../components/motion/GlassSurface";
import { siteInfo } from "../data/content";

export function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span aria-current="page">Contact Us</span>
          </nav>
          <p className="eyebrow">Contact us</p>
          <h1 className="page-title">Let’s Get <em>in</em> Touch!</h1>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container contact-grid">
          <Reveal>
            <div>
              <div className="contact-info-block">
                <h3>Address</h3>
                {siteInfo.addresses.map((a) => (
                  <div className="contact-line" key={a}>
                    <Icon name="pin" />
                    <address>{a}</address>
                  </div>
                ))}
              </div>

              <div className="contact-info-block">
                <h3>Call Us</h3>
                {siteInfo.phones.map((p) => (
                  <div className="contact-line" key={p.href}>
                    <Icon name="phone" />
                    <a href={p.href}>{p.label}</a>
                  </div>
                ))}
              </div>

              <div className="contact-info-block">
                <h3>Got a Question?</h3>
                <div className="contact-line">
                  <Icon name="mail" />
                  <a href={"mailto:" + siteInfo.email}>{siteInfo.email}</a>
                </div>
                <p style={{ fontSize: 14, color: "var(--grey)", margin: "6px 0 0 33px" }}>
                  Drop us an email and we’ll be in touch ASAP.
                </p>
              </div>

              <div className="contact-info-block">
                <h3>Follow Us</h3>
                <div className="menu-socials" style={{ marginBottom: 22 }}>
                  {siteInfo.socials.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>
                  ))}
                </div>
              </div>

              <p style={{ fontSize: 14.5, fontWeight: 300, lineHeight: 1.8 }}>
                We Are Here to Help — Contact us to book an appointment with one of our wedding planners or simply
                to share with us your incredible love story. For partnership and availability enquiries, please
                send a direct email to <a href={"mailto:" + siteInfo.email} style={{ color: "var(--burgundy)", textDecoration: "underline" }}>{siteInfo.email}</a>. Thank you!
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <GlassSurface className="contact-form-card">
              <h2>Send your story</h2>
              <p className="cf-sub">Fields marked * are required. Your message is composed in your own email app.</p>
              <QuoteForm />
            </GlassSurface>
          </Reveal>
        </div>
      </section>
    </>
  );
}
