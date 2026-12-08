type Lenis = { stop: () => void; start: () => void };

let locks = 0;

/**
 * Freezes page scrolling while an overlay is open. Desktop scrolls through Lenis,
 * phones scroll natively, so both are stopped. Returns the matching unlock.
 */
export function lockScroll() {
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  const root = document.documentElement;
  if (locks++ === 0) {
    lenis?.stop();
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }
  let done = false;
  return () => {
    if (done) return;
    done = true;
    if (--locks === 0) {
      lenis?.start();
      root.style.overflow = "";
      document.body.style.overflow = "";
    }
  };
}
