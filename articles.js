// Article pages get an "On this page" list. The list page gets its topic tabs.
(function () {
  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function buildContents(body) {
    var headings = body.querySelectorAll('h2');
    if (headings.length < 3) return;
    var used = {};
    var nav = document.createElement('nav');
    nav.className = 'toc';
    nav.setAttribute('aria-labelledby', 'toc-heading');
    var title = document.createElement('h2');
    title.id = 'toc-heading';
    title.textContent = 'On this page';
    var list = document.createElement('ol');
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      if (!h.id) {
        var base = slug(h.textContent) || 'section';
        var id = base;
        for (var n = 2; used[id] || document.getElementById(id); n++) id = base + '-' + n;
        h.id = id;
      }
      used[h.id] = true;
      var link = document.createElement('a');
      link.href = '#' + h.id;
      link.textContent = h.textContent;
      var item = document.createElement('li');
      item.appendChild(link);
      list.appendChild(item);
    }
    nav.appendChild(title);
    nav.appendChild(list);
    headings[0].parentNode.insertBefore(nav, headings[0]);
  }

  function setupTabs(tabs) {
    var links = tabs.querySelectorAll('a[data-topic]');
    var entries = document.querySelectorAll('.article-entry');

    function show(topic) {
      var known = false;
      for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute('data-topic') === topic) known = true;
      }
      if (!known) topic = '';
      for (i = 0; i < links.length; i++) {
        if (links[i].getAttribute('data-topic') === topic) links[i].setAttribute('aria-current', 'true');
        else links[i].removeAttribute('aria-current');
      }
      var lead = null;
      for (i = 0; i < entries.length; i++) {
        entries[i].hidden = topic !== '' && entries[i].getAttribute('data-topic') !== topic;
        entries[i].classList.remove('is-lead');
        if (!lead && !entries[i].hidden) lead = entries[i];
      }
      if (lead) lead.classList.add('is-lead');
    }

    function fromHash() {
      var m = /^#topic=(.+)$/.exec(location.hash);
      var topic = '';
      if (m) {
        try {
          topic = decodeURIComponent(m[1]);
        } catch (err) {
          topic = '';
        }
      }
      show(topic);
    }

    tabs.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-topic]');
      if (!a) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var topic = a.getAttribute('data-topic');
      history.replaceState(null, '', topic ? '#topic=' + topic : location.pathname);
      show(topic);
    });
    window.addEventListener('hashchange', fromHash);
    tabs.hidden = false;
    fromHash();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var body = document.querySelector('.article-body');
    if (body) buildContents(body);
    var tabs = document.querySelector('.topic-tabs');
    if (tabs) setupTabs(tabs);
  });
})();
