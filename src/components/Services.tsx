const services = [
  { label: "Traditional Ceremony", icon: "✨" },
  { label: "City Wedding", icon: "🎉" },
  { label: "Destination Event", icon: "🇺🇸" },
  { label: "Decoration", icon: "🦎" },
  { label: "Anniversary", icon: "💎" },
  { label: "About Us", icon: "☎️" },
];

export default function Services() {
  return (
    <section id="services" className="section section--tight">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Our services</span>
          <h2 className="section-title fade-in">Bespoke services for your day</h2>
          <p className="section-desc fade-in" style={{ animationDelay: "100ms" }}>
            Planning, management, design and production of weddings and events.
          </p>
        </div>
        <div className="grid grid--2 grid--3">
          {services.map((s, i) => (
            <div key={s.label} className="card service-card fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="service-icon">{s.icon}</span>
              <h3 className="service-title">{s.label}</h3>
              <p className="service-desc">
                Tailored, high-level service designed around your vision.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
