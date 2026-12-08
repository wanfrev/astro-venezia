export function initDiningMoments(): void {
  document.querySelectorAll<HTMLElement>('[data-moments-root]').forEach((root) => {
    if (root.dataset.momentsBound === 'true') return;
    root.dataset.momentsBound = 'true';

    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-moment-tab]'));
    const imgEl = root.querySelector<HTMLImageElement>('[data-moment-img]');
    const hoursEl = root.querySelector<HTMLElement>('[data-moment-hours]');
    const atmEl = root.querySelector<HTMLElement>('[data-moment-atmosphere]');
    const dishLabelEl = root.querySelector<HTMLElement>('[data-moment-dish-label]');
    const dishNameEl = root.querySelector<HTMLElement>('[data-moment-dish-name]');
    const dishNoteEl = root.querySelector<HTMLElement>('[data-moment-dish-note]');
    const pourLabelEl = root.querySelector<HTMLElement>('[data-moment-pour-label]');
    const pourNameEl = root.querySelector<HTMLElement>('[data-moment-pour-name]');
    const ctaEl = root.querySelector<HTMLElement>('[data-moment-cta]');

    const activate = (btn: HTMLButtonElement) => {
      tabs.forEach((other) => {
        const selected = other === btn;
        other.setAttribute('aria-selected', String(selected));
        other.classList.toggle('bg-brand-primary', selected);
        other.classList.toggle('text-ink-inverse', selected);
        other.classList.toggle('border-brand-primary', selected);
        other.classList.toggle('bg-surface', !selected);
        other.classList.toggle('text-ink', !selected);
        other.classList.toggle('border-border-strong', !selected);
      });

      const nextSrc = btn.dataset.imageSrc ?? '';
      if (imgEl && nextSrc && imgEl.getAttribute('src') !== nextSrc) {
        imgEl.classList.add('opacity-0', 'scale-105');
        window.setTimeout(() => {
          imgEl.src = nextSrc;
          imgEl.alt = btn.dataset.imageAlt ?? '';
          imgEl.classList.remove('opacity-0', 'scale-105');
        }, 180);
      }

      if (hoursEl) hoursEl.textContent = btn.dataset.hours ?? '';
      if (atmEl) atmEl.textContent = btn.dataset.atmosphere ?? '';
      if (dishLabelEl) dishLabelEl.textContent = btn.dataset.dishLabel ?? '';
      if (dishNameEl) dishNameEl.textContent = btn.dataset.dishName ?? '';
      if (dishNoteEl) dishNoteEl.textContent = btn.dataset.dishNote ?? '';
      if (pourLabelEl) pourLabelEl.textContent = btn.dataset.pourLabel ?? '';
      if (pourNameEl) pourNameEl.textContent = btn.dataset.pourName ?? '';
      if (ctaEl) ctaEl.textContent = btn.dataset.ctaLabel ?? '';
    };

    tabs.forEach((btn) => btn.addEventListener('click', () => activate(btn)));
  });
}
