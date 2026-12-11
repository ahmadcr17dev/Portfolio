import { useEffect } from "react";

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Smoothly scrolls to in-page anchors (href="#section"), leaving room for the
 * fixed navbar. Uses one delegated listener, so it also covers links rendered
 * later (for example inside the case-study modal).
 */
export function useSoftScroll() {
  useEffect(() => {
    let frameId = 0;

    const scrollTo = (targetY, duration) => {
      const startY = window.scrollY;
      const distance = targetY - startY;
      if (Math.abs(distance) < 2) return;
      // Visitors who ask for reduced motion jump straight to the section.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo(0, targetY);
        return;
      }
      const start = performance.now();
      cancelAnimationFrame(frameId);

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        window.scrollTo(0, startY + distance * easeInOutCubic(t));
        if (t < 1) frameId = requestAnimationFrame(step);
      };
      frameId = requestAnimationFrame(step);
    };

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = event.target?.closest('a[href^="#"]');
      const href = link?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const navHeight = document.getElementById("nav-bar")?.offsetHeight ?? 72;
      const top = target.getBoundingClientRect().top + window.scrollY - (navHeight + 12);
      const duration = Math.min(1400, Math.max(650, Math.abs(top - window.scrollY) * 0.55));
      scrollTo(Math.max(0, top), duration);
      history.pushState(null, "", href);

      // Move keyboard focus to the section too, so the next Tab continues from there.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frameId);
    };
  }, []);
}
