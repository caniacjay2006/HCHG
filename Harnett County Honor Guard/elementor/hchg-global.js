/* ============================================================
   HARNETT COUNTY HONOR GUARD — Elementor site behaviours
   Sticky header, mobile nav, theme toggle, scroll reveal,
   3D tilt cards, count-up stats, demo form, footer year.

   Add via WPCode / Code Snippets (Footer, sitewide), or paste
   into an Elementor HTML widget on the page. Safe to run twice.
   ============================================================ */
(function () {
  'use strict';
  if (window.__hchgInit) return;
  window.__hchgInit = true;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function init() {
    var root = document.documentElement;

    /* ---------- Theme toggle ---------- */
    var toggle = document.querySelector('[data-theme-toggle]');
    var mode = root.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'dark');
    root.setAttribute('data-theme', mode);

    function icon() {
      return mode === 'dark'
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    if (toggle) {
      toggle.innerHTML = icon();
      toggle.addEventListener('click', function () {
        mode = mode === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', mode);
        toggle.setAttribute('aria-label', 'Switch to ' + (mode === 'dark' ? 'light' : 'dark') + ' mode');
        toggle.innerHTML = icon();
      });
    }

    /* ---------- Sticky header ---------- */
    var header = document.querySelector('.hchg-header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('hchg-header--scrolled', window.scrollY > 20);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- Mobile nav ---------- */
    var navToggle = document.querySelector('.hchg-nav-toggle');
    var nav = document.querySelector('.hchg-nav');
    if (navToggle && nav) {
      navToggle.addEventListener('click', function () {
        var open = nav.getAttribute('data-open') === 'true';
        nav.setAttribute('data-open', String(!open));
        navToggle.setAttribute('aria-expanded', String(!open));
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.setAttribute('data-open', 'false');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    /* ---------- Scroll reveal ----------
       Tags Elementor widgets/columns so they fade up on entry.     */
    var targets = document.querySelectorAll(
      '.elementor-widget-heading, .elementor-widget-text-editor, .elementor-widget-image,' +
      '.elementor-widget-icon-list, .elementor-widget-button, .hchg-card, .hchg-figure'
    );
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      targets.forEach(function (el) {
        if (el.closest('.hchg-header')) return;
        el.classList.add('hchg-reveal');
        io.observe(el);
      });
    }

    /* ---------- Hero parallax ---------- */
    var hero = document.querySelector('.hchg-hero');
    if (hero && !reduce) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = window.scrollY;
          hero.style.backgroundPositionY = (y * 0.28) + 'px';
          ticking = false;
        });
      }, { passive: true });
    }

    /* ---------- 3D tilt cards ---------- */
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.hchg-card').forEach(function (wrap) {
        var card = wrap.querySelector('.elementor-element-populated');
        if (!card) return;
        card.style.transformStyle = 'preserve-3d';
        wrap.addEventListener('pointermove', function (e) {
          var r = wrap.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width;
          var py = (e.clientY - r.top) / r.height;
          card.style.transform =
            'perspective(1000px) rotateX(' + ((0.5 - py) * 10) + 'deg) rotateY(' +
            ((px - 0.5) * 10) + 'deg) translateZ(6px)';
          card.style.setProperty('--mx', (px * 100) + '%');
          card.style.setProperty('--my', (py * 100) + '%');
        });
        wrap.addEventListener('pointerleave', function () { card.style.transform = ''; });
      });
    }

    /* ---------- Count-up stats ---------- */
    var stats = document.querySelectorAll('[data-count]');
    if (stats.length && 'IntersectionObserver' in window) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          so.unobserve(e.target);
          var el = e.target;
          var target = parseFloat(el.getAttribute('data-count'));
          var suffix = el.getAttribute('data-suffix') || '';
          if (reduce) { el.textContent = target + suffix; return; }
          var dur = 1400, start = performance.now();
          (function step(now) {
            var p = Math.min(1, (now - start) / dur);
            var val = target * (1 - Math.pow(1 - p, 3));
            el.textContent = (target % 1 === 0 ? Math.round(val) : val.toFixed(1)) + suffix;
            if (p < 1) requestAnimationFrame(step);
          })(start);
        });
      }, { threshold: 0.5 });
      stats.forEach(function (el) { so.observe(el); });
    }

    /* ---------- Demo request form ----------
       Remove this block once you swap in a real form plugin.       */
    var form = document.querySelector('[data-hchg-form]');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        var note = form.querySelector('.hchg-form-note');
        if (btn) { btn.textContent = 'Request Received'; btn.disabled = true; btn.style.opacity = '.85'; }
        if (note) {
          note.innerHTML = '<span style="color:var(--color-gold)">Thank you.</span> A member of ' +
            'the detail will respond within 48 hours. For urgent line-of-duty requests, call ' +
            'the duty line directly.';
        }
      });
    }

    /* ---------- Footer year ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  ready(init);
  // Re-run inside the Elementor editor preview so the design looks right while editing.
  if (window.elementorFrontend) {
    window.jQuery && jQuery(window).on('elementor/frontend/init', function () {
      window.__hchgInit = false;
    });
  }
})();
