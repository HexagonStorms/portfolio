// Section labels decode from scrambled glyphs the first time they scroll into view.
const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨリルレロン0123456789ABCDEF#%&*+=<>/';

function decode(el: HTMLElement) {
  const text = el.dataset.text ?? el.textContent ?? '';
  const total = 20;
  let frame = 0;
  const t = setInterval(() => {
    const fixed = Math.floor((text.length * frame) / total);
    el.textContent =
      text.slice(0, fixed) +
      [...text.slice(fixed)].map((c) => (c === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
    if (++frame > total) { el.textContent = text; clearInterval(t); }
  }, 40);
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const els = document.querySelectorAll<HTMLElement>('.section-label, .cyber-decode');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.dataset.text ??= el.textContent ?? '';
      decode(el);
      io.unobserve(el);
    }
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}
