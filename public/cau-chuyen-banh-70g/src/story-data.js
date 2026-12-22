/**
 * Story data, nutrition specs, interactive quizzes, camera choreography,
 * and felt-piano score for Tiệm Bánh Chúi — 3D Papercraft Storybook.
 */

export const BRAND = {
  name: 'Chúi',
  fullName: 'Tiệm Bánh Chúi',
  address: 'Hóc Môn, TP.HCM',
  hotline: '0398608803',
  hotlineTel: 'tel:+84398608803',
  zaloUrl: 'https://zalo.me/0398608803',
  messengerUrl: 'https://m.me/tiembanhchui',
  websiteUrl: 'https://protein-baked.store',
};

export const FLAVORS = {
  vani: {
    id: 'vani',
    name: 'Bánh Protein Chuối Vani',
    shortName: 'Chuối Vani',
    badge: 'Vị chủ đạo · 15g Đạm',
    protein: '15g',
    calories: '157 kcal',
    sugar: '4g đường',
    fiber: '4,2g xơ',
    fat: '5g béo',
    carbs: '15g carb',
    accent: '#b85a32',
    tint: '#f7dc84',
    image: '/images/flavor-vanilla-banana.jpg',
    summary: 'Cốt chuối Laba chín nghiền tươi (38%) quyện hạt vani Madagascar tự nhiên, mềm ẩm và đạt 15g đạm mỗi bánh 70g.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (38%)',
      'Whey Protein Isolate & Milk Protein Concentrate (29%)',
      'Trứng gà tươi thanh trùng & Bột yến mạch nguyên cám',
      'Chiết xuất & hạt vani Madagascar tự nhiên (1,5%)',
      'Chất xơ hòa tan Inulin, bơ lạt lên men, Stevia tự nhiên',
    ],
  },
  socola: {
    id: 'socola',
    name: 'Bánh Protein Chuối Socola',
    shortName: 'Chuối Socola',
    badge: '14g Đạm',
    protein: '14g',
    calories: '159 kcal',
    sugar: '3,8g đường',
    fiber: '4,5g xơ',
    fat: '5,5g béo',
    carbs: '15,5g carb',
    accent: '#5c3626',
    tint: '#e6c3a8',
    image: '/images/flavor-cocoa-hazelnut.jpg',
    summary: 'Cốt chuối chín nghiền quyện cacao nguyên chất kiềm hóa (8%) đậm vị cùng vani dịu nhẹ, mềm dẻo thơm mùi socola nướng.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (34%)',
      'Whey Protein Isolate & Milk Protein Concentrate (27%)',
      'Bột cacao nguyên chất kiềm hóa (8%)',
      'Trứng gà tươi, yến mạch nguyên cám, Inulin, Stevia tự nhiên',
    ],
  },
  matcha: {
    id: 'matcha',
    name: 'Bánh Protein Chuối Matcha',
    shortName: 'Chuối Matcha',
    badge: '13g Đạm',
    protein: '13g',
    calories: '154 kcal',
    sugar: '3,6g đường',
    fiber: '4,6g xơ',
    fat: '5,2g béo',
    carbs: '16g carb',
    accent: '#4a6b3d',
    tint: '#cfe0b0',
    image: '/images/flavor-matcha-almond.jpg',
    summary: 'Chuối chín dịu ngọt hòa cùng hương vani nhẹ và bột trà xanh Matcha Uji nguyên chất (3,5%) thanh mát, hậu vị sạch.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (34%)',
      'Whey Protein Isolate & Milk Protein Concentrate (25%)',
      'Bột trà xanh Matcha Uji nguyên chất (3,5%)',
      'Trứng gà tươi, yến mạch nguyên cám, Inulin, Stevia tự nhiên',
    ],
  },
};

export const BASELINE = {
  name: 'Bánh chuối thường (70g)',
  calories: '245 kcal',
  protein: '3,2g',
  sugar: '18,5g',
  fiber: '1,2g',
};

