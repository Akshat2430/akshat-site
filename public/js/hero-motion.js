/* Homepage hero motion (Dec 2026, branch motion-hero).
 *
 * Three pieces, all progressive enhancement over static HTML:
 *  1. Headline words rise in; the signature's "Artificial" gets struck through
 *     and "Akshat" writes itself in.
 *  2. The portrait is printed as a two-tone dither (marigold + pale on racing
 *     green) on a canvas. The cursor, or a tap, develops the real photo
 *     underneath, with a few marigold sparks. The print tilts toward the cursor.
 *  3. The coffee glass is alive: steam leans toward the cursor, the glass tilts,
 *     and the drink sloshes when you scroll (or shake it).
 *
 * No dependencies. Reduced motion: static dither, reveal still works on hover
 * (direct manipulation), nothing animates on its own. Loops pause off-screen.
 */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var root = document.documentElement;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function easeOut(x) { return 1 - Math.pow(1 - x, 3); }

  // Shared pointer state (client coordinates).
  var pointer = { x: -1e4, y: -1e4, has: false };

  /* ---------- 1. Headline and signature ---------- */
  function splitWords(el) {
    var i = 0;
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType !== 3) return;
      var frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement('span'); w.className = 'w';
        var inner = document.createElement('span'); inner.className = 'wi';
        inner.style.setProperty('--i', i++);
        inner.textContent = part;
        w.appendChild(inner); frag.appendChild(w);
      });
      node.replaceWith(frag);
    });
  }

  var headline = document.querySelector('.chooser-headline');
  if (headline && !reduce) splitWords(headline);
  // One frame later so the split spans exist before the animation class lands.
  requestAnimationFrame(function () { root.classList.add('hero-go'); });

  /* ---------- 2. Live portrait ---------- */
  function Portrait(fig) {
    var img = fig.querySelector('img');
    var canvas = document.createElement('canvas');
    canvas.className = 'portrait-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    fig.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var dither = document.createElement('canvas');
    var photo = document.createElement('canvas');
    var mask = document.createElement('canvas');
    var W = 0, H = 0, dpr = 1, built = false, visible = !('IntersectionObserver' in window), running = false, last = 0;
    var s = {
      r: 0, rTarget: 0, lx: 0, ly: 0,        // reveal radius and local pointer (CSS px)
      rx: 0, ry: 0, rxT: 0, ryT: 0,          // tilt
      intro: reduce ? 1 : 0, introStart: 0,
      sparks: [], lastSparkX: 0, lastSparkY: 0, tapTimer: 0
    };
    var MARI = '224,164,60', PALE = '221,229,218';

    function drawCover(c, w, h) {
      var ir = img.naturalWidth / img.naturalHeight, r = w / h, sw, sh, sx, sy;
      if (ir > r) { sh = img.naturalHeight; sw = sh * r; sx = (img.naturalWidth - sw) / 2; sy = 0; }
      else { sw = img.naturalWidth; sh = sw / r; sx = 0; sy = 0; } // keep the top: hair, face
      c.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    }

    // A canvas the browser won't let us read (the page opened from disk, say) keeps the plain photo.
    var dead = false;
    function build() {
      if (dead) return;
      try { buildPrint(); } catch (err) { dead = true; canvas.remove(); fig.classList.remove('is-live'); }
    }
    function buildPrint() {
      var rect = fig.getBoundingClientRect();
      W = Math.round(rect.width); H = Math.round(rect.height);
      if (!W || !H) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      [canvas, dither, photo, mask].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; });
      drawCover(photo.getContext('2d'), W * dpr, H * dpr);

      // Sample the photo at one pixel per dot, then ordered-dither into three
      // levels: none (green shows), marigold, pale. A soft vignette thins the
      // dots toward the edges so the print dissolves into the band.
      var cell = clamp(W / 120, 2.6, 4);
      var cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      var small = document.createElement('canvas');
      small.width = cols; small.height = rows;
      var sc = small.getContext('2d', { willReadFrequently: true });
      drawCover(sc, cols, rows);
      var px = sc.getImageData(0, 0, cols, rows).data;
      var dc = dither.getContext('2d');
      dc.clearRect(0, 0, dither.width, dither.height);
      var B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
      var step = cell * dpr, rad = step * 0.4;
      var mari = 'rgb(' + MARI + ')', pale = 'rgb(' + PALE + ')';
      var paths = [new Path2D(), new Path2D()];
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var k = (y * cols + x) * 4;
          var lum = (0.2126 * px[k] + 0.7152 * px[k + 1] + 0.0722 * px[k + 2]) / 255;
          lum = clamp((lum - 0.5) * 1.45 + 0.52, 0, 1);
          var t = (B[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
          // Keep the subject, drop the cafe: a soft head ellipse and a shoulders ellipse.
          var u = x / cols, w = y / rows;
          var dh = Math.hypot((u - 0.57) / 0.27, (w - 0.30) / 0.29);
          var db = Math.hypot((u - 0.52) / 0.66, (w - 0.96) / 0.46);
          var v = Math.max(1 - smooth(0.7, 1.12, dh), 1 - smooth(0.72, 1.1, db));
          if (v < ((B[((y + 2) & 3) * 4 + ((x + 1) & 3)] + 0.5) / 16)) continue;
          var L = lum * 2, base = Math.floor(L), level = Math.min(2, base + ((L - base) > t ? 1 : 0));
          if (!level) continue;
          var cx = x * step + step / 2, cy = y * step + step / 2;
          paths[level - 1].moveTo(cx + rad, cy);
          paths[level - 1].arc(cx, cy, rad, 0, Math.PI * 2);
        }
      }
      dc.fillStyle = mari; dc.fill(paths[0]);
      dc.fillStyle = pale; dc.fill(paths[1]);
      built = true;
      fig.classList.add('is-live');
      maybeStart();
      kick();
    }

    // The print starts the first time the portrait is on screen (on phones it
    // sits below the doors). Touch screens can't hover, so they get one
    // automatic develop over the face, which also teaches the tap.
    function maybeStart() {
      if (!built || !visible || s.introStart) return;
      s.introStart = performance.now() + (reduce ? 0 : 350);
      if (!finePointer) {
        setTimeout(function () {
          s.lx = W * 0.57; s.ly = H * 0.33; s.rTarget = W * 0.3; kick();
          s.tapTimer = setTimeout(function () { s.rTarget = 0; kick(); }, 1700);
        }, reduce ? 300 : 2100);
      }
    }

    function render(now) {
      var dt = Math.min(48, now - (last || now)); last = now;
      var f = dt / 16.67, active = false;
      var w = W * dpr, h = H * dpr;

      // Intro: the photo prints into dots from top to bottom.
      if (s.intro < 1 && s.introStart) {
        s.intro = clamp((now - s.introStart) / 1500, 0, 1);
        active = true;
      }
      var line = easeOut(s.intro) * h;

      // Reveal radius and tilt ease toward their targets.
      if (reduce) s.r = s.rTarget; else s.r += (s.rTarget - s.r) * 0.14 * f;
      if (Math.abs(s.rTarget - s.r) > 0.5) active = true;
      if (!reduce) {
        s.rx += (s.rxT - s.rx) * 0.08 * f; s.ry += (s.ryT - s.ry) * 0.08 * f;
        if (Math.abs(s.rxT - s.rx) + Math.abs(s.ryT - s.ry) > 0.01) active = true;
        fig.style.transform = 'perspective(1000px) rotateX(' + s.rx.toFixed(2) + 'deg) rotateY(' + s.ry.toFixed(2) + 'deg)';
      }

      ctx.clearRect(0, 0, w, h);
      if (s.intro < 1) {
        ctx.save(); ctx.beginPath(); ctx.rect(0, line, w, h - line); ctx.clip();
        ctx.drawImage(photo, 0, 0); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, line); ctx.clip();
        ctx.drawImage(dither, 0, 0); ctx.restore();
        if (line > 0) { ctx.fillStyle = 'rgba(' + MARI + ',.9)'; ctx.fillRect(0, line - dpr, w, 2 * dpr); }
      } else {
        ctx.drawImage(dither, 0, 0);
      }

      if (s.r > 1) {
        var m = mask.getContext('2d');
        var mx = s.lx * dpr, my = s.ly * dpr, R = s.r * dpr;
        m.globalCompositeOperation = 'source-over';
        m.clearRect(0, 0, w, h);
        m.drawImage(photo, 0, 0);
        m.globalCompositeOperation = 'destination-in';
        var g = m.createRadialGradient(mx, my, 0, mx, my, R);
        g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        m.fillStyle = g; m.fillRect(0, 0, w, h);
        ctx.drawImage(mask, 0, 0);
      }

      // Sparks: short-lived marigold specks thrown off the cursor.
      for (var i = s.sparks.length - 1; i >= 0; i--) {
        var p = s.sparks[i];
        p.life -= dt / 750; p.x += p.vx * f; p.y += p.vy * f; p.vy += 0.03 * f;
        if (p.life <= 0) { s.sparks.splice(i, 1); continue; }
        ctx.fillStyle = 'rgba(' + MARI + ',' + p.life.toFixed(2) + ')';
        ctx.fillRect(p.x * dpr, p.y * dpr, p.z * dpr, p.z * dpr);
      }
      if (s.sparks.length) active = true;

      if (active && visible) requestAnimationFrame(render); else { running = false; last = 0; }
    }

    function kick() {
      if (!built || running || !visible) return;
      running = true; requestAnimationFrame(render);
    }

    function onMove(cx, cy, fromTouch) {
      if (!built) return;
      var rect = fig.getBoundingClientRect();
      var lx = cx - rect.left, ly = cy - rect.top, pad = 40;
      var inside = lx > -pad && ly > -pad && lx < rect.width + pad && ly < rect.height + pad;
      if (inside || fromTouch) {
        if (!reduce && s.r > 4 && Math.hypot(lx - s.lastSparkX, ly - s.lastSparkY) > 7 && s.sparks.length < 70) {
          for (var n = 0; n < 2; n++) {
            s.sparks.push({ x: lx + (Math.random() - .5) * 10, y: ly + (Math.random() - .5) * 10,
              vx: (lx - s.lastSparkX) * 0.04 + (Math.random() - .5) * 0.8, vy: -Math.random() * 0.9 - 0.2,
              z: 1.5 + Math.random() * 2, life: 1 });
          }
          s.lastSparkX = lx; s.lastSparkY = ly;
        }
        s.lx = lx; s.ly = ly;
      }
      s.rTarget = inside ? Math.max(70, W * 0.26) : 0;
      // The print turns toward the cursor, a few degrees at most.
      var mx = clamp((cx - (rect.left + rect.width / 2)) / (window.innerWidth / 2), -1, 1);
      var my = clamp((cy - (rect.top + rect.height / 2)) / (window.innerHeight / 2), -1, 1);
      s.ryT = mx * 7; s.rxT = -my * 5;
      kick();
    }

    if (finePointer) {
      window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') onMove(e.clientX, e.clientY); }, { passive: true });
      document.addEventListener('mouseleave', function () { s.rTarget = 0; s.rxT = s.ryT = 0; kick(); });
    }
    // Touch: tap or drag on the portrait develops the photo for a moment.
    fig.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      onMove(e.clientX, e.clientY, true);
      clearTimeout(s.tapTimer);
      s.tapTimer = setTimeout(function () { s.rTarget = 0; s.rxT = s.ryT = 0; kick(); }, 1600);
    });
    fig.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') onMove(e.clientX, e.clientY, true); }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) { maybeStart(); kick(); } }).observe(fig);
    }
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        var r = fig.getBoundingClientRect();
        if (Math.round(r.width) !== W || Math.round(r.height) !== H) build();
      }, 150);
    });

    if (img.complete && img.naturalWidth) build();
    else img.addEventListener('load', build, { once: true });
  }

  var fig = document.querySelector('[data-portrait]');
  if (fig && window.HTMLCanvasElement && window.Path2D) {
    try { Portrait(fig); } catch (err) { /* the plain photo stays */ }
  }

  /* ---------- 3. Live coffee glass ---------- */
  function Cup(svg) {
    var tiltG = svg.querySelector('.cup-tilt');
    var steam = Array.prototype.slice.call(svg.querySelectorAll('.cup-steam path'));
    var drink = svg.querySelector('.cup-drink');
    var mid = svg.querySelector('.cup-drink-mid');
    // Each strand: base x, base y, then the original curve's control offsets.
    var S = [
      [165, 69, -18, -18, 16, -24, 4, -43],
      [201, 61, -15, -18, 16, -26, 5, -46],
      [235, 71, -11, -13, 15, -23, 8, -35]
    ];
    var st = { lean: 0, leanT: 0, tilt: 0, tiltT: 0, slosh: 0, vel: 0 };
    var visible = true, running = false, last = 0, lastY = window.scrollY, lastScrollT = performance.now();

    function frame(now) {
      var dt = Math.min(48, now - (last || now)); last = now;
      var f = dt / 16.67;
      st.lean += (st.leanT - st.lean) * 0.06 * f;
      st.tilt += (st.tiltT - st.tilt) * 0.07 * f;
      // Damped spring: the drink overshoots, then settles level.
      st.vel += (-0.05 * st.slosh - 0.07 * st.vel) * f;
      st.slosh = clamp(st.slosh + st.vel * f, -16, 16);

      tiltG.setAttribute('transform', 'rotate(' + st.tilt.toFixed(2) + ' 300 320)');
      // Counter-rotate so the surface stays level when the glass tilts.
      var a = -st.tilt + st.slosh;
      drink.setAttribute('transform', 'rotate(' + a.toFixed(2) + ' 206 112)');
      if (mid) mid.setAttribute('transform', 'rotate(' + (a * -0.4).toFixed(2) + ' 210 150)');

      var t = now / 650;
      for (var i = 0; i < 3; i++) {
        var b = S[i], wob = Math.sin(t + i * 1.9) * 3.2, lean = st.lean * (0.8 + i * 0.12) - st.tilt * 2;
        var d = 'M' + b[0] + ' ' + b[1] +
          'c' + (b[2] + lean * 0.15 + wob * 0.4).toFixed(1) + ' ' + b[3] + ' ' +
          (b[4] + lean * 0.55 - wob).toFixed(1) + ' ' + b[5] + ' ' +
          (b[6] + lean + wob * 0.6).toFixed(1) + ' ' + b[7];
        steam[i].setAttribute('d', d);
      }
      if (visible) requestAnimationFrame(frame); else { running = false; last = 0; }
    }
    function kick() { if (!running && visible) { running = true; requestAnimationFrame(frame); } }

    if (finePointer) {
      window.addEventListener('pointermove', function (e) {
        var r = svg.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width * 0.5);
        st.leanT = clamp(dx / 420, -1, 1) * 18;
        st.tiltT = clamp(dx / 800, -1, 1) * 4;
      }, { passive: true });
    }
    window.addEventListener('scroll', function () {
      var now = performance.now(), y = window.scrollY;
      var v = (y - lastY) / Math.max(8, now - lastScrollT); // px per ms
      lastY = y; lastScrollT = now;
      st.vel = clamp(st.vel + v * 1.6, -3, 3);
      kick();
    }, { passive: true });
    var btn = svg.closest('.cup-refill');
    if (btn) btn.addEventListener('click', function () { st.vel += (Math.random() < .5 ? -1 : 1) * 2.4; kick(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }).observe(svg);
    }
    kick();
  }

  var cup = document.querySelector('[data-live-cup]');
  if (cup && !reduce) Cup(cup);
})();
