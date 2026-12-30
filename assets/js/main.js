/* The Crafty Cookie — concept site interactions (v2) */
(function () {
  'use strict';

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    var setNav = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      links.classList.toggle('open', open);
    };
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setNav(false);
    });
  }

  /* ---------- Menu filter ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var tickets = Array.prototype.slice.call(document.querySelectorAll('.ticket'));
  var countEl = document.getElementById('menu-count');
  var total = tickets.length;

  function applyFilter(key) {
    var shown = 0;
    tickets.forEach(function (t) {
      var match = key === 'all' || t.getAttribute('data-cat') === key;
      t.classList.toggle('is-hidden', !match);
      t.classList.remove('is-shown');
      if (match) {
        shown += 1;
        void t.offsetWidth; /* restart the small entrance animation */
        t.classList.add('is-shown');
      }
    });
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === key ? 'true' : 'false');
    });
    if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + total;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      applyFilter(chip.getAttribute('data-filter'));
    });
  });

  /* ---------- Gallery lightbox ---------- */
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile'));
  var dialog = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-caption');
  var lbCount = document.getElementById('lb-count');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var lbClose = document.getElementById('lb-close');
  var current = 0;

  var gallery = tiles.map(function (tile) {
    var img = tile.querySelector('img');
    return {
      full: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      caption: tile.getAttribute('data-caption') || ''
    };
  });

  function show(index) {
    if (!gallery.length) return;
    current = (index + gallery.length) % gallery.length;
    var item = gallery[current];
    lbImg.src = item.full;
    lbImg.alt = item.alt;
    lbCap.textContent = item.caption;
    lbCount.textContent = (current + 1) + ' / ' + gallery.length;
  }

  function openLightbox(index) {
    if (!dialog) return;
    show(index);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  if (dialog) {
    dialog.addEventListener('close', function () { document.body.style.overflow = ''; });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeLightbox(); });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });
  }

  tiles.forEach(function (tile, i) {
    tile.addEventListener('click', function () { openLightbox(i); });
  });
  if (lbPrev) lbPrev.addEventListener('click', function () { show(current - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { show(current + 1); });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
