/* Spyke Technologies: language choice, nav, header state, reveals */
(function () {
  'use strict';
  document.documentElement.setAttribute('data-theme', 'light');
  document.querySelectorAll('a.lang-btn').forEach(function (a) {
    a.addEventListener('click', function () {
      document.cookie = 'spyke-lang=' + (a.getAttribute('hreflang') || 'en') + ';path=/;max-age=31536000;samesite=lax';
    });
  });
  var navToggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', open ? 'false' : 'true');
      navToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      var nl = navToggle.getAttribute(open ? 'data-label-open' : 'data-label-close');
      if (nl) navToggle.setAttribute('aria-label', nl);
    });
    nav.addEventListener('click', function (ev) {
      if (ev.target.tagName === 'A') { nav.setAttribute('data-open', 'false'); navToggle.setAttribute('aria-expanded', 'false'); }
    });
  }
  var header = document.querySelector('.header');
  function onScroll() { if (header) header.classList.toggle('header--scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('is-visible'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el, i) { el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms'; io.observe(el); });
})();
