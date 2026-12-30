export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <a href="#works" className="text-muted text-sm">Our Portfolio</a>
          <a href="#" className="text-muted text-sm">Testimonials</a>
          <a href="#blog" className="text-muted text-sm">Blogs</a>
          <a href="#contact" className="text-muted text-sm">Contact Us</a>
        </div>
        <div className="socials" aria-label="Follow us">
          <a href="https://www.instagram.com/theflab.weddingplanner/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">@theflab.weddingplanner</a>
        </div>
        <p className="footer-copy">
          The F Lab Company Limited, Copyright 2024, All right reserved
        </p>
      </div>
    </footer>
  );
}