export const GALLERY_CARDS = [
  {
    id: 'vani',
    label: 'Vani · 15g Đạm',
    caption: 'Bánh Protein Chuối Vani (70g) — Vị chủ đạo',
    image: '/images/flavor-vanilla-banana.jpg',
    rot: '-4.2deg',
    flavorKey: 'vani',
  },
  {
    id: 'socola',
    label: 'Socola · 14g Đạm',
    caption: 'Bánh Protein Chuối Socola (70g)',
    image: '/images/flavor-cocoa-hazelnut.jpg',
    rot: '3.1deg',
    flavorKey: 'socola',
  },
  {
    id: 'matcha',
    label: 'Matcha · 13g Đạm',
    caption: 'Bánh Protein Chuối Matcha Uji (70g)',
    image: '/images/flavor-matcha-almond.jpg',
    rot: '-2.6deg',
    flavorKey: 'matcha',
  },
  {
    id: 'ingredients',
    label: 'Nguyên liệu thật',
    caption: 'Chuối Laba, Vani Madagascar, Yến mạch & Stevia',
    image: '/images/ingredients-flatlay.jpg',
    rot: '3.8deg',
    flavorKey: null,
    summary: '100% không bột mì tẩy trắng, không đường mía tinh luyện, không dầu cọ hydro hóa, không chất bảo quản tổng hợp. Nướng tươi mỗi ngày tại xưởng Hóc Môn, TP.HCM.',
    highlights: [
      'Chuối chín Laba nghiền tươi 34–38% tạo độ ẩm tự nhiên',
      'Hạt vani Madagascar thật & đường ăn kiêng Stevia',
      'Whey Isolate + Milk Protein Concentrate đạt 13–15g đạm/bánh 70g',
      'Hạn dùng tối đa 7 ngày (3 ngày ngoài mát, 7 ngày ngăn mát 2–6°C)',
    ],
  },
];

/**
 * 10 Story Spreads:
 * 0 = Cover ("Bìa")
 * 1..8 = Interactive Pages ("1/8" .. "8/8")
 * 9 = Ending Tasting Gallery & Order ("Hết")
 */
