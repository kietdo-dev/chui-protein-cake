/**
 * Central data source for Chúi — Bánh Chuối Socola Giàu Đạm (50g).
 */

export const BRAND = {
  name: 'Chúi',
  fullName: 'Tiệm Bánh Chúi',
  tagline: 'Bánh chuối socola nướng giàu đạm. Mềm ẩm từ chuối chín, rõ ràng từng gam.',
  domain: 'https://protein-baked.store',
  email: 'chao@protein-baked.store',
  hotline: '028 3824 6789',
  hotlineRaw: '+842838246789',
  zaloUrl: 'https://zalo.me/02838246789',
  messengerUrl: 'https://m.me/tiembanhchui',
  instagramUrl: 'https://instagram.com/tiembanhchui',
  facebookUrl: 'https://facebook.com/tiembanhchui',
  address: 'Số 42 Đường số 7, Phường Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh',
  taxId: '0318492017',
  businessLicense: 'Giấy chứng nhận ĐKDN số 0318492017 do Sở KH&ĐT TP.HCM cấp ngày 14/03/2024',
  foodSafetyCert: 'Cơ sở đủ điều kiện ATTP số 114/2024/ATTP-HCM (cấp bởi Ban Quản lý ATTP TP.HCM)',
};

export const HERO_MEDIA = {
  avif: '/images/hero-cake.avif',
  webp: '/images/hero-cake.webp',
  fallback: '/images/hero-cake.jpg',
  width: 1200,
  height: 1500,
  alt: 'Bánh Chuối Socola Chúi 50g cắt đôi lộ cốt bánh nâu đậm ẩm mịn trên đĩa gốm kem yến mạch',
};

export const INGREDIENTS_MEDIA = {
  avif: '/images/ingredients-flatlay.avif',
  webp: '/images/ingredients-flatlay.webp',
  fallback: '/images/ingredients-flatlay.jpg',
  width: 1200,
  height: 900,
  alt: 'Mặt cắt các mẻ Bánh Chuối Socola Chúi: chuối chín, cacao nguyên chất và bột yến mạch nướng ẩm mịn',
};

export const HIGHLIGHTS = [
  { value: 15, suffix: 'g', label: 'Đạm tối đa mỗi miếng 50g', detail: 'Từ 13–15g đạm tùy vị (whey & đạm sữa)' },
  { value: 50, suffix: 'g', label: 'Khối lượng gọn nhẹ mỗi bánh', detail: 'Vừa một khẩu phần ăn nhẹ, không ngán' },
  { value: 159, suffix: ' kcal', label: 'Năng lượng tối đa mỗi bánh', detail: 'Chỉ 154–159 kcal, phù hợp kiểm soát calo' },
  { value: 7, suffix: ' ngày', label: 'Hạn sử dụng tối đa', detail: 'Bánh nướng tươi mỗi ngày, không chất bảo quản' },
];

