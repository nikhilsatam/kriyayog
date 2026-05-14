/* MJKYP — Elementor widgets JS · countdown + carousel + quote rotator */
(function () {
  'use strict';

  function pad(n) { return String(n).padStart(2, '0'); }

  // Saturday at given IST time. Returns next future occurrence in ms (Date).
  function nextSaturdayIST(hourIST, minIST) {
    // IST = UTC+5:30. Convert to UTC by subtracting 5h30m.
    const istOffsetMin = 5 * 60 + 30;
    const totalMin = hourIST * 60 + minIST - istOffsetMin;
    let h = Math.floor(((totalMin % 1440) + 1440) % 1440 / 60);
    let m = ((totalMin % 60) + 60) % 60;
    const now = new Date();
    const t = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), h, m, 0));
    while (t.getUTCDay() !== 6 || t.getTime() <= now.getTime()) {
      t.setUTCDate(t.getUTCDate() + 1);
    }
    return t;
  }

  function initCountdowns() {
    document.querySelectorAll('[data-mjkypw-countdown]').forEach(function (el) {
      const hour = parseInt(el.getAttribute('data-hour') || '17', 10);   // 17 = 5 PM
      const min  = parseInt(el.getAttribute('data-min')  || '30', 10);
      const dEl = el.querySelector('[data-d]');
      const hEl = el.querySelector('[data-h]');
      const mEl = el.querySelector('[data-m]');
      const sEl = el.querySelector('[data-s]');
      if (!dEl || !hEl || !mEl || !sEl) return;
      const target = nextSaturdayIST(hour, min);
      function tick() {
        const diff = Math.max(0, target.getTime() - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        dEl.textContent = pad(d); hEl.textContent = pad(h); mEl.textContent = pad(m); sEl.textContent = pad(s);
      }
      tick();
      const id = setInterval(tick, 1000);
      el._mjkypwTimer = id;
    });
  }

  function initCarousels() {
    document.querySelectorAll('[data-mjkypw-carousel]').forEach(function (root) {
      const slides = Array.from(root.querySelectorAll('.mjkypw-carousel-slide'));
      const dots = Array.from(root.querySelectorAll('.mjkypw-carousel-dots button'));
      if (slides.length < 2) return;
      let i = 0;
      function go(n) {
        slides[i].classList.remove('is-active');
        if (dots[i]) dots[i].classList.remove('is-active');
        i = (n + slides.length) % slides.length;
        slides[i].classList.add('is-active');
        if (dots[i]) dots[i].classList.add('is-active');
      }
      dots.forEach(function (d, idx) { d.addEventListener('click', function () { go(idx); }); });
      const interval = parseInt(root.getAttribute('data-interval') || '6000', 10);
      setInterval(function () { go(i + 1); }, interval);
    });
  }

  function initQuoteRotators() {
    document.querySelectorAll('[data-mjkypw-quote]').forEach(function (root) {
      const items = root.querySelectorAll('.mjkypw-quote-item');
      if (items.length < 2) return;
      let i = 0;
      items[0].classList.add('is-active');
      const textEl = root.querySelector('.mjkypw-quote-text');
      const byEl   = root.querySelector('.mjkypw-quote-by');
      const interval = parseInt(root.getAttribute('data-interval') || '5500', 10);
      setInterval(function () {
        i = (i + 1) % items.length;
        const it = items[i];
        if (textEl) { textEl.style.opacity = 0; setTimeout(function(){ textEl.textContent = '“' + (it.getAttribute('data-text') || '') + '”'; textEl.style.opacity = 1; }, 350); }
        if (byEl)  { byEl.textContent = '— ' + (it.getAttribute('data-by') || ''); }
      }, interval);
    });
  }

  function boot() { initCountdowns(); initCarousels(); initQuoteRotators(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // Re-init when Elementor preview refreshes
  if (window.elementorFrontend) {
    window.elementorFrontend.hooks && window.elementorFrontend.hooks.addAction && window.elementorFrontend.hooks.addAction('frontend/element_ready/global', boot);
  }
})();
