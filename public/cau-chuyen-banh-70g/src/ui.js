/**
 * Tactile Paper-and-Pencil HUD Controller, Quiz System, Real-Photo Polaroid Modal,
 * Tasting Card, Audio (PaperSound + FeltPianoPlayer), and Swipe/Keyboard Navigation.
 */
import { PaperSound, hashSeed } from 'papercraft/lib/paper-sound.js';
import { FeltPianoPlayer } from 'papercraft/lib/paper-music.js';
import { buildChuiWorld } from './scene.js';
import { SPREADS, FLAVORS, BASELINE, GALLERY_CARDS, CHUI_SCORE } from './story-data.js';

// ---- Audio Setup (PaperSound + FeltPianoPlayer) -------------------------------------
const sfx = new PaperSound();
const music = new FeltPianoPlayer(CHUI_SCORE);
let sfxOn = true;
let musicOn = true;
let audioUnlocked = false;

function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  sfx.unlock();
  music.unlock();
  if (musicOn) {
    music.start();
  }
}

function playFlap(key, up = true, size = 0.42) {
  if (!sfxOn) return;
  sfx.unlock();
  sfx.flap({ size, up, seed: hashSeed('ui', key, up ? 1 : 0), key });
}

function playChime(notes = [74, 78, 81, 86]) {
  if (!sfxOn) return;
  music.unlock();
  music.chime(notes, { vel: 0.13, step: 0.065 });
}

// ---- Build 3D World -----------------------------------------------------------------
const story = buildChuiWorld();

// ---- DOM References -----------------------------------------------------------------
const bootEl = document.getElementById('boot');
const tapLayer = document.getElementById('taplayer');
const bubbleLayer = document.getElementById('bubblelayer');
const btnMusic = document.getElementById('btn-music');
const btnSfx = document.getElementById('btn-sfx');
const btnQuickOrder = document.getElementById('btn-order-jump');
const origBtn = document.getElementById('orig-btn');
const origImg = document.getElementById('orig-img');
const origLbl = document.getElementById('orig-lbl');
const coverCta = document.getElementById('cover-cta');
const btnOpenBook = document.getElementById('btn-open-book');
const quizBox = document.getElementById('quiz-box');
const quizQ = document.getElementById('quiz-q');
const quizOpts = document.getElementById('quiz-opts');
const quizFeedback = document.getElementById('quiz-feedback');
const tasteCard = document.getElementById('taste-card');
const endOverlay = document.getElementById('end-overlay');
const endGrid = document.getElementById('end-grid');
const btnReplay = document.getElementById('btn-replay');
const btnCopyCode = document.getElementById('btn-copy-code');
const btnShareStory = document.getElementById('btn-share-story');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const pageBadge = document.getElementById('page-badge');
const capText = document.getElementById('cap-text');
const dotsEl = document.getElementById('dots');

// Modal refs
const modalEl = document.getElementById('photo-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

let quizOpen = false;
let currentPhotoMeta = null;
let activeTapNodes = [];
let speechTimer = null;

// ---- Build Progress Dots & Ending Polaroid Gallery ----------------------------------
SPREADS.forEach((sp, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'dot';
  b.setAttribute('aria-label', `Đi tới trang ${sp.badge}`);
  b.addEventListener('click', () => {
    unlockAudio();
    if (quizOpen) closeQuiz();
    navigate(i);
  });
  dotsEl.appendChild(b);
});

GALLERY_CARDS.forEach((card) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ogcard';
  btn.style.setProperty('--r', card.rot);
  btn.innerHTML = `
    <span class="washi" aria-hidden="true"></span>
    <img src="${card.image}" alt="${card.caption}" loading="lazy">
    <span class="oglbl">${card.label}</span>
  `;
  btn.addEventListener('click', () => {
    unlockAudio();
    playFlap('gallery-' + card.id, true, 0.35);
    openPhotoModal(card);
  });
  endGrid.appendChild(btn);
});

