/* =========================================================
   Libbie Curtis — Portfolio interactions
   - mobile menu
   - sticky header (hides on scroll down, returns on scroll up)
   - page fade transitions
   - scroll reveal animations
   - subtle parallax on decorative stars
   - overscroll color matches the nearest page edge
   - reading progress bar on case studies
   All motion is skipped when the visitor prefers reduced motion.
   ========================================================= */
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };

  /* ---------- page fade in / out ---------- */
  function loaded() { document.body.classList.add('is-loaded'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loaded); else loaded();
  window.addEventListener('pageshow', function (e) {
    document.body.classList.remove('is-leaving');
    if (e.persisted) loaded();
  });
  if (!reduce) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var href = a.getAttribute('href');
      if (a.target === '_blank' || a.hasAttribute('download') || !href || href.charAt(0) === '#' ||
          /^(mailto:|tel:|https?:)/i.test(href)) return;
      e.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(function () { window.location.href = a.href; }, 230);
    });
  }

  /* ---------- header: wrap, sticky behaviour ---------- */
  var header = document.querySelector('.site-header');
  var skip = document.querySelector('.skip');
  var wrap = null;
  if (header) {
    wrap = document.createElement('div');
    wrap.className = 'header-wrap';
    header.parentNode.insertBefore(wrap, header);
    wrap.appendChild(header);
  }

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector('.menu-btn');
  function setOpen(open) {
    if (!header || !btn) return;
    header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open && wrap) wrap.classList.remove('hidden');
  }
  if (btn) {
    btn.addEventListener('click', function () { setOpen(!header.classList.contains('menu-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', function (e) { if (!header.contains(e.target)) setOpen(false); });
    window.matchMedia('(min-width: 761px)').addEventListener('change', function () { setOpen(false); });
  }

  /* ---------- reading progress (case study pages) ---------- */
  var progress = null;
  if (document.querySelector('.cs-head') || document.querySelector('.proposal')) {
    progress = document.createElement('div');
    progress.className = 'progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);
  }

  /* ---------- parallax targets ---------- */
  var parallax = reduce ? [] : Array.prototype.slice.call(document.querySelectorAll('.stars-bg, .deco-star'))
    .map(function (el) {
      el.classList.add('parallax');
      return { el: el, speed: el.classList.contains('stars-bg') ? 0.12 : 0.22 };
    });

  /* ---------- one scroll handler for everything ---------- */
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);

    doc.classList.toggle('at-bottom', y > max / 2);

    if (wrap) {
      wrap.classList.toggle('scrolled', y > 10);
      var menuOpen = header.classList.contains('menu-open');
      if (!reduce && !menuOpen && y > 240 && y > lastY + 4) wrap.classList.add('hidden');
      else if (y < lastY - 4 || y <= 240) wrap.classList.remove('hidden');
    }

    if (progress) progress.style.transform = 'scaleX(' + Math.min(1, y / max) + ')';

    for (var i = 0; i < parallax.length; i++) {
      var p = parallax[i], r = p.el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
      var offset = (r.top + r.height / 2 - window.innerHeight / 2) * -p.speed;
      p.el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
    }

    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; raf(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  if (skip) skip.addEventListener('click', function () { if (wrap) wrap.classList.remove('hidden'); });

  /* ---------- scroll reveal ---------- */
  if (reduce || !('IntersectionObserver' in window)) return;

  // [selector, variant, stagger-in-seconds]
  var groups = [
    ['.band h2', 'reveal--fade', 0], ['.band p', '', 0.12],
    ['.edu h2, .edu .lines p', '', 0.1], ['.edu-blocks div', 'reveal--right', 0.15],
    ['.skills li', 'reveal--zoom', 0.05],
    ['.recent h2, .more h2', '', 0], ['.card', '', 0.12],
    ['.works-grid .work', 'reveal--zoom', 0.1], ['.view-all', '', 0],
    ['.site-footer h2, .site-footer .thanks p', 'reveal--left', 0.1], ['.contact-list li', 'reveal--right', 0.1],
    ['.cs-head > *', '', 0.12], ['.ov-card', '', 0.15],
    ['.feature h2, .feature p', '', 0.08], ['.feature img', 'reveal--zoom', 0],
    ['.sr-problems h2, .sr-solutions h2, .bullets li', '', 0.08],
    ['.sr-phones img', '', 0.15], ['.sr-affinity', 'reveal--zoom', 0],
    ['.process > *', '', 0.1], ['.ne-proposal > *', '', 0.12],
    ['.principle .inner', 'reveal--left', 0], ['.shot', 'reveal--fade', 0],
    ['.m-text h2, .m-text p, .m-type h2, .m-type p', '', 0.1], ['.m-slice', 'reveal--fade', 0],
    ['.resume img, .proposal img', 'reveal--zoom', 0],
    ['.glass', 'reveal--zoom', 0], ['.panel', '', 0.12]
  ];

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  var seen = new Set();
  groups.forEach(function (g) {
    var els = document.querySelectorAll(g[0]);
    var counters = new Map();
    els.forEach(function (el) {
      if (seen.has(el) || el.closest('.hero')) return;
      seen.add(el);
      var parent = el.parentElement;
      var n = counters.get(parent) || 0;
      counters.set(parent, n + 1);
      el.classList.add('reveal');
      if (g[1]) el.classList.add(g[1]);
      if (g[2]) el.style.setProperty('--d', Math.min(n * g[2], 0.6) + 's');
      // anything already on screen at load shows immediately (no flash)
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    });
  });

  /* images fade in when they finish loading */
  document.querySelectorAll('main img').forEach(function (img) {
    if (img.closest('.hero') || img.classList.contains('stars-bg') || img.complete) return;
    img.classList.add('fade-img');
    img.addEventListener('load', function () { img.classList.add('loaded'); }, { once: true });
    img.addEventListener('error', function () { img.classList.add('loaded'); }, { once: true });
  });
})();
