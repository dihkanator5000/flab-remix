export default function Cta() {
  return (
    <section className="cta-band">
      <div className="container">
        <h2 className="cta-title fade-in">Ready to chat?</h2>
        <p className="cta-desc fade-in" style={{ animationDelay: "100ms" }}>
          Share your story and allow us to plan your special day the way you dream of.
        </p>
        <div className="mt-6">
          <a href="#contact" className="btn btn--primary">Contact Us</a>
          <a href="mailto:info@theflab.co" className="btn btn--outline" style={{ marginLeft: "0.75rem" }}>
            info@theflab.co
          </a>
        </div>
      </div>
    </section>
  );
}
