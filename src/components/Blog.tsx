const posts = [
  { title: "Wedding Do's & Dont's", date: "Dec 14", locale: "English" },
  { title: "Chuẩn Bị Đám Cửư Bao Làu Thì Đủ?", date: "Dec 10", locale: "Vietnamese" },
  { title: "Vì Sao Nên Tôn Trọng Dress Code?", date: "Dec 5", locale: "Vietnamese" },
];

export default function Blog() {
  return (
    <section id="blog" className="section section--tight">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Blog</span>
          <h2 className="section-title fade-in">Stay updated</h2>
          <p className="section-desc fade-in" style={{ animationDelay: "100ms" }}>
            Inspiration, tips and stories from weddings and events across Vietnam.
          </p>
        </div>
        <div className="blog-list">
          {posts.map((p, i) => (
            <div key={p.title} className="blog-item fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="blog-meta">
                <span className="blog-date">{p.date}</span>
                <span className="blog-day">{p.locale}</span>
              </div>
              <div className="blog-content">
                <h3>{p.title}</h3>
                <p>Practical guidance for couples planning their big day, written by The F Lab team.</p>
                <a href="#" className="blog-link">Read more</a>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <a href="#" className="btn btn--text">Check Our Full Blog Posts</a>
        </div>
      </div>
    </section>
  );
}
