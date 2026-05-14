/* MJKYP — Theme JS · smooth scroll, scroll state, mobile menu, mega menu a11y */
(function () {
  'use strict';
  const body = document.body;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Scrolled state for floating navbar
  function onScroll() {
    if (window.scrollY > 40) body.classList.add('scrolled');
    else body.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Lenis smooth scroll (if loaded & motion allowed)
  if (!prefersReduced && typeof window.Lenis === 'function') {
    try {
      const lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    } catch (e) { /* noop */ }
  }

  // ── Mobile menu toggle
  const toggle = document.querySelector('.mjkyp-menu-toggle');
  const panel = document.getElementById('mjkyp-mobile-menu');
  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      if (open) panel.setAttribute('hidden', '');
      else panel.removeAttribute('hidden');
    });
  }

  // ── Mega menu keyboard support
  document.querySelectorAll('.mjkyp-menu li.menu-item-has-children > a').forEach(function (a) {
    a.setAttribute('aria-haspopup', 'true');
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('focus', function () { a.setAttribute('aria-expanded', 'true'); });
    a.addEventListener('blur',  function () { a.setAttribute('aria-expanded', 'false'); });
  });

  // ── IntersectionObserver reveal-on-scroll (opt-in via [data-mjkyp-reveal])
  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('mjkyp-revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '-40px 0px' });
    document.querySelectorAll('[data-mjkyp-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('[data-mjkyp-reveal]').forEach(function (el) { el.classList.add('mjkyp-revealed'); });
  }
})();
