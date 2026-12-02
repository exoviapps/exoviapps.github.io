/* Shared page script: language switch (TR / DE / EN) and the header shadow.
   Each page defines window.I18N = {de:{…}, tr:{…}, en:{…}}.
   Elements carry data-i18n="key" (text, may contain <em>) or data-i18n-attr="attr:key".
   Images carry data-src-de / data-src-tr / data-src-en.
   Nothing is stored: the language comes from the browser on every visit (no cookies, no storage). */
(function () {
  var LANGS = ['de', 'tr', 'en'];
  var dict = window.I18N || {};
  function pick() {
    var q = (location.hash.match(/lang=(de|tr|en)/) || [])[1];
    if (q) return q;
    var l = (navigator.language || 'de').slice(0, 2).toLowerCase();
    return LANGS.indexOf(l) >= 0 ? l : 'en';
  }
  function apply(lang) {
    var d = dict[lang] || dict.de || {};
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v != null) el.innerHTML = v; // texts come from this site's own files only
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'), v = d[p[1]];
        if (v != null) el.setAttribute(p[0], v);
      });
    });
    document.querySelectorAll('[data-src-' + lang + ']').forEach(function (img) {
      img.src = img.getAttribute('data-src-' + lang);
    });
    if (d._title) document.title = d._title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && d._desc) meta.setAttribute('content', d._desc);
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      a.href = a.getAttribute('href').split('#')[0] + '#lang=' + lang;
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.langs button');
    if (b) apply(b.getAttribute('data-lang'));
  });
  var top = document.querySelector('.top');
  if (top) {
    var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  apply(pick());
})();
