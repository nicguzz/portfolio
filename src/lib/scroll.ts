import type Lenis from "lenis";

// The single Lenis instance, set by <Providers>. Other components use it to
// glide to sections (glideTo) or freeze page scroll (e.g. while the mobile
// menu is open).
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Smoothly scroll to a section id ("top" or "" means the top of the page).
 * Returns false when the id doesn't exist on the page.
 */
export function glideTo(id: string) {
  const target = id === "top" || id === "" ? 0 : document.getElementById(id);
  if (target === null) return false;

  const destination = typeof target === "number" ? 0 : target.getBoundingClientRect().top + window.scrollY - 80;
  const distance = Math.abs(destination - window.scrollY);

  if (lenis) {
    lenis.scrollTo(target, {
      offset: typeof target === "number" ? 0 : -80,
      // Longer trips take a bit longer, within 1.4–2.6s
      duration: Math.min(2.6, Math.max(1.4, distance / 1800)),
      easing: easeInOutCubic,
    });
  } else {
    window.scrollTo({ top: destination, behavior: "smooth" });
  }
  history.replaceState(null, "", id === "top" || id === "" ? location.pathname : `#${id}`);
  return true;
}