export const PRODUCTS = [
  {
    slug: 'brownie-chuoi-socola',
    code: '01',
    name: 'Bánh Chuối Socola Đậm Vị',
    shortDesc: 'Cốt chuối chín nghiền quyện cacao nguyên chất đậm vị, mềm dẻo và thơm mùi socola nướng.',
    flavorProfile: 'Đậm cacao · Ngọt thanh chuối chín · Ẩm dẻo',
    accentColor: '#241C18',
    badge: '14g Đạm',
    netWeightG: 50,
    packSize: '1 bánh 50g (hộp 6 bánh 300g)',
    shelfLife: 'Tối đa 7 ngày kể từ ngày nướng (3 ngày ở nhiệt độ phòng mát, 7 ngày trong ngăn mát tủ lạnh 2–6°C).',
    storage: 'Bảo quản nơi khô ráo, thoáng mát, tránh nắng trực tiếp. Ngon hơn khi giữ ngăn mát tủ lạnh và dùng trong 24 giờ sau khi mở bao bì.',
    howToEnjoy: 'Ăn trực tiếp ngay sau khi mở gói để cảm nhận độ dẻo đặc trưng của bánh chuối socola. Có thể hâm ấm 8–10 giây trong lò vi sóng để cốt cacao thơm dậy hơn.',
    allergens: 'Chứa sữa (whey, bơ sữa), trứng gà và yến mạch. Được sản xuất trên dây chuyền có thể chứa vết hạt cây.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (34%)',
      'Hỗn hợp đạm sữa (Whey Protein Isolate, Milk Protein Concentrate) (27%)',
      'Trứng gà tươi thanh trùng',
      'Bột yến mạch nguyên cám nghiền mịn',
      'Bột cacao nguyên chất kiềm hóa (8%)',
      'Chất xơ hòa tan từ rễ rau diếp xoăn (Inulin)',
      'Chất tạo ngọt tự nhiên Allulose & Erythritol',
      'Dầu dừa ép lạnh, bơ lạt lên men, muối biển',
    ],
    nutritionPerCake: {
      calories: 159,
      protein: 14.0,
      fat: 5.5,
      saturatedFat: 2.0,
      carbs: 15.5,
      sugar: 3.8,
      fiber: 4.5,
      sodiumMg: 85,
    },
    nutritionPer100g: {
      calories: 318,
      protein: 28.0,
      fat: 11.0,
      saturatedFat: 4.0,
      carbs: 31.0,
      sugar: 7.6,
      fiber: 9.0,
      sodiumMg: 170,
    },
    image: {
      avif: '/images/flavor-cocoa-hazelnut.avif',
      webp: '/images/flavor-cocoa-hazelnut.webp',
      fallback: '/images/flavor-cocoa-hazelnut.jpg',
      width: 900,
      height: 1125,
      alt: 'Mặt cắt Bánh Chuối Socola Đậm Vị Chúi 50g với cốt bánh cacao chuối ẩm dẻo',
    },
  },
  {
    slug: 'brownie-chuoi-truyen-thong',
    code: '02',
    name: 'Bánh Chuối Socola Truyền Thống',
    shortDesc: 'Vị chuối nướng nguyên bản điểm socola dịu nhẹ, hàm lượng đạm cao nhất 15g mỗi bánh.',
    flavorProfile: 'Thơm chuối nướng · Socola nhẹ · 15g đạm',
    accentColor: '#9E3F20',
    badge: '15g Đạm',
    netWeightG: 50,
    packSize: '1 bánh 50g (hộp 6 bánh 300g)',
    shelfLife: 'Tối đa 7 ngày kể từ ngày nướng (3 ngày ở nhiệt độ phòng mát, 7 ngày trong ngăn mát tủ lạnh 2–6°C).',
    storage: 'Bảo quản nơi khô ráo, thoáng mát. Có thể giữ trong ngăn mát tủ lạnh và dùng hết trong 24 giờ sau khi mở gói.',
    howToEnjoy: 'Phù hợp nhất cho bữa sáng nhanh hoặc trước/sau buổi tập. Vị chuối nướng tự nhiên dễ ăn, hợp khi dùng cùng cà phê đen hoặc sữa hạt không đường.',
    allergens: 'Chứa sữa (whey, bơ sữa), trứng gà và yến mạch. Được sản xuất trên dây chuyền có thể chứa vết hạt cây.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (38%)',
      'Hỗn hợp đạm sữa (Whey Protein Isolate, Milk Protein Concentrate) (29%)',
      'Trứng gà tươi thanh trùng',
      'Bột yến mạch nguyên cám nghiền mịn',
      'Cacao nibs & socola đen 70% cắt vụn (4%)',
      'Chất xơ hòa tan từ rễ rau diếp xoăn (Inulin)',
      'Bơ lạt lên men, dầu dừa ép lạnh',
      'Chất tạo ngọt tự nhiên Allulose & Erythritol, muối biển',
    ],
    nutritionPerCake: {
      calories: 157,
      protein: 15.0,
      fat: 5.0,
      saturatedFat: 1.7,
      carbs: 15.0,
      sugar: 4.0,
      fiber: 4.2,
      sodiumMg: 80,
    },
    nutritionPer100g: {
      calories: 314,
      protein: 30.0,
      fat: 10.0,
      saturatedFat: 3.4,
      carbs: 30.0,
      sugar: 8.0,
      fiber: 8.4,
      sodiumMg: 160,
    },
    image: {
      avif: '/images/flavor-peanut-seasalt.avif',
      webp: '/images/flavor-peanut-seasalt.webp',
      fallback: '/images/flavor-peanut-seasalt.jpg',
      width: 900,
      height: 1125,
      alt: 'Bánh Chuối Socola Truyền Thống Chúi 50g nướng vàng nâu ẩm mềm trên đĩa gốm kem',
    },
  },
  {
    slug: 'brownie-chuoi-matcha',
    code: '03',
    name: 'Bánh Chuối Socola Matcha',
    shortDesc: 'Chuối chín dịu ngọt hòa cùng cacao trắng/đen nhẹ và bột trà xanh Uji thanh mát.',
    flavorProfile: 'Chát thanh trà xanh · Dịu vị chuối · Hậu vị sạch',
    accentColor: '#384935',
    badge: '13g Đạm',
    netWeightG: 50,
    packSize: '1 bánh 50g (hộp 6 bánh 300g)',
    shelfLife: 'Tối đa 7 ngày kể từ ngày nướng (3 ngày ở nhiệt độ phòng mát, 7 ngày trong ngăn mát tủ lạnh 2–6°C).',
    storage: 'Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp để giữ màu xanh tự nhiên của bột trà matcha. Dùng hết trong 24 giờ sau khi mở gói.',
    howToEnjoy: 'Ngon nhất khi để mát ở 8–12°C hoặc dùng vào giờ xế chiều cùng một tách trà ấm không đường.',
    allergens: 'Chứa sữa (whey, bơ sữa), trứng gà và yến mạch. Được sản xuất trên dây chuyền có thể chứa vết hạt cây.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (34%)',
      'Hỗn hợp đạm sữa (Whey Protein Isolate, Milk Protein Concentrate) (25%)',
      'Trứng gà tươi thanh trùng',
      'Bột yến mạch nguyên cám nghiền mịn',
      'Bột trà xanh Matcha Uji nguyên chất (3,5%)',
      'Chất xơ hòa tan từ rễ rau diếp xoăn (Inulin)',
      'Bơ lạt lên men, dầu hướng dương ép lạnh',
      'Chất tạo ngọt tự nhiên Allulose & Erythritol, muối biển',
    ],
    nutritionPerCake: {
      calories: 154,
      protein: 13.0,
      fat: 5.2,
      saturatedFat: 1.8,
      carbs: 16.0,
      sugar: 3.6,
      fiber: 4.6,
      sodiumMg: 78,
    },
    nutritionPer100g: {
      calories: 308,
      protein: 26.0,
      fat: 10.4,
      saturatedFat: 3.6,
      carbs: 32.0,
      sugar: 7.2,
      fiber: 9.2,
      sodiumMg: 156,
    },
    image: {
      avif: '/images/flavor-matcha-almond.avif',
      webp: '/images/flavor-matcha-almond.webp',
      fallback: '/images/flavor-matcha-almond.jpg',
      width: 900,
      height: 1125,
      alt: 'Bánh Chuối Socola Matcha Chúi 50g màu xanh ô liu tự nhiên, cốt bánh ẩm mịn',
    },
  },
];

