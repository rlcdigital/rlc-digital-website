// GA4 id lives here only. Same stream the PRO Marketplace listing reports to.
(function () {
  var ID = 'G-YCW1F4Q44K';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);

  // With a landing query string (gclid, utm), carry it onto CTA links. Without one,
  // tag every Marketplace link with utm_source=rlc.digital and the page as the campaign.
  document.addEventListener('DOMContentLoaded', function () {
    var i, href, extra;
    if (location.search) {
      var ctas = document.querySelectorAll('a[data-cta]');
      for (i = 0; i < ctas.length; i++) {
        href = ctas[i].getAttribute('href');
        extra = href.indexOf('?') === -1 ? location.search : '&' + location.search.slice(1);
        ctas[i].setAttribute('href', href + extra);
      }
      return;
    }
    var parts = location.pathname.split('/').filter(function (s) { return s; });
    var campaign = encodeURIComponent(parts.length ? parts[parts.length - 1] : 'home');
    var tags = 'utm_source=rlc.digital&utm_medium=referral&utm_campaign=' + campaign;
    var links = document.querySelectorAll('a[href*="marketplace.atlassian.com/apps/"]');
    for (i = 0; i < links.length; i++) {
      href = links[i].getAttribute('href');
      links[i].setAttribute('href', href + (href.indexOf('?') === -1 ? '?' : '&') + tags);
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
