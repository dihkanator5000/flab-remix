export const SCROLL_TOP_EVENT = "flab:scroll-top";

export interface ScrollTopDetail {
  smooth?: boolean;
}

// The router dispatches this instead of calling window.scrollTo directly so
// the optional Lenis smooth-scroll layer can reset its virtual position too.
export function requestScrollTop(smooth = false): void {
  window.dispatchEvent(new CustomEvent<ScrollTopDetail>(SCROLL_TOP_EVENT, {
    detail: { smooth },
  }));
}