// ---- Audio Controls -----------------------------------------------------------------
btnMusic.addEventListener('click', () => {
  unlockAudio();
  musicOn = !musicOn;
  btnMusic.setAttribute('aria-pressed', String(musicOn));
  music.setMuted(!musicOn);
  if (musicOn && !music.running) music.start();
  playFlap('toggle-music', musicOn, 0.25);
});

btnSfx.addEventListener('click', () => {
  unlockAudio();
  sfxOn = !sfxOn;
  btnSfx.setAttribute('aria-pressed', String(sfxOn));
  if (sfxOn) playFlap('toggle-sfx', true, 0.25);
});

btnQuickOrder.addEventListener('click', () => {
  unlockAudio();
  if (quizOpen) closeQuiz();
  navigate(SPREADS.length - 1);
});

// ---- Speech Bubble Helper -----------------------------------------------------------
function showSpeech(worldPos, text, color = '#fbf4df', ms = 3400) {
  bubbleLayer.innerHTML = '';
  if (speechTimer) clearTimeout(speechTimer);
  const el = document.createElement('div');
  el.className = 'speech-pop';
  el.style.setProperty('--sb', color);
  el.textContent = text;
  el.dataset.wx = worldPos.x;
  el.dataset.wy = worldPos.y;
  el.dataset.wz = worldPos.z;
  if (worldPos.followHero) el.dataset.followHero = '1';
  bubbleLayer.appendChild(el);
  positionSpeechEl(el);
  speechTimer = setTimeout(() => {
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 260);
  }, ms);
}

function positionSpeechEl(el) {
  let wx = Number(el.dataset.wx);
  let wz = Number(el.dataset.wz);
  if (el.dataset.followHero === '1') {
    const hp = story.getHeroPos();
    wx = hp.x;
    wz = hp.z;
  }
  const p = story.projectWorld(wx, Number(el.dataset.wy), wz);
  const clampedX = Math.round(Math.max(120, Math.min(window.innerWidth - 120, p.x)));
  const clampedY = Math.round(Math.max(82, Math.min(window.innerHeight - 170, p.y)));
  el.style.left = `${clampedX}px`;
  el.style.top = `${clampedY}px`;
}

// ---- Photo Lightbox Modal (Real Chúi Cake Photos + Macro Table!) --------------------
function openPhotoModal(meta) {
  modalImg.src = meta.image;
  modalImg.alt = meta.caption || meta.label || 'Bánh Tiệm Bánh Chúi';
  modalTitle.textContent = meta.caption || meta.label;

  const fl = meta.flavorKey ? FLAVORS[meta.flavorKey] : null;
  if (fl) {
    modalBody.innerHTML = `
      <p class="m-desc">${fl.summary}</p>
      <div class="m-macros">
        <span><strong>${fl.protein}</strong> Đạm</span>
        <span><strong>${fl.calories}</strong></span>
        <span><strong>${fl.sugar}</strong></span>
        <span><strong>${fl.fiber}</strong></span>
      </div>
      <div class="m-compare">
        So với ${BASELINE.name}: <strong>${BASELINE.calories}</strong> · chỉ <strong>${BASELINE.protein} đạm</strong> · tới <strong>${BASELINE.sugar} đường</strong>
      </div>
      <ul class="m-ing">
        ${fl.ingredients.map((i) => `<li>${i}</li>`).join('')}
      </ul>
    `;
  } else {
    modalBody.innerHTML = `
      <p class="m-desc">${meta.summary || ''}</p>
      <ul class="m-ing">
        ${(meta.highlights || []).map((i) => `<li>${i}</li>`).join('')}
      </ul>
    `;
  }
  modalEl.hidden = false;
  requestAnimationFrame(() => modalEl.classList.add('is-open'));
}

