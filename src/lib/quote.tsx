import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

interface QuoteState {
  open: boolean;
  preset: string;
  openQuote: (service?: string) => void;
  closeQuote: () => void;
}

const QuoteContext = createContext<QuoteState | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState("");

  const openQuote = useCallback((service = "") => {
    setPreset(service);
    setOpen(true);
  }, []);
  const closeQuote = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, preset, openQuote, closeQuote }),
    [open, preset, openQuote, closeQuote],
  );
  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote(): QuoteState {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used within QuoteProvider");
  return ctx;
}
