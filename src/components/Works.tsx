const works = [
  { title: "Bill & Katie", place: "Hanoi", type: "City Wedding" },
  { title: "Ngổc & Việt", place: "Ho Chi Minh City", type: "Destination Event" },
  { title: "Duong & Danny", place: "Da Nang", type: "Traditional Ceremony" },
  { title: "Lan & Minh", place: "Hue", type: "City Wedding" },
  { title: "Anh & Thao", place: "Da Lat", type: "Destination Event" },
  { title: "Phong & Mai", place: "Hanoi", type: "Anniversary" },
];

export default function Works() {
  return (
    <section id="works" className="section">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Recent works</span>
          <h2 className="section-title fade-in">Celebrations we&rsquo;ve designed</h2>
          <p className="section-desc fade-in" style={{ animationDelay: "100ms" }}>
            A selection of weddings and events planned with The F Lab across Asia & Vietnam.
          </p>
        </div>
        <div className="grid grid--3">
          {works.map((w, i) => (
            <div key={w.title} className="card fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <div
                style={{
                  width: "100%",
                  height: "260px",
                  borderRadius: "var(--radius)",
                  border: "var(--border)",
                  overflow: "hidden",
                  background: "#e8e0d8",
                  backgroundImage:
                    "radial-gradient(circle at 60% 30%, rgba(192,138,110,0.10) 0%, transparent 45%)",
                }}
                aria-hidden="true"
              />
              <div style={{ padding: "1.5rem" }}>
                <h3 className="serif font-semibold text-xl mb-2">{w.title}</h3>
                <p className="text-sm text-muted mb-3">{w.place}</p>
                <span className="text-xs font-medium text-accent uppercase tracking-wider">{w.type}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <a href="#" className="btn btn--text">
            View all our works
          </a>
        </div>
      </div>
    </section>
  );
}
