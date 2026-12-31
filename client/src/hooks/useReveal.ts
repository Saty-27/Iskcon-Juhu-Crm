import { useCallback, useEffect, useRef } from 'react';

/**
 * Adds `is-in` to the element once it scrolls into view, which drives the
 * `.t-reveal` fade-up in temple.css.
 *
 * This is a *callback* ref on purpose. Several sections render `null` until
 * their data arrives, so the element they reveal does not exist on the first
 * commit; a plain ref plus a mount effect would observe nothing and the
 * section would stay invisible for good. A callback ref sets the observer up
 * whenever the node actually attaches.
 *
 * Visitors who have asked for reduced motion get the final state immediately
 * and no observer is created.
 */
export default function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => () => observerRef.current?.disconnect(), []);

  return useCallback((node: T | null) => {
    observerRef.current?.disconnect();
    observerRef.current = null;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      node.classList.add('is-in');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      // The top margin is deliberately enormous: it makes anything the
      // visitor has already scrolled *past* count as intersecting. Without
      // it, jumping straight down the page (an anchor link, the End key, a
      // restored scroll position) skips the crossing entirely and the
      // section would stay invisible for good.
      { rootMargin: '100000px 0px -6% 0px', threshold: 0.01 },
    );

    observer.observe(node);
    observerRef.current = observer;
  }, []);
}
