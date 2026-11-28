const root = document.documentElement;

function setupTheme() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const syncMeta = () => meta?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
  syncMeta();

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Private mode: the choice just won't be remembered.
      }
      syncMeta();
    });
  });
}

function setupNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = nav.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = nav.querySelector<HTMLElement>('[data-menu]');

  const setOpen = (open: boolean) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    nav.classList.toggle('is-open', open);
  };

  toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu?.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });

  // Highlight the link of the section currently in view.
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href*="#"]')];
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main > section[id]').forEach((section) => spy.observe(section));
}

function setupReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
  );
  items.forEach((item) => observer.observe(item));
}

function setupGalleries() {
  document.querySelectorAll<HTMLElement>('[data-gallery-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const dialog = document.getElementById(trigger.dataset.galleryOpen ?? '');
      if (dialog instanceof HTMLDialogElement) dialog.showModal();
    });
  });

  document.querySelectorAll<HTMLDialogElement>('dialog.gallery').forEach((dialog) => {
    const track = dialog.querySelector<HTMLElement>('[data-gallery-track]');
    if (!track) return;

    const step = (direction: number) => {
      const slide = track.querySelector<HTMLElement>('li');
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({ left: direction * ((slide?.offsetWidth ?? track.clientWidth) + gap), behavior: 'smooth' });
    };

    dialog.querySelector('[data-gallery-prev]')?.addEventListener('click', () => step(-1));
    dialog.querySelector('[data-gallery-next]')?.addEventListener('click', () => step(1));
    dialog.querySelector('[data-gallery-close]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    });
    dialog.addEventListener('close', () => track.scrollTo({ left: 0 }));
  });
}

function setupLanguageSwitch() {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        localStorage.setItem('lang', link.dataset.langSwitch ?? '');
      } catch {
        // Private mode: the switch still works, it just won't be remembered.
      }
      if (location.hash) link.href = link.href.split('#')[0] + location.hash;
    });
  });
}

function setupVideos() {
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]');
  if (!videos.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    videos.forEach((video) => (video.controls = true));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) video.play().catch(() => (video.controls = true));
        else video.pause();
      }
    },
    { threshold: 0.25 },
  );
  videos.forEach((video) => observer.observe(video));
}

function setupSpotlight() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
}

setupTheme();
setupLanguageSwitch();
setupNav();
setupReveal();
setupGalleries();
setupVideos();
setupSpotlight();
