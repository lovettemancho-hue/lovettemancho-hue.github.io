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
    /* March */
    { id: 'mar-rain', month: 3, name: 'First rains', art: function () {
      var s = '';
      for (var i = 0; i < 16; i++) { var x = 400 + (i % 6) * 40 + (i * 13) % 17, y = 40 + Math.floor(i / 6) * 52 + (i * 7) % 19; s += P('M' + x + ' ' + y + ' l -9 24', { w: 1.2, o: 0.7 }); }
      return s + '<ellipse cx="530" cy="282" rx="34" ry="6" fill="none" stroke="currentColor" opacity=".6"/><ellipse cx="530" cy="282" rx="62" ry="11" fill="none" stroke="currentColor" opacity=".3"/>'; } },
    /* April */
    { id: 'apr-flame', month: 4, name: 'Flame-tree branch', art: function () {
      return P('M640 52 C 590 64, 540 96, 456 108', { w: 1.6 }) + P('M560 80 C 548 110, 556 140, 540 168', { w: 1.1 }) + P('M600 64 C 610 90, 600 110, 612 130', { w: 1 }) +
        flower(456, 108, 7, '#D9654A') + flower(540, 168, 6, '#E07B30') + flower(612, 130, 5, '#D9654A') + flower(510, 96, 5, '#E07B30'); } },
    /* May */
    { id: 'may-seed', month: 5, name: 'Seedlings', art: function () {
      var s = '';
      [[380, 26], [424, 40], [468, 30], [512, 48], [556, 34], [600, 44]].forEach(function (p) {
        var x = p[0], h = p[1];
        s += P('M' + x + ' 320 L' + x + ' ' + (320 - h), { w: 1.4 }) + P('M' + x + ' ' + (328 - h) + ' q -14 -10 -18 2 q 10 6 18 -2', { w: 1.1 }) + P('M' + x + ' ' + (334 - h) + ' q 14 -10 18 2 q -10 6 -18 -2', { w: 1.1 });
      });
      return s; } },
    /* June */
    { id: 'jun-contour', month: 6, name: 'Mountain contours', art: function () {
      var s = '';
      for (var i = 0; i < 6; i++) s += '<ellipse cx="560" cy="330" rx="' + (40 + i * 26) + '" ry="' + (22 + i * 16) + '" fill="none" stroke="currentColor" stroke-width="1.1" opacity="' + (0.9 - i * 0.13).toFixed(2) + '"' + (i % 2 ? ' stroke-dasharray="3 5"' : '') + '/>';
      return s; } },
    /* July */
    { id: 'jul-waves', month: 7, name: 'Waves at Limbe', art: function () {
      return [0, 1, 2, 3].map(function (i) { return P(wave(340 + i * 20, 640, 236 + i * 20, 8, 40), { w: 1.3, o: (0.9 - i * 0.18).toFixed(2) }); }).join(''); } },
    /* August */
    { id: 'aug-stars', month: 8, name: 'Constellation', art: function () {
      var p = [[420, 70], [470, 52], [520, 88], [580, 60], [600, 120], [540, 140], [490, 124]];
      var s = P('M' + p.map(function (q) { return q.join(' '); }).join(' L'), { w: 1, o: 0.55, da: '3 4' });
      p.forEach(function (q, i) { s += dot(q[0], q[1], i % 3 ? 2 : 3.2); });
      return s + '<path d="' + star(612, 214, 9) + '" fill="currentColor" opacity=".7"/>'; } },
    /* September */
    { id: 'sep-build', month: 9, name: 'Brackets and grid', art: function () {
      var s = '';
      for (var x = 400; x <= 620; x += 20) for (var y = 196; y <= 296; y += 20) s += dot(x, y, 1.3, { o: 0.35 });
      return s + '<text x="470" y="128" font-family="JetBrains Mono,monospace" font-size="62" fill="currentColor" opacity=".55">&lt;/&gt;</text><rect class="lm-cur" x="604" y="84" width="10" height="44" fill="currentColor" opacity=".6"/>'; } },
    /* October */
    { id: 'oct-cocoa', month: 10, name: 'Cocoa pod', art: function () {
      return '<g transform="translate(540 140) rotate(-24)"><ellipse rx="36" ry="64" fill="currentColor" opacity=".08"/><ellipse rx="36" ry="64" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        P('M0 -64 C -12 -20 -12 20 0 64', { w: 1 }) + P('M0 -64 C 12 -20 12 20 0 64', { w: 1 }) + P('M-22 -50 C -34 -14 -34 14 -22 50', { w: 1, o: 0.7 }) + P('M22 -50 C 34 -14 34 14 22 50', { w: 1, o: 0.7 }) + P('M0 -64 L0 -84', { w: 2 }) + '</g>' +
        P('M548 54 C 590 30, 628 44, 636 70 C 600 82, 566 76, 548 54 Z', { w: 1.2 }) + P('M552 56 L 630 68', { w: 0.8, o: 0.6 }); } },
    /* November */
    { id: 'nov-ndop', month: 11, name: 'Ndop circles', art: function () {
      var s = '';
      [[440, 80], [520, 80], [600, 80], [480, 160], [560, 160], [440, 240], [520, 240], [600, 240]].forEach(function (p) {
        s += dot(p[0], p[1], 5, { o: 0.7 }) + C(p[0], p[1], 12, { da: '2 3', o: 0.6 }) + C(p[0], p[1], 19, { o: 0.3 });
      });
      return s; } },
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
