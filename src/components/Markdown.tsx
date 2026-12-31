import { Fragment } from "react";
import type { ElementType, ReactNode } from "react";
import { Link } from "../lib/router";

interface Rewritten { to?: string; href?: string; external?: boolean; }

export function rewriteHref(href: string): Rewritten {
  const h = href.trim();
  if (/^https?:\/\//i.test(h)) return { href: h, external: true };
  if (/^(mailto:|tel:)/i.test(h)) return { href: h, external: false };
  if (h.startsWith("#")) return { href: h, external: false };
  const p = h.split("?")[0].split("#")[0];
  let m: RegExpMatchArray | null;
  if ((m = p.match(/^\/testimonials\/(.+?)-review\/?$/))) return { to: "/testimonials/" + m[1] };
  if ((m = p.match(/^\/post\/(.+?)\/?$/))) return { to: "/blog/" + m[1] };
  if (/^\/blog-category\//.test(p)) return { to: "/blog" };
  if (/^\/team\//.test(p)) return { to: "/about" };
  if (/^\/portfolio\//.test(p)) return { to: "/portfolio" };
  if (/^\/about-us\/?$/.test(p)) return { to: "/about" };
  if (/^\/contact-us\/?$/.test(p)) return { to: "/contact" };
  if (p === "/") return { to: "/" };
  if (p.startsWith("/")) return { to: p };
  return { href: h, external: true };
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(\[([^\]]+)\]\(([^)]+)\))/g;
  let last = 0;
  let k = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1]) {
      nodes.push(<strong key={k++}>{m[2]}</strong>);
    } else if (m[3]) {
      nodes.push(<em key={k++}>{m[4]}</em>);
    } else if (m[5]) {
      const label = m[6];
      const r = rewriteHref(m[7]);
      if (r.to) {
        nodes.push(<Link key={k++} to={r.to}>{label}</Link>);
      } else {
        nodes.push(<a key={k++} href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</a>);
      }
    }
    last = re.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const HEADING_TAG: Record<number, ElementType> = { 1: "h2", 2: "h2", 3: "h3", 4: "h3", 5: "h4", 6: "h4" };

export function Markdown({ source, className }: { source: string; className?: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const Tag = HEADING_TAG[level] ?? "h4";
      blocks.push(<Tag key={key++} className={"md-h md-h-" + level}>{renderInline(h[2])}</Tag>);
      i++;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { quote.push(lines[i].replace(/^>\s?/, "")); i++; }
      blocks.push(<blockquote key={key++}>{quote.map((q, j) => <p key={j}>{renderInline(q)}</p>)}</blockquote>);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, "")); i++; }
      blocks.push(<ul key={key++}>{items.map((it, j) => <li key={j}>{renderInline(it)}</li>)}</ul>);
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+[.)]\s+/, "")); i++; }
      blocks.push(<ol key={key++}>{items.map((it, j) => <li key={j}>{renderInline(it)}</li>)}</ol>);
      continue;
    }
    const para: string[] = [];
    while (
      i < lines.length && lines[i].trim() &&
      !/^(#{1,6})\s/.test(lines[i]) && !/^>/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) && !/^\s*\d+[.)]\s+/.test(lines[i])
    ) { para.push(lines[i].trim()); i++; }
    blocks.push(<p key={key++}>{para.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{renderInline(l)}</Fragment>)}</p>);
  }
  return <div className={"md" + (className ? " " + className : "")}>{blocks}</div>;
}

export function markdownExcerpt(source: string, max = 150): string {
  const paragraphs = source.split(/\n{2,}/).map((p) => p.replace(/^#{1,6}\s+.*$/gm, " ").trim()).filter(Boolean);
  let text = "";
  for (const p of paragraphs) {
    const clean = p.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`>]/g, "").replace(/\s+/g, " ").trim();
    if (!clean) continue;
    const letters = clean.replace(/[\s\p{P}\p{S}]/gu, "");
    const upperCount = [...letters].filter((c) => c !== c.toLowerCase()).length;
    if (clean.length < 120 && letters.length > 10 && upperCount / letters.length > 0.85) continue;
    text = clean;
    break;
  }
  if (!text) return "";
  return text.length > max ? text.slice(0, max).replace(/\s+\S*$/, "") + "…" : text;
}
