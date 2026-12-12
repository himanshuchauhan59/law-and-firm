import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useGsapReveal
 * Custom React hook for triggering smooth GSAP reveals on scroll.
 * Memoized on primitive parameters so re-renders never cause flicker.
 */
export function useGsapReveal({
  y = 24,
  opacity = 0,
  duration = 0.65,
  stagger = 0.08,
  delay = 0,
  ease = 'power2.out',
  start = 'top 85%',
} = {}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el.children.length > 0 ? el.children : el, {
        y,
        opacity,
        duration,
        stagger,
        delay,
        ease,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [y, opacity, duration, stagger, delay, ease, start]);

  return elementRef;
}

export default gsap;
