/* Site motion layer (Dec 2026 redesign). GSAP 3.13 (ScrollTrigger, SplitText) and
 * Lenis, vendored in public/vendor/.
 *
 * Progressive: the HTML and site.css are the finished page. This file runs only
 * when the libraries loaded and motion is allowed, sets every starting state
 * itself, and ends on the state the static page already shows. Anything on
 * screen at load is never hidden.
 *
 *  1. Load: the page headline rises line by line; the rest of the first screen follows.
 *  2. Reveals: rows, cards and section heads rise in as they arrive (every page).
 *  3. Numbers count up once (case outcomes, follower counts).
 *  4. Homepage: the org chart inks itself and acts out "Akshat, then your team" with
 *     the scroll; logos drift; the three bets pin and slide sideways, each drawing
 *     acting out its problem.
 *  5. About: the journey pins and runs sideways, the route filling in as you go.
 *     On narrow screens the dashed route between stops draws with the scroll.
 *  6. Contact (every page): the headline's words light up; the underline draws.
 */
(function () {
  'use strict';
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(window.SplitText);

  var root = document.documentElement;
  var main = document.querySelector('main');
  if (!main) return;
  root.classList.add('motion-on');

  var nav = document.querySelector('.nav');
  function navH() { return nav ? nav.offsetHeight : 0; }
  function all(sel, ctx) { return gsap.utils.toArray((ctx || document).querySelectorAll(sel)); }
  function belowFold(el) { return el.getBoundingClientRect().top > window.innerHeight * 0.92; }

  // Smooth scroll, driven by GSAP's ticker so pins and scrubs stay in step.
  if (window.Lenis) {
    var lenis = new Lenis({ lerp: 0.1, anchors: { offset: -navH() - 16 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  // A stroke that inks itself from nothing to its full length.
  function inkable(els) {
    els = gsap.utils.toArray(els);
    els.forEach(function (p) { p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1'; });
    return els;
  }

  /* 1. Load ---------------------------------------------------------------- */
  var h1 = main.querySelector('h1');
  if (h1 && window.SplitText) {
    var split = SplitText.create(h1, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
    gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay: 0.15 });
  }
  var firstScreen = all('.hero .lead, .hero .actions, .hero .obsession, .hero .proof-line, .stage-doodle, .page-head .lead, .page-art, .about-updated, .case-back, .case-hero .lead, .case-meta')
    .filter(function (el) { return !belowFold(el); });
  if (firstScreen.length) gsap.from(firstScreen, { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.5 });

  /* 2. Reveals ------------------------------------------------------------- */
  var REVEAL = [
    '.section-head > *', '.case-bucket-head', '.case-row', '.case-section h2', '.case-section .prose',
    '.outcome', '.learning', '.case-nav-link',
    '.talks-photo', '.talk', '.audience-line', '.writing-card', '.byline-title', '.byline-list li', '.follow-card', '.collab-line',
    '.about-face', '.about-intro .prose > p', '.glance-list > div', '.picked-grid > div', '.offer-list > div', '.offer-notes > p',
    '.about-quote', '.result-list li', '.faq-item',
    '.contact-head', '.contact-sub', '.capacity', '.contact .actions', '.contact-fallback', '.contact-form-mount', '.signoff'
  ].join(',');
  var reveal = all(REVEAL, main).filter(function (el) {
    return belowFold(el) && !el.closest('.bets-track, .journey-track, .hero');
  });
  if (reveal.length) {
    gsap.set(reveal, { y: 28, opacity: 0 });
    ScrollTrigger.batch(reveal, {
      start: 'top 88%',
      once: true,
      onEnter: function (batch) { gsap.to(batch, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.07, overwrite: true, clearProps: 'transform,opacity' }); }
    });
  }

  /* 3. Count-ups ----------------------------------------------------------- */
  all('.outcome-num, .follow-num').forEach(function (el) {
    var final = el.textContent.trim();
    var m = final.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m || !belowFold(el)) return;
    var target = parseFloat(m[2].replace(/,/g, ''));
    var dec = (m[2].split('.')[1] || '').length;
    var obj = { v: 0 };
    el.textContent = m[1] + (0).toFixed(dec) + m[3];
    gsap.to(obj, {
      v: target, duration: target > 10 ? 1.4 : 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: function () { el.textContent = m[1] + obj.v.toFixed(dec) + m[3]; },
      onComplete: function () { el.textContent = final; }
    });
  });

  var mm = gsap.matchMedia();

  /* 4. Homepage ------------------------------------------------------------ */
  mm.add('(min-width: 60rem)', function () {
    root.classList.add('motion-wide');

    var chart = document.querySelector('.proof .hero-doodle');
    if (chart) {
      var ink = inkable(chart.querySelectorAll('.d-ink path, .d-gap path, .d-arrow, .d-spark path'));
      gsap.set(ink, { strokeDashoffset: 1 });
      gsap.set(chart.querySelectorAll('.d-label text, .d-note, .d-q'), { opacity: 0 });
      var states = [['gap', 'your bet lives here.'], ['me', 'now it lives with me.'], ['team', 'until it runs without me.']];
      var note = chart.querySelector('.d-note');
      gsap.timeline({ scrollTrigger: { trigger: '.proof', start: 'top 95%', end: 'bottom 55%', scrub: 0.5,
        onUpdate: function (self) {
          var i = self.progress < 0.55 ? 0 : self.progress < 0.8 ? 1 : 2;
          if (chart.dataset.state !== states[i][0]) { chart.dataset.state = states[i][0]; note.textContent = states[i][1]; }
        } } })
        .to(ink, { strokeDashoffset: 0, ease: 'none', stagger: 0.04, duration: 0.3 }, 0)
        .to(chart.querySelectorAll('.d-label text, .d-q, .d-note'), { opacity: 1, ease: 'none', duration: 0.15 }, 0.25);
    }
    // Move the image, not the cell: a transformed cell would cut the logo's
    // multiply blend off from the band behind it and show its white box.
    all('.logo-wall-list img').forEach(function (img, i) {
      var speed = [18, -12, 26, -20][i % 4];
      gsap.fromTo(img, { y: speed }, { y: -speed, ease: 'none', scrollTrigger: { trigger: '.proof', start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    var track = document.querySelector('.bets-track');
    if (track) {
      var slide = gsap.to(track, {
        x: function () { return -(track.scrollWidth - window.innerWidth); },
        ease: 'none',
        scrollTrigger: { trigger: '.bets', start: function () { return 'top top+=' + navH(); }, end: function () { return '+=' + (track.scrollWidth - window.innerWidth); }, pin: true, scrub: 0.8, invalidateOnRefresh: true }
      });
      var onArrive = function (panel, build) {
        if (!panel) return;
        var tl = gsap.timeline({ paused: true });
        build(tl, panel);
        ScrollTrigger.create({ trigger: panel, containerAnimation: slide, start: 'left 72%', end: 'center center', scrub: 0.6, animation: tl });
      };
      var panels = all('.bet-panel');
      // Too many ideas: the list is crossed out item by item; one survives and gets circled.
      onArrive(panels[0], function (tl, p) {
        tl.from(inkable(p.querySelectorAll('.strike')), { strokeDashoffset: 1, stagger: 0.12, duration: 0.3, ease: 'none' })
          .from(inkable(p.querySelectorAll('.circle')), { strokeDashoffset: 1, duration: 0.35, ease: 'none' })
          .from(inkable(p.querySelectorAll('.note-line')), { strokeDashoffset: 1, duration: 0.25, ease: 'none' }, '-=0.1')
          .from(p.querySelectorAll('.note'), { opacity: 0, duration: 0.2 }, '<');
      });
      // Launched, then ignored: every seat lights up at launch, then all but one go dark and doze off.
      onArrive(panels[1], function (tl, p) {
        tl.from(inkable(p.querySelectorAll('.bracket')), { strokeDashoffset: 1, duration: 0.3, ease: 'none' })
          .fromTo(p.querySelectorAll('.glow'), { opacity: 0 }, { opacity: 1, stagger: 0.06, duration: 0.15 })
          .fromTo(p.querySelectorAll('.glow:not(.keep)'), { opacity: 1 }, { opacity: 0, stagger: 0.1, duration: 0.2, immediateRender: false })
          .from(p.querySelectorAll('.zz'), { opacity: 0, y: 6, stagger: 0.1, duration: 0.2 }, '<0.1')
          .from(p.querySelectorAll('.spark'), { opacity: 0, scale: 0.5, transformOrigin: '50% 100%', duration: 0.15 })
          .from(inkable(p.querySelectorAll('.note-line')), { strokeDashoffset: 1, duration: 0.2, ease: 'none' }, '<')
          .from(p.querySelectorAll('.note'), { opacity: 0, duration: 0.15 }, '<');
      });
      // It all lives in one head: the process leaves the bubble and the team runs it.
      onArrive(panels[2], function (tl, p) {
        tl.from(p.querySelectorAll('.idea'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.25 })
          .from(inkable(p.querySelectorAll('.flow')), { strokeDashoffset: 1, duration: 0.3, ease: 'none' })
          .from(p.querySelectorAll('.team'), { scale: 0, transformOrigin: '50% 50%', stagger: 0.1, duration: 0.2, ease: 'back.out(2)' })
          .to(p.querySelectorAll('.idea'), { opacity: 0.35, duration: 0.2 }, '<')
          .from(p.querySelectorAll('.note'), { opacity: 0, duration: 0.15 });
      });
      all('.bet-text').forEach(function (t) {
        gsap.from(t.children, { y: 30, opacity: 0, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: t, containerAnimation: slide, start: 'left 85%', end: 'left 55%', scrub: 0.6 } });
      });
    }

    return function () { root.classList.remove('motion-wide'); };
  });

  mm.add('(max-width: 59.99rem)', function () {
    // Narrow screens: no pins; each bet drawing plays once as it scrolls in.
    all('.bet-panel').forEach(function (p) {
      var lines = p.querySelectorAll('.strike, .circle, .flow, .bracket, .note-line');
      inkable(lines);
      gsap.from(lines, { strokeDashoffset: 1, duration: 0.8, stagger: 0.08, ease: 'power1.inOut', scrollTrigger: { trigger: p, start: 'top 75%' } });
      gsap.from(p.querySelectorAll('.team'), { scale: 0, transformOrigin: '50% 50%', stagger: 0.1, duration: 0.4, ease: 'back.out(2)', scrollTrigger: { trigger: p, start: 'top 70%' } });
    });
  });

  /* 5. About: the journey ---------------------------------------------------- */
  var journey = document.querySelector('.journey-track');
  if (journey) {
    mm.add('(min-width: 60rem) and (min-height: 44rem)', function () {
      root.classList.add('journey-wide');
      var pin = journey.closest('.journey-pin');
      var route = journey.querySelector('.journey-route');
      var dist = function () { return journey.scrollWidth - window.innerWidth; };
      var run = gsap.to(journey, {
        x: function () { return -dist(); },
        ease: 'none',
        scrollTrigger: {
          trigger: pin, start: function () { return 'top top+=' + navH(); }, end: function () { return '+=' + dist(); },
          pin: true, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: function (self) { if (route) route.style.setProperty('--route', self.progress.toFixed(4)); }
        }
      });
      all('.map-stop', journey).forEach(function (stop) {
        gsap.from(stop.querySelectorAll('.photo-frame'), { y: 40, opacity: 0, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: stop, containerAnimation: run, start: 'left 95%', end: 'left 60%', scrub: 0.6 } });
        gsap.from(stop.querySelector('.map-text').children, { y: 24, opacity: 0, stagger: 0.04, ease: 'power2.out', scrollTrigger: { trigger: stop, containerAnimation: run, start: 'left 90%', end: 'left 55%', scrub: 0.6 } });
      });
      return function () { root.classList.remove('journey-wide'); };
    });

    mm.add('(max-width: 59.99rem), (max-height: 43.99rem)', function () {
      // The dashed route between stops draws with the scroll: a mask over the dashed path.
      var NS = 'http://www.w3.org/2000/svg';
      all('.map-connector', journey).forEach(function (svg, k) {
        var path = svg.querySelector('path');
        if (!path || svg.querySelector('mask')) return;
        var id = 'route-mask-' + k, mask = document.createElementNS(NS, 'mask'), reveal = path.cloneNode();
        mask.setAttribute('id', id); mask.setAttribute('maskUnits', 'userSpaceOnUse');
        reveal.setAttribute('pathLength', '1');
        reveal.setAttribute('style', 'stroke: white; stroke-width: 4; stroke-dasharray: 1; stroke-dashoffset: 1; fill: none');
        mask.appendChild(reveal);
        var defs = document.createElementNS(NS, 'defs'); defs.appendChild(mask);
        svg.insertBefore(defs, svg.firstChild);
        path.setAttribute('mask', 'url(#' + id + ')');
        gsap.to(reveal, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: svg, start: 'top 80%', end: 'bottom 45%', scrub: true } });
      });
      all('.map-stop', journey).filter(belowFold).forEach(function (stop) {
        gsap.from(stop.querySelectorAll('.map-text, .photo-frame'), { y: 28, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: stop, start: 'top 85%', once: true } });
      });
    });
  }

  /* 6. Contact: the headline's words light up; the underline draws ---------- */
  var ch = document.querySelector('#contact h2');
  if (ch && window.SplitText && belowFold(ch)) {
    var words = SplitText.create(ch, { type: 'words', wordsClass: 'word' });
    gsap.fromTo(words.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.15, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top 80%', end: 'top 25%', scrub: true } });
  }
  var under = document.querySelector('#contact .underlined path');
  if (under && belowFold(under)) gsap.from(inkable([under]), { strokeDashoffset: 1, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top 50%', end: 'top 15%', scrub: true } });
  var face = document.querySelector('#contact .contact-face');
  if (face && belowFold(face)) gsap.from(face, { scale: 0.4, opacity: 0, ease: 'back.out(2)', duration: 0.8, scrollTrigger: { trigger: '#contact', start: 'top 70%' } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
