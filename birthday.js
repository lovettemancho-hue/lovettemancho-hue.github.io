/* birthday.js — plays one sealed birthday letter, chapter by chapter.
   Birthday.play(root, manifest, asset(id) -> Promise<blobUrl>, opts)
   Chapters: seal, reveal, thennow, letter, cards, wall, wishes, candle, keepsake, end. */
(function () {
  'use strict';
  var CSS = '' +
  '.bx{position:fixed;inset:0;z-index:100;background:#050505;color:#F2EDE4;display:flex;flex-direction:column;font-family:"DM Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}' +
  '.bx *{box-sizing:border-box}' +
  '.bx-top{position:relative;z-index:5;display:flex;align-items:center;gap:10px;padding:max(12px,env(safe-area-inset-top)) 16px 8px}' +
  '.bx-prog{flex:1;display:flex;gap:4px}.bx-prog i{flex:1;height:3px;border-radius:2px;background:rgba(242,237,228,.16);overflow:hidden;position:relative}' +
  '.bx-prog i.on::after{content:"";position:absolute;inset:0;background:#E8BE55}' +
  '.bx-x{width:40px;height:40px;border-radius:50%;border:1px solid rgba(242,237,228,.2);color:#F2EDE4;background:none;font-size:18px;cursor:pointer}' +
  '.bx-stage{position:relative;flex:1;min-height:0}' +
  '.bx-ch{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;opacity:0;transition:opacity .7s ease;display:flex;flex-direction:column;align-items:center}' +
  '.bx-ch.in{opacity:1}' +
  '.bx-nav{position:relative;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:10px 16px max(16px,env(safe-area-inset-bottom))}' +
  '.bx-b{min-height:44px;padding:10px 20px;border-radius:999px;border:1px solid rgba(242,237,228,.22);background:rgba(5,5,5,.6);color:#F2EDE4;font:500 15px "DM Sans",sans-serif;cursor:pointer}' +
  '.bx-b.gold{background:#D4A848;border-color:#D4A848;color:#0b0904}' +
  '.bx-b[disabled]{opacity:.3;cursor:default}' +
  '.bx-b.gold.wait{position:relative;isolation:isolate;overflow:hidden;background:rgba(212,168,72,.12);border-color:rgba(212,168,72,.5);color:#F2EDE4;cursor:default}' +
  '.bx-b.gold.wait.filling::before{content:"";position:absolute;inset:0;z-index:-1;background:rgba(212,168,72,.42);transform-origin:left center;transform:scaleX(0);animation:bxFill var(--d,3s) linear forwards}' +
  '@keyframes bxFill{to{transform:scaleX(1)}}' +
  '.bx-b.nudge{animation:bxNudge .45s ease}' +
  '@keyframes bxNudge{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}' +
  '.bx-gate{flex:1;text-align:center;font:12px/1.35 "JetBrains Mono",monospace;letter-spacing:.08em;color:#E8BE55;opacity:0;transition:opacity .3s;padding:0 10px}' +
  '.bx-gate.on{opacity:1}' +
  '.bx-mid{margin:auto;width:100%;max-width:640px;padding:28px 22px;text-align:center}' +
  '.bx-serif{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500}' +
  '.bx-script{font-family:"Pinyon Script",cursive;color:#E8BE55;font-weight:400}' +
  '.bx-mono{font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.08em;color:#A8A29A}' +
  '.bx-h{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:clamp(32px,7vw,52px);line-height:1.08;margin:0 0 18px}' +
  '.bx-p{font-size:17px;line-height:1.7;color:#C9C2B8}' +
  /* seal */
  '.sl-thread{width:min(560px,92vw);height:60px;margin:0 auto}' +
  '.sl-thread .draw{stroke-dasharray:900;stroke-dashoffset:900;animation:slDraw 2.4s .3s ease forwards}' +
  '@keyframes slDraw{to{stroke-dashoffset:0}}' +
  '.sl-l{display:inline-block;opacity:0;transform:translateY(10px);animation:slUp .6s ease forwards}' +
  '@keyframes slUp{to{opacity:1;transform:none}}' +
  '.sl-h1{font-size:clamp(30px,7.5vw,48px);font-style:italic;margin:24px 0 0}' +
  '.sl-name{font-size:clamp(70px,20vw,140px);line-height:1.1;margin:4px 0 8px;display:block}' +
  '.sl-seal{width:116px;height:116px;margin:26px auto 10px;display:block;cursor:pointer;background:none;border:0;animation:slBreath 3s ease-in-out infinite;opacity:0;animation:slIn 1s 2.8s ease forwards, slBreath 3s 3.8s ease-in-out infinite}' +
  '.sl-seal svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 18px rgba(232,190,85,.35))}' +
  '@keyframes slIn{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}' +
  '@keyframes slBreath{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}' +
  '.sl-seal.broken{animation:slBreak .9s ease forwards}' +
  '@keyframes slBreak{0%{transform:scale(1);opacity:1}40%{transform:scale(1.18) rotate(-6deg)}100%{transform:scale(1.6) rotate(8deg);opacity:0}}' +
  '.sl-hint{opacity:0;animation:slUp .8s 3.4s ease forwards}' +
  '.spark{position:absolute;width:8px;height:8px;pointer-events:none;color:#E8BE55}' +
  /* reveal */
  '.rv{position:absolute;inset:0;overflow:hidden;background:#050505}' +
  '.rv video,.rv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:rvZoom 18s ease-out forwards;opacity:0;transition:opacity 2.2s ease}' +
  '.rv .show{opacity:1}' +
  '.rv video{transition-duration:1.4s}' +
  '.rv .show.out{opacity:0;transition:opacity .9s ease}' +
  '@keyframes rvZoom{from{transform:scale(1.02)}to{transform:scale(1.1)}}' +
  '.rv::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(5,5,5,.92) 0%,rgba(5,5,5,.15) 45%,rgba(5,5,5,.35) 100%)}' +
  '.rv-t{position:absolute;left:0;right:0;bottom:6%;z-index:2;padding:0 26px;text-align:center}' +
  '.rv-t .big{font-size:clamp(64px,17vw,130px);line-height:1;font-style:italic;opacity:0;animation:slUp 1.4s 2.2s ease forwards}' +
  '.rv-t .small{opacity:0;animation:slUp 1.2s 3.4s ease forwards;max-width:520px;margin:12px auto 0}' +
  /* then-now */
  '.tn{display:flex;gap:18px;justify-content:center;align-items:flex-start;flex-wrap:wrap;margin:10px 0 22px}' +
  '.pol{background:#F4EFE4;padding:10px 10px 0;border-radius:3px;box-shadow:0 18px 40px rgba(0,0,0,.6);width:min(240px,42vw);opacity:0;animation:polIn .9s ease forwards}' +
  '.pol img,.pol video{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;background:#222}' +
  '.pol figcaption{font-family:"Pinyon Script",cursive;color:#2a2116;font-size:22px;text-align:center;padding:6px 4px 10px;line-height:1.1}' +
  '@keyframes polIn{from{opacity:0;transform:translateY(24px) rotate(var(--r,0deg))}to{opacity:1;transform:rotate(var(--r,0deg))}}' +
  /* letter */
  '.lt{width:100%;max-width:640px;padding:22px 18px 40px}' +
  '.paper{background:#F4EFE4;color:#211C15;border-radius:4px;padding:clamp(26px,6vw,48px) clamp(22px,6vw,46px);position:relative;box-shadow:0 30px 60px rgba(0,0,0,.6);transform:rotate(-.4deg)}' +
  '.paper::before{content:"";position:absolute;inset:10px;border:1.5px dashed rgba(140,104,30,.45);border-radius:2px;pointer-events:none}' +
  '.paper p{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(19px,4.6vw,22px);line-height:1.6;margin:0 0 16px;opacity:0;transform:translateY(8px);transition:opacity .9s ease,transform .9s ease}' +
  '.paper p.seen{opacity:1;transform:none}' +
  '.paper .to{font-family:"Pinyon Script",cursive;font-size:34px;color:#8A6516;margin-bottom:12px;opacity:1;transform:none}' +
  '.paper .sign{font-family:"Pinyon Script",cursive;font-size:38px;color:#8A6516;text-align:right;margin-top:10px}' +
  '.paper img{width:100%;border-radius:2px;margin:6px 0 16px}' +
  /* cards */
  '.deck{position:relative;width:min(340px,82vw);height:min(420px,56vh);margin:10px auto 18px}' +
  '.card{position:absolute;inset:0;border-radius:18px;background:#121110;border:1px solid rgba(232,190,85,.35);display:flex;align-items:center;justify-content:center;padding:34px 28px;text-align:center;transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .55s ease;cursor:pointer;box-shadow:0 20px 40px rgba(0,0,0,.5)}' +
  '.card::before{content:"";position:absolute;inset:12px;border:1.5px dashed rgba(232,190,85,.45);border-radius:10px;pointer-events:none}' +
  '.card p{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(23px,5.6vw,28px);line-height:1.35;margin:0;color:#F2EDE4}' +
  '.card .n{position:absolute;top:22px;left:0;right:0;font-family:"JetBrains Mono",monospace;font-size:11px;color:#A8A29A;letter-spacing:.1em}' +
  '.card.gone{transform:translateX(120%) rotate(14deg);opacity:0;pointer-events:none}' +
  /* wall */
  '.wall{columns:2 150px;column-gap:14px;width:100%;max-width:760px;padding:6px 16px 30px}' +
  '.wall .pol{width:100%;margin:0 0 16px;break-inside:avoid;cursor:zoom-in}' +
  '.wall .pol img,.wall .pol video{aspect-ratio:auto}' +
  '.lb{position:fixed;inset:0;z-index:120;background:rgba(5,5,5,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;cursor:zoom-out}' +
  '.lb img,.lb video{max-width:100%;max-height:78vh;border-radius:4px}' +
  /* voice notes */
  '.vn{display:grid;gap:10px;width:min(520px,100%);margin:0 auto;text-align:left}' +
  '.vn-i{display:flex;align-items:center;gap:14px;background:#0F0F10;border:1px solid rgba(242,237,228,.14);border-radius:16px;padding:12px 14px;opacity:0;transform:translateY(8px);animation:slUp .5s ease forwards}' +
  '.vn-p{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:#D4A848;color:#0b0904;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
  '.vn-p.on{background:#F2EDE4}' +
  '.vn-t{flex:1;min-width:0}.vn-t b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:22px;line-height:1.2}' +
  '.vn-t span{display:block;font-size:14px;color:#B3ADA4;margin-top:2px}' +
  '.vn-bar{display:block;height:3px;border-radius:2px;background:rgba(242,237,228,.12);margin-top:8px;overflow:hidden}.vn-bar i{display:block;height:100%;width:0;background:#D4A848}' +
  '.lb p{font-family:"Cormorant Garamond",Georgia,serif;font-size:22px;margin-top:14px;text-align:center}' +
  /* wishes */
  '.ws{list-style:none;padding:0;margin:10px auto 0;max-width:520px;text-align:left}' +
  '.ws li{display:flex;gap:14px;align-items:flex-start;font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(20px,4.8vw,24px);line-height:1.38;margin-bottom:14px;opacity:0;animation:slUp .9s ease forwards}' +
  '.ws svg{width:18px;height:18px;flex:none;margin-top:8px;color:#E8BE55}' +
  /* candle */
  '.cd{width:150px;height:260px;margin:6px auto 8px;position:relative;cursor:pointer}' +
  '.cd svg{width:100%;height:100%;overflow:visible}' +
  '.flame{transform-origin:75px 92px;animation:flick 1.2s ease-in-out infinite alternate}' +
  '@keyframes flick{0%{transform:scale(1,1) rotate(-1deg)}50%{transform:scale(.94,1.06) rotate(1.5deg)}100%{transform:scale(1.03,.97) rotate(-.5deg)}}' +
  '.cd.out .flame,.cd.out .glow{opacity:0;transition:opacity .5s ease}' +
  '.smoke{opacity:0}.cd.out .smoke{animation:smoke 2.4s ease-out forwards}' +
  '@keyframes smoke{0%{opacity:.7;transform:translateY(0)}100%{opacity:0;transform:translateY(-70px) scaleX(1.6)}}' +
  '.meter{width:200px;height:6px;border-radius:3px;background:rgba(242,237,228,.12);margin:8px auto;overflow:hidden}.meter i{display:block;height:100%;width:0;background:#E8BE55;transition:width .1s}' +
  '.confetti{position:fixed;top:-20px;pointer-events:none;z-index:110;animation:fall linear forwards}' +
  '@keyframes fall{to{transform:translateY(110vh) rotate(540deg)}}' +
  '.bx textarea{width:100%;max-width:480px;min-height:110px;background:#121110;color:#F2EDE4;border:1px solid rgba(232,190,85,.35);border-radius:12px;padding:12px;font:17px/1.5 "DM Sans",sans-serif;margin:10px auto;display:block}' +
  '.lastwish{background:rgba(232,190,85,.08);border:1px dashed rgba(232,190,85,.5);border-radius:14px;padding:16px 18px;margin:0 auto 22px;max-width:480px;text-align:left}' +
  /* verse */
  '.vs-q{font-size:clamp(28px,6.8vw,44px);line-height:1.28;font-style:italic;margin:0;opacity:0;animation:slUp 1.2s .3s ease forwards}' +
  '.vs-ref{margin-top:18px;opacity:0;animation:slUp 1s 1s ease forwards}' +
  '.vs-sep{width:64px;height:0;border-top:1.5px dashed rgba(232,190,85,.6);margin:38px auto 28px}' +
  '.vs-pv{font-size:clamp(25px,6vw,34px);color:#E8BE55;font-style:italic;opacity:0;animation:slUp 1.2s 1.8s ease forwards}' +
  '.vs-pn{opacity:0;animation:slUp 1s 2.4s ease forwards;font-size:15px;max-width:440px;margin:10px auto 0}' +
  /* newspaper */
  '.np{background:#EFE9DC;color:#1a1712;border-radius:3px;padding:20px 20px 22px;text-align:left;box-shadow:0 26px 60px rgba(0,0,0,.6);transform:rotate(.6deg);max-width:520px;margin:0 auto}' +
  '.np-h{display:flex;flex-direction:column;align-items:center;border-top:3px double #1a1712;border-bottom:3px double #1a1712;padding:8px 0 6px;margin-bottom:14px}' +
  '.np-name{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(24px,6.4vw,34px);line-height:1.05;text-align:center}' +
  '.np-ed{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.08em;color:#4a4237;text-transform:uppercase}' +
  '.np-hl{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(27px,7vw,38px);line-height:1.04;margin:0 0 8px}' +
  '.np-sub{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:19px;color:#3d362c;margin:0 0 14px}' +
  '.np-fig{margin:0 0 12px}.np-fig img{width:100%;display:block;filter:grayscale(1) contrast(1.08);border:1px solid #1a1712;aspect-ratio:4/5;object-fit:cover;background:#ccc}' +
  '.np-fig figcaption{font-family:"JetBrains Mono",monospace;font-size:11px;color:#4a4237;margin-top:6px}' +
  '.np-body{font-size:15px;line-height:1.6;color:#2a251e;margin:0}' +
  '.np-body::first-letter{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:46px;float:left;line-height:.9;margin:4px 6px 0 0}' +
  /* keepsake */
  '.ks img{width:min(300px,70vw);border-radius:10px;box-shadow:0 20px 50px rgba(0,0,0,.6);display:block;margin:6px auto 18px}' +
  /* top-bar tools, the save sheet */
  '.bx-tool{width:40px;height:40px;border-radius:50%;border:1px solid rgba(242,237,228,.2);color:#F2EDE4;background:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:none}' +
  '.bx-tool svg{width:18px;height:18px}' +
  '.bx-tool.off{opacity:.55}' +
  '.bx-sheet{position:fixed;inset:0;z-index:140;background:rgba(5,5,5,.86);display:flex;align-items:flex-end;justify-content:center;font-family:"DM Sans",system-ui,sans-serif;color:#F2EDE4}' +
  '.bx-sheet .in{width:100%;max-width:520px;max-height:88vh;overflow-y:auto;background:#0F0F10;border:1px solid rgba(242,237,228,.16);border-radius:20px 20px 0 0;padding:20px 20px max(22px,env(safe-area-inset-bottom))}' +
  '.bx-sheet h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:28px;margin:0 0 6px}' +
  '.bx-sheet p{color:#B3ADA4;font-size:14px;margin:0 0 14px;line-height:1.5}' +
  '.bx-sheet .opts{display:grid;gap:10px;margin-bottom:14px}' +
  '.bx-sheet label.pg{display:flex;gap:12px;align-items:center;background:#121214;border:1px solid rgba(242,237,228,.12);border-radius:12px;padding:10px 12px;font-size:15px;cursor:pointer}' +
  '.bx-sheet label.pg input{width:20px;height:20px;accent-color:#D4A848;flex:none}' +
  '.bx-sheet label.pg span{color:#959087;font-family:"JetBrains Mono",monospace;font-size:11px;margin-left:auto}' +
  '.bx-sheet .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}' +
  '.bx-sheet .bar{height:6px;border-radius:3px;background:rgba(242,237,228,.12);overflow:hidden;margin:6px 0 14px}.bx-sheet .bar i{display:block;height:100%;width:0;background:#D4A848;transition:width .3s}' +
  '.bx-sheet .thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:8px;margin-bottom:16px}' +
  '.bx-sheet .thumbs img{width:100%;height:110px;object-fit:cover;object-position:top;border-radius:8px;border:1px solid rgba(242,237,228,.14);background:#050505}' +
  '.bx-sheet .link{background:none;border:0;color:#959087;text-decoration:underline;font:13px "DM Sans",sans-serif;cursor:pointer;padding:6px 0}' +
  /* pages drawn off-screen for pictures: no motion, everything visible, nothing to tap */
  '.bx-snap{position:fixed;left:-40000px;top:0;z-index:-1;background:#050505;color:#F2EDE4;font-family:"DM Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding:36px 0 26px;display:flex;flex-direction:column;align-items:center}' +
  '.bx-snap *{box-sizing:border-box}' +
  '.bx-snap *,.bx-snap *::before,.bx-snap *::after{animation-delay:0s!important;animation-duration:1ms!important;animation-iteration-count:1!important;transition:none!important}' +
  '.bx-snap .paper p{opacity:1;transform:none}' +
  '.bx-snap .paper{transform:none}' +
  '.bx-snap .rv{position:relative;inset:auto;width:100%;height:var(--rvh,760px)}' +
  '.bx-snap .deck{height:auto;width:100%;max-width:400px;display:flex;flex-direction:column-reverse;gap:14px;margin:10px auto 6px}' +
  '.bx-snap .card{position:relative;inset:auto;min-height:200px;transform:none!important;opacity:1!important;box-shadow:none}' +
  '.bx-snap .bx-b,.bx-snap .sl-hint,.bx-snap textarea,.bx-snap .meter,.bx-snap .after,.bx-snap [aria-live],.bx-snap .vn-bar{display:none!important}' +
  '.bx-snap .bx-mid{margin:0 auto}' +
  '.bx-snap .bx-foot{margin-top:22px;font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.12em;color:#7d776f;text-align:center;text-transform:uppercase}' +
  '@media (prefers-reduced-motion:reduce){.bx *{animation-duration:.01ms!important;animation-delay:0s!important;transition-duration:.01ms!important}}';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ICON_SAVE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 17v3h16v-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_SND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var ICON_MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1L12.4 7.6L19 10L12.4 12.4L10 19L7.6 12.4L1 10L7.6 7.6Z" fill="currentColor"/></svg>';
  function sealSvg() { return window.LM ? LM.logoSvg('seal', 'onyx') : ''; }

  function burst(host, x, y, n) {
    for (var i = 0; i < (n || 26); i++) {
      var s = el('span', 'spark', STAR); host.appendChild(s);
      var a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 160, sz = 6 + Math.random() * 10;
      s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.width = s.style.height = sz + 'px';
      s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(' + (Math.cos(a) * d - sz / 2) + 'px,' + (Math.sin(a) * d - sz / 2) + 'px) scale(.3) rotate(' + (Math.random() * 360) + 'deg)', opacity: 0 }], { duration: 900 + Math.random() * 600, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
      setTimeout(function (s) { s.remove(); }.bind(null, s), 1700);
    }
  }
  function confetti(n) {
    var cols = ['#E8BE55', '#C8442F', '#3F9A5E', '#E07B30', '#F2EDE4'];
    for (var i = 0; i < (n || 70); i++) {
      var c = el('span', 'confetti', Math.random() < 0.4 ? STAR : '');
      var w = 6 + Math.random() * 8;
      c.style.left = Math.random() * 100 + 'vw'; c.style.width = w + 'px'; c.style.height = (c.innerHTML ? w : w * 0.35) + 'px';
      c.style.color = cols[i % cols.length]; if (!c.innerHTML) c.style.background = cols[i % cols.length];
      c.style.animationDuration = (2.6 + Math.random() * 2.8) + 's'; c.style.animationDelay = (Math.random() * 0.8) + 's';
      document.body.appendChild(c); setTimeout(function (c) { c.remove(); }.bind(null, c), 6500);
    }
  }

  var CH = {
    seal: function (c, ctx) {
      var name = c.name || 'Lovette', line = c.line || 'Happy birthday,';
      var letters = name.split('').map(function (ch, i) { return '<span class="sl-l" style="animation-delay:' + (1.2 + i * 0.09).toFixed(2) + 's">' + esc(ch) + '</span>'; }).join('');
      var w = el('div', 'bx-mid');
      w.innerHTML = '<svg class="sl-thread" viewBox="0 0 560 60" aria-hidden="true"><defs><mask id="slm"><path class="draw" d="M10 30 C 110 0, 190 60, 280 30 S 450 0, 550 30" stroke="#fff" stroke-width="6" fill="none"/></mask></defs><path d="M10 30 C 110 0, 190 60, 280 30 S 450 0, 550 30" stroke="#E8BE55" stroke-width="2" stroke-dasharray="10 8" stroke-linecap="round" fill="none" mask="url(#slm)"/><circle cx="10" cy="30" r="3.5" fill="#E8BE55"/></svg>' +
        '<p class="bx-serif sl-h1"><span class="sl-l" style="animation-delay:.6s">' + esc(line) + '</span></p><h2 class="bx-script sl-name" aria-label="' + esc(name) + '">' + letters + '</h2>' +
        '<button class="sl-seal" aria-label="Break the seal">' + sealSvg() + '</button><p class="bx-mono sl-hint">' + esc(c.hint || 'TAP THE SEAL') + '</p>';
      var b = w.querySelector('.sl-seal');
      b.onclick = function () {
        if (b.classList.contains('broken')) return;
        if (ctx.startSound) ctx.startSound();
        var r = b.getBoundingClientRect(); b.classList.add('broken'); burst(ctx.root, r.left + r.width / 2, r.top + r.height / 2, 34);
        setTimeout(ctx.next, 950);
      };
      ctx.hideNext = true;
      return w;
    },
    reveal: function (c, ctx) {
      var w = el('div', 'rv');
      var t = el('div', 'rv-t', '<div class="bx-serif big">' + esc(c.big || '') + '</div><p class="bx-p small">' + esc(c.small || '') + '</p>');
      w.appendChild(t);
      /* Photo and video never show together. If the video is ready quickly, only the video shows.
         If it's slow (or the phone won't autoplay), the photo shows; when the video does start,
         the photo fades out to black first and the video fades in after it. */
      if (ctx.snap) {
        if (c.poster) ctx.asset(c.poster).then(function (u) { var im = el('img'); im.alt = ''; im.className = 'show'; im.src = u; w.insertBefore(im, w.firstChild); });
        else if (c.video) ctx.asset(c.video).then(function (u) { var v = el('video'); v.className = 'show'; v.muted = true; v.setAttribute('playsinline', ''); v.src = u; w.insertBefore(v, w.firstChild); });
        return w;
      }
      var img = null, vid = null, posterAsked = false, swapped = false;
      function showPoster() {
        if (posterAsked || swapped || !c.poster) return; posterAsked = true;
        ctx.asset(c.poster).then(function (u) {
          if (swapped) return;
          img = el('img'); img.alt = ''; img.src = u; w.insertBefore(img, w.firstChild);
          requestAnimationFrame(function () { img.classList.add('show'); img.at = Date.now(); });
        }).catch(function () { });
      }
      function showVideo() {
        if (swapped) return; swapped = true;
        if (img && img.at) {
          var wait = Math.max(0, 1600 - (Date.now() - img.at));
          setTimeout(function () {
            img.classList.add('out');
            setTimeout(function () { try { vid.currentTime = 0; } catch (e) { } vid.classList.add('show'); setTimeout(function () { if (img) img.remove(); }, 200); }, 950);
          }, wait);
        } else { if (img) img.remove(); vid.classList.add('show'); }
      }
      if (!c.video) { showPoster(); return w; }
      var fallback = setTimeout(showPoster, 1500);
      ctx.asset(c.video).then(function (u) {
        vid = el('video'); vid.muted = true; vid.loop = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.setAttribute('muted', ''); vid.autoplay = true;
        vid.addEventListener('playing', function () { clearTimeout(fallback); showVideo(); }, { once: true });
        vid.src = u; w.insertBefore(vid, t);
        var p = vid.play(); if (p && p.catch) p.catch(function () { clearTimeout(fallback); showPoster(); });
      }).catch(function () { clearTimeout(fallback); showPoster(); });
      return w;
    },
    thennow: function (c, ctx) {
      var w = el('div', 'bx-mid');
      w.innerHTML = '<h2 class="bx-h">' + esc(c.title || '') + '</h2><div class="tn"></div><p class="bx-p">' + esc(c.line || '') + '</p>';
      var tn = w.querySelector('.tn');
      [[c.then, c.thenLabel, '-3deg', 0.2], [c.now, c.nowLabel, '2.5deg', 0.8]].forEach(function (p) {
        var f = el('figure', 'pol'); f.style.setProperty('--r', p[2]); f.style.animationDelay = p[3] + 's';
        f.innerHTML = '<img alt=""><figcaption>' + esc(p[1] || '') + '</figcaption>'; tn.appendChild(f);
        ctx.asset(p[0]).then(function (u) { f.querySelector('img').src = u; });
      });
      return w;
    },
    letter: function (c, ctx) {
      var w = el('div', 'lt');
      var paper = el('div', 'paper');
      paper.innerHTML = (c.to ? '<p class="to">' + esc(c.to) + '</p>' : '') +
        (c.image ? '<img alt="Handwritten letter">' : '') +
        (c.paras || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
        (c.sign ? '<p class="sign seen">' + esc(c.sign) + '</p>' : '');
      w.appendChild(paper);
      if (c.image) ctx.asset(c.image).then(function (u) { paper.querySelector('img').src = u; });
      setTimeout(function () {
        var ps = paper.querySelectorAll('p:not(.to)');
        if (!('IntersectionObserver' in window)) { [].forEach.call(ps, function (p) { p.classList.add('seen'); }); return; }
        var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target); if (x.target === last) setTimeout(release, 1500); } }); }, { root: ctx.scroller, threshold: 0.2 });
        [].forEach.call(ps, function (p) { io.observe(p); });
      }, 300);
      var release = ctx.hold('READ TO THE END OF THE LETTER FIRST'), last = null;
      setTimeout(function () { var all = paper.querySelectorAll('p'); last = all[all.length - 1]; if (!last || !('IntersectionObserver' in window)) release(); }, 250);
      return w;
    },
    cards: function (c, ctx) {
      var w = el('div', 'bx-mid');
      var list = c.cards || [];
      w.innerHTML = '<h2 class="bx-h">' + esc(c.title || '') + '</h2><div class="deck"></div><p class="bx-mono" aria-live="polite">TAP THE CARD</p>';
      var deck = w.querySelector('.deck'), hint = w.querySelector('.bx-mono'), i = 0, release = ctx.hold('TAP THROUGH ALL THE CARDS FIRST');
      list.slice().reverse().forEach(function (t, k) {
        var idx = list.length - 1 - k, d = el('div', 'card', '<span class="n">' + (idx + 1) + ' / ' + list.length + '</span><p>' + esc(t) + '</p>');
        var off = Math.min(idx, 3); d.style.transform = 'translateY(' + (off * 8) + 'px) scale(' + (1 - off * 0.03) + ')'; d.dataset.i = idx;
        d.setAttribute('role', 'button'); d.tabIndex = idx === 0 ? 0 : -1;
        deck.appendChild(d);
      });
      function advance() {
        var cards = deck.querySelectorAll('.card');
        var top = [].filter.call(cards, function (x) { return +x.dataset.i === i; })[0];
        if (!top) return;
        top.classList.add('gone'); i++;
        [].forEach.call(cards, function (x) { var k = +x.dataset.i - i; if (k >= 0) { var off = Math.min(k, 3); x.style.transform = 'translateY(' + (off * 8) + 'px) scale(' + (1 - off * 0.03) + ')'; x.tabIndex = k === 0 ? 0 : -1; } });
        if (i >= list.length) { release(); hint.textContent = 'THAT’S ALL OF THEM, FOR NOW'; var again = el('button', 'bx-b', 'Read them again'); again.style.marginTop = '12px'; again.onclick = function () { i = 0; [].forEach.call(cards, function (x) { x.classList.remove('gone'); var k = +x.dataset.i, off = Math.min(k, 3); x.style.transform = 'translateY(' + (off * 8) + 'px) scale(' + (1 - off * 0.03) + ')'; }); hint.textContent = 'TAP THE CARD'; again.remove(); }; w.appendChild(again); }
        else hint.textContent = (list.length - i) + ' MORE';
      }
      deck.onclick = advance;
      deck.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); } };
      return w;
    },
    wall: function (c, ctx) {
      var w = el('div', 'bx-mid'); w.style.maxWidth = '800px';
      w.innerHTML = '<h2 class="bx-h">' + esc(c.title || '') + '</h2>' + (c.line ? '<p class="bx-p" style="margin-bottom:18px">' + esc(c.line) + '</p>' : '');
      var g = el('div', 'wall'); w.appendChild(g);
      (c.items || []).forEach(function (it, k) {
        var f = el('figure', 'pol'); f.style.setProperty('--r', ((k * 37) % 7 - 3) + 'deg'); f.style.animationDelay = (0.08 * k) + 's';
        f.innerHTML = (it.video ? '<video muted loop playsinline autoplay></video>' : '<img alt="">') + (it.caption ? '<figcaption>' + esc(it.caption) + '</figcaption>' : '<figcaption>&nbsp;</figcaption>');
        g.appendChild(f);
        ctx.asset(it.id).then(function (u) {
          var m = f.querySelector('img,video'); m.src = u;
          if (it.video) { m.muted = true; var p = m.play(); if (p && p.catch) p.catch(function () { }); }
        });
        f.onclick = function () {
          var src = f.querySelector('img,video').src; if (!src) return;
          var lb = el('div', 'lb', (it.video ? '<video src="' + src + '" muted loop playsinline autoplay></video>' : '<img src="' + src + '" alt="">') + (it.caption ? '<p>' + esc(it.caption) + '</p>' : ''));
          lb.onclick = function () { lb.remove(); }; ctx.root.appendChild(lb);
          var v = lb.querySelector('video'); if (v) { v.muted = true; v.play().catch(function () { }); }
        };
      });
      return w;
    },
    wishes: function (c) {
      var w = el('div', 'bx-mid');
      w.innerHTML = '<h2 class="bx-h">' + esc(c.title || '') + '</h2><ul class="ws">' + (c.items || []).map(function (t, i) { return '<li style="animation-delay:' + (0.5 + i * 0.7).toFixed(1) + 's">' + STAR + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>';
      return w;
    },
    candle: function (c, ctx) {
      var w = el('div', 'bx-mid');
      var last = ctx.opts.lastWish ? '<div class="lastwish"><p class="bx-mono" style="margin-bottom:8px">LAST BIRTHDAY, YOU WISHED</p><p class="bx-serif" style="font-size:22px;line-height:1.4">' + esc(ctx.opts.lastWish) + '</p></div>' : '';
      w.innerHTML = last + '<h2 class="bx-h">' + esc(c.title || 'Make a wish.') + '</h2><p class="bx-p" id="cdTip">' + esc(c.prompt || 'Close your eyes, make your wish, then blow out the candle.') + '</p>' +
        '<div class="cd" role="button" tabindex="0" aria-label="Candle. Tap the flame to blow it out."><svg viewBox="0 0 150 260" aria-hidden="true">' +
        '<circle class="glow" cx="75" cy="70" r="46" fill="#E8BE55" opacity=".12"/><circle class="glow" cx="75" cy="70" r="26" fill="#E8BE55" opacity=".14"/>' +
        '<g class="flame"><path d="M75 30 C 92 52, 92 76, 75 90 C 58 76, 58 52, 75 30 Z" fill="#E2B33C"/><path d="M75 52 C 83 63, 83 76, 75 84 C 67 76, 67 63, 75 52 Z" fill="#E07B30"/></g>' +
        '<path class="smoke" d="M75 90 C 68 74, 84 66, 74 50 C 66 38, 80 30, 74 18" stroke="#888" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<line x1="75" y1="90" x2="75" y2="102" stroke="#F2EDE4" stroke-width="2"/>' +
        '<rect x="52" y="102" width="46" height="140" rx="5" fill="#F2EDE4"/><path d="M52 130 L98 118 M52 160 L98 148 M52 190 L98 178 M52 220 L98 208" stroke="#C8442F" stroke-width="6" opacity=".85"/>' +
        '<ellipse cx="75" cy="244" rx="52" ry="8" fill="#E8BE55" opacity=".25"/></svg></div>' +
        '<div class="meter" hidden><i></i></div><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="bx-b gold" data-mic>Blow into the mic</button><button class="bx-b" data-tap>Tap the flame instead</button></div><div class="after"></div>';
      var cd = w.querySelector('.cd'), meter = w.querySelector('.meter'), fill = meter.querySelector('i'), done = false, stream = null, raf = 0;
      function out() {
        if (done) return; done = true; cd.classList.add('out'); setTimeout(releaseCandle, 1200);
        if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); cancelAnimationFrame(raf); meter.hidden = true;
        w.querySelector('[data-mic]').remove(); w.querySelector('[data-tap]').remove();
        setTimeout(function () { confetti(90); }, 400);
        w.querySelector('#cdTip').textContent = c.done || 'Wish made. Happy birthday.';
        var a = w.querySelector('.after');
        if (ctx.opts.onWish) {
          a.innerHTML = '<p class="bx-p" style="margin-top:18px">' + esc(c.futurePrompt || 'Want to tell your future self what you wished for? It’s sealed. Only you can read it, on your next birthday.') + '</p><textarea aria-label="Your wish" placeholder="Dear me, next year…"></textarea><button class="bx-b gold" data-save>Seal it</button><p class="bx-mono" data-ok style="margin-top:10px"></p>';
          a.querySelector('[data-save]').onclick = function () {
            var t = a.querySelector('textarea').value.trim(); if (!t) { a.querySelector('[data-ok]').textContent = 'WRITE SOMETHING FIRST, OR JUST TAP NEXT'; return; }
            var btn = this; btn.disabled = true;
            Promise.resolve(ctx.opts.onWish(t)).then(function (msg) { a.querySelector('[data-ok]').textContent = msg || 'SEALED. SEE YOU NEXT YEAR.'; a.querySelector('textarea').disabled = true; })
              .catch(function () { btn.disabled = false; a.querySelector('[data-ok]').textContent = 'COULDN’T SAVE IT. TRY AGAIN.'; });
          };
        }
      }
      var releaseCandle = ctx.hold('BLOW OUT THE CANDLE FIRST');
      cd.onclick = out; cd.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); out(); } };
      w.querySelector('[data-tap]').onclick = out;
      w.querySelector('[data-mic]').onclick = function () {
        var btn = this;
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { btn.textContent = 'No mic here. Tap the flame'; btn.disabled = true; return; }
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
          stream = s; btn.textContent = 'Blow now…'; btn.disabled = true; meter.hidden = false;
          var AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), src = ac.createMediaStreamSource(s), an = ac.createAnalyser(); an.fftSize = 512; src.connect(an);
          var buf = new Uint8Array(an.fftSize), hot = 0;
          (function loop() {
            an.getByteTimeDomainData(buf); var sum = 0; for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
            var rms = Math.sqrt(sum / buf.length); fill.style.width = Math.min(100, rms * 400) + '%';
            hot = rms > 0.16 ? hot + 1 : Math.max(0, hot - 1);
            if (hot > 12) { ac.close(); out(); return; }
            raf = requestAnimationFrame(loop);
          })();
        }).catch(function () { btn.textContent = 'Mic is off. Tap the flame'; btn.disabled = true; });
      };
      ctx.cleanup = function () { if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); cancelAnimationFrame(raf); };
      return w;
    },
    voices: function (c, ctx) {
      var w = el('div', 'bx-mid');
      w.innerHTML = '<h2 class="bx-h">' + esc(c.title || 'Voices for you') + '</h2>' + (c.line ? '<p class="bx-p" style="margin-bottom:18px">' + esc(c.line) + '</p>' : '');
      var list = el('div', 'vn'), all = []; w.appendChild(list);
      (c.items || []).forEach(function (it, k) {
        var row = el('div', 'vn-i', '<button class="vn-p" aria-label="Play ' + esc(it.name || 'voice note') + '">▶</button><div class="vn-t"><b>' + esc(it.name || '') + '</b>' + (it.caption ? '<span>' + esc(it.caption) + '</span>' : '') + '<i class="vn-bar"><i></i></i></div>');
        row.style.animationDelay = (0.15 * k) + 's'; list.appendChild(row);
        var au = new Audio(), btn = row.querySelector('.vn-p'), bar = row.querySelector('.vn-bar i'); au.preload = 'auto'; all.push(au);
        function set(on) { btn.textContent = on ? '❚❚' : '▶'; btn.classList.toggle('on', on); btn.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + (it.name || 'voice note')); }
        ctx.asset(it.id).then(function (u) { au.src = u; }).catch(function () { btn.disabled = true; });
        au.ontimeupdate = function () { if (au.duration) bar.style.width = (au.currentTime / au.duration * 100) + '%'; };
        au.onended = function () { set(false); bar.style.width = '100%'; };
        au.onpause = function () { set(false); }; au.onplay = function () { set(true); };
        btn.onclick = function () {
          if (!au.src) return;
          if (au.paused) { all.forEach(function (o) { if (o !== au) o.pause(); }); if (au.ended) au.currentTime = 0; var p = au.play(); if (p && p.catch) p.catch(function () { }); }
          else au.pause();
        };
      });
      ctx.cleanup = function () { all.forEach(function (a) { a.pause(); }); };
      return w;
    },
    verse: function (c) {
      var w = el('div', 'bx-mid');
      w.innerHTML = '<p class="bx-mono" style="margin-bottom:26px">' + esc(c.kicker || 'A VERSE FOR THIS YEAR') + '</p><blockquote class="bx-serif vs-q">' + esc(c.text) + '</blockquote>' +
        '<p class="bx-mono vs-ref">' + esc(c.ref) + '</p>' +
        (c.proverb ? '<div class="vs-sep" aria-hidden="true"></div><p class="bx-serif vs-pv" lang="fr">' + esc(c.proverb) + '</p><p class="bx-p vs-pn">' + esc(c.proverbNote || '') + '</p>' : '');
      return w;
    },
    secret: function (c, ctx) {
      var w = el('div', 'bx-mid');
      w.innerHTML = '<article class="np"><header class="np-h"><span class="np-ed">' + esc(c.edition || '') + '</span><b class="np-name">' + esc(c.paper || '') + '</b><span class="np-ed">' + esc(c.date || '') + '</span></header>' +
        '<h2 class="np-hl">' + esc(c.headline || '') + '</h2><p class="np-sub">' + esc(c.sub || '') + '</p>' +
        '<figure class="np-fig"><img alt="' + esc(c.alt || '') + '"><figcaption>' + esc(c.caption || '') + '</figcaption></figure><p class="np-body">' + esc(c.body || '') + '</p></article>' +
        (c.line ? '<p class="bx-p" style="margin-top:24px">' + esc(c.line) + '</p>' : '');
      ctx.asset(c.photo).then(function (u) { w.querySelector('.np-fig img').src = u; });
      return w;
    },
    keepsake: function (c, ctx) {
      var w = el('div', 'bx-mid ks');
      w.innerHTML = '<h2 class="bx-h">' + esc(c.title || 'Something to keep') + '</h2><img alt="Your birthday card"><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="bx-b gold" download="birthday-' + (ctx.man.year || '') + '.jpg" style="text-decoration:none">Save to your phone</a></div><p class="bx-mono" style="margin-top:12px">' + esc(c.note || 'MADE TO FIT A PHONE SCREEN') + '</p>';
      var img = w.querySelector('img'), a = w.querySelector('a');
      ctx.asset(c.photo).then(function (u) { return makeCard(u, c, ctx.man); }).then(function (blobUrl) { img.src = blobUrl; a.href = blobUrl; }).catch(function () { a.remove(); });
      return w;
    },
    end: function (c, ctx) {
      var w = el('div', 'bx-mid');
      w.innerHTML = '<p class="bx-script" style="font-size:clamp(54px,14vw,96px);line-height:1.1">' + esc(c.big || 'Happy birthday') + '</p><p class="bx-serif" style="font-size:26px;font-style:italic;margin:8px 0 22px">' + esc(c.line || '') + '</p>' +
        '<p class="bx-p" style="margin-bottom:24px">' + esc(c.note || 'This letter stays in your studio, under Library. Open it whenever you like.') + '</p><button class="bx-b gold" data-close>Close</button>';
      w.querySelector('[data-close]').onclick = ctx.close;
      ctx.hideNext = true;
      return w;
    }
  };

  function makeCard(photoUrl, c, man) {
    var W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d');
    var fonts = ['48px "Pinyon Script"', 'italic 500 48px "Cormorant Garamond"', '500 30px "JetBrains Mono"'];
    var ready = document.fonts && document.fonts.load ? Promise.all(fonts.map(function (f) { return document.fonts.load(f); })) : Promise.resolve();
    return ready.then(function () {
      return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = photoUrl; });
    }).then(function (im) {
      g.fillStyle = '#050505'; g.fillRect(0, 0, W, H);
      /* photo in an arch */
      var px = 140, py = 170, pw = W - 280, ph = 1000;
      g.save(); g.beginPath(); g.moveTo(px, py + pw / 2); g.arc(px + pw / 2, py + pw / 2, pw / 2, Math.PI, 0); g.lineTo(px + pw, py + ph); g.lineTo(px, py + ph); g.closePath(); g.clip();
      var s = Math.max(pw / im.width, ph / im.height); g.drawImage(im, px + (pw - im.width * s) / 2, py + (ph - im.height * s) / 3, im.width * s, im.height * s);
      var grd = g.createLinearGradient(0, py + ph - 260, 0, py + ph); grd.addColorStop(0, 'rgba(5,5,5,0)'); grd.addColorStop(1, 'rgba(5,5,5,.85)'); g.fillStyle = grd; g.fillRect(px, py + ph - 260, pw, 260);
      g.restore();
      /* stitched arch outline */
      g.strokeStyle = '#E8BE55'; g.lineWidth = 4; g.setLineDash([22, 16]); g.lineCap = 'round';
      var o = 28; g.beginPath(); g.moveTo(px - o, py + pw / 2); g.arc(px + pw / 2, py + pw / 2, pw / 2 + o, Math.PI, 0); g.lineTo(px + pw + o, py + ph + o); g.lineTo(px - o, py + ph + o); g.closePath(); g.stroke(); g.setLineDash([]);
      g.textAlign = 'center';
      g.fillStyle = '#E8BE55'; g.font = '150px "Pinyon Script"'; g.fillText(c.big || 'Happy birthday', W / 2, 1390);
      g.fillStyle = '#F2EDE4'; g.font = 'italic 500 64px "Cormorant Garamond"'; g.fillText(c.name || 'Lovette', W / 2, 1480);
      /* the line, wrapped */
      g.fillStyle = '#C9C2B8'; g.font = 'italic 500 46px "Cormorant Garamond"';
      var words = (c.line || '').split(' '), lines = [], cur = '';
      words.forEach(function (wd) { var t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > W - 260) { lines.push(cur); cur = wd; } else cur = t; }); if (cur) lines.push(cur);
      lines.slice(0, 3).forEach(function (l, i) { g.fillText(l, W / 2, 1590 + i * 60); });
      g.fillStyle = '#A8A29A'; g.font = '500 30px "JetBrains Mono"'; g.fillText(c.date || '', W / 2, 1810);
      return new Promise(function (res) { cv.toBlob(function (b) { res(URL.createObjectURL(b)); }, 'image/jpeg', 0.9); });
    });
  }

  function play(root, man, asset, opts) {
    opts = opts || {};
    if (!document.getElementById('bx-css')) { var st = document.createElement('style'); st.id = 'bx-css'; st.textContent = CSS; document.head.appendChild(st); }
    var chapters = (man.chapters || []).filter(function (c) { return CH[c.type]; });
    var box = el('div', 'bx'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Your birthday letter');
    box.innerHTML = '<div class="bx-top"><div class="bx-prog">' + chapters.map(function () { return '<i></i>'; }).join('') + '</div><button class="bx-tool" data-snd hidden aria-label="Sound off"></button><button class="bx-tool" data-pics aria-label="Save pages as pictures">' + ICON_SAVE + '</button><button class="bx-x" aria-label="Close">✕</button></div><div class="bx-stage"></div><div class="bx-nav"><button class="bx-b" data-back>Back</button><span class="bx-gate" aria-live="polite"></span><button class="bx-b gold" data-next>Next</button></div>';
    root.appendChild(box);
    document.documentElement.style.overflow = 'hidden';
    var stage = box.querySelector('.bx-stage'), prog = box.querySelectorAll('.bx-prog i'), back = box.querySelector('[data-back]'), nextB = box.querySelector('[data-next]');
    var i = -1, cur = null, ctx = null, gateEl = box.querySelector('.bx-gate');
    /* Guards so nothing gets skipped by accident:
       - taps right after a page change are ignored (no double-skips)
       - on a first visit, Next fills up over a short reading time before it works
       - some pages hold Next until she's done them (letter, cards, candle)
       Pages she's already seen, and replays after the end, are never held. */
    var busy = false, visited = {}, holds = [], timeOk = true, free = false, timer = null, gateT = null;
    /* ---- optional sound (only when the letter has some): music for the whole letter, a sound per page, silent pages ---- */
    var hasSound = !!man.music || chapters.some(function (c) { return !!c.sound; });
    var music = null, fx = null, soundOn = true, started = false, fade = null;
    try { soundOn = sessionStorage.getItem('bx-sound') !== 'off'; } catch (e) { }
    var sndB = box.querySelector('[data-snd]');
    if (hasSound) {
      sndB.hidden = false;
      music = new Audio(); music.loop = true; music.preload = 'auto'; music.volume = 0;
      fx = new Audio(); fx.preload = 'auto';
      if (man.music) asset(man.music).then(function (u) { music.src = u; }).catch(function () { });
      fx.onended = function () { duck(); };
    }
    function drawSnd() { if (!hasSound) return; sndB.innerHTML = soundOn ? ICON_SND : ICON_MUTE; sndB.classList.toggle('off', !soundOn); sndB.setAttribute('aria-label', soundOn ? 'Turn sound off' : 'Turn sound on'); }
    function want() {
      var c = chapters[i] || {}; if (!soundOn || !man.music) return 0;
      if (c.quiet || c.type === 'voices' || c.type === 'candle') return 0;
      if (fx && !fx.paused && fx.src) return 0.15;
      return 0.55;
    }
    function duck() {
      if (!music || !started) return;
      var to = want(); clearInterval(fade);
      if (to > 0 && music.paused && music.src) { var p = music.play(); if (p && p.catch) p.catch(function () { }); }
      fade = setInterval(function () {
        var v = music.volume, d = to - v;
        if (Math.abs(d) < 0.04) { music.volume = to; clearInterval(fade); if (to === 0) music.pause(); return; }
        music.volume = Math.max(0, Math.min(1, v + (d > 0 ? 0.04 : -0.06)));
      }, 60);
    }
    function startSound() {
      if (!hasSound || started) return; started = true;
      /* unlock both players inside her tap, so later pages may play */
      if (music.src && soundOn) { var p = music.play(); if (p && p.catch) p.catch(function () { }); }
      fx.src = SILENT; var q = fx.play(); if (q && q.catch) q.catch(function () { });
    }
    function pageSound(c) {
      if (!fx) return;
      fx.pause();
      if (c.sound && soundOn && started) {
        asset(c.sound).then(function (u) { if (chapters[i] !== c) return; fx.src = u; fx.currentTime = 0; var p = fx.play(); if (p && p.catch) p.catch(function () { }); duck(); }).catch(function () { });
      }
      duck();
    }
    box.bxAudio = { music: music, fx: fx };
    if (hasSound) { drawSnd(); sndB.onclick = function () { soundOn = !soundOn; try { sessionStorage.setItem('bx-sound', soundOn ? 'on' : 'off'); } catch (e) { } drawSnd(); if (!soundOn && fx) fx.pause(); if (soundOn) startSound(); duck(); }; }
    box.querySelector('[data-pics]').onclick = function () { savePages(man, asset, { current: i, year: man.year, lastWish: opts.lastWish }); };
    var IDS = { type: 1, poster: 1, video: 1, then: 1, now: 1, photo: 1, image: 1, id: 1 };
    function words(c) {
      var n = 0;
      Object.keys(c).forEach(function (k) { if (IDS[k]) return; var v = c[k]; if (typeof v === 'string') n += v.split(/\s+/).length; else if (Array.isArray(v)) v.forEach(function (x) { if (typeof x === 'string') n += x.split(/\s+/).length; else if (x && x.caption) n += String(x.caption).split(/\s+/).length; }); });
      return n;
    }
    function dwell(c) {
      var ms = Math.min(8000, Math.max(2500, 2500 + words(c) * 100));
      if (c.type === 'reveal') ms = Math.max(ms, 4500);
      if (c.type === 'cards' || c.type === 'candle') ms = 1500;
      return ms;
    }
    function pending() { return holds.filter(function (h) { return !h.done; }); }
    function locked() { return !free && (!timeOk || pending().length > 0); }
    function refresh() {
      var l = locked();
      nextB.classList.toggle('wait', l); nextB.classList.toggle('filling', l && !timeOk);
      nextB.setAttribute('aria-disabled', l ? 'true' : 'false');
      if (!l) { gateEl.classList.remove('on'); }
    }
    function nudge() {
      var p = pending(); gateEl.textContent = p.length ? p[0].msg : 'TAKE YOUR TIME WITH THIS ONE';
      gateEl.classList.add('on'); nextB.classList.remove('nudge'); void nextB.offsetWidth; nextB.classList.add('nudge');
      clearTimeout(gateT); gateT = setTimeout(function () { gateEl.classList.remove('on'); }, 2600);
    }
    function tryNext() { startSound(); if (busy) return; if (locked()) { nudge(); return; } go(i + 1); }
    function close() {
      if (ctx && ctx.cleanup) ctx.cleanup();
      clearTimeout(timer); clearTimeout(gateT); clearInterval(fade);
      if (music) { music.pause(); music.src = ''; } if (fx) { fx.pause(); fx.src = ''; }
      box.remove(); document.documentElement.style.overflow = ''; document.removeEventListener('keydown', key);
      if (opts.onClose) opts.onClose();
    }
    function go(n) {
      if (busy || n < 0 || n >= chapters.length) return;
      busy = true; setTimeout(function () { busy = false; }, 800);
      if (ctx && ctx.cleanup) ctx.cleanup();
      var old = cur; i = n;
      var ch = el('div', 'bx-ch');
      holds = []; clearTimeout(timer); clearTimeout(gateT); gateEl.classList.remove('on');
      free = !!opts.free || !!visited[n]; visited[n] = true;
      ctx = { root: box, man: man, asset: asset, opts: opts, next: function () { if (n === i) go(i + 1); }, close: close, scroller: ch, hideNext: false, startSound: startSound,
        hold: function (msg) { var h = { msg: msg || 'TAKE YOUR TIME WITH THIS ONE', done: false }; holds.push(h); refresh(); return function () { if (h.done) return; h.done = true; refresh(); }; } };
      ch.appendChild(CH[chapters[n].type](chapters[n], ctx));
      /* a page taller than the screen holds Next until she has scrolled to the bottom */
      if (!free) setTimeout(function () {
        if (i !== n || ch.scrollHeight <= ch.clientHeight + 60) return;
        var rel = ctx.hold('SCROLL DOWN, THERE’S MORE');
        function onScroll() { if (ch.scrollTop + ch.clientHeight >= ch.scrollHeight - 24) { ch.removeEventListener('scroll', onScroll); rel(); } }
        ch.addEventListener('scroll', onScroll, { passive: true });
      }, 900);
      if (!free) { var ms = dwell(chapters[n]); timeOk = false; nextB.style.setProperty('--d', ms + 'ms'); nextB.classList.remove('filling'); void nextB.offsetWidth; timer = setTimeout(function () { timeOk = true; refresh(); }, ms); }
      else timeOk = true;
      refresh();
      if (n === chapters.length - 1 && opts.onFinish) opts.onFinish();
      pageSound(chapters[n]);
      stage.appendChild(ch);
      requestAnimationFrame(function () { requestAnimationFrame(function () { ch.classList.add('in'); }); });
      if (old) { old.classList.remove('in'); setTimeout(function () { old.remove(); }, 700); }
      [].forEach.call(prog, function (p, k) { p.classList.toggle('on', k <= n); });
      back.disabled = n === 0; back.style.visibility = n === 0 ? 'hidden' : 'visible';
      nextB.style.visibility = ctx.hideNext ? 'hidden' : 'visible';
      nextB.textContent = n === chapters.length - 2 ? 'Last page' : 'Next';
      cur = ch;
      /* warm up the next chapter's files */
      var nx = chapters[n + 1]; if (nx) [nx.video, nx.poster, nx.then, nx.now, nx.photo, nx.image, nx.sound].concat((nx.items || []).map(function (x) { return x.id; })).filter(Boolean).forEach(function (id) { asset(id).catch(function () { }); });
    }
    function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' && !ctx.hideNext) tryNext(); else if (e.key === 'ArrowLeft') go(i - 1); }
    box.querySelector('.bx-x').onclick = close;
    back.onclick = function () { startSound(); go(i - 1); };
    nextB.onclick = tryNext;
    document.addEventListener('keydown', key);
    go(0);
    return { close: close };
  }

  /* ---------- pictures of pages ---------- */
  var SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  var NAMES = { seal: 'Opening', reveal: 'Birthday', thennow: 'Then and now', letter: 'The letter', verse: 'Verse', cards: 'Cards', secret: 'Newspaper', wall: 'Photo wall', voices: 'Voice notes', wishes: 'Wishes', candle: 'Candle', keepsake: 'Card to keep', end: 'Last page' };
  var LIB = null;
  function lib() {
    if (window.modernScreenshot) return Promise.resolve(window.modernScreenshot);
    if (LIB) return LIB;
    LIB = new Promise(function (res, rej) {
      var sc = document.createElement('script'); sc.src = 'assets/vendor/modern-screenshot.js';
      sc.onload = function () { window.modernScreenshot ? res(window.modernScreenshot) : rej(new Error('picture tool missing')); };
      sc.onerror = function () { LIB = null; rej(new Error('picture tool missing')); };
      document.head.appendChild(sc);
    });
    return LIB;
  }
  function settle(ps, ms) { return Promise.race([Promise.all(ps.map(function (p) { return p.then(null, function () { }); })), new Promise(function (r) { setTimeout(r, ms); })]); }
  function imagesReady(root, ms) {
    var t0 = Date.now();
    return new Promise(function (res) {
      (function check() {
        var imgs = [].slice.call(root.querySelectorAll('img')), ok = imgs.every(function (im) { return im.getAttribute('src') && im.complete; });
        if (ok || Date.now() - t0 > ms) return res(); setTimeout(check, 120);
      })();
    });
  }
  /* a video becomes a still picture of one of its first frames */
  function freezeVideos(root) {
    return Promise.all([].slice.call(root.querySelectorAll('video')).map(function (v) {
      return new Promise(function (res) {
        if (!v.getAttribute('src')) { v.remove(); return res(); }
        var done = false; function fin() { if (done) return; done = true; res(); }
        function grab() {
          try {
            var cv = document.createElement('canvas'); cv.width = v.videoWidth || 720; cv.height = v.videoHeight || 900;
            cv.getContext('2d').drawImage(v, 0, 0, cv.width, cv.height);
            var im = new Image(); im.alt = ''; im.className = v.className; im.src = cv.toDataURL('image/jpeg', 0.9);
            v.parentNode.replaceChild(im, v); im.onload = fin; im.onerror = fin;
          } catch (e) { fin(); }
        }
        v.muted = true; v.preload = 'auto';
        v.addEventListener('loadeddata', function () { try { v.currentTime = Math.min(0.6, (v.duration || 1) / 3); } catch (e) { grab(); } }, { once: true });
        v.addEventListener('seeked', grab, { once: true });
        v.addEventListener('error', fin, { once: true });
        setTimeout(fin, 8000);
        if (v.readyState >= 2) { try { v.currentTime = 0.6; } catch (e) { grab(); } } else v.load();
      });
    }));
  }
  function snapPages(man, asset, list, opts, onStep) {
    opts = opts || {};
    if (!document.getElementById('bx-css')) { var st = document.createElement('style'); st.id = 'bx-css'; st.textContent = CSS; document.head.appendChild(st); }
    var chapters = (man.chapters || []).filter(function (c) { return CH[c.type]; });
    var W = Math.max(360, Math.min(window.innerWidth || 430, 560)), out = [];
    return lib().then(function (MS) {
      return list.reduce(function (p, n, k) {
        return p.then(function () {
          if (onStep) onStep(k, list.length);
          var c = chapters[n], pend = [], wrap = el('div', 'bx-snap');
          wrap.style.width = W + 'px'; wrap.style.setProperty('--rvh', Math.round(W * 1.7) + 'px');
          var sctx = { root: wrap, man: man, opts: { lastWish: opts.lastWish }, next: function () { }, close: function () { }, scroller: el('div'), hideNext: false, snap: true,
            hold: function () { return function () { }; }, startSound: function () { },
            asset: function (id) { var q = asset(id); pend.push(q); return q; } };
          var node;
          try { node = CH[c.type](c, sctx); } catch (e) { node = el('div', 'bx-mid', '<p class="bx-p">This page couldn’t be drawn.</p>'); }
          wrap.appendChild(node);
          var foot = el('div', 'bx-foot', esc((man.year ? man.year + ' · ' : '') + (NAMES[c.type] || '') + ' · ' + (n + 1) + ' / ' + chapters.length));
          wrap.appendChild(foot);
          document.body.appendChild(wrap);
          return settle(pend, 15000).then(function () { return imagesReady(wrap, 12000); }).then(function () { return freezeVideos(wrap); })
            .then(function () { return new Promise(function (r) { setTimeout(r, 250); }); })
            .then(function () {
              var h = wrap.scrollHeight, scale = Math.min(2, 15000 / h);
              return MS.domToBlob(wrap, { scale: scale, backgroundColor: '#050505', type: 'image/jpeg', quality: 0.92, width: W, height: h });
            }).then(function (blob) {
              var nm = 'birthday-' + (man.year || 'letter') + '-' + String(n + 1).padStart(2, '0') + '-' + (NAMES[c.type] || c.type).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg';
              out.push({ name: nm, blob: blob, url: URL.createObjectURL(blob), page: n });
              wrap.remove();
            }, function (e) { wrap.remove(); throw e; });
        });
      }, Promise.resolve()).then(function () { return out; });
    });
  }
  function savePages(man, asset, opts) {
    opts = opts || {};
    if (!document.getElementById('bx-css')) { var st = document.createElement('style'); st.id = 'bx-css'; st.textContent = CSS; document.head.appendChild(st); }
    var chapters = (man.chapters || []).filter(function (c) { return CH[c.type]; });
    var sh = el('div', 'bx-sheet'); sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', 'Save pages as pictures');
    var box = el('div', 'in'); sh.appendChild(box); document.body.appendChild(sh);
    function closeSheet() { sh.remove(); }
    sh.addEventListener('click', function (e) { if (e.target === sh) closeSheet(); });
    function pick(preset) {
      box.innerHTML = '<h3>Save as pictures</h3><p>Pick the pages you want. Each one is saved whole, so the letter comes out as one long picture.</p><div class="opts">' +
        chapters.map(function (c, n) { var on = preset ? preset.indexOf(n) > -1 : true; return '<label class="pg"><input type="checkbox" value="' + n + '"' + (on ? ' checked' : '') + '>' + esc(NAMES[c.type] || c.type) + '<span>' + (n + 1) + '</span></label>'; }).join('') +
        '</div><div class="row" style="justify-content:space-between"><button class="link" data-all>Select all</button><button class="link" data-none>Clear</button></div><div class="row" style="margin-top:10px"><button class="bx-b" data-cancel>Cancel</button><button class="bx-b gold" data-go></button></div>';
      function count() { var n = box.querySelectorAll('input:checked').length; var g = box.querySelector('[data-go]'); g.textContent = n ? 'Save ' + n + (n === 1 ? ' picture' : ' pictures') : 'Pick a page'; g.disabled = !n; }
      box.querySelectorAll('input').forEach(function (x) { x.onchange = count; });
      box.querySelector('[data-all]').onclick = function () { box.querySelectorAll('input').forEach(function (x) { x.checked = true; }); count(); };
      box.querySelector('[data-none]').onclick = function () { box.querySelectorAll('input').forEach(function (x) { x.checked = false; }); count(); };
      box.querySelector('[data-cancel]').onclick = closeSheet;
      box.querySelector('[data-go]').onclick = function () { make([].map.call(box.querySelectorAll('input:checked'), function (x) { return +x.value; })); };
      count();
    }
    function first() {
      if (opts.current == null || opts.current < 0) return pick();
      box.innerHTML = '<h3>Save as pictures</h3><p>Pictures go to your phone, ready to keep or share.</p><div class="opts"><button class="bx-b gold" data-this>Save this page</button><button class="bx-b" data-pick>Choose pages…</button><button class="bx-b" data-cancel>Cancel</button></div>';
      box.querySelector('[data-this]').onclick = function () { make([opts.current]); };
      box.querySelector('[data-pick]').onclick = function () { pick(); };
      box.querySelector('[data-cancel]').onclick = closeSheet;
    }
    function make(list) {
      box.innerHTML = '<h3>Making your pictures</h3><p data-step>Getting ready…</p><div class="bar"><i></i></div>';
      var stepEl = box.querySelector('[data-step]'), bar = box.querySelector('.bar i');
      snapPages(man, asset, list, opts, function (k, t) { stepEl.textContent = 'Page ' + (k + 1) + ' of ' + t + '…'; bar.style.width = Math.round(k / t * 100) + '%'; })
        .then(function (files) { done(files); })
        .catch(function () { box.innerHTML = '<h3>That didn’t work</h3><p>The pictures couldn’t be made on this device. Try again, or try another browser.</p><div class="row"><button class="bx-b" data-cancel>Close</button></div>'; box.querySelector('[data-cancel]').onclick = closeSheet; });
    }
    function done(files) {
      var shareable = false;
      try { shareable = !!(navigator.canShare && navigator.canShare({ files: files.map(function (f) { return new File([f.blob], f.name, { type: 'image/jpeg' }); }) })); } catch (e) { }
      box.innerHTML = '<h3>' + (files.length === 1 ? 'Your picture is ready' : 'Your ' + files.length + ' pictures are ready') + '</h3><p>' + (shareable ? 'Share them to your Photos, or download them.' : 'Download them to this device.') + '</p><div class="thumbs">' +
        files.map(function (f) { return '<img alt="" src="' + f.url + '">'; }).join('') + '</div><div class="row">' + (shareable ? '<button class="bx-b gold" data-share>Save to Photos / share</button>' : '') +
        '<button class="bx-b' + (shareable ? '' : ' gold') + '" data-dl>Download</button><button class="bx-b" data-cancel>Done</button></div>';
      if (shareable) box.querySelector('[data-share]').onclick = function () {
        navigator.share({ files: files.map(function (f) { return new File([f.blob], f.name, { type: 'image/jpeg' }); }) }).catch(function () { });
      };
      box.querySelector('[data-dl]').onclick = function () {
        files.forEach(function (f, k) { setTimeout(function () { var a = document.createElement('a'); a.href = f.url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }, k * 450); });
      };
      box.querySelector('[data-cancel]').onclick = closeSheet;
    }
    first();
    return { close: closeSheet };
  }

  window.Birthday = { play: play, makeCard: makeCard, snapPages: snapPages, savePages: savePages };
})();
