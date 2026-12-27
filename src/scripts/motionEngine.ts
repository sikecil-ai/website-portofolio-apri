import Lenis from 'lenis';
import { animate, inView, stagger } from 'motion';

declare global {
  interface Window {
    __inkarsaLenis?: Lenis | null;
    __inkarsaMotionBooted?: boolean;
  }
}

let lenisInstance: Lenis | null = null;
let rafId: number | null = null;
let bodyObserver: MutationObserver | null = null;
let cleanupFns: Array<() => void> = [];

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isCoarsePointer(): boolean {
  return window.matchMedia('(pointer: coarse)').matches;
}

function destroyMotionEngine(): void {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (bodyObserver) {
    bodyObserver.disconnect();
    bodyObserver = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  window.__inkarsaLenis = null;

  cleanupFns.forEach((fn) => {
    try {
      fn();
    } catch {
      // ignore cleanup error
    }
  });
  cleanupFns = [];
}

function initLenis(): void {
  if (prefersReducedMotion() || isCoarsePointer()) return;

  lenisInstance = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });
  window.__inkarsaLenis = lenisInstance;

  const raf = (time: number) => {
    if (!lenisInstance) return;
    lenisInstance.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);

  // Sinkronkan status scroll Lenis saat modal/lightbox mengunci body overflow
  bodyObserver = new MutationObserver(() => {
    if (!lenisInstance) return;
    const locked = document.body.style.overflow === 'hidden';
    if (locked) {
      lenisInstance.stop();
    } else {
      lenisInstance.start();
    }
  });
  bodyObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ['style'],
  });

  // Smooth anchor scrolling via Lenis
  const onAnchorClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!target || !lenisInstance) return;
    const href = target.getAttribute('href');
    if (!href || href === '#') return;
    const dest = document.querySelector(href) as HTMLElement | null;
    if (!dest) return;
    e.preventDefault();
    lenisInstance.scrollTo(dest, { offset: -72 });
  };
  document.addEventListener('click', onAnchorClick);
  cleanupFns.push(() => document.removeEventListener('click', onAnchorClick));
}

function splitWordsPreservingSpans(el: HTMLElement): HTMLElement[] {
  if (el.dataset.wordsSplit === '1') {
    return Array.from(el.querySelectorAll<HTMLElement>('.m-word-inner'));
  }
  el.dataset.wordsSplit = '1';

  const wordInners: HTMLElement[] = [];

  const processNode = (node: ChildNode) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent || '';
      if (!text.trim()) return;
      const frag = document.createDocumentFragment();
      const parts = text.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const outer = document.createElement('span');
          outer.style.display = 'inline-block';
          outer.style.overflow = 'hidden';
          outer.style.verticalAlign = 'bottom';
          outer.style.paddingBottom = '0.08em';
          outer.style.marginBottom = '-0.08em';

          const inner = document.createElement('span');
          inner.className = 'm-word-inner';
          inner.style.display = 'inline-block';
          inner.textContent = part;

          outer.appendChild(inner);
          frag.appendChild(outer);
          wordInners.push(inner);
        }
      });
      node.parentNode?.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(processNode);
    }
  };

  Array.from(el.childNodes).forEach(processNode);
  return wordInners;
}

function initMotionAnimations(): void {
  if (prefersReducedMotion()) return;

  // 1. Word-by-word heading reveal
  document.querySelectorAll<HTMLElement>('[data-motion="words"]').forEach((el) => {
    const words = splitWordsPreservingSpans(el);
    if (!words.length) return;
    words.forEach((w) => {
      w.style.opacity = '0';
      w.style.transform = 'translateY(105%)';
    });

    const stop = inView(
      el,
      () => {
        animate(
          words,
          { opacity: [0, 1], transform: ['translateY(105%)', 'translateY(0%)'] },
          {
            duration: 0.55,
            delay: stagger(0.045),
            ease: [0.22, 1, 0.36, 1],
          }
        );
      },
      { amount: 0.2 }
    );
    cleanupFns.push(stop);
  });

  // 2. Single element reveal on scroll
  document.querySelectorAll<HTMLElement>('[data-motion="reveal"]').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';

    const stop = inView(
      el,
      () => {
        animate(
          el,
          { opacity: [0, 1], transform: ['translateY(18px)', 'translateY(0px)'] },
          { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
        );
      },
      { amount: 0.15 }
    );
    cleanupFns.push(stop);
  });

  // 3. Staggered card / grid entrance on scroll
  document.querySelectorAll<HTMLElement>('[data-motion="stagger"]').forEach((container) => {
    const children = Array.from(container.children).filter(
      (c): c is HTMLElement => c instanceof HTMLElement
    );
    if (!children.length) return;

    children.forEach((child) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(16px)';
    });

    const stop = inView(
      container,
      () => {
        animate(
          children,
          { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0px)'] },
          {
            duration: 0.5,
            delay: stagger(0.065),
            ease: [0.22, 1, 0.36, 1],
          }
        );
      },
      { amount: 0.12 }
    );
    cleanupFns.push(stop);
  });
}

export function bootMotionEngine(): void {
  if (window.__inkarsaMotionBooted) return;
  window.__inkarsaMotionBooted = true;

  const start = () => {
    destroyMotionEngine();
    initLenis();
    initMotionAnimations();
  };

  document.addEventListener('astro:before-swap', destroyMotionEngine);
  document.addEventListener('astro:page-load', start);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}
