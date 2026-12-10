import { getLenisInstance } from './lenisInstance';

/**
 * Scrolls to a section. Routes through Lenis when smooth scrolling is
 * running, and falls back to the native API when it is not (reduced
 * motion, or before the provider has mounted).
 */
export function scrollToElement(id) {
  if (typeof window === 'undefined') return;

  const lenis = getLenisInstance();
  const offset = -84; // clears the fixed header

  if (id === 'top') {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.1 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
