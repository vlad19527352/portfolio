(function () {
  'use strict';

  // ---------- Вкладки работ ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"]'));

  function activate(tab, opts) {
    opts = opts || {};
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p) {
      p.hidden = p.id !== tab.dataset.panel;
    });
    if (opts.focus) tab.focus();
    if (opts.scroll) {
      var top = tab.closest('.tabs-wrap').getBoundingClientRect().bottom + window.scrollY - 8;
      if (window.scrollY > top || opts.scroll === 'always') {
        window.scrollTo({ top: Math.max(0, top - 8), behavior: 'smooth' });
      }
    }
    if (opts.hash) {
      history.replaceState(null, '', '#' + tab.id.replace(/^tab-/, ''));
    }
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      activate(tab, { hash: true, scroll: 'always' });
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        activate(next, { focus: true, hash: true });
      }
    });
  });

  // Открыть вкладку по хешу: #velobyke, #d1 и т. д.
  function fromHash() {
    var id = location.hash.replace(/^#/, '');
    if (!id) return;
    var tab = document.getElementById('tab-' + id);
    if (tab) activate(tab, { scroll: 'always' });
  }

  window.addEventListener('hashchange', fromHash);
  fromHash();

  // ---------- Лайтбокс для скриншотов ----------
  var box = document.getElementById('lightbox');
  var boxImg = box.querySelector('.lightbox__img');
  var lastFocus = null;

  function openBox(href, alt) {
    lastFocus = document.activeElement;
    boxImg.src = href;
    boxImg.alt = alt || '';
    box.hidden = false;
    box.querySelector('.lightbox__close').focus();
    document.body.style.overflow = 'hidden';
  }

  function closeBox() {
    box.hidden = true;
    boxImg.src = '';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-lightbox]');
    if (link) {
      e.preventDefault();
      var img = link.querySelector('img');
      openBox(link.getAttribute('href'), img ? img.alt : '');
    }
  });

  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lightbox__close')) closeBox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !box.hidden) closeBox();
  });
})();
