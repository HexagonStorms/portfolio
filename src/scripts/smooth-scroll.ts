import Lenis from 'lenis';

const lenis = new Lenis({
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  autoRaf: false, // We'll drive it from GSAP ticker
});

// Expose lenis instance for GSAP ScrollTrigger integration
(window as any).__lenis = lenis;
