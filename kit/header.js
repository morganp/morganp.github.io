/* Shared site header for pages the theme does not render (explorers).
   Include with: <script src="/kit/header.js" defer></script> */
(function () {
  var NAV = [["Articles", "/", "articles"], ["Deep Dive Series", "/deep-dives/", "deep-dives"], ["Tools", "/tools/", "tools"], ["About", "/pages/about.html", "about"]];
  var SECTION = 'deep-dives';
  var host = document.createElement('div');
  host.id = 'kit-header';
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML =
    '<style>:host{display:block;position:relative;z-index:1000}' +
    'nav{display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center;padding:12px 24px;background:var(--bg);border-bottom:3px solid var(--brand);font:16px/1.4 var(--font-text)}' +
    'a{color:var(--ink);text-decoration:none}.brand{font-size:21px;font-weight:700;margin-right:auto}' +
    'a[aria-current]{border-bottom:3px solid var(--brand)}.two{line-height:1.05;text-align:center;font-weight:600}' +
    'button{font:inherit;font-size:18px;line-height:1;background:none;color:var(--ink);border:1px solid var(--line);border-radius:20px;padding:5px 10px;cursor:pointer}' +
    '@media (max-width:520px){nav{padding:10px 16px;gap:6px 18px;justify-content:center}.brand{width:100%;text-align:center;margin:0}}</style>' +
    '<nav><a class="brand" href="/">Lizard-Spock</a>' +
    NAV.map(function (n) {
      var label = n[2] === 'deep-dives' ? 'Deep Dive<br>Series' : n[0];
      return '<a href="' + n[1] + '"' + (n[2] === 'deep-dives' ? ' class="two"' : '') +
        (n[2] === SECTION ? ' aria-current="page"' : '') + '>' + label + '</a>';
    }).join('') + '<button type="button" data-theme-toggle></button></nav>';

  function themed() {
    if (!window.kitTheme) return;
    if (window.kitThemeRoots.indexOf(root) < 0) window.kitThemeRoots.push(root);
    window.kitTheme.apply();
  }
  if (!window.kitTheme) {
    var js = document.createElement('script');
    js.src = '/kit/theme.js';
    js.onload = themed;
    document.head.appendChild(js);
  }

  function place() {
    if (!document.querySelector('link[href="/kit/tokens.css"]')) {
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = '/kit/tokens.css';
      document.head.appendChild(css);
    }
    if (document.body && !host.isConnected) document.body.insertBefore(host, document.body.firstChild);
    themed();
  }
  place();
  /* Bundled explorers replace the document after load, so put the header back. */
  new MutationObserver(place).observe(document, { childList: true, subtree: true });
})();