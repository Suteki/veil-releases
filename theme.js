(() => {
  const root = document.documentElement;
  let theme;
  try { theme = localStorage.getItem('suteki-docs-theme'); } catch {}
  root.dataset.theme = ['dark', 'light'].includes(theme) ? theme :
    matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();