function closePhotoModal() {
  playFlap('modal-close', false, 0.35);
  modalEl.classList.remove('is-open');
  setTimeout(() => { modalEl.hidden = true; }, 260);
}

origBtn.addEventListener('click', () => {
  unlockAudio();
  if (!currentPhotoMeta) return;
  playFlap('orig-open', true, 0.38);
  if (currentPhotoMeta.galleryId) {
    const gc = GALLERY_CARDS.find((c) => c.id === currentPhotoMeta.galleryId);
    if (gc) return openPhotoModal(gc);
  }
  openPhotoModal(currentPhotoMeta);
});

modalClose.addEventListener('click', closePhotoModal);
modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) closePhotoModal();
});

// ---- Quiz Paper Bubble System -------------------------------------------------------
function openQuiz(quizCfg, onCorrect) {
  quizOpen = true;
  btnNext.disabled = true;
  quizBox.hidden = false;
  quizBox.dataset.side = quizCfg.side || 'l';
  quizBox.style.setProperty('--qbg', quizCfg.bg || '#f8e6a8');
  quizQ.textContent = quizCfg.question;
  quizFeedback.hidden = true;
  quizFeedback.textContent = '';
  quizOpts.innerHTML = '';

  quizCfg.options.forEach((opt, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'qopt';
    b.style.setProperty('--i', idx);
    b.textContent = opt.label;
    b.addEventListener('click', () => {
      unlockAudio();
      if (opt.correct) {
        b.classList.add('is-ok');
        playChime([74, 78, 81, 86]);
        quizFeedback.hidden = false;
        quizFeedback.className = 'qfb is-ok';
        quizFeedback.textContent = quizCfg.okMsg;
        capText.textContent = quizCfg.okMsg;
        setTimeout(() => {
          closeQuiz();
          onCorrect();
        }, 900);
      } else {
        b.classList.remove('is-no');
        void b.offsetWidth;
        b.classList.add('is-no');
        playFlap('quiz-no-' + idx, false, 0.25);
        quizFeedback.hidden = false;
        quizFeedback.className = 'qfb is-no';
        quizFeedback.textContent = `. . . 💧 ${quizCfg.wrongMsg}`;
      }
    });
    quizOpts.appendChild(b);
  });
  playFlap('quiz-open', true, 0.4);
}

function closeQuiz() {
  quizOpen = false;
  quizBox.hidden = true;
  updateNavButtons();
}

// ---- Spread 6 Tasting Card Helper ---------------------------------------------------
function showTasteCard(fl) {
  tasteCard.hidden = false;
  tasteCard.style.setProperty('--taccent', fl.accent);
  tasteCard.style.setProperty('--ttint', fl.tint);
  tasteCard.innerHTML = `
    <div class="tc-head">
      <img src="${fl.image}" alt="${fl.name}">
      <div>
        <span class="tc-badge">${fl.badge}</span>
        <h3>${fl.name}</h3>
      </div>
    </div>
    <p class="tc-desc">${fl.summary}</p>
    <div class="tc-stats">
      <span><strong>${fl.calories}</strong></span>
      <span><strong>${fl.protein}</strong> đạm</span>
      <span><strong>${fl.sugar}</strong></span>
      <span><strong>${fl.fiber}</strong></span>
    </div>
  `;
}

// ---- 3D-Projected Tapzones ----------------------------------------------------------
function rebuildTapzones() {
  tapLayer.innerHTML = '';
  activeTapNodes = [];
  if (quizOpen) return;

  const targets = story.getTapTargets();
  for (const t of targets) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tapzone' + (t.big ? ' is-big' : '') + (t.subtle ? ' is-subtle' : '');
    btn.setAttribute('aria-label', t.label);
    btn.title = t.label;
    if (t.ring) {
      btn.innerHTML = `<span class="hintring" aria-hidden="true"></span>`;
    }
    btn.addEventListener('click', () => {
      unlockAudio();
      handleTap(t.id, t);
    });
    tapLayer.appendChild(btn);
    activeTapNodes.push({ el: btn, target: t });
  }
  projectAllTapzones();
}

