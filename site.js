/* SIMRAN — shared site behaviour */
(function () {
  var header = document.querySelector('.site-header');

  // scroll-aware header (transparent over hero -> solid)
  function onScroll() {
    if (!header) return;
    var over = header.classList.contains('allow-over');
    if (over) {
      if (window.scrollY > 40) { header.classList.add('solid'); header.classList.remove('over'); }
      else { header.classList.add('over'); header.classList.remove('solid'); }
    }
  }
  if (header && header.classList.contains('allow-over')) {
    header.classList.add('over');
  } else if (header) {
    header.classList.add('solid');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var burger = document.querySelector('.burger');
  if (burger && header) {
    burger.addEventListener('click', function () {
      header.classList.toggle('open');
    });
    header.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { header.classList.remove('open'); });
    });
  }

  // reveal on scroll
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  // failsafe: if IO never fires (throttled context), reveal what's in view
  function revealFallback() {
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
    });
  }
  setTimeout(revealFallback, 1200);
  window.addEventListener('scroll', revealFallback, { passive: true });

  // contact form (mock)
  var form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) ok.classList.add('show');
      form.querySelector('button[type=submit]').textContent = '送信しました';
      window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
    });
  }
})();
