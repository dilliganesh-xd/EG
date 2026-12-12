/* Empire Gratings — site behaviour on top of the template's function.js */
(function () {
  'use strict';
  var doc = document;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Analytics (GTM / GA4 / Google Ads) ---------- */
  window.dataLayer = window.dataLayer || [];
  function track(event, params) {
    params = params || {};
    window.dataLayer.push(Object.assign({ event: event }, params));
    if (typeof window.gtag === 'function') window.gtag('event', event, params);
  }
  doc.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el) track(el.getAttribute('data-track'), { label: el.getAttribute('data-track-label') || '', link_url: el.getAttribute('href') || '' });
  });

  /* ---------- Intro loader (first page of a visit only) ---------- */
  var loader = doc.querySelector('.site-loader');
  if (loader && !doc.documentElement.classList.contains('eg-intro-seen')) {
    var lifted = false;
    var lift = function () {
      if (lifted) return; lifted = true;
      var wait = Math.max(0, 1150 - (window.performance ? performance.now() : 0)); // let the bar finish
      setTimeout(function () {
        loader.classList.add('is-done');
        try { sessionStorage.setItem('eg-intro', '1'); } catch (e) {}
        setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 900);
      }, wait);
    };
    if (doc.readyState === 'complete') lift(); else window.addEventListener('load', lift);
    setTimeout(lift, 2600); // never hold the page longer than this
  }

  /* ---------- Header: scroll state ---------- */
  var headerEl = doc.querySelector('[data-site-header]');
  if (headerEl) {
    var onScroll = function () { headerEl.classList.toggle('is-scrolled', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Header: desktop menus (disclosure pattern) ---------- */
  var panels = [].slice.call(doc.querySelectorAll('.site-nav .has-panel'));
  var closeAll = function (except) {
    panels.forEach(function (li) {
      if (li === except) return;
      li.classList.remove('is-open');
      li.querySelector('.nav-caret').setAttribute('aria-expanded', 'false');
    });
    if (headerEl) headerEl.classList.toggle('menu-open', !!except);
  };
  panels.forEach(function (li) {
    var btn = li.querySelector('.nav-caret');
    var timer;
    var open = function () { clearTimeout(timer); closeAll(li); li.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); };
    btn.addEventListener('click', function () { if (li.classList.contains('is-open')) closeAll(); else open(); });
    li.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(); });
    li.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; timer = setTimeout(function () { if (li.classList.contains('is-open')) closeAll(); }, 160); });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) { li.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); if (!doc.querySelector('.site-nav .has-panel.is-open') && headerEl) headerEl.classList.remove('menu-open'); } });
    li.addEventListener('keydown', function (e) { if (e.key === 'Escape' && li.classList.contains('is-open')) { closeAll(); btn.focus(); } });
  });
  doc.addEventListener('click', function (e) { if (!e.target.closest('.site-nav')) closeAll(); });
  window.addEventListener('scroll', function () { if (headerEl && headerEl.classList.contains('menu-open')) closeAll(); }, { passive: true });

  /* ---------- Header: mobile drawer ---------- */
  var drawer = doc.getElementById('mobile-nav');
  var navToggle = doc.querySelector('.nav-toggle');
  if (drawer && navToggle) {
    var lastFocus = null;
    var focusables = function () { return [].slice.call(drawer.querySelectorAll('a[href], button, summary')).filter(function (el) { return el.offsetParent !== null; }); };
    var openDrawer = function () {
      lastFocus = doc.activeElement;
      drawer.hidden = false;
      void drawer.offsetWidth; // let the slide-in transition run
      drawer.classList.add('is-open');
      doc.documentElement.classList.add('nav-locked');
      navToggle.setAttribute('aria-expanded', 'true');
      drawer.querySelector('.mobile-nav-close').focus();
    };
    var closeDrawer = function () {
      drawer.classList.remove('is-open');
      doc.documentElement.classList.remove('nav-locked');
      navToggle.setAttribute('aria-expanded', 'false');
      setTimeout(function () { if (!drawer.classList.contains('is-open')) drawer.hidden = true; }, reduceMotion ? 0 : 320);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    navToggle.addEventListener('click', openDrawer);
    drawer.querySelector('.mobile-nav-close').addEventListener('click', closeDrawer);
    drawer.addEventListener('click', function (e) { if (e.target.closest('a[href]')) closeDrawer(); });
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1200 && drawer.classList.contains('is-open')) closeDrawer(); });
  }

  /* ---------- Hero background video: always autoplays (muted, looped) ---------- */
  var video = doc.querySelector('.js-hero-video');
  if (video) {
    var start = function () {
      if (!video.src) video.src = window.innerWidth < 768 ? video.getAttribute('data-mobile') : video.getAttribute('data-desktop');
      var p = video.play();
      // if the browser blocks autoplay (e.g. battery saver), start on the visitor's first touch/scroll/click
      if (p && p.catch) p.catch(function () {
        var kick = function () { video.play().catch(function () {}); ['touchstart', 'scroll', 'click', 'keydown'].forEach(function (ev) { window.removeEventListener(ev, kick); }); };
        ['touchstart', 'scroll', 'click', 'keydown'].forEach(function (ev) { window.addEventListener(ev, kick, { passive: true }); });
      });
    };
    video.addEventListener('playing', function () { video.classList.add('is-playing'); });
    start();
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) video.pause(); else video.play().catch(function () {}); });
  }

  /* ---------- Gallery filter ---------- */
  doc.querySelectorAll('.gallery-filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      doc.querySelectorAll('.gallery-filter-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
      doc.querySelectorAll('.gallery-cell').forEach(function (c) { c.classList.toggle('is-hidden', f !== 'all' && c.getAttribute('data-group') !== f); });
    });
  });

  /* ---------- 3D grating configurator (canvas 2D, orthographic 3D, no library) ---------- */
  doc.querySelectorAll('[data-grating-config]').forEach(function (root) {
    var form = root.querySelector('.cfg-form'), canvas = root.querySelector('.cfg-canvas');
    var ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!form || !ctx) return;
    var stage = root.querySelector('.cfg-stage');
    var FIN = {
      galv: { name: 'Hot-dip galvanized', rgb: [190, 200, 209], rho: 7850, slug: 'galvanized-steel-gratings', prod: 'Electroforged galvanized grating' },
      paint: { name: 'Painted', rgb: [72, 84, 99], rho: 7850, slug: 'electroforged-steel-gratings', prod: 'Electroforged MS grating' },
      black: { name: 'Self colour (MS)', rgb: [108, 114, 122], rho: 7850, slug: 'electroforged-steel-gratings', prod: 'Electroforged MS grating' },
      ss: { name: 'Stainless steel', rgb: [216, 222, 229], rho: 7930, slug: 'ss-gratings', prod: 'Electroforged SS grating' }
    };
    var lists = {};
    [].forEach.call(form.querySelectorAll('.cfg-range'), function (r) { if (r.getAttribute('data-list')) lists[r.name] = r.getAttribute('data-list').split(','); });
    var nf = function (n, d) { return n.toLocaleString('en-IN', { maximumFractionDigits: d || 0, minimumFractionDigits: d || 0 }); };
    var kg = function (v) { return v >= 1000 ? nf(v / 1000, 2) + ' MT' : nf(v, v < 100 ? 1 : 0) + ' kg'; };
    var picked = function (n, dflt) { var el = form.querySelector('input[name="' + n + '"]:checked'); return el ? el.value : dflt; };
    var read = function () {
      var v = function (n) { return form.elements[n].value; };
      var bb = lists.bb[+v('bb')].split('x');
      return { L: +v('L'), W: +v('W'), D: +bb[0], T: +bb[1], bp: +lists.bp[+v('bp')], cp: +lists.cp[+v('cp')], q: +v('q'), cb: +picked('cb', 6), fin: picked('fin', 'galv') };
    };
    var out = function (k) { return root.querySelector('[data-r="' + k + '"]'); };
    var used = false;

    // ---- numbers, labels and the quote hand-off
    var update = function () {
      var s = read(), f = FIN[s.fin], rho = f.rho / 1e6;
      [].forEach.call(form.querySelectorAll('.cfg-range'), function (r) {
        r.style.setProperty('--fill', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
        var o = form.querySelector('[data-out="' + r.name + '"]'), txt;
        if (r.name === 'L' || r.name === 'W') txt = nf(+r.value) + ' mm';
        else if (r.name === 'bb') txt = lists.bb[+r.value].replace('x', '×') + ' mm';
        else if (r.name === 'q') txt = r.value + (r.value === '1' ? ' panel' : ' panels');
        else txt = lists[r.name][+r.value] + ' mm';
        if (o) o.textContent = txt;
        r.setAttribute('aria-valuetext', txt);
      });
      // kg/m² straight from Empire's weight chart (MS, uncoated); SS scaled by density; galvanizing adds 0.61 kg/m²
      var chartEl = root.querySelector('.cfg-weights'), chart = chartEl ? JSON.parse(chartEl.textContent) : null;
      var row = chart && chart.rows[s.D + 'x' + s.T + '|' + s.cb], col = chart ? chart.cols.indexOf(s.bp + 'x' + s.cp) : -1;
      var m2 = row && col >= 0 ? row[col] : (1000 / s.bp) * s.D * s.T * 0.00785 + (1000 / s.cp) * s.cb * s.cb * 0.00785;
      if (s.fin === 'ss') m2 = m2 * 7930 / 7850;
      if (s.fin === 'galv') m2 = m2 + (chart ? chart.galv.standard : 0.61);
      var panel = m2 * (s.L / 1000) * (s.W / 1000), total = panel * s.q;
      var nb = Math.floor(s.W / s.bp) + 1, nc = Math.floor(s.L / s.cp) + 1;
      out('m2').textContent = nf(m2, 2) + ' kg';
      out('panel').textContent = kg(panel);
      out('total').textContent = kg(total);
      out('note').textContent = nb + ' bearing bars × ' + nc + ' cross bars per panel · ' + nf(s.L * s.W / 1e6, 2) + ' m² each · ' + f.name;
      out('cta').textContent = s.q + (s.q === 1 ? ' panel' : ' panels') + ' · ' + kg(total);
      var pslug = root.getAttribute('data-product'), pname = root.getAttribute('data-product-name');
      var spec = '3D configurator: ' + (pname || f.prod) + ', ' + s.L + ' × ' + s.W + ' mm, bearing bar ' + s.D + '×' + s.T + ' mm @ ' + s.bp + ' mm, cross bar ' + s.cb + ' mm @ ' + s.cp + ' mm, ' + f.name + ', ' + s.q + ' panels (≈ ' + kg(total) + ')';
      root.querySelector('.cfg-cta').href = '/request-a-quote/?product=' + (pslug || f.slug) + '&spec=' + encodeURIComponent(spec);
      canvas.setAttribute('aria-label', '3D preview: ' + s.L + ' by ' + s.W + ' mm ' + f.name.toLowerCase() + ' grating panel, ' + s.D + '×' + s.T + ' mm bearing bars at ' + s.bp + ' mm pitch, ' + s.cb + ' mm cross bars at ' + s.cp + ' mm pitch');
      target = s;
      kick();
    };
    form.addEventListener('input', function () { if (!used) { used = true; track('configurator_use', { label: 'slider' }); } update(); });
    form.addEventListener('change', update);

    // ---- 3D state
    var target = read(), cur = null, view = 'panel';
    var yaw = -0.62, yawGoal = null, pitchA = 0.6, userMoved = false, t0 = performance.now();
    var cw = 0, ch = 0, dpr = 1, sc = 1, ox = 0, oy = 0, cy = 1, sy = 0, cpi = 1, spi = 0;
    var resize = function () {
      var r = stage.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2); cw = r.width; ch = r.height;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
      kick();
    };
    var P = function (x, y, z) { var zr = x * sy + z * cy; return [ox + (x * cy - z * sy) * sc, oy + (zr * spi - y * cpi) * sc]; };
    var col = function (rgb, f) { return 'rgb(' + Math.min(255, Math.round(rgb[0] * f)) + ',' + Math.min(255, Math.round(rgb[1] * f)) + ',' + Math.min(255, Math.round(rgb[2] * f)) + ')'; };
    var LX = -0.5, LY = 0.8, LZ = 0.35; // light direction (world)
    var lit = function (d) { return 0.6 + 0.5 * Math.max(0, d); };
    var quad = function (pts, fill) {
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    };
    var box = function (x0, x1, y0, y1, z0, z1, rgb) {
      var xf = sy > 0 ? x1 : x0, zf = cy > 0 ? z1 : z0;
      quad([P(xf, y0, z0), P(xf, y1, z0), P(xf, y1, z1), P(xf, y0, z1)], col(rgb, lit(sy > 0 ? LX : -LX)));
      quad([P(x0, y0, zf), P(x1, y0, zf), P(x1, y1, zf), P(x0, y1, zf)], col(rgb, lit(cy > 0 ? LZ : -LZ)));
      quad([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], col(rgb, lit(LY) * 1.08));
    };
    var pill = function (p, text) {
      ctx.font = '600 12.5px "ClashGrotesk-Variable", "DM Sans", sans-serif';
      var w = ctx.measureText(text).width + 22, h = 26;
      p = [Math.min(Math.max(p[0], w / 2 + 10), cw - w / 2 - 10), Math.min(Math.max(p[1], h / 2 + 64), ch - h / 2 - 40)]; // keep tags inside the stage
      var x = p[0] - w / 2, y = p[1] - h / 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, 13); else ctx.rect(x, y, w, h);
      ctx.fillStyle = '#172A46'; ctx.shadowColor = 'rgba(10,31,51,.25)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, p[0], p[1] + 0.5);
    };
    var away = function (p, c, px) { var dx = p[0] - c[0], dy = p[1] - c[1], l = Math.hypot(dx, dy) || 1; return [p[0] + dx / l * px, p[1] + dy / l * px]; };

    var draw = function () {
      if (!cw) return;
      var s = cur, f = FIN[target.fin];
      var rgb = s.rgb;
      cy = Math.cos(yaw); sy = Math.sin(yaw); cpi = Math.cos(pitchA); spi = Math.sin(pitchA);
      var detail = view === 'detail';
      var L = detail ? Math.min(s.L, Math.max(s.cp * 3.4, 260)) : s.L;
      var W = detail ? Math.min(s.W, Math.max(s.bp * 6.4, 220)) : s.W;
      var D = s.D, T = s.T, cb = s.cb, hl = L / 2;
      var nb = Math.max(2, Math.floor(W / s.bp) + 1), half = (nb - 1) * s.bp / 2, hw = half + T / 2;
      var bandL = !detail, bandR = true; // detail = a cut piece with one banded end
      var xa = bandL ? -hl + T : -hl, xb = bandR ? hl - T : hl;
      var nc = Math.max(1, Math.floor((xb - xa) / s.cp) + 1), xs0 = (xa + xb) / 2 - (nc - 1) * s.cp / 2;
      var rad = Math.hypot(hl, hw);
      sc = Math.min((cw - 80) / (2 * rad), (ch - 110) / (2 * rad * spi + D * cpi));
      ox = cw / 2; oy = ch / 2 + D * cpi * sc / 2 + 4;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      // floor grid
      var g = rad * 1.45, steps = [50, 100, 250, 500, 1000], step = steps.filter(function (v) { return g / v <= 9; })[0] || 1000;
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(46,63,143,.10)';
      for (var u = -Math.ceil(g / step) * step; u <= g; u += step) {
        var a1 = P(u, 0, -g), a2 = P(u, 0, g), b1 = P(-g, 0, u), b2 = P(g, 0, u);
        ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
      }
      // soft contact shadow
      ctx.save(); if ('filter' in ctx) ctx.filter = 'blur(10px)';
      quad([P(-hl, 0, -hw), P(hl, 0, -hw), P(hl, 0, hw), P(-hl, 0, hw)], 'rgba(10,31,51,.22)');
      ctx.restore();
      // painter's order: far end band -> slabs along z (far to near) -> near end band
      var zs = []; for (var i = 0; i < nb; i++) zs.push(-half + i * s.bp);
      if (cy < 0) zs.reverse();
      var xs = []; for (var j = 0; j < nc; j++) xs.push(xs0 + j * s.cp);
      if (sy < 0) xs.reverse();
      var bandFar = sy > 0 ? (bandL ? -1 : 0) : (bandR ? 1 : 0), bandNear = sy > 0 ? (bandR ? 1 : 0) : (bandL ? -1 : 0);
      var band = function (side) { if (side === 1) box(hl - T, hl, 0, D, -hw, hw, rgb); else if (side === -1) box(-hl, -hl + T, 0, D, -hw, hw, rgb); };
      band(bandFar);
      var lod = sc * T < 1.6 || nb * nc > 6000;
      for (var k = 0; k < zs.length; k++) {
        var z = zs[k];
        box(xa, xb, 0, D, z - T / 2, z + T / 2, rgb);
        if (!lod && k < zs.length - 1) {
          var za = Math.min(z, zs[k + 1]) + T / 2, zb = Math.max(z, zs[k + 1]) - T / 2;
          for (var m = 0; m < xs.length; m++) box(xs[m] - cb / 2, xs[m] + cb / 2, D - cb, D, za, zb, rgb);
        }
      }
      if (lod) { // tiny on screen: cross bars as lines over the top
        ctx.strokeStyle = col(rgb, 1.02); ctx.lineWidth = Math.max(0.8, cb * sc);
        ctx.beginPath();
        for (var n2 = 0; n2 < xs.length; n2++) { var c1 = P(xs[n2], D, -hw), c2 = P(xs[n2], D, hw); ctx.moveTo(c1[0], c1[1]); ctx.lineTo(c2[0], c2[1]); }
        ctx.stroke();
      }
      band(bandNear);
      // dimension pills
      var C = P(0, D / 2, 0), zn = cy > 0 ? hw : -hw, xn = sy > 0 ? hl : -hl;
      if (detail) {
        pill(away(P(0, 0, zn), C, 30), 'cross bar pitch ' + target.cp + ' mm');
        pill(away(P(xn, 0, 0), C, 34), 'bar pitch ' + target.bp + ' mm');
        pill(away(P(xn, D / 2, zn), C, 40), target.D + '×' + target.T + ' mm');
      } else {
        pill(away(P(0, 0, zn), C, 34), 'length ' + nf(target.L) + ' mm');
        pill(away(P(xn, 0, 0), C, 38), 'width ' + nf(target.W) + ' mm');
      }
    };

    // ---- animation loop (runs only while visible and something is moving)
    var raf = 0, visible = true, dragging = false;
    var ease = function () {
      var tg = target, f = FIN[tg.fin], moving = false;
      if (!cur) cur = { L: tg.L, W: tg.W, D: tg.D, T: tg.T, bp: tg.bp, cp: tg.cp, cb: tg.cb, rgb: f.rgb.slice() };
      ['L', 'W', 'D', 'T', 'bp', 'cp', 'cb'].forEach(function (k) {
        var d = tg[k] - cur[k]; if (Math.abs(d) > 0.05 * (k === 'L' || k === 'W' ? 10 : 1)) { cur[k] += d * 0.2; moving = true; } else cur[k] = tg[k];
      });
      for (var i = 0; i < 3; i++) { var dc = f.rgb[i] - cur.rgb[i]; if (Math.abs(dc) > 0.5) { cur.rgb[i] += dc * 0.2; moving = true; } else cur.rgb[i] = f.rgb[i]; }
      if (yawGoal !== null) { var dy = yawGoal - yaw; if (Math.abs(dy) > 0.002) { yaw += dy * 0.15; moving = true; } else { yaw = yawGoal; yawGoal = null; } }
      return moving;
    };
    var frame = function (now) {
      raf = 0;
      var moving = ease();
      if (!userMoved && yawGoal === null) { yaw = -0.62 + 0.24 * Math.sin((now - t0) / 2600); moving = true; } // gentle idle sway
      draw();
      if (visible && (moving || dragging)) raf = requestAnimationFrame(frame);
    };
    var kick = function () { if (!raf && visible) raf = requestAnimationFrame(frame); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }).observe(stage);
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage); else window.addEventListener('resize', resize);

    // ---- drag to rotate, buttons
    var lx = 0, ly = 0;
    canvas.addEventListener('pointerdown', function (e) { dragging = true; userMoved = true; yawGoal = null; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); if (!used) { used = true; track('configurator_use', { label: 'rotate' }); } kick(); });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      yaw += (e.clientX - lx) * 0.009; pitchA = Math.max(0.2, Math.min(1.15, pitchA + (e.clientY - ly) * 0.005));
      lx = e.clientX; ly = e.clientY; kick();
    });
    var stop = function () { dragging = false; stage.classList.remove('is-dragging'); };
    canvas.addEventListener('pointerup', stop); canvas.addEventListener('pointercancel', stop);
    [].forEach.call(root.querySelectorAll('[data-rotate]'), function (b) {
      b.addEventListener('click', function () { userMoved = true; yawGoal = (yawGoal !== null ? yawGoal : yaw) + (+b.getAttribute('data-rotate')) * Math.PI / 4; kick(); });
    });
    [].forEach.call(root.querySelectorAll('[data-view]'), function (b) {
      b.addEventListener('click', function () {
        view = b.getAttribute('data-view');
        [].forEach.call(root.querySelectorAll('[data-view]'), function (x) { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        kick();
      });
    });
    resize();
    update();
  });

  /* ---------- 3D structure configurator: handrails / platforms / clamps (same canvas approach) ---------- */
  doc.querySelectorAll('[data-structure-config]').forEach(function (root) {
    var model = root.getAttribute('data-structure-config');
    var form = root.querySelector('.cfg-form'), canvas = root.querySelector('.cfg-canvas');
    var ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!form || !ctx) return;
    var stage = root.querySelector('.cfg-stage');
    var C = { galv: [190, 200, 209], paint: [104, 114, 126], yellow: [238, 186, 36], ss: [216, 222, 229], steel: [72, 84, 99], grate: [196, 205, 214], dark: [58, 68, 80] };
    var FIN = { galv: 'Hot-dip galvanized', paint: 'Painted', yellow: 'Safety yellow', ss: 'Stainless steel' };
    var nf = function (n, d) { return n.toLocaleString('en-IN', { maximumFractionDigits: d || 0, minimumFractionDigits: d || 0 }); };
    var picked = function (n) { var el = form.querySelector('input[name="' + n + '"]:checked'); return el ? el.value : ''; };
    var out = function (k) { return root.querySelector('[data-r="' + k + '"]'); };
    var used = false, s = {};
    var read = function () {
      var r = {};
      [].forEach.call(form.querySelectorAll('.cfg-range'), function (el) { r[el.name] = +el.value; });
      [].forEach.call(form.querySelectorAll('input[type=radio]:checked'), function (el) { r[el.name] = el.value; });
      return r;
    };

    // ---- quantities + quote hand-off
    var update = function () {
      s = read();
      [].forEach.call(form.querySelectorAll('.cfg-range'), function (el) {
        el.style.setProperty('--fill', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
        var txt = nf(+el.value) + ' ' + el.getAttribute('data-unit');
        var o = form.querySelector('[data-out="' + el.name + '"]'); if (o) o.textContent = txt;
        el.setAttribute('aria-valuetext', txt);
      });
      var cta = '', spec = '', note = '';
      if (model === 'handrail') {
        var posts = Math.ceil(s.L / s.S) + 1, rails = +s.rails;
        out('posts').textContent = posts + ' nos';
        out('rail').textContent = nf(rails * s.L / 1000, 1) + ' m';
        out('toe').textContent = s.toe === '1' ? nf(s.L / 1000, 1) + ' m' : '—';
        note = rails + '-rail handrail, ' + nf(s.H) + ' mm high, posts at ' + nf(s.S) + ' mm · ' + FIN[s.fin];
        cta = nf(s.L / 1000, 1) + ' m run · ' + posts + ' posts';
        spec = '3D configurator: Handrail, ' + nf(s.L) + ' mm run, ' + nf(s.H) + ' mm high, ' + rails + ' rails, posts at ' + nf(s.S) + ' mm (' + posts + ' posts), toe plate ' + (s.toe === '1' ? 'yes' : 'no') + ', ' + FIN[s.fin];
      } else if (model === 'platform') {
        var area = s.L * s.W / 1e6, legsPerSide = Math.ceil(s.L / 2500) + 1;
        var railM = s.rail === 'all' ? 2 * (s.L + s.W) / 1000 : s.rail === 'long' ? 2 * s.L / 1000 : 0;
        out('area').textContent = nf(area, 2) + ' m²';
        out('panels').textContent = '≈ ' + Math.ceil(s.L / 1000) + ' nos';
        out('rail').textContent = railM ? nf(railM, 1) + ' m' : '—';
        note = legsPerSide * 2 + ' legs · deck at ' + nf(s.H) + ' mm · grating panels 1 m wide · ' + FIN[s.fin];
        cta = nf(s.L) + ' × ' + nf(s.W) + ' mm platform';
        spec = '3D configurator: Platform ' + nf(s.L) + ' × ' + nf(s.W) + ' mm, deck height ' + nf(s.H) + ' mm, ' + (legsPerSide * 2) + ' legs, handrail: ' + s.rail + ' (' + nf(railM, 1) + ' m), ' + FIN[s.fin];
      } else {
        var clamps = s.panels * s.per, spare = Math.ceil(clamps * 1.05);
        out('clamps').textContent = nf(clamps) + ' nos';
        out('spare').textContent = nf(spare) + ' nos';
        out('sets').textContent = nf(spare) + ' sets';
        note = s.per + ' saddle clamps per panel × ' + s.panels + ' panels · ' + FIN[s.fin];
        cta = nf(spare) + ' clamps';
        spec = '3D configurator: Grating clamps (saddle type), ' + s.panels + ' panels × ' + s.per + ' per panel = ' + clamps + ' (+5% spare = ' + spare + '), ' + FIN[s.fin];
      }
      out('note').textContent = note; out('cta').textContent = cta;
      root.querySelector('.cfg-cta').href = '/request-a-quote/?product=' + root.getAttribute('data-product') + '&spec=' + encodeURIComponent(spec);
      kick();
    };
    form.addEventListener('input', function () { if (!used) { used = true; track('configurator_use', { label: model }); } update(); });
    form.addEventListener('change', update);

    // ---- scene: list of boxes [x0,x1,y0,y1,z0,z1,rgb,hatch] + labels
    var scene = function () {
      var B = [], L = [], fin = C[s.fin] || C.galv;
      var box = function (x0, x1, y0, y1, z0, z1, rgb, hatch, layer) { B.push([Math.min(x0, x1), Math.max(x0, x1), y0, y1, Math.min(z0, z1), Math.max(z0, z1), rgb, hatch, layer || 0]); };
      // posts + rail segments + toe plate along a line from (xa,za) to (xb,zb) at base height y0
      var railLine = function (xa, za, xb, zb, y0, H, spacing, rails, toe, rgb) {
        var len = Math.hypot(xb - xa, zb - za), n = Math.max(1, Math.ceil(len / spacing)), ux = (xb - xa) / len, uz = (zb - za) / len, p = 24;
        var hts = [H]; for (var k = 1; k < rails; k++) hts.push(H * k / rails);
        for (var i = 0; i <= n; i++) {
          var px = xa + ux * len * i / n, pz = za + uz * len * i / n;
          box(px - p, px + p, y0, y0 + H, pz - p, pz + p, rgb);
          if (i === n) break;
          var qx = xa + ux * len * (i + 1) / n, qz = za + uz * len * (i + 1) / n;
          var ax = px + ux * p, az = pz + uz * p, bx = qx - ux * p, bz = qz - uz * p, t = 21;
          hts.forEach(function (h) { box(ax - (uz ? t : 0), bx + (uz ? t : 0), y0 + h - 42, y0 + h, az - (ux ? t : 0), bz + (ux ? t : 0), rgb); });
          if (toe) box(ax - (uz ? 4 : 0), bx + (uz ? 4 : 0), y0, y0 + 100, az - (ux ? 4 : 0), bz + (ux ? 4 : 0), rgb);
        }
      };
      if (model === 'handrail') {
        var hl = s.L / 2;
        box(-hl - 200, hl + 200, 0, 30, -450, 450, C.grate, 1); // grating walkway it stands on
        railLine(-hl, 400, hl, 400, 30, s.H, s.S, +s.rails, s.toe === '1', fin);
        L.push([0, 0, 450, 'run ' + nf(s.L) + ' mm'], [-hl, s.H / 2, 400, nf(s.H) + ' mm high']);
      } else if (model === 'platform') {
        var lx = s.L / 2, wz = s.W / 2, H = s.H, nl = Math.ceil(s.L / 2500), beam = s.fin === 'paint' ? C.paint : C.steel;
        var railRgb = s.fin === 'yellow' ? C.yellow : s.fin === 'paint' ? C.paint : C.galv;
        for (var i = 0; i <= nl; i++) {
          var x = -lx + 50 + (s.L - 100) * i / nl;
          [-wz + 50, wz - 50].forEach(function (z) { box(x - 50, x + 50, 0, H - 130, z - 50, z + 50, beam); box(x - 110, x + 110, 0, 12, z - 110, z + 110, beam); });
          box(x - 40, x + 40, H - 130, H - 30, -wz, wz, beam); // cross beam
          if (i < nl) { var xn = -lx + 50 + (s.L - 100) * (i + 1) / nl; [-wz + 40, wz - 40].forEach(function (z) { box(x + 40, xn - 40, H - 130, H - 30, z - 40, z + 40, beam); }); }
        }
        box(-lx, lx, H - 30, H, -wz, wz, C.grate, 1); // grating deck
        if (s.rail !== 'none') {
          railLine(-lx + 25, wz - 25, lx - 25, wz - 25, H, 1000, 1500, 2, true, railRgb);
          railLine(-lx + 25, -wz + 25, lx - 25, -wz + 25, H, 1000, 1500, 2, true, railRgb);
          if (s.rail === 'all') { railLine(-lx + 25, -wz + 25, -lx + 25, wz - 25, H, 1000, 1500, 2, true, railRgb); railLine(lx - 25, -wz + 25, lx - 25, wz - 25, H, 1000, 1500, 2, true, railRgb); }
        }
        L.push([0, H, wz, nf(s.L) + ' mm'], [lx, H, 0, nf(s.W) + ' mm'], [lx, H / 2, wz, nf(H) + ' mm high']);
      } else {
        // clamp close-up: I-beam, bearing bars resting across it, saddle clamp hooked under the flange
        box(-150, 150, -12, 0, -65, 65, C.steel); box(-150, 150, -170, -12, -4, 4, C.steel); box(-150, 150, -182, -170, -65, 65, C.steel);
        for (var b = -4; b <= 4; b++) box(b * 32 - 2.5, b * 32 + 2.5, 0, 32, -150, 150, C.galv);
        [-100, 0, 100].forEach(function (z) { box(-132, 132, 26, 32, z - 3, z + 3, C.galv); });
        var fc = s.fin === 'ss' ? [226, 232, 238] : [214, 222, 230];
        box(-26, 26, -26, -12, 30, 104, fc, 0, 1);                 // hook plate under the flange
        box(-42, 42, 32, 40, 62, 104, fc, 0, 3);                   // saddle over two bearing bars
        box(-42, -34, 6, 40, 62, 104, fc, 0, 3); box(34, 42, 6, 40, 62, 104, fc, 0, 3);
        box(-6, 6, -30, 54, 77, 89, C.dark, 0, 4);                 // bolt through the gap
        box(-13, 13, 40, 52, 70, 96, C.dark, 0, 4);                // nut
        L.push([0, 52, 100, 'saddle clamp'], [-150, -90, 0, 'support beam']);
      }
      return { B: B, L: L };
    };

    // ---- renderer
    var yaw = -0.7, yawGoal = null, pitchA = 0.55, userMoved = false, t0 = performance.now();
    var cw = 0, ch = 0, dpr = 1, sc = 1, ox = 0, oy = 0, cy = 1, sy = 0, cpi = 1, spi = 0, cx0 = 0, cy0 = 0, cz0 = 0;
    var resize = function () { var r = stage.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2); cw = r.width; ch = r.height; canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr); canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px'; kick(); };
    var P = function (x, y, z) { x -= cx0; y -= cy0; z -= cz0; var zr = x * sy + z * cy; return [ox + (x * cy - z * sy) * sc, oy + (zr * spi - y * cpi) * sc]; };
    var depth = function (x, y, z) { x -= cx0; y -= cy0; z -= cz0; return (x * sy + z * cy) * cpi + y * spi; };
    var col = function (rgb, f) { return 'rgb(' + Math.min(255, Math.round(rgb[0] * f)) + ',' + Math.min(255, Math.round(rgb[1] * f)) + ',' + Math.min(255, Math.round(rgb[2] * f)) + ')'; };
    var quad = function (pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < 4; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
    var lit = function (d) { return 0.6 + 0.5 * Math.max(0, d); };
    var drawBox = function (b) {
      var x0 = b[0], x1 = b[1], y0 = b[2], y1 = b[3], z0 = b[4], z1 = b[5], rgb = b[6], xf = sy > 0 ? x1 : x0, zf = cy > 0 ? z1 : z0;
      quad([P(xf, y0, z0), P(xf, y1, z0), P(xf, y1, z1), P(xf, y0, z1)], col(rgb, lit(sy > 0 ? -0.5 : 0.5)));
      quad([P(x0, y0, zf), P(x1, y0, zf), P(x1, y1, zf), P(x0, y1, zf)], col(rgb, lit(cy > 0 ? 0.35 : -0.35)));
      quad([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], col(rgb, 1.08));
      if (b[7]) { // grating pattern on the top face
        var step = Math.max(30, 4 / sc), stepX = Math.max(100, 6 / sc);
        ctx.strokeStyle = col(rgb, 0.72); ctx.lineWidth = 1; ctx.beginPath();
        for (var z = z0 + step; z < z1; z += step) { var a = P(x0, y1, z), c = P(x1, y1, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); }
        ctx.stroke(); ctx.strokeStyle = col(rgb, 0.85); ctx.beginPath();
        for (var x = x0 + stepX; x < x1; x += stepX) { var e = P(x, y1, z0), f = P(x, y1, z1); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); }
        ctx.stroke();
      }
    };
    var pill = function (p, text) {
      ctx.font = '600 12.5px "ClashGrotesk-Variable", "DM Sans", sans-serif';
      var w = ctx.measureText(text).width + 22, h = 26;
      p = [Math.min(Math.max(p[0], w / 2 + 10), cw - w / 2 - 10), Math.min(Math.max(p[1], h / 2 + 64), ch - h / 2 - 40)];
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(p[0] - w / 2, p[1] - h / 2, w, h, 13); else ctx.rect(p[0] - w / 2, p[1] - h / 2, w, h);
      ctx.fillStyle = '#172A46'; ctx.shadowColor = 'rgba(10,31,51,.25)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, p[0], p[1] + 0.5);
    };
    var draw = function () {
      if (!cw) return;
      var sc0 = scene(), B = sc0.B;
      cy = Math.cos(yaw); sy = Math.sin(yaw); cpi = Math.cos(pitchA); spi = Math.sin(pitchA);
      var mnx = Infinity, mxx = -Infinity, mny = Infinity, mxy = -Infinity, mnz = Infinity, mxz = -Infinity;
      B.forEach(function (b) { mnx = Math.min(mnx, b[0]); mxx = Math.max(mxx, b[1]); mny = Math.min(mny, b[2]); mxy = Math.max(mxy, b[3]); mnz = Math.min(mnz, b[4]); mxz = Math.max(mxz, b[5]); });
      cx0 = (mnx + mxx) / 2; cy0 = mny; cz0 = (mnz + mxz) / 2;
      var rad = Math.hypot(mxx - mnx, mxz - mnz) / 2, hgt = mxy - mny;
      sc = Math.min((cw - 80) / (2 * rad), (ch - 130) / (2 * rad * spi + hgt * cpi));
      ox = cw / 2; oy = ch / 2 + hgt * cpi * sc / 2 + 10;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, ch);
      // floor grid + contact shadow
      var g = rad * 1.4, step = [50, 100, 250, 500, 1000, 2000].filter(function (v) { return g / v <= 9; })[0] || 2000;
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(46,63,143,.10)';
      for (var u = -Math.ceil(g / step) * step; u <= g; u += step) {
        var a1 = P(cx0 + u, mny, cz0 - g), a2 = P(cx0 + u, mny, cz0 + g), b1 = P(cx0 - g, mny, cz0 + u), b2 = P(cx0 + g, mny, cz0 + u);
        ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
      }
      ctx.save(); if ('filter' in ctx) ctx.filter = 'blur(12px)';
      quad([P(mnx, mny, mnz), P(mxx, mny, mnz), P(mxx, mny, mxz), P(mnx, mny, mxz)], 'rgba(10,31,51,.16)');
      ctx.restore();
      B.sort(function (a, b) { return (a[8] - b[8]) || depth((a[0] + a[1]) / 2, (a[2] + a[3]) / 2, (a[4] + a[5]) / 2) - depth((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2); });
      B.forEach(drawBox);
      var c = P(cx0, (mny + mxy) / 2, cz0);
      sc0.L.forEach(function (l) { var p = P(l[0], l[1], l[2]), dx = p[0] - c[0], dy = p[1] - c[1], d = Math.hypot(dx, dy) || 1; pill([p[0] + dx / d * 30, p[1] + dy / d * 30], l[3]); });
    };
    var raf = 0, visible = true, dragging = false;
    var frame = function (now) {
      raf = 0; var moving = false;
      if (yawGoal !== null) { var dy = yawGoal - yaw; if (Math.abs(dy) > 0.002) { yaw += dy * 0.15; moving = true; } else { yaw = yawGoal; yawGoal = null; } }
      if (!userMoved && yawGoal === null) { yaw = -0.7 + 0.24 * Math.sin((now - t0) / 2600); moving = true; }
      draw();
      if (visible && (moving || dragging)) raf = requestAnimationFrame(frame);
    };
    var kick = function () { if (!raf && visible) raf = requestAnimationFrame(frame); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }).observe(stage);
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage); else window.addEventListener('resize', resize);
    var lx = 0, ly = 0;
    canvas.addEventListener('pointerdown', function (e) { dragging = true; userMoved = true; yawGoal = null; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); if (!used) { used = true; track('configurator_use', { label: model + '_rotate' }); } kick(); });
    canvas.addEventListener('pointermove', function (e) { if (!dragging) return; yaw += (e.clientX - lx) * 0.009; pitchA = Math.max(0.15, Math.min(1.2, pitchA + (e.clientY - ly) * 0.005)); lx = e.clientX; ly = e.clientY; kick(); });
    var stop = function () { dragging = false; stage.classList.remove('is-dragging'); };
    canvas.addEventListener('pointerup', stop); canvas.addEventListener('pointercancel', stop);
    [].forEach.call(root.querySelectorAll('[data-rotate]'), function (b) { b.addEventListener('click', function () { userMoved = true; yawGoal = (yawGoal !== null ? yawGoal : yaw) + (+b.getAttribute('data-rotate')) * Math.PI / 4; kick(); }); });
    update(); resize();
  });

  /* ---------- Grating Finder ---------- */
  doc.querySelectorAll('.finder-form').forEach(function (form) {
    var data = JSON.parse(doc.getElementById(form.getAttribute('data-source')).textContent);
    var box = form.closest('.grating-finder');
    var cards = box.querySelector('.finder-cards'), spec = box.querySelector('.finder-spec'), quote = box.querySelector('.finder-quote');
    var APP = {
      walk: ['walkway-gratings', 'platform-gratings', 'electroforged-steel-gratings'],
      stairs: ['stair-treads', 'handrails-access-systems'],
      drain: ['trench-cover-gratings', 'drainage-channel-gratings'],
      vehicle: ['heavy-duty-steel-gratings', 'manual-welded-gratings', 'trench-cover-gratings'],
      cutout: ['customized-gratings', 'platform-gratings'],
      visible: ['press-locked-steel-gratings', 'ss-gratings'],
      structure: ['industrial-platforms-catwalks', 'structural-steel-fabrication', 'handrails-access-systems']
    };
    var ENV = {
      indoor: { mat: 'Mild steel (IS 2062 E250 A)', fin: 'Painted or self colour', surf: 'Plain' },
      outdoor: { mat: 'Mild steel (IS 2062 E250 A)', fin: 'Hot-dip galvanized (IS 4759)', surf: 'Serrated for wet areas', add: 'galvanized-steel-gratings' },
      corrosive: { mat: 'Stainless steel, or galvanized MS', fin: 'SS finish or hot-dip galvanized', surf: 'Serrated recommended', add: 'ss-gratings' },
      hygienic: { mat: 'Stainless steel', fin: 'SS surface finished / electro-polished', surf: 'Serrated for washdown', add: 'ss-gratings' }
    };
    var LOAD = { foot: 'Pedestrian — standard sections', trolley: 'Trolley / forklift — heavier section, confirm with span', truck: 'Vehicle — heavy-duty section to your wheel load' };
    function run() {
      var fd = new FormData(form), a = fd.get('app'), e = fd.get('env'), l = fd.get('load');
      var list = APP[a].slice();
      if (l !== 'foot' && a !== 'vehicle' && a !== 'structure') list.unshift('heavy-duty-steel-gratings');
      if (ENV[e].add && list.indexOf(ENV[e].add) < 0) list.push(ENV[e].add);
      list = list.filter(function (s, i) { return list.indexOf(s) === i && data[s]; }).slice(0, 3);
      cards.innerHTML = list.map(function (s) {
        var p = data[s];
        return '<a class="finder-card" href="/products/' + s + '/"><img src="' + p.img + '" alt="" width="96" height="72" loading="lazy"><span><strong>' + p.n + '</strong><small>' + p.c + '</small></span></a>';
      }).join('');
      var rows = [['Material', ENV[e].mat], ['Finish', ENV[e].fin], ['Surface', ENV[e].surf], ['Duty', LOAD[l]]];
      spec.innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
      var summary = data[list[0]].n + ' — ' + ENV[e].fin + ', ' + ENV[e].surf.toLowerCase() + ', ' + LOAD[l].split(' — ')[0].toLowerCase() + ' duty';
      quote.href = '/request-a-quote/?product=' + list[0] + '&spec=' + encodeURIComponent('Grating finder: ' + summary);
      track('grating_finder', { application: a, environment: e, load: l });
    }
    form.addEventListener('change', run);
    run();
  });

  /* ---------- Quote popup: every "Get a quote" link opens the shared RFQ form ---------- */
  var qm = doc.getElementById('quote-modal');
  if (qm && typeof qm.showModal === 'function' && !/\/request-a-quote\//.test(location.pathname)) {
    var qmSpec = qm.querySelector('.quote-modal-spec');
    doc.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="/request-a-quote/"]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || qm.contains(a)) return;
      e.preventDefault();
      var u = new URL(a.href, location.href), prod = u.searchParams.get('product'), spec = u.searchParams.get('spec');
      var sel = qm.querySelector('select[name="product"]'), msg = qm.querySelector('textarea[name="message"]');
      if (sel) { var o = prod && sel.querySelector('option[data-slug="' + prod.replace(/[^a-z0-9-]/g, '') + '"]'); sel.value = o ? o.value : sel.value; }
      if (msg && spec) msg.value = spec.slice(0, 400);
      qmSpec.hidden = !spec; qmSpec.textContent = spec ? spec.replace(/^3D configurator: /, '') : '';
      var src = qm.querySelector('input[name="form_source"]'); if (src) src.value = 'quote-popup:' + (a.getAttribute('data-track-label') || 'link');
      qm.showModal(); doc.documentElement.classList.add('nav-locked');
      track('quote_popup_open', { label: a.getAttribute('data-track-label') || '' });
      setTimeout(function () { var f = qm.querySelector('input[name="name"]'); if (f) f.focus(); }, 60);
    });
    var closeQ = function () { qm.close(); };
    qm.addEventListener('close', function () { doc.documentElement.classList.remove('nav-locked'); });
    [].forEach.call(qm.querySelectorAll('[data-close-quote]'), function (b) { b.addEventListener('click', closeQ); });
    qm.addEventListener('click', function (e) { if (e.target === qm) closeQ(); }); // click on the backdrop
  }

  /* ---------- Forms ---------- */
  var params = new URLSearchParams(window.location.search);
  var preProduct = params.get('product');
  var preSpec = params.get('spec');
  function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function setError(input, msg) {
    var field = input.closest('.field');
    if (!field) return;
    var err = field.querySelector('.field-error');
    field.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) { err.textContent = msg || ''; err.hidden = !msg; }
  }
  function labelOf(input) {
    var l = input.closest('.field') && input.closest('.field').querySelector('label');
    var t = ((l && l.textContent) || input.getAttribute('placeholder') || 'this field').replace(/[*]/g, '').replace('(optional)', '').trim();
    return t.charAt(0).toLowerCase() + t.slice(1);
  }
  function validate(input) {
    var v = (input.value || '').trim();
    if (input.required && !v) return setError(input, input.tagName === 'SELECT' ? 'Please select a ' + labelOf(input) + '.' : 'Please enter your ' + labelOf(input) + '.'), false;
    if (v && input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setError(input, 'Please enter a valid email, e.g. name@company.com.'), false;
    if (v && input.type === 'tel' && v.replace(/\D/g, '').length < 8) return setError(input, 'Please enter a valid phone number (at least 8 digits).'), false;
    setError(input, '');
    return true;
  }

  var pageStart = Date.now();
  doc.querySelectorAll('.lead-form').forEach(function (form) {
    var pageUrl = form.querySelector('[name="page_url"]');
    if (pageUrl) pageUrl.value = window.location.href;
    if (preProduct) {
      var opt = form.querySelector('select[name="product"] option[data-slug="' + preProduct.replace(/[^a-z0-9-]/g, '') + '"]');
      if (opt) opt.selected = true;
    }
    if (preSpec) {
      var msg = form.querySelector('textarea[name="message"]');
      if (msg && !msg.value) msg.value = preSpec.slice(0, 400);
    }
    var inputs = form.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([name="_gotcha"]), select, textarea');
    inputs.forEach(function (input) {
      input.addEventListener('blur', function () { if (input.value || input.getAttribute('aria-invalid') === 'true') validate(input); });
      input.addEventListener('input', function () { if (input.getAttribute('aria-invalid') === 'true') validate(input); });
    });

    var fileInput = form.querySelector('input[type="file"]');
    var maxMB = parseFloat(form.getAttribute('data-max-mb') || '10');
    function checkFiles() {
      if (!fileInput) return true;
      var list = form.querySelector('.file-list'), total = 0;
      if (list) list.innerHTML = '';
      Array.prototype.forEach.call(fileInput.files, function (f) {
        total += f.size;
        if (list) { var li = doc.createElement('li'); var a = doc.createElement('span'); a.textContent = f.name; var b = doc.createElement('small'); b.textContent = fmtSize(f.size); li.appendChild(a); li.appendChild(b); list.appendChild(li); }
      });
      var err = form.querySelector('#' + fileInput.id + '-error'), over = total > maxMB * 1048576;
      if (err) { err.hidden = !over; err.textContent = over ? 'Files total ' + fmtSize(total) + '. Please keep attachments under ' + maxMB + ' MB, or send large drawings on WhatsApp or email.' : ''; }
      return !over;
    }
    if (fileInput) {
      fileInput.addEventListener('change', checkFiles);
      var dz = fileInput.closest('.dropzone');
      ['dragenter', 'dragover'].forEach(function (ev) { dz.addEventListener(ev, function () { dz.classList.add('is-drag'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { dz.addEventListener(ev, function () { dz.classList.remove('is-drag'); }); });
    }

    var status = form.querySelector('.form-status');
    function showStatus(type, html) { status.className = 'form-status is-' + type; status.innerHTML = html; status.focus(); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      inputs.forEach(function (i) { if (!validate(i) && !first) first = i; });
      if (!checkFiles() && !first) first = fileInput;
      if (first) { first.focus(); return; }
      if (form.querySelector('[name="_gotcha"]').value) return;

      var btn = form.querySelector('button[type="submit"]');
      var label = btn.querySelector('.btn-label');
      var original = label ? label.textContent : '';
      var endpoint = form.getAttribute('data-endpoint');
      var formName = form.getAttribute('data-form');
      var mail = form.getAttribute('data-email');
      var wa = (doc.querySelector('a[href*="wa.me"]') || {}).href || '#';

      function mailtoFallback() {
        var data = new FormData(form), lines = [];
        ['name', 'company', 'email', 'phone', 'product', 'quantity', 'message', 'material', 'finish', 'surface', 'industry', 'load_requirement', 'delivery_location', 'required_by'].forEach(function (k) { var v = data.get(k); if (v) lines.push(k.replace(/_/g, ' ') + ': ' + v); });
        lines.push('', 'Sent from: ' + window.location.href);
        window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Website enquiry' + (data.get('product') ? ' — ' + data.get('product') : '')) + '&body=' + encodeURIComponent(lines.join('\n'));
        showStatus('info', '<strong>Your email app should open with your enquiry filled in</strong> — please press send and attach any drawings. Or <a href="' + wa + '" target="_blank" rel="noopener">send it on WhatsApp</a>.');
      }

      if (!endpoint) { mailtoFallback(); return; }
      btn.classList.add('is-loading'); btn.disabled = true; if (label) label.textContent = 'Sending…';
      var payload = new FormData(form);
      payload.set('_e', String(Math.round((Date.now() - pageStart) / 1000))); // seconds on page (bot time-trap)
      fetch(endpoint, { method: 'POST', body: payload, headers: { Accept: 'application/json' } })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { if (!res.ok || j.ok === false) throw new Error(j.error || 'HTTP ' + res.status); return j; }); })
        .then(function () {
          track('generate_lead', { form_name: formName, method: 'form' });
          if (formName === 'callback') {
            form.reset();
            btn.classList.remove('is-loading'); btn.disabled = false;
            showStatus('success', 'Thank you — our sales team will call you back shortly.');
          } else {
            window.location.href = '/thank-you/';
          }
        })
        .catch(function () {
          btn.classList.remove('is-loading'); btn.disabled = false; if (label) label.textContent = original;
          showStatus('error', '<strong>Sorry, your enquiry could not be sent.</strong> Please try again, call <a href="tel:+919095158999">+91 90951 58999</a>, or <a href="' + wa + '" target="_blank" rel="noopener">WhatsApp us</a>.');
        });
    });
  });
})();
