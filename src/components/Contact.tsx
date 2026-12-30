export default function Contact() {
  return (
    <section id="contact" className="section section--tight">
      <div className="container">
        <div className="section-header text-center">
          <span className="kicker">Contact us</span>
          <h2 className="section-title fade-in">Let’s make it happen</h2>
          <p className="section-desc fade-in" style={{ animationDelay: "100ms" }}>
            Share your story and allow us to plan your special day the way you’d dream of.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-item fade-in">
            <span className="contact-label">Phone</span>
            <a href="tel:+84385950033" className="contact-value">(+84) 38 595 0033</a>
          </div>
          <div className="contact-item fade-in">
            <span className="contact-label">Email</span>
            <a href="mailto:info@theflab.co" className="contact-value">info@theflab.co</a>
          </div>
          <div className="contact-item fade-in" style={{ gridColumn: "1 / -1" }}>
            <span className="contact-label">Address</span>
            <p className="contact-value">Hanoi, Vietnam • Ho Chi Minh City, Vietnam</p>
          </div>
          <div style={{ gridColumn: "1 / -1", display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1rem" }}>
            <a href="https://www.instagram.com/theflab.weddingplanner/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">📷</a>
            <a href="#" className="social-link" aria-label="Facebook">📇</a>
            <a href="#" className="social-link" aria-label="TikTok">🎥</a>
          </div>
        </div>
      </div>
    </section>
  );
}
