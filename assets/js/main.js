/* The Crafty Cookie — concept site interactions */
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
      if (window.innerWidth > 880) setNav(false);
    });
  }

  /* ---------- Menu filter ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var dishes = Array.prototype.slice.call(document.querySelectorAll('.dish'));
  var countEl = document.getElementById('menu-count');
  var total = dishes.length;

  function applyFilter(key) {
    var shown = 0;
    dishes.forEach(function (dish) {
      var match = key === 'all' || dish.getAttribute('data-cat') === key;
      dish.classList.toggle('is-hidden', !match);
      dish.classList.remove('is-shown');
      if (match) {
        shown += 1;
        /* re-trigger the small entrance animation */
        void dish.offsetWidth;
        dish.classList.add('is-shown');
      }
    });
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === key ? 'true' : 'false');
    });
    if (countEl) {
      countEl.textContent = 'Showing ' + shown + ' of ' + total;
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      applyFilter(chip.getAttribute('data-filter'));
    });
  });

  /* ---------- Gallery lightbox ---------- */
  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var dialog = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-caption');
  var lbCount = document.getElementById('lb-count');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var lbClose = document.getElementById('lb-close');
  var current = 0;

  var gallery = galleryButtons.map(function (btn) {
    var img = btn.querySelector('img');
    return {
      full: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      caption: btn.getAttribute('data-caption') || ''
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
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  dialog && dialog.addEventListener('close', function () {
    document.body.style.overflow = '';
  });

  dialog && dialog.addEventListener('click', function (e) {
    /* click on the backdrop (outside the inner panel) closes the viewer */
    if (e.target === dialog) closeLightbox();
  });

  galleryButtons.forEach(function (btn, i) {
    btn.addEventListener('click', function () { openLightbox(i); });
  });

  lbPrev && lbPrev.addEventListener('click', function () { show(current - 1); });
  lbNext && lbNext.addEventListener('click', function () { show(current + 1); });
  lbClose && lbClose.addEventListener('click', closeLightbox);

  dialog && dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });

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
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
