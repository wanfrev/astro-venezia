let scrollCleanup: (() => void) | null = null;

export function initHomeEffects(): void {
  scrollCleanup?.();
  scrollCleanup = null;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Scroll-scrubbed manifesto word highlight
  const highlightBlocks = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-highlight]'));
  const wordGroups: { el: HTMLElement; words: HTMLElement[] }[] = [];

  highlightBlocks.forEach((el) => {
    if (el.dataset.wordsSplit !== 'true') {
      el.dataset.wordsSplit = 'true';
      const tokens = (el.textContent ?? '').trim().split(/\s+/);
      el.textContent = '';
      tokens.forEach((word, idx) => {
        const span = document.createElement('span');
        span.className = reduced ? 'scroll-word is-lit' : 'scroll-word';
        span.textContent = idx < tokens.length - 1 ? `${word} ` : word;
        el.appendChild(span);
      });
    }
    wordGroups.push({
      el,
      words: Array.from(el.querySelectorAll<HTMLElement>('.scroll-word')),
    });
  });

  // 2. Subtle image parallax targets
  const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));

  if (!reduced && (wordGroups.length > 0 || parallaxEls.length > 0)) {
    let rafId = 0;

    const updateScrollEffects = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;

      wordGroups.forEach(({ el, words }) => {
        const rect = el.getBoundingClientRect();
        const start = vh * 0.88;
        const end = vh * 0.34;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const litCount = Math.ceil(progress * words.length);
        words.forEach((word, i) => word.classList.toggle('is-lit', i < litCount));
      });

      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) return;
        const range = Number(el.dataset.parallax ?? '18');
        const centerProgress = ((rect.top + rect.height / 2) / vh - 0.5) * 2;
        const offset = Math.max(-range, Math.min(range, centerProgress * range));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollEffects);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollEffects();

    scrollCleanup = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }

  // 3. Subtle magnetic pull on primary buttons
  if (!reduced && finePointer) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
      if (btn.dataset.magneticBound === 'true') return;
      btn.dataset.magneticBound = 'true';

      btn.addEventListener('mousemove', (event) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 4. Count-up animation for Yelp rating & review count
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count-to]'));
  if (counters.length > 0 && !reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (el.dataset.counted === 'true') return;
          el.dataset.counted = 'true';

          const target = Number(el.dataset.countTo ?? '0');
          const decimals = Number(el.dataset.countDecimals ?? '0');
          const suffix = el.dataset.countSuffix ?? '';
          const duration = 1100;
          const start = performance.now();

          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
            if (t < 1) window.requestAnimationFrame(tick);
          };

          window.requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((el) => observer.observe(el));
  }
}
