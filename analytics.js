// GA4 id lives here only. Same stream the PRO Marketplace listing reports to.
(function () {
  var ID = 'G-YCW1F4Q44K';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);

  // Carry the landing query string (gclid, utm) onto CTA links.
  document.addEventListener('DOMContentLoaded', function () {
    if (!location.search) return;
    var links = document.querySelectorAll('a[data-cta]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href');
      var extra = href.indexOf('?') === -1 ? location.search : '&' + location.search.slice(1);
      links[i].setAttribute('href', href + extra);
    }
  });

  // One event per CTA click. Navigation is not delayed.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-cta]');
    if (!a) return;
    gtag('event', 'comparison_cta_click', {
      page: location.pathname,
      position: a.getAttribute('data-cta'),
      destination: a.href,
      transport_type: 'beacon'
    });
  });
})();
