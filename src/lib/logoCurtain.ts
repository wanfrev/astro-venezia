const STORAGE_KEY = 'venezia-curtain-seen';

export function initLogoCurtain(): void {
  const curtain = document.querySelector<HTMLElement>('[data-logo-curtain]');
  if (!curtain || curtain.dataset.bound === 'true') return;
  curtain.dataset.bound = 'true';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || sessionStorage.getItem(STORAGE_KEY) === '1') {
    curtain.remove();
    return;
  }

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    sessionStorage.setItem(STORAGE_KEY, '1');
    curtain.classList.add('is-exiting');
    window.setTimeout(() => curtain.remove(), 1000);
  };

  curtain.addEventListener('click', dismiss);
  window.setTimeout(dismiss, 1450);
}
