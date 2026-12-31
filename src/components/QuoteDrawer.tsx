import { useEffect, useRef, useState } from "react";
import { useQuote } from "../lib/quote";
import { QuoteForm } from "./QuoteForm";
import { Icon } from "./Icon";
import { GlassSurface } from "./motion/GlassSurface";

export function QuoteDrawer() {
  const { open, preset, closeQuote } = useQuote();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [session, setSession] = useState(0);

  useEffect(() => {
    if (open) {
      setSession((s) => s + 1);
      document.body.classList.add("drawer-lock");
      const t = window.setTimeout(() => closeRef.current?.focus(), 380);
      return () => { window.clearTimeout(t); document.body.classList.remove("drawer-lock"); };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeQuote(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeQuote]);

  return (
    <>
      <div className={"drawer-scrim" + (open ? " is-open" : "")} onClick={closeQuote} aria-hidden="true" />
      <aside className={"drawer" + (open ? " is-open" : "")} role="dialog" aria-modal="true" aria-label="Get a quote form" aria-hidden={!open}>
       <GlassSurface className="drawer-glass">
        <div className="drawer-head">
          <div>
            <h2 className="drawer-title">Get Quote</h2>
            <p className="drawer-sub">Drop us your message — we reply to every couple personally.</p>
          </div>
          <button type="button" ref={closeRef} className="drawer-close" aria-label="Close quote form" onClick={closeQuote}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="drawer-body">
          {open && <QuoteForm key={session} presetService={preset} />}
        </div>
       </GlassSurface>
      </aside>
    </>
  );
}