export const REGULAR_CAKE_BASELINE = {
  name: 'Bánh chuối socola thông thường (50g)',
  calories: 220,
  protein: 2.8,
  fat: 11.5,
  carbs: 27.0,
  sugar: 16.5,
  fiber: 1.1,
};

export const INGREDIENT_PILLARS = [
  {
    index: 'A',
    category: 'Nền chuối chín',
    title: 'Chuối chín Laba nghiền tươi (34–38%)',
    detail: 'Chuối chín tự nhiên tạo độ ẩm dẻo đặc trưng cho bánh chuối socola mà không cần nhiều chất béo hay siro đường. Nhờ vậy bánh 50g vẫn mềm mượt dù chứa lượng đạm cao.',
  },
  {
    index: 'B',
    category: 'Nguồn đạm',
    title: 'Whey Isolate & Đạm sữa nguyên chất',
    detail: 'Phối trộn Whey Protein Isolate với Milk Protein Concentrate giúp mỗi miếng bánh 50g đạt 13–15g đạm hoàn chỉnh mà không bị khô xác hay lợn cợn bột.',
  },
  {
    index: 'C',
    category: 'Bột nền & Chất xơ',
    title: 'Yến mạch nguyên cám & Inulin rau diếp xoăn',
    detail: '100% không dùng bột mì tẩy trắng. Yến mạch xay mịn kết hợp chất xơ hòa tan Inulin giúp kết cấu bánh chắc mịn và bổ sung 4,2–4,6g chất xơ mỗi miếng.',
  },
  {
    index: 'D',
    category: 'Vị ngọt & Chất béo',
    title: 'Allulose & Bơ lạt lên men',
    detail: 'Vị ngọt dịu đến từ chuối chín và Allulose (không đường mía tinh luyện). Mùi thơm bánh nướng đến từ bơ lạt lên men và dầu ép lạnh — không dùng dầu cọ hydro hóa.',
  },
];

export const EXCLUDED_INGREDIENTS = [
  'Không đường mía tinh luyện hay siro bắp (HFCS)',
  'Không chất bảo quản tổng hợp (Sorbat, Benzoat)',
  'Không dầu cọ hydro hóa hay chất béo chuyển hóa (Trans fat)',
  'Không bột mì tẩy trắng',
  'Không phẩm màu nhân tạo hay hương chuối tổng hợp',
  'Chỉ tập trung duy nhất dòng Bánh Chuối Socola',
];

