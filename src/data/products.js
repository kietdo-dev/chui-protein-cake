/**
 * Central data source for Chúi — Bánh Protein Chuối Vani (70g).
 * Dòng bánh Protein chuối nướng 70g với vị Vani làm chủ đạo (cùng Socola và Matcha).
 * Thông số dinh dưỡng tập trung duy nhất trên khẩu phần chuẩn 1 bánh (70g).
 */

export const BRAND = {
  name: 'Chúi',
  fullName: 'Tiệm Bánh Chúi',
  tagline: 'Bánh Protein chuối vani nướng 70g. Mềm ẩm từ chuối chín Laba, rõ ràng từng gam.',
  domain: 'https://protein-baked.store',
  hotline: '0398608803',
  hotlineRaw: '+84398608803',
  zaloUrl: 'https://zalo.me/0398608803',
  messengerUrl: 'https://m.me/tiembanhchui',
  facebookUrl: 'https://facebook.com/tiembanhchui',
  address: 'Hóc Môn, TP.HCM',
  foodSafetyCert: 'Cơ sở đủ điều kiện ATTP số 114/2024/ATTP-HCM (cấp bởi Ban Quản lý ATTP TP.HCM)',
};

export const HERO_MEDIA = {
  avif: '/images/hero-cake.avif',
  webp: '/images/hero-cake.webp',
  fallback: '/images/hero-cake.jpg',
  width: 1200,
  height: 1500,
  alt: 'Bánh Protein Chuối Vani Chúi 70g trong khuôn giấy vuông rắc hạnh nhân lát và cắt đôi lộ cốt bánh lấm tấm hạt vani trên đĩa gốm',
};

export const INGREDIENTS_MEDIA = {
  avif: '/images/ingredients-flatlay.avif',
  webp: '/images/ingredients-flatlay.webp',
  fallback: '/images/ingredients-flatlay.jpg',
  width: 1200,
  height: 900,
  alt: 'Nguyên liệu làm Bánh Protein Chuối Vani Chúi 70g: chuối chín Laba, quả vani Madagascar, yến mạch nguyên cám và bánh nướng ẩm mịn',
};

export const HIGHLIGHTS = [
  { value: 15, suffix: 'g', label: 'Đạm tối đa mỗi bánh 70g', detail: 'Từ 13–15g đạm tùy vị (whey & đạm sữa)' },
  { value: 70, suffix: 'g', label: 'Khối lượng chuẩn mỗi bánh', detail: 'Đủ no cho bữa sáng nhẹ hoặc sau buổi tập' },
  { value: 159, suffix: ' kcal', label: 'Năng lượng tối đa mỗi bánh', detail: 'Chỉ 154–159 kcal mỗi bánh 70g, dễ kiểm soát calo' },
  { value: 7, suffix: ' ngày', label: 'Hạn sử dụng tối đa', detail: 'Bánh nướng tươi mỗi ngày, không chất bảo quản' },
];

