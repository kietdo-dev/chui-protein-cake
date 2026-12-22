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

function initChuiGuide() {
  const guide = document.querySelector('[data-chui-guide]');
  if (!guide) return;

  try {
    if (sessionStorage.getItem('chui-guide-dismissed') === '1') {
      guide.hidden = true;
      return;
    }
  } catch { /* ignore storage restrictions */ }

  const textEl = guide.querySelector('[data-chui-text]');
  const closeBtn = guide.querySelector('[data-chui-close]');

  const WHISPERS = [
    'Nghe Chúi kể chuyện 70g không?',
    'Ghé sách giấy 3D xem lò 165°C nha',
    'Đi thăm vườn chuối Laba với Chúi hông?',
  ];

  let dismissed = false;
  let hovered = false;
  let greetCount = 0;
  let lastGreetAt = 0;
  let hideTimer = null;

  function setShyPeek() {
    if (dismissed) return;
    guide.classList.remove('is-greeting');
    guide.classList.add('is-peeking');
  }

  function greet(line) {
    if (dismissed) return;
    if (textEl && line) textEl.textContent = line;
    guide.classList.add('is-peeking', 'is-greeting');
    lastGreetAt = Date.now();
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (!hovered && !dismissed) setShyPeek();
    }, 4500);
  }

  // Calm initial appearance: softly tuck into shy peek after 2.2s,
  // then offer one brief friendly hello once the reader starts browsing.
  setTimeout(() => {
    if (dismissed) return;
    greet(WHISPERS[0]);
    greetCount = 1;
  }, 2400);

  // At most ONE more quiet hello deep down the page (never an annoying repeating timer)
  let scrollTick = null;
  window.addEventListener(
    'scroll',
    () => {
      if (dismissed || hovered || greetCount >= 2) return;
      if (Date.now() - lastGreetAt < 14000) return;
      clearTimeout(scrollTick);
      scrollTick = setTimeout(() => {
        if (dismissed || hovered || greetCount >= 2) return;
        const progress = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
        if (progress > 0.45) {
          greetCount = 2;
          greet(WHISPERS[1]);
        }
      }, 650);
    },
    { passive: true },
  );

  // Hovering over Bé Chúi's shy peeking head lets him pop up naturally anytime
  guide.addEventListener('pointerenter', () => {
    hovered = true;
    clearTimeout(hideTimer);
  });

  guide.addEventListener('pointerleave', () => {
    hovered = false;
    if (!dismissed) {
      hideTimer = setTimeout(setShyPeek, 1200);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dismissed = true;
      clearTimeout(hideTimer);
      guide.classList.remove('is-greeting', 'is-peeking');
      setTimeout(() => { guide.hidden = true; }, 450);
      try { sessionStorage.setItem('chui-guide-dismissed', '1'); } catch { /* ignore */ }
    });
  }
}

let animScope = null;

function boot() {
  initHeader();
  initMobileMenu();
  initContactForms();
  initSplashAndHero();
  initChuiGuide();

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
