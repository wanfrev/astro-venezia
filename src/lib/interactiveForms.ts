export function initInteractiveForms(): void {
  document.querySelectorAll<HTMLFormElement>('[data-interactive-form]').forEach((form) => {
    if (form.dataset.formBound === 'true') return;
    form.dataset.formBound = 'true';
    const amountBtns = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-amount-option]'));
    const hiddenAmount = form.querySelector<HTMLInputElement>('[data-amount-input]');
    const feedback = form.querySelector<HTMLElement>('[data-form-feedback]');

    amountBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.amountOption ?? '';
        if (hiddenAmount) hiddenAmount.value = value;
        amountBtns.forEach((other) => {
          const active = other === btn;
          other.setAttribute('aria-pressed', String(active));
          other.classList.toggle('bg-brand-primary', active);
          other.classList.toggle('text-ink-inverse', active);
          other.classList.toggle('border-brand-primary', active);
          other.classList.toggle('bg-surface', !active);
          other.classList.toggle('text-ink', !active);
          other.classList.toggle('border-border-strong', !active);
        });
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      feedback?.classList.remove('hidden');
      form.reset();
    });
  });
}
