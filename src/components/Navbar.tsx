import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#works", label: "Works" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Team" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#" className="logo" aria-label="The F Lab — home">
          The F<span className="serif" style={{ fontWeight: "600" }}> Lab</span>
        </a>

        <button
          className="menu-btn"
          onClick={() => setOpen((p) => !p)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <ul className={`nav-menu ${open ? "open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn btn--outline">
              Get Quote
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
