import StatTicker from "./StatTicker";

export default function Stats() {
  return (
    <section className="section section--tight" aria-label="The F Lab in numbers">
      <div className="container">
        <div className="stats__grid" data-reveal>
          <div className="stat">
            <StatTicker to={8} suffix="+" />
            <p className="stat__label">Years of experience crafting weddings &amp; events</p>
          </div>
          <div className="stat">
            <StatTicker to={2} pad={2} />
            <p className="stat__label">Studios — Hanoi &amp; Ho Chi Minh City</p>
          </div>
          <div className="stat">
            <StatTicker to={5} pad={2} />
            <p className="stat__label">Signature services, from ceremony to anniversary</p>
          </div>
          <div className="stat stat--text">
            <p className="stat__big">Local &amp; worldwide</p>
            <p className="stat__label">
              Planning, management, design &amp; production wherever you say yes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}