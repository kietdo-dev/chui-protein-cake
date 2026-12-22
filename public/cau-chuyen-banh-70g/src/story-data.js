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
    caption: 'Chạm vào nút Mở sách, hoặc vuốt sang trái để khám phá câu chuyện Tiệm Bánh Chúi nhé!',
    photo: null,
  },
  {
    id: 'p1',
    badge: '1/8',
    mood: 'day',
    camera: { target: [-15, 1.7, 3.2], dist: 38, pitch: 44, yaw: -5 },
    caption: '3 giờ chiều sau buổi tập, bụng Bé Chúi đói cồn cào! Chạm vào Bé Chúi xem bạn ấy đang phân vân gì nhé.',
    captionDone: '“Bánh thường thì tận 245 kcal, 18,5g đường mà chỉ 3,2g đạm… còn protein bar ép lạnh thì khô dính quá!”',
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
    caption: 'Mây xám tụt năng lượng kéo tới rồi! Chạm vào Bé Chúi 3 lần để cổ vũ bạn ấy đi tìm chiếc bánh trong mơ nào.',
    captionStep: [
      'Cố lên Bé Chúi ơi! Chạm thêm 2 lần nữa để xua mây xám nhé!',
      'Sắp có nắng rồi! Chạm thêm 1 lần nữa nào!',
    ],
    captionDone: 'Nắng lên rồi! Bé Chúi phấn chấn hẳn: “Đi tìm công thức bánh nướng thật sự từ chuối chín thôi!”',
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
    caption: 'Bé Chúi lạc vào vườn chuối Laba chín vàng và hoa vani Madagascar! Chạm vào nải chuối vàng để giải đố nguyên liệu nhé.',
    captionDone: 'Chuẩn luôn! 34–38% chuối chín Laba nghiền tươi quyện hạt vani Madagascar và đường Stevia ngọt thanh.',
    photo: {
      thumbLabel: 'Nguyên liệu thật',
      caption: 'Chuối Laba, quả vani Madagascar, yến mạch nguyên cám',
      image: '/images/ingredients-flatlay.jpg',
      galleryId: 'ingredients',
    },
    quiz: {
      side: 'l',
      bg: '#f8e6a8',
      question: 'Vị ngọt thanh của bánh Chúi đến từ đâu?',
      options: [
        { label: 'Đường mía tinh luyện', correct: false },
        { label: 'Chuối Laba chín & Stevia', correct: true },
        { label: 'Siro bắp HFCS', correct: false },
      ],
      wrongMsg: 'Chưa đúng rồi! Chúi 0% đường mía tinh luyện — chọn lại nhé!',
      okMsg: 'Đúng rồi! Ngọt thanh từ chuối Laba & Stevia tự nhiên!',
    },
  },
  {
    id: 'p4',
    badge: '4/8',
    mood: 'day',
    camera: { target: [15.5, 2.0, -10.5], dist: 43, pitch: 44, yaw: -4 },
    caption: 'Ùi, mùi vani nướng thơm lừng bay ra sau rặng lá chuối kia! Chạm vào rặng lá chuối xem bí mật gì đang ẩn giấu nào.',
    captionDone: 'A! Xưởng Nướng Chúi ở Hóc Môn đây rồi — rặng lá gấp xuống là thấy lò nướng thơm nức mũi!',
    photo: {
      thumbLabel: 'Ảnh bánh thật',
      caption: 'Whey Isolate & Đạm sữa kết hợp yến mạch nguyên cám',
      image: '/images/ingredients-flatlay.jpg',
      galleryId: 'ingredients',
    },
    quiz: {
      side: 'l',
      bg: '#cfe8f4',
      question: 'Chúi kết hợp yến mạch với gì để mỗi bánh 70g đạt tới 15g đạm?',
      options: [
        { label: 'Bột mì tẩy trắng', correct: false },
        { label: 'Whey Isolate & Đạm sữa', correct: true },
        { label: 'Chất tạo xốp công nghiệp', correct: false },
      ],
      wrongMsg: 'Ủa chưa phải đâu! Thử lại để vén rặng lá chuối nhé!',
      okMsg: 'Chính xác! Rặng lá gấp xuống — Xưởng Nướng Chúi hiện ra!',
    },
  },
  {
    id: 'p5',
    badge: '5/8',
    mood: 'oven',
    camera: { target: [18.4, 2.8, -12.6], dist: 41, pitch: 43, yaw: 6 },
    caption: 'Bí quyết để bánh mềm ẩm, không lợn cợn bột là nướng đối lưu nhiệt độ thấp! Chạm vào Xưởng Nướng Chúi để bật lò nào.',
    captionDone: 'Ting! Nướng đối lưu 16 phút ở 165°C — giữ trọn độ ẩm chuối chín, hương vani và bảo toàn cấu trúc đạm sữa!',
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
    caption: 'Mẻ bánh 70g vừa ra lò nóng hổi! Chạm lần lượt vào cả 3 bệ bánh để nếm thử đủ 3 vị của Chúi nhé (0/3).',
    captionDone: 'Đủ bộ 3 vị bánh 70g rồi! Vani 15g đạm, Socola 14g đạm, Matcha Uji 13g đạm — mỗi bánh chỉ 154–159 kcal!',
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
    caption: 'Mỗi hộp 6 bánh 70g (420g) đều đóng gói kín từng chiếc! Chạm vào Hộp Bánh Chúi để trả lời bí quyết giữ bánh tươi ngon nhé.',
    captionDone: 'Chuẩn không cần chỉnh! Vì 0% chất bảo quản (Sorbat, Benzoat), bánh nướng tươi ngon nhất trong tối đa 7 ngày!',
    photo: {
      thumbLabel: 'Bánh Chuối Socola',
      caption: 'Hộp 6 bánh 70g — chọn riêng vị Vani hoặc mix đủ 3 vị',
      image: '/images/flavor-cocoa-hazelnut.jpg',
      flavorKey: 'socola',
    },
    quiz: {
      side: 'r',
      bg: '#f7d8e0',
      question: 'Vì hoàn toàn KHÔNG chất bảo quản, bánh Chúi giữ tươi tối đa bao lâu?',
      options: [
        { label: '6 tháng ngoài trời', correct: false },
        { label: 'Tối đa 7 ngày (3 ngày ngoài · 7 ngày mát)', correct: true },
        { label: '1 năm trong hộp', correct: false },
      ],
      wrongMsg: 'Hổng phải đâu! Bánh tươi từ chuối chín thật không để lâu thế — thử lại nào!',
      okMsg: 'Chuẩn luôn! 3 ngày phòng mát hoặc tối đa 7 ngày ngăn mát 2–6°C!',
    },
  },
  {
    id: 'p8',
    badge: '8/8',
    mood: 'golden',
    camera: { target: [33.5, 2.0, -3.5], dist: 37, pitch: 44, yaw: 6 },
    caption: 'Nạp gọn 15g đạm từ 1 chiếc bánh 70g mềm ẩm! Chạm vào Bé Chúi để cùng nâng tạ chuối ăn mừng nào!',
    captionDone: 'Khỏe re mà vẫn ngon miệng! Lật sang trang cuối để xem ảnh bánh thật và đặt ngay hộp bánh nóng hổi từ Chúi nhé!',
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
    caption: 'Hết truyện rồi! Hộp 6 bánh 70g nướng tươi mỗi ngày tại Hóc Môn, TP.HCM. Chạm từng ảnh để xem bảng macro hoặc nhắn Chúi đặt bánh nhé!',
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
