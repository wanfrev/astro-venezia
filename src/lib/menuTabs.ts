export function initMenuTabs(): void {
  document.querySelectorAll<HTMLElement>('[data-menu-root]').forEach((root) => {
    if (root.dataset.menuBound === 'true') return;
    root.dataset.menuBound = 'true';

    const tabBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-menu-tab]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-menu-panel]'));
    const filterBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-menu-filter]'));
    const dishBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-menu-dish]'));

    const backdrop = root.querySelector<HTMLElement>('[data-showcase-backdrop]');
    const closeBtn = root.querySelector<HTMLButtonElement>('[data-showcase-close]');
    const imgEl = root.querySelector<HTMLImageElement>('[data-showcase-img]');
    const regionEl = root.querySelector<HTMLElement>('[data-showcase-region]');
    const catEl = root.querySelector<HTMLElement>('[data-showcase-category]');
    const priceEl = root.querySelector<HTMLElement>('[data-showcase-price]');
    const nameEl = root.querySelector<HTMLElement>('[data-showcase-name]');
    const storyEl = root.querySelector<HTMLElement>('[data-showcase-story]');
    const pairingBox = root.querySelector<HTMLElement>('[data-showcase-pairing-box]');
    const pairingEl = root.querySelector<HTMLElement>('[data-showcase-pairing]');
    const intensityEl = root.querySelector<HTMLElement>('[data-showcase-intensity]');
    const tagsEl = root.querySelector<HTMLElement>('[data-showcase-tags]');
    const bars = Array.from(root.querySelectorAll<HTMLElement>('[data-intensity-bar]'));

    let activeTab = tabBtns[0]?.dataset.menuTab ?? '';
    let activeFilter = 'all';
    let hoverTimer: number | undefined;

    const setMobileModal = (open: boolean) => {
      if (!backdrop || !closeBtn) return;
      const classes = ['fixed', 'inset-0', 'z-50', 'flex', 'items-center', 'justify-center', 'bg-surface-dark/80', 'p-4', 'backdrop-blur-xs'];
      classes.forEach((cls) => backdrop.classList.toggle(cls, open));
      backdrop.classList.toggle('lg:col-span-5', !open);
      backdrop.classList.toggle('lg:sticky', !open);
      backdrop.classList.toggle('lg:top-28', !open);
      closeBtn.classList.toggle('hidden', !open);
      closeBtn.classList.toggle('inline-flex', open);
    };

    const selectDish = (btn: HTMLButtonElement) => {
      dishBtns.forEach((other) => {
        const active = other === btn;
        other.setAttribute('aria-pressed', String(active));
        other.classList.toggle('border-brand-primary', active);
        other.classList.toggle('bg-surface-elevated/90', active);
        other.classList.toggle('border-transparent', !active);
      });

      const nextSrc = btn.dataset.imageSrc ?? '';
      if (imgEl && nextSrc && imgEl.getAttribute('src') !== nextSrc) {
        imgEl.classList.add('opacity-0', 'scale-105');
        window.setTimeout(() => {
          imgEl.src = nextSrc;
          imgEl.alt = btn.dataset.imageAlt ?? '';
          imgEl.classList.remove('opacity-0', 'scale-105');
        }, 160);
      }

      if (regionEl) regionEl.textContent = btn.dataset.region ?? '';
      if (catEl) catEl.textContent = btn.dataset.category ?? '';
      if (priceEl) priceEl.textContent = btn.dataset.price ?? '';
      if (nameEl) nameEl.textContent = btn.dataset.name ?? '';
      if (storyEl) storyEl.textContent = btn.dataset.story ?? '';

      const pairing = btn.dataset.pairing ?? '';
      if (pairingBox && pairingEl) {
        pairingBox.classList.toggle('hidden', !pairing);
        pairingEl.textContent = pairing;
      }

      const intensity = Number(btn.dataset.intensity ?? '3');
      intensityEl?.setAttribute('aria-label', `${intensity} / 5`);
      bars.forEach((bar) => {
        const lvl = Number(bar.dataset.intensityBar ?? '0');
        bar.classList.toggle('bg-brand-primary', lvl <= intensity);
        bar.classList.toggle('bg-border-strong', lvl > intensity);
      });

      if (tagsEl) {
        tagsEl.replaceChildren();
        const labels = (btn.dataset.tagLabels ?? '').split('|').filter(Boolean);
        labels.forEach((label) => {
          const badge = document.createElement('span');
          badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full font-sans text-xs font-medium uppercase tracking-wider bg-surface text-ink-muted border border-border';
          badge.textContent = label;
          tagsEl.appendChild(badge);
        });
      }
    };

    const updateView = () => {
      tabBtns.forEach((btn) => {
        const selected = btn.dataset.menuTab === activeTab;
        btn.setAttribute('aria-selected', String(selected));
        btn.classList.toggle('bg-brand-primary', selected);
        btn.classList.toggle('text-ink-inverse', selected);
        btn.classList.toggle('border-brand-primary', selected);
        btn.classList.toggle('bg-surface', !selected);
        btn.classList.toggle('text-ink', !selected);
        btn.classList.toggle('border-border-strong', !selected);
      });

      filterBtns.forEach((btn) => {
        const selected = btn.dataset.menuFilter === activeFilter;
        btn.setAttribute('aria-pressed', String(selected));
        btn.classList.toggle('bg-brand-secondary', selected);
        btn.classList.toggle('text-ink-inverse', selected);
        btn.classList.toggle('border-brand-secondary', selected);
        btn.classList.toggle('bg-surface-elevated', !selected);
        btn.classList.toggle('text-ink-muted', !selected);
        btn.classList.toggle('border-border', !selected);
      });

      let firstVisibleDish: HTMLButtonElement | undefined;
      panels.forEach((panel) => {
        const isCurrent = panel.dataset.menuPanel === activeTab;
        panel.classList.toggle('hidden', !isCurrent);
        if (!isCurrent) return;

        let visibleTotal = 0;
        panel.querySelectorAll<HTMLElement>('[data-menu-category]').forEach((category) => {
          let visibleInCat = 0;
          category.querySelectorAll<HTMLElement>('[data-menu-item-row]').forEach((row) => {
            const tags = (row.dataset.tags ?? '').split(',').filter(Boolean);
            const matches = activeFilter === 'all' || tags.includes(activeFilter);
            row.classList.toggle('hidden', !matches);
            if (matches) {
              visibleInCat += 1;
              if (!firstVisibleDish) {
                firstVisibleDish = row.querySelector<HTMLButtonElement>('[data-menu-dish]') ?? undefined;
              }
            }
          });
          category.classList.toggle('hidden', visibleInCat === 0);
          if (visibleInCat > 0) category.classList.add('revealed');
          visibleTotal += visibleInCat;
        });

        panel.querySelector<HTMLElement>('[data-menu-empty]')?.classList.toggle('hidden', visibleTotal > 0);
      });

      if (firstVisibleDish) selectDish(firstVisibleDish);
    };

    const canHover = window.matchMedia('(hover: hover)').matches;
    const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

    dishBtns.forEach((btn) => {
      if (canHover) {
        btn.addEventListener('mouseenter', () => {
          window.clearTimeout(hoverTimer);
          hoverTimer = window.setTimeout(() => selectDish(btn), 45);
        });
      }
      btn.addEventListener('focus', () => selectDish(btn));
      btn.addEventListener('click', () => {
        selectDish(btn);
        if (!isDesktop()) setMobileModal(true);
      });
    });

    closeBtn?.addEventListener('click', () => setMobileModal(false));
    backdrop?.addEventListener('click', (event) => {
      if (event.target === backdrop) setMobileModal(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMobileModal(false);
    });

    tabBtns.forEach((btn) => btn.addEventListener('click', () => { activeTab = btn.dataset.menuTab ?? activeTab; updateView(); }));
    filterBtns.forEach((btn) => btn.addEventListener('click', () => { activeFilter = btn.dataset.menuFilter ?? 'all'; updateView(); }));

    updateView();
  });
}
