let globalListenersBound = false;

export function initSiteMotion(): void {
  // Bind document-level modal & header-scroll listeners once across View Transitions
  if (!globalListenersBound) {
    globalListenersBound = true;

    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const opener = target.closest<HTMLElement>('[data-modal-open]');
      if (opener?.dataset.modalOpen) {
        const dialog = document.getElementById(
          `modal-${opener.dataset.modalOpen}`,
        ) as HTMLDialogElement | null;
        dialog?.showModal();
        return;
      }

      const closer = target.closest<HTMLElement>('[data-modal-close]');
      if (closer) {
        closer.closest<HTMLDialogElement>('dialog')?.close();
        return;
      }

      if (target instanceof HTMLDialogElement && target.classList.contains('site-modal')) {
        target.close();
      }
    });

    window.addEventListener(
      'scroll',
      () => {
        const header = document.querySelector<HTMLElement>('[data-site-header]');
        if (header) {
          const scrolled = window.scrollY > 24;
          header.classList.toggle('shadow-header', scrolled);
          header.classList.toggle('bg-surface-dark/94', scrolled);
          header.classList.toggle('bg-surface-dark/98', !scrolled);
        }

        const progressBar = document.querySelector<HTMLElement>('[data-scroll-progress]');
        if (progressBar) {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
      },
      { passive: true },
    );
  }

  // Re-bind per-page mobile menu trigger after each View Transition
  const openBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-open]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-close]');
  const menuDialog = document.getElementById('mobile-menu-dialog') as HTMLDialogElement | null;

  openBtn?.addEventListener('click', () => menuDialog?.showModal());
  closeBtn?.addEventListener('click', () => menuDialog?.close());
  menuDialog?.addEventListener('click', (event) => {
    if (event.target === menuDialog) menuDialog.close();
  });

  // Progressive staggered scroll-reveal
  const revealEls = document.querySelectorAll<HTMLElement>('.revealable');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('revealed'));
  }
}
