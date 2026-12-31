import { useEffect } from "react";
import { Icon } from "./Icon";

export interface LightboxItem {
  src: string;
  title?: string | null;
  category?: string | null;
  href?: string | null;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}

export function Lightbox({ items, index, onClose, onIndex }: LightboxProps) {
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("lightbox-lock");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && index !== null) onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft" && index !== null) onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("lightbox-lock");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, items.length, onClose, onIndex]);

  if (!open || !item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || item.category || "Portfolio image"}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <button type="button" className="lb-btn lb-close" aria-label="Close viewer" onClick={onClose}>
        <Icon name="close" />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button" className="lb-btn lb-prev" aria-label="Previous image"
            onClick={() => onIndex((index - 1 + items.length) % items.length)}
          >
            <Icon name="arrow-left" />
          </button>
          <button
            type="button" className="lb-btn lb-next" aria-label="Next image"
            onClick={() => onIndex((index + 1) % items.length)}
          >
            <Icon name="arrow-right" />
          </button>
        </>
      )}
      <figure className="lb-figure">
        <img src={item.src} alt={item.title || item.category || "The F Lab wedding work"} />
        {(item.title || item.category || item.href) && (
          <figcaption className="lb-caption">
            {item.title && <strong>{item.title}</strong>}
            {item.category && <span>{item.category}</span>}
            {item.href && (
              <span style={{ display: "block", marginTop: 8 }}>
                <a href={"https://www.theflab.co" + item.href} target="_blank" rel="noopener noreferrer">
                  View original case on theflab.co ↗
                </a>
              </span>
            )}
          </figcaption>
        )}
      </figure>
      <div className="lb-count" aria-hidden="true">
        {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
      </div>
    </div>
  );
}
