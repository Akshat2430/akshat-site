/* Shared page motion (Dec 2026, branch motion-hero). Loaded on the homepage, About
 * and Work; the homepage hero has its own script (hero-motion.js).
 *
 * Everything keys off classes the pages already have, so build.js output and
 * the static HTML stay untouched. Progressive enhancement only: nothing is
 * hidden until this script has set up its observers (.motion-ready), and
 * reduced motion skips it entirely.
 *
 *  - Page titles: words rise from behind their line.
 *  - Scroll reveals: blocks fade up as they enter, staggered within a group.
 *  - Operator "How bets stall": each failure is struck through as its row
 *    arrives, then the fix slides in beside it. The pitch, acted out.
 *  - Numbers count up once (evidence strip).
 *  - Homepage org-chart doodle draws itself in when it scrolls into view.
 *  - About travel map: the dashed route draws as you scroll; photos drop in
 *    like prints being pinned, and drift at their own speed.
 */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  var root = document.documentElement;
  var main = document.querySelector('main');
  if (!main) return;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* Page title: split into words (text nodes only; <br> and inline tags stay). */
  all('main h1.page-title:not(.chooser-headline)').forEach(function (h1) {
    var i = 0;
    all('*', h1).concat([h1]).forEach(function (el) {
      Array.prototype.slice.call(el.childNodes).forEach(function (node) {
        if (node.nodeType !== 3 || !node.textContent.trim()) return;
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = document.createElement('span'); w.className = 'w';
          var inner = document.createElement('span'); inner.className = 'wi';
          inner.style.setProperty('--i', i++); inner.textContent = part;
          w.appendChild(inner); frag.appendChild(w);
        });
        node.replaceWith(frag);
      });
    });
    h1.classList.add('split-title');
  });

  /* Scroll reveals. Siblings that arrive together stagger. */
  var REVEAL = [
    'main h2.section-title', '.stall-head', '.stall-entry', '.bet-card', '.bets-close',
    '.evidence-strip > *', '.logo-wall-label', '.logo-wall-list > li',
    '.work-row', '.dispatch-heading', '.cta-block',
    '.case-bucket-head', '.case-bucket-blurb', '.case-card',
    '.glance-list > *', '.about-quote', '.result-list > li', '.picked-up > *:not(h2)',
    '.faq-q', '.faq-a', '.map-text', '.about-body'
  ].join(',');
  var targets = all(REVEAL, main).filter(function (el) { return !el.closest('.hero, .chooser-intro'); });
  var stallRows = all('.stall-row', main);

  var io = new IntersectionObserver(function (entries) {
    var batch = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
    batch.forEach(function (el, n) {
      io.unobserve(el);
      el.style.setProperty('--rv-i', n);
      el.classList.add('rv-in');
      if (el.classList.contains('stall-row')) el.classList.add('is-struck');
      if (el.hasAttribute('data-count-ready')) countUp(el);
      // Hand the element back to its own hover transitions once it has arrived.
      setTimeout(function () { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rv-i'); }, 1400 + n * 80);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  /* Count-up: ">80%" → 0..80 keeping the prefix and suffix. */
  all('.evidence-strip strong').forEach(function (el) {
    var m = el.textContent.match(/^(\D*)(\d+)(\D*)$/);
    if (!m) return;
    el.setAttribute('data-final', el.textContent);
    el.setAttribute('aria-label', el.textContent);
    var host = el.closest('.evidence-strip > *') || el;
    host.setAttribute('data-count-ready', '');
    host._count = { el: el, pre: m[1], n: +m[2], post: m[3] };
    el.textContent = m[1] + '0' + m[3];
  });
  function countUp(host) {
    var c = host._count; if (!c) return;
    var t0 = performance.now(), dur = c.n > 10 ? 1300 : 700;
    (function tick(now) {
      var p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      c.el.textContent = c.pre + Math.round(c.n * e) + c.post;
      if (p < 1) requestAnimationFrame(tick); else c.el.textContent = c.el.getAttribute('data-final');
    })(t0);
  }

  // Anything already on screen at load is left visible (no flicker); it just
  // gets its strike or count. Everything below the fold waits to be revealed.
  var vh0 = window.innerHeight;
  targets.concat(stallRows).forEach(function (el) {
    var r = el.getBoundingClientRect();
    if (r.top < vh0 * 0.92 && r.bottom > 0) {
      if (el.classList.contains('stall-row')) setTimeout(function () { el.classList.add('is-struck'); }, 700);
      if (el.hasAttribute('data-count-ready')) setTimeout(function () { countUp(el); }, 450);
      return;
    }
    el.classList.add('rv'); io.observe(el);
  });


  /* Org-chart doodle (homepage, under the fold): ink draws in once it's in view, labels follow. */
  var doodle = document.querySelector('.hero-doodle:not(.stage-doodle) svg');
  if (doodle) {
    all('.d-ink path, .d-arrow, .d-spark path', doodle).forEach(function (p, n) {
      p.setAttribute('pathLength', '1');
      p.style.setProperty('--d', n);
      p.classList.add('draw');
    });
    doodle.classList.add('will-draw');
    var dio = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      dio.disconnect();
      doodle.classList.remove('will-draw');
      doodle.classList.add('is-drawing');
    }, { threshold: 0.4 });
    dio.observe(doodle);
  }

  /* About travel map: route connectors draw with scroll, photos drift. */
  var connectors = all('.map-connector');
  var svgNS = 'http://www.w3.org/2000/svg';
  connectors.forEach(function (svg, k) {
    var path = svg.querySelector('path');
    if (!path) return;
    var id = 'route-mask-' + k;
    var mask = document.createElementNS(svgNS, 'mask');
    mask.setAttribute('id', id); mask.setAttribute('maskUnits', 'userSpaceOnUse');
    var reveal = path.cloneNode();
    reveal.setAttribute('pathLength', '1');
    reveal.setAttribute('class', 'route-reveal');
    mask.appendChild(reveal);
    var defs = document.createElementNS(svgNS, 'defs'); defs.appendChild(mask);
    svg.insertBefore(defs, svg.firstChild);
    path.setAttribute('mask', 'url(#' + id + ')');
    svg._reveal = reveal;
  });
  var frames = all('.map-photos .photo-frame');
  frames.forEach(function (f, n) { f.classList.add('drop'); f.style.setProperty('--drop-i', n % 3); });
  var frameIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var f = e.target; f.classList.add('dropped'); frameIO.unobserve(f);
      setTimeout(function () { f.classList.remove('drop', 'dropped'); }, 1400);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });
  frames.forEach(function (f) { frameIO.observe(f); });

  var photosBlocks = all('.map-photos');
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var vh = window.innerHeight;
      connectors.forEach(function (svg) {
        if (!svg._reveal) return;
        var r = svg.getBoundingClientRect();
        var p = clamp((vh * 0.8 - r.top) / (r.height + vh * 0.25), 0, 1);
        svg._reveal.style.strokeDashoffset = (1 - p).toFixed(3);
      });
      // Photos drift slightly slower than the page: a little depth, no more.
      photosBlocks.forEach(function (b, n) {
        var r = b.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var c = (r.top + r.height / 2 - vh / 2) / vh;
        b.style.transform = 'translate3d(0,' + (c * (n % 2 ? -26 : -18)).toFixed(1) + 'px,0)';
      });
    });
  }
  if (connectors.length || photosBlocks.length) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  // Only now hide what's waiting to be revealed.
  root.classList.add('motion-ready');
})();
