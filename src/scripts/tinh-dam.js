/**
 * Interactive Daily Protein & Calorie Calculator + 9:16 Story Card Generator
 * for Tiệm Bánh Chúi (/tinh-dam/).
 * Uses Mifflin-St Jeor BMR/TDEE + evidence-based protein targets (1.5–2.0 g/kg).
 */

const ACTIVITY_LABELS = {
  1.2: 'Văn phòng · Ít vận động',
  1.375: 'Tập nhẹ 1–3 buổi/tuần',
  1.55: 'Tập đều 3–5 buổi/tuần',
  1.725: 'Tập nặng 6–7 buổi/tuần',
};

const GOALS = {
  cut: {
    label: 'Giảm mỡ giữ cơ',
    kcalDelta: -350,
    proteinPerKg: 1.8,
    persona: 'Hệ Giảm Mỡ Thông Minh',
    flavor: {
      name: 'Bánh Protein Chuối Matcha',
      short: 'Chuối Matcha Uji',
      protein: 13,
      calories: 154,
      sugar: '3,6g',
      slug: 'banh-protein-chuoi-matcha',
      accent: '#456037',
      reason: 'Ít calo nhất (154 kcal), chỉ 3,6g đường và giàu chất xơ 4,6g giúp no êm cả buổi chiều.',
    },
  },
  maintain: {
    label: 'Giữ dáng & ăn lành mạnh',
    kcalDelta: 0,
    proteinPerKg: 1.5,
    persona: 'Hệ Văn Phòng Tỉnh Táo 3H Chiều',
    flavor: {
      name: 'Bánh Protein Chuối Socola',
      short: 'Chuối Socola Cacao',
      protein: 14,
      calories: 159,
      sugar: '3,8g',
      slug: 'banh-protein-chuoi-socola',
      accent: '#5C3626',
      reason: 'Cacao nguyên chất 8% thơm đậm, xua tan cơn thèm trà sữa mà chỉ 159 kcal & 14g đạm.',
    },
  },
  gain: {
    label: 'Tăng cơ săn chắc',
    kcalDelta: 250,
    proteinPerKg: 2.0,
    persona: 'Hệ Tập Gym Nạp Đạm Nhanh',
    flavor: {
      name: 'Bánh Protein Chuối Vani',
      short: 'Chuối Vani Madagascar',
      protein: 15,
      calories: 157,
      sugar: '4g',
      slug: 'banh-protein-chuoi-vani',
      accent: '#9E3F20',
      reason: 'Đạm cao nhất nhà Chúi (15g đạm/70g) cùng 15g carb chuối Laba — chuẩn bài trước và sau tập.',
    },
  },
};

function computeMacro({ sex, weight, height, age, activity, goal }) {
  // Mifflin-St Jeor BMR
  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161);
  const tdee = bmr * activity;
  const g = GOALS[goal] || GOALS.maintain;
  const targetKcal = Math.max(1200, Math.round((tdee + g.kcalDelta) / 10) * 10);
  const targetProtein = Math.round(weight * g.proteinPerKg);
  const snackProtein = Math.min(25, Math.max(13, Math.round(targetProtein * 0.16)));

  // Pick optimal flavor: if high protein need (>= 110g) recommend Vani 15g!
  const flavor = targetProtein >= 115 && goal !== 'cut' ? GOALS.gain.flavor : g.flavor;
  const pctOneCake = Math.round((flavor.protein / targetProtein) * 100);
  const eggsEq = (flavor.protein / 6).toFixed(1).replace('.', ',');

  return {
    tdee: Math.round(tdee / 10) * 10,
    targetKcal,
    targetProtein,
    snackProtein,
    goalLabel: g.label,
    persona: g.persona,
    flavor,
    pctOneCake,
    eggsEq,
  };
}