export const SPREADS = [
  {
    id: 'cover',
    badge: 'Bìa',
    mood: 'day',
    camera: { target: [-30.6, 1.9, 4.2], dist: 38.5, pitch: 45, yaw: -14 },
    caption: 'Ngày xửa ngày xưa ở góc bếp nhỏ Hóc Môn, có một chú bánh chuối tên là Bé Chúi… Mở sách đi cùng bạn ấy để nhận món quà nhỏ ở trang cuối nhé!',
    photo: null,
  },
  {
    id: 'p1',
    badge: '1/8',
    mood: 'day',
    camera: { target: [-15, 1.7, 3.2], dist: 38, pitch: 44, yaw: -5 },
    caption: '3 giờ chiều, nắng xiên qua ghế đá. Bé Chúi tập xong, bụng cứ réo ùng ục… Chạm vào Bé Chúi xem bạn ấy đang nhìn gì kìa!',
    captionDone: 'Trước mặt là chiếc bánh kem ngọt lịm và thanh đạm khô khốc. Bé Chúi lắc đầu: “Ước gì có chiếc bánh chuối mềm ấm mà ăn xong vẫn nhẹ bụng nhỉ!”',
    photo: {
      thumbLabel: 'Ảnh bánh thật',
      caption: 'Bánh Protein Chuối Vani 70g — Mềm ẩm, 15g đạm',
      image: '/images/hero-cake.jpg',
      flavorKey: 'vani',
    },
  },
  {
    id: 'p2',
    badge: '2/8',
    mood: 'slump',
    moodDone: 'day',
    camera: { target: [-14.2, 1.7, 2.5], dist: 39, pitch: 44, yaw: 4 },
    caption: 'Nghĩ mãi không ra, Bé Chúi ỉu xìu làm ông mặt trời cũng cụp xuống theo. Chạm nhẹ vào Bé Chúi 3 lần để vỗ về bạn ấy nhé.',
    captionStep: [
      'Bé Chúi ngẩng lên một chút rồi nè… thêm 2 lần nữa nha!',
      'Sắp mỉm cười lại rồi đó… thêm 1 cái chạm nữa thôi!',
    ],
    captionDone: 'Nắng hửng lên rồi! Bé Chúi hít một hơi thật sâu: “Hay là tự đi tìm vườn chuối chín thơm nhất xem sao!”',
    photo: {
      thumbLabel: 'So sánh 70g',
      caption: '1 bánh Chúi 70g: 157 kcal · 15g đạm · chỉ 4g đường',
      image: '/images/hero-cake.jpg',
      flavorKey: 'vani',
    },
  },
  {
    id: 'p3',
    badge: '3/8',
    mood: 'day',
    camera: { target: [1.5, 1.8, -5.5], dist: 40, pitch: 45, yaw: -6 },
    caption: 'Men theo con đường nhỏ, Bé Chúi lạc vào vườn chuối Laba chín vàng và hoa vani nở rộ. Chạm vào nải chuối để hái cùng Bé Chúi nhé!',
    captionDone: 'Thơm quá đi! Chuối Laba chín nghiền tươi quyện hạt vani Madagascar và chút Stevia — chẳng cần đường mía mà đã ngọt thanh dịu dàng.',
    photo: {
      thumbLabel: 'Nguyên liệu thật',
      caption: 'Chuối Laba, quả vani Madagascar, yến mạch nguyên cám',
      image: '/images/ingredients-flatlay.jpg',
      galleryId: 'ingredients',
    },
  },
  {
    id: 'p4',
    badge: '4/8',
    mood: 'day',
    camera: { target: [15.5, 2.0, -10.5], dist: 43, pitch: 44, yaw: -4 },
    caption: 'Đi thêm vài bước, một làn khói ấm thơm nức mũi bay ra sau rặng lá chuối rậm rạp! Chạm vào rặng lá để vén ra xem nhé.',
    captionDone: 'À há! Sau rặng lá là căn bếp nướng nhỏ xíu của Tiệm Bánh Chúi ở Hóc Môn — ấm áp và thơm lừng mùi chuối vani!',
    photo: {
      thumbLabel: 'Ảnh bánh thật',
      caption: 'Yến mạch nguyên cám phối trộn Whey Isolate & đạm sữa',
      image: '/images/ingredients-flatlay.jpg',
      galleryId: 'ingredients',
    },
    quiz: {
      side: 'l',
      bg: '#f8e6a8',
      question: 'Đố bạn, mùi gì đang thơm lừng bay ra sau rặng lá chuối thế nhỉ?',
      options: [
        { label: 'Mùi mưa rào đầu hạ', correct: false },
        { label: 'Mùi bánh chuối nướng 165°C', correct: true },
        { label: 'Mùi cỏ ướt ngoài vườn', correct: false },
      ],
      wrongMsg: 'Hổng phải mùi đó đâu, hít kỹ thêm chút nữa xem nào!',
      okMsg: 'Đúng rồi! Thơm nức mùi bánh chuối vani vừa nướng đó!',
    },
  },
  {
    id: 'p5',
    badge: '5/8',
    mood: 'oven',
    camera: { target: [18.4, 2.8, -12.6], dist: 41, pitch: 43, yaw: 6 },
    caption: 'Bên trong căn bếp, chiếc lò đối lưu đã ấm sẵn sàng. Chạm vào căn bếp nhỏ để cùng Bé Chúi nướng mẻ bánh chiều nay nhé!',
    captionDone: 'Ting! Nướng chậm 16 phút ở 165°C — từng chiếc bánh 70g nở mềm ẩm, giữ trọn độ ngọt chuối chín và 13–15g đạm êm nhẹ.',
    photo: {
      thumbLabel: 'Cốt bánh 165°C',
      caption: 'Nướng 165°C · 16 phút cho cốt bánh mềm ẩm lấm tấm hạt vani',
      image: '/images/flavor-vanilla-banana.jpg',
      flavorKey: 'vani',
    },
  },
  {
    id: 'p6',
    badge: '6/8',
    mood: 'oven',
    camera: { target: [19.4, 1.7, -8.5], dist: 34, pitch: 44, yaw: -2 },
    caption: 'Mẻ bánh nóng hổi vừa đặt lên bệ gỗ! Chạm lần lượt vào từng chiếc bánh để Bé Chúi mời bạn nếm thử cả 3 vị nhé (0/3).',
    captionDone: 'Vị nào cũng mềm ẩm, ít ngọt và tròn 70g — Vani 15g đạm, Socola 14g đạm, Matcha 13g đạm, ăn sáng hay xế chiều đều nhẹ bụng!',
    photo: {
      thumbLabel: 'Bánh Chuối Vani',
      caption: 'Vị chủ đạo: Bánh Protein Chuối Vani (70g · 15g đạm)',
      image: '/images/flavor-vanilla-banana.jpg',
      flavorKey: 'vani',
    },
  },
  {
    id: 'p7',
    badge: '7/8',
    mood: 'day',
    camera: { target: [31.5, 1.7, -4.5], dist: 38, pitch: 45, yaw: -5 },
    caption: 'Không chất bảo quản nên mẻ nào ra lò cũng chỉ giữ tươi gọn trong 7 ngày. Chạm vào Hộp 6 Bánh để thắt nơ mang về nhé!',
    captionDone: 'Xong rồi! Hộp 6 bánh 70g (420g) thơm lừng — ngon nhất 3 ngày ngoài mát hoặc 7 ngày ngăn mát tủ lạnh, chọn riêng vị hay mix 3 vị đều có!',
    photo: {
      thumbLabel: 'Bánh Chuối Socola',
      caption: 'Hộp 6 bánh 70g — chọn riêng vị Vani hoặc mix đủ 3 vị',
      image: '/images/flavor-cocoa-hazelnut.jpg',
      flavorKey: 'socola',
    },
  },
  {
    id: 'p8',
    badge: '8/8',
    mood: 'golden',
    camera: { target: [33.5, 2.0, -3.5], dist: 37, pitch: 44, yaw: 6 },
    caption: 'Nắng chiều nhuộm vàng cả khu vườn. Thưởng thức xong chiếc bánh chuối mềm ấm, Bé Chúi khoẻ re! Chạm vào bạn ấy để cùng nâng tạ ăn mừng nhé.',
    captionDone: 'Cảm ơn bạn đã đi hết câu chuyện cùng Bé Chúi! Lật sang trang cuối để ngắm ảnh bánh thật từ lò nướng của Chúi nha.',
    photo: {
      thumbLabel: 'Bánh Chuối Matcha',
      caption: 'Bánh Protein Chuối Matcha Uji (70g · 13g đạm · 154 kcal)',
      image: '/images/flavor-matcha-almond.jpg',
      flavorKey: 'matcha',
    },
  },
  {
    id: 'end',
    badge: 'Hết',
    mood: 'golden',
    camera: { target: [33.5, 2.4, -4.2], dist: 45, pitch: 46, yaw: 0 },
    caption: 'Hết truyện rồi! Chạm mã CHUI3D để nhận quà khi đặt Hộp Dùng Thử 3 Vị hoặc Hộp 6 Bánh nướng tươi tại Hóc Môn, TP.HCM nhé!',
    photo: null,
  },
];