function projectAllTapzones() {
  const hp = story.getHeroPos();
  for (const item of activeTapNodes) {
    const tx = item.target.followHero ? hp.x : item.target.x;
    const tz = item.target.followHero ? hp.z : item.target.z;
    const p = story.projectWorld(tx, item.target.y, tz);
    item.el.style.left = `${Math.round(p.x)}px`;
    item.el.style.top = `${Math.round(p.y)}px`;
    item.el.style.opacity = p.visible ? '1' : '0';
    item.el.style.pointerEvents = p.visible ? 'auto' : 'none';
  }
  const sb = bubbleLayer.firstElementChild;
  if (sb) positionSpeechEl(sb);
}

story.setProjectCallback(projectAllTapzones);

// ---- Handle 3D Scene Interactions ---------------------------------------------------
function handleTap(id, target) {
  const sp = story.getSpread();

  if (id === 'open-book') {
    playFlap('open-book', true, 0.7);
    playChime([67, 71, 74, 79]);
    navigate(1);
    return;
  }

  if (id === 'p1-chui') {
    story.triggerP1Inspect();
    playFlap('p1-chui', true, 0.36);
    showSpeech({ followHero: true, x: target.x, y: target.y + 1.8, z: target.z }, 'Ước gì có chiếc bánh chuối mềm ấm nhẹ bụng nhỉ!', '#fbe4dc');
    capText.textContent = sp.captionDone;
    rebuildTapzones();
    return;
  }

  if (id === 'p2-cheer') {
    const res = story.triggerP2Cheer();
    playChime(res.done ? [67, 71, 74, 79, 83] : [72 + res.taps * 2, 76 + res.taps * 2]);
    if (res.done) {
      showSpeech({ followHero: true, x: target.x, y: target.y + 1.8, z: target.z }, 'Nắng lên rồi! Đi tìm bánh chuối thật thôi!', '#f9e7a8');
      capText.textContent = sp.captionDone;
      rebuildTapzones();
    } else {
      showSpeech({ followHero: true, x: target.x, y: target.y + 1.8, z: target.z }, `Cố lên Bé Chúi! (${res.taps}/3)`, '#e4dff6', 1800);
      capText.textContent = sp.captionStep[res.taps - 1];
    }
    return;
  }

  if (id === 'easter-baker') {
    story.triggerBakerPeek();
    playChime([76, 81]);
    showSpeech(
      { x: target.x, y: target.y + 1.9, z: target.z },
      'Tụi mình nướng tươi mỗi ngày ở Hóc Môn, 0% bột mì trắng đó!',
      '#f6ecd5',
      3800
    );
    return;
  }

  if (id === 'p3-banana') {
    story.triggerP3Solved();
    playChime([72, 76, 79, 84]);
    capText.textContent = sp.captionDone;
    showSpeech({ x: target.x, y: target.y + 1.6, z: target.z }, 'Chuối Laba chín thơm ngọt dịu quá đi!', '#f9e7a8', 3600);
    rebuildTapzones();
    return;
  }

  if (id === 'p4-fronds') {
    openQuiz(sp.quiz, () => {
      story.triggerP4Reveal();
      playFlap('reveal-bakery', true, 0.75);
      capText.textContent = sp.captionDone;
      showSpeech({ x: 18.6, y: 5.5, z: -13.0 }, 'Xưởng Nướng Chúi 165°C đây rồi!', '#f9e7a8', 3600);
      rebuildTapzones();
    });
    return;
  }

  if (id === 'p5-oven') {
    story.triggerP5Bake();
    playFlap('oven-bake', true, 0.55);
    playChime([71, 74, 79, 83]);
    capText.textContent = sp.captionDone;
    showSpeech({ x: 18.6, y: 5.2, z: -12.0 }, 'Ting! 165°C · 16 phút — thơm lừng cả góc bếp!', '#ffe4a8', 3800);
    rebuildTapzones();
    return;
  }

  if (id === 'p6-vani' || id === 'p6-socola' || id === 'p6-matcha') {
    const key = id.replace('p6-', '');
    const res = story.triggerP6Taste(key);
    playChime(key === 'vani' ? [72, 76, 79] : key === 'socola' ? [69, 73, 76] : [74, 78, 81]);
    showTasteCard(res.flavor);
    // Swap top-left real photo polaroid to the flavor just tasted!
    currentPhotoMeta = {
      thumbLabel: res.flavor.shortName,
      caption: `${res.flavor.name} (70g · ${res.flavor.protein} đạm)`,
      image: res.flavor.image,
      flavorKey: key,
    };
    origImg.src = currentPhotoMeta.image;
    origLbl.textContent = currentPhotoMeta.thumbLabel;
    if (res.done) {
      capText.textContent = sp.captionDone;
      playChime([72, 76, 79, 84]);
    } else {
      capText.textContent = `Ngon quá! Bạn vừa nếm ${res.flavor.name} (${res.flavor.protein} đạm). Chạm tiếp vị còn lại nhé (${res.count}/3).`;
    }
    rebuildTapzones();
    return;
  }

  if (id === 'p7-box') {
    story.triggerP7Solved();
    playFlap('box-open', true, 0.5);
    playChime([72, 76, 79, 84]);
    capText.textContent = sp.captionDone;
    showSpeech({ x: target.x, y: target.y + 2.0, z: target.z }, 'Thắt nơ xong rồi — tươi ngon trọn 7 ngày!', '#d8ecc4', 3800);
    rebuildTapzones();
    return;
  }

  if (id === 'p8-celebrate') {
    story.triggerP8Celebrate();
    playChime([67, 71, 74, 79, 83, 86]);
    capText.textContent = sp.captionDone;
    showSpeech({ followHero: true, x: target.x, y: target.y + 2.2, z: target.z }, '15g ĐẠM MỖI BÁNH 70G — KHỎE RE!! 💪🍌', '#f9e7a8', 4200);
    rebuildTapzones();
  }
}

