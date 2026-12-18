// Món ăn, mâm cỗ và ngày cúng — nội dung tự biên soạn
window.NHOM = ["Món kho", "Món canh", "Giò chả, nem", "Gỏi, nộm", "Dưa, đồ chua", "Luộc, hấp", "Chiên, nướng", "Bánh, xôi"];

window.MON = [
  // Món kho
  { e: "🥚", ten: "Thịt kho hột vịt nước dừa", nhom: "Món kho", phut: 120, mien: "Nam", mo: "Ba rọi cắt khối lớn, kho lửa nhỏ với nước dừa xiêm đến khi miếng thịt rung rinh, trứng ngả màu hổ phách.", nl: "ba rọi, trứng vịt, nước dừa, nước mắm" },
  { e: "🐟", ten: "Cá trắm kho riềng", nhom: "Món kho", phut: 180, mien: "Bắc", mo: "Cá cắt khúc dày, lót riềng và thịt ba chỉ dưới đáy nồi, kho hai lửa cho xương mềm, thịt chắc.", nl: "cá trắm, riềng, ba chỉ, nước hàng" },
  { e: "🦐", ten: "Tôm rim mặn ngọt", nhom: "Món kho", phut: 30, mien: "Trung", mo: "Tôm đất để nguyên vỏ, rim keo với nước mắm đường, vỏ giòn đỏ au, hợp ăn cùng bánh tét.", nl: "tôm đất, nước mắm, đường, tiêu" },
  { e: "🍖", ten: "Sườn non kho tiêu", nhom: "Món kho", phut: 50, mien: "Nam", mo: "Sườn chặt nhỏ ướp tiêu xanh giã dập, kho cạn nước, thơm cay nồng ấm ngày se lạnh.", nl: "sườn non, tiêu xanh, hành tím" },
  { e: "🥩", ten: "Thịt ngâm nước mắm", nhom: "Món kho", phut: 90, mien: "Trung", mo: "Thịt đùi luộc chín, ngâm trong nước mắm nấu đường để nguội, vài hôm là thấm, thái mỏng cuốn bánh tráng.", nl: "thịt đùi, nước mắm, đường, tỏi ớt" },
  // Món canh
  { e: "🥒", ten: "Canh khổ qua nhồi thịt", nhom: "Món canh", phut: 60, mien: "Nam", mo: "Khổ qua nhồi thịt xay với nấm mèo, hầm trong vắt. Người miền Nam nấu để mong chuyện khó của năm cũ qua đi.", nl: "khổ qua, thịt xay, nấm mèo, miến" },
  { e: "🎋", ten: "Canh măng khô móng giò", nhom: "Món canh", phut: 150, mien: "Bắc", mo: "Măng lưỡi lợn ngâm kỹ, luộc nhiều lần cho hết hăng rồi ninh cùng móng giò đến khi nước ngọt béo.", nl: "măng khô, móng giò, hành hoa" },
  { e: "🍲", ten: "Canh bóng thả", nhom: "Món canh", phut: 70, mien: "Bắc", mo: "Bóng bì ngâm rượu gừng, nấu với nước dùng gà, thêm su hào cà rốt tỉa hoa, trông như một bát hoa nổi.", nl: "bóng bì, nước dùng gà, su hào, cà rốt, nấm hương" },
  { e: "🥬", ten: "Canh cải thịt bằm", nhom: "Món canh", phut: 15, mien: "Ba miền", mo: "Bát canh xanh nấu vội mà giải ngấy rất tốt sau mấy bữa nhiều thịt mỡ.", nl: "cải bẹ xanh, thịt bằm, gừng" },
  { e: "🍜", ten: "Miến nấu lòng gà", nhom: "Món canh", phut: 40, mien: "Bắc", mo: "Tận dụng nước luộc gà cúng và bộ lòng, chan miến dong dai, rắc rau răm, ăn sáng mùng Một.", nl: "miến dong, lòng gà, nước luộc gà, mộc nhĩ" },
  // Giò chả, nem
  { e: "🍥", ten: "Giò lụa", nhom: "Giò chả, nem", phut: 90, mien: "Ba miền", mo: "Thịt nạc giã mịn, nêm nước mắm ngon, gói lá chuối luộc chín. Khoanh giò trắng hồng là món không mâm nào thiếu.", nl: "nạc mông, nước mắm, lá chuối" },
  { e: "👂", ten: "Giò thủ", nhom: "Giò chả, nem", phut: 100, mien: "Bắc", mo: "Tai, mũi, lưỡi heo xào mộc nhĩ nấm hương, nén chặt trong khuôn, ăn giòn sần sật.", nl: "thịt thủ, mộc nhĩ, nấm hương, tiêu" },
  { e: "🌯", ten: "Nem rán", nhom: "Giò chả, nem", phut: 60, mien: "Bắc", mo: "Nhân thịt, miến, mộc nhĩ, cà rốt cuốn bánh đa nem, rán hai lần cho vỏ giòn lâu.", nl: "thịt xay, miến, mộc nhĩ, bánh đa nem, trứng" },
  { e: "🥓", ten: "Chả lụa bì", nhom: "Giò chả, nem", phut: 80, mien: "Nam", mo: "Giò sống trộn bì thái sợi, hấp chín, cắt miếng dày ăn kèm dưa món.", nl: "giò sống, bì heo, tiêu hạt" },
  { e: "🍢", ten: "Nem chua", nhom: "Giò chả, nem", phut: 45, mien: "Trung", mo: "Thịt nạc tươi quết với bì, gói lá ổi lá chuối, để lên men ba ngày, chua dịu, thơm tỏi ớt.", nl: "nạc heo, bì, thính, lá ổi, tỏi ớt" },
  // Gỏi, nộm
  { e: "🐔", ten: "Gỏi gà xé rau răm", nhom: "Gỏi, nộm", phut: 30, mien: "Ba miền", mo: "Gà cúng xé sợi trộn hành tây ngâm, rau răm, nước chanh tiêu muối. Cách dùng lại con gà ngon nhất.", nl: "gà luộc, hành tây, rau răm, chanh" },
  { e: "🪷", ten: "Gỏi ngó sen tôm thịt", nhom: "Gỏi, nộm", phut: 35, mien: "Nam", mo: "Ngó sen trắng giòn, tôm luộc, thịt ba chỉ, rưới nước mắm chua ngọt, rắc đậu phộng rang.", nl: "ngó sen, tôm, ba chỉ, đậu phộng" },
  { e: "🥗", ten: "Nộm su hào cà rốt", nhom: "Gỏi, nộm", phut: 25, mien: "Bắc", mo: "Su hào cà rốt bào sợi bóp muối, trộn dấm đường, lạc rang và rau mùi, nhẹ bụng giữa bữa cỗ.", nl: "su hào, cà rốt, lạc, rau mùi" },
  { e: "👂", ten: "Gỏi tai heo hoa chuối", nhom: "Gỏi, nộm", phut: 40, mien: "Nam", mo: "Tai heo luộc thái mỏng trộn hoa chuối bào, rau thơm, vị chua cay giòn rụm.", nl: "tai heo, hoa chuối, rau thơm, ớt" },
  // Dưa, đồ chua
  { e: "🧅", ten: "Dưa hành muối", nhom: "Dưa, đồ chua", phut: 30, mien: "Bắc", mo: "Hành củ ngâm nước tro cho bớt hăng, muối với mía chẻ, khoảng mười ngày là trong, giòn, chua thanh.", nl: "hành củ, muối, đường, mía" },
  { e: "🧄", ten: "Củ kiệu ngâm đường", nhom: "Dưa, đồ chua", phut: 40, mien: "Nam", mo: "Kiệu phơi một nắng, xếp từng lớp với đường cát, tự ra nước, ăn cùng tôm khô và trứng bắc thảo.", nl: "củ kiệu, đường, muối" },
  { e: "🥕", ten: "Dưa món", nhom: "Dưa, đồ chua", phut: 45, mien: "Trung", mo: "Đu đủ, cà rốt, củ cải phơi héo, ngâm nước mắm đường, càng để lâu càng giòn.", nl: "đu đủ xanh, cà rốt, củ cải, nước mắm" },
  { e: "🌱", ten: "Dưa giá hẹ", nhom: "Dưa, đồ chua", phut: 15, mien: "Nam", mo: "Giá, hẹ, cà rốt muối xổi qua đêm, đĩa dưa đi cặp với nồi thịt kho.", nl: "giá đỗ, hẹ, cà rốt, giấm" },
  // Luộc, hấp
  { e: "🐓", ten: "Gà luộc lá chanh", nhom: "Luộc, hấp", phut: 50, mien: "Ba miền", mo: "Gà ta luộc lửa liu riu, vớt ra ngâm nước đá cho da giòn, quét mỡ gà nghệ để vàng óng.", nl: "gà ta, lá chanh, gừng, nghệ" },
  { e: "🐖", ten: "Thịt đông", nhom: "Luộc, hấp", phut: 120, mien: "Bắc", mo: "Chân giò ninh nhừ với mộc nhĩ nấm hương, để ngoài trời lạnh qua đêm là đông trong như thạch.", nl: "chân giò, bì, mộc nhĩ, nấm hương, tiêu" },
  { e: "🦐", ten: "Tôm hấp nước dừa", nhom: "Luộc, hấp", phut: 15, mien: "Nam", mo: "Tôm sú tươi hấp với nước dừa và sả, giữ trọn vị ngọt, chấm muối tiêu chanh.", nl: "tôm sú, nước dừa, sả" },
  { e: "🥟", ten: "Bắp bò luộc chấm mắm gừng", nhom: "Luộc, hấp", phut: 70, mien: "Ba miền", mo: "Bắp hoa luộc với sả gừng, để nguội thái mỏng thấy rõ vân gân, làm sẵn để tủ mát ăn dần.", nl: "bắp bò, sả, gừng, quế" },
  // Chiên, nướng
  { e: "🍗", ten: "Gà nướng mật ong", nhom: "Chiên, nướng", phut: 75, mien: "Ba miền", mo: "Đùi gà ướp mật ong, tỏi, ngũ vị, nướng đến khi da căng bóng màu cánh gián.", nl: "đùi gà, mật ong, tỏi, ngũ vị hương" },
  { e: "🐖", ten: "Heo quay giòn bì", nhom: "Chiên, nướng", phut: 110, mien: "Nam", mo: "Ba rọi xăm bì thật đều, xoa muối giấm, quay lửa lớn cuối giờ cho bì nổ giòn.", nl: "ba rọi, muối, giấm, ngũ vị" },
  { e: "🌭", ten: "Lạp xưởng tươi áp chảo", nhom: "Chiên, nướng", phut: 15, mien: "Nam", mo: "Lạp xưởng luộc sơ rồi áp chảo cho ra bớt mỡ, cắt xéo, ăn với củ kiệu.", nl: "lạp xưởng, củ kiệu" },
  { e: "🐟", ten: "Chả cá thu chiên", nhom: "Chiên, nướng", phut: 40, mien: "Trung", mo: "Cá thu nạo quết dai với thì là, ép miếng chiên vàng, thơm nức gian bếp.", nl: "cá thu, thì là, hành, tiêu" },
  // Bánh, xôi
  { e: "🟩", ten: "Bánh chưng", nhom: "Bánh, xôi", phut: 600, mien: "Bắc", mo: "Gạo nếp cái hoa vàng, đỗ xanh, thịt ba chỉ gói lá dong vuông vức, luộc suốt đêm bên bếp củi.", nl: "nếp, đỗ xanh, ba chỉ, lá dong, lạt" },
  { e: "🍙", ten: "Bánh tét nhân mặn", nhom: "Bánh, xôi", phut: 480, mien: "Nam", mo: "Đòn bánh tròn dài gói lá chuối, nhân đậu mỡ, cắt bằng sợi lạt ra khoanh đều tăm tắp.", nl: "nếp, đậu xanh, mỡ heo, lá chuối" },
  { e: "🔴", ten: "Xôi gấc", nhom: "Bánh, xôi", phut: 60, mien: "Ba miền", mo: "Nếp trộn thịt gấc chín đồ lên đỏ rực, đĩa xôi mang lời chúc may mắn đầu năm.", nl: "nếp, gấc, nước cốt dừa, đường" },
  { e: "🟡", ten: "Xôi vò", nhom: "Bánh, xôi", phut: 70, mien: "Bắc", mo: "Hạt nếp áo đỗ xanh tơi rời từng hạt, vàng ươm, ăn kèm giò lụa.", nl: "nếp, đỗ xanh, mỡ gà" },
  { e: "🍡", ten: "Bánh ít lá gai", nhom: "Bánh, xôi", phut: 120, mien: "Trung", mo: "Vỏ bánh đen nhánh từ lá gai, nhân đậu dừa ngọt bùi, gói lá chuối hình tháp nhỏ.", nl: "bột nếp, lá gai, đậu xanh, dừa" }
];

