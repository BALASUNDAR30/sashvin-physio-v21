// @ts-nocheck — ported from assets/js/hero-constellation.js (canvas animation); init/cleanup-able for React.
export function initHeroConstellation(): () => void {
  'use strict';
  const disposers: Array<() => void> = [];
  const on = (t: any, ev: string, fn: any, opts?: any) => { t.addEventListener(ev, fn, opts); disposers.push(() => t.removeEventListener(ev, fn, opts)); };

  var section = document.getElementById('heroConstellation');
  var canvas = document.getElementById('heroConstellationCanvas');
  if (!section || !canvas || !canvas.getContext) return () => {};

  var ctx = canvas.getContext('2d');
  var baseUrl = (canvas.getAttribute('data-base-url') || '').replace(/\/+$/, '');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Strictly the 10 approved Sashvin Physio palette colors (exact RGB values)
  var PALETTE = {
    white: '255, 255, 255',        // #FFFFFF
    deepBurgundy: '84, 43, 54',    // #542B36
    burgundy: '144, 43, 70',       // #902B46
    brown: '118, 86, 91',          // #76565B
    blush: '245, 234, 234',        // #F5EAEA
    gold: '199, 165, 109',         // #C7A56D
    border: '230, 222, 222',       // #E6DEDE
    sage: '184, 195, 176',         // #B8C3B0
    offWhite: '252, 250, 248',     // #FCFAF8
    deepWine: '52, 17, 22'         // #341116
  };

  // Six clickable service pills positioned around left & right flanks
  var PILL_SPECS = [
    {
      label: 'Physiotherapy',
      region: [[0, 23]],
      url: baseUrl + '/services-treatments/advanced-physiotherapy-rehabilitation/',
      color: PALETTE.burgundy,
      isLightDot: false,
      ax: 0.105, ay: 0.30,
      mx: 0.19,  my: 0.08,
      ampX: 16, ampY: 14, speedX: 0.00028, speedY: 0.00024, phase: 0.2
    },
    {
      label: 'Chiropractic',
      region: [[0, 6], [19, 23]],
      url: baseUrl + '/services-treatments/chiropractic-care/',
      color: PALETTE.sage,
      isLightDot: true,
      ax: 0.125, ay: 0.49,
      mx: 0.50,  my: 0.055,
      ampX: 15, ampY: 18, speedX: 0.00025, speedY: 0.00031, phase: 1.7
    },
    {
      label: 'Osteopathy',
      region: [[7, 18]],
      url: baseUrl + '/services-treatments/osteopathy/',
      color: PALETTE.burgundy,
      isLightDot: false,
      ax: 0.085, ay: 0.84,
      mx: 0.81,  my: 0.08,
      ampX: 18, ampY: 13, speedX: 0.00022, speedY: 0.00027, phase: 3.1
    },
    {
      label: 'Sports Rehabilitation',
      region: [[17, 23]],
      url: baseUrl + '/services-treatments/sports-rehabilitation/',
      color: PALETTE.sage,
      isLightDot: true,
      ax: 0.885, ay: 0.23,
      mx: 0.23,  my: 0.905,
      ampX: 16, ampY: 13, speedX: 0.00027, speedY: 0.00023, phase: 0.9
    },
    {
      label: 'FDM Therapy',
      region: [[5, 15]],
      url: baseUrl + '/services-treatments/fdm-therapy/',
      color: PALETTE.burgundy,
      isLightDot: false,
      ax: 0.875, ay: 0.49,
      mx: 0.56,  my: 0.945,
      ampX: 14, ampY: 16, speedX: 0.00024, speedY: 0.00029, phase: 2.5
    },
    {
      label: 'Functional Movement',
      region: [[0, 23]],
      url: baseUrl + '/conditions-we-treat/',
      color: PALETTE.gold,
      isLightDot: true,
      ax: 0.855, ay: 0.82,
      mx: 0.82,  my: 0.905,
      ampX: 18, ampY: 14, speedX: 0.00021, speedY: 0.00026, phase: 4.3
    }
  ];

  // Sweeping cross-bridges connecting left and right pillars behind the headline
  var CROSS_BRIDGES = [
    [0, 3], [1, 4], [2, 5],
    [0, 4], [2, 3], [1, 5]
  ];

  var width = 1280;
  var height = 620;
  var dpr = 1;
  var isMobile = false;
  var pills = [];
  var dots = [];
  var pulses = [];
  var ripples = [];
  var hoveredPill = null;
  var pointer = { x: -9999, y: -9999, active: false };
  var rafId = null;
  var isVisible = true;
  var isPageHidden = false;
  var startTime = performance.now();

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function dist2D(ax, ay, bx, by) {
    var dx = ax - bx;
    var dy = ay - by;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // ── Nerve-network helpers ──
  function makeDendrites() {
    var n = isMobile ? 4 : 5 + Math.floor(Math.random() * 3);
    var scale = isMobile ? 0.7 : 1;
    var out = [];
    for (var k = 0; k < n; k++) {
      var len = rand(16, 34) * scale;
      out.push({
        a: (k / n) * Math.PI * 2 + rand(-0.35, 0.35),
        len: len,
        bend: rand(0.25, 0.5) * (Math.random() < 0.5 ? -1 : 1),
        ph: rand(0, Math.PI * 2),
        subs: [
          { da: rand(-0.95, -0.35), len: len * rand(0.45, 0.65) },
          { da: rand(0.35, 0.95), len: len * rand(0.4, 0.6) }
        ]
      });
    }
    return out;
  }

  // Curved fibre control point between two nodes (bends gently and "breathes")
  function ctrlPoint(ax, ay, bx, by, seed, elapsed) {
    var dx = bx - ax, dy = by - ay;
    var bend = (0.17 + Math.sin(elapsed * 0.0006 + seed) * 0.05) * ((seed % 2 === 0) ? 1 : -1);
    return { x: (ax + bx) / 2 - dy * bend, y: (ay + by) / 2 + dx * bend };
  }

  function bez(ax, ay, cx, cy, bx, by, t) {
    var u = 1 - t;
    return { x: u * u * ax + 2 * u * t * cx + t * t * bx, y: u * u * ay + 2 * u * t * cy + t * t * by };
  }

  function nearestNeighbour(i, avoid) {
    var best = -1, bestD = 1e9, linkDist = isMobile ? 135 : 210, pool = [];
    for (var j = 0; j < dots.length; j++) {
      if (j === i || j === avoid) continue;
      var d = dist2D(dots[i].x, dots[i].y, dots[j].x, dots[j].y);
      if (d < linkDist) pool.push(j);
      if (d < bestD) { bestD = d; best = j; }
    }
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : best;
  }

  // ── Spine (vertebrae + nerve roots) ──
  var SPINE_N = 24; // cervical 0-6, thoracic 7-18, lumbar 19-23
  var spine = [];

  function buildSpine() {
    var k = isMobile ? 0.62 : 1;
    spine = [];
    for (var i = 0; i < SPINE_N; i++) {
      var t = i / (SPINE_N - 1);
      var bw = (13 + t * 19) * k;
      spine.push({ i: i, t: t, bw: bw, bh: bw * 0.42, x: 0, y: 0, ang: 0, glow: 0, cool: 0 });
    }
  }

  function nearestRootDot(v, side) {
    var maxRoot = isMobile ? 150 : 270, best = -1, bestD = maxRoot;
    for (var j = 0; j < dots.length; j++) {
      var dx = dots[j].x - v.x;
      if (dx * side < 36) continue;
      var d = dist2D(v.x, v.y, dots[j].x, dots[j].y);
      if (d < bestD) { bestD = d; best = j; }
    }
    return best;
  }

  function updateSpine(elapsed) {
    var cx = width * 0.5, top = height * 0.07, bottom = height * 0.93;
    var amp = width * (isMobile ? 0.02 : 0.016);
    var wave = ((elapsed * 0.00028) % 1.5) - 0.15;
    spine.forEach(function (v) {
      var off = Math.sin(v.t * Math.PI * 2 - 0.6) * amp + Math.sin(elapsed * 0.0006 + v.t * 3) * 2.5;
      v.x = cx + off;
      v.y = top + (bottom - top) * v.t + Math.sin(elapsed * 0.0008 + v.t * 2) * 2;
    });
    spine.forEach(function (v, i) {
      var a = spine[Math.max(i - 1, 0)], b = spine[Math.min(i + 1, SPINE_N - 1)];
      v.ang = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2;

      var hov = 0;
      pills.forEach(function (p) {
        var regs = p.spec.region || [];
        for (var r = 0; r < regs.length; r++) {
          if (v.i >= regs[r][0] && v.i <= regs[r][1]) { hov = Math.max(hov, p.hoverAmt); break; }
        }
      });
      var g = Math.max(0, 1 - Math.abs(v.t - wave) * 6);
      v.glow = Math.max(g, hov * 0.9);

      // wave passing a level fires its nerve roots into the network
      v.cool = Math.max(0, v.cool - 0.012);
      if (!reducedMotion && g > 0.85 && v.cool <= 0) {
        v.cool = 1;
        [-1, 1].forEach(function (side) {
          var di = nearestRootDot(v, side);
          if (di >= 0) pulses.push({ kind: 'root', a: v, b: di, t: 0, speed: 0.012, color: side < 0 ? PALETTE.gold : PALETTE.burgundy, once: true });
        });
      }
    });
  }

  function drawSpine(elapsed) {
    // nerve roots: vertebra -> nearest neuron on each side
    spine.forEach(function (v) {
      [-1, 1].forEach(function (side) {
        var di = nearestRootDot(v, side);
        if (di < 0) return;
        var d = dots[di];
        var cp = ctrlPoint(v.x, v.y, d.x, d.y, v.i * 50 + di, elapsed);
        ctx.beginPath();
        ctx.moveTo(v.x, v.y);
        ctx.quadraticCurveTo(cp.x, cp.y, d.x, d.y);
        ctx.strokeStyle = 'rgba(' + (v.glow > 0.3 ? PALETTE.burgundy : PALETTE.brown) + ', ' + (0.1 + v.glow * 0.42).toFixed(3) + ')';
        ctx.lineWidth = 0.8 + v.glow * 0.9;
        ctx.stroke();
      });
    });

    // spinal cord
    ctx.beginPath();
    spine.forEach(function (v, i) { if (i === 0) ctx.moveTo(v.x, v.y); else ctx.lineTo(v.x, v.y); });
    ctx.strokeStyle = 'rgba(' + PALETTE.brown + ', 0.2)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // vertebrae
    spine.forEach(function (v) {
      var g = v.glow;
      if (g > 0.02) {
        ctx.beginPath();
        ctx.arc(v.x, v.y, v.bw * 1.15, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + PALETTE.gold + ', ' + (g * 0.3).toFixed(3) + ')';
        ctx.fill();
      }
      ctx.save();
      ctx.translate(v.x, v.y);
      ctx.rotate(v.ang);
      // transverse processes
      ctx.beginPath();
      ctx.moveTo(-v.bw / 2, 0); ctx.lineTo(-v.bw / 2 - v.bw * 0.28, -v.bh * 0.2);
      ctx.moveTo(v.bw / 2, 0); ctx.lineTo(v.bw / 2 + v.bw * 0.28, -v.bh * 0.2);
      ctx.strokeStyle = 'rgba(' + PALETTE.brown + ', ' + (0.28 + g * 0.4).toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // body
      drawRoundedRect(-v.bw / 2, -v.bh / 2, v.bw, v.bh, v.bh * 0.45);
      ctx.fillStyle = 'rgba(' + PALETTE.white + ', 0.78)';
      ctx.fill();
      ctx.fillStyle = 'rgba(' + PALETTE.gold + ', ' + (g * 0.45).toFixed(3) + ')';
      ctx.fill();
      ctx.strokeStyle = 'rgba(' + (g > 0.3 ? PALETTE.burgundy : PALETTE.brown) + ', ' + (0.3 + g * 0.55).toFixed(3) + ')';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // spinal canal
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.3, v.bh * 0.17), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + PALETTE.burgundy + ', ' + (0.25 + g * 0.6).toFixed(3) + ')';
      ctx.fill();
      ctx.restore();
    });
  }

  function buildScene() {
    isMobile = width < 768;

    pills = PILL_SPECS.map(function (spec) {
      return { spec: spec, x: 0, y: 0, w: 140, h: 32, hoverAmt: 0 };
    });

    var dotSpecs = [
      { color: PALETTE.burgundy, isLight: false },
      { color: PALETTE.sage, isLight: true },
      { color: PALETTE.deepBurgundy, isLight: false },
      { color: PALETTE.gold, isLight: true },
      { color: PALETTE.brown, isLight: false },
      { color: PALETTE.sage, isLight: true },
      { color: PALETTE.burgundy, isLight: false }
    ];

    var dotCount = isMobile ? 16 : 36;
    dots = [];

    for (var i = 0; i < dotCount; i++) {
      var nx, ny;
      if (isMobile) {
        nx = rand(0.04, 0.96);
        ny = (i % 2 === 0) ? rand(0.04, 0.23) : rand(0.77, 0.96);
      } else if (i < 13) {
        // Dense left constellation cluster (matches Screenshot 2026-12-19 144846)
        nx = rand(0.02, 0.30);
        ny = rand(0.05, 0.94);
      } else if (i < 26) {
        // Dense right constellation cluster
        nx = rand(0.70, 0.98);
        ny = rand(0.05, 0.94);
      } else if (i < 31) {
        // Upper framing bridge dots
        nx = rand(0.20, 0.80);
        ny = rand(0.04, 0.17);
      } else {
        // Lower framing bridge dots
        nx = rand(0.18, 0.82);
        ny = rand(0.81, 0.95);
      }

      var style = dotSpecs[i % dotSpecs.length];
      dots.push({
        x: nx * width,
        y: ny * height,
        vx: rand(-0.12, 0.12),
        vy: rand(-0.10, 0.10),
        r: rand(2.6, 4.9),
        color: style.color,
        isLight: style.isLight,
        phase: rand(0, Math.PI * 2),
        hasRing: false,
        flash: 0,
        dendrites: makeDendrites()
      });
    }

    pulses = [];
    // Signals hopping between neighbouring neurons (action potentials)
    var signalCount = isMobile ? 6 : 15;
    for (var q = 0; q < signalCount; q++) {
      var from = Math.floor(Math.random() * dots.length);
      pulses.push({
        kind: 'signal',
        a: from,
        b: nearestNeighbour(from, -1),
        t: Math.random(),
        speed: rand(0.006, 0.011),
        color: q % 3 === 0 ? PALETTE.gold : PALETTE.burgundy
      });
    }
    // Signals travelling from service nodes into the network
    var pillSignals = isMobile ? 3 : 8;
    for (var r = 0; r < pillSignals; r++) {
      pulses.push({
        kind: 'pill',
        a: r % pills.length,
        b: Math.floor(Math.random() * dots.length),
        t: Math.random(),
        speed: rand(0.004, 0.008),
        color: r % 2 === 0 ? PALETTE.burgundy : PALETTE.gold
      });
    }

    buildSpine();
    measurePills();
    updatePills(0);
  }

  function measurePills() {
    var fontSize = isMobile ? 10.5 : (width < 1100 ? 11.5 : 12.5);
    ctx.font = '600 ' + fontSize + 'px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    pills.forEach(function (pill) {
      var tw = ctx.measureText(pill.spec.label).width;
      pill.fontSize = fontSize;
      pill.padLeft = isMobile ? 19 : 24;
      pill.padRight = isMobile ? 10 : 14;
      pill.w = tw + pill.padLeft + pill.padRight;
      pill.h = isMobile ? 25 : 31;
    });
  }

  function resize() {
    var rect = section.getBoundingClientRect();
    width = Math.max(300, Math.round(rect.width));
    height = Math.max(480, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildScene();
    if (reducedMotion) {
      renderFrame(0);
    }
  }

  function updatePills(elapsed) {
    var ampScale = isMobile ? 0.25 : 1;
    pills.forEach(function (pill) {
      var s = pill.spec;
      var baseX = (isMobile ? s.mx : s.ax) * width;
      var baseY = (isMobile ? s.my : s.ay) * height;
      var ox = Math.sin(elapsed * s.speedX + s.phase) * s.ampX * ampScale;
      var oy = Math.cos(elapsed * s.speedY + s.phase * 1.15) * s.ampY * ampScale;
      var halfW = pill.w / 2 + 10;
      var halfH = pill.h / 2 + 10;
      pill.x = Math.min(Math.max(baseX + ox, halfW), width - halfW);
      pill.y = Math.min(Math.max(baseY + oy, halfH), height - halfH);

      var targetHover = (hoveredPill === pill) ? 1 : 0;
      pill.hoverAmt += (targetHover - pill.hoverAmt) * 0.16;
    });
  }

  function updateDots() {
    var pad = 12;
    dots.forEach(function (d) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < pad) { d.x = pad; d.vx *= -1; }
      if (d.x > width - pad) { d.x = width - pad; d.vx *= -1; }
      if (d.y < pad) { d.y = pad; d.vy *= -1; }
      if (d.y > height - pad) { d.y = height - pad; d.vy *= -1; }
    });
  }

  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawConnectionsAndBridges(elapsed) {
    // 1. Axon fibres between neighbouring neurons (curved, tapered by distance)
    var linkDist = isMobile ? 135 : 210;
    var linkDistSq = linkDist * linkDist;
    ctx.lineCap = 'round';

    for (var i = 0; i < dots.length; i++) {
      for (var j = i + 1; j < dots.length; j++) {
        var dx = dots[i].x - dots[j].x;
        var dy = dots[i].y - dots[j].y;
        var d2 = dx * dx + dy * dy;
        if (d2 >= linkDistSq) continue;
        var strength = 1 - Math.sqrt(d2) / linkDist;
        var c = dots[i].isLight && dots[j].isLight ? PALETTE.brown : dots[i].color;
        var cp = ctrlPoint(dots[i].x, dots[i].y, dots[j].x, dots[j].y, i + j, elapsed);
        ctx.beginPath();
        ctx.moveTo(dots[i].x, dots[i].y);
        ctx.quadraticCurveTo(cp.x, cp.y, dots[j].x, dots[j].y);
        ctx.strokeStyle = 'rgba(' + c + ', ' + (0.10 + strength * 0.38).toFixed(3) + ')';
        ctx.lineWidth = 0.7 + strength * 0.9;
        ctx.stroke();
      }
    }

    // 2. Fibres tying each service node into nearby neurons
    var pillDist = isMobile ? 145 : 255;
    pills.forEach(function (pill, pi) {
      var strokeColor = pill.spec.isLightDot ? PALETTE.brown : pill.spec.color;
      dots.forEach(function (d, di) {
        var dist = dist2D(pill.x, pill.y, d.x, d.y);
        if (dist >= pillDist) return;
        var s = 1 - dist / pillDist;
        var cp = ctrlPoint(pill.x, pill.y, d.x, d.y, pi * 3 + di, elapsed);
        ctx.beginPath();
        ctx.moveTo(pill.x, pill.y);
        ctx.quadraticCurveTo(cp.x, cp.y, d.x, d.y);
        ctx.strokeStyle = 'rgba(' + strokeColor + ', ' + Math.min(0.12 + s * 0.34 + pill.hoverAmt * 0.3, 0.78).toFixed(3) + ')';
        ctx.lineWidth = 0.9 + s * 0.6 + pill.hoverAmt * 0.6;
        ctx.stroke();
      });
    });

    // 3. Long nerve trunks crossing behind the headline
    ctx.save();
    ctx.setLineDash([2, 7]);
    ctx.lineDashOffset = -elapsed * 0.02;
    CROSS_BRIDGES.forEach(function (pair, idx) {
      var a = pills[pair[0]];
      var b = pills[pair[1]];
      if (!a || !b) return;
      var active = (hoveredPill === a || hoveredPill === b);
      var cp = ctrlPoint(a.x, a.y, b.x, b.y, idx + 11, elapsed);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cp.x, cp.y, b.x, b.y);
      ctx.strokeStyle = active ? 'rgba(' + PALETTE.burgundy + ', 0.5)' : 'rgba(' + (idx % 2 === 0 ? PALETTE.burgundy : PALETTE.brown) + ', 0.2)';
      ctx.lineWidth = active ? 1.6 : 1.2;
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawPulses(elapsed) {
    pulses.forEach(function (pl) {
      var A, B, seed;
      if (pl.kind === 'root') { A = pl.a; B = dots[pl.b]; seed = pl.a.i * 50 + pl.b; }
      else if (pl.kind === 'signal') { A = dots[pl.a]; B = dots[pl.b]; seed = pl.a + pl.b; }
      else { A = pills[pl.a]; B = dots[pl.b]; seed = pl.a * 3 + pl.b; }
      if (!A || !B) return;

      if (!reducedMotion) {
        // ease along the fibre
        pl.t += pl.speed;
        if (pl.t >= 1) {
          if (pl.kind === 'root') {
            B.flash = 1;
            pl.dead = true;
            return;
          }
          if (pl.kind === 'signal') {
            B.flash = 1; // neuron fires
            var prev = pl.a;
            pl.a = pl.b;
            pl.b = nearestNeighbour(pl.a, prev);
          } else {
            B.flash = 1;
            pl.a = Math.floor(Math.random() * pills.length);
            pl.b = Math.floor(Math.random() * dots.length);
          }
          pl.t = 0;
          return;
        }
      }

      var cp = ctrlPoint(A.x, A.y, B.x, B.y, seed, elapsed);
      var col = pl.color === PALETTE.sage ? PALETTE.deepBurgundy : pl.color;
      var fade = Math.sin(pl.t * Math.PI);

      // comet tail
      for (var k = 5; k >= 1; k--) {
        var tt = pl.t - k * 0.025;
        if (tt <= 0) continue;
        var tp = bez(A.x, A.y, cp.x, cp.y, B.x, B.y, tt);
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, 2.4 - k * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + col + ', ' + (fade * (0.5 - k * 0.08)).toFixed(3) + ')';
        ctx.fill();
      }
      var hp = bez(A.x, A.y, cp.x, cp.y, B.x, B.y, pl.t);
      ctx.beginPath();
      ctx.arc(hp.x, hp.y, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + col + ', ' + (fade * 0.2).toFixed(3) + ')';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(hp.x, hp.y, 2.9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + col + ', ' + (fade * 0.95).toFixed(3) + ')';
      ctx.fill();
    });
    pulses = pulses.filter(function (pl) { return !pl.dead; });
  }

  function drawDots(elapsed) {
    ctx.lineCap = 'round';
    dots.forEach(function (d) {
      var tone = d.isLight ? PALETTE.brown : d.color;
      d.flash = Math.max(0, d.flash - 0.025);

      // Dendrites: branching, gently swaying
      d.dendrites.forEach(function (br) {
        var sway = Math.sin(elapsed * 0.0009 + br.ph) * 0.12;
        var a = br.a + sway;
        var x1 = d.x + Math.cos(a) * br.len;
        var y1 = d.y + Math.sin(a) * br.len;
        var cx = d.x + Math.cos(a + br.bend) * br.len * 0.55;
        var cy = d.y + Math.sin(a + br.bend) * br.len * 0.55;
        var alpha = 0.34 + d.flash * 0.4;

        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.strokeStyle = 'rgba(' + tone + ', ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = 1.35;
        ctx.stroke();

        br.subs.forEach(function (sb) {
          var a2 = a + sb.da + sway * 0.6;
          var x2 = x1 + Math.cos(a2) * sb.len;
          var y2 = y1 + Math.sin(a2) * sb.len;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.quadraticCurveTo(x1 + Math.cos(a2 + 0.3) * sb.len * 0.5, y1 + Math.sin(a2 + 0.3) * sb.len * 0.5, x2, y2);
          ctx.strokeStyle = 'rgba(' + tone + ', ' + (alpha * 0.8).toFixed(3) + ')';
          ctx.lineWidth = 0.85;
          ctx.stroke();
          // synaptic bouton
          ctx.beginPath();
          ctx.arc(x2, y2, 1.4 + d.flash * 0.8, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + tone + ', ' + (0.55 + d.flash * 0.4).toFixed(3) + ')';
          ctx.fill();
        });
      });

      // Soma
      var breathe = 1 + Math.sin(elapsed * 0.0022 + d.phase) * 0.1;
      var rad = d.r * breathe * (1 + d.flash * 0.35);
      ctx.beginPath();
      ctx.arc(d.x, d.y, rad * (2.4 + d.flash * 1.6), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + (d.flash > 0.05 ? PALETTE.gold : d.color) + ', ' + ((d.isLight ? 0.26 : 0.14) + d.flash * 0.3).toFixed(3) + ')';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + d.color + ', ' + (d.isLight ? 0.96 : 0.9) + ')';
      ctx.fill();
      if (d.isLight) {
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(' + PALETTE.brown + ', 0.45)';
        ctx.stroke();
      }
      // nucleus
      ctx.beginPath();
      ctx.arc(d.x - rad * 0.2, d.y - rad * 0.2, rad * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + PALETTE.white + ', ' + (0.45 + d.flash * 0.4).toFixed(3) + ')';
      ctx.fill();
    });
  }

  function drawMouseTethers() {
    if (!pointer.active || isMobile) return;
    var maxDist = 240;
    var candidates = [];

    dots.forEach(function (d) {
      var dist = dist2D(pointer.x, pointer.y, d.x, d.y);
      if (dist < maxDist) {
        candidates.push({ x: d.x, y: d.y, dist: dist, color: d.isLight ? PALETTE.brown : d.color });
      }
    });
    pills.forEach(function (p) {
      var dist = dist2D(pointer.x, pointer.y, p.x, p.y);
      if (dist < maxDist + 50) {
        candidates.push({ x: p.x, y: p.y, dist: dist, color: PALETTE.burgundy });
      }
    });

    candidates.sort(function (a, b) { return a.dist - b.dist; });
    candidates.slice(0, 6).forEach(function (c) {
      var s = 1 - Math.min(c.dist / (maxDist + 50), 1);
      ctx.beginPath();
      ctx.moveTo(pointer.x, pointer.y);
      ctx.lineTo(c.x, c.y);
      ctx.strokeStyle = 'rgba(' + c.color + ', ' + (0.18 + s * 0.42).toFixed(3) + ')';
      ctx.lineWidth = 1.15;
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + PALETTE.burgundy + ', 0.55)';
    ctx.fill();
  }

  function drawRipples() {
    for (var i = ripples.length - 1; i >= 0; i--) {
      var rp = ripples[i];
      rp.r += rp.speed;
      rp.alpha -= rp.decay;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(' + rp.color + ', ' + rp.alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.65;
      ctx.stroke();
    }
  }

  function drawPills(elapsed) {
    pills.forEach(function (pill, idx) {
      var scale = 1 + pill.hoverAmt * 0.06;
      var w = pill.w * scale;
      var h = pill.h * scale;
      var left = pill.x - w / 2;
      var top = pill.y - h / 2;
      var ringColor = pill.spec.isLightDot ? PALETTE.brown : pill.spec.color;

      // Breathing ring behind pill node
      var breathe = ((elapsed * 0.00032 + idx * 0.19) % 1);
      var bRad = (h * 0.65) + breathe * (isMobile ? 20 : 34);
      ctx.beginPath();
      ctx.arc(pill.x, pill.y, bRad, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(' + ringColor + ', ' + ((1 - breathe) * 0.24 + pill.hoverAmt * 0.14).toFixed(3) + ')';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Elevated crisp white capsule
      ctx.save();
      ctx.shadowColor = 'rgba(' + PALETTE.deepWine + ', ' + (0.12 + pill.hoverAmt * 0.09).toFixed(3) + ')';
      ctx.shadowBlur = 14 + pill.hoverAmt * 6;
      ctx.shadowOffsetY = 3;
      drawRoundedRect(left, top, w, h, h / 2);
      ctx.fillStyle = 'rgba(' + PALETTE.white + ', 0.96)';
      ctx.fill();
      ctx.restore();

      drawRoundedRect(left, top, w, h, h / 2);
      ctx.strokeStyle = pill.hoverAmt > 0.05
        ? 'rgba(' + PALETTE.burgundy + ', ' + (0.45 + pill.hoverAmt * 0.45).toFixed(3) + ')'
        : 'rgba(' + PALETTE.border + ', 1)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Colored indicator dot with soft outer ring
      var dotX = left + (isMobile ? 10.5 : 13);
      ctx.beginPath();
      ctx.arc(dotX, pill.y, isMobile ? 5.2 : 6.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + pill.spec.color + ', 0.26)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(dotX, pill.y, isMobile ? 3.4 : 4.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgb(' + pill.spec.color + ')';
      ctx.fill();
      if (pill.spec.isLightDot) {
        ctx.lineWidth = 0.85;
        ctx.strokeStyle = 'rgba(' + PALETTE.brown + ', 0.55)';
        ctx.stroke();
      }

      // Label text
      ctx.font = '600 ' + (pill.fontSize * scale).toFixed(2) + 'px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillStyle = pill.hoverAmt > 0.25 ? '#902B46' : '#542B36';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(pill.spec.label, left + pill.padLeft * scale, pill.y + 0.5);
    });
  }

  function renderFrame(elapsed) {
    ctx.clearRect(0, 0, width, height);
    if (!reducedMotion) {
      updateDots();
    }
    updatePills(elapsed);
    drawConnectionsAndBridges(elapsed);
    updateSpine(elapsed);
    drawSpine(elapsed);
    drawPulses(elapsed);
    drawDots(elapsed);
    drawMouseTethers();
    drawRipples();
    drawPills(elapsed);
  }

  function tick(now) {
    if (!isVisible || isPageHidden) {
      rafId = null;
      return;
    }
    renderFrame(now - startTime);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reducedMotion || rafId !== null || !isVisible || isPageHidden) return;
    rafId = window.requestAnimationFrame(tick);
  }

  function getPointer(evt) {
    var rect = canvas.getBoundingClientRect();
    return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
  }

  function findHoveredPill(px, py) {
    for (var i = pills.length - 1; i >= 0; i--) {
      var p = pills[i];
      if (px >= p.x - p.w / 2 - 4 && px <= p.x + p.w / 2 + 4 &&
          py >= p.y - p.h / 2 - 4 && py <= p.y + p.h / 2 + 4) {
        return p;
      }
    }
    return null;
  }

  function spawnRipple(x, y) {
    ripples.push({ x: x, y: y, r: 8, speed: 2.5, alpha: 0.58, decay: 0.0085, color: PALETTE.burgundy });
    ripples.push({ x: x, y: y, r: 2, speed: 1.8, alpha: 0.48, decay: 0.007, color: PALETTE.gold });
    if (reducedMotion) {
      renderFrame(0);
    }
  }

  on(section, 'mousemove', function (evt) {
    var pt = getPointer(evt);
    pointer.x = pt.x;
    pointer.y = pt.y;
    pointer.active = true;
    hoveredPill = evt.target.closest('a, button') ? null : findHoveredPill(pt.x, pt.y);
    section.style.cursor = hoveredPill ? 'pointer' : '';
  });

  on(section, 'mouseleave', function () {
    pointer.active = false;
    hoveredPill = null;
    section.style.cursor = '';
  });

  on(section, 'click', function (evt) {
    if (evt.target.closest('a, button')) return;
    var pt = getPointer(evt);
    var hit = findHoveredPill(pt.x, pt.y);
    if (hit && hit.url) {
      window.location.href = hit.url;
      return;
    }
    spawnRipple(pt.x, pt.y);
  });

  var resizeTimer;
  on(window, 'resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 120);
  });
  on(window, 'load', resize);

  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () {
      resize();
    });
    ro.observe(section);
    disposers.push(() => ro.disconnect());
  }

  on(document, 'visibilitychange', function () {
    isPageHidden = document.hidden;
    if (!isPageHidden) startLoop();
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      isVisible = entries[0] ? entries[0].isIntersecting : true;
      if (isVisible) startLoop();
    }, { threshold: 0.05 });
    io.observe(section);
    disposers.push(() => io.disconnect());
  }

  resize();
  startLoop();

  return () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    rafId = null;
    clearTimeout(resizeTimer);
    disposers.forEach((d) => d());
  };
}
