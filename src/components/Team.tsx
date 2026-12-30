const members = [
  { name: "Linh", role: "Lead Planner" },
  { name: "Minh", role: "Design Director" },
  { name: "Hoa", role: "Ceremony Lead" },
  { name: "Duc", role: "Operations" },
  { name: "Mai", role: "Floral Designer" },
  { name: "Tuan", role: "Production Lead" },
];

export default function Team() {
  return (
    <section id="team" className="section section--tight">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Our team</span>
          <h2 className="section-title fade-in">Behind every beautiful moment</h2>
          <p className="section-desc fade-in" style={{ animationDelay: "100ms" }}>
            A talented, passionate team with unique perspectives and shared expertise.
          </p>
        </div>
        <div className="grid grid--3">
          {members.map((m, i) => (
            <div key={m.name} className="card team-card fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <div
                className="team-img"
                style={{
                  background: i % 2 === 0 ? "#e8e0d8" : "#efe7df",
                  backgroundImage:
                    "radial-gradient(circle at 50% 40%, rgba(192,138,110,0.12) 0%, transparent 45%)",
                }}
                aria-hidden="true"
              />
              <h3 className="team-name">{m.name}</h3>
              <p className="team-role">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
