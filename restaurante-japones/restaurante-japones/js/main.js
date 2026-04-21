/* ═══════════════════════════════════════════════════
   KAZE 風 — Main JavaScript
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* --- LOADER --- */
  window.addEventListener('load', function () {
    var loader = document.getElementById('loader');
    setTimeout(function () {
      loader.classList.add('hidden');
    }, 1400);
  });

  /* --- HEADER SCROLL --- */
  var header = document.getElementById('header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* --- MOBILE MENU --- */
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      nav.classList.toggle('open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('active');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- REVEAL ANIMATIONS --- */
  function initReveals() {
    var revealElements = document.querySelectorAll('.reveal-up, .clip-reveal-horizontal, .stagger');

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

      revealElements.forEach(function (el) {
        /* If element is already in viewport on load, reveal immediately */
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('visible');
        } else {
          observer.observe(el);
        }
      });
    } else {
      revealElements.forEach(function (el) {
        el.classList.add('visible');
      });
    }
  }

  /* Run after a short delay to ensure layout is settled */
  if (document.readyState === 'complete') {
    initReveals();
  } else {
    window.addEventListener('load', function () {
      setTimeout(initReveals, 100);
    });
  }

  /* Scroll fallback — catches any elements the observer missed */
  function scrollFallback() {
    var hidden = document.querySelectorAll('.clip-reveal-horizontal:not(.visible), .reveal-up:not(.visible), .stagger:not(.visible)');
    hidden.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 50 && rect.bottom > -50) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', scrollFallback, { passive: true });

  /* --- PARALLAX --- */
  var heroBg = document.querySelector('.hero-bg img');
  var sakeBg = document.querySelector('.sake-bg img');

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (heroBg && y < window.innerHeight * 1.5) {
      heroBg.style.transform = 'scale(1.08) translateY(' + (y * 0.2) + 'px)';
    }
    if (sakeBg) {
      var rect = sakeBg.parentElement.parentElement.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        sakeBg.style.transform = 'translateY(' + ((progress - 0.5) * 70) + 'px)';
      }
    }
  });

  /* --- THEME PANEL --- */
  var themeToggle = document.getElementById('themeToggle');
  var themeDropdown = document.getElementById('themeDropdown');
  var presets = document.querySelectorAll('.theme-preset');
  var applyCustomBtn = document.getElementById('applyCustom');

  var themes = {
    default: {
      '--bg': '#0a0a0a',
      '--bg-elevated': '#121212',
      '--bg-card': '#161616',
      '--accent': '#c41e2a',
      '--accent-light': '#e03040',
      '--gold': '#d4a843',
      '--gold-light': '#e8c468',
      '--text': '#f5f0e8',
      '--text-muted': '#a09888',
      '--text-dim': '#5a5248',
      '--red-gradient': 'linear-gradient(135deg, #c41e2a 0%, #e03040 50%, #c41e2a 100%)'
    },
    zen: {
      '--bg': '#0f110f',
      '--bg-elevated': '#171a17',
      '--bg-card': '#1c201c',
      '--accent': '#6b8f71',
      '--accent-light': '#88b090',
      '--gold': '#c4b89a',
      '--gold-light': '#d8d0b8',
      '--text': '#eef0ec',
      '--text-muted': '#8a9a88',
      '--text-dim': '#556855',
      '--red-gradient': 'linear-gradient(135deg, #6b8f71 0%, #88b090 50%, #6b8f71 100%)'
    },
    sakura: {
      '--bg': '#1a0f14',
      '--bg-elevated': '#22151c',
      '--bg-card': '#281a22',
      '--accent': '#d4829c',
      '--accent-light': '#e8a0b8',
      '--gold': '#f0c8d8',
      '--gold-light': '#f8e0ea',
      '--text': '#f5eef0',
      '--text-muted': '#a08898',
      '--text-dim': '#6a5562',
      '--red-gradient': 'linear-gradient(135deg, #d4829c 0%, #e8a0b8 50%, #d4829c 100%)'
    },
    indigo: {
      '--bg': '#0a0a14',
      '--bg-elevated': '#12121e',
      '--bg-card': '#181828',
      '--accent': '#4a5fa8',
      '--accent-light': '#6878c0',
      '--gold': '#8b9ad4',
      '--gold-light': '#a8b4e0',
      '--text': '#e8eaf5',
      '--text-muted': '#888da0',
      '--text-dim': '#505568',
      '--red-gradient': 'linear-gradient(135deg, #4a5fa8 0%, #6878c0 50%, #4a5fa8 100%)'
    },
    washi: {
      '--bg': '#f0ebe0',
      '--bg-elevated': '#e5ded2',
      '--bg-card': '#d8d0c4',
      '--accent': '#8b2020',
      '--accent-light': '#a83030',
      '--gold': '#2a2a2a',
      '--gold-light': '#444444',
      '--text': '#1a1510',
      '--text-muted': '#5a5040',
      '--text-dim': '#8a7a68',
      '--red-gradient': 'linear-gradient(135deg, #8b2020 0%, #a83030 50%, #8b2020 100%)'
    }
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      themeDropdown.classList.toggle('open');
    });
  }

  document.addEventListener('click', function (e) {
    if (themeDropdown && !themeDropdown.contains(e.target) && e.target !== themeToggle) {
      themeDropdown.classList.remove('open');
    }
  });

  presets.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-theme');
      applyTheme(themes[name]);
      presets.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      localStorage.setItem('kaze-theme', name);
      localStorage.removeItem('kaze-custom');
    });
  });

  if (applyCustomBtn) {
    applyCustomBtn.addEventListener('click', function () {
      var bg = document.getElementById('customBg').value;
      var accent = document.getElementById('customAccent').value;
      var gold = document.getElementById('customGold').value;
      var text = document.getElementById('customText').value;

      var custom = {
        '--bg': bg,
        '--bg-elevated': lightenColor(bg, 8),
        '--bg-card': lightenColor(bg, 12),
        '--accent': accent,
        '--accent-light': lightenColor(accent, 20),
        '--gold': gold,
        '--gold-light': lightenColor(gold, 20),
        '--text': text,
        '--text-muted': blendColors(text, bg, 0.4),
        '--text-dim': blendColors(text, bg, 0.6),
        '--red-gradient': 'linear-gradient(135deg, ' + accent + ' 0%, ' + lightenColor(accent, 20) + ' 50%, ' + accent + ' 100%)'
      };

      applyTheme(custom);
      presets.forEach(function (b) { b.classList.remove('active'); });
      localStorage.setItem('kaze-custom', JSON.stringify(custom));
      localStorage.removeItem('kaze-theme');
    });
  }

  function applyTheme(vars) {
    var root = document.documentElement;
    Object.keys(vars).forEach(function (key) {
      root.style.setProperty(key, vars[key]);
    });
  }

  function lightenColor(hex, amount) {
    hex = hex.replace('#', '');
    var r = Math.min(255, parseInt(hex.substring(0, 2), 16) + amount);
    var g = Math.min(255, parseInt(hex.substring(2, 4), 16) + amount);
    var b = Math.min(255, parseInt(hex.substring(4, 6), 16) + amount);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function blendColors(c1, c2, ratio) {
    c1 = c1.replace('#', '');
    c2 = c2.replace('#', '');
    var r = Math.round(parseInt(c1.substring(0, 2), 16) * (1 - ratio) + parseInt(c2.substring(0, 2), 16) * ratio);
    var g = Math.round(parseInt(c1.substring(2, 4), 16) * (1 - ratio) + parseInt(c2.substring(2, 4), 16) * ratio);
    var b = Math.round(parseInt(c1.substring(4, 6), 16) * (1 - ratio) + parseInt(c2.substring(4, 6), 16) * ratio);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* Load saved theme */
  var savedTheme = localStorage.getItem('kaze-theme');
  var savedCustom = localStorage.getItem('kaze-custom');

  if (savedCustom) {
    try { applyTheme(JSON.parse(savedCustom)); presets.forEach(function (b) { b.classList.remove('active'); }); } catch (e) {}
  } else if (savedTheme && themes[savedTheme]) {
    applyTheme(themes[savedTheme]);
    presets.forEach(function (b) { b.classList.remove('active'); });
    var active = document.querySelector('[data-theme="' + savedTheme + '"]');
    if (active) active.classList.add('active');
  }

  /* --- SMOOTH SCROLL --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
