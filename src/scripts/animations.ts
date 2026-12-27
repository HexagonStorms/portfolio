import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Single RAF loop: GSAP ticker drives Lenis, Lenis updates ScrollTrigger
const lenis = (window as any).__lenis;
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time: number) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// ===== Hero Animations =====
function initHeroAnimations() {
  const greetingWords = document.querySelectorAll('.hero-greeting .hero-word');
  const headlineWords = document.querySelectorAll('.hero-headline .hero-word');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroScroll = document.querySelector('.hero-scroll-indicator');

  if (greetingWords.length) {
    gsap.from(greetingWords, {
      y: 60,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.2,
    });
  }

  if (headlineWords.length) {
    gsap.from(headlineWords, {
      y: 80,
      opacity: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out',
      delay: 0.6,
    });
  }

  const subtitleLines = document.querySelectorAll('.hero-subtitle-line');
  if (subtitleLines.length) {
    gsap.from(subtitleLines, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 1.4,
    });
  }

  if (heroScroll) {
    gsap.from(heroScroll, {
      opacity: 0,
      duration: 1,
      delay: 1.5,
    });

    gsap.to(heroScroll, {
      y: 10,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }
}

// ===== Nav Animations =====
function initNavAnimations() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;

  ScrollTrigger.create({
    trigger: '.hero-section',
    start: 'bottom top',
    onEnter: () => nav.classList.add('visible'),
    onLeaveBack: () => nav.classList.remove('visible'),
  });
}

// ===== Section Reveal Animations =====
function initRevealAnimations() {
  document.querySelectorAll('.reveal').forEach((el) => {
    gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  document.querySelectorAll('.reveal-left').forEach((el) => {
    gsap.to(el, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  document.querySelectorAll('.reveal-right').forEach((el) => {
    gsap.to(el, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });
}

// ===== Staggered Card Reveals =====
function initStaggeredReveals() {
  document.querySelectorAll('.stagger-container').forEach((container) => {
    const items = container.querySelectorAll('.stagger-item');
    // Set initial state via GSAP (not CSS) so ScrollTrigger controls timing
    gsap.set(items, { y: 50, opacity: 0 });
    gsap.to(items, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
  });
}

// ===== About Section Text Reveal =====
function initAboutAnimations() {
  const aboutLines = document.querySelectorAll('.about-line');
  if (!aboutLines.length) return;

  gsap.set(aboutLines, { y: 30, opacity: 0 });
  gsap.to(aboutLines, {
    y: 0,
    opacity: 1,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 70%',
      toggleActions: 'play none none none',
    },
  });
}

// ===== Portfolio Carousel (auto-scroll + arrow stepping) =====
function initPortfolioCarousel() {
  const track = document.querySelector<HTMLElement>('.portfolio-track');
  const marquee = document.querySelector<HTMLElement>('.portfolio-marquee');
  if (!track || !marquee) return;

  const cards = Array.from(track.children) as HTMLElement[];
  if (cards.length < 2) return;

  // The track holds two identical sets of cards; loop over the first set's width.
  let setWidth = cards[cards.length / 2].offsetLeft;
  let wrap = gsap.utils.wrap(-setWidth, 0);
  window.addEventListener('resize', () => {
    setWidth = cards[cards.length / 2].offsetLeft;
    wrap = gsap.utils.wrap(-setWidth, 0);
  });

  const pos = { x: 0 };
  const apply = () => gsap.set(track, { x: wrap(pos.x) });
  const SPEED = 60; // px/s — same pace as the old 60s CSS marquee

  let hovered = false;
  let stepping = false;

  gsap.ticker.add((_time: number, deltaMs: number) => {
    if (hovered || stepping) return;
    pos.x -= SPEED * (deltaMs / 1000);
    apply();
  });

  marquee.addEventListener('mouseenter', () => (hovered = true));
  marquee.addEventListener('mouseleave', () => (hovered = false));

  const stepSize = () => {
    const gap = parseFloat(getComputedStyle(track).gap) || 32;
    return cards[0].offsetWidth + gap;
  };

  document.querySelectorAll<HTMLElement>('.portfolio-arrow').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = stepSize();
      const idx = -pos.x / s; // fractional card index
      const targetIdx =
        btn.dataset.dir === 'next'
          ? Math.floor(idx + 0.001) + 1
          : Math.ceil(idx - 0.001) - 1;
      stepping = true;
      gsap.killTweensOf(pos);
      gsap.to(pos, {
        x: -targetIdx * s,
        duration: 0.55,
        ease: 'power2.out',
        onUpdate: apply,
        onComplete: () => (stepping = false),
      });
    });
  });
}

// ===== Portfolio Card Tilt Effect =====
function initCardTilt() {
  document.querySelectorAll('.portfolio-card').forEach((card) => {
    const el = card as HTMLElement;

    el.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      gsap.to(el, {
        rotateX,
        rotateY,
        duration: 0.3,
        ease: 'power2.out',
        transformPerspective: 1000,
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    });
  });
}

// ===== Initialize All =====
document.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    initHeroAnimations();
    initNavAnimations();
    initRevealAnimations();
    initStaggeredReveals();
    initAboutAnimations();
    initPortfolioCarousel();
    initCardTilt();
  });
});
