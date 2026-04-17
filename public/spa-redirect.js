// GitHub Pages SPA-redirect decoder.
//
// The 404.html script encodes any unknown path as `/?p=<path>` so GitHub
// Pages can serve index.html. This runs on page load in index.html to
// decode the `p` query param and replace the URL with the real path before
// React Router boots. MUST be loaded externally, not inline — the CSP
// (script-src 'self') blocks inline scripts.
(function () {
  var params = new URLSearchParams(window.location.search);
  var p = params.get('p');
  if (p) {
    params.delete('p');
    var remaining = params.toString();
    window.history.replaceState(null, '', p + (remaining ? '?' + remaining : ''));
  }
})();
