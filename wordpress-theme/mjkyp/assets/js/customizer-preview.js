/* MJKYP — Customizer live preview */
(function ($) {
  'use strict';
  // Brand subtitle
  wp.customize('mjkyp_brand_tagline', function (v) { v.bind(function (newval) {
    $('.mjkyp-brand-tag').text(newval || $('meta[name="description"]').attr('content') || '');
  });});
  // Logo height
  wp.customize('mjkyp_logo_height', function (v) { v.bind(function (newval) {
    var h = parseInt(newval || 44, 10);
    var css = '.mjkyp-brand-link .custom-logo,.mjkyp-brand-mark img,.mjkyp-brand-mark svg{max-height:' + h + 'px}.mjkyp-brand-mark{width:' + (h + 2) + 'px;height:' + (h + 2) + 'px}';
    var el = document.getElementById('mjkyp-customizer-live'); if (!el) { el = document.createElement('style'); el.id = 'mjkyp-customizer-live'; document.head.appendChild(el); }
    el.appendChild(document.createTextNode("\n" + css));
  });});
  // CTA label
  wp.customize('mjkyp_cta_label', function (v) { v.bind(function (newval) {
    $('.mjkyp-cta').contents().filter(function(){return this.nodeType===3;}).first().replaceWith(document.createTextNode(newval));
  });});
  // Colors
  function setVar(name, value) {
    document.documentElement.style.setProperty(name, value);
  }
  wp.customize('mjkyp_color_saffron', function (v) { v.bind(function (n) { setVar('--mjkyp-saffron', n); }); });
  wp.customize('mjkyp_color_gold',    function (v) { v.bind(function (n) { setVar('--mjkyp-gold',    n); }); });
  wp.customize('mjkyp_color_ink',     function (v) { v.bind(function (n) { setVar('--mjkyp-ink',     n); }); });
  wp.customize('mjkyp_color_cream',   function (v) { v.bind(function (n) { setVar('--mjkyp-cream',   n); }); });
  // Footer quote
  wp.customize('mjkyp_footer_quote', function (v) { v.bind(function (n) {
    $('.mjkyp-footer-quote').html('“' + n + '”');
  });});
  wp.customize('mjkyp_footer_quote_author', function (v) { v.bind(function (n) {
    $('.mjkyp-footer-quote-by').html('— ' + n);
  });});
  wp.customize('mjkyp_footer_mantra', function (v) { v.bind(function (n) {
    $('.mjkyp-footer-mantra').text(n);
  });});
  wp.customize('mjkyp_footer_copyright', function (v) { v.bind(function (n) {
    var fallback = '© ' + new Date().getFullYear() + ' ' + ($('.mjkyp-brand-name').first().text() || 'MJKYP') + '. Offered in service.';
    $('.mjkyp-footer-bottom > span').first().html(n || fallback);
  });});
})(jQuery);