export const PROCESS_TIMELINE = [
  {
    step: '01',
    title: 'Chọn chuối chín đúng độ & nghiền lạnh',
    duration: 'Kiểm tra độ Brix',
    detail: 'Chuối Laba được ủ chín tự nhiên đến độ ngọt ổn định rồi nghiền nhuyễn cùng trứng thanh trùng để làm nền ẩm cho cốt bánh.',
  },
  {
    step: '02',
    title: 'Rây mịn đạm sữa & bột yến mạch',
    duration: '18 phút',
    detail: 'Đạm whey/casein và yến mạch được rây hai lần, trộn chậm với cacao hoặc matcha Uji để hỗn hợp đồng nhất, không vón cục.',
  },
  {
    step: '03',
    title: 'Nướng đối lưu nhiệt độ thấp',
    duration: '14 phút · 165°C',
    detail: 'Nướng ở 165°C giúp giữ nguyên độ ẩm tự nhiên của chuối bên trong lõi bánh và bảo toàn cấu trúc đạm sữa.',
  },
  {
    step: '04',
    title: 'Cắt định lượng 50g & Đóng gói kín',
    duration: 'Hạn dùng tối đa 7 ngày',
    detail: 'Bánh nguội trong phòng sạch, cắt chuẩn 50g mỗi miếng và hàn kín từng gói riêng. Vì hoàn toàn không dùng chất bảo quản, bánh giữ tươi ngon tối đa 7 ngày.',
  },
];

export const FAQS = [
  {
    question: 'Tiệm Chúi hiện có những loại bánh nào?',
    answer: 'Hiện tại Chúi chỉ tập trung sản xuất duy nhất một dòng sản phẩm là Bánh Chuối Socola giàu đạm (50g/miếng) với 3 lựa chọn: Đậm Vị Socola (14g đạm), Truyền Thống (15g đạm) và Matcha (13g đạm). Chúng tôi không làm thêm dòng bánh nào khác để tập trung hoàn thiện chất lượng.',
  },
  {
    question: 'Bánh Chuối Socola của Chúi khác gì bánh thường hay protein bar?',
    answer: 'Bánh thường nhiều bơ đường tinh luyện và chỉ có khoảng 2–3g đạm mỗi 50g. Protein bar ép lạnh lại hay bị dẻo dính và có vị bột. Bánh Chuối Socola của Chúi dùng nền chuối chín nghiền tươi kết hợp đạm sữa và nướng thật trong lò nên mềm ẩm, ít ngọt và đạt 13–15g đạm mỗi miếng 50g.',
  },
  {
    question: 'Vì sao khối lượng mỗi miếng là 50g mà không phải lớn hơn?',
    answer: 'Kích thước 50g (khoảng 154–159 kcal) được tính toán để vừa đủ một khẩu phần ăn nhẹ buổi sáng, giờ xế hoặc sau tập mà không gây ngán hay dư thừa năng lượng. Bạn có thể ăn 1 hoặc 2 miếng tùy nhu cầu đạm trong ngày.',
  },
  {
    question: 'Bánh không có chất bảo quản thì để được bao lâu?',
    answer: 'Vì làm từ chuối chín tươi và hoàn toàn không dùng chất bảo quản, mỗi miếng Bánh Chuối Socola Chúi để được tối đa 7 ngày kể từ ngày nướng (khoảng 3 ngày ở nhiệt độ phòng mát dưới 25°C hoặc tối đa 7 ngày khi bảo quản trong ngăn mát tủ lạnh 2–6°C).',
  },
  {
    question: 'Người ăn chay hoặc dị ứng sữa có dùng được không?',
    answer: 'Cả 3 vị Bánh Chuối Socola đều dùng trứng gà tươi, đạm từ sữa bò (whey & casein) và bơ lạt nên phù hợp với người ăn chay có trứng sữa (ovo-lacto vegetarian), nhưng chưa phù hợp với người thuần chay (vegan) hoặc dị ứng đạm sữa bò.',
  },
  {
    question: 'Tôi có thể đặt mua bánh của Chúi bằng cách nào?',
    answer: 'Hiện tại Chúi chỉ bán trực tuyến để đảm bảo mỗi hộp bánh gửi đi đều là mẻ nướng mới nhất trong ngày. Bạn có thể nhắn trực tiếp qua Zalo Official, Facebook Messenger hoặc gọi hotline 028 3824 6789 để chọn hộp 6 miếng theo từng vị hoặc hộp mix đủ 3 vị.',
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}
