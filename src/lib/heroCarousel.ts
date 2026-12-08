let activeTimers: number[] = [];

export function initHeroCarousels(): void {
  activeTimers.forEach((id) => window.clearInterval(id));
  activeTimers = [];

  document.querySelectorAll<HTMLElement>('[data-hero-carousel]').forEach((root) => {
    if (root.dataset.heroBound === 'true') return;
    root.dataset.heroBound = 'true';

    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-slide]'));
    if (slides.length <= 1) return;

    const prevBtn = root.querySelector<HTMLButtonElement>('[data-hero-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-hero-next]');
    const toggleBtn = root.querySelector<HTMLButtonElement>('[data-hero-toggle]');
    const toggleText = root.querySelector<HTMLElement>('[data-hero-toggle-text]');
    const counterEl = root.querySelector<HTMLElement>('[data-hero-counter]');
    const progressEl = root.querySelector<HTMLElement>('[data-hero-progress]');
    const pauseLabel = root.dataset.pauseLabel ?? '';
    const playLabel = root.dataset.playLabel ?? '';

    let index = 0;
    let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer: number | undefined;

    const formatNum = (n: number) => String(n).padStart(2, '0');

    const render = () => {
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        slide.classList.toggle('opacity-100', active);
        slide.classList.toggle('z-10', active);
        slide.classList.toggle('hero-slide-active', active);
        slide.classList.toggle('opacity-0', !active);
        slide.classList.toggle('z-0', !active);
        slide.classList.toggle('pointer-events-none', !active);
      });
      if (counterEl) {
        counterEl.textContent = `${formatNum(index + 1)} / ${formatNum(slides.length)}`;
      }
      if (progressEl) {
        progressEl.classList.remove('hero-progress-fill');
        void progressEl.offsetWidth;
        progressEl.classList.add('hero-progress-fill');
      }
    };

    const step = (delta: number) => {
      index = (index + delta + slides.length) % slides.length;
      render();
    };

    const syncToggle = () => {
      const label = paused ? playLabel : pauseLabel;
      toggleBtn?.setAttribute('aria-pressed', String(paused));
      toggleBtn?.setAttribute('aria-label', label);
      if (toggleText) toggleText.textContent = label;
      progressEl?.setAttribute('data-paused', String(paused));
    };

    const start = () => {
      if (timer) window.clearInterval(timer);
      if (!paused) {
        timer = window.setInterval(() => step(1), 6200);
        activeTimers.push(timer);
      }
    };

    prevBtn?.addEventListener('click', () => {
      step(-1);
      start();
    });
    nextBtn?.addEventListener('click', () => {
      step(1);
      start();
    });
    toggleBtn?.addEventListener('click', () => {
      paused = !paused;
      syncToggle();
      start();
    });

    render();
    syncToggle();
    start();
  });
}
