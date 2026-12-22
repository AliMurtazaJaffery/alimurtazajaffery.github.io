/* ============================================================
   Ali Murtaza Jaffery — Portfolio interactions
   ============================================================ */
(function () {
  'use strict';

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------------- Theme toggle ---------------- */
  const themeBtn = $('#theme-toggle');
  const metaTheme = $('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) {}
    }
    const color = theme === 'dark' ? '#0b0d0f' : '#ffffff';
    if (metaTheme) metaTheme.setAttribute('content', color);
    if (themeBtn) themeBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  }

  applyTheme(root.dataset.theme || 'light', false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------------- Mobile menu ---------------- */
  const menuBtn = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const header = $('#site-header');

  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.classList.toggle('is-open', open);
    if (header) header.classList.toggle('menu-open', open);
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', mobileMenu).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) setMenu(false);
    });
  }

  /* ---------------- Header state & scrollspy ---------------- */
  const navLinks = $$('.nav-links a');
  const sections = ['about', 'experience', 'education', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let ticking = false;

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 8);

    let current = '';
    const probe = y + window.innerHeight * 0.3;
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + y;
      if (top <= probe) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + current);
    });

    ticking = false;
  }

  function requestScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScroll();

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------------- Hong Kong local time ---------------- */
  const timeEl = $('#hk-time');
  if (timeEl) {
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Hong_Kong',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const tick = () => { timeEl.textContent = fmt.format(new Date()); };
      tick();
      window.setInterval(tick, 15000);
    } catch (e) {
      timeEl.textContent = 'UTC+8';
    }
  }

  /* ---------------- Footer year ---------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------- Copy email ---------------- */
  const toast = $('#toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  const copyBtn = $('#copy-email');
  if (copyBtn) {
    const originalHTML = copyBtn.innerHTML;
    let resetTimer = null;
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'murtaza@connect.hku.hk';
      const ok = await copyText(email);
      if (ok) {
        showToast('Email copied to clipboard');
        copyBtn.innerHTML = '<svg aria-hidden="true"><use href="#i-check"/></svg> Copied';
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => { copyBtn.innerHTML = originalHTML; }, 2000);
      } else {
        showToast(email);
      }
    });
  }
})();
