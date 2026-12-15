import '../styles/main.css';
import { animateMobileMenu, initSplashAndHero, initScrollAnimations } from './animations.js';

function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let ticking = false;
  const update = () => {
    header.classList.toggle('is-compact', window.scrollY > 40);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

function initMobileMenu() {
  const toggleBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const menuEl = document.getElementById('mobile-menu');
  if (!toggleBtn || !closeBtn || !menuEl) return;

  const setMenuState = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    menuEl.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    animateMobileMenu(menuEl, open);
    if (open) {
      closeBtn.focus();
    } else {
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener('click', () => setMenuState(true));
  closeBtn.addEventListener('click', () => setMenuState(false));

  menuEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuEl.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}

let animScope = null;

function boot() {
  initHeader();
  initMobileMenu();
  initSplashAndHero();

  const startScrollAnims = () => {
    animScope = initScrollAnimations();
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(startScrollAnims, { timeout: 300 });
  } else {
    setTimeout(startScrollAnims, 50);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

window.addEventListener('pagehide', () => {
  if (animScope && typeof animScope.revert === 'function') {
    animScope.revert();
  }
});
