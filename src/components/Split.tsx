interface SplitProps {
  title: string;
  body: string;
  reverse?: boolean;
}

export default function Split({ title, body, reverse }: SplitProps) {
  return (
    <section className="section">
      <div className="container">
        <div className={`split ${reverse ? "reverse" : ""}`}>
          <div className="split-text">
            <span className="kicker mb-4 block">{title}</span>
            <h2 className="section-title fade-in" style={{ textAlign: "left", marginBottom: "1rem" }}>
              {title}
            </h2>
            <p className="section-desc fade-in" style={{ textAlign: "left", animationDelay: "100ms" }}>
              {body}
            </p>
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
                  "radial-gradient(circle at 70% 30%, rgba(192,138,110,0.10) 0%, transparent 50%)",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
