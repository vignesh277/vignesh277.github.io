/* Yenaganti Vignesh — Portfolio Interactions */

(() => {
  const root = document.documentElement;

  /* 1. Theme Toggle (persisted in localStorage) */
  const themeBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === 'dark' ? 'block' : 'none';
      iconMoon.style.display = theme === 'light' ? 'block' : 'none';
    }
  };

  try {
    const saved = localStorage.getItem('yv-theme');
    if (saved === 'light' || saved === 'dark') {
      applyTheme(saved);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      localStorage.setItem('yv-theme', next);
    } catch {
      // Ignore storage errors
    }
  });

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  menuToggle?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* 3. Interactive Hero Systems Blueprint Tabs */
  const bpTabs = Array.from(document.querySelectorAll('.bp-tab'));
  const bpPanels = Array.from(document.querySelectorAll('.bp-panel'));

  const activateTab = (tab) => {
    const targetId = tab.getAttribute('aria-controls');
    bpTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    bpPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === targetId);
    });
  };

  bpTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextTab = bpTabs[(idx + dir + bpTabs.length) % bpTabs.length];
        activateTab(nextTab);
        nextTab.focus();
      }
    });
  });

  /* 4. Project Category Filtering */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const filterItems = Array.from(document.querySelectorAll('[data-category]'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      filterItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  /* 5. Copy Email to Clipboard */
  const setupCopyButton = (button, defaultLabel) => {
    if (!button) return;
    button.addEventListener('click', async () => {
      const email = button.dataset.email || 'yenagantivignesh@gmail.com';
      const labelTarget = button.querySelector('span') || button;
      try {
        await navigator.clipboard.writeText(email);
        labelTarget.textContent = 'Copied ✓';
      } catch {
        window.location.href = `mailto:${email}`;
        labelTarget.textContent = 'Opening Mail...';
      }
      setTimeout(() => {
        labelTarget.textContent = defaultLabel;
      }, 2000);
    });
  };

  setupCopyButton(document.getElementById('hero-copy-email'), 'Copy Email');
  setupCopyButton(document.getElementById('contact-copy-email'), 'Copy');

  /* 6. Scroll Reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* 7. Active Section Link Spy */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveNav = (activeId) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', activeId ? link.getAttribute('href') === activeId : false);
    });
  };

  const updateActiveSection = () => {
    if (window.scrollY < 180) {
      setActiveNav(null);
      return;
    }
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
    if (nearBottom && sections.length) {
      setActiveNav(`#${sections[sections.length - 1].id}`);
      return;
    }
    const triggerY = window.scrollY + 220;
    let current = null;
    for (const sec of sections) {
      if (sec.offsetTop <= triggerY) {
        current = `#${sec.id}`;
      }
    }
    setActiveNav(current);
  };

  if (sections.length) {
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
  }

  /* 8. Dynamic Footer Year */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
