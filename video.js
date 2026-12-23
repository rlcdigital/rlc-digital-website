// Loads the YouTube player only after a visitor presses play.
// Without this script the link opens the video on YouTube.
(function () {
  var link = document.querySelector('a.video-facade');
  if (!link) return;

  link.addEventListener('click', function (e) {
    // Modified and non main button clicks keep the browser's own link handling.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();

    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + link.getAttribute('data-video-id') + '?autoplay=1&rel=0';
    frame.title = 'Timesheet Management PRO';
    frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('loading', 'lazy');

    link.parentNode.replaceChild(frame, link);
    frame.focus();

    if (window.gtag) {
      window.gtag('event', 'video_play', { video_title: 'Timesheet Management PRO' });
    }
  });
})();
