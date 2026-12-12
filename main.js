/* Vignesh Yenaganti — Minimal Interactions */

(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');

  const syncThemeLabel = () => {
    if (!themeBtn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = isDark ? 'Light' : 'Dark';
  };

  syncThemeLabel();

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    syncThemeLabel();
    try {
      localStorage.setItem('vy-theme', next);
    } catch {
      // ignore storage errors
    }
  });

  const copyBtn = document.getElementById('copy-email');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'yenagantivignesh@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'copied';
    } catch {
      window.location.href = `mailto:${email}`;
    }
    setTimeout(() => {
      copyBtn.textContent = 'copy';
    }, 1800);
  });
})();
