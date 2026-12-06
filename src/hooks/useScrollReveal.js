import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Fades each page section in (blur + rise + opacity) as it scrolls into view.
 *
 * - Adds the `reveal` class to every <section> inside <main>.
 * - An IntersectionObserver adds `is-visible` once a section enters the screen.
 * - A MutationObserver picks up sections that render later (for example, content loaded from an API).
 * - Users who prefer reduced motion see the content immediately.
 *
 * Styles live in src/styles/reveal.css.
 */
export default function useScrollReveal() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const main = document.querySelector('main');
    if (!main) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    const track = () => {
      main.querySelectorAll('section').forEach((section) => {
        if (section.classList.contains('reveal')) return;
        section.classList.add('reveal');
        observer.observe(section);
      });
    };

    track();
    const mutations = new MutationObserver(track);
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);
}
