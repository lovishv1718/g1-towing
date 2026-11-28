/* G1 Towing & Transportation Ltd. — site interactions */
(function () {
  'use strict';
  var doc = document.documentElement;

  /* Header state on scroll */
  var header = document.querySelector('.header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile navigation */
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = doc.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        doc.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal, .img-reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* Count-up numbers */
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, end = parseFloat(el.getAttribute('data-count')), t0 = null, dur = 1600;
        function step(t) {
          if (!t0) t0 = t;
          var p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  /* Services sub-navigation: highlight current section */
  var svcLinks = document.querySelectorAll('.svc-nav a');
  if (svcLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    svcLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          svcLinks.forEach(function (a) { a.classList.remove('is-active'); });
          map[e.target.id].classList.add('is-active');
          map[e.target.id].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* Contact form → opens the visitor's email app with a pre-filled request
     (static site, no server). Swap for Formspree/Netlify Forms if preferred. */
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var service = d.get('service') || 'General enquiry';
      var lines = [
        'Name: ' + (d.get('name') || ''),
        'Phone: ' + (d.get('phone') || ''),
        'Email: ' + (d.get('email') || ''),
        'Service needed: ' + service,
        'Vehicle: ' + (d.get('vehicle') || ''),
        'Pickup location: ' + (d.get('from') || ''),
        'Drop-off location: ' + (d.get('to') || ''),
        '',
        'Details:',
        (d.get('message') || '')
      ];
      var href = 'mailto:G1towing3636@gmail.com'
        + '?subject=' + encodeURIComponent('Website request — ' + service)
        + '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = href;
      var ok = form.querySelector('.form__ok');
      if (ok) ok.classList.add('show');
    });
  }

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
