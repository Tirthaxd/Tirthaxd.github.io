/* fx.js — Photonics x Electronics visual layer for tirthaxd.github.io
   Loaded after main.js. Pure vanilla JS, no dependencies.
   Does not change any content; only adds canvases, effects and animations. */
(function () {
  'use strict';

  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FINE = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
  var MOBILE = innerWidth < 768;
  var TAU = Math.PI * 2;
  var mouse = { x: -9999, y: -9999, on: false };
  var scroll = { y: window.scrollY || 0, v: 0 };
  var RGB = ['34,211,238', '96,165,250', '167,139,250', '240,171,252'];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function mk(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function ease(u) { return 1 - Math.pow(1 - u, 3); }
  function smooth(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function safe(fn) { try { return fn(); } catch (e) { if (window.console) console.warn('[fx]', e); return null; } }
  function fitCanvas(c, ctx, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, MOBILE ? 1.5 : 2);
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ------------------------------------------------------------------
     1. Page background: PCB traces with electron pulses, drifting light
        beams, interference waves, photon particles (plexus)
     ------------------------------------------------------------------ */
  function Background() {
    var c = mk('canvas'); c.id = 'fx-bg'; c.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(c, document.body.firstChild);
    var ctx = c.getContext('2d'), W = 0, H = 0, traces = [], parts = [], phase = 0, CELL = 48;
    var dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];

    function build() {
      traces = []; parts = [];
      var n = MOBILE ? 8 : Math.round(Math.min(24, W * H / 60000)), i, j;
      for (i = 0; i < n; i++) {
        var d = Math.floor(rnd(0, 4)), pts = [[Math.round(rnd(0, W / CELL)) * CELL, Math.round(rnd(0, H / CELL)) * CELL]];
        var segs = Math.floor(rnd(4, 8));
        for (j = 0; j < segs; j++) {
          var last = pts[pts.length - 1], len = Math.floor(rnd(2, 7));
          var nx = Math.max(0, Math.min(Math.floor(W / CELL) * CELL, last[0] + dirs[d][0] * len * CELL));
          var ny = Math.max(0, Math.min(Math.floor(H / CELL) * CELL, last[1] + dirs[d][1] * len * CELL));
          if (nx === last[0] && ny === last[1]) { d = (d + 1) % 4; continue; }
          pts.push([nx, ny]);
          d = (d + (Math.random() < 0.5 ? 1 : 3)) % 4;
        }
        if (pts.length < 3) continue;
        var cum = [0];
        for (j = 1; j < pts.length; j++) cum.push(cum[j - 1] + Math.abs(pts[j][0] - pts[j - 1][0]) + Math.abs(pts[j][1] - pts[j - 1][1]));
        var total = cum[cum.length - 1], pulses = [];
        for (j = 0; j < 2; j++) pulses.push({ s: rnd(0, total), v: rnd(70, 150), col: Math.random() < 0.55 ? '251,191,36' : '34,211,238' });
        traces.push({ pts: pts, cum: cum, total: total, pulses: pulses });
      }
      var pn = MOBILE ? 24 : Math.round(Math.min(64, W * H / 26000));
      for (i = 0; i < pn; i++) parts.push({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-0.2, 0.2), vy: rnd(-0.2, 0.2), col: RGB[Math.floor(rnd(0, 4))], r: rnd(0.9, 1.9) });
    }
    function at(t, s) {
      var k = 1;
      while (k < t.cum.length - 1 && t.cum[k] < s) k++;
      var a = t.pts[k - 1], b = t.pts[k], u = (s - t.cum[k - 1]) / ((t.cum[k] - t.cum[k - 1]) || 1);
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
    function resize() { W = innerWidth; H = innerHeight; fitCanvas(c, ctx, W, H); build(); }

    var beams = [[0.55, '34,211,238', 0.10], [-0.35, '167,139,250', 0.09], [0.2, '96,165,250', 0.07]];
    var wcols = ['34,211,238', '96,165,250', '167,139,250', '240,171,252'];

    function frame(dt) {
      var i, j, k, x, y, p, t;
      var sv = Math.min(2.2, Math.abs(scroll.v) * 0.02);
      phase += dt * (0.35 + sv);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      // drifting light beams
      var L = Math.max(W, H) * 1.4;
      for (i = 0; i < beams.length; i++) {
        var b = beams[i], ang = b[0] + Math.sin(phase * 0.35 + i * 2) * 0.12, w = 110 + i * 40;
        ctx.save();
        ctx.translate(W * (0.25 + 0.25 * i) + Math.sin(phase * 0.2 + i) * W * 0.1, H * 0.3);
        ctx.rotate(ang);
        var g = ctx.createLinearGradient(0, -w, 0, w);
        g.addColorStop(0, 'rgba(' + b[1] + ',0)'); g.addColorStop(0.5, 'rgba(' + b[1] + ',' + b[2] + ')'); g.addColorStop(1, 'rgba(' + b[1] + ',0)');
        ctx.fillStyle = g; ctx.fillRect(-L, -w, L * 2, w * 2);
        ctx.restore();
      }

      // PCB traces
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(96,165,250,0.06)';
      ctx.beginPath();
      for (i = 0; i < traces.length; i++) {
        t = traces[i];
        ctx.moveTo(t.pts[0][0], t.pts[0][1]);
        for (j = 1; j < t.pts.length; j++) ctx.lineTo(t.pts[j][0], t.pts[j][1]);
      }
      ctx.stroke();
      ctx.beginPath();
      for (i = 0; i < traces.length; i++) {
        t = traces[i];
        for (j = 0; j < t.pts.length; j += (j === 0 ? t.pts.length - 1 : t.pts.length - 1)) {
          ctx.moveTo(t.pts[j][0] + 3.5, t.pts[j][1]); ctx.arc(t.pts[j][0], t.pts[j][1], 3.5, 0, TAU);
        }
      }
      ctx.stroke();
      // electron pulses
      for (i = 0; i < traces.length; i++) {
        t = traces[i];
        for (j = 0; j < t.pulses.length; j++) {
          p = t.pulses[j]; p.s += p.v * dt * (1 + sv * 1.5);
          if (p.s > t.total + 80) p.s = -40;
          for (k = 0; k < 8; k++) {
            var s2 = p.s - k * 7; if (s2 < 0 || s2 > t.total) continue;
            var q = at(t, s2);
            ctx.fillStyle = 'rgba(' + p.col + ',' + (0.4 * (1 - k / 8)) + ')';
            ctx.beginPath(); ctx.arc(q[0], q[1], 2.1 - k * 0.12, 0, TAU); ctx.fill();
          }
          if (p.s >= 0 && p.s <= t.total) {
            var h = at(t, p.s);
            ctx.fillStyle = 'rgba(' + p.col + ',0.08)'; ctx.beginPath(); ctx.arc(h[0], h[1], 8, 0, TAU); ctx.fill();
          }
        }
      }

      // interference waves
      var base = H * 0.88;
      for (k = 0; k < 4; k++) {
        ctx.beginPath();
        for (x = 0; x <= W + 10; x += 10) {
          var bump = mouse.on ? 36 * Math.exp(-Math.pow(x - mouse.x, 2) / 45000) * Math.exp(-Math.abs(mouse.y - base) / 420) : 0;
          y = base + Math.sin(x * 0.006 + phase * (1 + k * 0.25) + k * 1.3) * (14 + k * 5) + Math.sin(x * 0.0135 - phase * 0.8 + k) * 7 -
              bump * Math.sin(x * 0.02 + phase * 2) * (k % 2 ? -1 : 1);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(' + wcols[k] + ',' + (0.28 - k * 0.045) + ')'; ctx.lineWidth = 1.3; ctx.stroke();
      }

      // photon particles + plexus
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        if (mouse.on) {
          var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 14400 && d2 > 1) { var d = Math.sqrt(d2), f = (1 - d / 120) * 0.7; p.x += dx / d * f; p.y += dy / d * f; }
        }
        p.x += p.vx; p.y += p.vy + sv * 0.2;
        if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
        ctx.fillStyle = 'rgba(' + p.col + ',0.45)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
        for (j = i + 1; j < parts.length; j++) {
          var q2 = parts[j], ex = p.x - q2.x, ey = p.y - q2.y, dd = ex * ex + ey * ey;
          if (dd < 9600) {
            ctx.strokeStyle = 'rgba(96,165,250,' + (0.1 * (1 - dd / 9600)) + ')'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
          }
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    resize();
    return { frame: frame, resize: resize, always: true };
  }

  /* ------------------------------------------------------------------
     2. Hero: photonic-crystal-fibre cross-section (hex air-hole lattice,
        guided-mode pulse, gold SPR ring with travelling plasmon wave)
     ------------------------------------------------------------------ */
  function HeroLattice() {
    var hero = $('#home'); if (!hero) return null;
    hero.classList.add('fx-hero');
    var c = mk('canvas', 'fx-hero-canvas'); c.setAttribute('aria-hidden', 'true');
    hero.insertBefore(c, hero.firstChild);
    var ctx = c.getContext('2d'), W = 0, H = 0, L = 40, cx = 0, cy = 0, holes = [], wide = true, vis = true;

    function resize() {
      var r = hero.getBoundingClientRect(); W = r.width; H = r.height; fitCanvas(c, ctx, W, H);
      wide = W >= 768;
      L = wide ? Math.min(H / 14.2, W * 0.2 / 6.4, 42) : Math.min(W * 0.46 / 6.4, 34);
      cx = wide ? W * 0.80 : W * 0.5; cy = H * 0.5;
      holes = [];
      for (var i = -5; i <= 5; i++) for (var j = -5; j <= 5; j++) {
        if (Math.abs(i + j) > 5 || (i === 0 && j === 0)) continue;
        holes.push({ x: L * (i + j / 2), y: L * j * 0.866, ring: Math.max(Math.abs(i), Math.abs(j), Math.abs(i + j)) });
      }
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(hero);

    function frame(dt, now) {
      if (!vis) return;
      var t = now / 1000, i, rect = hero.getBoundingClientRect();
      var mx = mouse.x - rect.left - cx, my = mouse.y - rect.top - cy, A = wide ? 1 : 0.9;
      ctx.clearRect(0, 0, W, H);
      ctx.save(); ctx.translate(cx, cy);
      // silica disc
      var Rd = L * 6.35, bg = ctx.createRadialGradient(0, 0, 0, 0, 0, Rd);
      bg.addColorStop(0, 'rgba(60,110,200,0.22)'); bg.addColorStop(1, 'rgba(60,110,200,0.04)');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, Rd, 0, TAU); ctx.fill();
      // guided-mode pulse
      var pr = ((t * 0.2) % 1) * Rd * 1.3;
      ctx.strokeStyle = 'rgba(34,211,238,' + (0.28 * (1 - pr / (Rd * 1.3))) + ')'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, pr, 0, TAU); ctx.stroke();
      // air holes
      ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < holes.length; i++) {
        var h = holes[i], d = Math.sqrt(h.x * h.x + h.y * h.y), pulse = Math.exp(-Math.pow(d - pr, 2) / (2 * L * L * 0.7)) * (1 - pr / (Rd * 1.3));
        var md = Math.sqrt(Math.pow(h.x - mx, 2) + Math.pow(h.y - my, 2)), m = Math.exp(-md * md / (2 * L * L * 4.5));
        var e = Math.min(1, pulse + m), hr = L * (h.ring <= 2 ? 0.34 : 0.27);
        if (e > 0.12) {
          var gg = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, hr * 2.4);
          gg.addColorStop(0, 'rgba(103,232,249,' + (0.5 * e) + ')'); gg.addColorStop(1, 'rgba(103,232,249,0)');
          ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(h.x, h.y, hr * 2.4, 0, TAU); ctx.fill();
        }
        ctx.strokeStyle = 'rgba(' + (m > pulse ? '167,139,250' : '103,232,249') + ',' + ((0.14 + 0.7 * e) * A) + ')'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(h.x, h.y, hr, 0, TAU); ctx.stroke();
      }
      // core glow
      var cp = 0.65 + 0.35 * Math.sin(t * 2.2), cg = ctx.createRadialGradient(0, 0, 0, 0, 0, L * 1.25);
      cg.addColorStop(0, 'rgba(255,255,255,' + (0.9 * cp) + ')'); cg.addColorStop(0.35, 'rgba(103,232,249,' + (0.5 * cp) + ')'); cg.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, L * 1.25, 0, TAU); ctx.fill();
      // gold SPR ring (surface plasmon wave)
      var Rr = L * 6.35, N = 170;
      ctx.strokeStyle = 'rgba(251,191,36,0.16)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, Rr, 0, TAU); ctx.stroke();
      for (i = 0; i < N; i++) {
        var th = i / N * TAU, wv = Math.sin(10 * th - t * 2.4), r = Rr + 2.6 * wv;
        ctx.fillStyle = 'rgba(251,191,36,' + ((0.12 + 0.6 * Math.max(0, wv)) * A) + ')';
        ctx.beginPath(); ctx.arc(Math.cos(th) * r, Math.sin(th) * r, 1.4, 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      if (wide) {
        ctx.font = '10px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(165,243,252,0.6)';
        ctx.fillText('core', 14, -12);
        ctx.fillStyle = 'rgba(252,211,77,0.7)';
        ctx.textAlign = 'center'; ctx.fillText('Au film \u00b7 SPR', 0, -(Rr + 9)); ctx.textAlign = 'left';
      }
      ctx.restore();
    }
    resize();
    return { frame: frame, resize: resize };
  }

  /* ------------------------------------------------------------------
     3. Signal strip: optical carrier -> photodetector -> digital output
     ------------------------------------------------------------------ */
  function Signal() {
    var hero = $('#home'); if (!hero) return null;
    var host = mk('div', 'fx-signal', '<canvas></canvas><span class="fx-sig-l">\u03bb \u00b7 optical carrier</span><span class="fx-sig-m">photodetector</span><span class="fx-sig-r">V \u00b7 digital output</span>');
    hero.parentNode.insertBefore(host, hero.nextSibling);
    var items = ['Photonic Crystal Fiber', 'Surface Plasmon Resonance', 'SOI Slot Waveguides', 'FEM Electromagnetics', 'Full-Custom 90 nm CMOS', 'LECTOR Leakage Control',
                 'Current-Starved VCO', 'Silvaco TCAD', 'Deep-Learning EDA', 'SMT PCB Manufacturing'];
    var spans = ''; for (var k = 0; k < 2; k++) items.forEach(function (s) { spans += '<span>' + s + '</span>'; });
    host.parentNode.insertBefore(mk('div', 'fx-ticker', '<div class="fx-ticker-track">' + spans + '</div>'), host.nextSibling);

    var c = host.firstChild, ctx = c.getContext('2d'), W = 0, H = 0, vis = true;
    function resize() { var r = host.getBoundingClientRect(); W = r.width; H = r.height; fitCanvas(c, ctx, W, H); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(host);
    function frame(dt, now) {
      if (!vis) return;
      var t = now / 1000, mid = H * 0.46, amp = H * 0.32, x, pts = [];
      ctx.clearRect(0, 0, W, H);
      for (x = 0; x <= W; x += 3) {
        var mix = smooth(0.42, 0.58, x / W);
        var an = Math.sin(x * 0.045 - t * 5) * (0.55 + 0.35 * Math.sin(x * 0.006 + t * 1.4));
        var dg = Math.sin(x * 0.03 - t * 3) > 0 ? 0.7 : -0.7;
        pts.push([x, mid - (an * (1 - mix) + dg * mix) * amp]);
      }
      var g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, '#22d3ee'); g.addColorStop(0.44, '#60a5fa'); g.addColorStop(0.56, '#fbbf24'); g.addColorStop(1, '#f59e0b');
      [[5, 0.12], [1.6, 0.95]].forEach(function (s) {
        ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
        ctx.strokeStyle = g; ctx.globalAlpha = s[1]; ctx.lineWidth = s[0]; ctx.lineJoin = 'round'; ctx.stroke();
      });
      ctx.globalAlpha = 1;
      ctx.setLineDash([3, 5]); ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(W / 2, 4); ctx.lineTo(W / 2, H - 4); ctx.stroke(); ctx.setLineDash([]);
    }
    resize();
    return { frame: frame, resize: resize };
  }

  /* ------------------------------------------------------------------
     4. Click effects. Buttons/links -> optical (prism dispersion + Airy
        rings). Everything else -> electronic (circuit-trace surge).
     ------------------------------------------------------------------ */
  function ClickFX() {
    var c = mk('canvas'); c.id = 'fx-click'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    var ctx = c.getContext('2d'), W = 0, H = 0, list = [], cleared = true;
    var dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    function resize() { W = innerWidth; H = innerHeight; fitCanvas(c, ctx, W, H); }

    function add(type, x, y) {
      var e = { type: type, x: x, y: y, t: 0 };
      if (type === 'prism') { e.dur = 1.15; e.ang = rnd(0.02, 0.22); }
      else if (type === 'airy') { e.dur = 0.95; }
      else {
        e.dur = 1.4; e.paths = [];
        var n = 5, base = Math.floor(rnd(0, 4));
        for (var k = 0; k < n; k++) {
          var d = (base + k) % 4, pts = [[x, y]], segs = 3 + Math.floor(rnd(0, 3));
          for (var s = 0; s < segs; s++) {
            var last = pts[pts.length - 1], len = rnd(26, 100);
            pts.push([last[0] + dirs[d][0] * len, last[1] + dirs[d][1] * len]);
            d = (d + (Math.random() < 0.5 ? 1 : 3)) % 4;
          }
          var cum = [0];
          for (s = 1; s < pts.length; s++) cum.push(cum[s - 1] + Math.abs(pts[s][0] - pts[s - 1][0]) + Math.abs(pts[s][1] - pts[s - 1][1]));
          e.paths.push({ pts: pts, cum: cum, total: cum[cum.length - 1], col: k % 2 ? '34,211,238' : '251,191,36' });
        }
      }
      list.push(e);
      if (list.length > 14) list.shift();
    }

    function drawPrism(e) {
      var u = e.t, a = u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4, i;
      var sx = e.x - 300, sy = e.y - 60, p1 = Math.min(1, u / 0.22);
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.9 * a) + ')'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (e.x - sx) * p1, sy + (e.y - sy) * p1); ctx.stroke();
      ctx.strokeStyle = 'rgba(190,230,255,' + (0.75 * a) + ')'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(e.x, e.y - 15); ctx.lineTo(e.x + 13, e.y + 8); ctx.lineTo(e.x - 13, e.y + 8); ctx.closePath(); ctx.stroke();
      if (u > 0.2) {
        var p2 = ease((u - 0.2) / 0.8);
        for (i = 0; i < 7; i++) {
          var ang = e.ang + (i - 3) * 0.075 + 0.1, Ln = (330 + i * 6) * p2, x2 = e.x + Math.cos(ang) * Ln, y2 = e.y + Math.sin(ang) * Ln;
          var col = 'hsla(' + (i * 45) + ',100%,62%,';
          ctx.strokeStyle = col + (0.9 * (1 - p2 * 0.92)) + ')'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.fillStyle = col + (0.5 * (1 - p2)) + ')'; ctx.beginPath(); ctx.arc(x2, y2, 4, 0, TAU); ctx.fill();
        }
      }
    }
    function drawAiry(e) {
      var u = e.t, i;
      for (i = 0; i < 3; i++) {
        var r = (10 + 74 * ease(u)) * (1 + i * 0.55), al = (1 - u) * (0.55 - i * 0.14);
        ctx.strokeStyle = (i ? 'rgba(34,211,238,' : 'rgba(255,255,255,') + al + ')'; ctx.lineWidth = 1.6 - i * 0.3;
        ctx.beginPath(); ctx.arc(e.x, e.y, r, 0, TAU); ctx.stroke();
      }
    }
    function drawSurge(e) {
      var u = e.t, head = ease(Math.min(1, u / 0.55)), fade = u < 0.55 ? 1 : 1 - (u - 0.55) / 0.45, i, k;
      for (i = 0; i < e.paths.length; i++) {
        var p = e.paths[i], h = head * p.total, pos = p.pts[0];
        ctx.strokeStyle = 'rgba(' + p.col + ',' + (0.9 * fade) + ')'; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(p.pts[0][0], p.pts[0][1]);
        for (k = 1; k < p.pts.length; k++) {
          if (p.cum[k] <= h) { ctx.lineTo(p.pts[k][0], p.pts[k][1]); pos = p.pts[k]; }
          else {
            var f = (h - p.cum[k - 1]) / (p.cum[k] - p.cum[k - 1]);
            pos = [p.pts[k - 1][0] + (p.pts[k][0] - p.pts[k - 1][0]) * f, p.pts[k - 1][1] + (p.pts[k][1] - p.pts[k - 1][1]) * f];
            ctx.lineTo(pos[0], pos[1]); break;
          }
        }
        ctx.stroke();
        for (k = 1; k < p.pts.length; k++) if (p.cum[k] <= h) {
          ctx.strokeRect(p.pts[k][0] - 3, p.pts[k][1] - 3, 6, 6);
        }
        ctx.fillStyle = 'rgba(255,255,255,' + (0.95 * fade) + ')'; ctx.beginPath(); ctx.arc(pos[0], pos[1], 3, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(' + p.col + ',' + (0.22 * fade) + ')'; ctx.beginPath(); ctx.arc(pos[0], pos[1], 11, 0, TAU); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(34,211,238,' + (0.8 * fade) + ')'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(e.x, e.y, 5 + 12 * ease(Math.min(1, u * 1.4)), 0, TAU); ctx.stroke();
    }
    function frame(dt) {
      if (!list.length) { if (!cleared) { ctx.clearRect(0, 0, W, H); cleared = true; } return; }
      cleared = false; ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
      for (var i = list.length - 1; i >= 0; i--) {
        var e = list[i]; e.t += dt / e.dur;
        if (e.t >= 1) { list.splice(i, 1); continue; }
        if (e.type === 'prism') drawPrism(e); else if (e.type === 'airy') drawAiry(e); else drawSurge(e);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    if (!RM) addEventListener('pointerdown', function (ev) {
      if (ev.button > 0) return;
      var t = ev.target, el = t && t.closest ? t : null;
      if (el && el.closest('input,textarea,select')) return;
      if (el && el.closest('button,a,[role=button],label,summary')) { add('prism', ev.clientX, ev.clientY); add('airy', ev.clientX, ev.clientY); }
      else add('surge', ev.clientX, ev.clientY);
    }, { passive: true, capture: true });
    resize();
    return { frame: frame, resize: resize, always: true };
  }

  /* ------------------------------------------------------------------
     5. Cursor light, scroll progress, laser-scan page transition
     ------------------------------------------------------------------ */
  function Cursor() {
    if (!FINE || RM) return null;
    var el = mk('div', 'fx-cursor'); document.body.appendChild(el);
    var x = innerWidth / 2, y = innerHeight / 2;
    addEventListener('mouseout', function (e) { if (!e.relatedTarget) el.classList.remove('on'); });
    return { frame: function () {
      if (mouse.on) el.classList.add('on');
      x += (mouse.x - x) * 0.14; y += (mouse.y - y) * 0.14;
      el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    }, always: true };
  }
  function Progress() {
    var bar = mk('div', 'fx-progress'); document.body.appendChild(bar);
    function upd() {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    }
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }
  var scanEl;
  function scanSweep() {
    if (RM || !scanEl) return;
    scanEl.classList.remove('go'); void scanEl.offsetWidth; scanEl.classList.add('go');
  }

  /* ------------------------------------------------------------------
     6. Scroll reveal (staggered), count-up numbers, 3D tilt cards
     ------------------------------------------------------------------ */
  var io = null, mo = null, RV_SEL = 'main .page-view > *, main section > *:not(h2):not(.gsites-divider), main .grid > *';
  function countUp(el) {
    var tn = el.firstChild;
    if (!tn || tn.nodeType !== 3) return;
    /* Remember the true value once. Without this, a second trigger that fires while the
       first count is still running reads a half-counted number (e.g. 3.30) as the "target". */
    var final = el.getAttribute('data-final');
    if (final === null) { final = tn.nodeValue.trim(); el.setAttribute('data-final', final); }
    if (el.getAttribute('data-counting') === '1') return;
    var m = final.match(/^(\d+(?:\.\d+)?)(\+?)$/);
    if (!m) return;
    var val = parseFloat(m[1]), dec = (m[1].split('.')[1] || '').length, suf = m[2], t0 = performance.now();
    el.setAttribute('data-counting', '1');
    function done() { tn.nodeValue = final; el.setAttribute('data-counting', '0'); }
    setTimeout(done, 1700); /* safety net: always land on the exact value, even if the tab was in the background */
    (function step(now) {
      if (el.getAttribute('data-counting') !== '1') return;
      var u = Math.min(1, (now - t0) / 1300);
      tn.nodeValue = (val * ease(u)).toFixed(dec) + suf;
      if (u < 1) requestAnimationFrame(step); else done();
    })(t0);
  }
  function Reveal() {
    if (RM || !('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, delay = Math.min(n++, 6) * 70;
        io.unobserve(el);
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('in');
        $$('.text-2xl.font-extrabold', el).concat(el.matches('.text-2xl.font-extrabold') ? [el] : []).forEach(countUp);
        setTimeout(function () { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1000 + delay);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
    refreshReveal();
    var main = $('main'), timer;
    if (main && 'MutationObserver' in window) {
      mo = new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(refreshReveal, 60); });
      mo.observe(main, { childList: true, subtree: true });
    }
  }
  function refreshReveal() {
    if (!io) return;
    $$(RV_SEL).forEach(function (el) {
      if (el.dataset.rv) return;
      el.dataset.rv = '1'; el.classList.add('rv'); io.observe(el);
    });
  }
  function Tilt() {
    if (!FINE || RM) return;
    var cur = null;
    function reset(el) { if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); } }
    addEventListener('pointermove', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('main .rounded-xl.border, main .rounded-lg.border') : null;
      if (el !== cur) { reset(cur); cur = el; if (el) el.classList.add('fx-tilt'); }
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.width > 520 || r.height > 480) { el.classList.remove('fx-tilt'); cur = null; return; }
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((px - 0.5) * 9).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - py) * 9).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }, { passive: true });
    document.addEventListener('mouseleave', function () { reset(cur); cur = null; });
  }

  /* ------------------------------------------------------------------
     7. Hero extras: typewriter line, orbiting-electron portrait halo
     ------------------------------------------------------------------ */
  function Typewriter() {
    var h1 = $('#home h1'); if (!h1) return;
    var tag = h1.nextElementSibling; if (!tag) return;
    var line = mk('p', 'fx-type', '<span class="fx-prompt">&gt;</span><span class="fx-type-text"></span><span class="fx-caret"></span>');
    tag.parentNode.insertBefore(line, tag.nextSibling);
    var out = $('.fx-type-text', line);
    var msgs = ['simulating light in photonic crystal fibers', 'sensing biomolecules with surface plasmons', 'designing 90 nm CMOS circuits',
                'seeking a funded Ph.D. in Optics & Photonics \u00b7 Fall 2027'];
    if (RM) { out.textContent = msgs[3]; return; }
    var mi = 0, ci = 0, del = false;
    (function tick() {
      var m = msgs[mi], wait = 55;
      if (!del) { ci++; if (ci >= m.length) { del = true; wait = 1900; } }
      else { ci -= 2; wait = 22; if (ci <= 0) { ci = 0; del = false; mi = (mi + 1) % msgs.length; wait = 350; } }
      out.textContent = m.slice(0, Math.max(0, ci));
      setTimeout(tick, wait);
    })();
  }
  /* Photonics portrait halo: 4 switchable scenes drawn BEHIND the photo (never over the face).
     1 Ray optics  2 Wave optics  3 Electromagnetic optics  4 Quantum optics */
  function Halo() {
    var photo = $('#home .aspect-\\[4\\/5\\]'); if (!photo) return null;
    photo.classList.add('fx-portrait');
    var halo = mk('div', 'fx-halo');
    photo.parentNode.insertBefore(halo, photo); halo.appendChild(photo);

    var cv = mk('canvas', 'fx-halo-cv'); cv.setAttribute('aria-hidden', 'true');
    halo.insertBefore(cv, photo);
    var ctx = cv.getContext('2d'); if (!ctx) return null;

    var SCENES = [
      { name: 'Ray optics', cap: 'Snell\u2019s law: light bends as it enters and leaves glass (n \u2248 1.5)' },
      { name: 'Wave optics', cap: 'Young\u2019s double-slit: two waves overlap and interfere' },
      { name: 'Electromagnetic optics', cap: 'Coupled E and B fields guided around a ring waveguide' },
      { name: 'Quantum optics', cap: 'Single photons arrive one by one and build an interference pattern' }
    ];
    var mode = 0, visible = true, g = null, ringA = null, ringB = null, lastT = 0;
    var photons = [], dots = [], flashes = [], spawnAcc = 0;
    var TAU = Math.PI * 2, MX = 48, MY = 34;

    /* controls: sit under the photo, never on top of it */
    var ctrl = mk('div', 'fx-anim no-print');
    var btn = mk('button', 'fx-anim-btn', 'Try another animation <span aria-hidden="true">\u25B8</span>');
    btn.type = 'button';
    var cap = mk('div', 'fx-anim-cap'); cap.setAttribute('aria-live', 'polite');
    ctrl.appendChild(btn); ctrl.appendChild(cap);
    halo.parentNode.insertBefore(ctrl, halo.nextSibling);

    function setCaption() { cap.textContent = (mode + 1) + '/4 \u00B7 ' + SCENES[mode].name + ' \u2014 ' + SCENES[mode].cap; }

    /* rounded-rectangle ring around the photo: points, outward normals, arc length */
    function buildRing(off, R) {
      var X0 = g.x0 - off, Y0 = g.y0 - off, X1 = g.x1 + off, Y1 = g.y1 + off, ds = 3;
      var x = [], y = [], nx = [], ny = [], i, a, n;
      function line(ax, ay, bx, by, ux, uy) {
        var len = Math.hypot(bx - ax, by - ay); n = Math.max(1, Math.round(len / ds));
        for (i = 0; i < n; i++) { x.push(ax + (bx - ax) * i / n); y.push(ay + (by - ay) * i / n); nx.push(ux); ny.push(uy); }
      }
      function arc(cx, cy, a0) {
        n = Math.max(3, Math.round(R * Math.PI / 2 / ds));
        for (i = 0; i < n; i++) { a = a0 + (Math.PI / 2) * i / n; x.push(cx + R * Math.cos(a)); y.push(cy + R * Math.sin(a)); nx.push(Math.cos(a)); ny.push(Math.sin(a)); }
      }
      line(X0 + R, Y0, X1 - R, Y0, 0, -1); arc(X1 - R, Y0 + R, -Math.PI / 2);
      line(X1, Y0 + R, X1, Y1 - R, 1, 0);  arc(X1 - R, Y1 - R, 0);
      line(X1 - R, Y1, X0 + R, Y1, 0, 1);  arc(X0 + R, Y1 - R, Math.PI / 2);
      line(X0, Y1 - R, X0, Y0 + R, -1, 0); arc(X0 + R, Y0 + R, Math.PI);
      var s = [0], k;
      for (k = 1; k < x.length; k++) s.push(s[k - 1] + Math.hypot(x[k] - x[k - 1], y[k] - y[k - 1]));
      var P = s[s.length - 1] + Math.hypot(x[0] - x[x.length - 1], y[0] - y[y.length - 1]);
      return { x: x, y: y, nx: nx, ny: ny, s: s, P: P, n: x.length };
    }

    function resize() {
      var pw = halo.offsetWidth, ph = halo.offsetHeight; if (!pw || !ph) return;
      var W = pw + MX * 2, H = ph + MY * 2, dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      cv.style.left = -MX + 'px'; cv.style.top = -MY + 'px';
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      g = { W: W, H: H, x0: MX, y0: MY, x1: MX + pw, y1: MY + ph, pw: pw, ph: ph };
      ringA = buildRing(20, 26); ringB = buildRing(11, 16);
      if (RM) paint(3, 0);
    }

    function glowDot(x, y, r, col, a) {
      ctx.fillStyle = 'rgba(' + col + ',' + (a * 0.22).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(' + col + ',' + a.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }

    /* 1. RAY OPTICS: a parallel beam refracts through a glass slab (the photo). Entry and exit are visible. */
    function sceneRay(t) {
      var th = Math.sin(t * 0.5) * 28 * Math.PI / 180, n = 1.5, tt = Math.asin(Math.sin(th) / n);
      var cI = Math.cos(th), sI = Math.sin(th), N = 7, i, w = g.x1 - g.x0;
      ctx.lineWidth = 1.4; ctx.lineCap = 'round';
      for (i = 0; i < N; i++) {
        var ye = g.y0 + g.ph * (0.1 + 0.8 * i / (N - 1));
        var Lin = g.x0 / cI, sx = 0, sy = ye - Lin * sI;
        var ye2 = ye + w * Math.tan(tt), ok = ye2 > g.y0 + 2 && ye2 < g.y1 - 2;
        var Lmid = w / Math.cos(tt), Lout = (g.W - g.x1) / cI;
        ctx.setLineDash([]); ctx.strokeStyle = 'rgba(103,232,249,.6)';
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(g.x0, ye); ctx.stroke();
        ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(g.x0 - 16, ye); ctx.lineTo(g.x0, ye); ctx.stroke(); ctx.lineWidth = 1.4;
        if (ok) {
          ctx.setLineDash([]); ctx.strokeStyle = 'rgba(251,191,36,.65)';
          ctx.beginPath(); ctx.moveTo(g.x1, ye2); ctx.lineTo(g.W, ye2 + Lout * sI); ctx.stroke();
        }
        var total = Lin + (ok ? Lmid + Lout : 0), per = total + 30, s = (t * 95 + i * 41) % per;
        if (s < total) {
          if (s < Lin) glowDot(sx + s * cI, sy + s * sI, 2.4, '207,250,254', .95);
          else if (s > Lin + Lmid) { var so = s - Lin - Lmid; glowDot(g.x1 + so * cI, ye2 + so * sI, 2.4, '253,230,138', .95); }
        }
      }
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(165,243,252,.75)'; ctx.font = '10px "JetBrains Mono",monospace'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('\u03B8i ' + Math.abs(th * 180 / Math.PI).toFixed(1) + '\u00B0  \u03B8t ' + Math.abs(tt * 180 / Math.PI).toFixed(1) + '\u00B0', 6, 14);
    }

    /* 2. WAVE OPTICS: two coherent point sources, superposition drawn as a live interference field */
    function sceneWave(t) {
      var step = MOBILE ? 6 : 5, lam = 15, k = TAU / lam, w = TAU * 0.7;
      var ax = 8, ay = g.y0 + g.ph * 0.2, bx = 8, by = g.y0 + g.ph * 0.8, x, y;
      for (y = 0; y < g.H; y += step) {
        for (x = 0; x < g.W; x += step) {
          if (x + step > g.x0 - 1 && x < g.x1 + 1 && y + step > g.y0 - 1 && y < g.y1 + 1) continue;
          var r1 = Math.hypot(x - ax, y - ay), r2 = Math.hypot(x - bx, y - by);
          var v = Math.cos(k * r1 - w * t) / Math.sqrt(r1 + 10) + Math.cos(k * r2 - w * t) / Math.sqrt(r2 + 10);
          var a = Math.min(.6, Math.abs(v) * 1.5) * Math.min(1, x / 22, y / 22, (g.W - x) / 22, (g.H - y) / 22);
          if (a < .04) continue;
          ctx.fillStyle = v > 0 ? 'rgba(103,232,249,' + a.toFixed(2) + ')' : 'rgba(167,139,250,' + (a * .85).toFixed(2) + ')';
          ctx.fillRect(x, y, step - 1, step - 1);
        }
      }
      glowDot(ax, ay, 3, '251,191,36', 1); glowDot(bx, by, 3, '251,191,36', 1);
    }

    /* 3. ELECTROMAGNETIC OPTICS: E (displacement) and B (out/in of page) travelling in a ring waveguide */
    function sceneEM(t) {
      var R = ringA, i, cyc = Math.max(4, Math.round(R.P / 62)), k = TAU * cyc / R.P, w = TAU * 0.8;
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(103,232,249,.18)';
      [-9, 9].forEach(function (o) {
        ctx.beginPath();
        for (i = 0; i < R.n; i++) { var px = R.x[i] + R.nx[i] * o, py = R.y[i] + R.ny[i] * o; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
        ctx.closePath(); ctx.stroke();
      });
      ctx.lineWidth = 1.7; ctx.strokeStyle = 'rgba(103,232,249,.9)'; ctx.beginPath();
      for (i = 0; i < R.n; i++) {
        var d = 6.5 * Math.sin(k * R.s[i] - w * t), px2 = R.x[i] + R.nx[i] * d, py2 = R.y[i] + R.ny[i] * d;
        if (i) ctx.lineTo(px2, py2); else ctx.moveTo(px2, py2);
      }
      ctx.closePath(); ctx.stroke();
      var stp = Math.max(2, Math.round(R.n / (cyc * 8)));
      for (i = 0; i < R.n; i += stp) {
        var b = Math.sin(k * R.s[i] - w * t), bxp = R.x[i] - R.nx[i] * 0, byp = R.y[i] - R.ny[i] * 0, rr = Math.abs(b) * 2.8;
        if (rr < .5) continue;
        if (b > 0) { ctx.fillStyle = 'rgba(251,191,36,.9)'; ctx.beginPath(); ctx.arc(bxp, byp, rr, 0, TAU); ctx.fill(); }
        else { ctx.strokeStyle = 'rgba(251,191,36,.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(bxp, byp, rr, 0, TAU); ctx.stroke(); }
      }
      ctx.fillStyle = 'rgba(165,243,252,.75)'; ctx.font = '10px "JetBrains Mono",monospace';
      ctx.fillText('E', 6, 14); ctx.fillStyle = 'rgba(251,191,36,.85)'; ctx.fillText('B', 20, 14);
    }

    /* 4. QUANTUM OPTICS: discrete photons; detection events accumulate into cos^2 fringes */
    function sceneQuantum(t, dt) {
      var R = ringB, i, c = Math.max(5, Math.round(R.P / 70));
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(103,232,249,.14)'; ctx.beginPath();
      for (i = 0; i < R.n; i++) { if (i) ctx.lineTo(R.x[i], R.y[i]); else ctx.moveTo(R.x[i], R.y[i]); }
      ctx.closePath(); ctx.stroke();
      spawnAcc += dt * 8;
      while (spawnAcc >= 1) {
        spawnAcc -= 1;
        var idx, tries = 0;
        do { idx = (Math.random() * R.n) | 0; tries++; } while (Math.pow(Math.cos(Math.PI * c * R.s[idx] / R.P), 2) < Math.random() && tries < 40);
        var ang = Math.atan2(R.ny[idx], R.nx[idx]) + (Math.random() - .5) * 1.1, D = 60 + Math.random() * 60;
        photons.push({ i: idx, ox: R.x[idx] + Math.cos(ang) * D, oy: R.y[idx] + Math.sin(ang) * D, age: 0, dur: D / 150 });
      }
      for (i = photons.length - 1; i >= 0; i--) {
        var p = photons[i]; p.age += dt; var u = Math.min(1, p.age / p.dur), tx = R.x[p.i], ty = R.y[p.i];
        var hx = p.ox + (tx - p.ox) * u, hy = p.oy + (ty - p.oy) * u, u2 = Math.max(0, u - .22);
        var qx = p.ox + (tx - p.ox) * u2, qy = p.oy + (ty - p.oy) * u2;
        var gr = ctx.createLinearGradient(qx, qy, hx, hy); gr.addColorStop(0, 'rgba(103,232,249,0)'); gr.addColorStop(1, 'rgba(207,250,254,.9)');
        ctx.strokeStyle = gr; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(hx, hy); ctx.stroke();
        glowDot(hx, hy, 1.8, '236,254,255', 1);
        if (u >= 1) { dots.push({ i: p.i, born: t }); flashes.push({ i: p.i, born: t }); photons.splice(i, 1); }
      }
      for (i = dots.length - 1; i >= 0; i--) {
        var dd = dots[i], a = 1 - (t - dd.born) / 9;
        if (a <= 0) { dots.splice(i, 1); continue; }
        ctx.fillStyle = 'rgba(165,243,252,' + (a * .9).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(R.x[dd.i], R.y[dd.i], 2, 0, TAU); ctx.fill();
      }
      for (i = flashes.length - 1; i >= 0; i--) {
        var fl = flashes[i], fu = (t - fl.born) / .45;
        if (fu >= 1) { flashes.splice(i, 1); continue; }
        ctx.strokeStyle = 'rgba(251,191,36,' + ((1 - fu) * .8).toFixed(3) + ')'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(R.x[fl.i], R.y[fl.i], 3 + 11 * fu, 0, TAU); ctx.stroke();
      }
    }

    function paint(t, dt) {
      if (!g) return;
      ctx.clearRect(0, 0, g.W, g.H);
      ctx.globalCompositeOperation = 'source-over';
      if (mode === 0) sceneRay(t); else if (mode === 1) sceneWave(t); else if (mode === 2) sceneEM(t); else sceneQuantum(t, dt);
    }

    function resetScene() {
      photons = []; dots = []; flashes = []; spawnAcc = 0;
      if (RM && g && mode === 3) { /* static preview for reduced motion */
        var c = Math.max(5, Math.round(ringB.P / 70)), k, idx, tries;
        for (k = 0; k < 70; k++) { tries = 0; do { idx = (Math.random() * ringB.n) | 0; tries++; } while (Math.pow(Math.cos(Math.PI * c * ringB.s[idx] / ringB.P), 2) < Math.random() && tries < 40); dots.push({ i: idx, born: 3 - Math.random() * 4 }); }
      }
    }
    btn.addEventListener('click', function () {
      mode = (mode + 1) % SCENES.length; resetScene(); setCaption(); if (RM) paint(3, 0);
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(halo);
    }
    setCaption();
    return {
      resize: resize,
      frame: function (dt, now) {
        if (!g) resize();
        if (!visible || document.hidden) return;
        var t = now / 1000, d = lastT ? Math.min(.05, t - lastT) : .016; lastT = t;
        paint(t, d);
      }
    };
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  var mods = [];
  function boot() {
    scanEl = mk('div', 'fx-scan'); document.body.appendChild(scanEl);

    // hook page switching (tab change -> laser scan + tidy scroll + refresh reveal)
    var orig = window.switchSitePage;
    if (typeof orig === 'function') {
      window.switchSitePage = function (k) {
        var prev = (typeof currentSitePage !== 'undefined') ? currentSitePage : null;
        var res = orig.apply(this, arguments);
        if (k !== prev) {
          scanSweep();
          var m = $('main');
          if (m && window.scrollY > m.offsetTop - 70) window.scrollTo({ top: Math.max(0, m.offsetTop - 64), behavior: RM ? 'auto' : 'smooth' });
        }
        setTimeout(refreshReveal, 30);
        return res;
      };
    }

    [Background, HeroLattice, Signal, ClickFX, Cursor].forEach(function (M) { var m = safe(M); if (m) mods.push(m); });
    safe(Progress); safe(Typewriter); var halo = safe(Halo); if (halo) mods.push(halo); safe(Reveal); safe(Tilt);

    addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; }, { passive: true });
    document.addEventListener('mouseleave', function () { mouse.on = false; });
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { MOBILE = innerWidth < 768; mods.forEach(function (m) { m.resize && m.resize(); }); }, 150); });

    // print: switch to light theme so the page prints readable text
    var wasDark = false;
    addEventListener('beforeprint', function () { wasDark = document.documentElement.classList.contains('dark'); document.documentElement.classList.remove('dark'); $$('.rv').forEach(function (e) { e.classList.add('in'); }); });
    addEventListener('afterprint', function () { if (wasDark) document.documentElement.classList.add('dark'); });

    addEventListener('load', function () { mods.forEach(function (m) { m.resize && m.resize(); }); });
    var last = performance.now();
    if (RM) { mods.forEach(function (m) { safe(function () { m.frame(0, last); }); }); return; }
    (function loop(now) {
      var dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
      var sy = window.scrollY || 0; scroll.v += (((sy - scroll.y) / dt) - scroll.v) * 0.12; scroll.y = sy;
      for (var i = 0; i < mods.length; i++) safe(function () { mods[i].frame(dt, now); });
      requestAnimationFrame(loop);
    })(last);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
