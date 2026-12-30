const testimonials = [
  {
    name: "Bill & Katie",
    quote: "Kết quả mà em đầt được không phải chỉ là nhưng búc hình nghển like trên Instagram, mà là niêm hánh phúc không bao giờ phai.",
    locale: "Vietnamese",
  },
  {
    name: "Ngổc & Việt",
    quote: "Calling F Lab was the best decision we made for our wedding preps! In fact, we didn’t have to prep much because we called F Lab.",
    locale: "English",
  },
  {
    name: "Duong & Danny",
    quote: "“I actually picked my wedding planner even before I found someone to get married to.”",
    locale: "English",
  },
];

export default function Testimonials() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Testimonials</span>
          <h2 className="section-title fade-in">Our happy clients</h2>
          <p className="section-desc fade-in" style={{ animationDelay: "100ms" }}>
            With more than 8 years of experience in our hands, we can deliver the best services.
          </p>
        </div>
        <div className="grid grid--2 grid--3">
          {testimonials.map((t, i) => (
            <div key={t.name} className="card testimonial fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <p className="testimonial-text">{t.quote}</p>
              <div>
                <p className="testimonial-author">{t.name}</p>
                <p className="testimonial-locale">{t.locale}</p>
              </div>
              <a href="#" className="testimonial-readmore btn btn--text">
                Read More
              </a>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          <a href="#" className="btn btn--text">
            Read Other Testimonials
          </a>
        </div>
      </div>
    </section>
  );
}
