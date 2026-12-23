/* Sets data-theme on <html> from the saved choice, or else the OS setting. */
(function () {
  if (window.kitTheme) return;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem('kit-theme'); } catch (e) { return null; } }
  var choice = saved();
  function current() { return choice || (media.matches ? 'dark' : 'light'); }
  function apply() {
    var theme = current(), el = document.documentElement;
    if (el.getAttribute('data-theme') !== theme) el.setAttribute('data-theme', theme);
    [document].concat(window.kitThemeRoots || []).forEach(function (root) {
      root.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
        var label = theme === 'dark' ? 'Light mode' : 'Dark mode';
        if (b.getAttribute('aria-label') !== label) {
          b.setAttribute('aria-label', label);
          b.title = label;
          b.textContent = theme === 'dark' ? '\u2600' : '\u263E';
        }
      });
    });
  }
  window.kitThemeRoots = [];
  window.kitTheme = {
    apply: apply,
    toggle: function () {
      choice = current() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('kit-theme', choice); } catch (e) {}
      apply();
    }
  };
  media.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', apply);
  document.addEventListener('click', function (e) {
    var path = e.composedPath();
    if (path[0] && path[0].hasAttribute && path[0].hasAttribute('data-theme-toggle')) window.kitTheme.toggle();
  });
  apply();
})();
