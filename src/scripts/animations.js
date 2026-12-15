/**
 * Anime.js v4/v5 motion layer for MỊN.
 * Restrained minimalist motion: zero bounce, zero overshoot.
 */
import {
  animate,
  createTimeline,
  onScroll,
  splitText,
  stagger,
  createScope,
  cubicBezier,
} from 'animejs';

const EASE_OUT_SMOOTH = cubicBezier(0.22, 1, 0.36, 1);
const EASE_CURTAIN = cubicBezier(0.76, 0, 0.24, 1);

function observeOnce(targets, onEnter, threshold = 0.14) {
  const list = Array.from(targets);
  if (!list.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        onEnter(entry.target);
      });
    },
    { threshold, rootMargin: '0px 0px -32px 0px' },
  );

  list.forEach((el) => observer.observe(el));
}

export function initSplashAndHero() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const curtain = document.querySelector('.intro-curtain');

  if (prefersReduced) {
    document.documentElement.classList.remove('has-splash');
    if (curtain) curtain.remove();
    return;
  }

  const runHeroEntrance = (startDelay = 0) => {
    const heroTitle = document.querySelector('.hero__title');
    if (heroTitle) {
      const split = splitText(heroTitle, {
        words: { wrap: 'clip' },
      });
      split.addEffect(() => {
        return animate(split.words, {
          y: ['40%', '0%'],
          duration: 820,
          delay: stagger(55, { start: startDelay }),
          ease: EASE_OUT_SMOOTH,
        });
      });
    }

    const heroSub = document.querySelectorAll('.hero__pill, .hero__subtitle, .hero .btn-group, .hero-trust');
    if (heroSub.length) {
      animate(heroSub, {
        y: [14, 0],
        duration: 740,
        delay: stagger(70, { start: startDelay + 120 }),
        ease: EASE_OUT_SMOOTH,
      });
    }

    const heroCircles = document.querySelectorAll('.hero__circle');
    if (heroCircles.length) {
      animate(heroCircles, {
        scale: [0.94, 1],
        duration: 950,
        delay: stagger(80, { start: startDelay + 100 }),
        ease: EASE_OUT_SMOOTH,
      });
    }
  };

  if (curtain) {
    const tl = createTimeline({
      onComplete: () => {
        document.documentElement.classList.remove('has-splash');
        curtain.remove();
      },
    });

    tl.add('.intro-curtain__mark', {
      y: [14, 0],
      opacity: [0, 1],
      duration: 460,
      ease: EASE_OUT_SMOOTH,
    })
      .add(
        '.intro-curtain__line',
        {
          scaleX: [0, 1],
          duration: 440,
          ease: EASE_OUT_SMOOTH,
        },
        '-=300',
      )
      .add(
        '.intro-curtain__sub',
        {
          y: [8, 0],
          opacity: [0, 1],
          duration: 400,
          ease: EASE_OUT_SMOOTH,
        },
        '-=260',
      )
      .add(
        curtain,
        {
          y: ['0%', '-100%'],
          duration: 600,
          ease: EASE_CURTAIN,
        },
        '+=260',
      );

    runHeroEntrance(660);
  } else {
    runHeroEntrance(0);
  }
}

export function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return null;

  const scope = createScope({ root: document.body }).add(() => {
    // 1. One-shot smooth scroll reveals
    observeOnce(document.querySelectorAll('[data-reveal]'), (el) => {
      animate(el, {
        y: [18, 0],
        duration: 680,
        ease: EASE_OUT_SMOOTH,
      });
    });

    // 2. Staggered group entrances (one-shot, zero bounce)
    const groups = [
      { selector: '.menu-grid', items: '.menu-card', y: 20, delay: 80 },
      { selector: '.feature-rows', items: '.feature-row', y: 16, delay: 70 },
      { selector: '.compare-table tbody', items: 'tr', y: 12, delay: 45 },
      { selector: '.process-row', items: '.process-card', y: 18, delay: 75 },
      { selector: '.faq-list', items: '.faq-item', y: 14, delay: 50 },
    ];

    groups.forEach(({ selector, items, y, delay }) => {
      const wrap = document.querySelector(selector);
      if (!wrap) return;
      observeOnce([wrap], (container) => {
        const targets = container.querySelectorAll(items);
        if (!targets.length) return;
        animate(targets, {
          y: [y, 0],
          duration: 660,
          delay: stagger(delay),
          ease: EASE_OUT_SMOOTH,
        });
      });
    });

    // 3. Count-up stats (one-shot)
    observeOnce(
      document.querySelectorAll('[data-count-to]'),
      (el) => {
        const target = Number(el.dataset.countTo || 0);
        const prefix = el.dataset.countPrefix || '';
        const suffix = el.dataset.countSuffix || '';
        const counter = { val: 0 };
        animate(counter, {
          val: target,
          duration: 800,
          ease: EASE_OUT_SMOOTH,
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${prefix}${target}${suffix}`;
          },
        });
      },
      0.25,
    );

    // 4. Subtle 1:1 scroll-locked image parallax
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      animate(el, {
        y: [-10, 10],
        ease: 'linear',
        autoplay: onScroll({
          target: el,
          enter: 'bottom top',
          leave: 'top bottom',
          sync: true,
        }),
      });
    });
  });

  return scope;
}

export function animateMobileMenu(menuEl, isOpen) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const links = menuEl.querySelectorAll('.mobile-menu__link');

  if (prefersReduced) {
    menuEl.classList.toggle('is-open', isOpen);
    return;
  }

  if (isOpen) {
    menuEl.classList.add('is-open');
    const tl = createTimeline();
    tl.add(menuEl, {
      opacity: [0, 1],
      duration: 260,
      ease: EASE_OUT_SMOOTH,
    }).add(
      links,
      {
        y: [14, 0],
        opacity: [0, 1],
        duration: 360,
        delay: stagger(45),
        ease: EASE_OUT_SMOOTH,
      },
      '-=120',
    );
  } else {
    animate(menuEl, {
      opacity: [1, 0],
      duration: 200,
      ease: EASE_OUT_SMOOTH,
      onComplete: () => {
        menuEl.classList.remove('is-open');
      },
    });
  }
}
