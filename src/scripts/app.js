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

function initContactForms() {
  const forms = document.querySelectorAll('form[data-netlify-form]');
  if (!forms.length) return;

  const params = new URLSearchParams(window.location.search);
  const sentParam = params.get('sent') === '1';

  forms.forEach((form) => {
    const statusEl = form.querySelector('[data-form-status]');
    const submitBtn = form.querySelector('button[type="submit"]');

    if (sentParam && statusEl) {
      statusEl.hidden = false;
      statusEl.className = 'form-status is-success';
      statusEl.textContent = 'Cảm ơn bạn đã gửi góp ý! Chúi đã nhận được thông tin và sẽ phản hồi sớm nhất.';
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang gửi...';
      }
      if (statusEl) {
        statusEl.hidden = true;
        statusEl.className = 'form-status';
      }

      try {
        const formData = new FormData(form);
        const body = new URLSearchParams(formData).toString();
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body,
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        form.reset();
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.className = 'form-status is-success';
          statusEl.textContent = 'Cảm ơn bạn! Chúi đã nhận được góp ý và sẽ phản hồi sớm nhất qua thông tin bạn để lại.';
        }
      } catch {
        const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.className = 'form-status is-error';
          statusEl.textContent = isLocal
            ? 'Đang chạy môi trường máy cục bộ (localhost) — Netlify Forms sẽ tự hoạt động và gửi về mail ngay sau khi deploy lên Netlify.'
            : 'Chưa gửi được lời nhắn lúc này. Bạn thử lại sau vài giây hoặc nhắn trực tiếp Zalo 0398608803 giúp Chúi nhé.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  });
}

let animScope = null;

function boot() {
  initHeader();
  initMobileMenu();
  initContactForms();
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
