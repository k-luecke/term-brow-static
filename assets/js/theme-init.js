try {
  const t = localStorage.getItem('termbrow-theme');
  document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light';
} catch (e) {}
