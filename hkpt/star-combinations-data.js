// ============================================================
// Huyền Không Phi Tinh - Star Combination Interpretations Data
// Source: Dương Công Phong Thủy Án Lệ (Pages 16 - 35)
// ============================================================

(function () {
  'use strict';

  const SINGLE_STARS = {
    1: {
      number: 1,
      name: 'Nhất Bạch Tham Lang Tinh',
      shortName: 'Nhất Bạch',
      alias: 'Văn Xương tinh',
      palace: 'Khảm',
      element: 'Thủy',
      colors: 'Đen, lam, trắng',
      represents: 'Chủ về trung nam, trung niên nam giới, thận, tai, trí tuệ, âm bộ, hệ tiết niệu.',
      good: 'Vượng đinh vượng tài, gia đạo khỏe mạnh, sự nghiệp thăng tiến, danh tiếng vang xa, sinh con trai thông minh tuấn tú.',
      bad: 'Tổn đinh phá tài, dễ gặp tai họa tửu sắc, bệnh liên quan thủy, như thận, lụt, dâm loạn, trúng độc.'
    },
    2: {
      number: 2,
      name: 'Nhị Hắc Cự Môn Tinh',
      shortName: 'Nhị Hắc',
      alias: 'Bệnh phù tinh',
      palace: 'Khôn',
      element: 'Thổ',
      colors: 'Vàng',
      represents: 'Chủ về mẫu thân, nặng nề, tỳ vị, bụng, da, xe cộ, trâu bò, cơ quan sinh dục nữ.',
      good: 'Gia nghiệp hưng vượng, tài vận hanh thông, nữ giới làm chủ.',
      bad: 'Phá tài, tai nạn xe cộ, dễ gặp tai họa do nữ giới, như sản nạn, bệnh bụng, tai họa sắc dục.'
    },
    3: {
      number: 3,
      name: 'Tam Bích Lộc Tồn Tinh',
      shortName: 'Tam Bích',
      alias: 'Xuy Vưu',
      palace: 'Chấn',
      element: 'Mộc',
      colors: 'Xanh lục',
      represents: 'Chủ về trưởng nam, cây cối, gậy gộc, hoa cỏ, tay chân, dây thần kinh não.',
      good: 'Hưng gia lập nghiệp, công thành danh toại.',
      bad: 'Gây họa sinh phiền, thường gặp quan tụng, khẩu thiệt, bệnh tật tay chân.'
    },
    4: {
      number: 4,
      name: 'Tứ Lục Văn Khúc Tinh',
      shortName: 'Tứ Lục',
      alias: 'Văn Khúc tinh',
      palace: 'Tốn',
      element: 'Mộc',
      colors: 'Xanh biếc',
      represents: 'Chủ về trưởng nữ, mông, cầu, gió, phóng túng, đa tình, thần kinh não, tư duy nhanh nhạy, cây cỏ.',
      good: 'Xuất hiện văn nhân nghệ sĩ, học hành thi cử thuận lợi, có hy vọng công danh.',
      bad: 'Dâm loạn, bệnh mông, thần kinh rối loạn.'
    },
    5: {
      number: 5,
      name: 'Ngũ Hoàng Liêm Trinh Tinh',
      shortName: 'Ngũ Hoàng',
      alias: 'Chính Quan / Ngũ Hoàng',
      palace: 'Trung',
      element: 'Thổ',
      colors: 'Vàng',
      represents: 'Chủ về Hoàng đế, đại quý nhân, ung thư.',
      good: 'Vượng đinh vượng tài, sự nghiệp hanh thông, phất lên nhanh chóng.',
      bad: 'Tổn đinh phá tài, tai nạn xe cộ, ung thư.'
    },
    6: {
      number: 6,
      name: 'Lục Bạch Vũ Khúc Tinh',
      shortName: 'Lục Bạch',
      alias: 'Vũ Khúc tinh',
      palace: 'Càn',
      element: 'Kim',
      colors: 'Trắng',
      represents: 'Chủ về phụ thân, trời, ngựa, xe, đầu, chân, cơ quan sinh dục nam, lãnh đạo.',
      good: 'Được thăng chức phát tài, quý nhân phù trợ.',
      bad: 'Quan tai, xe cộ, ngục tù, bị thương do kim loại.'
    },
    7: {
      number: 7,
      name: 'Thất Xích Phá Quân Tinh',
      shortName: 'Thất Xích',
      alias: 'Đạo Tặc Tinh',
      palace: 'Đoài',
      element: 'Kim',
      colors: 'Trắng',
      represents: 'Chủ về thiếu nữ, miệng, phổi, dâm loạn, tai nạn xe cộ, khẩu thiệt quan phi.',
      good: 'Có lợi cho quân nhân, có thể mở rộng sáng tạo, phát minh.',
      bad: 'Tổn đinh phá tài, dâm loạn, quan phi, tai nạn xe, bệnh tình dục, trộm cắp.'
    },
    8: {
      number: 8,
      name: 'Bát Bạch Tả Phụ Tinh',
      shortName: 'Bát Bạch',
      alias: 'Tả Phụ tinh',
      palace: 'Cấn',
      element: 'Thổ',
      colors: 'Trắng, vàng',
      represents: 'Chủ về thiếu nam, chân, núi cao, trung hậu, thắng gấp.',
      good: 'Hòa thuận, phú quý, không tranh đấu, quan hệ xã hội tốt, trí tuệ cao.',
      bad: 'Bệnh gân cốt, đau chân, té ngã, tai nạn xe cộ.'
    },
    9: {
      number: 9,
      name: 'Cửu Tử Hữu Bật Tinh',
      shortName: 'Cửu Tử',
      alias: 'Hữu Bật tinh',
      palace: 'Ly',
      element: 'Hỏa',
      colors: 'Đỏ tía, đỏ sẫm',
      represents: 'Chủ về trung nữ, máu, nhiệt, tim, huyết quang chi tai, tai nạn xe, niềm vui, dâm loạn, văn hóa.',
      good: 'Vượng đinh vượng tài, phát tài nhanh, kinh doanh thịnh vượng, văn tài xuất chúng, thi đỗ hiển đạt.',
      bad: 'Hỏa hoạn, tai nạn máu me, tim mạch, thổ huyết, dâm loạn, tai nạn xe.'
    }
  };

  const SAME_STAR_ENTRY = {
    summary: 'Hai sao cùng loại kết hợp, nếu vượng tài thì khó vượng đinh, nếu vượng đinh thì khó vượng tài. Song tinh đáo hướng thì nên có thủy ngoài sa, Song tinh đáo tọa thì nên có sa ngoài thủy.',
    quotes: [
      '《Huyền Không Bí Chỉ》 nói: "Cát hung cùng hiện, con nuôi thay con đẻ."',
      '《Ái Tinh Linh Nghiệm Kinh》 nói: "Đinh tài đồng hội, cát hung cùng đến."',
      'Lại nói: "Lên núi ắt phá tài, xuống nước ắt tổn đinh."'
    ],
    polarity: 'mixed'
  };

  const PAIR_COMBINATIONS = {
    '11': SAME_STAR_ENTRY,
    '22': SAME_STAR_ENTRY,
    '33': SAME_STAR_ENTRY,
    '44': SAME_STAR_ENTRY,
    '55': SAME_STAR_ENTRY,
    '66': SAME_STAR_ENTRY,
    '77': SAME_STAR_ENTRY,
    '88': SAME_STAR_ENTRY,
    '99': SAME_STAR_ENTRY,

    '12': {
      summary: 'Chủ tổn hại trung nam, dễ sinh bệnh tích nước trong bụng, nữ chủ gia đình, gia đạo suy bại.',
      quotes: [
        '《Huyền Cơ Phú》 nói: "Nước từ Khảm chảy về Khôn, Mại Thần thường bị nhục bởi đàn bà hèn."',
        '《Huyền Không Bí Chỉ》 nói: "Bụng đầy nước mà trương phình."',
        '《Ái Tinh Linh Nghiệm Kinh》 nói: "Tham Lang đen – bụng nước, phụ nữ chủ gia."',
        '《Ái Tinh Kỳ Nghiệm Kinh》 nói: "Nhị Nhất giao nhau đại bất lợi, trung nam tuyệt tích chẳng hồi hương."'
      ],
      polarity: 'hung'
    },
    '13': {
      summary: 'Chủ văn quý, hiển đạt, có người học hành đỗ đạt, địa vị cao sang.',
      quotes: [
        '《Huyền Cơ Phú》 nói: "Chấn với Khảm đột ngột tương giao."',
        'Lại nói: "Mộc nhập Khảm cung, Phượng Trì thân quý."'
      ],
      polarity: 'cat'
    },
    '14': {
      summary: 'Chủ văn xương hiển đạt, có người thi đỗ công danh, nổi tiếng khoa bảng, phú quý vinh hiển, dễ có quý nhân tương trợ và đạt thành tựu lớn về học hành, thi cử.',
      quotes: [
        '《Huyền Cơ Phú》 nói: "Mộc nhập Khảm cung, Phượng Trì thân quý."',
        'Lại nói: "Danh vang khoa cử, Tham Lang ở Tốn cung."',
        '《Tử Bạch Quyết》 nói: "Tứ Nhất đồng cung, chắc chắn phát khoa cử hiển đạt."',
        '《Huyền Không Bí Chỉ》 nói: "Xe ngựa tiến vào cửa Bắc, thường nghe sắc chiếu ngự ban."',
        '《Ái Tinh Kỳ Nghiệm Kinh》 nói: "Giếng trợ văn phong khoa cử."'
      ],
      polarity: 'cat'
    },
    '15': {
      summary: 'Chủ dễ mắc bệnh ở âm bộ, nổi mụn nhọt hoặc ung độc do khí âm thịnh, dễ có tai họa cho phụ nữ trong nhà, đặc biệt là vào các năm Tý Quý.',
      quotes: [
        '《Phi Tinh Phú》 nói: "Tử Quý tuế, Liêm Trinh phi lai, âm xứ sinh sang."'
      ],
      polarity: 'hung'
    },
    '16': {
      summary: 'Có thiên hướng đào hoa, thích tửu sắc, nhưng nếu vận tốt thì có lợi cho học hành, thi cử, đỗ đạt quan lộc.',
      quotes: [
        '《Huyền Không Bí Chỉ》 nói: "Kim thủy đa tình, tham hoa luyến tửu."',
        '《Ái Tinh Kỳ Nghiệm Kinh》 nói: "Nên lợi cho học hành và con đường công danh."'
      ],
      polarity: 'mixed'
    },
    '17': {
      summary: 'Đề phòng dâm loạn, thị phi, dễ gặp chuyện tù tội, kiện tụng, nạn đào hoa xấu nếu không biết tiết chế.',
      quotes: [
        '《Huyền Không Bí Chỉ》 nói: "Kim thủy đa tình, tham hoa luyến tửu."',
        'Lại nói: "Gà giao chuột mà nghiêng đổ, tất phạm tù tội."'
      ],
      polarity: 'hung'
    },
    '18': {
      summary: 'Gặp thời vận tốt vẫn dễ tổn đinh, tai họa về nước, bệnh thận, bị trượt ngã từ nơi cao. Một Bát giao hội chủ hung, cần đặc biệt cẩn thận.',
      quotes: [
        '《Ái Tinh Linh Nghiệm Kinh》 nói: "Nhất bát tương phùng, đương vận diệc chủ tổn đinh, nịch thủy, thận khuy."'
      ],
      polarity: 'hung'
    },
    '19': {
      summary: 'Dễ phát sinh bệnh thần kinh, rối loạn tinh thần, nếu hợp vận thì sinh nhiều con trai, giàu có vượt bậc. Tuy nhiên khó kết duyên, ít cơ hội thành hôn, đời sống tình cảm bất ổn.',
      quotes: [
        '《Phi Tinh Phú》 nói: "Hỏa ám nhi thần chí nan thanh."',
        '《Huyền Không Bí Chỉ》 nói: "Nam Ly Bắc Khảm, vị cực trung ương."',
        'Lại nói: "Bính Nhâm hội Tý Quý, hỷ sản đa nam; Thiên Thị hợp Bính Khôn, phú khả địch vi."',
        'Lại nói: "Ít mối nhân duyên tác hợp, gửi mệnh ở nam bắc nhân gia."'
      ],
      polarity: 'mixed'
    },
    '23': {
      summary: 'Chủ tai nạn xe cộ, bệnh tỳ vị, dễ gặp kiện tụng, con cháu bất hiếu, động khí lôi xung khắc gây họa lao ngục.',
      quotes: [
        '《Phi Tinh Phú》 nói: "Phục bích kham thân.", lại nói: "Dự nghĩ thực đình."',
        '《Ái Tinh Linh Nghiệm Kinh》 nói: "Lôi địa phòng xa tai, gia nhân tỳ vị nan cát. Đẩu Ngưu chủ quan phi, hậu đại tử nữ bất hiếu."',
        '《Huyền Không Bí Chỉ》 nói: "Lôi xuất địa nhi tương xung, định tao chất cốt."'
      ],
      polarity: 'hung'
    },
    '24': {
      summary: 'Gây bệnh tỳ vị, khí trường cứng nhắc, nhà có phụ nữ hỗn láo, bất hòa với mẹ chồng, dễ bị khi thị, công kích trong gia đình.',
      quotes: [
        '《Huyền Không Bí Chỉ》 nói: "Phong hành địa nhi cương trực nan đương, thất hữu khi cô chi phụ."',
        '《Huyền Cơ Phú》 nói: "Phong hành địa thượng, quyết định thương tỳ."'
      ],
      polarity: 'hung'
    },
    '25': {
      summary: 'Chủ tử vong, bệnh tật nghiêm trọng, sảy thai, vô sinh, dễ sinh quả phụ – quả phu, vợ chồng chia ly, âm khí nặng nề, phong thủy đại hung.',
      quotes: [
        '《Phi Tinh Phú》 nói: "Hắc hoàng hề nhượng tật kham thương."',
        '《Ái Tinh Linh Nghiệm Kinh》 nói: "Nhị ngũ giao gia, thất lệnh khả đoạn thương vong, nan nhậm, lưu sản."',
        '《Tử Bạch Quyết》 nói: "Hoàng ngộ hắc thời xuất quả phụ, hắc phùng hoàng chí xuất quả phu."'
      ],
      polarity: 'hung'
    },
    '26': {
      summary: 'Đang cập nhật...',
      quotes: [],
      polarity: 'pending',
      isPending: true
    },
    '27': {
      summary: 'Gây bệnh về tiêu hóa, tiêu chảy, rối loạn ruột, chủ tai nạn xe cộ, tình cảm phóng túng, dâm dục.',
      quotes: [
        '《Phi Tinh Phú》 nói: "Lâm vân tiết lỵ."'
      ],
      polarity: 'hung'
    },
    '28': {
      summary: 'Gặp vận tốt thì đại phú đại quý, nhiều điền sản, gặp vận xấu dễ tai nạn xe cộ, bệnh tỳ vị ruột.',
      quotes: [
        '《Huyền Cơ Phú》 nói: "Cự nhập Cấn Khôn, điền liên thiên mạch."'
      ],
      polarity: 'mixed'
    },
    '29': {
      summary: 'Chủ bệnh về mắt, rối loạn thần kinh, dễ sa ngã vào tình dục, tình cảm rối loạn.',
      quotes: [
        '《Huyền Cơ Phú》 nói: "Ly vị tuấn nham nhi tổn mục."'
      ],
      polarity: 'hung'
    },
    '34': {
      summary: 'Dễ tranh chấp, cãi vã, xô xát, gặp kiện tụng, quan phi.',
      quotes: [
        '《Phi Tinh Phú》 nói: "Đồng lai Chấn Tốn, muội sự vô thường."',
        '《Ái Tinh Kỳ Nghiệm Kinh》 nói: "Tỷ hòa vi đả đấu."'
      ],
      polarity: 'hung'
    },
    '35': {
      summary: 'Chủ kiện tụng, bị làm nhục, hại vì tiền bạc, bệnh tật về chân tay hoặc thần kinh, phong thủy không nên động đến tài vị.',
      quotes: [
        '《Huyền Không Bí Chỉ》 nói: "Ngã khắc bỉ nhi tao kỳ nhục, nhân tài bạch nhi táng thân."'
      ],
      polarity: 'hung'
    },
    '36': {
      summary: 'Gãy chân trên đường lớn, đầu dễ bị tổn thương, nam mệnh gặp khắc chế tang thương vì vợ mất.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Tráng đồ vẩn túc.” Lại viết: “Đầu hưởng hề lục tam.”',
        '《Huyền Cơ Phú》 viết: “Mộc gặp Tuất triều, Trang Sinh khó tránh tiếng trống gõ bên mộ.”'
      ],
      polarity: 'hung'
    },
    '37': {
      summary: 'Gia đình ly tán, thổ huyết, kiện tụng, đa tình lén lút, trộm cướp, hình phạt, tuy có phát nhưng nguy hiểm khó tránh.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Ất Tân hề gia thất phân ly.”',
        '《Huyền Không Bí Chỉ》 viết: “Trường Canh Khải Minh, bốn nước giao chiến.”',
        'Lại viết: “Mộc và Kim trái nhau, vong ân bội nghĩa.”',
        'Lại viết: “Nam nữ đa tình, không mai mối thì tư tình.”',
        'Lại viết: “Đoài vị Minh Đường phá Chấn, chủ họa thổ huyết.”',
        'Lại viết: “Giáp Canh hợp cục, văn thần kiêm võ tướng.”',
        '《Tử Bạch Quyết》 viết: “Ba bảy chồng chất, gặp cướp lại thêm tai họa kiện tụng.”'
      ],
      polarity: 'hung'
    },
    '38': {
      summary: 'Chủ kiện tụng, hại trẻ con, mất nhân đinh.',
      quotes: [
        '《Ái Tinh Kỳ Nghiệm Kinh》 viết: “Mão gặp Sửu, cẩn thận tổn thất trẻ nhỏ.”'
      ],
      polarity: 'hung'
    },
    '39': {
      summary: 'Phát tài phát danh, nếu vượng vận thì có thể phát nhanh, nhưng dễ mắc bệnh ở ngực, hông, nóng nảy, bệnh nhiệt.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Đòn ngang nhập Nam Ly, sảnh đường sáng rực lại.”',
        '《Huyền Cơ Phú》 viết: “Chấn Dương sinh Hỏa, sấm sét khơi Hỏa càng sáng.”',
        '《Phi Tinh Phú》 viết: “Ngực đau nơi bốn năm.”'
      ],
      polarity: 'mixed'
    },
    '45': {
      summary: 'Đang cập nhật...',
      quotes: [],
      polarity: 'pending',
      isPending: true
    },
    '46': {
      summary: 'Cực khổ, vất vả, dễ u uất trầm cảm, thậm chí tự sát.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Tiểu súc sai dịch lao khổ.”',
        '《Ái Tinh Kỳ Nghiệm Kinh》 viết: “Nhảy lầu tự tìm cái chết, nhất định Càn Mộc ứng hung.”'
      ],
      polarity: 'hung'
    },
    '47': {
      summary: 'Vợ chồng cãi vã, khí huyết trì trệ, sức khỏe không tốt.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Thìn Dậu hề vợ chồng bất hòa.”',
        'Lại viết: “Gió ngăn trở, khí huyết bất lợi.”'
      ],
      polarity: 'hung'
    },
    '48': {
      summary: 'Tổn hại thiếu nữ, trẻ con dễ bị tai nạn, học hành không lợi, thần kinh yếu.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Núi gió gặp nhau, đá vôi mù mịt.”',
        '《Ái Tinh Linh Nghiệm Kinh》 viết: “Văn Khúc gặp Tả Phụ, thiếu nữ nhất định xấu hổ mà chết.”',
        '《Tử Bạch Quyết》 viết: “Tứ Lục là sao Văn Xương, nhưng gặp Bát sẽ hại trẻ nhỏ.”'
      ],
      polarity: 'hung'
    },
    '49': {
      summary: 'Dễ có dâm loạn, thị phi, tổn thương hông, đau đầu, nóng ruột, khó yên nhà.',
      quotes: [
        '《Huyền Cơ Phú》 viết: “Tốn Âm hợp Ly, gió tan Hỏa dễ tắt.”',
        '《Ái Tinh Kỳ Nghiệm Kinh》 viết: “Tứ Cửu hợp hóa thành Kim, cần đề phòng dâm loạn thị phi.”',
        'Lại viết: “Ngọ gặp Thìn, cần phòng thương tổn ở hông.”'
      ],
      polarity: 'hung'
    },
    '56': {
      summary: 'Đầu dễ bị thương tổn, tai nạn vùng đầu, trí tuệ hoặc tinh thần không ổn định.',
      quotes: [
        '《Ái Tinh Kỳ Nghiệm Kinh》 viết: “Mậu Kỷ đến Càn cung, đầu nhiều không cát.”'
      ],
      polarity: 'hung'
    },
    '57': {
      summary: 'Dễ bị bệnh họng, viêm thanh quản, hoặc mắc các chứng khó nói.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Năm Dậu Tân, Mậu Kỷ kéo đến, họng có bệnh.”'
      ],
      polarity: 'hung'
    },
    '58': {
      summary: 'Chân dễ bị thương tật, mắc bệnh mãn tính hoặc gặp tai nạn xe cộ liên quan đến chi dưới.',
      quotes: [
        '《Ái Tinh Kỳ Nghiệm Kinh》 viết: “Tả Phụ gặp Liêm Trinh, chân có bệnh.”'
      ],
      polarity: 'hung'
    },
    '59': {
      summary: 'Dễ có người bệnh nặng trong nhà, thậm chí gặp tai họa do trúng độc, tự tử, hoặc nạn huyết quang.',
      quotes: [
        '《Ái Tinh Linh Nghiệm Kinh》 viết: “Trạch phạm Tử Hoàng, tất có bệnh tật, phục độc chi hung vận.”'
      ],
      polarity: 'hung'
    },
    '67': {
      summary: 'Dễ gặp tai nạn nghiêm trọng, liên quan đến xe cộ hoặc bị kiện tụng, xô xát, tổn hại đến danh dự hoặc tự do.',
      quotes: [
        '《Ái Tinh Linh Nghiệm Kinh》 viết: “Bàn gặp giao kiếm, ắt gặp tai họa xe cộ, quan phi chi hung tai” Lại viết: “Càn vị là thiên môn, Phá Quân bay đến phải phòng tai nạn xe cộ.”'
      ],
      polarity: 'hung'
    },
    '68': {
      summary: 'Có danh vọng, nhưng chủ về cô độc, khó có con, nếu không khắc chế tốt dễ xuất hiện hiện tượng đoản mệnh hoặc vô hậu.',
      quotes: [
        '《Huyền Cơ Phú》 viết: “Kim cư Cấn vị, Phủ đen cầu danh” Lại viết: “Nếu Cấn phối Thuần Dương, góa phu há có điềm sinh con?”',
        '《Tử Bạch Quyết》 viết: “Sáu tám võ khoa phát ngón chân, tám sáu mưu sĩ tham quân.”'
      ],
      polarity: 'mixed'
    },
    '69': {
      summary: 'Dễ mắc bệnh đầu, thổ huyết, tính tình bất hiếu, ngông cuồng, bạo lực, trong nhà có hiện tượng con cái cãi cha mẹ, nam mệnh huyết áp cao hoặc đột quỵ.',
      quotes: [
        '《Ái Tinh Linh Nghiệm Kinh》 viết: “Lửa đốt trời, đầu có bệnh.”',
        '《Huyền Không Bí Chỉ》 viết: “Lửa đốt trời mà Trương Môn tương đấu, nhà sinh con chửi cha.”',
        '《Phi Tinh Phú》 viết: “Đồng Nhân xe ngựa phi như bay.”',
        '《Huyền Cơ Phú》 viết: “Lửa đốt thiên môn, ắt sẽ thổ huyết.”',
        '《Tử Bạch Quyết》 viết: “Cửu Tử tuy chủ hỉ khí, nhưng Lục hội với Cửu thì trưởng nam bị huyết chứng.”'
      ],
      polarity: 'hung'
    },
    '78': {
      summary: 'Chủ về ngoại tình, tình cảm vụng trộm, quan hệ lén lút, dễ sinh hôn nhân bất chính.',
      quotes: [
        '《Huyền Cơ Phú》 viết: “Đầm núi là Hàm, thiếu nam tình nghiêng về thiếu nữ.”',
        '《Ái Tinh Kỳ Nghiệm Kinh》 viết: “Thiếu nam thiếu nữ, không môi giới cũng tự định hôn ước.”'
      ],
      polarity: 'hung'
    },
    '79': {
      summary: 'Dễ gặp tai họa do tửu sắc, đào hoa, tai nạn tài chính do hưởng thụ, phóng đãng, nữ sắc hại thân.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Đỏ tím mà sinh tai họa không ít.”',
        '《Huyền Không Bí Chỉ》 viết: “Ngọ Dậu gặp nhau thì giang nguyên hoa tửu.”',
        '《Tử Bạch Quyết》 viết: “Cửu Thất hợp bánh xe, thường chiêu tai họa từ hồi lộc.”'
      ],
      polarity: 'hung'
    },
    '89': {
      summary: 'Có thể lên chức, đạt danh vọng, nhưng nếu bố cục sai lệch thì chủ cứng đầu, mê muội, khó cải thiện vận mệnh.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Lửa gặp đất thì sinh ngu dốt ngoan cố.”',
        '《Huyền Cơ Phú》 viết: “Phụ lâm Bính Đinh, vị liệt triều ban.”'
      ],
      polarity: 'mixed'
    }
  };

  const TRIPLE_COMBINATIONS = [
    {
      code: '137',
      stars: [1, 3, 7],
      polarity: 'hung',
      summary: 'Chủ tổn hại góc nhà, dễ gặp tai nạn bất ngờ, sụp đổ kiến trúc, hoặc hư hao kết cấu nhà ở do ngoại lực.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Nhâm Giáp xếp Canh, rồng lạ đâm sập góc nhà.”'
      ]
    },
    {
      code: '146',
      stars: [1, 4, 6],
      polarity: 'hung',
      summary: 'Chủ tai ương trầm trọng, dễ gặp tai nạn nghẹt thở, tự sát, hoặc cái chết bất thường trong phòng kín.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Thuần Cung thủy lộ vướng Càn, có tai ương treo cổ.”'
      ]
    },
    {
      code: '166',
      stars: [1, 6, 6],
      polarity: 'cat',
      summary: 'Chủ dòng họ hiển đạt, nhiều đời có người thi đỗ, thành danh khoa bảng, văn tài hưng vượng.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Hư liên Khuê Bích, mở ra tám đời văn chương.”'
      ]
    },
    {
      code: '168',
      stars: [1, 6, 8],
      polarity: 'cat',
      summary: 'Chủ có điền sản, tài sản tích tụ, ruộng đất sinh lợi, đời sống giàu có an cư.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Thổ khắc thủy lại sinh kim, tự chủ ruộng vườn giàu có.”'
      ]
    },
    {
      code: '169',
      stars: [1, 6, 9],
      polarity: 'cat',
      summary: 'Chủ trường thọ, được quý nhân phù trợ, giàu sang vinh hiển, sống lâu phúc hậu.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Nhâm Bính triều Càn, quý nhân mà thọ đến tuổi xưa nay hiếm.”'
      ]
    },
    {
      code: '178',
      stars: [1, 7, 8],
      polarity: 'cat',
      summary: 'Chủ tài sản dồi dào, của cải sung túc, buôn bán phát tài, gia đạo hưng thịnh.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Dạ dày vào Đẩu Ngưu, tích tụ ngàn hòm châu báu.”'
      ]
    },
    {
      code: '248',
      stars: [2, 4, 8],
      polarity: 'hung',
      summary: 'Chủ tai nạn bất ngờ, gia đạo gặp nạn, dễ phát sinh bệnh tật do gió, như đau đầu, thần kinh, hoặc thương tổn phần trên cơ thể.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Dần Thân đụng Tỵ, từng nghe hổ phun nước bọt vào người nhà.”',
        '《Huyền Không Bí Chỉ》 viết: “Núi đất gió thổi, lại sinh bệnh do phong tà.”'
      ]
    },
    {
      code: '345',
      stars: [3, 4, 5],
      polarity: 'hung',
      summary: 'Chủ dịch bệnh lan tràn, nhà nghèo gặp họa, dễ bị khí tà, phong ma nhập thể, sinh bệnh tật, khó trị, gia đạo lao đao.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Hàn hộ gặp ôn dịch, là do ba sao Liêm chèn giữa sao Lục.” Lại viết: “Lục xanh phong ma, chốn khác Liêm Trinh chớ gặp.”'
      ]
    },
    {
      code: '369',
      stars: [3, 6, 9],
      polarity: 'hung',
      summary: 'Chủ xe cộ tổn hại, tai nạn giao thông, hỏa hoạn, hoặc đụng xe, máu huyết chảy đổ.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Hỏa khắc Kim lại hóa Mộc, thường gặp tai họa cháy nhà.”'
      ]
    },
    {
      code: '479',
      stars: [4, 7, 9],
      polarity: 'hung',
      summary: 'Chủ xe cộ tổn hại, tai nạn giao thông, hỏa hoạn, hoặc đụng xe, máu huyết chảy đổ.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Hỏa khắc Kim lại hóa Mộc, thường gặp tai họa cháy nhà.”'
      ]
    },
    {
      code: '579',
      stars: [5, 7, 9],
      polarity: 'hung',
      summary: 'Chủ bệnh lây truyền, bệnh đường tình dục, nhiễm độc, trúng gió độc, hoặc gặp họa vì sắc dục, mất tiền vì đàn bà.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Thanh lâu lây bệnh, chỉ vì Thất Bích gặp Hoàng.” Lại viết: “Tử Hoàng là độc dược, vào cung Đoài không nên nếm.”'
      ]
    },
    {
      code: '927',
      stars: [2, 7, 9],
      polarity: 'cat',
      summary: 'Chủ phát đạt nhanh chóng, công danh hanh thông, lên cao như diều gặp gió, thành tựu hiển hách.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Hỏa diệu liên châu tương trị, đường lên mây tự do tiêu dao.”'
      ]
    }
  ];

  const MULTI_COMBINATIONS = [
    {
      code: '2479',
      stars: [2, 4, 7, 9],
      polarity: 'hung',
      summary: 'Chủ dâm loạn, tà khí vây quanh, gặp chuyện thị phi vì nữ sắc, cuộc sống ảo tưởng, vui mà không thực, dễ sinh bệnh, tình duyên trắc trở.',
      quotes: [
        '《Phi Tinh Phú》 viết: “Phải biết Tứ là loạn, Nhất là dâm, kẻ dâm loạn cần giúp để quy chính.”',
        '《Huyền Không Bí Chỉ》 viết: “Âm thần đầy đất thành bầy, vui vẻ chốn hồng trần cũng chỉ là hư ảo.”'
      ]
    },
    {
      code: '2689',
      stars: [2, 6, 8, 9],
      polarity: 'cat',
      summary: 'Chủ tài lộc đại phát, tiền bạc dồi dào, nếu giao hội với Cửu Tử thì đào hoa vận, phúc duyên đều tốt, dễ thịnh vượng toàn gia.',
      quotes: [
        '《Tử Bạch Quyết》 viết: “Nhị Hắc bay vào Càn, gặp Bát Bạch thì tài vận đại vượng, gặp Cửu Tử thì đời sống tình cảm liên miên tốt đẹp.”'
      ]
    },
    {
      code: '137, 372',
      stars: [2, 3, 7],
      altStars: [1, 3, 7],
      polarity: 'cat',
      summary: 'Chủ thêm người, nhiều con cháu, ăn uống sung túc, thịnh vượng nhân khẩu và thực lộc, gia đình an hòa.',
      quotes: [
        '《Tử Bạch Quyết》 viết: “Tam Bích lâm Canh, gặp Nhất Bạch thì nhân đinh liên tục tăng thêm, kết hợp với Nhị Hắc thì thực lộc dồi dào.”'
      ]
    },
    {
      code: '6728',
      stars: [2, 6, 7, 8],
      polarity: 'cat',
      summary: 'Chủ phú quý hiển vinh, tài sản bền vững, giàu có như Đào Chu Công, vận thế vững vàng do Kim gặp Thổ sinh vượng, rất thuận lợi đường công danh tài lộc.',
      quotes: [
        '《Huyền Không Bí Chỉ》 viết: “Giàu sánh Đào Chu, chính là Kim cứng gặp Thổ mà thành.”'
      ]
    }
  ];

  const POLARITY_META = {
    cat: { label: 'Cát', badgeClass: 'sc-polarity-cat' },
    hung: { label: 'Hung', badgeClass: 'sc-polarity-hung' },
    mixed: { label: 'Cát Hung Đan Xen', badgeClass: 'sc-polarity-mixed' },
    pending: { label: 'Đang cập nhật', badgeClass: 'sc-polarity-pending' }
  };

  function getPairKey(starA, starB) {
    const a = Number(starA);
    const b = Number(starB);
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    return `${min}${max}`;
  }

  function getPairCombination(son, huong) {
    const a = Number(son);
    const b = Number(huong);
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    const key = `${min}${max}`;
    const entry = PAIR_COMBINATIONS[key] || {
      summary: 'Đang cập nhật...',
      quotes: [],
      polarity: 'pending',
      isPending: true
    };

    return {
      key,
      displayPair: `${min}-${max}`,
      son: a,
      huong: b,
      sonStarInfo: SINGLE_STARS[a] || null,
      huongStarInfo: SINGLE_STARS[b] || null,
      summary: entry.summary,
      quotes: entry.quotes || [],
      polarity: entry.polarity || 'pending',
      polarityLabel: (POLARITY_META[entry.polarity] || POLARITY_META.pending).label,
      polarityClass: (POLARITY_META[entry.polarity] || POLARITY_META.pending).badgeClass,
      isPending: Boolean(entry.isPending)
    };
  }

  function findTripleMatch(son, huong, van) {
    const sorted = [Number(son), Number(huong), Number(van)].sort((x, y) => x - y);
    for (const item of TRIPLE_COMBINATIONS) {
      if (
        item.stars[0] === sorted[0] &&
        item.stars[1] === sorted[1] &&
        item.stars[2] === sorted[2]
      ) {
        return {
          ...item,
          polarityLabel: (POLARITY_META[item.polarity] || POLARITY_META.mixed).label,
          polarityClass: (POLARITY_META[item.polarity] || POLARITY_META.mixed).badgeClass
        };
      }
    }
    return null;
  }

  function findMultiMatches(palData, hasStatic137Triple) {
    if (!palData) return [];
    const layers = [
      { label: 'Sơn', star: palData.son },
      { label: 'Hướng', star: palData.huong },
      { label: 'Vận', star: palData.van }
    ];
    if (palData.nien) layers.push({ label: 'Niên', star: palData.nien });
    if (palData.nguyet) layers.push({ label: 'Nguyệt', star: palData.nguyet });

    const starSet = new Set(layers.map(l => Number(l.star)));
    const matches = [];

    for (const item of MULTI_COMBINATIONS) {
      let matchedStars = null;
      let displayCode = item.code;

      const hasPrimary = item.stars.every(s => starSet.has(s));
      const hasAlt = item.altStars ? item.altStars.every(s => starSet.has(s)) : false;

      if (item.altStars) {
        if (hasPrimary && hasAlt) {
          matchedStars = [1, 2, 3, 7];
          displayCode = '137, 372';
        } else if (hasPrimary) {
          matchedStars = item.stars;
          displayCode = '372';
        } else if (hasAlt && !hasStatic137Triple) {
          // Only trigger 137 here when Niên/Nguyệt brings it in (avoid duplicating static Tam tinh 137)
          matchedStars = item.altStars;
          displayCode = '137';
        }
      } else if (hasPrimary) {
        matchedStars = item.stars;
      }

      if (matchedStars) {
        const contributingLayers = layers
          .filter(l => matchedStars.includes(Number(l.star)))
          .map(l => `${l.label} ${l.star}`);
        matches.push({
          ...item,
          displayCode,
          matchedStars,
          sources: contributingLayers,
          polarityLabel: (POLARITY_META[item.polarity] || POLARITY_META.mixed).label,
          polarityClass: (POLARITY_META[item.polarity] || POLARITY_META.mixed).badgeClass
        });
      }
    }

    return matches;
  }

  function analyzeChart(result) {
    if (!result || !result.palaces) return null;

    const facingPalace = result.facingMountain ? result.facingMountain.palace : null;
    const sittingPalace = result.sittingMountain ? result.sittingMountain.palace : null;

    // Order outer palaces clockwise starting from facingPalace, then Trung Cung (5) at the end
    const ring = [9, 2, 7, 6, 1, 8, 3, 4];
    let orderedOuter = ring;
    if (facingPalace && facingPalace !== 5) {
      const idx = ring.indexOf(facingPalace);
      if (idx !== -1) {
        orderedOuter = ring.slice(idx).concat(ring.slice(0, idx));
      }
    }
    const allOrder = [...orderedOuter, 5];

    const counts = {
      total: 9,
      cat: 0,
      hung: 0,
      mixed: 0,
      pending: 0,
      triples: 0,
      multis: 0
    };

    const byPalace = {};
    for (const p of allOrder) {
      const pal = result.palaces[p];
      if (!pal) continue;

      const pair = getPairCombination(pal.son, pal.huong);
      const triple = findTripleMatch(pal.son, pal.huong, pal.van);
      const hasStatic137Triple = Boolean(triple && triple.code === '137');
      const multis = findMultiMatches(pal, hasStatic137Triple);

      if (pair.polarity === 'cat') counts.cat++;
      else if (pair.polarity === 'hung') counts.hung++;
      else if (pair.polarity === 'mixed') counts.mixed++;
      else counts.pending++;

      if (triple) counts.triples++;
      if (multis.length > 0) counts.multis += multis.length;

      let role = null;
      let roleLabel = '';
      let mountainLabel = '';
      if (p === facingPalace) {
        role = 'HUONG';
        roleLabel = 'Cung Hướng';
        mountainLabel = result.facingMountain ? `Hướng ${result.facingMountain.name}` : '';
      } else if (p === sittingPalace) {
        role = 'TOA';
        roleLabel = 'Cung Tọa';
        mountainLabel = result.sittingMountain ? `Tọa ${result.sittingMountain.name}` : '';
      }

      byPalace[p] = {
        palace: p,
        palaceName: pal.palaceName,
        palaceDirection: pal.palaceDirection,
        son: pal.son,
        huong: pal.huong,
        van: pal.van,
        nien: pal.nien,
        nguyet: pal.nguyet,
        role,
        roleLabel,
        mountainLabel,
        pair,
        triple,
        multis
      };
    }

    const highlights = [];
    if (facingPalace && byPalace[facingPalace]) highlights.push(byPalace[facingPalace]);
    if (sittingPalace && sittingPalace !== facingPalace && byPalace[sittingPalace]) {
      highlights.push(byPalace[sittingPalace]);
    }

    const highlightSet = new Set(highlights.map(h => h.palace));
    const others = allOrder
      .filter(p => !highlightSet.has(p) && byPalace[p])
      .map(p => byPalace[p]);

    return {
      highlights,
      others,
      all: [...highlights, ...others],
      counts
    };
  }

  window.HKPTStarCombinations = {
    SINGLE_STARS,
    PAIR_COMBINATIONS,
    TRIPLE_COMBINATIONS,
    MULTI_COMBINATIONS,
    getPairKey,
    getPairCombination,
    findTripleMatch,
    findMultiMatches,
    analyzeChart
  };
})();
