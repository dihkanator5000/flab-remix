export default function Introduction() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Introduction</span>
          <h2 className="section-title fade-in">The F Lab</h2>
          <p className="section-desc fade-in" style={{ animationDelay: "100ms" }}>
            The F Lab is a creative consultation team that specializes in high-level bespoke services,
            dedicated to the planning, management, design and production of wedding and event
            experiences across Vietnam.
          </p>
        </div>
        <div className="split">
          <div className="split-text">
            <p className="mb-4" style={{ fontSize: "1.125rem", color: "var(--text-soft)" }}>
              We believe every celebration is a story worth telling — designed with intention, from
              the first conversation to the last dance.
            </p>
            <a href="#contact" className="btn btn--outline">
              Start planning
            </a>
          </div>
          <div className="split-media fade-in" style={{ animationDelay: "80ms" }}>
            <div
              style={{
                width: "100%",
                height: "420px",
                background: "#e8e0d8",
                borderRadius: "var(--radius-lg)",
                border: "var(--border)",
                boxShadow: "var(--shadow)",
                backgroundImage:
                  "radial-gradient(circle at 30% 40%, rgba(192,138,110,0.10) 0%, transparent 50%)",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