export const PRODUCTS = [
  {
    slug: 'banh-protein-chuoi-vani',
    code: '01',
    featured: true,
    name: 'Bánh Protein Chuối Vani',
    shortDesc: 'Vị chủ đạo của Chúi: cốt chuối Laba chín nghiền tươi quyện hương hạt vani Madagascar thanh dịu, mềm ẩm và đạt 15g đạm mỗi bánh 70g.',
    flavorProfile: 'Thơm vani Madagascar · Ngọt thanh chuối chín · 15g đạm',
    accentColor: '#9E3F20',
    badge: 'Chủ đạo · 15g Đạm',
    netWeightG: 70,
    packSize: '1 bánh 70g (Hộp dùng thử 3 vị 210g · Hộp 6 bánh 420g)',
    shelfLife: 'Tối đa 7 ngày kể từ ngày nướng (3 ngày ở nhiệt độ phòng mát, 7 ngày trong ngăn mát tủ lạnh 2–6°C).',
    storage: 'Bảo quản nơi khô ráo, thoáng mát, tránh nắng trực tiếp. Ngon hơn khi giữ ngăn mát tủ lạnh và dùng hết trong 24 giờ sau khi mở bao bì.',
    howToEnjoy: 'Phù hợp nhất cho bữa sáng nhanh, bữa phụ văn phòng hoặc trước/sau buổi tập. Vị chuối nướng quyện vani tự nhiên rất dễ ăn, hợp dùng cùng cà phê đen hoặc sữa hạt không đường; có thể hâm ấm 8–10 giây để hương vani dậy thơm hơn.',
    allergens: 'Chứa sữa (whey, bơ sữa), trứng gà và yến mạch. Được sản xuất trên dây chuyền có thể chứa vết hạt cây.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (38%)',
      'Hỗn hợp đạm sữa (Whey Protein Isolate, Milk Protein Concentrate) (29%)',
      'Trứng gà tươi thanh trùng',
      'Bột yến mạch nguyên cám nghiền mịn',
      'Chiết xuất & hạt vani Madagascar tự nhiên (1,5%)',
      'Chất xơ hòa tan từ rễ rau diếp xoăn (Inulin)',
      'Bơ lạt lên men, dầu dừa ép lạnh',
      'Đường ăn kiêng Stevia tự nhiên, muối biển',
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
    image: {
      avif: '/images/flavor-vanilla-banana.avif',
      webp: '/images/flavor-vanilla-banana.webp',
      fallback: '/images/flavor-vanilla-banana.jpg',
      width: 900,
      height: 1125,
      alt: 'Bánh Protein Chuối Vani Chúi 70g khuôn giấy vuông rắc hạnh nhân lát, cốt bánh mềm ẩm lấm tấm hạt vani trên đĩa gốm kem',
    },
  },
  {
    slug: 'banh-protein-chuoi-socola',
    code: '02',
    featured: false,
    name: 'Bánh Protein Chuối Socola',
    shortDesc: 'Cốt chuối chín nghiền quyện cacao nguyên chất đậm vị cùng chút vani dịu nhẹ, mềm dẻo và thơm mùi socola nướng.',
    flavorProfile: 'Đậm cacao · Ngọt thanh chuối chín · Ẩm dẻo',
    accentColor: '#241C18',
    badge: '14g Đạm',
    netWeightG: 70,
    packSize: '1 bánh 70g (Hộp dùng thử 3 vị 210g · Hộp 6 bánh 420g)',
    shelfLife: 'Tối đa 7 ngày kể từ ngày nướng (3 ngày ở nhiệt độ phòng mát, 7 ngày trong ngăn mát tủ lạnh 2–6°C).',
    storage: 'Bảo quản nơi khô ráo, thoáng mát, tránh nắng trực tiếp. Ngon hơn khi giữ ngăn mát tủ lạnh và dùng trong 24 giờ sau khi mở bao bì.',
    howToEnjoy: 'Ăn trực tiếp ngay sau khi mở gói để cảm nhận độ dẻo đặc trưng của bánh Protein chuối socola. Có thể hâm ấm 8–10 giây trong lò vi sóng để cốt socola thơm dậy hơn.',
    allergens: 'Chứa sữa (whey, bơ sữa), trứng gà và yến mạch. Được sản xuất trên dây chuyền có thể chứa vết hạt cây.',
    ingredients: [
      'Chuối chín Laba nghiền tươi (34%)',
      'Hỗn hợp đạm sữa (Whey Protein Isolate, Milk Protein Concentrate) (27%)',
      'Trứng gà tươi thanh trùng',
      'Bột yến mạch nguyên cám nghiền mịn',
      'Bột cacao nguyên chất kiềm hóa (8%)',
      'Chiết xuất vani tự nhiên & chất xơ hòa tan từ rễ rau diếp xoăn (Inulin)',
      'Đường ăn kiêng Stevia tự nhiên',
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
    image: {
      avif: '/images/flavor-cocoa-hazelnut.avif',
      webp: '/images/flavor-cocoa-hazelnut.webp',
      fallback: '/images/flavor-cocoa-hazelnut.jpg',
      width: 900,
      height: 1125,
      alt: 'Bánh Protein Chuối Socola Chúi 70g khuôn giấy vuông rắc hạnh nhân lát, cốt bánh cacao ẩm dẻo trên đĩa gốm kem',
    },
  },
  {
    slug: 'banh-protein-chuoi-matcha',
    code: '03',
    featured: false,
    name: 'Bánh Protein Chuối Matcha',
    shortDesc: 'Chuối chín dịu ngọt hòa cùng hương vani nhẹ và bột trà xanh Matcha Uji thanh mát, hậu vị sạch.',
    flavorProfile: 'Chát thanh trà xanh · Dịu vị chuối · Hậu vị sạch',
    accentColor: '#384935',
    badge: '13g Đạm',
    netWeightG: 70,
    packSize: '1 bánh 70g (Hộp dùng thử 3 vị 210g · Hộp 6 bánh 420g)',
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
      'Chiết xuất vani tự nhiên & chất xơ hòa tan từ rễ rau diếp xoăn (Inulin)',
      'Bơ lạt lên men, dầu hướng dương ép lạnh',
      'Đường ăn kiêng Stevia tự nhiên, muối biển',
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
    image: {
      avif: '/images/flavor-matcha-almond.avif',
      webp: '/images/flavor-matcha-almond.webp',
      fallback: '/images/flavor-matcha-almond.jpg',
      width: 900,
      height: 1125,
      alt: 'Bánh Protein Chuối Matcha Chúi 70g khuôn giấy vuông rắc hạnh nhân lát màu xanh ô liu tự nhiên, cốt bánh ẩm mịn trên đĩa gốm kem',
    },
  },
];

export const REGULAR_CAKE_BASELINE = {
  name: 'Bánh chuối vani thông thường (70g)',
  calories: 245,
  protein: 3.2,
  fat: 12.0,
  carbs: 31.0,
  sugar: 18.5,
  fiber: 1.2,
};

export const INGREDIENT_PILLARS = [
  {
    index: 'A',
    category: 'Nền chuối chín & Vani',
    title: 'Chuối chín Laba (34–38%) & Vani Madagascar tự nhiên',
    detail: 'Chuối chín nghiền tươi kết hợp chiết xuất và hạt vani tự nhiên tạo độ mềm ẩm, thơm ấm đặc trưng cho bánh Protein chuối vani 70g mà không cần nhiều chất béo hay siro đường.',
  },
  {
    index: 'B',
    category: 'Nguồn đạm',
    title: 'Whey Isolate & Đạm sữa nguyên chất',
    detail: 'Phối trộn Whey Protein Isolate với Milk Protein Concentrate giúp mỗi bánh 70g đạt 13–15g đạm hoàn chỉnh (cao nhất 15g ở vị Vani) mà không bị khô xác hay lợn cợn bột.',
  },
  {
    index: 'C',
    category: 'Bột nền & Chất xơ',
    title: 'Yến mạch nguyên cám & Inulin rau diếp xoăn',
    detail: '100% không dùng bột mì tẩy trắng. Yến mạch xay mịn kết hợp chất xơ hòa tan Inulin giúp kết cấu bánh chắc mịn và bổ sung 4,2–4,6g chất xơ mỗi bánh 70g.',
  },
  {
    index: 'D',
    category: 'Vị ngọt & Chất béo',
    title: 'Đường ăn kiêng Stevia & Bơ lạt lên men',
    detail: 'Vị ngọt thanh đến từ chuối chín và đường ăn kiêng Stevia tự nhiên (không đường mía tinh luyện). Mùi thơm bánh nướng đến từ bơ lạt lên men và dầu ép lạnh — không dùng dầu cọ hydro hóa.',
  },
];

export const EXCLUDED_INGREDIENTS = [
  'Không đường mía tinh luyện hay siro bắp (HFCS)',
  'Không chất bảo quản tổng hợp (Sorbat, Benzoat)',
  'Không dầu cọ hydro hóa hay chất béo chuyển hóa (Trans fat)',
  'Không bột mì tẩy trắng',
  'Không phẩm màu hay hương vani, hương chuối tổng hợp',
  'Định lượng chuẩn 70g mỗi bánh — vị Vani chủ đạo',
];

export const PROCESS_TIMELINE = [
  {
    step: '01',
    title: 'Chọn chuối chín đúng độ & ủ hương vani',
    duration: 'Kiểm tra độ Brix',
    detail: 'Chuối Laba được ủ chín tự nhiên đến độ ngọt ổn định rồi nghiền nhuyễn cùng trứng thanh trùng và hạt vani Madagascar để làm nền ẩm thơm dịu.',
  },
  {
    step: '02',
    title: 'Rây mịn đạm sữa & bột yến mạch',
    duration: '18 phút',
    detail: 'Đạm whey/casein và yến mạch được rây hai lần, trộn chậm với cốt chuối vani (hoặc cacao, matcha Uji) để hỗn hợp đồng nhất, không vón cục.',
  },
  {
    step: '03',
    title: 'Nướng đối lưu nhiệt độ thấp',
    duration: '16 phút · 165°C',
    detail: 'Nướng ở 165°C giúp giữ nguyên độ ẩm tự nhiên của chuối, hương thơm thanh của vani bên trong lõi bánh và bảo toàn cấu trúc đạm sữa.',
  },
  {
    step: '04',
    title: 'Cắt định lượng 70g & Đóng gói kín',
    duration: 'Hạn dùng tối đa 7 ngày',
    detail: 'Bánh nguội trong phòng sạch, cắt chuẩn 70g mỗi bánh và hàn kín từng gói riêng. Vì hoàn toàn không dùng chất bảo quản, bánh giữ tươi ngon tối đa 7 ngày.',
  },
];

export const FAQS = [
  {
    question: 'Tiệm Chúi hiện có những loại bánh nào?',
    answer: 'Chúi tập trung vào dòng Bánh Protein Chuối nướng chuẩn 70g/bánh, lấy Bánh Protein Chuối Vani (15g đạm) làm chủ đạo, bên cạnh hai lựa chọn Bánh Protein Chuối Socola (14g đạm) và Bánh Protein Chuối Matcha (13g đạm).',
  },
  {
    question: 'Bánh Protein Chuối Vani của Chúi khác gì bánh thường hay protein bar?',
    answer: 'Bánh chuối vani thông thường nhiều bơ đường tinh luyện và chỉ có khoảng 3g đạm mỗi 70g. Protein bar ép lạnh lại hay bị dẻo dính và có vị bột. Bánh Protein Chuối Vani của Chúi dùng chuối chín Laba nghiền tươi, hạt vani tự nhiên, đường ăn kiêng Stevia kết hợp đạm sữa và nướng thật trong lò nên mềm ẩm, ít ngọt và đạt 15g đạm mỗi bánh 70g.',
  },
  {
    question: 'Vì sao mỗi bánh của Chúi có định lượng 70g?',
    answer: 'Định lượng 70g (154–159 kcal, 13–15g đạm) được tính toán để vừa đủ một khẩu phần chắc bụng cho bữa sáng nhanh, giờ xế hoặc sau buổi tập mà không gây ngán hay dư thừa calo. Toàn bộ bảng dinh dưỡng của Chúi đều niêm yết trực tiếp trên đúng 1 bánh 70g để bạn theo dõi macro ngay lập tức.',
  },
  {
    question: 'Bánh không có chất bảo quản thì để được bao lâu?',
    answer: 'Vì làm từ chuối chín tươi và hoàn toàn không dùng chất bảo quản, mỗi Bánh Protein Chuối Chúi 70g để được tối đa 7 ngày kể từ ngày nướng (khoảng 3 ngày ở nhiệt độ phòng mát dưới 25°C hoặc tối đa 7 ngày khi bảo quản trong ngăn mát tủ lạnh 2–6°C).',
  },
  {
    question: 'Người ăn chay hoặc dị ứng sữa có dùng được không?',
    answer: 'Cả 3 vị Bánh Protein Chuối (Vani, Socola, Matcha) đều dùng trứng gà tươi, đạm từ sữa bò (whey & casein) và bơ lạt nên phù hợp với người ăn chay có trứng sữa (ovo-lacto vegetarian), nhưng chưa phù hợp với người thuần chay (vegan) hoặc dị ứng đạm sữa bò.',
  },
  {
    question: 'Tôi có thể đặt mua bánh của Chúi bằng cách nào? Có hộp ăn thử không?',
    answer: 'Hiện tại Chúi chỉ bán trực tuyến để đảm bảo mỗi hộp bánh gửi đi đều là mẻ nướng mới nhất trong ngày. Khách lần đầu có thể chọn Hộp Dùng Thử 3 Vị (3 bánh 70g: Vani, Socola, Matcha) hoặc Hộp 6 Bánh (420g — riêng vị Vani hoặc mix 3 vị) bằng cách nhắn Zalo, Facebook Messenger hoặc gọi hotline 0398608803.',
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}
