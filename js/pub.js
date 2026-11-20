/* ZenjiGO public site: sticky nav, theme toggle, reveal-on-scroll. */
(function () {
  'use strict';
  function applyTheme(mode) {
    mode = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-bs-theme', mode);
    document.documentElement.dataset.bsTheme = mode;
    if (document.body) { document.body.dataset.theme = mode; document.body.setAttribute('data-bs-theme', mode); }
    try { localStorage.setItem('zenjigo_theme', mode); } catch (_) {}
    document.querySelectorAll('[data-theme-btn]').forEach(function (b) { b.innerHTML = '<i class="bi ' + (mode === 'dark' ? 'bi-sun' : 'bi-moon-stars') + '"></i>'; b.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var saved = 'light'; try { saved = localStorage.getItem('zenjigo_theme') || 'light'; } catch (_) {}
    applyTheme(saved);
    document.querySelectorAll('[data-theme-btn]').forEach(function (b) { b.addEventListener('click', function () { applyTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark'); }); });
    var nav = document.querySelector('.pub-nav');
    if (nav && !nav.classList.contains('solid')) {
      var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 24); };
      onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    }
    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
      items.forEach(function (i) { io.observe(i); });
    } else items.forEach(function (i) { i.classList.add('in'); });
    document.querySelectorAll('#navMain .nav-link').forEach(function (a) { a.addEventListener('click', function () { var c = document.getElementById('navMain'); if (c && c.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(c).hide(); }); });
  });
})();
