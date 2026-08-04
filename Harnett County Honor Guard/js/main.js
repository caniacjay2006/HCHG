/* ===========================================================
   Harnett County Honor Guard — interactions
   =========================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle ---------- */
  (function () {
    var t = document.querySelector('[data-theme-toggle]'), r = document.documentElement;
    var d = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
    r.setAttribute('data-theme', d);
    function icon() {
      return d === 'dark'
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    if (t) {
      t.innerHTML = icon();
      t.addEventListener('click', function () {
        d = d === 'dark' ? 'light' : 'dark';
        r.setAttribute('data-theme', d);
        t.setAttribute('aria-label', 'Switch to ' + (d === 'dark' ? 'light' : 'dark') + ' mode');
        t.innerHTML = icon();
      });
    }
  })();

  /* ---------- Sticky header ---------- */
  var header = document.querySelector('.header');
  function onScroll() {
    if (window.scrollY > 20) header.classList.add('header--scrolled');
    else header.classList.remove('header--scrolled');
  }
  if (header) { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector('.nav-toggle'), nav = document.querySelector('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!open));
      navToggle.setAttribute('aria-expanded', String(!open));
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.setAttribute('data-open', 'false'); navToggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Hero parallax (3D depth on scroll + pointer) ---------- */
  var heroBg = document.querySelector('.hero__bg'), heroContent = document.querySelector('.hero__content');
  if (heroBg && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        heroBg.style.transform = 'transl3d(0,' + (y * 0.35) + 'px,0) scale(1.06)';
        heroBg.style.transform = 'translateY(' + (y * 0.32) + 'px) scale(' + (1.06 + y * 0.00008) + ')';
        if (heroContent) heroContent.style.transform = 'translateY(' + (y * 0.14) + 'px)';
        if (heroContent) heroContent.style.opacity = String(Math.max(0, 1 - y / 620));
        ticking = false;
      });
    }, { passive: true });

    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) {
      var rx = (e.clientX / window.innerWidth - 0.5);
      var ry = (e.clientY / window.innerHeight - 0.5);
      heroBg.style.backgroundPosition = (50 + rx * 6) + '% ' + (30 + ry * 6) + '%';
    });
  }

  /* ---------- 3D tilt cards ---------- */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card-3d').forEach(function (wrap) {
      var card = wrap.querySelector('.card');
      if (!card) return;
      wrap.addEventListener('pointermove', function (e) {
        var r = wrap.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rotY = (px - 0.5) * 12, rotX = (0.5 - py) * 12;
        card.style.transform = 'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateZ(6px)';
        card.style.setProperty('--mx', (px * 100) + '%');
        card.style.setProperty('--my', (py * 100) + '%');
      });
      wrap.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ---------- Count-up stats ---------- */
  var stats = document.querySelectorAll('[data-count]');
  if (stats.length && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        so.unobserve(e.target);
        var el = e.target, target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        if (reduce) { el.textContent = target + suffix; return; }
        var dur = 1400, start = performance.now();
        function step(now) {
          var p = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          el.textContent = (target % 1 === 0 ? Math.round(val) : val.toFixed(1)) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    stats.forEach(function (el) { so.observe(el); });
  }

  /* ---------- Hero headline stagger in ---------- */
  if (!reduce) {
    var lines = document.querySelectorAll('.hero h1 .line > span');
    lines.forEach(function (s, i) {
      s.style.transform = 'translateY(110%)'; s.style.display = 'inline-block'; s.style.opacity = '0';
      s.style.transition = 'transform 1s cubic-bezier(0.16,1,0.3,1) ' + (0.15 + i * 0.12) + 's, opacity 1s ease ' + (0.15 + i * 0.12) + 's';
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        lines.forEach(function (s) { s.style.transform = 'translateY(0)'; s.style.opacity = '1'; });
      });
    });
  }

  /* ---------- Form (demo) ---------- */
  var form = document.querySelector('[data-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var note = form.querySelector('.form-note');
      btn.textContent = 'Request Received';
      btn.disabled = true; btn.style.opacity = '0.85';
      if (note) note.innerHTML = '<span style="color:var(--color-gold)">Thank you.</span> A member of the detail will respond within 48 hours. For urgent line-of-duty requests, call the duty line directly.';
    });
  }

  /* ---------- Year ---------- */
  var yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();
})();
