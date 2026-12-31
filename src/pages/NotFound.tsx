import { Link } from "../lib/router";
import { Icon } from "../components/Icon";

export function NotFound() {
  return (
    <section className="notfound">
      <div>
        <div className="nf-code">404</div>
        <h1>This page wandered off-script.</h1>
        <p>The page you’re looking for doesn’t exist in this remix — but the portfolio, journal and client stories are all right where they should be.</p>
        <div className="cta-actions" style={{ justifyContent: "center" }}>
          <Link to="/" className="btn btn--primary">Back home <Icon name="arrow-right" size={14} /></Link>
          <Link to="/portfolio" className="btn btn--outline">See the works</Link>
        </div>
      </div>
    </section>
  );
}
