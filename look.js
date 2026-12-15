/* look.js — themes, logos, monthly ornaments and time helpers.
   Shared by index.html (public site) and studio.html (her editor). */
(function () {
  'use strict';

  var THEMES = {
    onyx:     { name: 'Onyx',         dark: 1, bg: '#050505', surf: '#0F0F10', surf2: '#1A1A1C', ink: '#F2EDE4', dim: '#B3ADA4', faint: '#959087', acc: '#D4A848' },
    toghu:    { name: 'Toghu',        dark: 1, bg: '#0B0A0A', surf: '#151313', surf2: '#201D1C', ink: '#F3EEE6', dim: '#B5AEA4', faint: '#988F85', acc: '#E2B33C', multi: 1 },
    sand:     { name: 'Black sand',   dark: 1, bg: '#13110F', surf: '#1C1916', surf2: '#27221E', ink: '#EFE7DA', dim: '#B8AD9C', faint: '#9D9281', acc: '#D69A62' },
    obsidian: { name: 'Obsidian',     dark: 1, bg: '#09090D', surf: '#121219', surf2: '#1C1C26', ink: '#ECEAF2', dim: '#B1AEC0', faint: '#9592A6', acc: '#B7A3E8' },
    ink:      { name: 'Midnight ink', dark: 1, bg: '#070B14', surf: '#0F1522', surf2: '#182133', ink: '#E6EAF2', dim: '#A6B1C4', faint: '#8B96AB', acc: '#86ACE3' },
    ember:    { name: 'Ember',        dark: 1, bg: '#0C0707', surf: '#170F0E', surf2: '#221816', ink: '#F2E9E4', dim: '#BBAAA2', faint: '#9E8E86', acc: '#E5785E' },
    chalk:    { name: 'Chalk',        dark: 0, bg: '#F4F1EA', surf: '#FBFAF6', surf2: '#E9E4D9', ink: '#141210', dim: '#524C45', faint: '#635D55', acc: '#7F5E14' },
    ndop:     { name: 'Ndop indigo',  dark: 0, bg: '#F1ECE1', surf: '#FAF7F0', surf2: '#E6DFD0', ink: '#1C2A4A', dim: '#46526E', faint: '#56617D', acc: '#2D4787' }
  };
  var THREADS = ['#C8442F', '#E2B33C', '#3F9A5E', '#E07B30'];
  var GOLD_DARK = '#E8BE55', GOLD_LIGHT = '#8A6516';

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')';
  }

  function applyTheme(id, el) {
    var t = THEMES[id] || THEMES.onyx;
    var s = (el || document.documentElement).style;
    s.setProperty('--bg', t.bg); s.setProperty('--surf', t.surf); s.setProperty('--surf2', t.surf2);
    s.setProperty('--ink', t.ink); s.setProperty('--dim', t.dim); s.setProperty('--faint', t.faint);
    s.setProperty('--acc', t.acc);
    s.setProperty('--hair', hexA(t.ink, t.dark ? 0.10 : 0.12));
    s.setProperty('--hair2', hexA(t.ink, t.dark ? 0.18 : 0.22));
    s.setProperty('--accd', hexA(t.acc, 0.13));
    s.setProperty('--accb', hexA(t.acc, 0.38));
    s.setProperty('--gold', t.dark ? GOLD_DARK : GOLD_LIGHT);
    s.setProperty('color-scheme', t.dark ? 'dark' : 'light');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t.bg);
    return t;
  }

  /* ---------- small SVG helpers (all draw in currentColor unless told) ---------- */
  function P(d, o) {
    o = o || {};
    return '<path d="' + d + '" fill="' + (o.f || 'none') + '" stroke="' + (o.c || 'currentColor') + '" stroke-width="' + (o.w || 1.4) +
      '" opacity="' + (o.o == null ? 1 : o.o) + '" stroke-linecap="round" stroke-linejoin="round"' + (o.da ? ' stroke-dasharray="' + o.da + '"' : '') + '/>';
  }
  function C(x, y, r, o) {
    o = o || {};
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (o.f || 'none') + '" stroke="' + (o.c || 'currentColor') + '" stroke-width="' + (o.w || 1.2) +
      '" opacity="' + (o.o == null ? 1 : o.o) + '"' + (o.da ? ' stroke-dasharray="' + o.da + '"' : '') + '/>';
  }
  function dot(x, y, r, o) { o = o || {}; return C(x, y, r, { f: o.c || 'currentColor', c: 'none', o: o.o }); }
  function wave(x0, x1, y, a, st) {
    var d = 'M' + x0 + ' ' + y + ' q ' + st / 2 + ' ' + (-a) + ' ' + st + ' 0';
    for (var x = x0 + st; x < x1; x += st) d += ' t ' + st + ' 0';
    return d;
  }
  function star(x, y, s) {
    var k = s * 0.28;
    return 'M' + x + ' ' + (y - s) + 'L' + (x + k) + ' ' + (y - k) + 'L' + (x + s) + ' ' + y + 'L' + (x + k) + ' ' + (y + k) + 'L' + x + ' ' + (y + s) +
      'L' + (x - k) + ' ' + (y + k) + 'L' + (x - s) + ' ' + y + 'L' + (x - k) + ' ' + (y - k) + 'Z';
  }
  function flower(x, y, r, col) {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var a = i * 72 * Math.PI / 180 - Math.PI / 2;
      s += '<circle cx="' + (x + Math.cos(a) * r).toFixed(1) + '" cy="' + (y + Math.sin(a) * r).toFixed(1) + '" r="' + (r * 0.62).toFixed(1) + '" fill="' + col + '" opacity=".85"/>';
    }
    return s + dot(x, y, (r * 0.4).toFixed(1));
  }
  function star5(x, y, R) {
    var d = '';
    for (var i = 0; i < 10; i++) { var r = i % 2 ? R * 0.42 : R, a = -Math.PI / 2 + i * Math.PI / 5; d += (i ? 'L' : 'M') + (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1); }
    return d + 'Z';
  }
  function hex(x, y, r) {
    var d = '';
    for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; d += (i ? 'L' : 'M') + (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1); }
    return d + 'Z';
  }
  function drop(x, y, s) { return 'M' + x + ' ' + (y - s) + ' C ' + (x + s * 0.6) + ' ' + (y - s * 0.2) + ', ' + (x + s * 0.6) + ' ' + (y + s * 0.6) + ', ' + x + ' ' + (y + s * 0.6) + ' C ' + (x - s * 0.6) + ' ' + (y + s * 0.6) + ', ' + (x - s * 0.6) + ' ' + (y - s * 0.2) + ', ' + x + ' ' + (y - s) + ' Z'; }
  function bat(x, y, k, o) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M-14 0 Q-10 -7 -5 -3 Q-3 -8 0 -4 Q3 -8 5 -3 Q10 -7 14 0 Q8 -2 4 3 Q2 0 0 4 Q-2 0 -4 3 Q-8 -2 -14 0 Z" fill="currentColor" opacity="' + (o || 0.85) + '"/>';
  }
  function diamond(x, y, w, h) { return 'M' + x + ' ' + (y - h) + ' L' + (x + w) + ' ' + y + ' L' + x + ' ' + (y + h) + ' L' + (x - w) + ' ' + y + ' Z'; }

  /* ---------- logos (viewBox 0 0 120 120) ---------- */
  var SERIF = "font-family:'Cormorant Garamond',Georgia,serif";
  var LOGOS = [
    { id: 'interlace', name: 'Interlace', svg: function (c) {
      return '<text x="24" y="82" style="' + SERIF + ';font-size:70px;font-style:italic" fill="' + c.acc + '">L</text>' +
        '<text x="44" y="82" style="' + SERIF + ';font-size:64px" fill="' + c.ink + '">M</text>' +
        '<line x1="26" y1="94" x2="98" y2="94" stroke="' + c.acc + '" stroke-width="1.2"/>'; } },
    { id: 'stitched', name: 'Stitched', svg: function (c) {
      return '<rect x="16" y="16" width="88" height="88" fill="none" stroke="' + c.acc + '" stroke-width="2.4" stroke-dasharray="7 5" stroke-linecap="round"/>' +
        '<circle cx="16" cy="16" r="3.6" fill="' + c.acc + '"/>' +
        '<text x="60" y="74" text-anchor="middle" style="' + SERIF + ';font-size:44px;letter-spacing:2px" fill="' + c.ink + '">LM</text>'; } },
    { id: 'seal', name: 'Wax seal', svg: function (c) {
      var s = '';
      for (var i = 0; i < 18; i++) { var a = i * 20 * Math.PI / 180; s += '<circle cx="' + (60 + Math.cos(a) * 44).toFixed(1) + '" cy="' + (60 + Math.sin(a) * 44).toFixed(1) + '" r="8" fill="' + c.acc + '"/>'; }
      return s + '<circle cx="60" cy="60" r="46" fill="' + c.acc + '"/><circle cx="60" cy="60" r="35" fill="none" stroke="' + c.bg + '" stroke-opacity=".45" stroke-width="1.6"/>' +
        '<text x="60" y="72" text-anchor="middle" style="' + SERIF + ';font-size:34px;font-style:italic;font-weight:600" fill="' + c.bg + '">LM</text>'; } },
    { id: 'thread', name: 'One thread', svg: function (c) {
      return '<path d="M24 34 C 28 52, 26 70, 28 86 C 38 90, 47 89, 55 84 L 59 42 L 72 70 L 85 42 L 89 86" fill="none" stroke="' + c.acc + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M89 86 C 93 98, 105 98, 109 86" fill="none" stroke="' + c.acc + '" stroke-width="2.2" stroke-dasharray="3 5" stroke-linecap="round"/><circle cx="24" cy="34" r="4.6" fill="' + c.acc + '"/>'; } },
    { id: 'toghu', name: 'Toghu diamond', svg: function (c) {
      function x(cx, cy, col) { return '<path d="M' + (cx - 5) + ' ' + (cy - 5) + 'L' + (cx + 5) + ' ' + (cy + 5) + 'M' + (cx + 5) + ' ' + (cy - 5) + 'L' + (cx - 5) + ' ' + (cy + 5) + '" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"/>'; }
      return '<path d="M60 10 L110 60 L60 110 L10 60 Z" fill="none" stroke="' + c.ink + '" stroke-width="1.6"/>' +
        '<path d="M60 22 L98 60 L60 98 L22 60 Z" fill="none" stroke="' + THREADS[1] + '" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        x(60, 10, THREADS[0]) + x(110, 60, THREADS[2]) + x(60, 110, THREADS[3]) + x(10, 60, THREADS[1]) +
        '<text x="60" y="71" text-anchor="middle" style="' + SERIF + ';font-size:32px;font-weight:600" fill="' + c.ink + '">LM</text>'; } },
    { id: 'ring', name: 'Ring', svg: function (c) {
      return '<circle cx="60" cy="60" r="46" fill="none" stroke="' + c.acc + '" stroke-width="2"/><circle cx="60" cy="60" r="40" fill="none" stroke="' + c.acc + '" stroke-width="1" opacity=".5"/>' +
        '<circle cx="60" cy="14" r="10" fill="' + c.bg + '"/><path d="' + star(60, 14, 7) + '" fill="' + c.acc + '"/>' +
        '<text x="60" y="73" text-anchor="middle" style="' + SERIF + ';font-size:40px;font-style:italic" fill="' + c.ink + '">LM</text>'; } },
    { id: 'split', name: 'Split', svg: function (c) {
      return '<text x="20" y="66" style="' + SERIF + ';font-size:60px" fill="' + c.ink + '">L</text>' +
        '<text x="56" y="110" style="' + SERIF + ';font-size:60px;font-style:italic" fill="' + c.acc + '">M</text>' +
        '<line x1="16" y1="104" x2="104" y2="16" stroke="' + c.acc + '" stroke-width="1.4"/>'; } },
    { id: 'signature', name: 'Signature', svg: function (c) {
      return '<text x="60" y="70" text-anchor="middle" style="font-family:\'Pinyon Script\',cursive;font-size:36px" fill="' + c.acc + '">Lovette</text>' +
        '<path d="M22 84 C 50 76, 78 90, 100 78" fill="none" stroke="' + c.acc + '" stroke-width="1.6" stroke-linecap="round"/>'; } },
    { id: 'sec', name: 'lovette.sec', svg: function (c) {
      return '<text x="54" y="67" text-anchor="middle" style="font-family:\'JetBrains Mono\',monospace;font-size:15px;font-weight:500" fill="' + c.ink + '">lovette<tspan fill="' + c.acc + '">.sec</tspan></text>' +
        '<rect class="lm-cur" x="103" y="54" width="8" height="16" fill="' + c.acc + '"/>'; } }
  ];
  function logoSvg(id, theme, extraAttr) {
    var t = THEMES[theme] || THEMES.onyx;
    var L = LOGOS.filter(function (l) { return l.id === id; })[0] || LOGOS[2];
    return '<svg viewBox="0 0 120 120" ' + (extraAttr || '') + ' aria-hidden="true" focusable="false">' + L.svg({ acc: t.acc, ink: t.ink, bg: t.bg }) + '</svg>';
  }
  function setFavicon(id, theme) {
    var t = THEMES[theme] || THEMES.onyx;
    var L = LOGOS.filter(function (l) { return l.id === id; })[0] || LOGOS[2];
    var bg = id === 'seal' ? '' : '<rect width="120" height="120" rx="24" fill="' + t.bg + '"/>';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' + bg + L.svg({ acc: t.acc, ink: t.ink, bg: t.bg }) + '</svg>';
    var link = document.querySelector('link[rel="icon"]');
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
    link.type = 'image/svg+xml';
    link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  /* ---------- monthly ornaments: art drawn in a 640x320 box, mostly right of x=330 ---------- */
  function hemTile() {
    var s = '';
    for (var i = 0; i < 4; i++) {
      var x = i * 24;
      s += '<path d="M' + x + ' 9 l12 -7 l12 7 l-12 7 z" fill="none" stroke="' + THREADS[i] + '" stroke-width="1.6"/>' +
        '<circle cx="' + (x + 24) + '" cy="9" r="1.6" fill="' + THREADS[(i + 2) % 4] + '"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="18" viewBox="0 0 96 18">' + s + '</svg>';
  }

  var ORN = [
    /* January */
    { id: 'jan-thread', month: 1, name: 'First thread', art: function () {
      return P('M350 92 C 430 40, 500 128, 562 66', { w: 1.6, da: '9 7' }) + dot(350, 92, 3) +
        '<g transform="translate(562 66) rotate(-40)"><line x1="0" y1="0" x2="44" y2="0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="7" cy="0" rx="4.5" ry="1.7" fill="none" stroke="currentColor" stroke-width="1"/></g>' +
        P('M420 250 C 470 230, 520 270, 600 240', { w: 1, o: 0.4, da: '5 6' }); } },
    { id: 'jan-knot', month: 1, name: 'Knot and loose thread', art: function () {
      return P('M340 70 C 400 40, 450 60, 470 100 C 490 140, 440 160, 425 130 C 410 100, 470 85, 510 105 C 550 125, 590 95, 620 70', { w: 1.6 }) +
        dot(340, 70, 3) + P('M620 70 C 628 62, 634 54, 640 46', { w: 1.2, da: '3 4' }) + P('M400 250 L 600 250', { w: 1, o: 0.45, da: '9 7' }); } },
    { id: 'jan-moon', month: 1, name: 'New moon', art: function () {
      return C(540, 110, 46, { da: '2 6', o: 0.5 }) + '<path d="M540 64 A46 46 0 1 1 540 156 A30 46 0 1 0 540 64 Z" fill="currentColor" opacity=".8"/>' +
        '<path d="' + star(430, 70, 6) + '" fill="currentColor" opacity=".8"/><path d="' + star(612, 210, 4) + '" fill="currentColor" opacity=".7"/>' +
        dot(470, 182, 1.8, { o: 0.7 }) + dot(596, 50, 1.6, { o: 0.7 }) + dot(400, 150, 1.4, { o: 0.5 }); } },
    { id: 'jan-sunrise', month: 1, name: 'Sunrise line', art: function () {
      var s = P('M340 230 L640 230', { w: 1.4 }) + P('M478 230 A42 42 0 0 1 562 230', { w: 1.8 });
      for (var a = 200; a <= 340; a += 20) {
        var r = a * Math.PI / 180;
        s += P('M' + (520 + Math.cos(r) * 54).toFixed(1) + ' ' + (230 + Math.sin(r) * 54).toFixed(1) + ' L' + (520 + Math.cos(r) * 70).toFixed(1) + ' ' + (230 + Math.sin(r) * 70).toFixed(1), { w: 1.3, o: 0.8 });
      }
      return s + P('M470 246 L570 246', { da: '6 6', o: 0.5 }) + P('M492 260 L548 260', { da: '4 6', o: 0.35 }); } },
    /* February */
    { id: 'feb-haze', month: 2, name: 'Harmattan haze', art: function () {
      return C(540, 96, 42, { f: 'currentColor', c: 'none', o: 0.1 }) + C(540, 96, 42, { da: '2 5' }) +
        [150, 168, 186, 204].map(function (y, i) { return P('M' + (360 + i * 30) + ' ' + y + ' L640 ' + y, { w: 1.6, da: '0.5 7', o: (0.6 - i * 0.1).toFixed(2) }); }).join(''); } },
    { id: 'feb-note', month: 2, name: 'Sealed note', art: function () {
      return '<rect x="470" y="82" width="140" height="92" rx="4" fill="currentColor" opacity=".06"/><rect x="470" y="82" width="140" height="92" rx="4" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        P('M471 84 L540 134 L609 84', { w: 1.2 }) + P('M471 172 L522 126', { w: 0.9, o: 0.45 }) + P('M609 172 L558 126', { w: 0.9, o: 0.45 }) +
        C(540, 134, 12, { f: 'currentColor', c: 'none', o: 0.85 }) + C(540, 134, 18, { da: '2 3', o: 0.55 }) +
        P('M350 228 C 410 196, 440 256, 500 222 C 540 198, 566 238, 610 216', { w: 1.1, da: '6 6', o: 0.6 }) + dot(350, 228, 2.6); } },
    { id: 'feb-rings', month: 2, name: 'Two rings', art: function () {
      return C(512, 124, 42, { w: 1.6 }) + C(568, 124, 42, { w: 1.6, da: '4 4' }) + C(540, 124, 8, { f: 'currentColor', c: 'none', o: 0.12 }) +
        '<path d="' + star(612, 62, 7) + '" fill="currentColor" opacity=".8"/>' + dot(452, 70, 2, { o: 0.6 }) + dot(626, 196, 1.6, { o: 0.5 }) +
        P('M420 236 L640 236', { da: '1 7', w: 1.6, o: 0.5 }); } },
    { id: 'feb-wind', month: 2, name: 'Harmattan wind', art: function () {
      return P('M350 92 L522 92 C 562 92, 572 52, 542 48 C 522 46, 518 68, 534 70', { w: 1.5 }) +
        P('M384 146 L590 146 C 630 146, 636 106, 608 104 C 590 103, 588 124, 602 124', { w: 1.2, o: 0.8 }) +
        P('M430 200 L540 200 C 570 200, 576 172, 556 170 C 542 170, 542 186, 552 186', { w: 1, o: 0.6 }) +
        [[600, 60], [470, 120], [620, 182], [500, 236], [580, 250], [420, 170]].map(function (q, i) { return dot(q[0], q[1], 1.3 + (i % 3) * 0.4, { o: 0.35 + (i % 3) * 0.12 }); }).join(''); } },
    /* March */
    { id: 'mar-rain', month: 3, name: 'First rains', art: function () {
      var s = '';
      for (var i = 0; i < 16; i++) { var x = 400 + (i % 6) * 40 + (i * 13) % 17, y = 40 + Math.floor(i / 6) * 52 + (i * 7) % 19; s += P('M' + x + ' ' + y + ' l -9 24', { w: 1.2, o: 0.7 }); }
      return s + '<ellipse cx="530" cy="282" rx="34" ry="6" fill="none" stroke="currentColor" opacity=".6"/><ellipse cx="530" cy="282" rx="62" ry="11" fill="none" stroke="currentColor" opacity=".3"/>'; } },
    { id: 'mar-ripples', month: 3, name: 'Ripples', art: function () {
      var s = '<path d="' + drop(540, 104, 16) + '" fill="currentColor" opacity=".8"/>' + P('M540 40 L540 72', { w: 1, o: 0.4, da: '2 4' });
      [[20, 6], [44, 13], [72, 21], [102, 30]].forEach(function (r, i) { s += '<ellipse cx="540" cy="212" rx="' + r[0] + '" ry="' + r[1] + '" fill="none" stroke="currentColor" stroke-width="1.2" opacity="' + (0.85 - i * 0.2).toFixed(2) + '"' + (i % 2 ? ' stroke-dasharray="3 5"' : '') + '/>'; });
      return s; } },
    { id: 'mar-umbrella', month: 3, name: 'Umbrella', art: function () {
      var s = '<path d="M470 150 Q 540 50 610 150 q -17.5 -14 -35 0 q -17.5 -14 -35 0 q -17.5 -14 -35 0 q -17.5 -14 -35 0 Z" fill="currentColor" opacity=".08"/>' +
        P('M470 150 Q 540 50 610 150', { w: 1.6 }) + P('M470 150 q 17.5 -14 35 0 q 17.5 -14 35 0 q 17.5 -14 35 0 q 17.5 -14 35 0', { w: 1.3 }) +
        P('M540 100 L505 150', { w: 0.9, o: 0.5 }) + P('M540 100 L575 150', { w: 0.9, o: 0.5 }) + P('M540 100 L540 90', { w: 1.6 }) +
        P('M540 150 L540 226 q 0 14 -12 14 q -10 0 -10 -10', { w: 1.6 });
      [[440, 70], [460, 120], [630, 80], [620, 196], [452, 200], [600, 250]].forEach(function (q) { s += P('M' + q[0] + ' ' + q[1] + ' l -6 16', { w: 1.1, o: 0.5 }); });
      return s; } },
    { id: 'mar-leaf', month: 3, name: 'Leaf and raindrop', art: function () {
      return '<path d="M430 236 C 470 126, 580 92, 634 70 C 612 152, 522 232, 430 236 Z" fill="currentColor" opacity=".08"/>' +
        P('M430 236 C 470 126, 580 92, 634 70 C 612 152, 522 232, 430 236 Z', { w: 1.5 }) + P('M430 236 C 500 176, 570 124, 634 70', { w: 1.1, o: 0.7 }) +
        P('M486 190 C 488 170, 494 156, 500 146', { w: 0.9, o: 0.5 }) + P('M530 158 C 534 140, 540 128, 548 118', { w: 0.9, o: 0.5 }) + P('M572 126 C 576 112, 584 102, 592 94', { w: 0.9, o: 0.5 }) +
        P('M500 186 C 520 186, 538 180, 552 172', { w: 0.9, o: 0.5 }) + P('M546 152 C 566 152, 584 146, 596 138', { w: 0.9, o: 0.5 }) +
        '<path d="' + drop(612, 168, 12) + '" fill="currentColor" opacity=".75"/>' + P('M612 196 L612 214', { w: 1, o: 0.35, da: '2 4' }); } },
    /* April */
    { id: 'apr-flame', month: 4, name: 'Flame-tree branch', art: function () {
      return P('M640 52 C 590 64, 540 96, 456 108', { w: 1.6 }) + P('M560 80 C 548 110, 556 140, 540 168', { w: 1.1 }) + P('M600 64 C 610 90, 600 110, 612 130', { w: 1 }) +
        flower(456, 108, 7, '#D9654A') + flower(540, 168, 6, '#E07B30') + flower(612, 130, 5, '#D9654A') + flower(510, 96, 5, '#E07B30'); } },
    { id: 'apr-sun', month: 4, name: 'Dry-season sun', art: function () {
      var s = C(540, 124, 34, { f: 'currentColor', c: 'none', o: 0.12 }) + C(540, 124, 34, { w: 1.6 }) + C(540, 124, 24, { da: '2 4', o: 0.6 });
      for (var i = 0; i < 16; i++) { var a = i * 22.5 * Math.PI / 180, r2 = i % 2 ? 58 : 68; s += P('M' + (540 + Math.cos(a) * 46).toFixed(1) + ' ' + (124 + Math.sin(a) * 46).toFixed(1) + ' L' + (540 + Math.cos(a) * r2).toFixed(1) + ' ' + (124 + Math.sin(a) * r2).toFixed(1), { w: 1.4, o: i % 2 ? 0.55 : 0.9 }); }
      return s + P('M400 270 L640 270', { da: '1 7', w: 1.6, o: 0.45 }); } },
    { id: 'apr-kite', month: 4, name: 'Kite', art: function () {
      var s = '<path d="M560 40 L604 92 L560 162 L516 92 Z" fill="currentColor" opacity=".1"/>' + P('M560 40 L604 92 L560 162 L516 92 Z', { w: 1.6 }) +
        P('M560 40 L560 162', { w: 0.9, o: 0.6 }) + P('M516 92 L604 92', { w: 0.9, o: 0.6 }) +
        P('M560 162 C 540 202, 500 192, 480 232 C 466 260, 440 262, 418 292', { w: 1.1, da: '4 4' });
      [[532, 192], [482, 230], [440, 268]].forEach(function (q, i) { var x = q[0], y = q[1]; s += '<path d="M' + (x - 7) + ' ' + (y - 5) + ' L' + x + ' ' + y + ' L' + (x - 7) + ' ' + (y + 5) + ' Z M' + (x + 7) + ' ' + (y - 5) + ' L' + x + ' ' + y + ' L' + (x + 7) + ' ' + (y + 5) + ' Z" fill="' + THREADS[i % 4] + '" opacity=".9"/>'; });
      return s; } },
    { id: 'apr-petals', month: 4, name: 'Falling petals', art: function () {
      var s = P('M640 40 C 606 50, 584 60, 556 58', { w: 1.5 }) + P('M600 50 C 604 64, 600 76, 608 88', { w: 1 }) + flower(556, 58, 6, '#D9654A') + flower(608, 92, 5, '#E07B30');
      [[520, 112, 30, '#D9654A'], [470, 152, -20, '#E07B30'], [546, 192, 60, '#D9654A'], [430, 222, 10, '#E07B30'], [500, 262, -40, '#D9654A'], [596, 238, 25, '#E07B30'], [452, 88, 70, '#D9654A']].forEach(function (q) {
        s += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="6" ry="3" transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')" fill="' + q[3] + '" opacity=".75"/>';
      });
      return s + P('M556 70 C 520 120, 560 170, 520 230', { w: 0.9, o: 0.3, da: '2 6' }); } },
    /* May */
    { id: 'may-seed', month: 5, name: 'Seedlings', art: function () {
      var s = '';
      [[380, 26], [424, 40], [468, 30], [512, 48], [556, 34], [600, 44]].forEach(function (p) {
        var x = p[0], h = p[1];
        s += P('M' + x + ' 320 L' + x + ' ' + (320 - h), { w: 1.4 }) + P('M' + x + ' ' + (328 - h) + ' q -14 -10 -18 2 q 10 6 18 -2', { w: 1.1 }) + P('M' + x + ' ' + (334 - h) + ' q 14 -10 18 2 q -10 6 -18 -2', { w: 1.1 });
      });
      return s; } },
    { id: 'may-unity', month: 5, name: 'Unity star (20 May)', art: function () {
      var s = '<path d="' + star5(560, 104, 30) + '" fill="' + THREADS[1] + '" opacity=".92"/>' + C(560, 104, 44, { da: '2 5', o: 0.5 });
      [THREADS[2], THREADS[0], THREADS[1]].forEach(function (c, i) { s += P('M380 ' + (214 + i * 10) + ' C 450 ' + (184 + i * 10) + ', 520 ' + (244 + i * 10) + ', 640 ' + (204 + i * 10), { c: c, w: 2, o: 0.85 }); });
      return s; } },
    { id: 'may-sprout', month: 5, name: 'Sprout', art: function () {
      return P('M420 280 L640 280', { da: '2 5', o: 0.6 }) + P('M530 280 C 530 230, 536 200, 530 150', { w: 1.6 }) +
        '<path d="M531 206 C 500 202, 476 182, 470 156 C 500 156, 524 176, 531 206 Z" fill="currentColor" opacity=".1"/>' + P('M531 206 C 500 202, 476 182, 470 156 C 500 156, 524 176, 531 206 Z', { w: 1.3 }) +
        '<path d="M533 180 C 562 174, 590 150, 598 122 C 566 122, 540 144, 533 180 Z" fill="currentColor" opacity=".1"/>' + P('M533 180 C 562 174, 590 150, 598 122 C 566 122, 540 144, 533 180 Z', { w: 1.3 }) +
        C(530, 142, 6, { f: 'currentColor', c: 'none', o: 0.85 }) + P('M530 282 c -6 10 -14 14 -24 16', { w: 1, o: 0.4, da: '2 3' }) + P('M532 282 c 6 12 16 16 26 16', { w: 1, o: 0.4, da: '2 3' }); } },
    { id: 'may-comb', month: 5, name: 'Honeycomb', art: function () {
      var s = '';
      [[500, 112, 1], [538, 112, 0], [576, 112, 1], [519, 145, 0], [557, 145, 1], [538, 79, 0], [595, 145, 0]].forEach(function (q) {
        if (q[2]) s += '<path d="' + hex(q[0], q[1], 21) + '" fill="currentColor" opacity=".14"/>';
        s += P(hex(q[0], q[1], 21), { w: 1.3 });
      });
      return s + '<ellipse cx="618" cy="62" rx="5" ry="3.6" fill="currentColor" opacity=".85"/>' + '<ellipse cx="614" cy="55" rx="4" ry="2.4" fill="none" stroke="currentColor" opacity=".6"/><ellipse cx="622" cy="55" rx="4" ry="2.4" fill="none" stroke="currentColor" opacity=".6"/>' +
        P('M612 64 C 590 76, 600 96, 578 98', { w: 0.9, o: 0.4, da: '2 4' }); } },
    /* June */
    { id: 'jun-contour', month: 6, name: 'Mountain contours', art: function () {
      var s = '';
      for (var i = 0; i < 6; i++) s += '<ellipse cx="560" cy="330" rx="' + (40 + i * 26) + '" ry="' + (22 + i * 16) + '" fill="none" stroke="currentColor" stroke-width="1.1" opacity="' + (0.9 - i * 0.13).toFixed(2) + '"' + (i % 2 ? ' stroke-dasharray="3 5"' : '') + '/>';
      return s; } },
    { id: 'jun-peak', month: 6, name: 'Mount Cameroon', art: function () {
      return '<path d="M340 282 L430 222 L470 238 L540 132 L575 170 L600 152 L640 192 L640 282 Z" fill="currentColor" opacity=".06"/>' +
        P('M340 282 L430 222 L470 238 L540 132 L575 170 L600 152 L640 192', { w: 1.6 }) + P('M520 162 L540 132 L556 150 L546 156 L536 148 Z', { w: 1, o: 0.7 }) +
        P('M380 282 L470 252 L520 264 L600 216 L640 238', { w: 1.1, o: 0.4, da: '4 5' }) +
        '<ellipse cx="520" cy="110" rx="26" ry="7" fill="none" stroke="currentColor" stroke-dasharray="2 4" opacity=".5"/>' + C(612, 78, 14, { da: '2 4', o: 0.7 }); } },
    { id: 'jun-compass', month: 6, name: 'Compass', art: function () {
      var s = C(540, 140, 58, { w: 1.6 }) + C(540, 140, 48, { da: '2 5', o: 0.5 });
      for (var i = 0; i < 8; i++) { var a = i * 45 * Math.PI / 180, r1 = i % 2 ? 52 : 46; s += P('M' + (540 + Math.cos(a) * r1).toFixed(1) + ' ' + (140 + Math.sin(a) * r1).toFixed(1) + ' L' + (540 + Math.cos(a) * 58).toFixed(1) + ' ' + (140 + Math.sin(a) * 58).toFixed(1), { w: 1.2 }); }
      return s + '<path d="M540 96 L549 140 L531 140 Z" fill="currentColor" opacity=".9"/>' + P('M540 184 L549 140 L531 140 Z', { w: 1.2 }) + dot(540, 140, 3) +
        '<text x="540" y="78" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="20" fill="currentColor" opacity=".8">N</text>'; } },
    { id: 'jun-trail', month: 6, name: 'Trail to the top', art: function () {
      return P('M360 300 C 430 240, 480 150, 560 100 C 590 82, 620 90, 640 96', { w: 1.4 }) +
        P('M420 290 L470 262 L450 240 L510 210 L490 186 L548 152 L540 128 L566 112', { w: 2.2, da: '0.1 7' }) +
        P('M566 112 L566 76', { w: 1.4 }) + '<path d="M566 76 L592 84 L566 92 Z" fill="' + THREADS[0] + '" opacity=".9"/>' + dot(420, 290, 3); } },
    /* July */
    { id: 'jul-waves', month: 7, name: 'Waves at Limbe', art: function () {
      return [0, 1, 2, 3].map(function (i) { return P(wave(340 + i * 20, 640, 236 + i * 20, 8, 40), { w: 1.3, o: (0.9 - i * 0.18).toFixed(2) }); }).join(''); } },
    { id: 'jul-pirogue', month: 7, name: 'Pirogue', art: function () {
      return P(wave(340, 640, 252, 6, 36), { w: 1.3, o: 0.75 }) + P(wave(362, 640, 274, 5, 30), { w: 1.1, o: 0.4 }) +
        '<path d="M452 222 C 500 244, 580 244, 628 220 C 610 240, 570 250, 540 250 C 510 250, 470 240, 452 222 Z" fill="currentColor" opacity=".12"/>' +
        P('M452 222 C 500 244, 580 244, 628 220 C 610 240, 570 250, 540 250 C 510 250, 470 240, 452 222 Z', { w: 1.5 }) +
        P('M560 236 L602 168', { w: 1.4 }) + '<ellipse cx="606" cy="161" rx="5" ry="10" transform="rotate(32 606 161)" fill="currentColor" opacity=".8"/>' + C(430, 112, 24, { da: '2 4', o: 0.6 }); } },
    { id: 'jul-shell', month: 7, name: 'Shells', art: function () {
      var d = '';
      for (var t = 0; t <= 12.6; t += 0.2) { var r = 3.5 * Math.exp(0.19 * t); d += (t ? 'L' : 'M') + (556 + Math.cos(t) * r).toFixed(1) + ' ' + (120 + Math.sin(t) * r).toFixed(1); }
      var s = P(d, { w: 1.4 });
      var fan = 'M420 240 A44 44 0 0 1 508 240';
      for (var i = 0; i <= 6; i++) { var a = Math.PI + i * Math.PI / 6; s += P('M464 262 L' + (464 + Math.cos(a) * 44).toFixed(1) + ' ' + (240 + Math.sin(a) * 44).toFixed(1), { w: 0.9, o: 0.6 }); }
      return s + P(fan, { w: 1.4 }) + P('M420 240 L464 262 L508 240', { w: 1.2 }) +
        [[600, 240], [620, 262], [560, 276], [380, 280], [520, 290]].map(function (q) { return dot(q[0], q[1], 1.4, { o: 0.45 }); }).join(''); } },
    { id: 'jul-palm', month: 7, name: 'Palm', art: function () {
      var s = P('M604 320 C 596 260, 584 200, 562 152', { w: 2 });
      for (var y = 290; y > 170; y -= 20) s += P('M' + (598 - (290 - y) * 0.18).toFixed(1) + ' ' + y + ' l 10 -3', { w: 1, o: 0.6 });
      ['M562 152 C 532 132, 500 142, 470 172', 'M562 152 C 542 112, 512 102, 486 112', 'M562 152 C 572 112, 602 98, 628 106', 'M562 152 C 602 140, 628 152, 640 178', 'M562 152 C 558 122, 562 98, 578 82'].forEach(function (d, i) { s += P(d, { w: 1.5, o: i === 4 ? 0.7 : 1 }); });
      return s + dot(556, 160, 4.2, { o: 0.85 }) + dot(567, 162, 4.2, { o: 0.85 }) + dot(561, 170, 4.2, { o: 0.85 }) + P(wave(340, 520, 292, 4, 30), { w: 1, o: 0.4 }); } },
    /* August */
    { id: 'aug-stars', month: 8, name: 'Constellation', art: function () {
      var p = [[420, 70], [470, 52], [520, 88], [580, 60], [600, 120], [540, 140], [490, 124]];
      var s = P('M' + p.map(function (q) { return q.join(' '); }).join(' L'), { w: 1, o: 0.55, da: '3 4' });
      p.forEach(function (q, i) { s += dot(q[0], q[1], i % 3 ? 2 : 3.2); });
      return s + '<path d="' + star(612, 214, 9) + '" fill="currentColor" opacity=".7"/>'; } },
    { id: 'aug-meteors', month: 8, name: 'Shooting stars', art: function () {
      var s = '';
      [[632, 38, 544, 98, 7], [612, 132, 540, 178, 5], [506, 36, 454, 72, 4.5]].forEach(function (m) {
        s += P('M' + m[0] + ' ' + m[1] + ' L' + m[2] + ' ' + m[3], { w: 1.3, o: 0.45 }) + P('M' + ((m[0] + m[2]) / 2) + ' ' + ((m[1] + m[3]) / 2) + ' L' + m[2] + ' ' + m[3], { w: 1.6, o: 0.8 }) +
          '<path d="' + star(m[2], m[3], m[4]) + '" fill="currentColor"/>';
      });
      return s + [[420, 120], [480, 220], [600, 236], [560, 270], [400, 60]].map(function (q, i) { return dot(q[0], q[1], 1.2 + (i % 2) * 0.6, { o: 0.55 }); }).join(''); } },
    { id: 'aug-planet', month: 8, name: 'Ringed planet', art: function () {
      return C(552, 130, 34, { f: 'currentColor', c: 'none', o: 0.12 }) + C(552, 130, 34, { w: 1.5 }) + P('M524 116 C 540 112, 566 118, 580 126', { w: 0.9, o: 0.45 }) +
        '<ellipse cx="552" cy="130" rx="66" ry="15" transform="rotate(-16 552 130)" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        C(450, 82, 6, { f: 'currentColor', c: 'none', o: 0.8 }) + C(450, 82, 14, { da: '1 4', o: 0.5 }) +
        '<path d="' + star(620, 222, 6) + '" fill="currentColor" opacity=".8"/>' + dot(420, 200, 1.6, { o: 0.6 }) + dot(600, 60, 1.4, { o: 0.6 }); } },
    { id: 'aug-milkyway', month: 8, name: 'Milky Way', art: function () {
      var s = P('M360 270 C 450 220, 520 120, 640 40', { w: 14, o: 0.06 }) + P('M360 270 C 450 220, 520 120, 640 40', { w: 34, o: 0.04 });
      for (var i = 0; i < 64; i++) { var t = i / 64, x = 360 + 280 * t + ((i * 37) % 23 - 11) * 1.5, y = 270 - 230 * t - 30 * Math.sin(t * Math.PI) + ((i * 53) % 29 - 14) * 1.3; s += dot(x.toFixed(1), y.toFixed(1), (0.7 + (i % 5) * 0.32).toFixed(2), { o: (0.3 + (i % 4) * 0.16).toFixed(2) }); }
      return s + '<path d="' + star(470, 150, 7) + '" fill="currentColor" opacity=".85"/><path d="' + star(600, 120, 5) + '" fill="currentColor" opacity=".7"/>'; } },
    /* September */
    { id: 'sep-build', month: 9, name: 'Brackets and grid', art: function () {
      var s = '';
      for (var x = 400; x <= 620; x += 20) for (var y = 196; y <= 296; y += 20) s += dot(x, y, 1.3, { o: 0.35 });
      return s + '<text x="470" y="128" font-family="JetBrains Mono,monospace" font-size="62" fill="currentColor" opacity=".55">&lt;/&gt;</text><rect class="lm-cur" x="604" y="84" width="10" height="44" fill="currentColor" opacity=".6"/>'; } },
    { id: 'sep-circuit', month: 9, name: 'Circuit board', art: function () {
      var s = P('M380 80 L460 80 L490 110 L600 110', { w: 1.4 }) + P('M400 150 L500 150 L530 180 L620 180', { w: 1.4 }) + P('M560 110 L560 60 L620 60', { w: 1.2, o: 0.8 }) + P('M440 236 L520 236 L540 216', { w: 1.2, o: 0.8 });
      [[380, 80], [600, 110], [400, 150], [620, 180], [620, 60], [440, 236]].forEach(function (q) { s += C(q[0], q[1], 4.5, { w: 1.3 }) + dot(q[0], q[1], 1.6); });
      s += '<rect x="548" y="214" width="60" height="44" rx="4" fill="currentColor" opacity=".1"/><rect x="548" y="214" width="60" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="1.4"/>';
      [560, 578, 596].forEach(function (x) { s += P('M' + x + ' 214 L' + x + ' 204', { w: 1.2 }) + P('M' + x + ' 258 L' + x + ' 268', { w: 1.2 }); });
      return s + dot(560, 226, 2, { o: 0.7 }); } },
    { id: 'sep-lock', month: 9, name: 'Padlock', art: function () {
      return P('M524 132 L524 106 C 524 76, 576 76, 576 106 L576 132', { w: 2 }) +
        '<rect x="508" y="132" width="84" height="72" rx="9" fill="currentColor" opacity=".1"/><rect x="508" y="132" width="84" height="72" rx="9" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        C(550, 160, 7, { f: 'currentColor', c: 'none', o: 0.9 }) + '<path d="M546 164 L543 184 L557 184 L554 164 Z" fill="currentColor" opacity=".9"/>' +
        '<text x="384" y="262" font-family="JetBrains Mono,monospace" font-size="14" letter-spacing="2" fill="currentColor" opacity=".45">01101100 01101101</text>'; } },
    { id: 'sep-terminal', month: 9, name: 'Terminal', art: function () {
      var mono = ' font-family="JetBrains Mono,monospace" font-size="15" fill="currentColor"';
      return '<rect x="420" y="70" width="220" height="150" rx="8" fill="currentColor" opacity=".06"/><rect x="420" y="70" width="220" height="150" rx="8" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        P('M420 94 L640 94', { w: 1, o: 0.6 }) + dot(436, 82, 3, { o: 0.7 }) + dot(448, 82, 3, { o: 0.5 }) + dot(460, 82, 3, { o: 0.35 }) +
        '<text x="438" y="124"' + mono + ' opacity=".85">$ whoami</text><text x="438" y="150"' + mono + ' opacity=".6">lovette.sec</text><text x="438" y="178"' + mono + ' opacity=".85">$</text>' +
        '<rect class="lm-cur" x="454" y="166" width="9" height="15" fill="currentColor" opacity=".8"/>'; } },
    /* October */
    { id: 'oct-cocoa', month: 10, name: 'Cocoa pod', art: function () {
      return '<g transform="translate(540 140) rotate(-24)"><ellipse rx="36" ry="64" fill="currentColor" opacity=".08"/><ellipse rx="36" ry="64" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        P('M0 -64 C -12 -20 -12 20 0 64', { w: 1 }) + P('M0 -64 C 12 -20 12 20 0 64', { w: 1 }) + P('M-22 -50 C -34 -14 -34 14 -22 50', { w: 1, o: 0.7 }) + P('M22 -50 C 34 -14 34 14 22 50', { w: 1, o: 0.7 }) + P('M0 -64 L0 -84', { w: 2 }) + '</g>' +
        P('M548 54 C 590 30, 628 44, 636 70 C 600 82, 566 76, 548 54 Z', { w: 1.2 }) + P('M552 56 L 630 68', { w: 0.8, o: 0.6 }); } },
    { id: 'oct-web', month: 10, name: 'Web-slinger', art: function () {
      var s = '', cx = 640, cy = 0, angs = [96, 114, 132, 150, 168];
      angs.forEach(function (a) { var r = a * Math.PI / 180; s += P('M' + cx + ' ' + cy + ' L' + (cx + Math.cos(r) * 250).toFixed(1) + ' ' + (cy + Math.sin(r) * 250).toFixed(1), { w: 1, o: 0.7 }); });
      [50, 90, 132, 176, 222].forEach(function (R, k) {
        var d = '';
        angs.forEach(function (a, i) {
          var r = a * Math.PI / 180, x = cx + Math.cos(r) * R, y = cy + Math.sin(r) * R;
          if (!i) { d += 'M' + x.toFixed(1) + ' ' + y.toFixed(1); return; }
          var pr = angs[i - 1] * Math.PI / 180, mid = (pr + r) / 2, sag = R * 0.86;
          d += ' Q' + (cx + Math.cos(mid) * sag).toFixed(1) + ' ' + (cy + Math.sin(mid) * sag).toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1);
        });
        s += P(d, { w: 1, o: (0.8 - k * 0.1).toFixed(2) });
      });
      s += P('M520 96 L520 196', { w: 0.9, o: 0.6 });
      s += '<ellipse cx="520" cy="210" rx="7" ry="9" fill="currentColor" opacity=".9"/>' + dot(520, 198, 4.2, { o: 0.9 });
      [-1, 1].forEach(function (sd) { [0, 6, 12].forEach(function (dy, i) { s += P('M520 ' + (206 + dy) + ' q ' + (sd * 10) + ' ' + (-6 + i * 3) + ' ' + (sd * 16) + ' ' + (4 + i * 4), { w: 1.1 }); }); });
      return s; } },
    { id: 'oct-beans', month: 10, name: 'Cocoa beans', art: function () {
      var s = '';
      [[470, 110, 20], [540, 96, -30], [604, 128, 60], [500, 176, -10], [574, 196, 35], [440, 220, 80]].forEach(function (b) {
        s += '<g transform="translate(' + b[0] + ' ' + b[1] + ') rotate(' + b[2] + ')"><ellipse rx="17" ry="10" fill="currentColor" opacity=".12"/><ellipse rx="17" ry="10" fill="none" stroke="currentColor" stroke-width="1.3"/>' + P('M-12 0 C -4 -3, 4 3, 12 0', { w: 1, o: 0.7 }) + '</g>';
      });
      return s + P('M600 250 C 620 230, 640 236, 640 236 C 630 262, 606 266, 600 250 Z', { w: 1.2 }) + P('M560 270 C 580 258, 596 254, 610 252', { w: 1, o: 0.6 }); } },
    { id: 'oct-bats', month: 10, name: 'Bats at moonrise', art: function () {
      return C(560, 122, 58, { f: 'currentColor', c: 'none', o: 0.08 }) + C(560, 122, 58, { da: '2 5', o: 0.6 }) +
        bat(530, 96, 1.6) + bat(604, 150, 1.1) + bat(468, 176, 0.85, 0.7) + bat(620, 74, 0.7, 0.6) +
        P('M380 280 L640 280', { da: '1 7', w: 1.6, o: 0.4 }); } },
    /* November */
    { id: 'nov-ndop', month: 11, name: 'Ndop circles', art: function () {
      var s = '';
      [[440, 80], [520, 80], [600, 80], [480, 160], [560, 160], [440, 240], [520, 240], [600, 240]].forEach(function (p) {
        s += dot(p[0], p[1], 5, { o: 0.7 }) + C(p[0], p[1], 12, { da: '2 3', o: 0.6 }) + C(p[0], p[1], 19, { o: 0.3 });
      });
      return s; } },
    { id: 'nov-lattice', month: 11, name: 'Ndop lattice', art: function () {
      var s = '<rect x="452" y="54" width="176" height="176" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 5" opacity=".55"/>';
      for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) {
        var x = 470 + i * 35, y = 72 + j * 35;
        s += P(diamond(x, y, 13, 13), { w: 1.2, o: (i + j) % 2 ? 0.55 : 0.9 });
        if ((i + j) % 2 === 0) s += dot(x, y, 2.2, { o: 0.8 });
      }
      return s; } },
    { id: 'nov-calabash', month: 11, name: 'Calabash', art: function () {
      var body = 'M540 84 C 520 84, 516 106, 524 122 C 470 142, 468 244, 540 252 C 612 244, 610 142, 556 122 C 564 106, 560 84, 540 84 Z';
      var zz = 'M486 186'; for (var x = 486; x < 594; x += 12) zz += ' l6 -9 l6 9';
      return '<path d="' + body + '" fill="currentColor" opacity=".1"/>' + P(body, { w: 1.6 }) + P('M540 84 L546 68', { w: 1.6 }) +
        P(zz, { w: 1.2 }) + P('M492 204 L590 204', { w: 1, o: 0.6 }) + P('M492 170 L590 170', { w: 1, o: 0.6 }) +
        [500, 520, 540, 560, 580].map(function (x) { return dot(x, 216, 2, { o: 0.7 }); }).join(''); } },
    { id: 'nov-maize', month: 11, name: 'Harvest maize', art: function () {
      function cob(x, y, a, k) {
        var s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + k + ')"><path d="M0 60 C -34 34, -40 -10, -26 -44 C -20 -10, -12 26, 0 60 Z" fill="currentColor" opacity=".08"/>' +
          '<ellipse rx="17" ry="54" fill="currentColor" opacity=".1"/><ellipse rx="17" ry="54" fill="none" stroke="currentColor" stroke-width="1.4"/>';
        for (var r = -4; r <= 4; r++) for (var c = -1; c <= 1; c++) { var px = c * 8, py = r * 11; if ((px * px) / 256 + (py * py) / 2704 < 0.9) s += dot(px, py, 2.4, { o: 0.75 }); }
        return s + P('M0 60 C -34 34, -40 -10, -26 -44', { w: 1.2 }) + P('M0 60 C 34 34, 40 -6, 30 -36', { w: 1.2 }) + P('M0 54 L0 70', { w: 1.6 }) + '</g>';
      }
      return cob(530, 142, -18, 1) + cob(600, 184, 16, 0.78) + P('M420 280 L640 280', { da: '2 5', o: 0.5 }); } },
    /* December */
    { id: 'dec-hem', month: 12, name: 'Toghu border', hem: true, art: function () {
      var s = '';
      [[560, 70], [584, 84], [536, 84], [560, 98], [608, 98], [512, 98], [584, 112], [536, 112], [560, 126]].forEach(function (p, i) {
        s += P(diamond(p[0], p[1], 11, 7), { c: THREADS[i % 4], w: 1.6 });
      });
      return s + dot(560, 98, 2.2, { c: THREADS[1] }); } },
    { id: 'dec-medallion', month: 12, name: 'Toghu medallion', art: function () {
      var s = C(540, 130, 18, { f: 'currentColor', c: 'none', o: 0.15 }) + C(540, 130, 30, { c: THREADS[1], da: '3 3', w: 1.6 }) +
        C(540, 130, 44, { c: THREADS[0], w: 1.4 }) + C(540, 130, 58, { c: THREADS[2], da: '2 5', w: 1.4 });
      for (var i = 0; i < 12; i++) {
        var a = i * 30 * Math.PI / 180;
        s += P('M' + (540 + Math.cos(a) * 32).toFixed(1) + ' ' + (130 + Math.sin(a) * 32).toFixed(1) + ' L' + (540 + Math.cos(a) * 42).toFixed(1) + ' ' + (130 + Math.sin(a) * 42).toFixed(1), { c: THREADS[i % 4], w: 1.6 });
      }
      for (var j = 0; j < 8; j++) {
        var b = (j * 45 + 22.5) * Math.PI / 180;
        s += P(diamond(+(540 + Math.cos(b) * 72).toFixed(1), +(130 + Math.sin(b) * 72).toFixed(1), 6, 4), { c: THREADS[j % 4], w: 1.4 });
      }
      return s; } },
    { id: 'dec-garland', month: 12, name: 'Star garland', art: function () {
      var s = P('M330 34 Q 420 120 500 64 Q 570 18 640 72', { w: 1.2, o: 0.8 });
      [[372, 66, 40], [420, 84, 52], [470, 80, 34], [520, 54, 46], [566, 42, 30], [610, 56, 50]].forEach(function (p, i) {
        s += P('M' + p[0] + ' ' + p[1] + ' L' + p[0] + ' ' + (p[1] + p[2]), { w: 0.9, o: 0.5, da: '2 3' }) +
          '<path d="' + star(p[0], p[1] + p[2] + 8, i % 2 ? 6 : 8) + '" fill="' + (i % 2 ? THREADS[(i + 1) % 4] : 'currentColor') + '" opacity=".9"/>';
      });
      return s; } },
    { id: 'dec-candle', month: 12, name: 'Candle and ribbon', art: function () {
      return '<rect x="520" y="140" width="26" height="110" rx="3" fill="currentColor" opacity=".08"/><rect x="520" y="140" width="26" height="110" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        P('M533 140 L533 130', { w: 1.4 }) + C(533, 116, 24, { da: '2 4', o: 0.5 }) +
        '<path d="M533 98 C 546 113, 546 127, 533 133 C 520 127, 520 113, 533 98 Z" fill="' + THREADS[1] + '"/>' +
        '<path d="M533 112 C 539 119, 539 126, 533 129 C 527 126, 527 119, 533 112 Z" fill="' + THREADS[3] + '"/>' +
        P('M440 214 C 480 186, 506 244, 560 210 C 604 182, 612 236, 640 220', { c: THREADS[0], w: 1.8 }) +
        P('M440 224 C 480 196, 506 254, 560 220', { c: THREADS[0], w: 1, o: 0.5 }); } }
  ];
  var HEM_TILE = hemTile();

  /* ---------- picking a month's look ---------- */
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pool(m) { return ORN.filter(function (o) { return o.month === m; }).map(function (o) { return o.id; }); }
  function candidates(look, m) {
    var ms = (look && look.months) || {};
    var pm = (ms.perMonth || {})[m] || { mode: 'shuffle' };
    var p = pool(m);
    if (pm.mode === 'off') return [];
    if (pm.mode === 'pin' && p.indexOf(pm.pin) > -1) return [pm.pin];
    if (pm.mode === 'between') { var c = (pm.picks || []).filter(function (id) { return p.indexOf(id) > -1; }); if (c.length) return c; }
    return p;
  }
  function pickFor(look, y, m, depth) {
    var cand = candidates(look, m);
    if (!cand.length) return null;
    if (cand.length === 1) return cand[0];
    var ms = (look && look.months) || {};
    var rr = ((ms.reroll || {})[y + '-' + m]) || 0;
    if (y > 2026 && (depth || 0) < 6) {
      var last = pickFor(look, y - 1, m, (depth || 0) + 1);
      var c2 = cand.filter(function (id) { return id !== last; });
      if (c2.length) cand = c2;
    }
    return cand[hash(y + '-' + m + '-' + rr) % cand.length];
  }
  function pickOrnament(look, y, m) {
    var ms = (look && look.months) || {};
    if (ms.mode === 'off') return null;
    if (ms.mode === 'year' && ms.allYear) return byId(ms.allYear);
    var id = pickFor(look, y, m, 0);
    return id ? byId(id) : null;
  }
  function byId(id) { return ORN.filter(function (o) { return o.id === id; })[0] || null; }

  /* ---------- time ---------- */
  function partsInTz(ms, tz) {
    var f;
    try { f = new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Africa/Douala', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }); }
    catch (e) { f = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Douala', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }); }
    var o = {};
    f.formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = p.value; });
    return { y: +o.year, m: +o.month, d: +o.day, h: (+o.hour) % 24, min: +o.minute, s: +o.second };
  }
  function trustedNow() {
    var test = window.LM_PREVIEW_NOW || new URLSearchParams(location.search).get('now');
    if (test && !isNaN(Date.parse(test))) return Promise.resolve({ ms: Date.parse(test), source: 'preview' });
    if (location.protocol === 'file:') return Promise.resolve({ ms: Date.now(), source: 'device' });
    var url = location.pathname + '?t=' + Date.now();
    return fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      var d = Date.parse(r.headers.get('date') || '');
      return isNaN(d) ? { ms: Date.now(), source: 'device' } : { ms: d, source: 'server', skew: d - Date.now() };
    }).catch(function () { return { ms: Date.now(), source: 'device' }; });
  }
  function isBirthday(p, mmdd) { if (!mmdd) return false; var a = mmdd.split('-'); return p.m === +a[0] && p.d === +a[1]; }
  /* milliseconds until the next 00:00 of mm-dd in tz, from ms */
  function msUntilBirthday(ms, tz, mmdd) {
    var p = partsInTz(ms, tz), a = mmdd.split('-'), bm = +a[0], bd = +a[1];
    var y = (p.m > bm || (p.m === bm && p.d > bd)) ? p.y + 1 : p.y;
    if (p.m === bm && p.d === bd) return 0;
    /* walk: guess UTC midnight then correct by the zone offset at that moment */
    var guess = Date.UTC(y, bm - 1, bd, 0, 0, 0);
    for (var i = 0; i < 3; i++) {
      var q = partsInTz(guess, tz);
      var asUtc = Date.UTC(q.y, q.m - 1, q.d, q.h, q.min, q.s);
      guess -= (asUtc - Date.UTC(y, bm - 1, bd, 0, 0, 0));
    }
    return Math.max(0, guess - ms);
  }

  window.LM = {
    THEMES: THEMES, THREADS: THREADS, LOGOS: LOGOS, ORN: ORN, HEM_TILE: HEM_TILE,
    applyTheme: applyTheme, logoSvg: logoSvg, setFavicon: setFavicon,
    pool: pool, pickOrnament: pickOrnament, byId: byId,
    partsInTz: partsInTz, trustedNow: trustedNow, isBirthday: isBirthday, msUntilBirthday: msUntilBirthday,
    star: star, wave: wave
  };
})();
