// Applies the saved theme before first paint (a file, not inline, so the CSP can forbid inline scripts).
(function () {
  try {
    var t = localStorage.getItem('cpent-theme') || 'light';
    if (t === 'system') t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = t;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