window.MAM = [
  { ten: "Mâm tất niên chiều cuối năm", dip: "29 tháng Chạp", nguoi: "8 người", gio: "4 giờ",
    mo: "Bữa cơm sum họp trước giao thừa, món nào cũng làm sẵn được từ sáng.",
    mon: ["Gà luộc lá chanh", "Thịt kho hột vịt nước dừa", "Canh khổ qua nhồi thịt", "Giò lụa", "Gỏi gà xé rau răm", "Dưa món", "Xôi gấc"] },
  { ten: "Mâm mùng Một miền Bắc", dip: "Mùng 1 Tết", nguoi: "8 người", gio: "4 giờ 30",
    mo: "Bát đĩa đủ đầy theo nếp cũ: có bánh chưng xanh, thịt đông, canh măng và đĩa dưa hành.",
    mon: ["Bánh chưng", "Gà luộc lá chanh", "Thịt đông", "Giò thủ", "Nem rán", "Canh măng khô móng giò", "Canh bóng thả", "Dưa hành muối", "Xôi vò"] },
  { ten: "Mâm mùng Một miền Trung", dip: "Mùng 1 Tết", nguoi: "6–8 người", gio: "3 giờ 30",
    mo: "Đậm đà, nhiều món để được lâu, bày đĩa nhỏ mà đủ vị.",
    mon: ["Bánh tét nhân mặn", "Thịt ngâm nước mắm", "Nem chua", "Tôm rim mặn ngọt", "Chả cá thu chiên", "Dưa món", "Bánh ít lá gai"] },
  { ten: "Mâm mùng Một miền Nam", dip: "Mùng 1 Tết", nguoi: "6–8 người", gio: "3 giờ 30",
    mo: "Nồi thịt kho lớn ăn mấy ngày, canh khổ qua, củ kiệu và đòn bánh tét.",
    mon: ["Thịt kho hột vịt nước dừa", "Canh khổ qua nhồi thịt", "Bánh tét nhân mặn", "Củ kiệu ngâm đường", "Dưa giá hẹ", "Gỏi ngó sen tôm thịt", "Lạp xưởng tươi áp chảo"] },
  { ten: "Mâm cúng ông Công ông Táo", dip: "23 tháng Chạp", nguoi: "4–6 người", gio: "2 giờ",
    mo: "Mâm gọn, thanh, tiễn Táo quân về trời.",
    mon: ["Gà luộc lá chanh", "Xôi gấc", "Giò lụa", "Canh bóng thả", "Nộm su hào cà rốt"] },
  { ten: "Mâm hoá vàng mùng Ba", dip: "Mùng 3 Tết", nguoi: "6 người", gio: "2 giờ 30",
    mo: "Tiễn ông bà, thêm vài món nhẹ cho đỡ ngấy sau ba ngày cỗ.",
    mon: ["Gà luộc lá chanh", "Miến nấu lòng gà", "Nem rán", "Canh cải thịt bằm", "Nộm su hào cà rốt", "Xôi vò"] }
];

// Ngày dương lịch tương ứng Tết Đinh Mùi 2027
window.LICH = [
  { ngay: "2027-01-08", ten: "Mùng 1 tháng Chạp" },
  { ngay: "2027-01-22", ten: "Rằm tháng Chạp" },
  { ngay: "2027-01-30", ten: "Ông Công ông Táo (23 tháng Chạp)" },
  { ngay: "2027-02-05", ten: "Tất niên, giao thừa (29 tháng Chạp)" },
  { ngay: "2027-02-06", ten: "Mùng 1 Tết Đinh Mùi" },
  { ngay: "2027-02-08", ten: "Hoá vàng (mùng 3 Tết)" },
  { ngay: "2027-02-20", ten: "Rằm tháng Giêng" }
];
