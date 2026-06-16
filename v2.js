/* SIMRAN v2 — shared kinetic behaviours (load after site.js) */
(function () {
  // split section titles ([data-split]) into chars, stagger-reveal on scroll
  document.querySelectorAll('[data-split]').forEach(function (el) {
    var txt = el.textContent;
    el.textContent = '';
    el.classList.add('tsplit');
    txt.split('').forEach(function (ch, i) {
      var s = document.createElement('span');
      s.className = 'l';
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      s.style.setProperty('--d', (i * 0.05) + 's');
      el.appendChild(s);
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } });
    }, { threshold: 0.4 });
    io.observe(el);
  });
  // failsafe for throttled contexts where IO does not fire
  function splitFallback() {
    document.querySelectorAll('.tsplit:not(.in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
    });
  }
  setTimeout(splitFallback, 1200);
  window.addEventListener('scroll', splitFallback, { passive: true });

  // simple parallax for [data-plx] backgrounds
  var plx = Array.prototype.slice.call(document.querySelectorAll('[data-plx]'));
  if (plx.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var raf = false;
    var update = function () {
      raf = false;
      plx.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        var sp = parseFloat(el.getAttribute('data-plx')) || 0.15;
        var off = (r.top + r.height / 2 - innerHeight / 2) * sp;
        el.style.transform = 'translateY(' + off.toFixed(1) + 'px)';
      });
    };
    addEventListener('scroll', function () { if (!raf) { raf = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
})();
