// Tomortle Mall mở rộng (tham khảo bố cục TTTM thật: nhà sách + đồ chơi, gia dụng + nội thất, khu ẩm thực + rạp phim, thể thao + trang sức + nhà thuốc).
// market.js gộp vào MALL_COUNTERS / MALL_PROD / MALL_FLOORS. Món: [icon, tên, giá, '', w].
// w quyết định cách dùng trong 🎒 (room.html bagUse): book: đọc · stat: viết thư · toy: chơi · blind: mở hộp → fig: tượng · pet: cho thú cưng
// home:<loại đồ CAT>:#màu đặt vào phòng · appl: bật đồ điện · kit: mang vào bếp · sleep: ngủ ngon · gym: tập · med: uống/dùng · còn lại là đồ mặc.
// Quầy có food:1 (khu ẩm thực) thì đồ mua vào tủ lạnh (pantry), ăn/uống được ở 🎒.
export const PLUS_COUNTERS = {
  // Tầng 8 · Nhà sách · đồ chơi · thú cưng
  books: { n: 'Nhà sách Tomortle', e: '📚', w: 2, h: 62, c: '#fff8e1', s: 'tall', f: 11 },
  pens: { n: 'Văn phòng phẩm · thiệp', e: '✏️', w: 2, h: 30, c: '#e1f5fe', s: 'low', f: 11 },
  toys: { n: 'Đồ chơi · Lego', e: '🧸', w: 2, h: 62, c: '#fff3e0', s: 'tall', f: 11 },
  blindbox: { n: 'Blind box · art toy', e: '🎁', w: 2, h: 30, c: '#fce4ec', s: 'low', f: 11 },
  petshop: { n: 'Pet shop', e: '🐾', w: 2, h: 62, c: '#e8f5e9', s: 'tall', f: 11 },
  // Tầng 9 · Gia dụng & nội thất
  furni: { n: 'Nội thất · decor', e: '🛋️', w: 2, h: 30, c: '#efebe9', s: 'low', f: 12 },
  appli: { n: 'Điện máy · nhà thông minh', e: '🔌', w: 2, h: 62, c: '#e3f2fd', s: 'tall', f: 12 },
  kitware: { n: 'Đồ bếp · gia dụng', e: '🍳', w: 2, h: 62, c: '#fff3e0', s: 'tall', f: 12 },
  bedding: { n: 'Chăn ga gối · đồ ngủ', e: '🛏️', w: 2, h: 30, c: '#f3e5f5', s: 'low', f: 12 },
  // Tầng 10 · Khu ẩm thực (food court)
  milktea: { n: 'Trà sữa · trà trái cây', e: '🧋', w: 2, h: 32, c: '#ffe0b2', s: 'deli', f: 13, food: 1 },
  cafe: { n: 'Cà phê · bánh ngọt', e: '☕', w: 2, h: 32, c: '#d7ccc8', s: 'deli', f: 13, food: 1 },
  fastfood: { n: 'Gà rán · burger · pizza', e: '🍗', w: 2, h: 32, c: '#ffcdd2', s: 'deli', f: 13, food: 1 },
  asianfood: { n: 'Món Hàn · Nhật · Thái', e: '🍣', w: 2, h: 32, c: '#e0f2f1', s: 'deli', f: 13, food: 1 },
  dessert: { n: 'Kem · chè · bánh flan', e: '🍦', w: 1, h: 66, c: '#f8bbd0', s: 'fridge', f: 13, food: 1 },
  // Tầng 11 · Thể thao · mắt kính · trang sức · nhà thuốc
  sportwear: { n: 'Đồ tập · chạy bộ', e: '🏃', w: 2, h: 62, c: '#e8eaf6', s: 'tall', f: 14 },
  gymgear: { n: 'Dụng cụ tập gym', e: '🏋️', w: 2, h: 30, c: '#cfd8dc', s: 'low', f: 14 },
  eyewear: { n: 'Mắt kính', e: '👓', w: 2, h: 30, c: '#fafafa', s: 'low', f: 14 },
  jewelry: { n: 'Trang sức · vàng bạc', e: '💎', w: 2, h: 30, c: '#fff8e1', s: 'low', f: 14 },
  watches: { n: 'Đồng hồ', e: '⌚', w: 2, h: 30, c: '#eceff1', s: 'low', f: 14 },
  drugstore: { n: 'Nhà thuốc · sức khoẻ', e: '💊', w: 2, h: 62, c: '#e8f5e9', s: 'tall', f: 14 },
};
export const PLUS_FLOORS = {
  mall8: { n: 'Tầng 8 · Sách · đồ chơi · thú cưng', s: 'T8' },
  mall9: { n: 'Tầng 9 · Gia dụng & nội thất', s: 'T9' },
  mall10: { n: 'Tầng 10 · Khu ẩm thực & rạp phim', s: 'T10' },
  mall11: { n: 'Tầng 11 · Thể thao · trang sức · nhà thuốc', s: 'T11' },
};
// tượng trong từng dòng blind box (mở hộp ra ngẫu nhiên, tượng "ẩn" hiếm 1/12)
export const BLIND = {
  bunny: ['🐰 Thỏ Mây', '🐰 Thỏ Dâu', '🐰 Thỏ Ngủ Gật', '🐰 Thỏ Phi Hành Gia', '🐰 Thỏ Bánh Bao', '🌟 Thỏ Cầu Vồng (ẩn)'],
  forest: ['🦊 Cáo Lá Phong', '🦔 Nhím Hạt Dẻ', '🐻 Gấu Mật Ong', '🦉 Cú Đọc Sách', '🐿️ Sóc Đeo Kính', '🌟 Hươu Phát Sáng (ẩn)'],
  sweets: ['🍩 Bé Donut', '🍰 Bé Bánh Kem', '🍡 Bé Dango', '🧁 Bé Cupcake', '🍮 Bé Flan', '🌟 Bé Kẹo Bông Vàng (ẩn)'],
  space: ['🚀 Mèo Tên Lửa', '🪐 Mèo Sao Thổ', '👽 Mèo Ngoài Hành Tinh', '🌙 Mèo Trăng Khuyết', '☄️ Mèo Sao Băng', '🌟 Mèo Thiên Hà (ẩn)'],
  couple: ['💑 Đôi Đi Dạo', '💏 Đôi Ôm Nhau', '🫶 Đôi Bắn Tim', '☔ Đôi Chung Ô', '🎡 Đôi Đu Quay', '🌟 Đôi Cầu Hôn (ẩn)'],
  ocean: ['🐳 Cá Voi Mây', '🪼 Sứa Phát Sáng', '🦦 Rái Cá Ôm Ngọc', '🐙 Bạch Tuộc Nơ Hồng', '🐬 Cá Heo Hồng', '🌟 Nàng Tiên Cá Ngọc Trai (ẩn)'],
  zodiac: ['♈ Bé Cừu Bông', '♌ Bé Sư Tử Ngái Ngủ', '♎ Bé Thiên Bình Hồng', '♓ Bé Cá Mơ Màng', '♐ Bé Nhân Mã Bay', '🌟 Nữ Thần Ngân Hà (ẩn)'],
  cafe: ['☕ Bé Latte Art', '🥐 Bé Sừng Bò', '🧋 Bé Trân Châu', '🍰 Bé Bánh Dâu', '🍵 Bé Matcha', '🌟 Chủ Quán Gấu Vàng (ẩn)'],
  garden: ['🧚 Tiên Hoa Đào', '🍄 Bé Nấm Đỏ', '🦋 Bướm Pha Lê', '🐝 Ong Mật Ngọt', '🐞 Bọ Rùa May Mắn', '🌟 Nữ Hoàng Hoa Hồng (ẩn)'],
  pets: ['🐱 Mèo Hoàng Thượng', '🐶 Cún Corgi Mông To', '🐹 Hamster Má Phính', '🐰 Thỏ Lông Xù', '🦊 Cáo Tuyết Nhỏ', '🌟 Mèo Thần Tài Vàng (ẩn)'],
  winter: ['⛄ Bé Người Tuyết Hồng', '🦌 Bé Tuần Lộc Mũi Đỏ', '🐧 Cánh Cụt Đội Len', '🐻‍❄️ Gấu Bắc Cực Ôm Sao', '🎄 Bé Cây Thông Nhỏ', '🌟 Công Chúa Băng Giá (ẩn)'],
};
const F = (rows) => rows.map(([e, n, p, w = '']) => [e, n, p, '', w]);
export const PLUS_PROD = {
  books: F([
    ['📕', 'Sách Nhà Giả Kim', 79000, 'book:novel'], ['📗', 'Sách Đắc Nhân Tâm', 86000, 'book:self'], ['📘', 'Sách Tuổi Trẻ Đáng Giá Bao Nhiêu', 90000, 'book:self'],
    ['📙', 'Sách Hai Số Phận', 175000, 'book:novel'], ['📒', 'Truyện tranh Doraemon tập 1', 25000, 'book:comic'], ['📓', 'Truyện tranh Thám tử lừng danh Conan tập 100', 30000, 'book:comic'],
    ['📔', 'Sách Ngôn ngữ tình yêu (5 love languages)', 120000, 'book:love'], ['📕', 'Tiểu thuyết Tôi thấy hoa vàng trên cỏ xanh', 110000, 'book:novel'],
    ['📗', 'Sách nấu ăn 100 món cơm nhà', 150000, 'book:cook'], ['📘', 'Sách học tiếng Anh giao tiếp', 135000, 'book:learn'], ['📙', 'Sách ảnh du lịch Việt Nam', 450000, 'book:travel'],
    ['📚', 'Bộ Harry Potter 7 tập', 1350000, 'book:novel'], ['📖', 'Sách Hoàng Tử Bé bản bìa cứng', 145000, 'book:novel'], ['📓', 'Sổ tay 100 điều hai đứa muốn làm', 99000, 'book:love'],
    ['📕', 'Sách cổ bản in đầu tiên có chữ ký (sưu tầm)', 25000000, 'book:novel'],
  ]),
  pens: F([
    ['✏️', 'Bộ bút chì màu 24 cây', 65000, 'stat:'], ['🖊️', 'Bút gel mực tím thơm', 15000, 'stat:'], ['🖋️', 'Bút máy khắc tên', 350000, 'stat:'], ['💌', 'Thiệp tình yêu tự gấp', 25000, 'stat:'],
    ['✉️', 'Bộ phong bì sáp niêm phong', 120000, 'stat:'], ['🗒️', 'Giấy note hình trái tim', 18000, 'stat:'], ['📒', 'Sổ bullet journal da bò', 290000, 'stat:'], ['🎀', 'Băng dính washi hoa nhí', 22000, 'stat:'],
    ['🖍️', 'Bút highlight màu pastel', 45000, 'stat:'], ['🖋️', 'Bút máy Montblanc Meisterstück', 18900000, 'stat:'],
  ]),
  toys: F([
    ['🧱', 'Lego hoa hồng vĩnh cửu', 1290000, 'toy:🌹'], ['🧱', 'Lego căn nhà nhỏ của hai đứa', 2490000, 'toy:🏠'], ['🧱', 'Lego siêu xe thể thao', 4990000, 'toy:🏎️'],
    ['🧸', 'Gấu bông khổng lồ 1m6', 890000, 'home:teddy:#d4a373'], ['🧸', 'Gấu bông hồng ôm ngủ', 390000, 'home:teddy:#f8bbd0'], ['🧩', 'Tranh ghép 1000 mảnh Hội An', 320000, 'toy:🧩'],
    ['🪀', 'Yo-yo phát sáng', 45000, 'toy:🪀'], ['🪁', 'Diều cánh bướm', 120000, 'toy:🪁'], ['🎲', 'Board game Ma sói', 250000, 'toy:🎲'], ['🃏', 'Board game Uno', 90000, 'toy:🃏'],
    ['🚂', 'Bộ tàu hoả chạy pin', 650000, 'toy:🚂'], ['🛸', 'Máy bay điều khiển mini', 790000, 'toy:🛸'], ['🫧', 'Súng thổi bong bóng', 85000, 'toy:🫧'],
  ]),
  blindbox: F([
    ['🎁', 'Blind box Thỏ Mây', 250000, 'blind:bunny'], ['🎁', 'Blind box Rừng Xanh', 280000, 'blind:forest'], ['🎁', 'Blind box Tiệm Bánh', 220000, 'blind:sweets'],
    ['🎁', 'Blind box Mèo Vũ Trụ', 320000, 'blind:space'], ['🎁', 'Blind box Hai Đứa Mình', 350000, 'blind:couple'], ['📦', 'Thùng blind box Thỏ Mây (6 hộp)', 1450000, 'blind:bunny'],
    ['🗿', 'Art toy phiên bản giới hạn 1000%', 32000000, 'toy:🗿'],
    ['🧸', 'Kệ trưng bày tượng blind box', 990000, 'home:figshelf:#f6e1ea'],
  ]),
  petshop: F([
    ['🦴', 'Bánh thưởng xương gặm', 45000, 'pet:food'], ['🥫', 'Pate cá ngừ cho mèo', 25000, 'pet:food'], ['🍖', 'Hạt khô cao cấp 2kg', 390000, 'pet:food'], ['🐟', 'Súp thưởng Ciao', 30000, 'pet:food'],
    ['🧶', 'Cuộn len đồ chơi', 35000, 'pet:toy'], ['🪶', 'Cần câu mèo lông vũ', 55000, 'pet:toy'], ['🎾', 'Bóng tennis cho cún', 40000, 'pet:toy'], ['🎀', 'Nơ cổ cho thú cưng', 60000, 'pet:acc'],
    ['🧥', 'Áo len cho thú cưng', 150000, 'pet:acc'], ['🛏️', 'Ổ nệm êm cho thú cưng', 320000, 'home:petbed:#bde0fe'], ['🧴', 'Sữa tắm thú cưng thơm đào', 120000, 'pet:bath'],
    ['🏰', 'Nhà cây cho mèo 5 tầng', 2900000, 'pet:toy'],
  ]),
  furni: F([
    ['🛋️', 'Sofa nhung xanh rêu', 12900000, 'home:sofa:#6b8f71'], ['🛋️', 'Sofa da bò cognac', 34900000, 'home:sofa:#a0522d'], ['🛋️', 'Sofa hồng phấn 2 chỗ', 8900000, 'home:sofa:#f4a6c0'],
    ['💡', 'Đèn cây dáng nấm', 1290000, 'home:lamp:#ffe08a'], ['💡', 'Đèn ngủ mặt trăng', 490000, 'home:lamp:#fff8e1'], ['🌿', 'Cây trầu bà Nam Mỹ', 650000, 'home:plant:#e07a5f'],
    ['🪴', 'Cây bàng Singapore', 890000, 'home:plant:#c9a227'], ['🧶', 'Thảm lông xù tròn', 790000, 'home:rug:#ffd6e5'], ['🧶', 'Thảm Ba Tư dệt tay', 18900000, 'home:rug:#8e2a3a'],
    ['📖', 'Kệ sách gỗ sồi 5 tầng', 2390000, 'home:shelf:#c99b74'], ['💐', 'Bình gốm men lam', 450000, 'home:vase:#90caf9'], ['💺', 'Ghế đôn bọc nhung', 690000, 'home:chair:#cdb4db'],
    ['👗', 'Tủ quần áo cánh kính', 6900000, 'home:wardrobe:#f6e1ea'], ['📚', 'Bàn làm việc gỗ óc chó', 5900000, 'home:desk:#8d6e63'], ['🎲', 'Bàn trà tròn', 1590000, 'home:gametable:#b08968'],
    ['🛏️', 'Giường gỗ sồi đôi', 15900000, 'home:bed:#ffb3c9'], ['🎈', 'Bóng bay trang trí phòng', 150000, 'home:balloon:#ff8fab'],
  ]),
  appli: F([
    ['📺', 'Smart TV 65 inch OLED', 32900000, 'home:tv:#3e2723'], ['❄️', 'Tủ lạnh 4 cánh inverter', 28900000, 'home:fridge:#eceff1'], ['🎶', 'Loa đĩa than retro', 3990000, 'home:record:#a26769'],
    ['🤖', 'Robot hút bụi lau nhà', 8990000, 'appl:robot'], ['🌬️', 'Máy lọc không khí', 4590000, 'appl:air'], ['💨', 'Quạt không cánh', 6990000, 'appl:fan'], ['🌫️', 'Máy tạo ẩm tinh dầu', 690000, 'appl:aroma'],
    ['🎥', 'Máy chiếu mini xem phim', 5490000, 'appl:movie'], ['💡', 'Bóng đèn thông minh đổi màu', 390000, 'appl:light'], ['🔊', 'Loa thông minh ra lệnh giọng nói', 1990000, 'appl:speaker'],
    ['🧺', 'Máy giặt sấy 10kg', 15900000, 'appl:wash'], ['🎹', 'Đàn piano điện', 18900000, 'home:piano:#212121'],
    ['🤖', 'Robot hút bụi tay gắp 2026', 24900000, 'appl:robot'], ['🌬️', 'Máy sấy tóc ion âm tốc độ cao', 3990000, 'appl:fan'], ['💧', 'Máy lọc nước nóng lạnh để bàn', 6490000, 'appl:air'],
    ['👔', 'Tủ chăm sóc quần áo hấp sấy', 29900000, 'appl:wash'], ['🍽️', 'Máy rửa bát mini cho 2 người', 7990000, 'appl:wash'],
  ]),
  kitware: F([
    ['🍳', 'Chảo chống dính đáy từ', 450000, 'kit:'], ['🍲', 'Nồi lẩu điện đa năng', 890000, 'kit:'], ['🍚', 'Nồi cơm điện cao tần', 3290000, 'kit:'], ['🥘', 'Nồi chiên không dầu 6L', 2190000, 'kit:'],
    ['🔪', 'Bộ dao Nhật 5 món', 2900000, 'kit:'], ['🥤', 'Máy xay sinh tố', 1290000, 'kit:'], ['☕', 'Máy pha cà phê espresso', 8900000, 'kit:'], ['🫖', 'Ấm siêu tốc thuỷ tinh', 390000, 'kit:'],
    ['🍽️', 'Bộ bát đĩa sứ 24 món', 1590000, 'kit:'], ['🥢', 'Đũa đôi khắc tên', 120000, 'kit:'], ['🧇', 'Máy làm bánh waffle', 790000, 'kit:'], ['🍞', 'Lò nướng 40L', 2490000, 'kit:'],
    ['♨️', 'Nồi chiên hơi nước 2 tầng', 3890000, 'kit:'], ['🥛', 'Máy làm sữa hạt mini chống ồn', 1890000, 'kit:'], ['☕', 'Máy pha cà phê viên nén mini', 2990000, 'kit:'], ['🍱', 'Hộp cơm cắm điện giữ nhiệt', 490000, 'kit:'],
  ]),
  bedding: F([
    ['🛏️', 'Bộ chăn ga lụa tencel', 1890000, 'sleep:'], ['🛏️', 'Chăn lông vũ mùa đông', 2590000, 'sleep:'], ['🛌', 'Gối cao su non', 590000, 'sleep:'], ['🧸', 'Gối ôm hình cá mập', 290000, 'sleep:'],
    ['😴', 'Bịt mắt ngủ lụa', 120000, 'sleep:'], ['🕯️', 'Nến thơm lavender', 250000, 'sleep:'], ['@tee/f8bbd0/ffffff/Pyjama', 'Bộ pyjama lụa hồng', 690000, 'top:shirt:#f8bbd0'],
    ['🔥', 'Đệm sưởi ấm mùa đông thông minh', 1690000, 'sleep:'], ['🛌', 'Gối công thái học làm mát', 890000, 'sleep:'], ['🛏️', 'Chăn trọng lực giúp ngủ sâu', 1990000, 'sleep:'],
    ['@tee/90caf9/ffffff/Pyjama', 'Bộ pyjama cotton xanh', 450000, 'top:shirt:#90caf9'], ['🛏️', 'Đệm cao su thiên nhiên', 12900000, 'sleep:'],
  ]),
  milktea: F([
    ['🧋', 'Trà sữa trân châu đường đen', 45000], ['🧋', 'Trà sữa matcha kem cheese', 55000], ['🧋', 'Trà sữa khoai môn', 49000], ['🍹', 'Trà đào cam sả', 45000],
    ['🍹', 'Trà vải hoa hồng', 49000], ['🥤', 'Sữa tươi trân châu hoàng kim', 52000], ['🍵', 'Trà ô long sữa nướng', 50000], ['🧋', 'Trà sữa size khổng lồ 1 lít', 79000],
  ]),
  cafe: F([
    ['☕', 'Cà phê muối', 39000], ['☕', 'Bạc xỉu đá', 35000], ['☕', 'Cappuccino nóng', 59000], ['🍵', 'Matcha latte đá', 65000], ['🥐', 'Bánh sừng bò bơ Pháp', 45000],
    ['🍰', 'Bánh tiramisu', 69000], ['🥯', 'Bánh mì bagel kem phô mai', 55000], ['🍪', 'Bánh quy socola chip', 29000], ['☕', 'Cà phê Kopi Luwak (chồn)', 450000],
  ]),
  fastfood: F([
    ['🍗', 'Gà rán giòn cay 2 miếng', 79000], ['🍔', 'Burger bò phô mai 2 tầng', 89000], ['🍕', 'Pizza hải sản cỡ vừa', 189000], ['🍟', 'Khoai tây chiên lắc phô mai', 35000],
    ['🌭', 'Xúc xích Đức nướng', 45000], ['🍗', 'Combo gà rán cho 2 người', 199000], ['🌮', 'Taco bò Mexico', 65000], ['🥪', 'Sandwich gà nướng', 55000],
  ]),
  asianfood: F([
    ['🍣', 'Sushi cá hồi 8 miếng', 159000], ['🍜', 'Mì ramen tonkotsu', 129000], ['🍲', 'Tokbokki phô mai', 79000], ['🍱', 'Cơm cuộn kimbap', 59000], ['🍛', 'Cơm cà ri Nhật', 99000],
    ['🍤', 'Tempura tôm', 119000], ['🍲', 'Lẩu Thái tomyum mini', 149000], ['🥟', 'Há cảo tôm hấp', 69000], ['🍗', 'Gà rán Hàn sốt cay ngọt', 149000], ['🍣', 'Sushi bò Wagyu A5 phủ vàng lá', 1290000],
  ]),
  dessert: F([
    ['🍦', 'Kem ốc quế vani', 15000], ['🍨', 'Kem dừa trái dừa', 45000], ['🍧', 'Bingsu xoài', 89000], ['🍮', 'Bánh flan caramel', 20000], ['🍡', 'Chè khúc bạch', 35000],
    ['🍧', 'Chè Thái sầu riêng', 39000], ['🧁', 'Cupcake dâu tây', 39000], ['🍩', 'Bánh donut socola', 29000], ['🍫', 'Kem gelato Ý 3 viên', 99000],
  ]),
  sportwear: F([
    ['@tee/212121/fafafa/Run', 'Áo tập dry-fit đen', 390000, 'top:tee:#212121'], ['@tee/f48fb1/fafafa/Yoga', 'Áo bra tập yoga hồng', 450000, 'top:tee:#f48fb1'],
    ['@hoodie/90caf9/fafafa/Gym', 'Áo khoác gió chạy bộ', 890000, 'top:hoodie:#90caf9'], ['@pants/212121/fafafa/', 'Quần legging tập gym đen', 490000, 'bot:pants:#212121'],
    ['@pants/607d8b/fafafa/', 'Quần jogger xám', 590000, 'bot:pants:#607d8b'], ['@pants/1e88e5/fafafa/', 'Quần short chạy bộ xanh', 290000, 'bot:shorts:#1e88e5'],
    ['@shoe/fafafa/f06292/Run', 'Giày chạy bộ êm như mây', 2990000, 'shoe:#fafafa'], ['@shoe/212121/c6ff00/Pro', 'Giày chạy bộ carbon thi đấu', 6490000, 'shoe:#212121'],
    ['@cap/fafafa/212121/Run', 'Mũ lưỡi trai chạy bộ', 290000, 'acc:cap'], ['@tee/ffeb3b/212121/Club', 'Áo đôi câu lạc bộ chạy', 350000, 'top:tee:#ffeb3b'],
  ]),
  gymgear: F([
    ['🏋️', 'Tạ tay 5kg (đôi)', 390000, 'gym:lift'], ['🧘', 'Thảm yoga TPE tím', 450000, 'gym:yoga'], ['🪢', 'Dây nhảy đếm số', 120000, 'gym:jump'], ['🥊', 'Găng đấm bốc', 690000, 'gym:box'],
    ['💪', 'Dây kháng lực 5 mức', 250000, 'gym:band'], ['🥤', 'Bình lắc whey', 99000, 'gym:shake'], ['🥛', 'Whey protein vị socola', 1590000, 'gym:shake'], ['⌚', 'Vòng đeo đo nhịp tim', 990000, 'gym:hr'],
    ['🚲', 'Xe đạp tập tại nhà', 7900000, 'gym:bike'], ['🏃', 'Máy chạy bộ gấp gọn', 14900000, 'gym:run'],
  ]),
  eyewear: F([
    ['@glasses/212121', 'Kính gọng tròn đen cổ điển', 590000, 'acc:glasses'], ['@glasses/f48fb1', 'Kính gọng mắt mèo hồng', 690000, 'acc:glasses'], ['@glasses/c9a227', 'Kính gọng kim loại vàng', 1290000, 'acc:glasses'],
    ['@glasses/795548', 'Kính râm Ray-Ban Aviator', 4590000, 'acc:glasses'], ['@glasses/212121', 'Kính râm Gentle Monster', 7900000, 'acc:glasses'], ['@glasses/90caf9', 'Kính chống ánh sáng xanh', 450000, 'acc:glasses'],
    ['@glasses/fafafa', 'Kính đôi gọng trong suốt', 790000, 'acc:glasses'], ['@glasses/c9a227', 'Kính Cartier gọng vàng 18K', 98000000, 'acc:glasses'],
  ]),
  jewelry: F([
    ['@jewel/fff8e1/c9a227', 'Nhẫn đôi vàng 18K', 6900000, 'ring:#c9a227'], ['@jewel/eceff1/b0bec5', 'Nhẫn bạc khắc tên', 590000, 'ring:#b0bec5'], ['@jewel/fce4ec/f48fb1', 'Nhẫn kim cương cầu hôn', 89000000, 'ring:#e1f5fe'],
    ['@jewel/fff8e1/c9a227', 'Dây chuyền mặt trái tim vàng', 4900000, 'neck:#c9a227'], ['@jewel/eceff1/b0bec5', 'Dây chuyền bạc chữ cái', 690000, 'neck:#b0bec5'], ['@jewel/e3f2fd/90caf9', 'Dây chuyền ngọc trai', 3900000, 'neck:#fafafa'],
    ['@jewel/fff8e1/c9a227', 'Vòng tay vàng hoa mai', 5900000, 'brace:#c9a227'], ['@jewel/fce4ec/f48fb1', 'Vòng tay charm hồng', 1590000, 'brace:#f48fb1'], ['@jewel/e8f5e9/43a047', 'Vòng tay ngọc bích', 12900000, 'brace:#43a047'],
    ['@jewel/fff8e1/c9a227', 'Kiềng cưới vàng 24K', 45000000, 'neck:#c9a227'],
  ]),
  watches: F([
    ['@watch/212121/c9a227', 'Đồng hồ Casio vàng cổ điển', 1290000, 'watch:#c9a227'], ['@watch/212121/fafafa', 'Đồng hồ Daniel Wellington trắng', 3900000, 'watch:#fafafa'],
    ['@watch/212121/f48fb1', 'Đồng hồ đôi dây da hồng', 2490000, 'watch:#f48fb1'], ['@watch/212121/1565c0', 'Đồng hồ lặn Seiko xanh', 9900000, 'watch:#1565c0'],
    ['@watch/212121/43a047', 'Đồng hồ Rolex Submariner xanh lá', 420000000, 'watch:#43a047'], ['@watch/212121/b0bec5', 'Đồng hồ Omega Speedmaster Moonwatch', 180000000, 'watch:#b0bec5'],
    ['@watch/212121/ffeb3b', 'Đồng hồ điện tử Casio G-Shock vàng', 2990000, 'watch:#ffeb3b'],
  ]),
  drugstore: F([
    ['💊', 'Vitamin C sủi', 85000, 'med:vit'], ['💊', 'Viên uống tổng hợp mỗi ngày', 390000, 'med:vit'], ['🩹', 'Băng cá nhân hoạt hình', 35000, 'med:band'], ['😷', 'Khẩu trang 4 lớp (hộp 50)', 45000, 'med:mask'],
    ['🌡️', 'Nhiệt kế điện tử', 150000, 'med:temp'], ['🍯', 'Siro ho mật ong', 65000, 'med:cough'], ['💧', 'Nước muối sinh lý', 8000, 'med:salt'], ['🧴', 'Dầu gió xanh', 25000, 'med:oil'],
    ['💊', 'Men vi sinh tiêu hoá', 220000, 'med:vit'], ['🩺', 'Máy đo huyết áp', 990000, 'med:temp'], ['🌿', 'Đông trùng hạ thảo hộp quà', 3900000, 'med:vit'],
  ]),
};
// các quầy đặc biệt không bán hàng: khu trò chơi (mở Góc chơi), rạp phim (mở Xem phim chung)
export const PLUS_LAYOUT = {
  mall8: [['books', 0, 0, 0], ['pens', 2, 0, 0], ['toys', 4, 0, 0], ['blindbox', 6, 0, 0], ['petshop', 0, 2, 1], ['gamezone', 3, 3, 0], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]],
  mall9: [['furni', 0, 0, 0], ['appli', 2, 0, 0], ['kitware', 4, 0, 0], ['bedding', 6, 0, 0], ['sofa', 3, 3, 0], ['lamp', 2, 3, 0], ['plant', 7, 3, 3], ['vase', 5, 3, 0], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]],
  mall10: [['milktea', 0, 0, 0], ['cafe', 2, 0, 0], ['fastfood', 4, 0, 0], ['asianfood', 6, 0, 0], ['dessert', 0, 2, 1], ['cinema', 0, 4, 1], ['ktable', 3, 3, 0], ['chair', 3, 2, 0], ['chair', 4, 4, 2], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]],
  mall11: [['sportwear', 0, 0, 0], ['gymgear', 2, 0, 0], ['eyewear', 4, 0, 0], ['jewelry', 6, 0, 0], ['watches', 0, 2, 1], ['drugstore', 0, 4, 1], ['fitting', 7, 3, 3], ['plant', 4, 3, 0], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]],
};
/* ================= Tầng 12 · Tổ Ấm Home: cửa hàng nội thất & decor (kiểu showroom nội thất trong TTTM) ================= */
// đồ đặt sàn: home:<loại CAT>:#màu · đồ treo tường: wall:<loại WCAT>:#màu (room.html wallPlace)
Object.assign(PLUS_COUNTERS, {
  homeliving: { n: 'Phòng khách · sofa · ghế', e: '🛋️', w: 2, h: 30, c: '#efebe9', s: 'low', f: 15 },
  homebed: { n: 'Phòng ngủ · giường · tủ', e: '🛏️', w: 2, h: 30, c: '#fce4ec', s: 'low', f: 15 },
  homelight: { n: 'Đèn trang trí', e: '💡', w: 2, h: 62, c: '#fff8e1', s: 'tall', f: 15 },
  homeplant: { n: 'Cây xanh · chậu', e: '🪴', w: 2, h: 30, c: '#e8f5e9', s: 'low', f: 15 },
  homewall: { n: 'Tranh · gương · đồ treo tường', e: '🖼️', w: 2, h: 62, c: '#f3e5f5', s: 'tall', f: 15 },
  homexmas: { n: 'Trang trí Noel & Tết', e: '🎄', w: 2, h: 30, c: '#ffebee', s: 'low', f: 15 },
  homepet: { n: 'Bể cá · nhà mèo', e: '🐠', w: 2, h: 30, c: '#e1f5fe', s: 'low', f: 15 },
});
PLUS_FLOORS.mall12 = { n: 'Tầng 12 · Tổ Ấm Home · nội thất & decor', s: 'T12' };
Object.assign(PLUS_PROD, {
  homeliving: F([
    ['🪑', 'Ghế bành nhung hồng', 3490000, 'home:armchair:#f4a6c0'], ['🪑', 'Ghế bành da nâu cổ điển', 7900000, 'home:armchair:#8d5a3b'], ['🪑', 'Ghế bành vải lanh kem', 2990000, 'home:armchair:#efe3d0'],
    ['🫘', 'Ghế lười hạt xốp xanh mint', 890000, 'home:beanbag:#80cbc4'], ['🫘', 'Ghế lười hình gấu', 1190000, 'home:beanbag:#d4a373'], ['🛋️', 'Sofa góc chữ L xám', 18900000, 'home:sofa:#9e9e9e'],
    ['🛋️', 'Sofa băng nhung xanh navy', 11900000, 'home:sofa:#3d5a80'], ['☕', 'Bàn trà mặt đá tròn', 2490000, 'home:sidetable:#eceff1'], ['🪵', 'Bàn bên gỗ óc chó', 1390000, 'home:sidetable:#6d4c41'],
    ['🔥', 'Lò sưởi điện giả củi', 6900000, 'home:fireplace:#efebe9'], ['🔥', 'Lò sưởi gạch đỏ cổ điển', 14900000, 'home:fireplace:#a1503a'], ['🎎', 'Bình phong gỗ chạm hoa', 3900000, 'home:screen:#c69c72'],
    ['🎎', 'Bình phong mây tre đan', 1890000, 'home:screen:#e0c48c'], ['🛋️', 'Sofa Chesterfield da thật nhập Ý', 129000000, 'home:sofa:#5d2e1f'],
    ['🪵', 'Bàn trà nâng thông minh', 4290000, 'home:sidetable:#b08968'], ['📖', 'Kệ góc gỗ sồi hiện đại', 1790000, 'home:shelf:#c99b74'],
  ]),
  homebed: F([
    ['🛏️', 'Giường bọc nhung hồng', 12900000, 'home:bed:#f4a6c0'], ['🛏️', 'Giường gỗ trắng Bắc Âu', 9900000, 'home:bed:#fafafa'], ['🛏️', 'Giường công chúa có rèm', 24900000, 'home:bed:#e1bee7'],
    ['👗', 'Tủ quần áo gỗ sồi 3 cánh', 8900000, 'home:wardrobe:#d7b98e'], ['👗', 'Tủ quần áo trắng cánh lùa', 7490000, 'home:wardrobe:#fafafa'], ['🪵', 'Tab đầu giường có ngăn kéo', 990000, 'home:sidetable:#d9a87c'],
    ['🏝️', 'Võng cotton treo trong nhà', 1590000, 'home:hammock:#ffcc80'], ['🏝️', 'Võng macrame boho', 2290000, 'home:hammock:#fff3e0'], ['🧸', 'Gấu bông trắng tuyết 1m2', 690000, 'home:teddy:#fafafa'],
    ['🧶', 'Thảm lông cừu trắng', 2490000, 'home:rug:#fafafa'], ['🧶', 'Thảm hoa tulip', 1290000, 'home:rug:#f8bbd0'],
  ]),
  homelight: F([
    ['💡', 'Đèn cây vòng cung', 2990000, 'home:lamp:#cfd8dc'], ['💡', 'Đèn cây giấy Nhật', 890000, 'home:lamp:#fff3e0'], ['💡', 'Đèn cây tulip hồng', 1490000, 'home:lamp:#f8bbd0'],
    ['🏮', 'Đèn lồng Hội An đỏ', 350000, 'home:lantern:#e53935'], ['🏮', 'Đèn lồng Hội An vàng', 350000, 'home:lantern:#fdd835'], ['✨', 'Dây đèn đom đóm 10m', 190000, 'wall:fairy'],
    ['💗', 'Đèn neon chữ “Love you”', 1290000, 'wall:neon:#ff4fd8'], ['💙', 'Đèn neon chữ “Home”', 1290000, 'wall:neon:#33e1ff'], ['💛', 'Đèn neon mặt trăng', 990000, 'wall:neon:#ffd600'],
    ['💡', 'Đèn chùm pha lê mini', 18900000, 'home:lamp:#e1f5fe'],
    ['🌅', 'Đèn hoàng hôn chiếu tường', 450000, 'home:lamp:#ff8a65'], ['💡', 'Đèn bàn cảm ứng không dây', 790000, 'home:lamp:#ffe08a'],
  ]),
  homeplant: F([
    ['🪴', 'Cây trầu bà lá xẻ Monstera', 790000, 'home:monstera:#c98b6b'], ['🪴', 'Cây Monstera khổng lồ chậu sứ', 2490000, 'home:monstera:#fafafa'], ['🌵', 'Chậu xương rồng tai thỏ', 120000, 'home:cactus:#e07a5f'],
    ['🌵', 'Bộ 3 xương rồng mini', 190000, 'home:cactus:#ffccbc'], ['🌿', 'Cây lưỡi hổ', 350000, 'home:plant:#8d6e63'], ['🌿', 'Cây kim tiền', 450000, 'home:plant:#fafafa'],
    ['🌷', 'Bồn hoa tulip', 690000, 'home:flowerbed:#9c6b4f'], ['💐', 'Bình hoa mẫu đơn', 890000, 'home:vase:#f8bbd0'], ['🌱', 'Giỏ cây trầu bà treo tường', 290000, 'wall:wallplant:#c69c72'],
    ['🌳', 'Cây ô liu cổ thụ nhập khẩu', 35000000, 'home:monstera:#5d4037'],
  ]),
  homewall: F([
    ['🖼️', 'Tranh sơn dầu hoa hướng dương', 1490000, 'wall:painting:#ffd54f'], ['🖼️', 'Tranh biển hoàng hôn', 1290000, 'wall:painting:#ff8a65'], ['🖼️', 'Tranh trừu tượng hồng tím', 990000, 'wall:painting:#ce93d8'],
    ['🖼️', 'Tranh phố cổ Hà Nội', 2490000, 'wall:painting:#a1887f'], ['🪞', 'Gương tròn viền mây', 1190000, 'wall:mirror'], ['🕰️', 'Đồng hồ treo tường gỗ', 590000, 'wall:clock'],
    ['🕰️', 'Đồng hồ quả lắc đứng', 8900000, 'home:grandclock:#6d4c41'], ['📚', 'Kệ treo tường gỗ thông', 450000, 'wall:wallshelf:#d9a87c'], ['📚', 'Kệ treo tường trắng', 390000, 'wall:wallshelf:#fafafa'],
    ['🖼️', 'Khung ảnh đôi kỷ niệm', 250000, 'wall:frame'], ['🎏', 'Dây cờ tam giác', 99000, 'wall:garland'], ['🖼️', 'Tranh sơn mài danh hoạ (bản gốc)', 450000000, 'wall:painting:#c62828'],
  ]),
  homexmas: F([
    ['🎄', 'Cây thông Noel 1m8 có đèn', 1990000, 'home:xmastree:#2e7d32'], ['🎄', 'Cây thông tuyết trắng', 2490000, 'home:xmastree:#e3f2fd'], ['🎄', 'Cây thông hồng', 1790000, 'home:xmastree:#f48fb1'],
    ['🎁', 'Hộp quà Noel trang trí', 150000, 'home:gift:#e53935'], ['🎈', 'Chùm bóng bay đỏ vàng', 120000, 'home:balloon:#e53935'], ['🏮', 'Đèn lồng Tết đỏ', 250000, 'home:lantern:#c62828'],
    ['🌸', 'Cành đào Nhật Tân', 690000, 'home:vase:#f48fb1'], ['🌼', 'Chậu mai vàng', 890000, 'home:vase:#ffd600'], ['🎏', 'Dây cờ Merry Christmas', 89000, 'wall:garland'], ['✨', 'Dây đèn nhấp nháy Noel', 150000, 'wall:fairy'],
  ]),
  homepet: F([
    ['🐠', 'Bể cá cảnh 60cm', 1990000, 'home:aquarium:#4fc3f7'], ['🐠', 'Bể cá thuỷ sinh 1m2', 8900000, 'home:aquarium:#26a69a'], ['🐠', 'Bể cá Koi trong nhà', 29900000, 'home:aquarium:#1565c0'],
    ['🐈', 'Nhà cây cho mèo 3 tầng', 1290000, 'home:cattree:#d7ccc8'], ['🐈', 'Nhà cây mèo hình xương rồng', 1690000, 'home:cattree:#81c784'], ['🛏️', 'Ổ nệm mây cho thú cưng', 450000, 'home:petbed:#e0c48c'],
    ['🛏️', 'Ổ nệm hình bánh donut', 390000, 'home:petbed:#f8bbd0'],
  ]),
});
PLUS_LAYOUT.mall12 = [['homeliving', 0, 0, 0], ['homebed', 2, 0, 0], ['homelight', 4, 0, 0], ['homewall', 6, 0, 0], ['homeplant', 0, 2, 1], ['homexmas', 0, 4, 1], ['homepet', 7, 2, 3],
  ['armchair', 3, 3, 0], ['sidetable', 4, 3, 0], ['xmastree', 5, 3, 0], ['aquarium', 7, 5, 3], ['monstera', 3, 5, 0], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
/* ================= Tầng 13 · Phố Công Nghệ & Đời Sống Q4/2026 ================= */
Object.assign(PLUS_COUNTERS, {
  smartwear: { n: 'Kính AI & Thiết bị đeo 2026', e: '🕶️', w: 2, h: 30, c: '#e3f2fd', s: 'low', f: 16 },
  smarthome: { n: 'Nhà thông minh 2026', e: '🤖', w: 2, h: 62, c: '#e8eaf6', s: 'tall', f: 16 },
  desksetup: { n: 'Góc làm việc & Chill', e: '⌨️', w: 2, h: 30, c: '#efebe9', s: 'low', f: 16 },
  travel: { n: 'Du lịch & Dã ngoại', e: '🧳', w: 2, h: 62, c: '#e0f2f1', s: 'tall', f: 16 },
  musicgear: { n: 'Nhạc cụ & Âm thanh', e: '🎵', w: 2, h: 62, c: '#f3e5f5', s: 'tall', f: 16 },
  winter26: { n: 'Đồ mùa đông & Quà đôi 2026', e: '❄️', w: 2, h: 30, c: '#fce4ec', s: 'low', f: 16 },
});
PLUS_FLOORS.mall13 = { n: 'Tầng 13 · Công nghệ & Đời sống 2026', s: 'T13' };
Object.assign(PLUS_PROD, {
  smartwear: F([
    ['🕶️', 'Kính thông minh AI Ray-Ban Gen 3', 10990000, 'acc:glass:#212121'], ['🕶️', 'Kính thông minh AI gọng trong suốt', 9490000, 'acc:glass:#90caf9'],
    ['💍', 'Nhẫn thông minh Oura Ring 5 Titan', 11900000, 'ring:#cfd8dc'], ['💍', 'Nhẫn thông minh Galaxy Ring 2 Vàng', 10900000, 'ring:#ffd54f'],
    ['⌚', 'Đồng hồ Garmin Venu 4 Hồng Vàng', 12900000, 'watch:#f48fb1'], ['⌚', 'Đồng hồ Huawei Watch GT 6 Pro', 9990000, 'watch:#455a64'],
    ['⌚', 'Vòng tay sức khoẻ Whoop 5.0', 6900000, 'brace:#263238'], ['🕶️', 'Kính AR xem phim di động XREAL One Pro', 16900000, 'acc:glass:#37474f'],
  ]),
  smarthome: F([
    ['🔐', 'Khoá cửa thông minh nhận diện khuôn mặt', 9490000, 'appl:light'], ['🪟', 'Bộ rèm cửa tự động mở theo nắng', 4990000, 'appl:light'],
    ['🤖', 'Robot lau kính cửa sổ tự động', 5490000, 'appl:robot'], ['🪞', 'Gương thông minh đèn LED dự báo thời tiết', 4290000, 'wall:mirror'],
    ['🌡️', 'Cảm biến nhiệt ẩm & lọc khí AI', 1290000, 'appl:air'], ['🫖', 'Máy pha trà tự động thông minh', 2490000, 'kit:'],
    ['🪴', 'Chậu cây tự tưới thông minh', 1490000, 'home:plant:#80cbc4'], ['🎥', 'Máy chiếu 4K siêu gần cho phòng khách', 34900000, 'appl:movie'],
  ]),
  desksetup: F([
    ['📚', 'Bàn làm việc nâng hạ điện 2026', 8990000, 'home:desk:#d7ccc8'], ['💺', 'Ghế công thái học lưới thoáng khí', 6990000, 'home:chair:#546e7a'],
    ['💡', 'Đèn treo màn hình chống mỏi mắt', 1190000, 'home:lamp:#fff8e1'], ['📚', 'Kệ gỗ đặt màn hình & phụ kiện', 790000, 'wall:wallshelf:#c99b74'],
    ['🔊', 'Loa để bàn Marshall Acton IV', 7990000, 'appl:speaker'], ['🫧', 'Đệm sưởi ấm bàn tay để bàn', 350000, 'appl:light'],
    ['🕹️', 'Đồng hồ pixel LED báo tin nhắn', 1290000, 'wall:clock'], ['🌿', 'Cây bonsai mini để bàn làm việc', 490000, 'home:plant:#a1887f'],
  ]),
  travel: F([
    ['🧳', 'Vali thông minh tích hợp cân điện tử', 4590000, 'toy:🧳'], ['⛺', 'Lều cắm trại tự bung cho 2 người', 2490000, 'toy:⛺'],
    ['🔥', 'Bếp nướng dã ngoại gấp gọn', 1190000, 'kit:'], ['🛌', 'Gối cổ memory foam đi máy bay', 450000, 'sleep:'],
    ['🥤', 'Bình giữ nhiệt titan siêu nhẹ 750ml', 890000, 'kit:'], ['🗣️', 'Máy phiên dịch AI bỏ túi 2026', 3990000, 'toy:🗣️'],
    ['🎒', 'Balo chống nước đa năng đi phượt', 1490000, 'toy:🎒'], ['📸', 'Chân máy gập bỏ túi có điều khiển', 690000, 'toy:📸'],
  ]),
  musicgear: F([
    ['🎶', 'Mâm đĩa than Bluetooth gỗ óc chó', 6990000, 'home:record:#6d4c41'], ['💿', 'Bộ đĩa than nhạc Lofi Chill 2026', 1290000, 'appl:speaker'],
    ['🎹', 'Đàn piano điện trắng nhỏ gọn', 15900000, 'home:piano:#fafafa'], ['🎸', 'Đàn ukulele gỗ mahogany cho người mới', 1490000, 'toy:🎸'],
    ['🎼', 'Đàn kalimba 17 phím trong suốt', 390000, 'toy:🎼'], ['🎙️', 'Bộ 2 micro karaoke không dây tại nhà', 2290000, 'appl:speaker'],
    ['🔊', 'Loa di động chống nước JBL Charge 6', 4490000, 'appl:speaker'], ['🎧', 'Loa kèn cổ điển nghe nhạc vàng', 29900000, 'home:record:#c9a227'],
  ]),
  winter26: F([
    ['@tee/eceff1/212121/Phao', 'Áo phao lông vũ đôi trắng kem', 2490000, 'top:coat:#eceff1'], ['@tee/8e1b3a/ffffff/Len', 'Áo len cổ lọ đỏ rượu vang', 890000, 'top:sweater:#8e1b3a'],
    ['🧣', 'Khăn choàng cashmere đôi ấm áp', 1290000, 'neck:#d7ccc8'], ['🧤', 'Găng tay cảm ứng lót lông cừu', 390000, 'brace:#8d6e63'],
    ['☕', 'Cốc giữ nhiệt tự hâm nóng 55°C', 490000, 'kit:'], ['🔥', 'Máy sưởi gốm mini để phòng ngủ', 1590000, 'appl:air'],
    ['🛏️', 'Chăn điện sưởi ấm đôi cao cấp', 2290000, 'sleep:'], ['🔥', 'Lò sưởi mini đặt bàn cực chill', 3490000, 'home:fireplace:#d7ccc8'],
  ]),
});
PLUS_LAYOUT.mall13 = [['smartwear', 0, 0, 0], ['smarthome', 2, 0, 0], ['desksetup', 4, 0, 0], ['travel', 6, 0, 0], ['musicgear', 0, 2, 1], ['winter26', 0, 4, 1],
  ['desk', 3, 3, 0], ['record', 6, 3, 0], ['plant', 7, 3, 3], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
/* ================= ĐẠI MỞ RỘNG TTTM TẦNG 14 – TẦNG 18 (Quà hẹn hò · Váy cưới & Đồ đôi · Tiệm bánh thế giới · Sáng tạo & Blind Box · Sky Lounge sân thượng) ================= */
Object.assign(PLUS_COUNTERS, {
  // Tầng 14 · Tiệm Hoa · Gấu Bông · Nến Thơm & Quà Hẹn Hò (f: 17)
  bouquet: { n: 'Tiệm hoa tươi & Hoa sáp', e: '💐', w: 2, h: 62, c: '#fce4ec', s: 'tall', f: 17 },
  plushie: { n: 'Thế giới Gấu bông & Plushie', e: '🧸', w: 2, h: 62, c: '#fff3e0', s: 'tall', f: 17 },
  aromashop: { n: 'Nến thơm · Tinh dầu & Tắm bồn', e: '🕯️', w: 2, h: 30, c: '#f3e5f5', s: 'low', f: 17 },
  giftbox: { n: 'Hộp nhạc · Quà lưu niệm đôi', e: '🎀', w: 2, h: 30, c: '#ffebee', s: 'low', f: 17 },
  chocoshop: { n: 'Sô-cô-la tươi & Kẹo thủ công', e: '🍫', w: 2, h: 32, c: '#efebe9', s: 'deli', f: 17, food: 1 },
  nailart: { n: 'Nail Box & Phụ kiện tóc xinh', e: '💅', w: 2, h: 30, c: '#f8bbd0', s: 'low', f: 17 },
  // Tầng 15 · Váy Cưới · Đầm Dạ Hội · Đồ Đôi & Phụ Kiện Sang Chảnh (f: 18)
  bridal: { n: 'Váy cưới & Đầm công chúa', e: '👰', w: 2, h: 62, c: '#fff8fa', s: 'tall', f: 18 },
  suitshop: { n: 'Vest lịch lãm & Áo dài cưới', e: '🤵', w: 2, h: 62, c: '#eceff1', s: 'tall', f: 18 },
  coupleshop: { n: 'Thời trang Đồ đôi bốn mùa', e: '💑', w: 2, h: 62, c: '#fce4ec', s: 'tall', f: 18 },
  bagslux: { n: 'Túi xách & Ví dự tiệc', e: '👜', w: 2, h: 30, c: '#fff8e1', s: 'low', f: 18 },
  shoeshop: { n: 'Giày cao gót · Boot & Sneaker', e: '👠', w: 2, h: 30, c: '#f3e5f5', s: 'low', f: 18 },
  tiarashop: { n: 'Vương miện & Nhẫn cầu hôn', e: '👑', w: 2, h: 30, c: '#e1f5fe', s: 'low', f: 18 },
  // Tầng 16 · Phố Tráng Miệng · Tiệm Bánh Ngọt & Trà Chiều Thế Giới (f: 19)
  patisserie: { n: 'Tiệm bánh Pháp & Croissant', e: '🥐', w: 2, h: 32, c: '#fff3e0', s: 'deli', f: 19, food: 1 },
  wagashi: { n: 'Đồ ngọt Nhật · Hàn', e: '🍡', w: 2, h: 32, c: '#fce4ec', s: 'deli', f: 19, food: 1 },
  teahouse: { n: 'Trà chiều Anh Quốc & Trà hoa', e: '🫖', w: 2, h: 32, c: '#e8f5e9', s: 'deli', f: 19, food: 1 },
  gelato: { n: 'Gelato Ý & Yogurt tươi', e: '🍨', w: 1, h: 66, c: '#e1f5fe', s: 'fridge', f: 19, food: 1 },
  snackworld: { n: 'Ăn vặt nhập khẩu 5 châu', e: '🥨', w: 2, h: 62, c: '#fff8e1', s: 'tall', f: 19, food: 1 },
  homecafe: { n: 'Góc Barista & Đồ pha chế', e: '☕', w: 2, h: 30, c: '#d7ccc8', s: 'low', f: 19 },
  // Tầng 17 · Khu Sáng Tạo · Đồ Thủ Công · Blind Box Mới & Góc Sưu Tầm (f: 20)
  blindbox2: { n: 'Blind Box Mới & Art Toy 2026', e: '✨', w: 2, h: 30, c: '#f3e5f5', s: 'low', f: 20 },
  artcraft: { n: 'Hoạ cụ · Tô tượng & Đan len', e: '🎨', w: 2, h: 62, c: '#fff8e1', s: 'tall', f: 20 },
  boardgame: { n: 'Board Game & Thẻ bài cặp đôi', e: '🎲', w: 2, h: 62, c: '#e8eaf6', s: 'tall', f: 20 },
  retroshop: { n: 'Đồ Vintage · Cassette & Kỷ vật', e: '📻', w: 2, h: 30, c: '#efebe9', s: 'low', f: 20 },
  collectshop: { n: 'Mô hình tí hon & Tủ trưng bày', e: '🏆', w: 2, h: 62, c: '#e0f2f1', s: 'tall', f: 20 },
  stickershop: { n: 'Sticker · Sáp niêm phong & Sổ', e: '💌', w: 2, h: 30, c: '#fce4ec', s: 'low', f: 20 },
  // Tầng 18 · Sky Lounge Sân Thượng · Spa · Mocktail & Đài Ngắm Sao (f: 21)
  skyspa: { n: 'Spa thư giãn & Máy chăm sóc', e: '🧖‍♀️', w: 2, h: 30, c: '#fce4ec', s: 'low', f: 21 },
  skybar: { n: 'Sky Mocktail & Tiệc nhẹ sân thượng', e: '🍹', w: 2, h: 32, c: '#e1f5fe', s: 'deli', f: 21, food: 1 },
  skyplant: { n: 'Vườn treo & Hoa ban công', e: '🌺', w: 2, h: 30, c: '#e8f5e9', s: 'low', f: 21 },
  outdoorchill: { n: 'Ghế mây ban công & Đèn sao', e: '🌙', w: 2, h: 62, c: '#ede7f6', s: 'tall', f: 21 },
  telescopeshop: { n: 'Kính thiên văn & Đồ ngắm sao', e: '🔭', w: 2, h: 62, c: '#e3f2fd', s: 'tall', f: 21 },
});
Object.assign(PLUS_FLOORS, {
  mall14: { n: 'Tầng 14 · Hoa tươi · Gấu bông & Quà hẹn hò', s: 'T14' },
  mall15: { n: 'Tầng 15 · Váy cưới · Đầm dạ hội & Đồ đôi', s: 'T15' },
  mall16: { n: 'Tầng 16 · Phố bánh ngọt & Trà chiều thế giới', s: 'T16' },
  mall17: { n: 'Tầng 17 · Sáng tạo · Blind Box mới & Sưu tầm', s: 'T17' },
  mall18: { n: 'Tầng 18 · Sky Lounge sân thượng & Ngắm sao', s: 'T18' },
});
Object.assign(PLUS_PROD, {
  // --- T14 ---
  bouquet: F([
    ['🌹', 'Bó hồng đỏ Ecuador 99 bông', 3990000, 'home:vase:#c62828'], ['🌷', 'Bó tulip trắng Hà Lan tinh khôi', 1190000, 'home:vase:#fafafa'],
    ['💐', 'Bó cẩm tú cầu xanh mây Đà Lạt', 790000, 'home:vase:#90caf9'], ['🌸', 'Hộp hoa baby tím mộng mơ', 650000, 'home:vase:#ce93d8'],
    ['🤍', 'Bó hoa linh lan cưới quý hiếm', 4590000, 'home:vase:#e8f5e9'], ['🌻', 'Giỏ hoa hướng dương rực rỡ', 590000, 'home:vase:#fdd835'],
    ['🥀', 'Hoa hồng vĩnh cửu trong lồng kính đèn LED', 1490000, 'home:lamp:#f48fb1'], ['🌺', 'Bình mẫu đơn hồng phấn cắm sẵn', 1290000, 'home:vase:#f8bbd0'],
  ]),
  plushie: F([
    ['🐰', 'Thỏ bông tai dài mặc váy nơ', 490000, 'home:teddy:#f8bbd0'], ['🐻', 'Gấu bông hương dâu ôm trái tim', 590000, 'home:teddy:#ec407a'],
    ['🐱', 'Mèo bông hoàng thượng mập ú 80cm', 650000, 'home:teddy:#ffe0b2'], ['🦦', 'Rái cá bông ôm vỏ sò ngủ gật', 450000, 'toy:🦦'],
    ['🐥', 'Vịt vàng bông đội mũ len đỏ', 350000, 'toy:🐥'], ['🐳', 'Cá voi bông xanh biển ôm ngủ 1m2', 790000, 'home:teddy:#81d4fa'],
    ['🐧', 'Chim cánh cụt bông quàng khăn đôi', 520000, 'toy:🐧'], ['🦄', 'Kỳ lân bông bờm cầu vồng khổng lồ', 1590000, 'home:teddy:#e1bee7'],
  ]),
  aromashop: F([
    ['🕯️', 'Nến thơm gỗ đàn hương & hổ phách', 490000, 'appl:aroma'], ['🕯️', 'Nến thơm trà trắng & đào chín', 420000, 'appl:aroma'],
    ['🕯️', 'Nến thơm vườn hồng sau mưa', 460000, 'appl:aroma'], ['🌸', 'Lọ tinh dầu khuếch tán que mây mẫu đơn', 690000, 'appl:aroma'],
    ['🫧', 'Hộp 6 viên bom tắm sủi bọt cánh hoa', 390000, 'sleep:'], ['🧂', 'Muối tắm hồng Himalaya thư giãn', 290000, 'sleep:'],
    ['🌿', 'Túi sáp thơm treo tủ quần áo hương nhài', 150000, 'scent:#a5d6a7'], ['🪔', 'Đèn đốt nến thơm chảy không khói', 890000, 'home:lamp:#ffe08a'],
  ]),
  giftbox: F([
    ['🎶', 'Hộp nhạc gỗ cổ điển quay tay', 590000, 'toy:🎶'], ['🔮', 'Quả cầu tuyết đôi tình nhân dưới trăng', 690000, 'toy:🔮'],
    ['⭐', 'Lọ thuỷ tinh 365 ngôi sao điều ước', 250000, 'toy:⭐'], ['📔', 'Album dán ảnh kỷ niệm bìa vải thêu', 390000, 'book:love'],
    ['🧲', 'Móc khoá đôi nam châm chạm tay nhau', 180000, 'toy:🫶'], ['🖼️', 'Khung ảnh đôi có đèn vàng ấm', 450000, 'wall:frame'],
    ['💌', 'Hộp 52 lá thư mở mỗi tuần một lá', 320000, 'stat:'], ['💎', 'Hộp trang sức nhung hồng 3 ngăn', 790000, 'toy:💎'],
  ]),
  chocoshop: F([
    ['🍫', 'Hộp Nama Chocolate trà xanh tươi Nhật', 320000], ['🍫', 'Hộp sô-cô-la Truffle Bỉ 16 vị', 590000],
    ['🍓', 'Hộp dâu tây tươi nhúng sô-cô-la trắng', 390000], ['☁️', 'Kẹo bông gòn mây hồng khổng lồ', 65000],
    ['🧁', 'Hộp bánh Macaron Pháp 12 chiếc pastel', 450000], ['🍬', 'Lọ kẹo dẻo trái tim vị đào sữa', 110000],
    ['🍭', 'Kẹo mút pha lê hoa khô nghệ thuật', 95000], ['🍫', 'Thanh sô-cô-la hạnh nhân muối biển', 165000],
  ]),
  nailart: F([
    ['💅', 'Bộ Nail Box mắt mèo hồng thạch', 290000, 'nail:#f48fb1'], ['💅', 'Bộ Nail Box đính nơ ngọc trai trắng', 350000, 'nail:#fafafa'],
    ['💅', 'Bộ Nail Box đỏ cherry tráng gương', 320000, 'nail:#c62828'], ['🌺', 'Kẹp tóc càng cua hoa sứ pastel', 95000, 'acc:flower'],
    ['🐰', 'Băng đô tai thỏ nhung mềm rửa mặt', 120000, 'acc:bunny'], ['🎀', 'Cài tóc nơ lụa bản to tiểu thư', 160000, 'acc:bow'],
    ['✨', 'Set cột tóc Scrunchie lụa tơ tằm 3 màu', 190000, 'brace:#f8bbd0'], ['👑', 'Kẹp tóc vương miện pha lê mini', 250000, 'acc:crown'],
  ]),
  // --- T15 ---
  bridal: F([
    ['@tee/ffffff/f48fb1/Wedding', 'Váy cưới công chúa tùng xoè đính pha lê', 38900000, 'top:gown:#ffffff'],
    ['@tee/fff8e1/c9a227/Mermaid', 'Váy cưới đuôi cá ren Pháp sang trọng', 42900000, 'top:gown:#fff8e1'],
    ['@tee/f8bbd0/ffffff/Fairy', 'Đầm dạ hội voan tiên tử hồng sương', 14900000, 'top:gown:#f8bbd0'],
    ['@tee/8e1b3a/ffd54f/Satin', 'Đầm dạ hội lụa satin đỏ rượu quyến rũ', 12900000, 'top:gown:#8e1b3a'],
    ['@tee/b3e5fc/ffffff/Cinder', 'Đầm dạ hội xanh Lọ Lem lấp lánh', 16900000, 'top:gown:#b3e5fc'],
    ['@tee/c62828/ffd54f/AoDai', 'Áo dài cưới gấm đỏ thêu phượng hoàng', 15900000, 'top:aodai:#c62828'],
    ['@tee/fafafa/ffd54f/AoDai', 'Áo dài ăn hỏi lụa trắng thêu sen', 9900000, 'top:aodai:#fafafa'],
    ['👰', 'Lúp voan cài đầu cô dâu đính ngọc', 2490000, 'acc:veil'],
  ]),
  suitshop: F([
    ['@tee/212121/ffffff/Tuxedo', 'Bộ Tuxedo đen cổ điển chú rể', 18900000, 'top:coat:#212121'],
    ['@tee/fafafa/c9a227/Prince', 'Bộ Vest trắng hoàng tử lễ cưới', 19900000, 'top:coat:#fafafa'],
    ['@tee/546e7a/ffffff/Suit', 'Bộ Vest xám khói phong cách Hàn Quốc', 11900000, 'top:coat:#546e7a'],
    ['@tee/1a237e/ffffff/Navy', 'Bộ Vest xanh navy dự tiệc tối', 12900000, 'top:coat:#1a237e'],
    ['@tee/ffffff/212121/Shirt', 'Áo sơ mi trắng lụa thêu chữ cái tên', 2290000, 'top:shirt:#ffffff'],
    ['@tee/1e88e5/ffd54f/AoDai', 'Áo dài nam gấm xanh thiên thanh', 8900000, 'top:aodai:#1e88e5'],
    ['@tee/c62828/ffd54f/AoDai', 'Áo dài cưới nam gấm đỏ đồng điệu', 11900000, 'top:aodai:#c62828'],
    ['🎀', 'Nơ cổ lụa đen lịch lãm dự tiệc', 590000, 'neck:#212121'],
  ]),
  coupleshop: F([
    ['@tee/ffccd5/c9184a/Couple', 'Áo hoodie đôi hồng kem thêu tim nhỏ', 1190000, 'top:hoodie:#ffccd5'],
    ['@tee/bde0fe/1d3557/Couple', 'Áo thun đôi kẻ sọc xanh biển đi dạo', 690000, 'top:tee:#bde0fe'],
    ['@tee/c62828/ffffff/Couple', 'Áo len đôi tuần lộc mùa lễ hội', 1390000, 'top:hoodie:#c62828'],
    ['@tee/e8f5e9/2e7d32/Pyjama', 'Bộ đồ ngủ đôi caro xanh bơ mềm mịn', 890000, 'top:shirt:#a5d6a7'],
    ['@tee/fff3e0/6d4c41/Trench', 'Áo khoác măng tô đôi màu be Hàn Quốc', 2990000, 'top:coat:#efe3d0'],
    ['👟', 'Giày sneaker đôi trắng viền hồng pastel', 1890000, 'shoe:#f8bbd0'],
    ['🧢', 'Mũ lưỡi trai đôi thêu chữ Love', 450000, 'acc:cap'],
    ['🧣', 'Khăn len đôi kẻ caro ấm áp', 590000, 'neck:#e57373'],
  ]),
  bagslux: F([
    ['👜', 'Túi đeo vai da bê chần bông hồng phấn', 18900000, 'bag:#f48fb1'],
    ['👜', 'Túi kẹp nách trắng kem khoá vàng', 4900000, 'bag:#fff8e1'],
    ['👛', 'Ví cầm tay đính pha lê bạc đi tiệc', 6900000, 'bag:#cfd8dc'],
    ['🧺', 'Túi cói đi biển thêu hoa cúc trắng', 1290000, 'bag:#e0c48c'],
    ['👜', 'Túi xách da đỏ burgundy sang chảnh', 22900000, 'bag:#8e1b3a'],
    ['🎒', 'Túi Tote vải canvas kem in tranh mèo', 390000, 'bag:#efe3d0'],
    ['💼', 'Cốp vuông đựng đồ trang điểm da hồng', 1990000, 'bag:#f8bbd0'],
    ['👜', 'Túi yên ngựa da nâu cổ điển', 14900000, 'bag:#8d5a3b'],
  ]),
  shoeshop: F([
    ['👠', 'Giày cao gót pha lê Lọ Lem lấp lánh', 12900000, 'shoe:#e1f5fe'],
    ['👠', 'Giày cao gót mũi nhọn satin trắng cưới', 5900000, 'shoe:#fafafa'],
    ['👞', 'Giày Mary Jane đen bóng quai ngọc', 1990000, 'shoe:#212121'],
    ['🥾', 'Boot cổ ngắn da lộn màu nâu hạt dẻ', 2490000, 'shoe:#8d6e63'],
    ['🩰', 'Giày búp bê lụa hồng tiểu thư Ballet', 1590000, 'shoe:#f8bbd0'],
    ['👡', 'Sandal cao gót quai mảnh đính nơ đá', 1790000, 'shoe:#cfd8dc'],
    ['👞', 'Giày tây da bóng chú rể lịch lãm', 4900000, 'shoe:#263238'],
    ['🐰', 'Dép bông đi trong nhà hình thỏ trắng', 250000, 'shoe:#fff0f5'],
  ]),
  tiarashop: F([
    ['👑', 'Vương miện pha lê công chúa lấp lánh', 9900000, 'acc:crown'],
    ['👑', 'Vương miện hoa nguyệt quế mạ vàng', 7900000, 'acc:crown'],
    ['💍', 'Nhẫn cầu hôn kim cương 1 carat hộp nhung', 68000000, 'ring:#e1f5fe'],
    ['💍', 'Cặp nhẫn cưới bạch kim khắc tên hai đứa', 32000000, 'ring:#cfd8dc'],
    ['💍', 'Nhẫn vàng hồng đính đá ruby trái tim', 12900000, 'ring:#f48fb1'],
    ['📿', 'Dây chuyền ngọc trai nước ngọt ánh hồng', 8900000, 'neck:#fff0f5'],
    ['🍀', 'Lắc tay cỏ 4 lá xà cừ trắng may mắn', 15900000, 'brace:#fafafa'],
    ['✨', 'Lắc tay pha lê ánh sao bạc 925', 1890000, 'brace:#b3e5fc'],
  ]),
  // --- T16 ---
  patisserie: F([
    ['🥐', 'Bánh sừng bò Croissant bơ Pháp ngàn lớp', 65000], ['🍓', 'Bánh Tart dâu tây tươi kem vani', 95000],
    ['🍰', 'Bánh Tiramisu Ý hộp thiếc cacao', 165000], ['🥧', 'Bánh Mille-Feuille ngàn lớp kem trứng', 125000],
    ['🧁', 'Hộp 6 bánh Su kem vỏ giòn nhân lạnh', 110000], ['🧀', 'Bánh phô mai nướng chảy Basque', 145000],
    ['🍫', 'Bánh Opera sô-cô-la cà phê Pháp', 135000], ['🎂', 'Bánh kem dâu tươi kỷ niệm ngày yêu', 490000],
  ]),
  wagashi: F([
    ['🍓', 'Bánh Mochi dâu tây đỏ nhân kem tươi', 55000], ['🐟', 'Bánh cá Taiyaki nóng giòn nhân đậu đỏ', 45000],
    ['🍧', 'Tô Bingsu xoài tuyết sữa Hàn Quốc', 139000], ['🍡', 'Xiên bánh Dango 3 màu nướng sốt mật', 50000],
    ['🥞', 'Bánh kếp Soufflé Nhật Bản phồng mềm', 119000], ['🍵', 'Thạch Matcha Uji kem sữa Hokkaido', 85000],
    ['🪙', 'Bánh đồng xu 10 Won phô mai kéo sợi', 55000], ['🍮', 'Pudding trứng caramel núng nính hình thỏ', 75000],
  ]),
  teahouse: F([
    ['🫖', 'Ấm trà Bá Tước Earl Grey cam bergamot', 129000], ['🍑', 'Trà đào cam sả tươi mát lạnh', 69000],
    ['🧋', 'Trà Ô Long sữa nướng kem phô mai mây', 79000], ['🍵', 'Matcha Latte kem muối biển béo mịn', 85000],
    ['☕', 'Ca cao nóng kẹo dẻo Marshmallow nướng', 79000], ['🍷', 'Nước ép lựu đỏ hữu cơ ép lạnh', 89000],
    ['🍪', 'Set trà chiều Anh Quốc kèm bánh Scone mứt dâu', 290000], ['🌸', 'Trà hoa hồng Tây Tạng mật ong rừng', 95000],
  ]),
  gelato: F([
    ['🍨', 'Gelato hạt dẻ cười Pistachio Ý', 89000], ['🍧', 'Gelato dâu rừng chua ngọt tự nhiên', 85000],
    ['🥣', 'Sữa chua Hy Lạp mật ong & việt quất tươi', 95000], ['🍨', 'Ly Parfait sô-cô-la chuối hạnh nhân', 125000],
    ['🍦', 'Kem ốc quế vani Madagascar phủ cốm', 65000], ['🍋', 'Sorbet chanh dây xoài mát lạnh', 75000],
    ['🥞', 'Bánh Crepe ngàn lớp kem sầu riêng tươi', 115000], ['🍨', 'Hộp Gelato 6 vị mang về ăn chung', 390000],
  ]),
  snackworld: F([
    ['🥔', 'Khoai tây chiên giòn vị nấm Truffle đen', 95000], ['🍪', 'Hộp bánh quy bơ Đan Mạch truyền thống', 220000],
    ['🥜', 'Hạt hạnh nhân Hàn Quốc rang bơ mật ong', 145000], ['🍫', 'Thanh sô-cô-la Dubai nhân hạt dẻ Kataifi giòn', 350000],
    ['🐻', 'Túi kẹo dẻo trái cây tự nhiên Đức', 75000], ['🍙', 'Rong biển giòn kẹp hạt dinh dưỡng', 110000],
    ['🍿', 'Xô bỏng ngô Caramel bơ mặn khổng lồ', 120000], ['🧀', 'Bánh phô mai que giòn tan Nhật Bản', 135000],
  ]),
  homecafe: F([
    ['🥛', 'Máy đánh bọt sữa Latte cầm tay', 290000, 'kit:'], ['🫗', 'Bình ủ cà phê Cold Brew thuỷ tinh 1L', 590000, 'kit:'],
    ['🫖', 'Bộ ấm tách trà chiều sứ xương hoa hồng Anh', 1890000, 'kit:'], ['🐻', 'Cốc thuỷ tinh 2 lớp hình gấu dễ thương', 190000, 'kit:'],
    ['🍰', 'Khay sứ 2 tầng bày bánh ngọt trà chiều', 690000, 'kit:'], ['🧊', 'Khuôn làm đá viên hình bông hoa hồng', 120000, 'kit:'],
    ['🍸', 'Bình lắc pha trà sữa & cocktail tại nhà', 350000, 'kit:'], ['⚖️', 'Cân điện tử hẹn giờ pha cà phê Pour Over', 790000, 'kit:'],
  ]),
  // --- T17 ---
  blindbox2: F([
    ['🎁', 'Blind box Thuỷ Cung Mộng Mơ', 290000, 'blind:ocean'], ['🎁', 'Blind box 12 Cung Hoàng Đạo Tí Hon', 310000, 'blind:zodiac'],
    ['🎁', 'Blind box Tiệm Cà Phê Gấu Nhỏ', 270000, 'blind:cafe'], ['🎁', 'Blind box Khu Vườn Cổ Tích', 320000, 'blind:garden'],
    ['📦', 'Thùng full-set Thuỷ Cung Mộng Mơ (6 hộp)', 1690000, 'blind:ocean'], ['📦', 'Thùng full-set Khu Vườn Cổ Tích (6 hộp)', 1850000, 'blind:garden'],
    ['🧸', 'Tủ kính LED trưng bày bộ sưu tập tượng', 1290000, 'home:figshelf:#e1f5fe'],
    ['🌟', 'Tượng Art Toy Thiên Thần Ánh Sao bản giới hạn', 15900000, 'toy:🌟'],
  ]),
  artcraft: F([
    ['🎨', 'Hộp màu nước hạng hoạ sĩ 36 màu pastel', 690000, 'toy:🎨'], ['🖼️', 'Bộ vẽ tranh sơn dầu số hoá cảnh Paris', 290000, 'toy:🖌️'],
    ['🗿', 'Bộ đôi tượng thạch cao tô màu tại nhà', 150000, 'toy:🎨'], ['🧶', 'Giỏ len lông cừu mềm đan khăn tặng người ấy', 350000, 'toy:🧶'],
    ['🍡', 'Bộ đất sét Nhật tự khô nặn móc khoá đôi', 220000, 'toy:🫶'], ['📓', 'Sổ phác thảo Sketchbook giấy dày cao cấp', 190000, 'stat:'],
    ['🕯️', 'Bộ tự làm nến thơm hoa khô DIY cho 2 người', 420000, 'toy:🕯️'], ['🖼️', 'Giá vẽ gỗ thông đặt trong phòng sở thích', 1190000, 'home:easel:#d9a87c'],
  ]),
  boardgame: F([
    ['💌', 'Bộ bài 50 câu hỏi tâm sự hiểu nhau sâu hơn', 250000, 'book:love'], ['🌍', 'Cờ tỷ phú du lịch vòng quanh thế giới', 490000, 'toy:🎲'],
    ['🪵', 'Trò rút gỗ tình yêu kèm thử thách vui', 220000, 'toy:🪵'], ['🃏', 'Hộp thẻ đố vui đo độ ăn ý hai đứa', 190000, 'book:love'],
    ['🐎', 'Bàn cờ cá ngựa gỗ màu pastel dễ thương', 320000, 'toy:🎲'], ['🎲', 'Xúc xắc gỗ quyết định “Tối nay ăn gì?”', 95000, 'toy:🍽️'],
    ['🧩', 'Tranh ghép gỗ 500 mảnh bầu trời đầy sao', 390000, 'toy:🧩'], ['🎲', 'Bàn cờ caro & board game gỗ đặt phòng khách', 1890000, 'home:gametable:#c99b74'],
  ]),
  retroshop: F([
    ['📻', 'Máy nghe băng Cassette trong suốt phong cách 90s', 1290000, 'appl:speaker'], ['📼', 'Cuốn băng Cassette tuyển tập tình ca xưa', 250000, 'appl:speaker'],
    ['🎶', 'Máy hát đĩa than cổ điển thùng gỗ mini', 3490000, 'home:record:#8d5a3b'], ['⏳', 'Đồng hồ cát thuỷ tinh cát vàng lấp lánh 30 phút', 390000, 'toy:⏳'],
    ['🏮', 'Đèn bão cổ điển ánh vàng ấm để bàn', 590000, 'home:lamp:#ffcc80'], ['🔮', 'Ống kính vạn hoa pha lê xoay hoa tuyết', 290000, 'toy:❄️'],
    ['🐣', 'Máy nuôi thú ảo cầm tay hoài niệm tuổi thơ', 490000, 'toy:🐣'], ['🕰️', 'Đồng hồ để bàn lật số Retro trắng đen', 890000, 'wall:clock'],
  ]),
  collectshop: F([
    ['🏠', 'Mô hình ngôi nhà gỗ tí hon có đèn sáng', 790000, 'home:lamp:#ffe0b2'], ['📚', 'Mô hình góc tiệm sách cổ Book Nook lắp ghép', 690000, 'toy:📚'],
    ['🌍', 'Quả địa cầu phát sáng ban đêm để bàn', 890000, 'home:lamp:#81d4fa'], ['📚', 'Kệ treo tường gỗ sồi trưng đồ sưu tầm', 550000, 'wall:wallshelf:#b08968'],
    ['🖼️', 'Khung kính trưng bày cuống vé xem phim & hẹn hò', 350000, 'wall:frame'], ['🧸', 'Tủ trưng bày gấu bông & blind box hồng kem', 1090000, 'home:figshelf:#fce4ec'],
    ['📮', 'Bộ bưu thiếp 20 thành phố lãng mạn nhất thế giới', 220000, 'book:travel'], ['🚀', 'Mô hình tàu vũ trụ Apollo kim loại để bàn', 1490000, 'toy:🚀'],
  ]),
  stickershop: F([
    ['✨', 'Hộp 100 sticker cặp đôi hoạt hình chống nước', 95000, 'stat:'], ['💮', 'Con dấu đồng khắc chữ cái đôi cổ điển', 320000, 'stat:'],
    ['🕯️', 'Hộp hạt sáp niêm phong màu hồng nhũ ánh sao', 160000, 'stat:'], ['📔', 'Sổ Scrapbook dán ảnh & vé máy bay hai đứa', 350000, 'book:love'],
    ['🖊️', 'Bộ 8 bút nhũ kim tuyến viết thiệp nền đen', 120000, 'stat:'], ['✉️', 'Tập giấy viết thư ướp hương hoa nhài', 140000, 'stat:'],
    ['🦋', 'Kẹp sách kim loại mạ vàng hình cánh bướm', 110000, 'book:novel'], ['🎀', 'Hộp 12 cuộn băng dính Washi chủ đề bốn mùa', 180000, 'stat:'],
  ]),
  // --- T18 ---
  skyspa: F([
    ['💆', 'Máy massage cổ vai gáy chườm ấm hồng ngoại', 1590000, 'sleep:'], ['🫧', 'Máy rửa mặt sóng âm silicon hồng phấn', 1290000, 'appl:aroma'],
    ['🌫️', 'Máy xông mặt sương nano tinh chất hoa hồng', 1190000, 'appl:aroma'], ['💎', 'Thanh lăn đá thạch anh hồng nâng cơ mặt', 490000, 'med:oil'],
    ['😌', 'Hộp mặt nạ mắt chườm ấm tự nóng hương hoa cúc', 250000, 'sleep:'], ['🛁', 'Bồn ngâm chân massage sủi bọt gấp gọn', 1390000, 'sleep:'],
    ['💇‍♀️', 'Lược điện ion âm gỡ rối tạo phồng tóc', 990000, 'appl:fan'], ['🕯️', 'Bộ tinh dầu spa thảo mộc sả chanh thư giãn', 590000, 'appl:aroma'],
  ]),
  skybar: F([
    ['🍹', 'Mocktail Hoàng Hôn Hồng (Pink Sunset)', 119000], ['🍸', 'Mocktail Ánh Sao Đêm (Starlight Fizz)', 129000],
    ['🍷', 'Bình Sangria trái cây nhiệt đới không cồn', 189000], ['🦋', 'Trà hoa đậu biếc chanh mật ong đổi màu tím', 89000],
    ['🍑', 'Soda đào trắng lá bạc hà tươi mát', 85000], ['🥥', 'Dừa xiêm nướng thơm lừng nguyên trái', 79000],
    ['🧀', 'Đĩa phô mai Pháp, nho mẫu đơn & hạt óc chó', 290000], ['🍓', 'Tháp trái cây tươi ướp lạnh cho 2 người', 240000],
  ]),
  skyplant: F([
    ['🌹', 'Chậu hoa hồng leo Pháp trồng ban công', 890000, 'home:flowerbed:#f48fb1'], ['💠', 'Chậu cẩm tú cầu xanh biếc nở rộ', 750000, 'home:flowerbed:#81d4fa'],
    ['🌿', 'Giỏ dây thường xuân xanh rủ treo tường', 350000, 'wall:wallplant:#66bb6a'], ['💜', 'Chậu hoa Oải Hương Lavender thơm dịu', 590000, 'home:flowerbed:#b39ddb'],
    ['🍋', 'Cây chanh vàng Địa Trung Hải trĩu quả', 1290000, 'home:plant:#fdd835'], ['💡', 'Đèn đom đóm năng lượng mặt trời cắm chậu cây', 250000, 'home:lamp:#fff59d'],
    ['🪴', 'Cây Monstera đột biến lá trắng quý hiếm', 6900000, 'home:monstera:#e8f5e9'], ['🌷', 'Bồn tulip hồng vàng rực rỡ đặt sân vườn', 850000, 'home:flowerbed:#ff8fab'],
  ]),
  outdoorchill: F([
    ['🏝️', 'Võng đôi macrame trắng kem ngắm sao', 2690000, 'home:hammock:#fff8e1'], ['🪑', 'Ghế bành mây đan ban công đệm kem êm ái', 3290000, 'home:armchair:#e0c48c'],
    ['🌌', 'Đèn chiếu bầu trời sao & dải ngân hà xoay 360°', 1190000, 'appl:light'], ['☕', 'Bàn trà tròn mây tre đặt ban công', 1490000, 'home:sidetable:#d7b98e'],
    ['🎐', 'Chuông gió thuỷ tinh Nhật Bản vẽ hoa anh đào', 290000, 'toy:🎐'], ['🧣', 'Chăn lông cừu mềm choàng vai ngồi ngắm trăng', 790000, 'sleep:'],
    ['🕯️', 'Nến thơm tinh dầu sả hoa hồng đặt ban công', 350000, 'appl:aroma'], ['🏮', 'Đèn lồng mây ánh vàng ấm treo sân vườn', 490000, 'home:lantern:#ffcc80'],
  ]),
  telescopeshop: F([
    ['🔭', 'Kính thiên văn khúc xạ ngắm Mặt Trăng rõ nét', 4990000, 'home:telescope:#eceff1'],
    ['🔭', 'Kính thiên văn chuyên nghiệp săn tinh vân vũ trụ', 18900000, 'home:telescope:#263238'],
    ['🖼️', 'Tranh bản đồ 88 chòm sao phát sáng trong đêm', 1190000, 'wall:painting:#1a237e'],
    ['🌕', 'Đèn ngủ quả cầu Mặt Trăng in nổi 3D', 590000, 'home:lamp:#fff8e1'],
    ['🪐', 'Đèn ngủ Sao Thổ bay lơ lửng từ tính', 1890000, 'home:lamp:#ffe0b2'],
    ['📘', 'Sách cẩm nang ngắm sao & thần thoại các chòm sao', 260000, 'book:learn'],
    ['🌊', 'Máy phát tiếng sóng biển & mưa rơi dễ ngủ', 890000, 'appl:speaker'],
    ['🔭', 'Ống nhòm dã ngoại nhỏ gọn xem concert & ngắm cảnh', 1590000, 'toy:🔭'],
  ]),
});
PLUS_LAYOUT.mall14 = [['bouquet', 0, 0, 0], ['plushie', 2, 0, 0], ['aromashop', 4, 0, 0], ['giftbox', 6, 0, 0], ['chocoshop', 0, 2, 1], ['nailart', 0, 4, 1],
  ['clawmachine', 3, 3, 0], ['teddy', 5, 3, 0], ['vase', 7, 3, 3], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
PLUS_LAYOUT.mall15 = [['bridal', 0, 0, 0], ['suitshop', 2, 0, 0], ['coupleshop', 4, 0, 0], ['bagslux', 6, 0, 0], ['shoeshop', 0, 2, 1], ['tiarashop', 0, 4, 1],
  ['fitting', 7, 2, 3], ['photostudio', 3, 3, 0], ['armchair', 5, 3, 0], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
PLUS_LAYOUT.mall16 = [['patisserie', 0, 0, 0], ['wagashi', 2, 0, 0], ['teahouse', 4, 0, 0], ['snackworld', 6, 0, 0], ['gelato', 0, 2, 1], ['homecafe', 0, 4, 1],
  ['ktable', 3, 3, 0], ['chair', 3, 2, 0], ['chair', 4, 4, 2], ['vase', 7, 3, 3], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
PLUS_LAYOUT.mall17 = [['blindbox2', 0, 0, 0], ['artcraft', 2, 0, 0], ['boardgame', 4, 0, 0], ['retroshop', 6, 0, 0], ['collectshop', 0, 2, 1], ['stickershop', 0, 4, 1],
  ['clawmachine', 3, 3, 0], ['figshelf', 5, 3, 0], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
PLUS_LAYOUT.mall18 = [['skyspa', 0, 0, 0], ['skybar', 2, 0, 0], ['skyplant', 4, 0, 0], ['outdoorchill', 6, 0, 0], ['telescopeshop', 0, 2, 1],
  ['wishfountain', 3, 3, 0], ['telescope', 7, 2, 3], ['hammock', 0, 5, 1], ['flowerbed', 6, 4, 0], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
/* ================= ĐỢT 2 WONDERLAND: TẦNG 19 – TẦNG 22 (Thuỷ Cung · Sân Trượt Băng · Pet Café · Công Viên Đu Quay & Lễ Đường Hoa) ================= */
Object.assign(PLUS_COUNTERS, {
  // Tầng 19 · Thuỷ Cung Đại Dương & Bảo Tàng Biển Sâu (f: 22)
  aquagift: { n: 'Quà lưu niệm Thuỷ Cung', e: '🐳', w: 2, h: 62, c: '#e1f5fe', s: 'tall', f: 22 },
  pearlshop: { n: 'Ngọc trai biển & Trang sức sò', e: '🦪', w: 2, h: 30, c: '#fff8fa', s: 'low', f: 22 },
  beachwear: { n: 'Đồ đi biển & Resort đôi', e: '🏖️', w: 2, h: 62, c: '#e0f7fa', s: 'tall', f: 22 },
  aquacafe: { n: 'Ocean Café & Kem Cá Heo', e: '🐬', w: 2, h: 32, c: '#b3e5fc', s: 'deli', f: 22, food: 1 },
  marinedecor: { n: 'Bể san hô & Đèn sứa biển', e: '🪼', w: 2, h: 30, c: '#e8eaf6', s: 'low', f: 22 },
  // Tầng 20 · Sân Trượt Băng Tuyết & Làng Mùa Đông Bắc Âu (f: 23)
  skateshop: { n: 'Giày trượt băng & Đồ tuyết', e: '⛸️', w: 2, h: 62, c: '#e3f2fd', s: 'tall', f: 23 },
  nordicgift: { n: 'Quà Giáng Sinh Bắc Âu', e: '🦌', w: 2, h: 30, c: '#ffebee', s: 'low', f: 23 },
  hotdrink: { n: 'Sô-cô-la nóng & Bánh quế', e: '☕', w: 2, h: 32, c: '#fbe9e7', s: 'deli', f: 23, food: 1 },
  furcoat: { n: 'Áo choàng lông cừu & Khăn đan', e: '🧥', w: 2, h: 62, c: '#f5f5f5', s: 'tall', f: 23 },
  snowdecor: { n: 'Đèn bông tuyết & Lò sưởi trắng', e: '❄️', w: 2, h: 30, c: '#eceff1', s: 'low', f: 23 },
  // Tầng 21 · Quán Cà Phê Thú Cưng · Spa Boss & Hội Con Sen (f: 24)
  petcafe_menu: { n: 'Bánh & Nước Cà phê Thú Cưng', e: '🐾', w: 2, h: 32, c: '#fff3e0', s: 'deli', f: 24, food: 1 },
  petfashion: { n: 'Thời trang & Vương miện cho Boss', e: '🎀', w: 2, h: 30, c: '#fce4ec', s: 'low', f: 24 },
  pethotel: { n: 'Biệt thự gỗ & Máy chăm Boss', e: '🏰', w: 2, h: 62, c: '#efebe9', s: 'tall', f: 24 },
  catlover: { n: 'Đồ đôi Hội Con Sen (cho người)', e: '🐱', w: 2, h: 62, c: '#fff8e1', s: 'tall', f: 24 },
  blindbox3: { n: 'Blind Box Thú Cưng & Tuyết', e: '🎁', w: 2, h: 30, c: '#f3e5f5', s: 'low', f: 24 },
  // Tầng 22 · Công Viên Đu Quay Đêm & Lễ Đường Hoa Sân Thượng (f: 25)
  carnivalfood: { n: 'Ẩm thực Lễ hội & Công viên đêm', e: '🍭', w: 2, h: 32, c: '#ffe0b2', s: 'deli', f: 25, food: 1 },
  fairygift: { n: 'Đồ phát sáng & Quà công viên', e: '🎡', w: 2, h: 30, c: '#f3e5f5', s: 'low', f: 25 },
  musicboxshop: { n: 'Đu quay Ngựa gỗ & Hộp nhạc', e: '🎠', w: 2, h: 62, c: '#fff8fa', s: 'tall', f: 25 },
  vowring: { n: 'Nhẫn Hẹn Ước & Kỷ vật Lễ Đường', e: '💍', w: 2, h: 30, c: '#e1f5fe', s: 'low', f: 25 },
  fireworkshop: { n: 'Trang trí Tiệc & Kỷ niệm đôi', e: '💒', w: 2, h: 62, c: '#fce4ec', s: 'tall', f: 25 },
});
Object.assign(PLUS_FLOORS, {
  mall19: { n: 'Tầng 19 · Thuỷ Cung Đại Dương & Biển sâu', s: 'T19' },
  mall20: { n: 'Tầng 20 · Sân trượt băng & Làng Bắc Âu', s: 'T20' },
  mall21: { n: 'Tầng 21 · Cà phê Thú Cưng & Hội Con Sen', s: 'T21' },
  mall22: { n: 'Tầng 22 · Công viên Đu Quay & Lễ Đường Hoa', s: 'T22' },
});
Object.assign(PLUS_PROD, {
  // --- T19: Thuỷ cung ---
  aquagift: F([
    ['🦈', 'Gấu bông Cá mập voi xanh khổng lồ', 690000, 'home:teddy:#64b5f6'], ['🪼', 'Thú bông Sứa biển hồng tua rua mềm', 390000, 'toy:🪼'],
    ['🐢', 'Rùa biển nhồi bông mai xanh ngọc', 450000, 'home:teddy:#80cbc4'], ['🦦', 'Móc khoá đôi Rái cá biển nắm tay nhau', 190000, 'toy:🦦'],
    ['🔮', 'Quả cầu nước Cá heo nhảy qua cầu vồng', 520000, 'toy:🐬'], ['🐬', 'Cốc sứ Cá heo xanh đổi màu theo nhiệt', 240000, 'kit:'],
    ['📘', 'Sách ảnh Bí ẩn lòng đại dương phát sáng', 340000, 'book:learn'], ['🫧', 'Súng thổi bong bóng hình Cá voi xanh', 160000, 'toy:🫧'],
  ]),
  pearlshop: F([
    ['🦪', 'Dây chuyền Ngọc trai biển Akoya ánh hồng', 14900000, 'neck:#fff0f5'], ['🐚', 'Nhẫn bạc Vỏ sò ôm viên ngọc trai nhỏ', 3290000, 'ring:#fafafa'],
    ['⭐', 'Lắc tay Sao biển & đá Aquamarine xanh biếc', 4590000, 'brace:#81d4fa'], ['🧜‍♀️', 'Kẹp tóc Nàng tiên cá ánh xà cừ lấp lánh', 290000, 'acc:flower'],
    ['💧', 'Dây chuyền Giọt nước đại dương Sapphire', 19900000, 'neck:#4fc3f7'], ['👑', 'Vương miện Ngọc trai Công chúa Biển Cả', 11900000, 'acc:crown'],
    ['👜', 'Túi cầm tay hình Vỏ sò ngọc trai dự tiệc', 5490000, 'bag:#fff8fa'], ['💍', 'Nhẫn đôi Sóng biển khắc ngày kỷ niệm', 8900000, 'ring:#b3e5fc'],
  ]),
  beachwear: F([
    ['@tee/ffffff/81d4fa/Maxi', 'Đầm Maxi voan trắng dạo biển tung bay', 1490000, 'top:gown:#ffffff'],
    ['@tee/80deea/006064/Hawaii', 'Áo sơ mi đôi Hawaii lá dừa xanh ngọc', 790000, 'top:shirt:#80deea'],
    ['@tee/fff59d/f57f17/Sun', 'Đầm hai dây vàng nắng biển Phú Quốc', 1190000, 'top:dress:#fff59d'],
    ['👒', 'Mũ đi biển vành rộng thắt nơ kem', 350000, 'acc:bow'], ['🕶️', 'Kính râm gọng trắng tráng gương xanh biển', 890000, 'acc:glasses'],
    ['🧺', 'Túi lưới đi biển đính vỏ ốc tự nhiên', 490000, 'bag:#ffe0b2'], ['🩴', 'Sandal đan dây đi biển màu cát trắng', 590000, 'shoe:#efe3d0'],
    ['🧣', 'Khăn choàng voan lụa màu hoàng hôn biển', 420000, 'neck:#ffab91'],
  ]),
  aquacafe: F([
    ['🍹', 'Soda Đại Dương Xanh lớp kem mây muối biển', 89000], ['🧁', 'Bánh Macaron hình vỏ sò kẹp kem ngọc trai', 75000],
    ['🍦', 'Kem ốc quế đuôi Nàng tiên cá xanh dâu', 79000], ['🪼', 'Thạch Sứa biển trong suốt vị vải hoa đậu biếc', 69000],
    ['🐬', 'Bánh Su kem tạo hình Cá heo mỉm cười', 65000], ['🍧', 'Đá bào Tuyết Biển Xanh topping trân châu trắng', 115000],
    ['🍰', 'Bánh Mousse San Hô hồng vị đào sữa chua', 99000], ['🥥', 'Nước dừa dứa xanh Blue Lagoon mát lạnh', 85000],
  ]),
  marinedecor: F([
    ['🪼', 'Đèn ngủ Bể sứa nhân tạo bơi đổi màu LED', 1590000, 'home:lamp:#81d4fa'], ['🐠', 'Bể san hô phát sáng mini đặt bàn làm việc', 3490000, 'home:aquarium:#00bcd4'],
    ['🖼️', 'Tranh sơn dầu Sóng biển xanh vỗ bờ cát trắng', 1690000, 'wall:painting:#4fc3f7'], ['🎐', 'Chuông gió kết vỏ ốc & sao biển tự nhiên', 280000, 'toy:🎐'],
    ['🐚', 'Đèn ngủ hình Vỏ trai ôm viên ngọc phát sáng', 690000, 'home:lamp:#fce4ec'], ['🧶', 'Thảm trải sàn hình Vỏ sò lông mềm xanh phấn', 890000, 'home:rug:#b3e5fc'],
    ['🕯️', 'Nến thơm gel trong suốt ốc đảo đại dương', 390000, 'appl:aroma'], ['🛋️', 'Ghế lười hình Cá voi xanh êm ái', 1390000, 'home:beanbag:#64b5f6'],
  ]),
  // --- T20: Sân trượt băng & Làng Bắc Âu ---
  skateshop: F([
    ['⛸️', 'Giày trượt băng nghệ thuật trắng cổ lông êm', 2490000, 'shoe:#fafafa'], ['⛸️', 'Giày trượt băng đôi xanh băng chuyên nghiệp', 2690000, 'shoe:#b3e5fc'],
    ['@tee/f8bbd0/ffffff/Ski', 'Áo khoác trượt tuyết hồng phấn lót lông vũ', 2990000, 'top:coat:#f8bbd0'],
    ['@tee/bbdefb/0d47a1/Ski', 'Áo khoác trượt tuyết xanh băng chống gió', 2990000, 'top:coat:#bbdefb'],
    ['🧶', 'Mũ len Bắc Âu quả bông trắng tuyết', 320000, 'acc:beanie'], ['🐰', 'Bịt tai giữ ấm lông thỏ trắng muốt', 260000, 'acc:bunny'],
    ['🧤', 'Đôi găng tay len thêu bông tuyết Bắc Âu', 290000, 'brace:#90caf9'], ['🧣', 'Khăn quàng cổ len cừu trắng dày sụ', 490000, 'neck:#fafafa'],
  ]),
  nordicgift: F([
    ['🦌', 'Đèn lồng bão xoay hình tuần lộc tuyết rơi', 790000, 'home:lantern:#fff8e1'], ['🎶', 'Hộp nhạc gỗ thông Ngôi làng tuyết Giáng Sinh', 890000, 'toy:🎶'],
    ['💂', 'Búp bê gỗ Kẹp hạt dẻ Nutcracker sơn tay', 650000, 'toy:💂'], ['🎄', 'Vòng nguyệt quế lá thông tươi treo tường', 590000, 'wall:garland'],
    ['🧦', 'Đôi tất len đỏ thêu tên treo lò sưởi', 220000, 'toy:🧦'], ['🎁', 'Blind box Mùa Đông Cổ Tích (bản đặc biệt)', 320000, 'blind:winter'],
    ['🕯️', 'Nến thơm hương rừng thông tuyết & quế ấm', 480000, 'appl:aroma'], ['⛄', 'Gấu bông Người tuyết đội mũ len đỏ', 420000, 'home:teddy:#fafafa'],
  ]),
  hotdrink: F([
    ['☕', 'Sô-cô-la nóng Bỉ khuấy kẹo gậy bạc hà', 89000], ['🍪', 'Cặp bánh quy gừng Gingerbread đôi nắm tay', 65000],
    ['🍎', 'Trà táo đỏ nấu quế hồi nóng hổi thơm lừng', 79000], ['🥨', 'Bánh quế cuộn Cinnamon Roll phủ phô mai nóng', 85000],
    ['🍎', 'Táo đỏ bọc đường caramel giòn kiểu lễ hội', 59000], ['🧇', 'Bánh Waffle Bỉ nướng nóng phủ kem tươi & dâu', 95000],
    ['🥛', 'Sữa tươi trứng nướng kem vani ấm bụng', 75000], ['🌰', 'Túi hạt dẻ nướng mật ong nóng hổi cầm tay', 70000],
  ]),
  furcoat: F([
    ['@tee/fff8e1/5d4037/Wool', 'Áo dạ dáng dài màu kem tuyết thanh lịch', 3490000, 'top:coat:#fff8e1'],
    ['@tee/d7ccc8/3e2723/Cardi', 'Áo Cardigan len vặn thừng dày ấm áp', 1290000, 'top:hoodie:#d7ccc8'],
    ['@tee/ffcdd2/880e4f/Cape', 'Áo choàng dạ hồng dâu cổ lông trắng tiểu thư', 3890000, 'top:coat:#ffcdd2'],
    ['@tee/37474f/ffffff/Coat', 'Áo măng tô dạ đen cổ điển phong cách châu Âu', 3690000, 'top:coat:#37474f'],
    ['🥾', 'Boot da lộn lót lông cừu đi tuyết cổ cao', 2190000, 'shoe:#d7b98e'], ['🧣', 'Khăn choàng Cashmere kẻ đỏ mùa lễ hội', 1390000, 'neck:#c62828'],
    ['👜', 'Túi lông cừu trắng mềm đeo chéo mùa đông', 990000, 'bag:#fafafa'], ['🛌', 'Chăn lông tuyết Bắc Âu đắp chung trên sofa', 1790000, 'sleep:'],
  ]),
  snowdecor: F([
    ['🔥', 'Lò sưởi trắng phong cách Bắc Âu ấm cúng', 11900000, 'home:fireplace:#fafafa'], ['🧶', 'Thảm lông trắng dày mềm như tuyết mới rơi', 1990000, 'home:rug:#f5f5f5'],
    ['❄️', 'Đèn cây pha lê chiếu hoa tuyết lên trần nhà', 2290000, 'home:lamp:#e1f5fe'], ['🎄', 'Cây thông phủ tuyết trắng 2m đèn vàng ấm', 2790000, 'home:xmastree:#eceff1'],
    ['✨', 'Rèm đèn sao băng rủ sáng lấp lánh treo tường', 350000, 'wall:fairy'], ['🖼️', 'Tranh ngôi nhà gỗ giữa rừng tuyết Phần Lan', 1390000, 'wall:painting:#bbdefb'],
    ['🪑', 'Ghế bành lông cừu trắng kem ngồi đọc sách', 4190000, 'home:armchair:#fffaf0'], ['💙', 'Đèn neon hình Bông tuyết băng giá treo tường', 1090000, 'wall:neon:#80d8ff'],
  ]),
  // --- T21: Cà phê Thú Cưng & Hội Con Sen ---
  petcafe_menu: F([
    ['☕', 'Cà phê Latte vẽ bọt sữa bàn chân mèo nổi 3D', 85000], ['🐶', 'Bánh Mousse kem phô mai hình cún Shiba ngủ gật', 115000],
    ['🧋', 'Trà sữa kem trứng nướng đính bánh tai mèo', 79000], ['🦴', 'Hộp bánh quy bơ Pháp hình khúc xương cún', 69000],
    ['🐱', 'Pudding sữa tươi mèo tam thể rung rinh', 75000], ['🍓', 'Sữa dâu tươi lắc kem mây hồng Puppy Kiss', 82000],
    ['🥞', 'Bánh Pancake in hình dấu chân mèo mật ong', 95000], ['🍵', 'Matcha đá xay kem tươi tạo hình bé thỏ trắng', 89000],
  ]),
  petfashion: F([
    ['👑', 'Áo choàng nhung đỏ & vương miện cho Boss', 290000, 'pet:acc'], ['🎂', 'Set mũ sinh nhật & yếm thêu tên cho mèo cún', 180000, 'pet:acc'],
    ['🔔', 'Vòng cổ lụa đính chuông vàng nhỏ xinh', 150000, 'pet:acc'], ['🕶️', 'Kính râm ngầu lòi cho Boss chụp ảnh sống ảo', 120000, 'pet:acc'],
    ['🚀', 'Balo phi hành gia trong suốt đưa mèo đi dạo', 690000, 'pet:toy'], ['🍣', 'Khay sushi cá hồi tươi thượng hạng cho mèo', 140000, 'pet:food'],
    ['🥩', 'Bít tết bò sấy lạnh dinh dưỡng cho cún cưng', 160000, 'pet:food'], ['🫧', 'Bọt tắm khô thảo mộc hương phấn em bé cho Boss', 210000, 'pet:bath'],
  ]),
  pethotel: F([
    ['🏰', 'Biệt thự gỗ thông 2 tầng có cầu trượt cho mèo', 4590000, 'home:cattree:#e0c48c'], ['⛲', 'Đài phun nước uống lọc sạch tự động cho Boss', 790000, 'pet:toy'],
    ['📷', 'Máy cho thú cưng ăn tự động có camera gọi thoại', 2190000, 'pet:food'], ['🛋️', 'Giường sofa nhung hồng mini riêng cho hoàng thượng', 890000, 'home:petbed:#f48fb1'],
    ['🌵', 'Trụ cào móng hình cây nấm đỏ khổng lồ', 1190000, 'home:cattree:#ef5350'], ['🛏️', 'Ổ đệm lông cừu ấm hình bàn chân mèo lớn', 590000, 'home:petbed:#fff3e0'],
    ['🪶', 'Máy xoay cần câu lông vũ tự động cho mèo vờn', 350000, 'pet:toy'], ['🛁', 'Lồng sấy lông thú cưng êm ái tại nhà', 5900000, 'pet:bath'],
  ]),
  catlover: F([
    ['@tee/ffe0b2/5d4037/Meow', 'Áo hoodie có mũ tai mèo & túi trước ôm Boss', 890000, 'top:hoodie:#ffe0b2'],
    ['@tee/fce4ec/c2185b/Puppy', 'Áo thun đôi in hình mèo cún cụng đầu dễ thương', 550000, 'top:tee:#fce4ec'],
    ['🐾', 'Dép bông đi trong nhà hình bàn chân mèo mập', 260000, 'shoe:#f8bbd0'], ['🐱', 'Bờm tóc tai mèo lông xù đính chuông nhỏ', 160000, 'acc:cat'],
    ['👜', 'Túi đeo chéo lông mềm hình mặt cún Corgi', 490000, 'bag:#ffcc80'], ['☕', 'Cốc sứ giữ nhiệt có nắp tai mèo & thìa chân mèo', 280000, 'kit:'],
    ['🧸', 'Gối tựa lưng ghế làm việc hình mèo lười dài 1m', 450000, 'sleep:'], ['🖼️', 'Tranh canvas đôi mèo ngắm trăng trên mái nhà', 790000, 'wall:painting:#ffd54f'],
  ]),
  blindbox3: F([
    ['🎁', 'Blind box Boss Hoàng Thượng', 290000, 'blind:pets'], ['🎁', 'Blind box Mùa Đông Cổ Tích', 310000, 'blind:winter'],
    ['📦', 'Thùng full-set Boss Hoàng Thượng (6 hộp)', 1680000, 'blind:pets'], ['📦', 'Thùng full-set Mùa Đông Cổ Tích (6 hộp)', 1790000, 'blind:winter'],
    ['🎁', 'Hộp quà Gacha Đôi Tình Nhân may mắn', 350000, 'blind:couple'], ['🎁', 'Hộp quà Gacha Tiệm Bánh Ngọt may mắn', 240000, 'blind:sweets'],
    ['🧸', 'Kệ gỗ sồi 3 tầng trưng trọn bộ Blind Box', 1390000, 'home:figshelf:#d7b98e'], ['🌟', 'Tượng Mèo Hoàng Thượng Hoàng Kim cỡ đại', 8900000, 'toy:🐱'],
  ]),
  // --- T22: Công viên Đu Quay & Lễ Đường Hoa ---
  carnivalfood: F([
    ['🌭', 'Xúc xích Đức nướng phô mai kéo sợi nóng hổi', 79000], ['🥖', 'Bánh Churros Tây Ban Nha phủ quế chấm sô-cô-la', 75000],
    ['🍭', 'Kẹo bông gòn cầu vồng phát sáng que đèn LED', 85000], ['🍓', 'Bánh Crepe Pháp cuộn dâu tươi & kem Whipping', 95000],
    ['🍋', 'Nước chanh hồng lấp lánh ánh nhũ thực phẩm', 69000], ['🥨', 'Bánh vòng Pretzel nướng bơ muối ấm nóng', 65000],
    ['🍿', 'Xô bỏng ngô đôi hình Vòng đu quay kỷ niệm', 149000], ['🍨', 'Kem Sundae pháo bông kẹo nổ lách tách', 99000],
  ]),
  fairygift: F([
    ['🐰', 'Bờm tai thỏ phát sáng đèn LED đi công viên đêm', 190000, 'acc:bunny'], ['👑', 'Vương miện đèn LED lấp lánh đêm lễ hội', 220000, 'acc:crown'],
    ['✨', 'Hộp que pháo bông ánh sao an toàn chụp ảnh đêm', 120000, 'toy:✨'], ['🎡', 'Chong chóng cầu vồng khổng lồ quay theo gió', 95000, 'toy:🎡'],
    ['🏮', 'Đèn lồng pha lê ngôi sao cầm tay dạo phố', 260000, 'home:lantern:#e1bee7'], ['🫧', 'Máy thổi bong bóng trái tim có nhạc & đèn', 290000, 'toy:🫧'],
    ['🎈', 'Chùm bóng bay phát sáng Galaxy trong suốt', 180000, 'home:balloon:#ce93d8'], ['🎀', 'Nơ cài tóc phát sáng sợi quang lung linh', 150000, 'acc:bow'],
  ]),
  musicboxshop: F([
    ['🎠', 'Hộp nhạc Đu quay Ngựa gỗ Carousel mạ vàng trắng', 1890000, 'toy:🎠'], ['🎡', 'Mô hình Vòng quay Mặt Trời xoay tự động có đèn', 2490000, 'home:lamp:#ffd54f'],
    ['🏰', 'Quả cầu pha lê Lâu đài pháo hoa phát nhạc', 1590000, 'home:lamp:#f8bbd0'], ['🌙', 'Đèn ngủ Đôi tình nhân ngồi trên trăng khuyết', 990000, 'home:lamp:#fff59d'],
    ['🎶', 'Đàn hộp nhạc pha lê 30 nốt giai điệu tình yêu', 2990000, 'toy:🎶'], ['🕰️', 'Đồng hồ quả lắc lâu đài cổ tích màu kem vàng', 11900000, 'home:grandclock:#efe3d0'],
    ['💎', 'Tượng pha lê Đôi thiên nga trái tim để bàn', 3290000, 'toy:🦢'], ['🎹', 'Đàn Piano trắng Lễ Đường bản kỷ niệm đặc biệt', 26900000, 'home:piano:#fff8fa'],
  ]),
  vowring: F([
    ['💍', 'Cặp nhẫn Hẹn Ước Ánh Trăng khắc ngày bên nhau', 24900000, 'ring:#e1f5fe'], ['🔐', 'Dây chuyền Ổ khoá tình yêu & Chìa khoá vàng hồng', 9900000, 'neck:#f48fb1'],
    ['🧶', 'Vòng tay Chỉ đỏ định mệnh đính charm kim cương nhỏ', 6900000, 'brace:#e53935'], ['👑', 'Vương miện Cô dâu Thiên Thần đính ngọc trai', 14900000, 'acc:crown'],
    ['👰', 'Khăn voan Lễ Đường dài thêu hoa linh lan trắng', 3900000, 'acc:veil'], ['💎', 'Nhẫn Kim cương Hồng Vĩnh Cửu 2 carat', 158000000, 'ring:#f8bbd0'],
    ['📿', 'Vòng cổ Pha lê Sao Băng lấp lánh dự tiệc đêm', 11900000, 'neck:#b3e5fc'], ['💌', 'Sổ nhung trắng lưu giữ Lời Hẹn Ước trọn đời', 590000, 'book:love'],
  ]),
  fireworkshop: F([
    ['💗', 'Đèn neon chữ “Marry Me” hồng ấm treo tường', 1890000, 'wall:neon:#ff69b4'], ['💐', 'Bình hoa hồng trắng Lễ Đường cao cấp đặt phòng', 1590000, 'home:vase:#ffffff'],
    ['🎈', 'Trụ bóng bay hồng trắng trang trí tiệc kỷ niệm', 390000, 'home:balloon:#f8bbd0'], ['🧶', 'Thảm trải cánh hoa hồng lãng mạn trong nhà', 1490000, 'home:rug:#ffcdd2'],
    ['🌷', 'Bồn hoa hồng trắng Pháp trang trí sân vườn', 1290000, 'home:flowerbed:#fff0f5'], ['🎁', 'Tháp hộp quà kỷ niệm ngày yêu thắt nơ lụa', 690000, 'home:gift:#f48fb1'],
    ['✨', 'Dây đèn pha lê ánh vàng ấm giăng tiệc tối', 290000, 'wall:fairy'], ['🖼️', 'Khung ảnh vàng chạm nổi lưu ảnh cưới hai đứa', 890000, 'wall:frame'],
  ]),
});
PLUS_LAYOUT.mall19 = [['aquagift', 0, 0, 0], ['pearlshop', 2, 0, 0], ['beachwear', 4, 0, 0], ['aquacafe', 6, 0, 0], ['marinedecor', 0, 2, 1],
  ['aquatunnel', 3, 3, 0], ['aquarium', 7, 2, 3], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
PLUS_LAYOUT.mall20 = [['skateshop', 0, 0, 0], ['nordicgift', 2, 0, 0], ['hotdrink', 4, 0, 0], ['furcoat', 6, 0, 0], ['snowdecor', 0, 2, 1],
  ['icerink', 3, 3, 0], ['xmastree', 7, 2, 3], ['fireplace', 0, 5, 1], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
PLUS_LAYOUT.mall21 = [['petcafe_menu', 0, 0, 0], ['petfashion', 2, 0, 0], ['pethotel', 4, 0, 0], ['catlover', 6, 0, 0], ['blindbox3', 0, 2, 1],
  ['petplayground', 3, 3, 0], ['cattree', 7, 2, 3], ['petbed', 0, 5, 1], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
PLUS_LAYOUT.mall22 = [['carnivalfood', 0, 0, 0], ['fairygift', 2, 0, 0], ['musicboxshop', 4, 0, 0], ['vowring', 6, 0, 0], ['fireworkshop', 0, 2, 1],
  ['ferriswheel', 2, 3, 0], ['weddingarch', 5, 3, 0], ['flowerbed', 7, 3, 3], ['checkout', 5, 6, 2], ['cartrack', 7, 7, 0], ['lift', 0, 7, 1]];
