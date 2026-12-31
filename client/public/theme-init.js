(function () {
  var theme;
  try {
    theme = localStorage.getItem('cnc-theme');
  } catch (e) {
    /* storage can be blocked */
  }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