// ---- Navigation & HUD Sync ----------------------------------------------------------
function updateNavButtons() {
  const idx = story.getSpreadIndex();
  btnPrev.disabled = idx === 0 || quizOpen;
  btnNext.disabled = idx === SPREADS.length - 1 || quizOpen;

  Array.from(dotsEl.children).forEach((d, i) => {
    d.classList.toggle('is-active', i === idx);
    d.setAttribute('aria-current', i === idx ? 'step' : 'false');
  });
}

function syncSpreadUI() {
  const idx = story.getSpreadIndex();
  const sp = SPREADS[idx];
  pageBadge.textContent = sp.badge;

  // Caption state
  if (sp.id === 'p2' && !story.isCompleted('p2') && story.getP2Taps() > 0) {
    capText.textContent = sp.captionStep[story.getP2Taps() - 1];
  } else if (story.isCompleted(sp.id) && sp.captionDone) {
    capText.textContent = sp.captionDone;
  } else {
    capText.textContent = sp.caption;
  }

  // Cover CTA
  coverCta.hidden = sp.id !== 'cover';

  // Ending gallery & ordering sheet
  endOverlay.hidden = sp.id !== 'end';

  // Spread 6 tasting card
  if (sp.id !== 'p6') {
    tasteCard.hidden = true;
  }

  // Top-left taped real-photo polaroid
  if (sp.photo) {
    currentPhotoMeta = sp.photo;
    origImg.src = sp.photo.image;
    origLbl.textContent = sp.photo.thumbLabel;
    origBtn.hidden = false;
  } else {
    currentPhotoMeta = null;
    origBtn.hidden = true;
  }

  bubbleLayer.innerHTML = '';
  updateNavButtons();
  rebuildTapzones();
}

