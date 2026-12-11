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
  ]),
  kitware: F([
    ['🍳', 'Chảo chống dính đáy từ', 450000, 'kit:'], ['🍲', 'Nồi lẩu điện đa năng', 890000, 'kit:'], ['🍚', 'Nồi cơm điện cao tần', 3290000, 'kit:'], ['🥘', 'Nồi chiên không dầu 6L', 2190000, 'kit:'],
    ['🔪', 'Bộ dao Nhật 5 món', 2900000, 'kit:'], ['🥤', 'Máy xay sinh tố', 1290000, 'kit:'], ['☕', 'Máy pha cà phê espresso', 8900000, 'kit:'], ['🫖', 'Ấm siêu tốc thuỷ tinh', 390000, 'kit:'],
    ['🍽️', 'Bộ bát đĩa sứ 24 món', 1590000, 'kit:'], ['🥢', 'Đũa đôi khắc tên', 120000, 'kit:'], ['🧇', 'Máy làm bánh waffle', 790000, 'kit:'], ['🍞', 'Lò nướng 40L', 2490000, 'kit:'],
  ]),
  bedding: F([
    ['🛏️', 'Bộ chăn ga lụa tencel', 1890000, 'sleep:'], ['🛏️', 'Chăn lông vũ mùa đông', 2590000, 'sleep:'], ['🛌', 'Gối cao su non', 590000, 'sleep:'], ['🧸', 'Gối ôm hình cá mập', 290000, 'sleep:'],
    ['😴', 'Bịt mắt ngủ lụa', 120000, 'sleep:'], ['🕯️', 'Nến thơm lavender', 250000, 'sleep:'], ['@tee/f8bbd0/ffffff/Pyjama', 'Bộ pyjama lụa hồng', 690000, 'top:shirt:#f8bbd0'],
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
