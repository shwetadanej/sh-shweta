/**
 * Living headline: letters swell, soften and warm to signal colour as the
 * pointer approaches. On load (and on tap for touch devices) a wave runs
 * through the word once. Does nothing for prefers-reduced-motion.
 *
 * About 1 KB minified. No dependencies.
 */

const REST = { w: 360, s: 0, k: 0 };
const PEAK = { w: 900, s: 100, k: 1 };
const EASE = 0.16; // how quickly each glyph catches its target (0–1 per frame)
const WAVE_MS = 1500;

interface Glyph {
  el: HTMLElement;
  t: number; // current intensity 0–1
}

function setup(root: HTMLElement) {
  const glyphs: Glyph[] = [...root.querySelectorAll<HTMLElement>('.g')].map((el) => ({ el, t: 0 }));
  if (!glyphs.length) return;

  let pointer: { x: number; y: number } | null = null;
  let waveStart = 0;
  let raf = 0;
  let visible = true;

  const apply = (g: Glyph) => {
    const t = g.t;
    const s = g.el.style;
    s.setProperty('--w', (REST.w + (PEAK.w - REST.w) * t).toFixed(1));
    s.setProperty('--s', (REST.s + (PEAK.s - REST.s) * t).toFixed(1));
    s.setProperty('--k', t > 0.5 ? String(PEAK.k) : String(REST.k));
    s.setProperty('--t', t.toFixed(3));
  };

  const frame = (now: number) => {
    raf = 0;
    const fontSize = parseFloat(getComputedStyle(root).fontSize) || 100;
    const radius = fontSize * 1.1;
    const waveP = waveStart ? (now - waveStart) / WAVE_MS : 2;
    const center = waveP * (glyphs.length + 2) - 1;
    let moving = false;

    glyphs.forEach((g, i) => {
      let target = 0;

      if (pointer) {
        const r = g.el.getBoundingClientRect();
        const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
        target = Math.max(0, 1 - d / radius);
      }

      if (waveP < 1) target = Math.max(target, 1 - Math.abs(i - center) / 1.6);

      const next = g.t + (target - g.t) * EASE;
      if (Math.abs(next - g.t) > 0.001) moving = true;
      g.t = Math.abs(next - target) < 0.001 ? target : next;
      apply(g);
    });

    if (waveP < 1 || moving) raf = requestAnimationFrame(frame);
    else waveStart = 0;
  };

  const kick = () => {
    if (visible && !raf) raf = requestAnimationFrame(frame);
  };

  const wave = () => {
    waveStart = performance.now();
    kick();
  };

  // Track the pointer near the headline (listening on the window lets letters react before you touch them).
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pointer = { x: e.clientX, y: e.clientY };
      kick();
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => {
    pointer = null;
    kick();
  });
  root.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') wave();
  });

  // Pause work while the headline is off-screen.
  new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    if (!visible) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }).observe(root);

  wave();
}

export function initLivingHeadlines() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-living]').forEach(setup);
}
