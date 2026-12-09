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

  // 2. Continuous scroll choreography targets
  const heroStage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const heroCopy = document.querySelector<HTMLElement>('[data-hero-copy]');
  const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  const driftEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-drift]'));
  const scaleEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-scale]'));
  const threadEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-thread]'));

  const hasContinuousTargets =
    Boolean(heroStage && heroCopy) ||
    wordGroups.length > 0 ||
    parallaxEls.length > 0 ||
    driftEls.length > 0 ||
    scaleEls.length > 0 ||
    threadEls.length > 0;

  if (!reduced && hasContinuousTargets) {
    let rafId = 0;

    const updateScrollEffects = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;

      // Hero scroll-out cinematic glide
      if (heroStage && heroCopy) {
        const rect = heroStage.getBoundingClientRect();
        const exitProgress = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.72 || 1)));
        heroCopy.style.transform = `translate3d(0, ${(-exitProgress * 44).toFixed(1)}px, 0)`;
        heroCopy.style.opacity = String(Math.max(0.12, 1 - exitProgress * 0.9));
      }

      // Manifesto word illumination
      wordGroups.forEach(({ el, words }) => {
        const rect = el.getBoundingClientRect();
        const start = vh * 0.88;
        const end = vh * 0.34;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const litCount = Math.ceil(progress * words.length);
        words.forEach((word, i) => word.classList.toggle('is-lit', i < litCount));
      });

      // Photo parallax
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const range = Number(el.dataset.parallax ?? '18');
        const centerProgress = ((rect.top + rect.height / 2) / vh - 0.5) * 2;
        const offset = Math.max(-range, Math.min(range, centerProgress * range));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.09)`;
      });

      // Counter-phase editorial drift on text & content blocks
      driftEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const range = Number(el.dataset.scrollDrift ?? '14');
        const centerProgress = ((rect.top + rect.height / 2) / vh - 0.5) * 2;
        const offset = Math.max(-range, Math.min(range, -centerProgress * range));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });

      // Continuous arrival scale & settle on showcase cards / media frames
      scaleEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const enter = Math.min(1, Math.max(0, (vh * 0.96 - rect.top) / (vh * 0.58)));
        const eased = 1 - Math.pow(1 - enter, 3);
        const scale = 0.955 + eased * 0.045;
        const lift = (1 - eased) * 22;
        el.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      });

      // Vertical scroll-grown story threads between sections
      threadEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const grow = Math.min(1, Math.max(0.12, (vh * 0.88 - rect.top) / (vh * 0.42)));
        el.style.transform = `scaleY(${grow.toFixed(3)})`;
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

  // 4. Count-up animation for Yelp rating, review count & house credentials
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
