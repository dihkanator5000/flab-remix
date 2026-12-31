import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode, MouseEvent, AnchorHTMLAttributes } from "react";
import { requestScrollTop } from "./scroll";

interface RouterValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue | null>(null);

function readPath(): string {
  const h = window.location.hash.replace(/^#/, "");
  if (!h) return "/";
  return h.startsWith("/") ? h : "/" + h;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(readPath);

  useEffect(() => {
    const onHash = () => {
      setPath(readPath());
      requestScrollTop(false);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith("/") ? to : "/" + to;
    if (readPath() === target) {
      requestScrollTop(false);
      return;
    }
    window.location.hash = target;
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used within RouterProvider");
  return ctx;
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> {
  to: string;
  ariaLabel?: string;
  onClick?: () => void;
}

export function Link({ to, children, ariaLabel, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  return (
    <a
      href={"#" + to}
      aria-label={ariaLabel}
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

export type RouteName =
  | "home" | "portfolio" | "services" | "service"
  | "about" | "contact" | "testimonials" | "review"
  | "blog" | "post" | "notfound";

export interface RouteMatch {
  name: RouteName;
  params: Record<string, string>;
}

export function matchRoute(path: string): RouteMatch {
  const clean = path.split("?")[0].replace(/\/+$/, "") || "/";
  const seg = clean.split("/").filter(Boolean);
  if (seg.length === 0) return { name: "home", params: {} };
  const [a, b] = seg;
  if (a === "portfolio" && !b) return { name: "portfolio", params: {} };
  if (a === "services" && !b) return { name: "services", params: {} };
  if (a === "services" && b) return { name: "service", params: { slug: b } };
  if (a === "about") return { name: "about", params: {} };
  if (a === "contact") return { name: "contact", params: {} };
  if (a === "testimonials" && !b) return { name: "testimonials", params: {} };
  if (a === "testimonials" && b) return { name: "review", params: { slug: b } };
  if (a === "blog" && !b) return { name: "blog", params: {} };
  if (a === "blog" && b) return { name: "post", params: { slug: b } };
  return { name: "notfound", params: {} };
}