function navigate(nextIdx) {
  const prevIdx = story.getSpreadIndex();
  if (nextIdx === prevIdx) return;
  if (quizOpen) closeQuiz();
  story.goTo(nextIdx);
  playFlap(`page-${nextIdx}`, nextIdx > prevIdx, 0.55);
  syncSpreadUI();
}

btnOpenBook.addEventListener('click', () => {
  unlockAudio();
  playFlap('cover-open', true, 0.72);
  playChime([67, 71, 74, 79]);
  navigate(1);
});

btnPrev.addEventListener('click', () => {
  unlockAudio();
  navigate(story.getSpreadIndex() - 1);
});

btnNext.addEventListener('click', () => {
  unlockAudio();
  navigate(story.getSpreadIndex() + 1);
});

btnReplay.addEventListener('click', () => {
  unlockAudio();
  playFlap('replay', false, 0.65);
  story.restartStory();
  syncSpreadUI();
});

if (btnCopyCode) {
  btnCopyCode.addEventListener('click', async () => {
    unlockAudio();
    playChime([74, 79, 83]);
    try {
      await navigator.clipboard.writeText('CHUI3D');
      btnCopyCode.querySelector('span').textContent = '✓ Đã chép mã CHUI3D!';
    } catch {
      btnCopyCode.querySelector('span').textContent = 'Mã: CHUI3D';
    }
    setTimeout(() => {
      btnCopyCode.querySelector('span').textContent = '📋 Chép mã CHUI3D';
    }, 2800);
  });
}

if (btnShareStory) {
  btnShareStory.addEventListener('click', async () => {
    unlockAudio();
    playFlap('share', true, 0.35);
    const shareUrl = window.location.origin + '/cau-chuyen-banh-70g/';
    const shareData = {
      title: 'Chúi & Chiếc Bánh 70g — Sách Nổi 3D Tiệm Bánh Chúi',
      text: 'Mở cuốn sách giấy nổi 3D dễ thương của Tiệm Bánh Chúi ở Hóc Môn nè — đọc tới trang cuối có quà tặng bánh 70g đó!',
      url: shareUrl,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareUrl);
        btnShareStory.querySelector('span').textContent = '✓ Đã chép link sách!';
        setTimeout(() => {
          btnShareStory.querySelector('span').textContent = '📤 Rủ bạn đọc';
        }, 2800);
      }
    } catch { /* user cancelled share sheet */ }
  });
}

// Keyboard shortcuts (ArrowLeft / ArrowRight / Escape)
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalEl.hidden) {
    closePhotoModal();
    return;
  }
  if (!modalEl.hidden || quizOpen) return;
  if (e.key === 'ArrowRight') {
    unlockAudio();
    navigate(story.getSpreadIndex() + 1);
  } else if (e.key === 'ArrowLeft') {
    unlockAudio();
    navigate(story.getSpreadIndex() - 1);
  }
});

// Touch swipe left / right across the storybook
let swipeX = null;
let swipeY = null;
addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, a, .modal-card, .end-overlay, .quiz')) return;
  swipeX = e.clientX;
  swipeY = e.clientY;
});
addEventListener('pointerup', (e) => {
  if (swipeX === null) return;
  const dx = e.clientX - swipeX;
  const dy = e.clientY - swipeY;
  swipeX = null;
  swipeY = null;
  if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4 && modalEl.hidden && !quizOpen) {
    unlockAudio();
    if (dx < 0) navigate(story.getSpreadIndex() + 1);
    else navigate(story.getSpreadIndex() - 1);
  }
});

// Initial UI sync & smooth boot curtain lift
syncSpreadUI();
requestAnimationFrame(() => {
  setTimeout(() => {
    bootEl.classList.add('is-done');
    setTimeout(() => bootEl.remove(), 550);
  }, 420);
});

