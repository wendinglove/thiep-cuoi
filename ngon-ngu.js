/* Chuyển giao diện dành cho khách giữa tiếng Việt và tiếng Trung. */
(() => {
  'use strict';
  const STORE = 'wedding-lang';
  const zh = {
    'Tạm dừng thiệp và nhạc': '暂停请柬和音乐',
    'Chạy tiếp thiệp và nhạc': '继续播放请柬和音乐',
    'Xem lại thiệp và nhạc': '重新播放请柬和音乐',
    'Nhạc chưa phát được. Chạm đĩa nhạc để thử lại.': '无法播放音乐，请轻触唱片重试。',
    'Đã tạm dừng. Chạm đĩa nhạc để chạy tiếp.': '已暂停，轻触唱片继续播放。',
    'Trang bìa': '封面',
    'Lời mời': '邀请',
    'Đôi mình': '新人',
    'Lễ hai nhà': '婚礼安排',
    'Chuyện tình': '爱情故事',
    'Album cưới': '婚纱照',
    'Xác nhận': '出席回复',
    'Quà cưới': '新婚贺礼',
    'Cảm ơn': '致谢',
    'Địa chỉ gia đình': '家庭住址',
    'Bữa cơm thân mật': '温馨家宴',
    'Bữa cơm thân mật nhà trai': '男方家温馨家宴',
    'Bữa cơm thân mật nhà gái': '女方家温馨家宴',
    '20 tháng 11 năm Bính Ngọ (âm lịch)': '农历丙午年十一月二十',
    '19 tháng 11 năm Bính Ngọ (âm lịch)': '农历丙午年十一月十九',
    // Tên gọi & giá trị mặc định
    'Chú rể': '新郎',
    'Cô dâu': '新娘',
    'Tên chú rể': '新郎姓名',
    'Tên cô dâu': '新娘姓名',
    'Hai chúng mình': '新人',
    'Quý khách': '尊敬的来宾',
    'Thiệp cưới': '婚礼请柬',
    'Ngày chung đôi · Thiệp cưới': '喜结良缘 · 婚礼请柬',
    'Ngày sẽ được cập nhật': '日期待定',
    'Ngày giờ sẽ được cập nhật': '时间待定',
    'Ngày tổ chức sẽ được cập nhật': '婚礼日期待定',
    'Ngày cưới của hai chúng mình sẽ được cập nhật tại đây.': '我们的婚礼日期将在此更新。',
    'NGÀY CHÚNG MÌNH CHUNG ĐÔI': '我们结为夫妻的日子',
    'NGÀY HẠNH PHÚC': '幸福之日',
    'NGÀY HẠNH PHÚC ĐÃ ĐẾN': '幸福之日已经到来',
    'CHỜ ĐẾN NGÀY CHUNG ĐÔI': '期待我们的大喜之日',
    'Hẹn bạn trong ngày vui': '期待在喜日与您相见',
    'Tại nhà trai': '男方家',
    'Tại nhà gái': '女方家',
    'Địa chỉ sẽ được cập nhật.': '地址待更新。',
    'Lễ Thành Hôn': '男方婚礼',
    'Lễ Vu Quy': '女方婚礼',
    'Tiệc cưới': '婚宴',
    'Tiệc nhà trai': '男方婚宴',
    'Tiệc nhà gái': '女方婚宴',
    'hẹn bạn tại nhà trai': '恭候您光临男方家',
    'hẹn bạn tại nhà gái': '恭候您光临女方家',
    'Bố': '父亲',
    'Mẹ': '母亲',
    'lúc': '·',
    'Xem mã QR': '查看收款码',
    'Gửi lời chúc': '送上祝福',
    'Thêm lịch': '加入日程',
    'Chỉ đường': '导航',
    'SẼ THAM DỰ': '将出席',
    'HẸN DỊP KHÁC': '无法出席',
    'GỬI LỜI CHÚC': '送上祝福',
    'NGÀY': '天',
    'GIỜ': '时',
    'PHÚT': '分',
    'GIÂY': '秒',
    'Ngày cưới': '婚礼日',
    'T2': '一',
    'T3': '二',
    'T4': '三',
    'T5': '四',
    'T6': '五',
    'T7': '六',
    'CN': '日',
    '— ngày chúng mình chung đôi': '— 我们结为夫妻的日子',
    'Lịch tháng hiện tại · thêm ngày cưới để đánh dấu trên lịch.': '当前月份 · 添加婚礼日期以在日历中标记。',
    'Chọn ngày cưới để đánh dấu trên lịch.': '添加婚礼日期以在日历中标记。',
    // Nhạc
    'Bật nhạc': '播放音乐',
    'Tạm dừng': '暂停',
    'Đang mở…': '正在播放…',
    'Thử lại': '重试',
    'Đang mở Ngày về anh cưới em…': '正在播放《Ngày về anh cưới em》…',
    'Đang nghe Ngày về anh cưới em ♡': '正在聆听《Ngày về anh cưới em》♡',
    'Đang tải bản nhạc…': '正在加载音乐…',
    'Chạm vào thiệp để bản nhạc bắt đầu nhé.': '轻触请柬，音乐随即响起。',
    'Chạm Bật nhạc để nghe cùng chúng mình.': '轻触“播放音乐”，与我们一起聆听。',
    'Chưa tải được nhạc. Chạm Thử lại để nghe cùng chúng mình.': '音乐加载失败，请轻触“重试”。',
    'Đã tạm dừng. Bật nhạc khi bạn muốn nghe cùng chúng mình.': '已暂停。想听时再播放即可。',
    'Nhạc sẽ tự phát khi bạn chạm mở thiệp.': '轻触打开请柬后，音乐将自动播放。',
    'Tắt nhạc nền': '关闭背景音乐',
    'Hủy bật nhạc': '取消播放',
    'Bật nhạc nền': '播放背景音乐',
    'Nhạc cưới Việt ·': '越南婚礼音乐 ·',
    // Sổ lời chúc
    'SỔ LỜI CHÚC': '祝福留言簿',
    'Sổ lời chúc sẽ mở khi thiệp bắt đầu nhận phản hồi.': '请柬开始接收回复后，祝福留言簿即会开放。',
    'Thiệp chưa mở nhận phản hồi trực tuyến. Bạn vui lòng liên hệ cô dâu/chú rể để xác nhận.': '请柬暂未开放在线回复，请直接联系新人确认。',
    'Thiệp chưa mở nhận phản hồi trực tuyến.': '请柬暂未开放在线回复。',
    'Đang mở sổ lời chúc…': '正在打开留言簿…',
    'Tấm thiệp đang chờ lời chúc đầu tiên. Viết cho chúng mình đôi dòng nhé ♡': '请柬正在等待第一句祝福。\n给我们留几句话吧 ♡',
    'Chưa mở được sổ lời chúc. Bạn bấm ↻ để thử tải lại nhé.': '暂时无法打开留言簿。\n请点击 ↻ 重新加载。',
    'Đang gửi lời chúc…': '正在发送祝福…',
    'Đã lưu lời chúc và xác nhận của bạn. Cảm ơn bạn thật nhiều ♡': '您的回复与祝福已保存，衷心感谢 ♡',
    'Đã gửi và lưu lời chúc. Cảm ơn bạn ♡': '祝福已发送并保存，谢谢您 ♡',
    'Chưa xác nhận được lời chúc đã lưu. Bạn thử lại nhé.': '暂未确认祝福已保存，请重试。',
    'Chưa kết nối được. Lời chúc vẫn được giữ để bạn gửi lại.': '连接失败，祝福内容已保留，可稍后重发。',
    'Bạn viết thêm một lời chúc nhỏ nhé.': '请再写一句祝福吧。',
    'Cho chúng mình biết tên của bạn trước nhé.': '请先告诉我们您的姓名。',
    'Tên của bạn': '您的姓名',
    'Điền tên của bạn để gửi lời chúc': '填写姓名后即可发送祝福',
    'Gửi': '发送',
    'Đã sao chép số tài khoản.': '账号已复制。',
    'Bạn có thể chọn và sao chép số tài khoản hiển thị bên trên.': '您可以选中并复制上方显示的账号。',
    'Chưa tải được ảnh QR. Bạn thử lại sau nhé.': '收款码加载失败，请稍后再试。',
    'Gửi đến hai bạn một trái tim yêu thương ♡': '送给新人一颗爱心 ♡',
    'Ảnh cưới của hai bạn sẽ được bổ sung tại đây.': '婚纱照将在此补充。',
    // Lời chúc / lỗi gửi
    'Thông tin chưa hợp lệ. Bạn kiểm tra tên và lời chúc nhé.': '信息无效，请检查姓名和祝福内容。',
    'Bạn vừa gửi một lời chúc. Chờ khoảng 15 giây rồi gửi tiếp nhé.': '您刚刚发送过，请约 15 秒后再试。',
    'Sổ lời chúc đang bận. Bạn thử lại sau một chút nhé.': '留言簿正忙，请稍后再试。',
    'Chưa ghi được vào sổ lời chúc. Bạn thử lại nhé.': '暂时无法写入留言簿，请重试。',
    'Chưa mở được sổ lời chúc. Bạn thử lại nhé.': '暂时无法打开留言簿，请重试。',
    'Sổ lời chúc tạm dừng nhận thêm. Bạn vui lòng liên hệ cô dâu/chú rể.': '留言簿暂不接受新的留言，请联系新人。',
    'Chưa kết nối được sổ lời chúc. Bạn thử lại nhé.': '无法连接留言簿，请重试。',
    'Sổ lời chúc trả về dữ liệu chưa hợp lệ.': '留言簿返回的数据无效。',
    'Chưa lưu được lời chúc. Bạn thử lại nhé.': '祝福未能保存，请重试。',
    'Chưa xác nhận được phản hồi đã lưu. Nội dung vẫn được giữ; bạn bấm gửi lại để kiểm tra, cùng mã phản hồi sẽ không tạo bản trùng.': '暂未确认回复已保存；内容已保留，点击重发即可检查，相同编号不会重复记录。',
    // Giao diện tĩnh
    'Chạm để mở thiệp': '轻触开启请柬',
    'Một lời mời nhỏ, dành riêng cho bạn.': '一份小小的邀请，只为您而写。',
    'TRIỂN LÃM TÌNH YÊU': '爱情展览',
    'ẢNH TRANG TRÍ MINH HỌA': '装饰示意图',
    'Lời mời dành riêng cho bạn': '专属于您的邀请',
    'Nhận tấm vé nhỏ, bật một bản nhạc dịu dàng.': '收下这张小小的入场券，听一首温柔的歌。',
    'Và cùng bước vào câu chuyện của hai chúng mình.': '一起走进我们两个人的故事。',
    'TRÂN TRỌNG KÍNH MỜI': '诚挚敬邀',
    'Đến chung vui cùng': '与',
    '. Có bạn trong ngày đặc biệt này, niềm hạnh phúc của chúng mình sẽ thêm trọn vẹn.': '。有您在的这个特别日子，我们的幸福将更加圆满。',
    'Mời bạn cùng hiện diện, cùng sẻ chia niềm vui trong ngày chúng mình viết tiếp một câu chuyện chung.': '与您相聚，分享喜悦，\n共同写下我们故事的新篇章。',
    'Mời bạn cùng hiện diện, cùng sẻ chia niềm vui': '与您相聚，分享喜悦，',
    'trong ngày chúng mình viết tiếp một câu chuyện chung.': '共同写下我们故事的新篇章。',
    'Ngày mình thành đôi': '我们结为夫妻的日子',
    'Cô dâu & Chú rể': '新娘 & 新郎',
    'Hai người, hai câu chuyện.': '两个人，两段故事。',
    'Từ hôm nay, cùng nhau viết tiếp một hành trình.': '从今天起，携手续写新的旅程。',
    'ẢNH CÔ DÂU': '新娘照片',
    'ẢNH CHÚ RỂ': '新郎照片',
    'Giữa bao điều đổi thay,': '世事变迁之中，',
    'mình chọn cùng nhau đi qua những ngày bình dị.': '我们选择相伴走过平凡的日子。',
    'Lễ cưới hai nhà': '两家的婚礼',
    'Một ngày vui, hai gia đình.': '同一个喜日，两个家庭。',
    'Chúng mình hân hạnh được đón bạn.': '我们诚邀您的到来。',
    "GROOM'S CEREMONY · NHÀ TRAI": "GROOM'S CEREMONY · 男方家",
    "BRIDE'S CEREMONY · NHÀ GÁI": "BRIDE'S CEREMONY · 女方家",
    'GIA ĐÌNH NHÀ TRAI': '男方家庭',
    'GIA ĐÌNH NHÀ GÁI': '女方家庭',
    '＋ Thêm lịch tiệc nhà trai': '＋ 添加男方婚宴日程',
    '＋ Thêm lịch tiệc nhà gái': '＋ 添加女方婚宴日程',
    'Những chặng đường yêu': '爱情的旅程',
    'Từ một lần gặp gỡ,': '从一次相遇，',
    'đến lời hẹn cùng nhau đi hết một đời.': '到许下相伴一生的诺言。',
    'Một lần gặp gỡ': '初次相遇',
    'Có những cuộc gặp rất nhẹ, lại trở thành khởi đầu cho một điều thật đẹp.': '有些相遇轻描淡写，却成为美好故事的开始。',
    'Những ngày có nhau': '相伴的日子',
    'Từ những quan tâm bình dị, mình dần trở thành một phần trong cuộc sống của nhau.': '从平凡点滴的关怀中，我们渐渐成为彼此生活的一部分。',
    'Lời hẹn chung đôi': '相守的约定',
    'Chọn nắm tay nhau, cùng viết tiếp câu chuyện bằng yêu thương và sự đồng hành.': '选择牵起彼此的手，以爱与陪伴继续书写我们的故事。',
    'Ngày tình yêu nở hoa': '爱情开花的日子',
    '1.530 ngày yêu thương': '1530 天相爱',
    '4 năm · 2 tháng · 8 ngày': '4 年 · 2 个月 · 8 天',
    'Từ hai người xa lạ, trở thành người một nhà.': '从陌生人，成为一家人。',
    'Một đời không quá dài,': '一生并不算长，',
    'vừa hay đủ để thương một người thật lâu.': '刚好够长久地爱一个人。',
    'Và chúng mình mong có bạn trong ngày đặc biệt ấy.': '愿您能与我们共度这个特别的日子。',
    'Giữ lại những điều thương': '留住心动的瞬间',
    'Một cái nhìn, một nụ cười, một bàn tay.': '一个眼神，一个微笑，一次牵手。',
    'Những khoảnh khắc mình muốn giữ thật lâu.': '那些我们想永远珍藏的时刻。',
    'THÊM ẢNH CƯỚI CỦA HAI BẠN': '添加你们的婚纱照',
    'Không cần hoàn hảo,': '不必完美，',
    'chỉ cần luôn có nhau.': '只要始终相伴。',
    'Hẹn gặp trong ngày vui': '期待在喜日与您相见',
    'Cho chúng mình biết bạn có thể đến nhé.': '请告诉我们您能否出席。',
    'Một lời chúc nhỏ cũng là món quà thật lớn.': '一句祝福，也是珍贵的礼物。',
    'TÊN CỦA BẠN': '您的姓名',
    'BẠN SẼ THAM DỰ?': '您会出席吗？',
    '♡ Mình sẽ có mặt': '♡ 我会出席',
    'Hẹn dịp khác': '下次再聚',
    'ĐÔI DÒNG YÊU THƯƠNG': '几句祝福',
    'Tên, lựa chọn tham dự và lời chúc sẽ xuất hiện trong sổ lời chúc của thiệp.': '姓名、出席选择与祝福将显示在请柬的留言簿中。',
    'Gửi xác nhận & lời chúc': '发送回复与祝福',
    'Phong bì yêu thương': '爱心红包',
    'Cảm ơn bạn đã thương và chúc phúc': '感谢您的关爱与祝福，',
    'cho hành trình mới của hai chúng mình.': '伴随我们开启新的人生旅程。',
    'CÔ DÂU': '新娘',
    'CHÚ RỂ': '新郎',
    'Lời chúc của bạn luôn là món quà chúng mình trân quý.': '您的祝福是我们永远珍视的礼物。',
    'HẸN GẶP BẠN TRONG NGÀY CHUNG ĐÔI': '期待在喜日与您相见',
    'Cảm ơn vì đã là một phần trong câu chuyện của chúng mình.': '感谢您成为我们故事的一部分。',
    'Xem lại thiệp': '再看一遍请柬',
    'Lịch cưới hai nhà': '两家的婚礼日程',
    'Gửi thêm một trái tim ♡': '再送一颗爱心 ♡',
    'MADE WITH LOVE · MỘT NGÀY, MỘT ĐỜI': 'MADE WITH LOVE · 一生一世',
    'Lời chúc nhanh': '快捷祝福',
    'MỘT MÓN QUÀ, MỘT TẤM LÒNG': '一份心意，一份祝福',
    'Sao chép số tài khoản': '复制账号',
    'Cảm ơn bạn đã chúc phúc cho chúng mình ♡': '感谢您为我们的祝福 ♡',
    // Thuộc tính
    'Tên để chúng mình nhận ra bạn': '填写姓名，让我们认出您',
    'Gửi đến hai bạn một lời chúc…': '送给新人一句祝福…',
    'Gửi một lời chúc nhỏ…': '送上一句祝福…',
    'Mở thiệp cưới': '打开婚礼请柬',
    'Ảnh bìa và tên cô dâu chú rể': '封面照片与新人姓名',
    'Lịch tháng tổ chức lễ cưới': '婚礼月份日历',
    'Đếm ngược ngày cưới': '婚礼倒计时',
    'Xem ảnh cô dâu': '查看新娘照片',
    'Xem ảnh chú rể': '查看新郎照片',
    'Xem ảnh cưới thứ nhất': '查看第一张婚纱照',
    'Xem ảnh cưới thứ hai': '查看第二张婚纱照',
    'Xem ảnh cưới thứ ba': '查看第三张婚纱照',
    'Xem ảnh cưới thứ tư': '查看第四张婚纱照',
    'Xem ảnh cưới thứ năm': '查看第五张婚纱照',
    'Xem ảnh cưới thứ sáu': '查看第六张婚纱照',
    'Xem ảnh cưới thứ bảy': '查看第七张婚纱照',
    'Xem ảnh cưới thứ tám': '查看第八张婚纱照',
    'Xem ảnh cưới thứ chín': '查看第九张婚纱照',
    'Tải lại sổ lời chúc': '重新加载留言簿',
    'Gửi lời chúc nhanh': '快速发送祝福',
    'Bắn trái tim yêu thương': '发送爱心',
    'Ảnh cưới phóng lớn': '放大的婚纱照',
    'Xem trình chiếu': '播放相册',
    'Tạm dừng trình chiếu': '暂停播放',
    'Tiếp tục trình chiếu': '继续播放',
    'Ảnh trước': '上一张',
    'Ảnh tiếp theo': '下一张',
    'Đóng ảnh': '关闭照片',
    'Đóng mã QR': '关闭收款码',
    'Chú rể áo dài xanh đậm bưng trầu cau, cô dâu áo dài đỏ cầm nón lá': '身穿深蓝长衫、手捧槟榔的新郎，与身穿红衫、手持斗笠的新娘',
    'Nền giấy kem với hoa sen và họa tiết vàng': '米色纸底上的莲花与金色纹样',
    'Đĩa nhạc trang trí hoa sen': '莲花装饰唱片',
    'Chân dung cô dâu': '新娘肖像',
    'Chân dung chú rể': '新郎肖像',
    'Nền hoa sen trang trí': '莲花装饰背景',
    'Hoa sen trên nền giấy kem': '米色纸底上的莲花',
    'Ảnh cưới thứ nhất': '第一张婚纱照',
    'Ảnh cưới thứ hai': '第二张婚纱照',
    'Ảnh cưới thứ ba': '第三张婚纱照',
    'Ảnh cưới thứ tư': '第四张婚纱照',
    'Ảnh cưới thứ năm': '第五张婚纱照',
    'Ảnh cưới thứ sáu': '第六张婚纱照',
    'Ảnh cưới thứ bảy': '第七张婚纱照',
    'Ảnh cưới thứ tám': '第八张婚纱照',
    'Ảnh cưới thứ chín': '第九张婚纱照',
    'Nền hoa sen và họa tiết vàng': '莲花与金色纹样背景',
    'Mã QR mừng cưới': '收款码',
    'Mã QR mừng cưới cô dâu': '新娘收款码',
    'Mã QR mừng cưới chú rể': '新郎收款码',
    'Ảnh bìa cưới của hai chúng mình': '我们的婚礼封面照',
    'Khoảnh khắc của hai chúng mình': '属于我们的瞬间',
    'Trân trọng kính mời bạn cùng chung vui. Giờ bắt đầu theo giờ Việt Nam (UTC+7).': '诚邀您与我们共庆喜事。开始时间以越南时间（UTC+7）为准。',
  };

  const normalize = value => String(value).replace(/\s+/g, ' ').trim();
  const lookup = value => zh[normalize(value)];
  const nodeRecords = [];
  const attrRecords = [];
  let lang = 'vi';

  function collect(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (!parent || parent.closest('script,style,textarea,noscript,#editor,.editor-only,.lang-toggle')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const found = [];
    while (walker.nextNode()) found.push(walker.currentNode);
    for (const node of found) {
      const value = node.nodeValue;
      const translated = lookup(value);
      if (translated === undefined) continue;
      const lead = value.match(/^\s*/)[0];
      const tail = value.match(/\s*$/)[0];
      nodeRecords.push({ node, vi: value, zh: lead + translated + tail });
    }
    for (const element of root.querySelectorAll('[placeholder],[aria-label],[title],[alt]')) {
      if (element.closest('#editor,.editor-only,noscript,.lang-toggle')) continue;
      for (const name of ['placeholder', 'aria-label', 'title', 'alt']) {
        const value = element.getAttribute(name);
        if (!value) continue;
        const translated = lookup(value);
        if (translated === undefined) continue;
        attrRecords.push({ element, name, vi: value, zh: translated });
      }
    }
  }

  function apply() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'vi';
    for (const record of nodeRecords) {
      if (!record.node.isConnected) continue;
      const current = record.node.nodeValue;
      if (current !== record.vi && current !== record.zh) continue;
      record.node.nodeValue = lang === 'zh' ? record.zh : record.vi;
    }
    for (const record of attrRecords) {
      if (!record.element.isConnected) continue;
      const current = record.element.getAttribute(record.name);
      if (current !== record.vi && current !== record.zh) continue;
      record.element.setAttribute(record.name, lang === 'zh' ? record.zh : record.vi);
    }
    const button = document.getElementById('lang-toggle');
    if (button) {
      button.textContent = lang === 'zh' ? 'Tiếng Việt' : '中文';
      button.setAttribute('aria-label', lang === 'zh' ? 'Chuyển sang tiếng Việt' : '切换到中文');
    }
  }

  function setLang(next) {
    lang = next === 'zh' ? 'zh' : 'vi';
    try { localStorage.setItem(STORE, lang); } catch {}
    try { const url = new URL(location.href); url.searchParams.set('lang', lang); history.replaceState(null, '', url); } catch {}
    apply();
    document.dispatchEvent(new CustomEvent('wedding:lang'));
  }

  let stored = '';
  try { stored = localStorage.getItem(STORE) || ''; } catch {}
  const requested = new URLSearchParams(location.search).get('lang');
  const browser = (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'vi';
  lang = requested === 'zh' || requested === 'vi' ? requested : (stored === 'zh' || stored === 'vi' ? stored : browser);

  collect(document.body);
  apply();

  const button = document.getElementById('lang-toggle');
  if (button) button.addEventListener('click', () => setLang(lang === 'zh' ? 'vi' : 'zh'));

  window.WEDDING_I18N = {
    get lang() { return lang; },
    t(value) {
      const translated = lookup(value);
      return lang === 'zh' && translated !== undefined ? translated : value;
    },
    setLang,
  };
})();