function fmtInt(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Draw crisp 1080x1920 9:16 Story Card onto Canvas 2D
function renderStoryCard(canvas, data, userName, mascotImg) {
  const W = 1080;
  const H = 1920;
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');

  // 1) Warm parchment paper background
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#F9F2E2');
  bg.addColorStop(0.55, '#F3E7CE');
  bg.addColorStop(1, '#EAD9B8');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // Subtle decorative warm glow circles
  const glow = g.createRadialGradient(W * 0.78, H * 0.24, 20, W * 0.78, H * 0.24, 420);
  glow.addColorStop(0, 'rgba(226, 181, 70, 0.28)');
  glow.addColorStop(1, 'rgba(226, 181, 70, 0)');
  g.fillStyle = glow;
  g.fillRect(0, 0, W, H);

  // Outer dashed papercraft frame
  g.save();
  g.strokeStyle = 'rgba(158, 63, 32, 0.36)';
  g.lineWidth = 4;
  g.setLineDash([16, 14]);
  g.beginPath();
  g.roundRect(46, 46, W - 92, H - 92, 42);
  g.stroke();
  g.restore();

  // Top brand pill (dynamically sized for generous breathing room)
  const brandLabel = 'TIỆM BÁNH CHÚI · BẢNG MACRO CÁ NHÂN';
  g.font = '700 25px "Be Vietnam Pro", system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const brandPillW = Math.min(860, Math.max(640, Math.ceil(g.measureText(brandLabel).width) + 84));
  g.fillStyle = 'rgba(158, 63, 32, 0.12)';
  g.beginPath();
  g.roundRect((W - brandPillW) / 2, 126, brandPillW, 64, 32);
  g.fill();
  g.fillStyle = '#9E3F20';
  g.fillText(brandLabel, W / 2, 159);

  // Mascot Bé Chúi 3D cutout centered proudly
  if (mascotImg && mascotImg.complete && mascotImg.naturalWidth > 0) {
    const mw = 310;
    const mh = Math.round((mw * mascotImg.naturalHeight) / mascotImg.naturalWidth);
    g.save();
    g.shadowColor = 'rgba(61, 36, 25, 0.22)';
    g.shadowBlur = 24;
    g.shadowOffsetX = 6;
    g.shadowOffsetY = 14;
    g.drawImage(mascotImg, (W - mw) / 2, 224, mw, mh);
    g.restore();
  }

  // User Name + Persona Headline
  const cleanName = (userName || '').trim();
  const greetLine = cleanName ? `Mục tiêu dinh dưỡng của ${cleanName}` : 'Mục tiêu dinh dưỡng mỗi ngày của bạn';
  g.fillStyle = '#6B4E3D';
  g.font = '600 32px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText(greetLine, W / 2, 595, 920);

  g.fillStyle = '#3D2419';
  g.font = '800 54px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText(data.persona.toUpperCase(), W / 2, 666, 940);

  // 2 Big Metric Cards (Protein & Calories)
  const cardY = 740;
  const cardH = 290;
  const drawCard = (x, w, bgCol, borderCol, label, val, sub, valCol) => {
    g.save();
    g.shadowColor = 'rgba(61, 36, 25, 0.14)';
    g.shadowBlur = 20;
    g.shadowOffsetY = 10;
    g.fillStyle = bgCol;
    g.beginPath();
    g.roundRect(x, cardY, w, cardH, 32);
    g.fill();
    g.restore();
    g.strokeStyle = borderCol;
    g.lineWidth = 3;
    g.beginPath();
    g.roundRect(x, cardY, w, cardH, 32);
    g.stroke();

    g.fillStyle = '#7A5B47';
    g.font = '700 26px "Be Vietnam Pro", system-ui, sans-serif';
    g.fillText(label, x + w / 2, cardY + 62);

    g.fillStyle = valCol;
    g.font = '800 84px "Be Vietnam Pro", system-ui, sans-serif';
    g.fillText(val, x + w / 2, cardY + 158);

    g.fillStyle = '#523B2D';
    g.font = '500 25px "Be Vietnam Pro", system-ui, sans-serif';
    g.fillText(sub, x + w / 2, cardY + 235);
  };

  drawCard(86, 434, '#FFFBF2', '#C56B3D', 'ĐẠM MỤC TIÊU', `${data.targetProtein}g`, 'protein / ngày', '#9E3F20');
  drawCard(560, 434, '#FFFBF2', '#D8C5A0', 'NĂNG LƯỢNG', fmtInt(data.targetKcal), 'kcal / ngày', '#3D2419');

  // Recommended Chúi 70g Cake Card
  const recY = 1086;
  const recH = 420;
  g.save();
  g.shadowColor = 'rgba(61, 36, 25, 0.18)';
  g.shadowBlur = 26;
  g.shadowOffsetY = 12;
  g.fillStyle = '#3D2419';
  g.beginPath();
  g.roundRect(86, recY, 908, recH, 36);
  g.fill();
  g.restore();

  g.fillStyle = '#F2C96B';
  g.font = '700 26px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText('VỊ BÁNH CHÚI 70G HỢP GU NHẤT CHO BẠN', W / 2, recY + 66);

  g.fillStyle = '#FFF9EC';
  g.font = '800 48px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText(data.flavor.name, W / 2, recY + 136, 840);

  // Macro pills inside espresso card (sized dynamically so every pill breathes)
  const pills = [
    `${data.flavor.protein}g Đạm`,
    `${data.flavor.calories} kcal`,
    `${data.flavor.sugar} đường`,
    `${data.pctOneCake}% đạm/ngày`,
  ];
  g.font = '700 22px "Be Vietnam Pro", system-ui, sans-serif';
  const pillWidths = pills.map((txt) => Math.max(150, Math.ceil(g.measureText(txt).width) + 52));
  const gap = 14;
  const totalW = pillWidths.reduce((sum, w) => sum + w, 0) + gap * (pills.length - 1);
  let curX = (W - totalW) / 2;
  pills.forEach((txt, i) => {
    const pw = pillWidths[i];
    g.fillStyle = i === 0 ? '#B85A32' : 'rgba(255, 249, 236, 0.14)';
    g.beginPath();
    g.roundRect(curX, recY + 188, pw, 60, 30);
    g.fill();
    g.fillStyle = '#FFF9EC';
    g.fillText(txt, curX + pw / 2, recY + 219);
    curX += pw + gap;
  });

  // Comparison bar line
  g.fillStyle = '#E5D3BC';
  g.font = '500 25px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText(`Đạm tương đương ~${data.eggsEq} quả trứng gà · Mềm ẩm từ chuối chín Laba`, W / 2, recY + 306, 840);
  g.fillStyle = '#C9B299';
  g.font = '500 22px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText('Thay vì bánh chuối thường: 245 kcal · 18,5g đường · chỉ 3,2g đạm', W / 2, recY + 356, 840);

  // Bottom callout & link stamp
  g.fillStyle = '#7D5B47';
  g.font = '600 28px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText('Tính thử lượng đạm của bạn trong 10 giây tại:', W / 2, 1615);

  g.fillStyle = '#FFFBF2';
  g.strokeStyle = '#3D2419';
  g.lineWidth = 3;
  g.beginPath();
  g.roundRect(190, 1656, 700, 82, 41);
  g.fill();
  g.stroke();
  g.fillStyle = '#3D2419';
  g.font = '800 32px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText('protein-baked.store/tinh-dam', W / 2, 1699);

  g.fillStyle = '#8E3D1E';
  g.font = '600 24px "Be Vietnam Pro", system-ui, sans-serif';
  g.fillText('Tiệm Bánh Chúi · Hóc Môn, TP.HCM · Zalo 0398 608 803', W / 2, 1805);
}

function initMacroTool() {
  const root = document.querySelector('[data-macro-tool]');
  if (!root) return;

  const state = {
    sex: 'female',
    weight: 56,
    height: 162,
    age: 26,
    activity: 1.375,
    goal: 'cut',
    name: '',
  };

  const weightRange = document.getElementById('m-weight-range');
  const weightNum = document.getElementById('m-weight');
  const heightNum = document.getElementById('m-height');
  const ageNum = document.getElementById('m-age');
  const activitySel = document.getElementById('m-activity');
  const nameInput = document.getElementById('m-name');

  const outProtein = document.getElementById('out-protein');
  const outKcal = document.getElementById('out-kcal');
  const outTdee = document.getElementById('out-tdee');
  const outPersona = document.getElementById('out-persona');
  const outFlavorName = document.getElementById('out-flavor-name');
  const outFlavorStats = document.getElementById('out-flavor-stats');
  const outFlavorReason = document.getElementById('out-flavor-reason');
  const outFlavorLink = document.getElementById('out-flavor-link');
  const outPctBar = document.getElementById('out-pct-bar');
  const outPctText = document.getElementById('out-pct-text');

  const canvas = document.getElementById('story-card-canvas');
  const btnDownload = document.getElementById('btn-download-card');
  const btnShare = document.getElementById('btn-share-card');
  const shareNote = document.getElementById('share-status');

  const mascotImg = new Image();
  mascotImg.crossOrigin = 'anonymous';
  mascotImg.src = '/images/be-chui-mascot.png';

  function update() {
    const data = computeMacro(state);

    outProtein.textContent = `${data.targetProtein}g`;
    outKcal.textContent = `${fmtInt(data.targetKcal)} kcal`;
    outTdee.textContent = `TDEE ước tính: ${fmtInt(data.tdee)} kcal/ngày (${ACTIVITY_LABELS[state.activity]})`;
    outPersona.textContent = data.persona;
    outFlavorName.textContent = data.flavor.name;
    outFlavorStats.textContent = `${data.flavor.protein}g đạm · ${data.flavor.calories} kcal · chỉ ${data.flavor.sugar} đường`;
    outFlavorReason.textContent = data.flavor.reason;
    outFlavorLink.href = `/san-pham/${data.flavor.slug}/`;
    outPctBar.style.width = `${Math.min(100, Math.max(8, data.pctOneCake))}%`;
    outPctText.textContent = `1 bánh 70g đáp ứng ${data.pctOneCake}% đạm cả ngày (tương đương ~${data.eggsEq} quả trứng gà)`;

    if (canvas) {
      renderStoryCard(canvas, data, state.name, mascotImg);
    }
  }

  mascotImg.addEventListener('load', update);

  // Sex & Goal segmented controls
  root.querySelectorAll('[data-sex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sex = btn.dataset.sex;
      root.querySelectorAll('[data-sex]').forEach((b) => b.classList.toggle('is-active', b === btn));
      update();
    });
  });

  root.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.goal = btn.dataset.goal;
      root.querySelectorAll('[data-goal]').forEach((b) => b.classList.toggle('is-active', b === btn));
      update();
    });
  });

  weightRange.addEventListener('input', () => {
    state.weight = Number(weightRange.value) || 56;
    weightNum.value = state.weight;
    update();
  });

  weightNum.addEventListener('input', () => {
    const v = Math.max(35, Math.min(140, Number(weightNum.value) || 56));
    state.weight = v;
    weightRange.value = Math.min(120, v);
    update();
  });

  heightNum.addEventListener('input', () => {
    state.height = Math.max(130, Math.min(210, Number(heightNum.value) || 162));
    update();
  });

  ageNum.addEventListener('input', () => {
    state.age = Math.max(15, Math.min(80, Number(ageNum.value) || 26));
    update();
  });

  activitySel.addEventListener('change', () => {
    state.activity = Number(activitySel.value) || 1.375;
    update();
  });

  nameInput.addEventListener('input', () => {
    state.name = nameInput.value.slice(0, 22);
    update();
  });

  function setStatus(msg) {
    if (!shareNote) return;
    shareNote.hidden = false;
    shareNote.textContent = msg;
    setTimeout(() => { shareNote.hidden = true; }, 3200);
  }

  btnDownload.addEventListener('click', () => {
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'the-macro-tiem-banh-chui.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setStatus('✓ Đã tải ảnh thẻ 9:16! Bạn có thể đăng thẳng lên Story FB / IG / Threads.');
  });

  btnShare.addEventListener('click', async () => {
    if (!canvas) return;
    const shareUrl = `${window.location.origin}/tinh-dam/`;
    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      const file = blob ? new File([blob], 'the-macro-chui.png', { type: 'image/png' }) : null;
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Bảng Đạm & Calo Mỗi Ngày — Tiệm Bánh Chúi',
          text: 'Mình vừa tính lượng đạm mỗi ngày ở đây, tiện cực!',
        });
        return;
      }
      if (navigator.share) {
        await navigator.share({
          title: 'Tính Lượng Đạm & Bữa Xế Chuẩn Macro — Tiệm Bánh Chúi',
          text: 'Tính nhanh lượng đạm & calo mỗi ngày trong 10 giây!',
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setStatus('✓ Đã chép đường dẫn công cụ để bạn gửi cho bạn bè!');
    } catch {
      /* user cancelled share sheet */
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(update);
  }
  update();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMacroTool, { once: true });
} else {
  initMacroTool();
}