/**
 * Warm storybook felt-piano waltz score for FeltPianoPlayer (papercraft/lib/paper-music.js).
 * Gentle G-major / C-major bakery lullaby feel, ~84 BPM, sparse and cozy.
 */
export const CHUI_SCORE = {
  bpm: 84,
  gain: 0.42,
  dry: 0.72,
  wet: 0.34,
  reverbDuration: 1.8,
  seed: 7015,
  chordVel: 0.16,
  bassVel: 0.18,
  melodyVel: 0.24,
  bars: [
    {
      beats: 4,
      chord: [55, 62, 67],
      bass: [[0, 43, 0.17], [2, 50, 0.14]],
      melody: [[0.5, 71, 0.22], [1.5, 74, 0.24], [2.5, 76, 0.23], [3.5, 74, 0.19]],
    },
    {
      beats: 4,
      chord: [52, 59, 64],
      bass: [[0, 40, 0.17], [2, 47, 0.14]],
      melody: [[0, 71, 0.23], [1.5, 69, 0.21], [2.5, 67, 0.22]],
    },
    {
      beats: 4,
      chord: [48, 55, 64],
      bass: [[0, 48, 0.18], [2, 55, 0.14]],
      melody: [[0.5, 67, 0.22], [1.5, 72, 0.24], [2.5, 74, 0.23], [3.5, 72, 0.2]],
    },
    {
      beats: 4,
      chord: [50, 57, 62],
      bass: [[0, 50, 0.18], [2, 57, 0.14]],
      melody: [[0, 69, 0.23], [2, 74, 0.22], [3, 71, 0.2]],
    },
    {
      beats: 4,
      chord: [55, 62, 67],
      bass: [[0, 43, 0.17], [2, 50, 0.14]],
      melody: [[0.5, 74, 0.23], [1.5, 79, 0.25], [2.5, 76, 0.22], [3.5, 74, 0.2]],
    },
    {
      beats: 4,
      chord: [48, 55, 60],
      bass: [[0, 48, 0.17], [2, 52, 0.14]],
      melody: [[0, 72, 0.24], [1.5, 71, 0.21], [2.5, 69, 0.22]],
    },
    {
      beats: 4,
      chord: [57, 60, 64],
      bass: [[0, 45, 0.17], [2, 52, 0.14]],
      melody: [[0.5, 69, 0.22], [1.5, 72, 0.24], [2.5, 71, 0.22]],
    },
    {
      beats: 4,
      chord: [50, 57, 66],
      bass: [[0, 50, 0.17], [2, 43, 0.15]],
      melody: [[0, 69, 0.22], [1.5, 67, 0.23]],
    },
  ],
};
