/* SPL offline screen. A small banner while the phone is offline; the full screen appears only when
   something the user tapped needs the internet. Closes by itself when the connection returns. */
(function () {
  'use strict';
  if (window.OFFL) return;
  var C = {"name": "SPL", "logo": "data:image/png;base64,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", "font": "system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif", "bg": "radial-gradient(420px 360px at 50% 36%,#E2EAFF,#F4F7FB 72%)", "bgDark": "radial-gradient(420px 360px at 50% 36%,#13224A,#060D1F 72%)", "ink": "#0B1B33", "mut": "#5B6B82", "a1": "#3B78FF", "a2": "#1A5CFF", "acc": "#F5B800", "head": "#1A5CFF", "deco": "<g transform=\"translate(30 64)\"><circle cx=\"14\" cy=\"14\" r=\"14\" fill=\"#fff\" stroke=\"#1A5CFF\" stroke-width=\"2\"/><path d=\"M14 7l6 4-2 7h-8l-2-7z\" fill=\"#1A5CFF\"/></g>", "lang": function () { return 'en'; }, "dark": function () { return false; }};
  var T = {"en": {"off": "Offline", "pill": "Offline · saved content available", "title": "You're offline", "try": "Try again", "auto": "Reconnects automatically", "cont": "Continue offline", "avail": "Available offline", "back": "Back online ✓", "msg": "Check your internet connection. The last scores, fixtures and tables you opened are still available.", "list": "Last scores · Fixtures · Tables"}};
  var inFrame = false; try { inFrame = window.parent !== window && !!window.parent.OFFL; } catch (e) {}
  function lang() { var l = 'en'; try { l = C.lang(); } catch (e) {} return T[l] ? l : 'en'; }
  function t(k) { var L = T[lang()]; return (L && L[k]) || T.en[k]; }
  function dark() { try { return C.dark(); } catch (e) { return false; } }
  var lastTap = 0, shown = false, wasOff = false, dismissedAt = 0, poll = 0, el = null, pill = null;

  function css() {
    if (document.getElementById('offl-css')) return;
    var s = document.createElement('style'); s.id = 'offl-css';
    s.textContent =
      '#offl{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px 28px calc(24px + env(safe-area-inset-bottom));font-family:' + C.font + ';background:' + C.bg + ';color:' + C.ink + ';opacity:0;transition:opacity .3s ease}' +
      '#offl.on{opacity:1}#offl.dk{background:' + C.bgDark + ';color:#E8F0EC}' +
      '#offl .o-top{position:absolute;top:calc(14px + env(safe-area-inset-top));left:18px;right:18px;display:flex;align-items:center;justify-content:space-between}' +
      '#offl .o-b{display:flex;gap:10px;align-items:center;font-weight:700;font-size:19px}#offl .o-b img{width:38px;height:38px;border-radius:11px}' +
      '#offl .o-pill,#offl-pill{font-size:12px;font-weight:700;padding:6px 12px;border-radius:99px;display:inline-flex;gap:6px;align-items:center;background:#FDECEC;color:#B42318}' +
      '#offl .o-pill i,#offl-pill i{width:8px;height:8px;border-radius:50%;background:currentColor;animation:offlP 1.4s ease-in-out infinite}' +
      '@keyframes offlP{50%{opacity:.25}}' +
      '#offl svg.o-ill{width:min(62vw,250px);height:auto}' +
      '#offl .o-w{animation:offlW 2.2s ease-in-out infinite}#offl .o-w2{animation-delay:.35s}' +
      '@keyframes offlW{0%,100%{opacity:.35}50%{opacity:1}}' +
      '#offl .o-sw{transform-origin:14px 0;animation:offlS 3.2s ease-in-out infinite}@keyframes offlS{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}' +
      '#offl h2{font-family:Lora,Georgia,"Times New Roman",serif;font-size:28px;margin:14px 0 0;font-weight:700;color:inherit}' +
      '#offl p{margin:10px auto 0;font-size:15px;line-height:1.55;max-width:30ch;color:' + C.mut + '}#offl.dk p{color:#BFD3C8}' +
      '#offl .o-try{margin-top:24px;width:100%;max-width:300px;height:52px;border-radius:16px;border:0;color:#fff;font:inherit;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;background:linear-gradient(135deg,' + C.a1 + ',' + C.a2 + ');box-shadow:0 12px 24px -12px ' + C.a2 + '}' +
      '#offl .o-try.busy span{display:inline-block;animation:offlR .8s linear infinite}@keyframes offlR{to{transform:rotate(360deg)}}' +
      '#offl .o-auto{margin-top:12px;font-size:12.5px;display:flex;align-items:center;gap:8px;color:' + C.mut + '}#offl.dk .o-auto{color:#BFD3C8}#offl .o-auto i{width:8px;height:8px;border-radius:50%;background:' + C.acc + '}' +
      '#offl .o-cont{margin-top:14px;background:none;border:0;font:inherit;font-size:14px;font-weight:600;color:' + C.a2 + ';text-decoration:underline;cursor:pointer}#offl.dk .o-cont{color:' + C.a1 + '}' +
      '#offl .o-saved{position:absolute;left:18px;right:18px;bottom:calc(20px + env(safe-area-inset-bottom));max-width:480px;margin:0 auto;border-radius:18px;padding:14px 16px;display:flex;gap:12px;align-items:center;text-align:start;font-size:13px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.08);color:' + C.mut + '}' +
      '#offl.dk .o-saved{background:rgba(255,255,255,.06);box-shadow:none;color:#BFD3C8}#offl .o-saved b{display:block;font-size:14px;color:' + C.ink + '}#offl.dk .o-saved b{color:#E8F0EC}' +
      '#offl .o-shake{animation:offlK .4s}@keyframes offlK{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
      '@media (max-height:640px){#offl .o-saved{display:none}#offl svg.o-ill{width:170px}}' +
      '#offl-pill{position:fixed;left:50%;top:calc(70px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482999;box-shadow:0 6px 18px rgba(0,0,0,.15);font-family:' + C.font + ';pointer-events:none}' +
      '#offl-toast{position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483001;background:' + C.a2 + ';color:#fff;font:600 14px ' + C.font + ';padding:12px 18px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.25);transition:opacity .3s}' +
      (C.extraCss || '');
    document.head.appendChild(s);
  }

  function ill() {
    var w = dark() ? '#2B3B35' : '#CBD5D0';
    return '<svg class="o-ill" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="104" fill="' + (dark() ? 'rgba(255,255,255,.05)' : '#fff') + '" stroke="' + C.acc + '" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 7"/>' +
      '<g transform="translate(70 40)"><rect width="100" height="168" rx="18" fill="#0E1714"/><rect x="6" y="8" width="88" height="152" rx="13" fill="' + (dark() ? '#16231E' : '#F3F7F5') + '"/><rect x="6" y="8" width="88" height="40" rx="13" fill="' + C.head + '"/><rect x="6" y="34" width="88" height="14" fill="' + C.head + '"/>' +
      '<image href="' + C.logo + '" x="16" y="16" width="22" height="22"/><rect x="44" y="22" width="40" height="6" rx="3" fill="#fff" opacity=".7"/>' +
      '<g transform="translate(50 104)" fill="none" stroke-linecap="round" stroke-width="6"><path class="o-w" d="M-30 -10a42 42 0 0 1 60 0" stroke="' + w + '"/><path class="o-w o-w2" d="M-19 1a27 27 0 0 1 38 0" stroke="' + w + '"/><circle cx="0" cy="14" r="5" fill="' + w + '" stroke="none"/><line x1="-26" y1="-24" x2="26" y2="28" stroke="' + C.acc + '"/></g>' +
      '<rect x="22" y="138" width="56" height="8" rx="4" fill="' + (dark() ? '#24332D' : '#DDE6E2') + '"/></g>' + C.deco + '</svg>';
  }

  function build() {
    css();
    el = document.createElement('div'); el.id = 'offl'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-live', 'polite');
    el.setAttribute('data-noi18n', ''); el.className = 'notranslate' + (dark() ? ' dk' : '');
    var rtl = lang() === 'ar' || lang() === 'ur'; el.dir = rtl ? 'rtl' : 'ltr';
    el.innerHTML = '<div class="o-top"><div class="o-b"><img src="' + C.logo + '" alt="">' + C.name + '</div><span class="o-pill"><i></i>' + t('off') + '</span></div>' +
      ill() + '<h2>' + t('title') + '</h2><p>' + t('msg') + '</p>' +
      '<button type="button" class="o-try"><span>↻</span>' + t('try') + '</button>' +
      '<div class="o-auto"><i></i>' + t('auto') + '</div>' +
      '<button type="button" class="o-cont">' + t('cont') + '</button>' +
      '<div class="o-saved"><span style="font-size:22px">📥</span><div><b>' + t('avail') + '</b>' + t('list') + '</div></div>';
    document.body.appendChild(el);
    el.querySelector('.o-try').onclick = function () { check(true); };
    el.querySelector('.o-cont').onclick = function () { dismissedAt = Date.now(); hide(); };
    requestAnimationFrame(function () { el.classList.add('on'); });
  }

  function show() {
    if (inFrame) { try { window.parent.OFFL.show(); } catch (e) {} return; }
    if (shown || Date.now() - dismissedAt < 30000) return;
    shown = true; build();
    clearInterval(poll); poll = setInterval(function () { check(false); }, 5000);
  }
  function hide() {
    if (!el) return; clearInterval(poll); shown = false;
    var e = el; el = null; e.classList.remove('on'); setTimeout(function () { e.remove(); }, 320);
  }
  function toast(msg) {
    css(); var d = document.createElement('div'); d.id = 'offl-toast'; d.setAttribute('data-noi18n', ''); d.className = 'notranslate'; d.textContent = msg;
    var old = document.getElementById('offl-toast'); if (old) old.remove();
    document.body.appendChild(d); setTimeout(function () { d.style.opacity = '0'; setTimeout(function () { d.remove(); }, 320); }, 2400);
  }
  function probe() {
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 5000);
    return realFetch(location.origin + '/__online?' + Date.now(), { method: 'HEAD', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function () { clearTimeout(to); return true; }, function () { clearTimeout(to); return false; });
  }
  function check(byUser) {
    var b = el && el.querySelector('.o-try'); if (byUser && b) b.classList.add('busy');
    probe().then(function (ok) {
      if (b) b.classList.remove('busy');
      if (ok) { online(); }
      else if (byUser && el) { var h = el.querySelector('h2'); h.classList.remove('o-shake'); void h.offsetWidth; h.classList.add('o-shake'); }
    });
  }
  function setPill(on) {
    if (inFrame) return;
    if (on && !pill) { css(); pill = document.createElement('div'); pill.id = 'offl-pill'; pill.setAttribute('data-noi18n', ''); pill.className = 'notranslate'; pill.innerHTML = '<i></i>' + t('off'); pill.title = t('pill'); document.body.appendChild(pill); }
    if (!on && pill) { pill.remove(); pill = null; }
  }
  function online() {
    setPill(false); var was = shown || wasOff; hide(); wasOff = false; dismissedAt = 0;
    if (was && !inFrame) toast(t('back'));
  }
  function offline() { wasOff = true; setPill(true); }

  // a failed request soon after a tap means the user asked for something that needs the internet
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  document.addEventListener('pointerdown', function () { lastTap = Date.now(); }, true);
  document.addEventListener('click', function () { lastTap = Date.now(); }, true);
  if (realFetch) {
    window.fetch = function () {
      var p = realFetch.apply(window, arguments);
      p.catch(function (err) {
        if (err && err.name === 'AbortError') return;
        if (Date.now() - lastTap > 4000) return;
        if (navigator.onLine === false) { offline(); show(); return; }
        probe().then(function (ok) { if (!ok) { offline(); show(); } });
      });
      return p;
    };
  }
  window.addEventListener('offline', offline);
  window.addEventListener('online', function () { check(false); });
  function init() { if (navigator.onLine === false) offline(); }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);

  window.OFFL = { show: show, hide: hide, check: function () { check(true); } };
})();
