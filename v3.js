/* =========================================================
   SIMRAN v3 — depth, 3D tilt, "fly-into" page transitions
   loads after site.js + v2.js
   ========================================================= */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero background video (homepage) ---------- */
  var hv = document.querySelector('.scene video');
  if (hv) {
    var playHV = function () { var p = hv.play(); if (p && p.catch) p.catch(function () {}); };
    hv.addEventListener('loadeddata', function () { hv.classList.add('on'); });
    hv.addEventListener('playing', function () { hv.classList.add('on'); });
    if (!reduce) { playHV(); }
    ['touchstart', 'click'].forEach(function (ev) {
      document.addEventListener(ev, function once() { if (!reduce) playHV(); document.removeEventListener(ev, once); }, { passive: true });
    });
  }

  /* ---------- preview / local file env: resolve clean "folder/" URLs to index.html ----------
     GitHub Pages serves folder/ -> index.html automatically, so we ONLY rewrite when
     running on the Claude preview host or from a local file://, keeping production URLs clean. */
  (function () {
    var needsIndex = /claudeusercontent\.com/i.test(location.hostname) || location.protocol === 'file:';
    if (!needsIndex) return;
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:)/i.test(href)) return;
      var m = href.match(/^([^#?]*)([#?][\s\S]*)?$/);
      var path = m[1] || '', rest = m[2] || '';
      if (/\/$/.test(path)) a.setAttribute('href', path + 'index.html' + rest);
    });
  })();

  /* ---------- ensure transition layer exists ---------- */
  var xfade = document.querySelector('.xfade');
  if (!xfade) {
    xfade = document.createElement('div');
    xfade.className = 'xfade';
    xfade.innerHTML = '<div class="mark">SIM<i>R</i>AN</div>';
    document.body.appendChild(xfade);
  }

  /* ---------- entrance: fly in from depth ---------- */
  document.body.classList.add('is-entering');
  window.addEventListener('load', function () {
    setTimeout(function () { document.body.classList.remove('is-entering'); }, 760);
  });
  setTimeout(function () { document.body.classList.remove('is-entering'); }, 1100);

  /* ---------- fly-into transition on internal nav ---------- */
  function isInternal(a) {
    if (!a) return false;
    if (a.target === '_blank' || a.hasAttribute('download')) return false;
    var href = a.getAttribute('href') || '';
    if (!href || href[0] === '#') return false;
    if (/^(mailto:|tel:|https?:)/i.test(href)) {
      // allow same-origin absolute, block external
      try { return new URL(href, location.href).origin === location.origin; }
      catch (e) { return false; }
    }
    return true; // relative link
  }
  if (!reduce) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a || !isInternal(a)) return;
      var u = new URL(a.href, location.href);
      // same-page hash → let browser handle
      if (u.pathname === location.pathname && u.hash) return;
      // when viewing an index.html file directly (preview / local file / any host
      // without directory-index), rewrite folder links ("foo/") to the real file
      // so they resolve. On GitHub Pages the path ends with "/", so links stay clean.
      if (/\/index\.html$/.test(location.pathname) && /\/$/.test(u.pathname)) {
        u.pathname += 'index.html';
      }
      var url = u.href;
      if (url === location.href) return;
      e.preventDefault();
      if (document.body.classList.contains('is-leaving')) return;
      document.body.classList.add('is-leaving');
      var go = function () { window.location.href = url; };
      setTimeout(go, 480);
    }, true);
    // restore if returning via back/forward cache
    window.addEventListener('pageshow', function (ev) {
      if (ev.persisted) document.body.classList.remove('is-leaving');
    });
  } else {
    // reduced motion: no fly-into, but still normalize folder links when the
    // page is viewed as a file directly (so nav works in preview / locally)
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a || !isInternal(a)) return;
      var u = new URL(a.href, location.href);
      if (u.pathname === location.pathname && u.hash) return;
      if (/\/index\.html$/.test(location.pathname) && /\/$/.test(u.pathname)) {
        u.pathname += 'index.html';
        e.preventDefault();
        window.location.href = u.href;
      }
    }, true);
  }

  /* ---------- hero char-split (scene h1[data-scene-title]) ---------- */
  var st = document.querySelector('[data-scene-title]');
  var scene = document.querySelector('.scene');
  if (st) {
    var raw = st.getAttribute('data-scene-title');
    // syntax: plain text, with optional {gold}...{/gold} spans and | for line break
    st.textContent = '';
    var i = 0, gold = false;
    var emit = function (ch) {
      if (ch === '|') { st.appendChild(document.createElement('br')); return; }
      var s = document.createElement('span');
      s.className = 'l' + (gold ? ' gold' : '');
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      s.style.setProperty('--d', (0.12 + i * 0.05) + 's');
      st.appendChild(s); i++;
    };
    raw = raw.replace(/\{gold\}/g, '\u0001').replace(/\{\/gold\}/g, '\u0002');
    for (var k = 0; k < raw.length; k++) {
      var c = raw[k];
      if (c === '\u0001') { gold = true; continue; }
      if (c === '\u0002') { gold = false; continue; }
      emit(c);
    }
    if (scene) {
      scene.classList.add('pre');
      void scene.offsetWidth;
      requestAnimationFrame(function () { requestAnimationFrame(function () { scene.classList.remove('pre'); }); });
      setTimeout(function () { scene.classList.remove('pre'); }, 1600);
    }
  }

  /* ---------- depth parallax in scene (pointer + scroll) ---------- */
  if (scene && !reduce) {
    var layers = [].slice.call(scene.querySelectorAll('[data-depth]'));
    var mx = 0, my = 0, tx = 0, ty = 0, rafD = false;
    function render() {
      rafD = false;
      tx += (mx - tx) * 0.08; ty += (my - ty) * 0.08;
      var sc = scene.getBoundingClientRect();
      var scrollOff = -sc.top;
      layers.forEach(function (el) {
        var d = parseFloat(el.getAttribute('data-depth')) || 0.1;
        var px = tx * d * 26;
        var py = ty * d * 22 + scrollOff * d * 0.18;
        el.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0)';
      });
      if (Math.abs(mx - tx) > 0.001 || Math.abs(my - ty) > 0.001) req();
    }
    function req() { if (!rafD) { rafD = true; requestAnimationFrame(render); } }
    scene.addEventListener('pointermove', function (e) {
      var r = scene.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      req();
    });
    scene.addEventListener('pointerleave', function () { mx = 0; my = 0; req(); });
    window.addEventListener('scroll', req, { passive: true });
    req();
  }

  /* ---------- generic 3D tilt for [data-tilt] ---------- */
  if (!reduce && !matchMedia('(hover: none)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      var max = parseFloat(card.getAttribute('data-tilt')) || 8;
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'rotateY(' + (px * max).toFixed(2) + 'deg) rotateX(' + (-py * max).toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }
})();
