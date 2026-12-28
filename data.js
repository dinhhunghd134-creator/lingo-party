/* Lingo Party — nội dung học thuật A1–A2 cho 4 kỹ năng: Nghe, Đọc, Viết, Nói.
   Một nguồn dữ liệu duy nhất, dùng chung cho trình duyệt và script kiểm thử Node.
   - LEVELS: 16 vòng của chặng đua chính (8 chặng × 2 vòng), mỗi vòng 1 câu hỏi.
   - BANK:   72 câu luyện tập tự do (kho luyện tập), đủ 6 dạng bài tập.
   Tổng cộng 88 câu hỏi (chưa kể 4 bước luyện nói mic). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LINGO_DATA = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SKILLS = {
    listen: { vi: 'Nghe', en: 'Listening', icon: '🎧', color: '#3f7ef7', soft: '#e6efff' },
    read:   { vi: 'Đọc',  en: 'Reading',   icon: '📖', color: '#d98a00', soft: '#fff1d2' },
    write:  { vi: 'Viết', en: 'Writing',   icon: '✍️', color: '#0d9f86', soft: '#d9f8f2' },
    speak:  { vi: 'Nói',  en: 'Speaking',  icon: '🎤', color: '#e0436f', soft: '#ffe1eb' }
  };

  /* Sáu dạng bài tập tương tác. */
  const KINDS = {
    mc:      { vi: 'Trắc nghiệm', icon: '🔘' },
    builder: { vi: 'Xếp từ',      icon: '🧩' },
    cloze:   { vi: 'Điền khuyết', icon: '✏️' },
    sort:    { vi: 'Phân loại',   icon: '🗂️' },
    match:   { vi: 'Nối cặp',     icon: '🔗' },
    type:    { vi: 'Gõ đáp án',   icon: '⌨️' }
  };

  /* 8 chặng của chặng đua chính, mỗi chặng 2 vòng. */
  const CHAPTERS = [
    { no: 1, title: 'Chào hỏi & trường học' },
    { no: 2, title: 'Thư từ & thông báo' },
    { no: 3, title: 'Câu chuyện hằng ngày' },
    { no: 4, title: 'Giao tiếp tự tin' },
    { no: 5, title: 'Nghe hiểu tình huống' },
    { no: 6, title: 'Đọc hiểu thông tin' },
    { no: 7, title: 'Ngữ pháp & phân loại' },
    { no: 8, title: 'Toả sáng' },
    { no: 9, title: 'Chinh phục B1 & Chung kết' }
  ];

  const LEVELS = [
    /* ══════════ CHẶNG 1 · NGHE · A1 ══════════ */
    {
      id: 'r01', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Lời chào buổi sáng', task: 'Nghe và chọn câu bạn nghe được',
      audio: { text: 'Good morning! My name is Anna.', rate: 0.92 },
      ask: 'Nghe và chọn câu bạn nghe được:',
      options: [
        { id: 'a', text: 'Good morning! My name is Anna.' },
        { id: 'b', text: 'Good evening! My name is Emma.' },
        { id: 'c', text: 'Good morning! My name is Hannah.' },
        { id: 'd', text: 'Good afternoon! My name is Anna.' }
      ],
      answer: 0, eliminate: 1,
      hint: 'Lời chào buổi sáng là “Good morning”. Người nói tự giới thiệu tên là Anna.',
      explain: '“Good morning! My name is Anna.” — Xin chào buổi sáng! Tôi tên là Anna.',
      vi: 'Xin chào buổi sáng! Tôi tên là Anna.'
    },
    {
      id: 'r02', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Thời khoá biểu', task: 'Nghe và chọn câu trả lời đúng',
      audio: { text: 'We have English on Monday and maths on Wednesday.', rate: 0.88 },
      ask: 'When does the speaker have English?',
      askVi: 'Người nói có môn tiếng Anh vào thứ mấy?',
      options: [
        { id: 'a', text: 'On Tuesday' },
        { id: 'b', text: 'On Wednesday' },
        { id: 'c', text: 'On Monday' },
        { id: 'd', text: 'On Friday' }
      ],
      answer: 2, eliminate: 3,
      hint: 'Nghe tên môn học “English” đi với thứ nào: “English on Monday”. “Wednesday” là thứ Tư (đi với môn maths).',
      explain: '“We have English on Monday and maths on Wednesday.” — Chúng tôi có tiếng Anh vào thứ Hai và toán vào thứ Tư. Thứ trong tuần dùng giới từ “on”.',
      vi: 'Chúng tôi có tiếng Anh vào thứ Hai và toán vào thứ Tư.'
    },

    /* ══════════ CHẶNG 2 · ĐỌC · A1 ══════════ */
    {
      id: 'r03', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Thiệp mời sinh nhật', task: 'Đọc thiệp và trả lời câu hỏi',
      passage: {
        type: 'invite', tag: '💌 Thiệp mời', to: 'Gửi: Tom',
        greet: 'Hi Tom,',
        lines: ["I'm having a birthday party at my house on Saturday at 6 p.m. Can you come?"],
        sign: '— Lucy'
      },
      ask: "When is Lucy's birthday party?",
      askVi: 'Sinh nhật của Lucy diễn ra khi nào?',
      options: [
        { id: 'a', text: 'On Sunday morning' },
        { id: 'b', text: 'On Friday evening' },
        { id: 'c', text: 'On Saturday evening' },
        { id: 'd', text: 'On Saturday morning' }
      ],
      answer: 2, eliminate: 0,
      hint: '“On Saturday at 6 p.m.” là 6 giờ tối thứ Bảy. “Evening” nghĩa là buổi tối.',
      explain: '“On Saturday at 6 p.m.” = vào 6 giờ tối thứ Bảy → On Saturday evening.',
      vi: 'Vào tối thứ Bảy.'
    },
    {
      id: 'r04', skill: 'read', cefr: 'A1', kind: 'cloze',
      title: 'Giờ mở cửa thư viện', task: 'Đọc thông báo và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'The school library is [0] on Sunday. It opens [1] 8 a.m. and closes at 5 p.m.',
      bank: ['closed', 'at', 'open', 'in'],
      answers: [0, 1],
      hint: '“is closed” = đóng cửa (tính từ). Trước giờ cụ thể “8 a.m.” ta dùng giới từ “at”.',
      explain: '“The school library is closed on Sunday. It opens at 8 a.m. and closes at 5 p.m.” — Thư viện trường đóng cửa vào Chủ nhật. Nó mở lúc 8 giờ sáng và đóng lúc 5 giờ chiều.',
      vi: 'Thư viện trường đóng cửa vào Chủ nhật; mở lúc 8 giờ sáng.'
    },

    /* ══════════ CHẶNG 3 · VIẾT · A1 ══════════ */
    {
      id: 'r05', skill: 'write', cefr: 'A1', kind: 'cloze',
      title: 'Cô ấy là ai?', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Cô ấy là một giáo viên. Cô ấy thức dậy lúc sáu giờ.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'She is [0] teacher. She [1] up at six o’clock.',
      bank: ['a', 'wakes', 'an', 'wake'],
      answers: [0, 1],
      hint: '“teacher” bắt đầu bằng phụ âm nên dùng mạo từ “a”. Với chủ ngữ “She”, động từ thêm -s: “wakes up”.',
      explain: '“She is a teacher. She wakes up at six o’clock.” — Cô ấy là một giáo viên. Cô ấy thức dậy lúc 6 giờ. Nhớ: He / She / It + động từ thêm -s / -es.',
      vi: 'Cô ấy là một giáo viên. Cô ấy thức dậy lúc sáu giờ.'
    },
    {
      id: 'r06', skill: 'write', cefr: 'A1', kind: 'builder',
      title: 'Sở thích đồ uống', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Anh ấy thích uống trà.',
      chips: ['tea', 'likes', 'He', 'drinking'],
      order: [2, 1, 3, 0],
      sentence: 'He likes drinking tea.',
      hint: 'Cấu trúc “like + V-ing”: sau “likes” dùng “drinking”. Chủ ngữ “He” đứng đầu câu.',
      explain: '“He likes drinking tea.” — Anh ấy thích uống trà. Sau like / love / enjoy, động từ thêm -ing.',
      vi: 'Anh ấy thích uống trà.'
    },

    /* ══════════ CHẶNG 4 · NÓI · A1 ══════════ */
    {
      id: 'r07', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Lần đầu làm quen', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Emma', avatar: '👧', line: 'Nice to meet you!' },
      say: {
        text: 'Nice to meet you, too!', vi: 'Rất vui được gặp bạn!',
        keywords: ['nice', 'meet', 'you', 'too'], need: 0.7
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn chào tạm biệt trước khi đi ngủ' },
        { id: 'b', text: 'Khi ai đó nói “Nice to meet you!” và bạn muốn đáp lại lịch sự' },
        { id: 'c', text: 'Khi bạn muốn xin lỗi vì đến muộn' },
        { id: 'd', text: 'Khi bạn gọi món trong nhà hàng' }
      ],
      answer: 1, eliminate: 0,
      hint: '“Nice to meet you!” nghĩa là “Rất vui được gặp bạn”. Thêm “too” ở cuối để nói “tôi cũng vậy”.',
      explain: '“Nice to meet you, too!” là lời đáp tự nhiên khi ai đó nói “Nice to meet you!”.',
      vi: 'Rất vui được gặp bạn!'
    },
    {
      id: 'r08', skill: 'speak', cefr: 'A1', kind: 'match',
      title: 'Đáp lời cảm ơn', task: 'Luyện nói theo mẫu rồi nối câu với lời đáp phù hợp',
      scene: { name: 'Tom', avatar: '🧒', line: 'Thank you so much for the gift!' },
      say: {
        text: "You're welcome!", vi: 'Không có gì đâu!',
        keywords: ['welcome'], need: 0.9
      },
      ask: 'Nối mỗi câu nói với lời đáp phù hợp:',
      left: ['Thank you so much!', 'Nice to meet you!', "Sorry, I'm late."],
      right: ["Nice to meet you, too!", "That's OK. Come in.", "You're welcome!"],
      answer: [2, 0, 1],
      hint: '“Thank you!” → “You’re welcome!”; “Nice to meet you!” → “Nice to meet you, too!”; “Sorry, I’m late.” → “That’s OK.”',
      explain: 'Thank you so much! → You’re welcome! / Nice to meet you! → Nice to meet you, too! / Sorry, I’m late. → That’s OK. Come in.',
      vi: 'Cảm ơn bạn nhiều nhé! → Không có gì đâu! / Rất vui được gặp bạn! → Tôi cũng vậy! / Xin lỗi mình đến muộn. → Không sao đâu, vào đi.'
    },

    /* ══════════ CHẶNG 5 · NGHE · A2 ══════════ */
    {
      id: 'r09', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Giờ mở cửa bảo tàng', task: 'Nghe và chọn câu trả lời đúng',
      audio: { text: 'The museum is closed on Mondays, but it opens at nine thirty on weekends.', rate: 0.95 },
      ask: 'When does the museum open on weekends?',
      askVi: 'Bảo tàng mở cửa lúc mấy giờ vào cuối tuần?',
      options: [
        { id: 'a', text: 'At half past eight' },
        { id: 'b', text: 'At nine o’clock' },
        { id: 'c', text: 'At half past ten' },
        { id: 'd', text: 'At nine thirty' }
      ],
      answer: 3, eliminate: 1,
      hint: '“Nine thirty” là 9 giờ 30. “On weekends” nghĩa là vào cuối tuần.',
      explain: '“It opens at nine thirty on weekends.” = Nó mở cửa lúc 9 giờ 30 vào cuối tuần.',
      vi: 'Lúc 9 giờ 30.'
    },
    {
      id: 'r10', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Hôm nay Sarah đi làm', task: 'Nghe và chọn câu trả lời đúng',
      audio: { text: 'Sarah usually takes the bus to work, but today she is walking because the weather is nice.', rate: 0.95 },
      ask: 'How is Sarah going to work today?',
      askVi: 'Hôm nay Sarah đi làm bằng cách nào?',
      options: [
        { id: 'a', text: 'By bus' },
        { id: 'b', text: 'By car' },
        { id: 'c', text: 'On foot' },
        { id: 'd', text: 'By train' }
      ],
      answer: 2, eliminate: 0,
      hint: '“Today she is walking” — hôm nay cô ấy đang đi bộ. “On foot” nghĩa là “đi bộ”.',
      explain: '“Today she is walking.” → Hôm nay Sarah đi bộ đến chỗ làm. “Usually” (thường ngày) khác với “today” (hôm nay).',
      vi: 'Đi bộ.'
    },

    /* ══════════ CHẶNG 6 · ĐỌC · A2 ══════════ */
    {
      id: 'r11', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Lời nhắn của Ben', task: 'Đọc lời nhắn và trả lời câu hỏi',
      passage: {
        type: 'note', tag: '📝 Lời nhắn', to: 'Gửi: Sam',
        greet: 'Hi Sam,',
        lines: ["I can't come to the football match on Friday because I have a dentist's appointment. Let's meet at the café on Saturday instead."],
        sign: '— Ben'
      },
      ask: "Why can't Ben come to the football match?",
      askVi: 'Vì sao Ben không thể đến xem trận bóng đá?',
      options: [
        { id: 'a', text: 'He has to work late.' },
        { id: 'b', text: "He has a dentist's appointment." },
        { id: 'c', text: "He doesn't like football." },
        { id: 'd', text: 'He is meeting Sam at the café on Friday.' }
      ],
      answer: 1, eliminate: 2,
      hint: 'Tìm lý do sau từ “because” trong lời nhắn: “I have a dentist’s appointment” — hẹn gặp nha sĩ.',
      explain: '“I can’t come … because I have a dentist’s appointment.” → Ben có hẹn với nha sĩ.',
      vi: 'Anh ấy có hẹn với nha sĩ.'
    },
    {
      id: 'r12', skill: 'read', cefr: 'A2', kind: 'cloze',
      title: 'Siêu thị Green Market', task: 'Đọc thông báo và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào thông báo:',
      text: 'GREEN MARKET — SALE THIS WEEKEND! Saturday: 20% off all clothes. Sunday: buy one, get one [0] on shoes. Open 8 a.m. – 9 p.m. on weekdays, [1] at weekends.',
      bank: ['free', '10 p.m.', 'full', '9 a.m.'],
      answers: [0, 1],
      hint: '“Buy one, get one free” = mua một tặng một. Cuối tuần mở cửa muộn hơn ngày thường (9 p.m.) → “10 p.m.”.',
      explain: '“Sunday: buy one, get one free on shoes. Open 8 a.m. – 9 p.m. on weekdays, 10 p.m. at weekends.” — Chủ nhật: mua một đôi giày tặng một đôi. Mở cửa 8 giờ sáng – 9 giờ tối ngày thường, 10 giờ tối cuối tuần.',
      vi: 'Chủ nhật mua một tặng một giày; cuối tuần mở đến 10 giờ tối.'
    },

    /* ══════════ CHẶNG 7 · VIẾT · A2 ══════════ */
    {
      id: 'r13', skill: 'write', cefr: 'A2', kind: 'sort',
      title: 'Động từ nào đi với gì?', task: 'Phân loại động từ theo cấu trúc đi kèm',
      ask: 'Phân loại động từ theo cấu trúc đi kèm:',
      buckets: [
        { label: '+ to + V', emoji: '➡️', sub: 'want ___ go' },
        { label: '+ V-ing', emoji: '🔄', sub: 'enjoy ___ reading' }
      ],
      items: [
        { text: 'want', bucket: 0 },
        { text: 'enjoy', bucket: 1 },
        { text: 'decide', bucket: 0 },
        { text: 'finish', bucket: 1 }
      ],
      hint: 'want / decide + to + V (want to go, decide to stay); enjoy / finish + V-ing (enjoy reading, finish doing).',
      explain: 'want to go, decide to stay (+ to + V) — enjoy reading, finish doing (+ V-ing). Đây là hai nhóm động từ A2 rất hay gặp!',
      vi: 'want / decide + to V; enjoy / finish + V-ing.'
    },
    {
      id: 'r14', skill: 'write', cefr: 'A2', kind: 'cloze',
      title: 'Sống ở Hà Nội', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Tôi đã sống ở Hà Nội được năm năm.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'I [0] lived in Ha Noi [1] five years.',
      bank: ['have', 'for', 'has', 'since'],
      answers: [0, 1],
      hint: 'Chủ ngữ “I” đi với “have”. “Five years” là khoảng thời gian → dùng “for” (còn “since” + mốc thời gian).',
      explain: '“I have lived in Ha Noi for five years.” — Tôi đã sống ở Hà Nội được 5 năm. Thì hiện tại hoàn thành: have / has + V3; “for + khoảng thời gian”.',
      vi: 'Tôi đã sống ở Hà Nội được năm năm.'
    },

    /* ══════════ CHẶNG 8 · NÓI · A2 ══════════ */
    {
      id: 'r15', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Chỉ đường cho khách', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Khách du lịch', avatar: '🧑', line: 'Excuse me, where is the nearest bank?' },
      say: {
        text: 'Go straight ahead and turn left at the traffic lights.',
        vi: 'Đi thẳng rồi rẽ trái tại đèn giao thông.',
        keywords: ['straight', 'ahead', 'turn', 'left', 'traffic', 'lights'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn gọi món trong nhà hàng' },
        { id: 'b', text: 'Khi bạn chỉ đường cho một người khách' },
        { id: 'c', text: 'Khi bạn kể về kỳ nghỉ hè của mình' },
        { id: 'd', text: 'Khi bạn xin lỗi vì đến muộn' }
      ],
      answer: 1, eliminate: 0,
      hint: '“Go straight ahead” = đi thẳng, “turn left” = rẽ trái, “traffic lights” = đèn giao thông — đây là các chỉ dẫn đường đi.',
      explain: '“Go straight ahead and turn left at the traffic lights.” = Đi thẳng rồi rẽ trái tại đèn giao thông. Câu này dùng khi chỉ đường.',
      vi: 'Đi thẳng rồi rẽ trái tại đèn giao thông.'
    },
    {
      id: 'r16', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Gọi món ở nhà hàng', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Cô phục vụ', avatar: '👩‍🍳', line: 'Are you ready to order?' },
      say: {
        text: "I'd like a chicken salad and a glass of orange juice, please.",
        vi: 'Tôi muốn một suất salad gà và một ly nước cam.',
        keywords: ['like', 'chicken', 'salad', 'glass', 'orange', 'juice'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn hỏi đường đến nhà ga' },
        { id: 'b', text: 'Khi bạn muốn xin phép về sớm' },
        { id: 'c', text: 'Khi bạn gọi món ăn, thức uống trong quán' },
        { id: 'd', text: 'Khi bạn kể về kỳ nghỉ hè của mình' }
      ],
      answer: 2, eliminate: 1,
      hint: '“I’d like + món ăn / thức uống” là mẫu câu gọi món lịch sự. “Chicken salad” và “orange juice” đều là đồ ăn, thức uống.',
      explain: '“I’d like a chicken salad and a glass of orange juice, please.” = Tôi muốn một suất salad gà và một ly nước cam.',
      vi: 'Tôi muốn một suất salad gà và một ly nước cam.'
    },

    /* ══════════ CHẶNG 9 · B1 · ĐỌC & NÓI ══════════ */
    {
      id: 'r17', skill: 'read', cefr: 'B1', kind: 'mc',
      title: 'Kế hoạch cuối tuần', task: 'Đọc tin nhắn và trả lời câu hỏi',
      passage: {
        type: 'note', tag: '📝 Tin nhắn', to: 'Gửi: Huy', greet: 'Hey Huy,',
        lines: ["I've finished my homework, so I'm free after 4 p.m. Let's go to the cinema — there's a new movie I really want to see. If it rains, we can watch it tomorrow instead."],
        sign: '— Lan'
      },
      ask: 'What will Lan and Huy do if it rains?',
      askVi: 'Nếu trời mưa, Lan và Huy sẽ làm gì?',
      options: [
        { id: 'a', text: 'Go to the cinema today' },
        { id: 'b', text: 'Watch the movie tomorrow' },
        { id: 'c', text: 'Do more homework together' },
        { id: 'd', text: 'Cancel the whole plan' }
      ],
      answer: 1, eliminate: 0,
      hint: '“If it rains, we can watch it tomorrow instead.” = Nếu trời mưa, chúng ta có thể xem phim vào ngày mai.',
      explain: '“If it rains, we can watch it tomorrow instead.” — Nếu trời mưa, hai người sẽ xem phim vào ngày mai thay vì hôm nay. Cấu trúc câu điều kiện loại 1: If + hiện tại_simple, will/can + V.',
      vi: 'Xem phim vào ngày mai.'
    },
    {
      id: 'r18', skill: 'speak', cefr: 'B1', kind: 'mc', finale: true,
      title: 'Lời khuyên cho chuyến đi', task: 'Chung kết: luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn thân', avatar: '🧑‍🤝‍🧑', line: "I'm going to the mountains next week, but I'm not sure what to bring." },
      say: {
        text: 'You should take good shoes and a raincoat, just in case the weather changes.',
        vi: 'Bạn nên mang theo dép tốt và áo mưa, phòng trường hợp thời tiết thay đổi.',
        keywords: ['should', 'shoes', 'raincoat', 'just', 'case', 'weather'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn hỏi đường đến nhà ga' },
        { id: 'b', text: 'Khi bạn đưa lời khuyên cho ai đó chuẩn bị cho một việc' },
        { id: 'c', text: 'Khi bạn gọi món ăn trong quán' },
        { id: 'd', text: 'Khi bạn kể về một kỳ nghỉ đã qua' }
      ],
      answer: 1, eliminate: 2,
      hint: '“You should + V” là mẫu câu đưa lời khuyên; “just in case” = phòng trường hợp.',
      explain: '“You should take good shoes and a raincoat, just in case the weather changes.” = Bạn nên mang dép tốt và áo mưa, phòng trường hợp thời tiết thay đổi. “Should” + V là cách khuyên bảo phổ biến ở trình độ B1.',
      vi: 'Bạn nên mang theo dép tốt và áo mưa, phòng trường hợp thời tiết thay đổi.'
    }
  ];

  /* ═══════════════════════════════════════════════════════════════
     KHO LUYỆN TẬP — 72 câu, chia theo 4 kỹ năng (dùng trong phòng luyện)
     ═══════════════════════════════════════════════════════════════ */
  const BANK = [
    /* ───────────── NGHE · A1 (9 câu) ───────────── */
    {
      id: 'b-l01', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Giới thiệu bản thân', audio: { text: "Hello! I'm Minh. I'm from Viet Nam.", rate: 0.9 },
      ask: 'Nghe và chọn câu bạn nghe được:',
      options: [
        { text: "Hello! I'm Minh. I'm from Viet Nam." },
        { text: "Hi! I'm Nam. I'm from Viet Nam." },
        { text: "Hello! I'm Minh. I'm from Ha Noi." },
        { text: "Goodbye! I'm Minh. I'm from Viet Nam." }
      ],
      answer: 0, eliminate: 1,
      hint: 'Tên người nói là Minh và quê quán là Việt Nam — nghe kỹ “I’m from…”.',
      explain: '“Hello! I’m Minh. I’m from Viet Nam.” — Xin chào! Tôi là Minh. Tôi đến từ Việt Nam.',
      vi: 'Xin chào! Tôi là Minh. Tôi đến từ Việt Nam.'
    },
    {
      id: 'b-l02', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Mấy giờ rồi?', audio: { text: "What time is it? — It's half past seven.", rate: 0.9 },
      ask: 'Nghe và chọn câu trả lời đúng cho câu hỏi “What time is it?”:',
      options: [
        { text: "It's seven o'clock." },
        { text: "It's half past seven." },
        { text: "It's half past six." },
        { text: "It's ten to seven." }
      ],
      answer: 1, eliminate: 0,
      hint: '“Half past seven” = 7 giờ 30 (bảy giờ rưỡi).',
      explain: '“It’s half past seven.” = Bây giờ là 7 giờ 30. “Half past + giờ” = giờ rưỡi.',
      vi: 'Bây giờ là bảy giờ rưỡi.'
    },
    {
      id: 'b-l03', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Gọi đồ uống', audio: { text: "I'd like a cup of coffee, please.", rate: 0.9 },
      ask: 'Người nói muốn gì?',
      options: [
        { text: 'A cup of coffee' },
        { text: 'A glass of orange juice' },
        { text: 'A cup of tea' },
        { text: 'A piece of cake' }
      ],
      answer: 0, eliminate: 2,
      hint: '“A cup of coffee” = một tách cà phê.',
      explain: '“I’d like a cup of coffee, please.” = Cho tôi một tách cà phê. “A cup of + đồ uống nóng”.',
      vi: 'Một tách cà phê.'
    },
    {
      id: 'b-l04', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Siêu thị ở đâu?', audio: { text: 'The supermarket is next to the post office.', rate: 0.9 },
      ask: 'Where is the supermarket?',
      askVi: 'Siêu thị ở đâu?',
      options: [
        { text: 'Behind the post office' },
        { text: 'Next to the post office' },
        { text: 'Opposite the post office' },
        { text: 'Inside the post office' }
      ],
      answer: 1, eliminate: 0,
      hint: '“Next to” = ngay bên cạnh; “opposite” = đối diện; “behind” = phía sau.',
      explain: '“The supermarket is next to the post office.” = Siêu thị ở ngay bên cạnh bưu điện.',
      vi: 'Siêu thị ở ngay bên cạnh bưu điện.'
    },
    {
      id: 'b-l05', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Màu yêu thích', audio: { text: 'My favourite colour is green.', rate: 0.88 },
      ask: "What is the speaker's favourite colour?",
      askVi: 'Màu yêu thích của người nói là gì?',
      options: [
        { text: 'Blue' },
        { text: 'Black' },
        { text: 'Green' },
        { text: 'Grey' }
      ],
      answer: 2, eliminate: 0,
      hint: '“Green” = màu xanh lá. Đừng nhầm với “grey” (xám).',
      explain: '“My favourite colour is green.” = Màu yêu thích của tôi là màu xanh lá.',
      vi: 'Màu xanh lá.'
    },
    {
      id: 'b-l06', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Xin hóa đơn', audio: { text: 'Excuse me, can I have the bill, please?', rate: 0.9 },
      ask: 'Người nói muốn gì?',
      options: [
        { text: 'Muốn gọi thêm đồ ăn' },
        { text: 'Muốn xin hóa đơn thanh toán' },
        { text: 'Muốn hỏi đường' },
        { text: 'Muốn đặt bàn trước' }
      ],
      answer: 1, eliminate: 0,
      hint: '“The bill” = hóa đơn. “Can I have…?” = Cho tôi xin… được không?',
      explain: '“Can I have the bill, please?” = Cho tôi xin hóa đơn được không? Dùng khi muốn thanh toán sau khi ăn.',
      vi: 'Cho tôi xin hóa đơn được không?'
    },
    {
      id: 'b-l07', skill: 'listen', cefr: 'A1', kind: 'mc',
      title: 'Thời tiết hôm nay', audio: { text: "It's sunny today, but it was rainy yesterday.", rate: 0.9 },
      ask: 'What is the weather like today?',
      askVi: 'Hôm nay thời tiết thế nào?',
      options: [
        { text: 'Rainy' },
        { text: 'Cloudy' },
        { text: 'Snowy' },
        { text: 'Sunny' }
      ],
      answer: 3, eliminate: 0,
      hint: 'Chú ý từ “today” đi với “sunny” (có nắng); “yesterday” đi với “rainy” (mưa).',
      explain: '“It’s sunny today, but it was rainy yesterday.” = Hôm nay trời nắng, nhưng hôm qua trời mưa.',
      vi: 'Có nắng.'
    },
    {
      id: 'b-l08', skill: 'listen', cefr: 'A1', kind: 'builder',
      title: 'Sau bữa tối', audio: { text: 'She watches TV after dinner.', rate: 0.86 },
      ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['TV', 'after', 'watches', 'She', 'dinner'],
      order: [3, 2, 0, 1, 4],
      sentence: 'She watches TV after dinner.',
      hint: '“Watch TV” = xem ti vi; “after dinner” = sau bữa tối. Chủ ngữ “She” → động từ thêm -es: “watches”.',
      explain: '“She watches TV after dinner.” = Cô ấy xem ti vi sau bữa tối.',
      vi: 'Cô ấy xem ti vi sau bữa tối.'
    },
    {
      id: 'b-l09', skill: 'listen', cefr: 'A1', kind: 'builder',
      title: 'Nghề nghiệp của bố', audio: { text: 'My father works in a hospital.', rate: 0.86 },
      ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['works', 'a', 'father', 'hospital', 'My', 'in'],
      order: [4, 2, 0, 5, 1, 3],
      sentence: 'My father works in a hospital.',
      hint: '“My father” = bố tôi; “in a hospital” = trong một bệnh viện. Chủ ngữ số ít → “works”.',
      explain: '“My father works in a hospital.” = Bố tôi làm việc trong một bệnh viện.',
      vi: 'Bố tôi làm việc trong một bệnh viện.'
    },

    /* ───────────── NGHE · A2 (9 câu) ───────────── */
    {
      id: 'b-l10', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Chuyến tàu đi London', audio: { text: 'The train to London leaves at a quarter to nine from platform four.', rate: 0.95 },
      ask: 'Which platform does the train leave from?',
      askVi: 'Tàu khởi hành từ sân ga số mấy?',
      options: [
        { text: 'Platform 4' },
        { text: 'Platform 9' },
        { text: 'Platform 14' },
        { text: 'Platform 5' }
      ],
      answer: 0, eliminate: 2,
      hint: '“From platform four” = từ sân ga số 4. “A quarter to nine” = 8 giờ 45.',
      explain: '“The train to London leaves at a quarter to nine from platform four.” = Tàu đi London rời sân ga số 4 lúc 8 giờ 45.',
      vi: 'Sân ga số 4.'
    },
    {
      id: 'b-l11', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Ước mơ nghề nghiệp', audio: { text: "I've worked as a nurse for six years, and now I want to become a doctor.", rate: 0.95 },
      ask: 'What does the speaker want to do in the future?',
      askVi: 'Người nói muốn làm gì trong tương lai?',
      options: [
        { text: 'Stop working' },
        { text: 'Become a doctor' },
        { text: 'Become a nurse' },
        { text: 'Move to another country' }
      ],
      answer: 1, eliminate: 2,
      hint: '“Now I want to become a doctor” → muốn trở thành bác sĩ. Người nói đã làm y tá (nurse) 6 năm.',
      explain: '“I’ve worked as a nurse for six years, and now I want to become a doctor.” = Tôi đã làm y tá được 6 năm, và bây giờ tôi muốn trở thành bác sĩ.',
      vi: 'Trở thành bác sĩ.'
    },
    {
      id: 'b-l12', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Nhớ mang ô nhé!', audio: { text: "Don't forget to bring your umbrella because it's going to rain this afternoon.", rate: 0.95 },
      ask: 'Why does the speaker mention an umbrella?',
      askVi: 'Vì sao người nói nhắc đến chiếc ô?',
      options: [
        { text: 'Because it is sunny.' },
        { text: 'Because it is going to rain.' },
        { text: 'Because it is very cold.' },
        { text: 'Because the umbrella is new.' }
      ],
      answer: 1, eliminate: 0,
      hint: 'Sau “because” người nói giải thích lý do: “it’s going to rain” = trời sắp mưa.',
      explain: '“…because it’s going to rain this afternoon.” = …vì chiều nay trời sắp mưa. “Be going to + V” diễn tả dự đoán tương lai gần.',
      vi: 'Vì trời sắp mưa.'
    },
    {
      id: 'b-l13', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Hỏi đường', audio: { text: 'Excuse me, could you tell me the way to the train station?', rate: 0.95 },
      ask: 'What does the speaker want to know?',
      askVi: 'Người nói muốn biết điều gì?',
      options: [
        { text: 'The time of the next train' },
        { text: 'The price of a ticket' },
        { text: 'The way to the train station' },
        { text: 'The name of the station' }
      ],
      answer: 2, eliminate: 0,
      hint: '“The way to the train station” = đường đến nhà ga.',
      explain: '“Could you tell me the way to the train station?” = Bạn có thể chỉ cho tôi đường đến nhà ga không?',
      vi: 'Đường đến nhà ga.'
    },
    {
      id: 'b-l14', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Kỳ nghỉ ở Đà Nẵng', audio: { text: 'We had a wonderful holiday in Da Nang. The beach was beautiful and the food was delicious.', rate: 0.95 },
      ask: 'How was the holiday?',
      askVi: 'Kỳ nghỉ đó thế nào?',
      options: [
        { text: 'Boring and expensive' },
        { text: 'Wonderful' },
        { text: 'Tiring and cold' },
        { text: 'Short and sad' }
      ],
      answer: 1, eliminate: 0,
      hint: '“A wonderful holiday” = một kỳ nghỉ tuyệt vời; bãi biển đẹp, đồ ăn ngon.',
      explain: '“We had a wonderful holiday in Da Nang.” = Chúng tôi đã có một kỳ nghỉ tuyệt vời ở Đà Nẵng.',
      vi: 'Tuyệt vời.'
    },
    {
      id: 'b-l15', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Đổi lịch họp', audio: { text: 'The meeting has been moved from Tuesday morning to Wednesday afternoon.', rate: 0.95 },
      ask: 'When is the meeting now?',
      askVi: 'Bây giờ cuộc họp diễn ra khi nào?',
      options: [
        { text: 'On Tuesday morning' },
        { text: 'On Wednesday morning' },
        { text: 'On Tuesday afternoon' },
        { text: 'On Wednesday afternoon' }
      ],
      answer: 3, eliminate: 0,
      hint: '“Moved … to Wednesday afternoon” = được dời sang chiều thứ Tư.',
      explain: '“The meeting has been moved from Tuesday morning to Wednesday afternoon.” = Cuộc họp đã được dời từ sáng thứ Ba sang chiều thứ Tư.',
      vi: 'Chiều thứ Tư.'
    },
    {
      id: 'b-l16', skill: 'listen', cefr: 'A2', kind: 'builder',
      title: 'Lời khuyên sức khỏe', audio: { text: 'You should drink more water every day.', rate: 0.9 },
      ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['should', 'water', 'You', 'every', 'drink', 'more', 'day'],
      order: [2, 0, 4, 5, 1, 3, 6],
      sentence: 'You should drink more water every day.',
      hint: '“Should + động từ nguyên mẫu” để đưa lời khuyên: “You should drink…”. “More water” = nhiều nước hơn.',
      explain: '“You should drink more water every day.” = Bạn nên uống nhiều nước hơn mỗi ngày.',
      vi: 'Bạn nên uống nhiều nước hơn mỗi ngày.'
    },
    {
      id: 'b-l17', skill: 'listen', cefr: 'A2', kind: 'builder',
      title: 'Chị gái tôi ở Canada', audio: { text: 'My sister has lived in Canada since 2019.', rate: 0.9 },
      ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['lived', 'Canada', 'has', 'since', 'My', 'sister', 'in', '2019'],
      order: [4, 5, 2, 0, 6, 1, 3, 7],
      sentence: 'My sister has lived in Canada since 2019.',
      hint: '“Has lived” là thì hiện tại hoàn thành; “since 2019” = từ năm 2019 (since + mốc thời gian).',
      explain: '“My sister has lived in Canada since 2019.” = Chị gái tôi đã sống ở Canada từ năm 2019.',
      vi: 'Chị gái tôi đã sống ở Canada từ năm 2019.'
    },
    {
      id: 'b-l18', skill: 'listen', cefr: 'A2', kind: 'mc',
      title: 'Không đến được bữa tiệc', audio: { text: "Sorry, I can't come to the party on Saturday because I have to look after my little brother.", rate: 0.95 },
      ask: "Why can't the speaker come to the party?",
      askVi: 'Vì sao người nói không thể đến bữa tiệc?',
      options: [
        { text: 'Because he has to study.' },
        { text: 'Because he has to work.' },
        { text: 'Because he has to look after his little brother.' },
        { text: "Because he doesn't like parties." }
      ],
      answer: 2, eliminate: 0,
      hint: '“Have to look after my little brother” = phải trông em trai nhỏ.',
      explain: '“…because I have to look after my little brother.” = …vì tôi phải trông em trai nhỏ. “Look after” = chăm sóc, trông nom.',
      vi: 'Vì phải trông em trai nhỏ.'
    },
    /* ───────────── ĐỌC · A1 (9 câu) ───────────── */
    {
      id: 'b-r01', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Lời nhắn của mẹ', task: 'Đọc lời nhắn và trả lời câu hỏi',
      passage: {
        type: 'note', tag: '📝 Lời nhắn', to: 'Gửi: Lan', greet: 'Con yêu,',
        lines: ["I'm at the supermarket. Please feed the cat at 6 p.m. and do your homework before dinner. See you soon!"],
        sign: '— Mẹ'
      },
      ask: 'What should Lan do at 6 p.m.?',
      askVi: 'Lan nên làm gì lúc 6 giờ tối?',
      options: [
        { text: 'Do her homework' },
        { text: 'Feed the cat' },
        { text: 'Cook dinner' },
        { text: 'Go to the supermarket' }
      ],
      answer: 1, eliminate: 0,
      hint: 'Tìm cụm từ chỉ việc cần làm lúc “6 p.m.”: “feed the cat” = cho mèo ăn.',
      explain: '“Please feed the cat at 6 p.m.” = Con hãy cho mèo ăn lúc 6 giờ tối nhé.',
      vi: 'Cho mèo ăn.'
    },
    {
      id: 'b-r02', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Tiệc sinh nhật của Mai', task: 'Đọc thiệp và trả lời câu hỏi',
      passage: {
        type: 'invite', tag: '💌 Thiệp mời', to: 'Gửi: Nam', greet: 'Hi Nam,',
        lines: ['Please come to my birthday party on Sunday at 3 p.m. at my house. We will play games and eat pizza!'],
        sign: '— Mai'
      },
      ask: 'What will they do at the party?',
      askVi: 'Họ sẽ làm gì trong bữa tiệc?',
      options: [
        { text: 'Play games and eat pizza' },
        { text: 'Watch a film and swim' },
        { text: 'Do homework together' },
        { text: 'Play football in the park' }
      ],
      answer: 0, eliminate: 1,
      hint: 'Đọc câu cuối: “We will play games and eat pizza!” — họ sẽ chơi trò chơi và ăn pizza.',
      explain: '“We will play games and eat pizza!” = Chúng mình sẽ chơi trò chơi và ăn pizza nhé!',
      vi: 'Chơi trò chơi và ăn pizza.'
    },
    {
      id: 'b-r03', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Thực đơn bữa trưa', task: 'Đọc thực đơn và trả lời câu hỏi',
      passage: {
        type: 'menu', tag: '🍽️ Thực đơn', title: 'LUNCH MENU',
        lines: ['Chicken sandwich — $4', 'Tomato soup — $3', 'Orange juice — $2', 'Apple cake — $2.50']
      },
      ask: 'How much is a chicken sandwich?',
      askVi: 'Một chiếc bánh sandwich gà giá bao nhiêu?',
      options: [
        { text: '$2' },
        { text: '$2.50' },
        { text: '$3' },
        { text: '$4' }
      ],
      answer: 3, eliminate: 2,
      hint: 'Tìm dòng “Chicken sandwich” trong thực đơn và xem giá bên cạnh.',
      explain: '“Chicken sandwich — $4”: bánh sandwich gà giá 4 đô la. Đừng nhầm với “Tomato soup — $3”.',
      vi: '4 đô la.'
    },
    {
      id: 'b-r04', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Thư viện thành phố', task: 'Đọc biển thông báo và trả lời câu hỏi',
      passage: {
        type: 'notice', tag: '📌 Thông báo', title: 'CITY LIBRARY',
        lines: ['Open: Monday – Saturday, 9 a.m. – 6 p.m.', 'Closed on Sundays and public holidays', 'Please be quiet inside.']
      },
      ask: 'When is the library closed?',
      askVi: 'Thư viện đóng cửa khi nào?',
      options: [
        { text: 'On Sundays' },
        { text: 'On Saturdays' },
        { text: 'On Mondays' },
        { text: 'Every morning' }
      ],
      answer: 0, eliminate: 1,
      hint: 'Tìm dòng có chữ “Closed”: “Closed on Sundays and public holidays”.',
      explain: '“Closed on Sundays and public holidays” = Đóng cửa vào Chủ nhật và các ngày lễ. Thư viện mở từ thứ Hai đến thứ Bảy.',
      vi: 'Vào Chủ nhật.'
    },
    {
      id: 'b-r05', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Tin nhắn của Tuấn', task: 'Đọc tin nhắn và trả lời câu hỏi',
      passage: {
        type: 'note', tag: '💬 Tin nhắn', to: 'Gửi: Huy', greet: 'Huy ơi,',
        lines: ["Are you free this evening? Let's play badminton at the sports centre at 5 p.m."],
        sign: '— Tuấn'
      },
      ask: 'What does Tuan invite Huy to do?',
      askVi: 'Tuấn rủ Huy làm gì?',
      options: [
        { text: 'Play football' },
        { text: 'Watch a match' },
        { text: 'Play badminton' },
        { text: 'Go swimming' }
      ],
      answer: 2, eliminate: 0,
      hint: 'Tìm tên môn thể thao sau “Let’s play…”: “badminton” = môn cầu lông.',
      explain: '“Let’s play badminton at the sports centre at 5 p.m.” = Chúng mình chơi cầu lông ở trung tâm thể thao lúc 5 giờ chiều nhé.',
      vi: 'Chơi cầu lông.'
    },
    {
      id: 'b-r06', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Thời khoá biểu của Nam', task: 'Đọc thời khoá biểu và trả lời câu hỏi',
      passage: {
        type: 'notice', tag: '📋 Thời khoá biểu', title: 'MY SCHOOL DAY',
        lines: ['8:00 – 8:45: English', '9:00 – 9:45: Maths', '10:00 – 10:45: Art', '11:00 – 12:00: PE (sports)']
      },
      ask: 'What lesson does Nam have at 10 a.m.?',
      askVi: 'Lúc 10 giờ sáng Nam có tiết học gì?',
      options: [
        { text: 'English' },
        { text: 'Maths' },
        { text: 'Art' },
        { text: 'PE' }
      ],
      answer: 2, eliminate: 1,
      hint: 'Tìm khung giờ bắt đầu lúc 10:00: “10:00 – 10:45: Art” — môn Mỹ thuật.',
      explain: '“10:00 – 10:45: Art” = từ 10 giờ đến 10 giờ 45 là tiết Mỹ thuật (Art).',
      vi: 'Môn Mỹ thuật.'
    },
    {
      id: 'b-r07', skill: 'read', cefr: 'A1', kind: 'cloze',
      title: 'Thư của Nick', task: 'Đọc thư và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'Hi Mum, I [0] having a great time at the beach! The water is warm and I [1] swimming every morning. See you on Sunday! — Nick',
      bank: ['am', 'go', 'is', 'going'],
      answers: [0, 1],
      hint: '“I am having…” (đang có khoảng thời gian vui vẻ); “I go swimming every morning” (thói quen mỗi sáng).',
      explain: '“I am having a great time at the beach! The water is warm and I go swimming every morning.” — Con đang có những ngày thật vui ở biển! Nước ấm và sáng nào con cũng đi bơi.',
      vi: 'Con đang có những ngày thật vui ở biển và sáng nào cũng đi bơi.'
    },
    {
      id: 'b-r08', skill: 'read', cefr: 'A1', kind: 'cloze',
      title: 'Câu lạc bộ tiếng Anh', task: 'Đọc thông báo và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'The English club meets [0] Tuesday afternoon [1] room 12. Everyone is welcome!',
      bank: ['on', 'in', 'at', 'for'],
      answers: [0, 1],
      hint: 'Thứ trong tuần đi với “on” (on Tuesday); “in room 12” = ở phòng 12.',
      explain: '“The English club meets on Tuesday afternoon in room 12.” = Câu lạc bộ tiếng Anh họp vào chiều thứ Ba tại phòng 12. “On + thứ”, “in + phòng/nhà”.',
      vi: 'Câu lạc bộ tiếng Anh họp vào chiều thứ Ba tại phòng 12.'
    },
    {
      id: 'b-r09', skill: 'read', cefr: 'A1', kind: 'mc',
      title: 'Buổi sáng bận rộn', task: 'Đọc đoạn văn và trả lời câu hỏi',
      passage: {
        type: 'story', tag: '📖 Truyện ngắn', title: 'A busy morning',
        lines: ["Anna gets up at six o'clock. She has breakfast with her family, then she goes to school by bike. School starts at seven thirty."]
      },
      ask: 'How does Anna go to school?',
      askVi: 'Anna đi học bằng cách nào?',
      options: [
        { text: 'By bus' },
        { text: 'By car' },
        { text: 'By bike' },
        { text: 'On foot' }
      ],
      answer: 2, eliminate: 0,
      hint: 'Tìm cụm “by + phương tiện” sau “goes to school”: “by bike” = bằng xe đạp.',
      explain: '“She goes to school by bike.” = Cô ấy đi học bằng xe đạp.',
      vi: 'Bằng xe đạp.'
    },

    /* ───────────── ĐỌC · A2 (9 câu) ───────────── */
    {
      id: 'b-r10', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Chuyến đi của trường', task: 'Đọc email và trả lời câu hỏi',
      passage: {
        type: 'note', tag: '✉️ Email', to: 'To: Lisa', greet: 'Hi Lisa,',
        lines: ["I'm writing to tell you about our school trip. We are going to Hoi An next Friday. The bus leaves at 6 a.m. from the school gate, so please don't be late! Bring a hat and some water."],
        sign: 'Best wishes, Hoa'
      },
      ask: 'What time does the bus leave?',
      askVi: 'Xe buýt khởi hành lúc mấy giờ?',
      options: [
        { text: 'At 6 a.m.' },
        { text: 'At 6 p.m.' },
        { text: 'At 7 a.m.' },
        { text: 'Next Friday afternoon' }
      ],
      answer: 0, eliminate: 2,
      hint: 'Tìm câu nói về xe buýt: “The bus leaves at 6 a.m.” — 6 giờ sáng.',
      explain: '“The bus leaves at 6 a.m. from the school gate.” = Xe buýt rời cổng trường lúc 6 giờ sáng.',
      vi: 'Lúc 6 giờ sáng.'
    },
    {
      id: 'b-r11', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Nội quy hồ bơi', task: 'Đọc thông báo và trả lời câu hỏi',
      passage: {
        type: 'notice', tag: '📢 Thông báo', title: 'SWIMMING POOL',
        lines: ['Open: 6 a.m. – 8 p.m. every day', 'Children under 10 must come with an adult.', 'Please shower before you swim.']
      },
      ask: 'What must children under 10 do?',
      askVi: 'Trẻ em dưới 10 tuổi phải làm gì?',
      options: [
        { text: 'Swim only in the morning' },
        { text: 'Come with an adult' },
        { text: 'Pay more money' },
        { text: 'Bring their own towel' }
      ],
      answer: 1, eliminate: 2,
      hint: 'Tìm dòng có “Children under 10”: “must come with an adult” = phải đi cùng người lớn.',
      explain: '“Children under 10 must come with an adult.” = Trẻ em dưới 10 tuổi phải đến cùng người lớn.',
      vi: 'Đi cùng một người lớn.'
    },
    {
      id: 'b-r12', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Tiệm pizza của Tony', task: 'Đọc thực đơn và trả lời câu hỏi',
      passage: {
        type: 'menu', tag: '🍕 Thực đơn', title: "TONY'S PIZZA HOUSE",
        lines: ['Margherita pizza (tomato & cheese) — $8', 'Chicken pizza — $10', 'Free delivery for orders over $15', 'Open from 11 a.m. to 11 p.m.']
      },
      ask: 'What do you get for free if you order over $15?',
      askVi: 'Bạn được miễn phí gì nếu đặt hàng trên 15 đô la?',
      options: [
        { text: 'A chicken pizza' },
        { text: 'A drink' },
        { text: 'Delivery' },
        { text: 'A salad' }
      ],
      answer: 2, eliminate: 0,
      hint: 'Tìm dòng “Free delivery…”: “delivery” = dịch vụ giao hàng.',
      explain: '“Free delivery for orders over $15.” = Miễn phí giao hàng cho đơn hàng trên 15 đô la.',
      vi: 'Giao hàng miễn phí.'
    },
    {
      id: 'b-r13', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Sở thích mới của Peter', task: 'Đọc đoạn văn và trả lời câu hỏi',
      passage: {
        type: 'story', tag: '📖 Đoạn văn', title: 'A new hobby',
        lines: ['Last month, Peter joined a photography club at his school. At first, he only took photos of his cat, but now he loves taking pictures of trees and buildings. He says the club helps him relax after his maths lessons.']
      },
      ask: 'Why does Peter like the photography club?',
      askVi: 'Vì sao Peter thích câu lạc bộ nhiếp ảnh?',
      options: [
        { text: 'It helps him relax.' },
        { text: 'It helps him with maths.' },
        { text: 'It is free for students.' },
        { text: 'He can bring his cat to school.' }
      ],
      answer: 0, eliminate: 1,
      hint: 'Đọc câu cuối: “the club helps him relax after his maths lessons” — câu lạc bộ giúp cậu ấy thư giãn.',
      explain: '“He says the club helps him relax after his maths lessons.” = Cậu ấy nói câu lạc bộ giúp cậu ấy thư giãn sau giờ học toán.',
      vi: 'Nó giúp cậu ấy thư giãn.'
    },
    {
      id: 'b-r14', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Buổi biểu diễn tiếng Anh', task: 'Đọc thiệp mời và trả lời câu hỏi',
      passage: {
        type: 'invite', tag: '💌 Thiệp mời', to: 'Gửi: Các bạn học sinh', greet: 'Dear friends,',
        lines: ['Our English club would like to invite you to the English Speaking Show on Friday, 20 May at 7 p.m. in the school hall.', 'Tickets are free. Please arrive ten minutes early.'],
        sign: '— The English Club'
      },
      ask: 'If you want to come, what should you do?',
      askVi: 'Nếu muốn đến tham dự, bạn nên làm gì?',
      options: [
        { text: 'Buy a ticket' },
        { text: 'Arrive ten minutes early' },
        { text: 'Come on Saturday evening' },
        { text: 'Go to the classroom' }
      ],
      answer: 1, eliminate: 0,
      hint: 'Câu cuối nói: “Tickets are free” (vé miễn phí) và “Please arrive ten minutes early” (hãy đến sớm 10 phút).',
      explain: '“Tickets are free. Please arrive ten minutes early.” = Vé miễn phí. Hãy đến sớm mười phút. Buổi diễn ở hội trường trường vào 7 giờ tối thứ Sáu.',
      vi: 'Đến sớm mười phút.'
    },
    {
      id: 'b-r15', skill: 'read', cefr: 'A2', kind: 'cloze',
      title: 'Email của Ben', task: 'Đọc email và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'Dear Anna, I [0] thrilled to hear that you are coming to visit us next month. Could you tell me what time your flight arrives? My parents will [1] you up at the airport. Love, Ben',
      bank: ['am', 'pick', 'is', 'picking'],
      answers: [0, 1],
      hint: 'Chủ ngữ “I” đi với “am”: “I am thrilled…”. Sau “will” dùng động từ nguyên mẫu: “will pick you up” (đón bạn).',
      explain: '“I am thrilled to hear that you are coming to visit us next month. … My parents will pick you up at the airport.” = Mình rất vui khi nghe tin tháng sau bạn sẽ đến thăm. … Bố mẹ mình sẽ ra sân bay đón bạn.',
      vi: 'Mình rất vui khi bạn đến thăm; bố mẹ mình sẽ đón bạn ở sân bay.'
    },
    {
      id: 'b-r16', skill: 'read', cefr: 'A2', kind: 'cloze',
      title: 'Quy định thư viện', task: 'Đọc thông báo và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'Please return all library books [0] Friday. If you are late, you will have to pay a small fine. You can renew your books online [1] you need more time.',
      bank: ['by', 'if', 'on', 'because'],
      answers: [0, 1],
      hint: '“By Friday” = trước/không muộn hơn thứ Sáu. “If you need more time” = nếu bạn cần thêm thời gian.',
      explain: '“Please return all library books by Friday. … You can renew your books online if you need more time.” = Hãy trả tất cả sách thư viện trước thứ Sáu. … Bạn có thể gia hạn sách trực tuyến nếu cần thêm thời gian.',
      vi: 'Hãy trả sách trước thứ Sáu; có thể gia hạn trực tuyến nếu cần thêm thời gian.'
    },
    {
      id: 'b-r17', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Lời nhắn của Chi', task: 'Đọc tin nhắn và trả lời câu hỏi',
      passage: {
        type: 'note', tag: '💬 Tin nhắn', to: 'Gửi: Mai', greet: 'Mai ơi,',
        lines: ["I can't go to the cinema tonight because I have a bad cold. Let's go on Sunday afternoon instead. The new film starts at 2 p.m. — don't forget your student card!"],
        sign: '— Chi'
      },
      ask: "Why can't Chi go to the cinema tonight?",
      askVi: 'Vì sao Chi không thể đi xem phim tối nay?',
      options: [
        { text: 'She has to study.' },
        { text: 'She has a bad cold.' },
        { text: "She doesn't like films." },
        { text: 'She has to work late.' }
      ],
      answer: 1, eliminate: 0,
      hint: 'Lý do nằm sau “because”: “I have a bad cold” — bị cảm nặng.',
      explain: '“I can’t go to the cinema tonight because I have a bad cold.” = Tối nay mình không đi xem phim được vì mình bị cảm nặng.',
      vi: 'Cô ấy bị cảm nặng.'
    },
    {
      id: 'b-r18', skill: 'read', cefr: 'A2', kind: 'mc',
      title: 'Chiếc ví bị mất', task: 'Đọc đoạn văn và trả lời câu hỏi',
      passage: {
        type: 'story', tag: '📖 Đoạn văn', title: 'The lost wallet',        lines: ['Yesterday, on his way home, Tom found a wallet on the bus. He gave it to the driver, and the driver called the owner. The owner was very happy and thanked Tom. Tom felt proud of himself.']
      },
      ask: 'What did Tom do with the wallet?',
      askVi: 'Tom đã làm gì với chiếc ví?',
      options: [
        { text: 'He kept it.' },
        { text: 'He gave it to the bus driver.' },
        { text: 'He left it on the bus seat.' },
        { text: 'He called the owner himself.' }
      ],
      answer: 1, eliminate: 0,
      hint: 'Đọc câu thứ hai: “He gave it to the driver” — cậu ấy đã đưa chiếc ví cho bác tài xế.',
      explain: '“He gave it to the driver, and the driver called the owner.” = Cậu ấy đưa ví cho bác tài xế, và bác tài xế đã gọi cho chủ nhân.',
      vi: 'Cậu ấy đưa nó cho bác tài xế xe buýt.'
    },

    /* ───────────── VIẾT · A1 (10 câu) ───────────── */
    {
      id: 'b-w01', skill: 'write', cefr: 'A1', kind: 'builder',
      title: 'Hai chú mèo', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Tôi có hai con mèo.',
      chips: ['cats', 'have', 'two', 'I'],
      order: [3, 1, 2, 0],
      sentence: 'I have two cats.',
      hint: 'Số nhiều của “cat” thêm -s → “cats”. Chủ ngữ “I” đi với “have”.',
      explain: '“I have two cats.” = Tôi có hai con mèo. Danh từ đếm được số nhiều thường thêm -s.',
      vi: 'Tôi có hai con mèo.'
    },
    {
      id: 'b-w02', skill: 'write', cefr: 'A1', kind: 'builder',
      title: 'Bữa sáng mỗi ngày', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Chúng tôi thường ăn sáng lúc bảy giờ.',
      chips: ['breakfast', 'usually', 'at', 'We', 'seven', 'have', "o'clock"],
      order: [3, 1, 5, 0, 2, 4, 6],
      sentence: "We usually have breakfast at seven o'clock.",
      hint: 'Trạng từ tần suất “usually” đứng trước động từ thường “have”. Giờ cụ thể đi với “at”.',
      explain: '“We usually have breakfast at seven o’clock.” = Chúng tôi thường ăn sáng lúc 7 giờ. “Usually” đứng trước động từ thường.',
      vi: 'Chúng tôi thường ăn sáng lúc bảy giờ.'
    },
    {
      id: 'b-w03', skill: 'write', cefr: 'A1', kind: 'builder',
      title: 'Gần nhà tôi', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Có một hiệu sách gần nhà tôi.',
      chips: ['bookshop', 'a', 'is', 'near', 'There', 'my', 'house'],
      order: [4, 2, 1, 0, 3, 5, 6],
      sentence: 'There is a bookshop near my house.',
      hint: 'Cấu trúc “There is + a/an + danh từ số ít + nơi chốn”: There is a bookshop near my house.',
      explain: '“There is a bookshop near my house.” = Có một hiệu sách gần nhà tôi. “There is” dùng cho danh từ số ít.',
      vi: 'Có một hiệu sách gần nhà tôi.'
    },
    {
      id: 'b-w04', skill: 'write', cefr: 'A1', kind: 'builder', unit: 'letters',
      title: 'Quả chuối', task: 'Xếp các chữ cái thành từ tiếng Anh đúng',
      ask: 'Xếp các chữ cái thành từ tiếng Anh hoàn chỉnh:',
      cueVi: 'Quả chuối (6 chữ cái)',
      chips: ['a', 'b', 'n', 'a', 'n', 'a'],
      order: [1, 0, 2, 3, 4, 5],
      sentence: 'banana',
      hint: 'Từ bắt đầu bằng “b”, sau đó là “a-na-na”: b-a-n-a-n-a.',
      explain: '“banana” = quả chuối. Chú ý từ này có ba chữ “a” và hai chữ “n”.',
      vi: 'Quả chuối.'
    },
    {
      id: 'b-w05', skill: 'write', cefr: 'A1', kind: 'builder', unit: 'letters',
      title: 'Nghề giáo viên', task: 'Xếp các chữ cái thành từ tiếng Anh đúng',
      ask: 'Xếp các chữ cái thành từ tiếng Anh hoàn chỉnh:',
      cueVi: 'Giáo viên (7 chữ cái)',
      chips: ['e', 't', 'a', 'c', 'h', 'e', 'r'],
      order: [1, 0, 2, 3, 4, 5, 6],
      sentence: 'teacher',
      hint: '“tea-cher”: t-e-a-c-h-e-r.',
      explain: '“teacher” = giáo viên. Từ này có hai chữ “e”: t-e-a-c-h-e-r.',
      vi: 'Giáo viên.'
    },
    {
      id: 'b-w06', skill: 'write', cefr: 'A1', kind: 'cloze',
      title: 'Lớp học có bao nhiêu bạn?', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Có bao nhiêu học sinh trong lớp của bạn? — Có ba mươi bạn.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'How [0] students are there in your class? — There [1] thirty.',
      bank: ['many', 'are', 'much', 'is'],
      answers: [0, 1],
      hint: '“How many + danh từ số nhiều” để hỏi số lượng; “There are + số nhiều” (thirty students).',
      explain: '“How many students are there in your class? — There are thirty.” = Có bao nhiêu học sinh trong lớp bạn? — Có ba mươi bạn.',
      vi: 'Có bao nhiêu học sinh trong lớp bạn? — Có ba mươi bạn.'
    },
    {
      id: 'b-w07', skill: 'write', cefr: 'A1', kind: 'cloze',
      title: 'Chủ nhật của cô ấy', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Cô ấy không đi làm vào Chủ nhật.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'She [0] go to work [1] Sunday.',
      bank: ["doesn't", 'on', "don't", 'in'],
      answers: [0, 1],
      hint: 'Chủ ngữ “She” dùng “doesn’t + động từ nguyên mẫu”. Ngày trong tuần đi với “on”.',
      explain: '“She doesn’t go to work on Sunday.” = Cô ấy không đi làm vào Chủ nhật. Nhớ: He / She / It + doesn’t + V.',
      vi: 'Cô ấy không đi làm vào Chủ nhật.'
    },
    {
      id: 'b-w08', skill: 'write', cefr: 'A1', kind: 'sort',
      title: 'a hay an?', task: 'Phân loại danh từ theo mạo từ đúng',
      ask: 'Chọn “a” hay “an” cho mỗi danh từ:',
      buckets: [
        { label: 'a', emoji: '🅰️', sub: 'trước âm phụ âm' },
        { label: 'an', emoji: '🔤', sub: 'trước âm nguyên âm' }
      ],
      items: [
        { text: 'apple', bucket: 1 },
        { text: 'book', bucket: 0 },
        { text: 'orange', bucket: 1 },
        { text: 'teacher', bucket: 0 }
      ],
      hint: '“a” đứng trước âm phụ âm (a book, a teacher); “an” đứng trước âm nguyên âm (an apple, an orange).',
      explain: 'a book, a teacher (phụ âm) — an apple, an orange (nguyên âm a, e, i, o, u). Chọn mạo từ theo ÂM đầu, không chỉ theo chữ cái.',
      vi: 'a book, a teacher; an apple, an orange.'
    },
    {
      id: 'b-w09', skill: 'write', cefr: 'A1', kind: 'sort',
      title: 'Số ít hay số nhiều?', task: 'Phân loại danh từ số ít và số nhiều',
      ask: 'Phân loại danh từ: số ít hay số nhiều?',
      buckets: [
        { label: 'Số ít', emoji: '1️⃣', sub: 'một' },
        { label: 'Số nhiều', emoji: '🔢', sub: 'nhiều hơn một' }
      ],
      items: [
        { text: 'children', bucket: 1 },
        { text: 'book', bucket: 0 },
        { text: 'boxes', bucket: 1 },
        { text: 'man', bucket: 0 }
      ],
      hint: '“children” là số nhiều của “child”; “boxes” thêm -es; “book” và “man” là số ít.',
      explain: 'child → children (bất quy tắc), box → boxes (thêm -es); book và man là số ít. “Man” có số nhiều bất quy tắc là “men”.',
      vi: 'children, boxes: số nhiều; book, man: số ít.'
    },
    {
      id: 'b-w10', skill: 'write', cefr: 'A1', kind: 'type',
      title: 'Bạn thân nhất', task: 'Gõ từ còn thiếu vào chỗ trống',
      cueVi: 'Cô ấy là bạn thân nhất của tôi.',
      ask: 'Gõ dạng đúng của động từ trong ngoặc:',
      prompt: 'She ___ (be) my best friend.',
      accept: ['is'],
      hint: 'Chủ ngữ “She” đi với động từ “is” (be → is).',
      explain: '“She is my best friend.” = Cô ấy là bạn thân nhất của tôi. I am – He/She/It is – We/You/They are.',
      vi: 'Cô ấy là bạn thân nhất của tôi.'
    },

    /* ───────────── VIẾT · A2 (10 câu) ───────────── */
    {
      id: 'b-w11', skill: 'write', cefr: 'A2', kind: 'builder',
      title: 'Chưa từng đến Nhật', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Tôi chưa bao giờ đến Nhật Bản.',
      chips: ['been', 'never', 'to', 'I', 'have', 'Japan'],
      order: [3, 4, 1, 0, 2, 5],
      sentence: 'I have never been to Japan.',
      hint: 'Thì hiện tại hoàn thành: “have + never + V3 (been)”. “Have been to + nơi chốn” = đã từng đến đâu.',
      explain: '“I have never been to Japan.” = Tôi chưa bao giờ đến Nhật Bản. “Never” đứng giữa “have” và động từ V3.',
      vi: 'Tôi chưa bao giờ đến Nhật Bản.'
    },
    {
      id: 'b-w12', skill: 'write', cefr: 'A2', kind: 'builder',
      title: 'Nếu trời mưa', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Chúng tôi sẽ ở nhà nếu trời mưa.',
      chips: ['stay', 'rains', 'We', 'at', 'it', 'home', 'will', 'if'],
      order: [2, 6, 0, 3, 5, 7, 4, 1],
      sentence: 'We will stay at home if it rains.',
      hint: 'Câu điều kiện loại 1: “If + hiện tại đơn, will + V”. Ở đây mệnh đề “if” đứng sau: “We will stay at home if it rains.”',
      explain: '“We will stay at home if it rains.” = Chúng tôi sẽ ở nhà nếu trời mưa. Mệnh đề “if” dùng hiện tại đơn, mệnh đề chính dùng “will + V”.',
      vi: 'Chúng tôi sẽ ở nhà nếu trời mưa.'
    },
    {
      id: 'b-w13', skill: 'write', cefr: 'A2', kind: 'builder', unit: 'letters',
      title: 'Thời tiết', task: 'Xếp các chữ cái thành từ tiếng Anh đúng',
      ask: 'Xếp các chữ cái thành từ tiếng Anh hoàn chỉnh:',
      cueVi: 'Thời tiết (7 chữ cái)',
      chips: ['e', 'r', 'w', 't', 'a', 'e', 'h'],
      order: [2, 0, 4, 3, 6, 5, 1],
      sentence: 'weather',
      hint: '“wea-ther”: w-e-a-t-h-e-r.',
      explain: '“weather” = thời tiết. Phân biệt với “whether” (liệu rằng) — ở đây là danh từ “thời tiết”.',
      vi: 'Thời tiết.'
    },
    {
      id: 'b-w14', skill: 'write', cefr: 'A2', kind: 'cloze',
      title: 'Từ năm 2020', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Cô ấy đã học tiếng Anh từ năm 2020.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'She [0] studied English [1] 2020.',
      bank: ['has', 'since', 'have', 'for'],
      answers: [0, 1],
      hint: '“She” đi với “has”; “2020” là mốc thời gian → dùng “since” (for + khoảng thời gian).',
      explain: '“She has studied English since 2020.” = Cô ấy đã học tiếng Anh từ năm 2020. “Since + mốc thời gian”, “for + khoảng thời gian”.',
      vi: 'Cô ấy đã học tiếng Anh từ năm 2020.'
    },
    {
      id: 'b-w15', skill: 'write', cefr: 'A2', kind: 'cloze',
      title: 'Cuốn sách thú vị nhất', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Đây là cuốn sách thú vị nhất mà tôi từng đọc.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'This is [0] most interesting book I have [1] read.',
      bank: ['the', 'ever', 'a', 'never'],
      answers: [0, 1],
      hint: 'So sánh nhất với tính từ dài: “the most + tính từ”. “Have ever read” = từng đọc.',
      explain: '“This is the most interesting book I have ever read.” = Đây là cuốn sách thú vị nhất mà tôi từng đọc. “Ever” dùng trong câu so sánh nhất với “have/has + V3”.',
      vi: 'Đây là cuốn sách thú vị nhất mà tôi từng đọc.'
    },
    {
      id: 'b-w16', skill: 'write', cefr: 'A2', kind: 'cloze',
      title: 'Hôm qua trời mưa', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Hôm qua trời mưa to nên chúng tôi ở nhà.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'It [0] heavily yesterday, so we [1] at home.',
      bank: ['rained', 'stayed', 'rains', 'stay'],
      answers: [0, 1],
      hint: '“Yesterday” là dấu hiệu thì quá khứ đơn: rain → rained, stay → stayed.',
      explain: '“It rained heavily yesterday, so we stayed at home.” = Hôm qua trời mưa to nên chúng tôi ở nhà. Động từ có quy tắc thêm -ed ở quá khứ đơn.',
      vi: 'Hôm qua trời mưa to nên chúng tôi ở nhà.'
    },
    {
      id: 'b-w17', skill: 'write', cefr: 'A2', kind: 'sort',
      title: 'Cột 2 hay cột 3?', task: 'Phân loại dạng quá khứ của động từ bất quy tắc',
      ask: 'Phân loại dạng động từ: cột quá khứ (V2) hay phân từ hai (V3)?',
      buckets: [
        { label: 'Cột 2 (V2)', emoji: '⏪', sub: 'quá khứ đơn' },
        { label: 'Cột 3 (V3)', emoji: '✅', sub: 'phân từ hai' }
      ],
      items: [
        { text: 'went', bucket: 0 },
        { text: 'gone', bucket: 1 },
        { text: 'saw', bucket: 0 },
        { text: 'seen', bucket: 1 }
      ],
      hint: 'go → went (V2) → gone (V3); see → saw (V2) → seen (V3). V2 dùng cho quá khứ đơn, V3 dùng sau have/has.',
      explain: 'V2 (quá khứ đơn): went, saw. V3 (phân từ hai, dùng với have/has): gone, seen. Ví dụ: I went home / I have gone home.',
      vi: 'went, saw: V2; gone, seen: V3.'
    },
    {
      id: 'b-w18', skill: 'write', cefr: 'A2', kind: 'type',
      title: 'Mười năm ở đây', task: 'Gõ từ còn thiếu vào chỗ trống',
      cueVi: 'Tôi đã sống ở đây được mười năm.',
      ask: 'Gõ dạng đúng của động từ trong ngoặc:',
      prompt: 'I have ___ (live) here for ten years.',
      accept: ['lived'],
      hint: 'Thì hiện tại hoàn thành: have + V3. “Live” là động từ có quy tắc nên thêm -d: “lived”.',
      explain: '“I have lived here for ten years.” = Tôi đã sống ở đây được mười năm. “For + khoảng thời gian” đi với thì hiện tại hoàn thành.',
      vi: 'Tôi đã sống ở đây được mười năm.'
    },
    {
      id: 'b-w19', skill: 'write', cefr: 'A2', kind: 'match',
      title: 'Quá khứ bất quy tắc', task: 'Nối mỗi động từ với dạng quá khứ đơn đúng',
      ask: 'Nối mỗi động từ với dạng quá khứ đơn của nó:',
      left: ['go', 'buy', 'see', 'teach'],
      right: ['saw', 'went', 'taught', 'bought'],
      answer: [1, 3, 0, 2],
      hint: 'go → went; buy → bought; see → saw; teach → taught. Đây đều là động từ bất quy tắc.',
      explain: 'go → went, buy → bought, see → saw, teach → taught. Các động từ bất quy tắc không thêm -ed khi chia quá khứ.',
      vi: 'go → went; buy → bought; see → saw; teach → taught.'
    },
    {
      id: 'b-w20', skill: 'write', cefr: 'A2', kind: 'match',
      title: 'Nối hai nửa câu', task: 'Nối hai nửa câu để tạo câu hoàn chỉnh',
      ask: 'Nối hai nửa câu để tạo thành câu hoàn chỉnh:',
      left: ['I have lived here', 'If it rains,', 'She is taller', 'You should study'],
      right: ['we will stay at home.', 'than her sister.', 'since 2019.', 'harder for the exam.'],
      answer: [2, 0, 1, 3],
      hint: 'Chú ý thì của động từ và cấu trúc: “since + mốc thời gian”, “If + hiện tại đơn, will + V”, so sánh hơn “taller than”, “should + V”.',
      explain: 'I have lived here since 2019. / If it rains, we will stay at home. / She is taller than her sister. / You should study harder for the exam.',
      vi: 'Tôi đã sống ở đây từ 2019. / Nếu trời mưa, chúng tôi sẽ ở nhà. / Cô ấy cao hơn chị gái. / Bạn nên học chăm hơn cho kỳ thi.'
    },

    /* ───────────── NÓI · A1 (8 câu) ───────────── */
    {
      id: 'b-s01', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Chào hỏi lần đầu', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Minh', avatar: '👦', line: 'Hello! What’s your name?' },
      say: { text: 'My name is Lan. Nice to meet you!', vi: 'Tôi tên là Lan. Rất vui được gặp bạn!', keywords: ['name', 'lan', 'nice', 'meet', 'you'], need: 0.6 },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { text: 'Khi ai đó hỏi tên bạn và bạn muốn làm quen' },
        { text: 'Khi bạn muốn mượn bút của bạn cùng lớp' },
        { text: 'Khi bạn muốn than phiền về thời tiết' },
        { text: 'Khi bạn chuẩn bị đi ngủ' }
      ],
      answer: 0, eliminate: 2,
      hint: '“What’s your name?” là câu hỏi tên; đáp lại bằng “My name is …” rất lịch sự khi làm quen.',
      explain: '“My name is Lan. Nice to meet you!” = Tôi tên là Lan. Rất vui được gặp bạn!',
      vi: 'Tôi tên là Lan. Rất vui được gặp bạn!'
    },
    {
      id: 'b-s02', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Hỏi thăm bạn bè', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Anna', avatar: '👧', line: 'Hi, how are you today?' },
      say: { text: 'I’m fine, thank you. And you?', vi: 'Mình khỏe, cảm ơn bạn. Còn bạn thì sao?', keywords: ['fine', 'thank', 'you', 'and'], need: 0.6 },
      ask: 'Câu vừa luyện nói dùng để làm gì?',
      options: [
        { text: 'Để kể về một chuyến đi xa' },
        { text: 'Để trả lời khi được hỏi thăm sức khỏe và hỏi lại người kia' },
        { text: 'Để xin lỗi vì đi muộn' },
        { text: 'Để gọi món ăn' }
      ],
      answer: 1, eliminate: 3,
      hint: '“How are you?” là câu hỏi thăm sức khỏe; “I’m fine, thank you. And you?” là lời đáp quen thuộc.',
      explain: '“I’m fine, thank you. And you?” = Mình khỏe, cảm ơn bạn. Còn bạn thì sao?',
      vi: 'Mình khỏe, cảm ơn bạn. Còn bạn thì sao?'
    },
    {
      id: 'b-s03', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Xin lỗi vì đến muộn', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Cô giáo', avatar: '👩‍🏫', line: 'You are late today, Nam.' },
      say: { text: 'I’m sorry I’m late. The bus was late.', vi: 'Em xin lỗi vì đến muộn. Xe buýt bị muộn ạ.', keywords: ['sorry', 'late', 'bus', 'was'], need: 0.6 },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { text: 'Khi bạn muốn khen một bức tranh đẹp' },
        { text: 'Khi bạn hỏi giá tiền một món đồ' },
        { text: 'Khi bạn đến muộn và muốn xin lỗi, kèm lý do' },
        { text: 'Khi bạn muốn mời bạn đi ăn tối' }
      ],
      answer: 2, eliminate: 1,
      hint: '“I’m sorry” = xin lỗi; “I’m late” = tôi đến muộn; “because” hoặc câu sau giải thích lý do.',
      explain: '“I’m sorry I’m late. The bus was late.” = Em xin lỗi vì đến muộn. Xe buýt bị muộn ạ.',
      vi: 'Em xin lỗi vì đến muộn. Xe buýt bị muộn ạ.'
    },
    {
      id: 'b-s04', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Gọi đồ ăn sáng', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Cô bán hàng', avatar: '👩', line: 'Good morning! What would you like?' },
      say: { text: 'Can I have a sandwich and a glass of milk, please?', vi: 'Cho tôi một chiếc bánh sandwich và một ly sữa, làm ơn.', keywords: ['sandwich', 'glass', 'milk', 'please'], need: 0.6 },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { text: 'Khi bạn muốn mượn sách ở thư viện' },
        { text: 'Khi bạn muốn chỉ đường cho khách' },
        { text: 'Khi bạn muốn kể về gia đình mình' },
        { text: 'Khi bạn muốn gọi đồ ăn, thức uống ở quán' }
      ],
      answer: 3, eliminate: 0,
      hint: '“Can I have + món ăn/thức uống, please?” là mẫu câu gọi món lịch sự.',
      explain: '“Can I have a sandwich and a glass of milk, please?” = Cho tôi một chiếc bánh sandwich và một ly sữa nhé.',
      vi: 'Cho tôi một chiếc bánh sandwich và một ly sữa nhé.'
    },
    {
      id: 'b-s05', skill: 'speak', cefr: 'A1', kind: 'builder',
      title: 'Hỏi đường ngắn gọn', task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
      scene: { name: 'Khách du lịch', avatar: '🧑', line: 'Excuse me, I’m looking for the post office.' },
      say: { text: 'Go straight ahead and turn right.', vi: 'Đi thẳng rồi rẽ phải.', keywords: ['go', 'straight', 'ahead', 'turn', 'right'], need: 0.6 },
      ask: 'Xếp các thẻ từ thành câu chỉ đường hoàn chỉnh:',
      chips: ['turn', 'straight', 'and', 'Go', 'ahead', 'right'],
      order: [3, 1, 4, 2, 0, 5],
      sentence: 'Go straight ahead and turn right.',
      hint: 'Câu mệnh lệnh bắt đầu bằng động từ nguyên mẫu “Go”: “Go straight ahead and turn right.”',
      explain: '“Go straight ahead and turn right.” = Đi thẳng rồi rẽ phải.',
      vi: 'Đi thẳng rồi rẽ phải.'
    },
    {
      id: 'b-s06', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Chào tạm biệt', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn cùng lớp', avatar: '👦', line: 'See you tomorrow, Lan!' },
      say: { text: 'See you tomorrow! Bye!', vi: 'Ngày mai gặp lại nhé! Tạm biệt!', keywords: ['see', 'you', 'tomorrow', 'bye'], need: 0.6 },
      ask: 'Câu vừa luyện nói dùng khi nào?',
      options: [
        { text: 'Khi bạn chào tạm biệt và hẹn gặp lại ngày mai' },
        { text: 'Khi bạn muốn nhờ người khác giúp đỡ' },
        { text: 'Khi bạn muốn hỏi thời tiết' },
        { text: 'Khi bạn muốn mua quần áo' }
      ],
      answer: 0, eliminate: 1,
      hint: '“See you tomorrow!” = Ngày mai gặp lại nhé! “Bye!” = Tạm biệt!',
      explain: '“See you tomorrow! Bye!” = Ngày mai gặp lại nhé! Tạm biệt!',
      vi: 'Ngày mai gặp lại nhé! Tạm biệt!'
    },
    {
      id: 'b-s07', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Mời bạn đi chơi', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn thân', avatar: '👧', line: 'What are you doing this Sunday?' },
      say: { text: 'Let’s play badminton this Sunday!', vi: 'Chủ nhật này chúng mình đi chơi cầu lông nhé!', keywords: ['lets', 'play', 'badminton', 'sunday'], need: 0.6 },
      ask: 'Câu vừa luyện nói dùng để làm gì?',
      options: [
        { text: 'Để xin lỗi bạn' },
        { text: 'Để rủ bạn cùng làm gì đó' },
        { text: 'Để hỏi giá tiền' },
        { text: 'Để kể về một giấc mơ' }
      ],
      answer: 1, eliminate: 3,
      hint: '“Let’s + động từ nguyên mẫu” = “Chúng ta hãy cùng…”, dùng để rủ rê.',
      explain: '“Let’s play badminton this Sunday!” = Chủ nhật này chúng mình đi chơi cầu lông nhé!',
      vi: 'Chủ nhật này chúng mình đi chơi cầu lông nhé!'
    },
    {
      id: 'b-s08', skill: 'speak', cefr: 'A1', kind: 'mc',
      title: 'Khen món ăn ngon', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bà chủ nhà', avatar: '👵', line: 'Here is your pho. Enjoy your meal!' },
      say: { text: 'Thank you. It smells delicious!', vi: 'Cảm ơn bà. Món này thơm quá!', keywords: ['thank', 'you', 'smells', 'delicious'], need: 0.6 },
      ask: 'Câu “It smells delicious!” dùng để làm gì?',
      options: [
        { text: 'Để chê món ăn' },
        { text: 'Để hỏi công thức nấu ăn' },
        { text: 'Để khen món ăn có mùi thơm ngon' },
        { text: 'Để xin thêm nước' }
      ],
      answer: 2, eliminate: 0,
      hint: '“Delicious” = ngon; “smell” = có mùi. “It smells delicious!” là lời khen món ăn.',
      explain: '“It smells delicious!” = Món này thơm quá! “Smell + tính từ” dùng để nhận xét mùi.',
      vi: 'Cảm ơn bà. Món này thơm quá!'
    },

    /* ───────────── NÓI · A2 (8 câu) ───────────── */
    {
      id: 'b-s09', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Hỏi giá trong cửa hàng', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Nhân viên bán hàng', avatar: '🧑‍💼', line: 'Can I help you?' },
      say: { text: 'Yes, please. How much is this T-shirt?', vi: 'Vâng ạ. Chiếc áo phông này giá bao nhiêu?', keywords: ['how', 'much', 'this', 'tshirt'], need: 0.6 },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { text: 'Khi bạn muốn hỏi giá một món đồ' },
        { text: 'Khi bạn muốn chỉ đường' },
        { text: 'Khi bạn muốn đặt vé máy bay' },
        { text: 'Khi bạn muốn xin lỗi' }
      ],
      answer: 0, eliminate: 1,
      hint: '“How much is this …?” là mẫu câu hỏi giá. “Can I help you?” là lời chào của nhân viên.',
      explain: '“How much is this T-shirt?” = Chiếc áo phông này giá bao nhiêu?',
      vi: 'Chiếc áo phông này giá bao nhiêu?'
    },
    {
      id: 'b-s10', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Kể về kỳ nghỉ', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn nước ngoài', avatar: '🧑‍🦱', line: 'Where did you go last summer?' },
      say: { text: 'I went to Da Nang with my family. The beach was amazing!', vi: 'Tôi đã đến Đà Nẵng cùng gia đình. Bãi biển tuyệt vời!', keywords: ['went', 'da', 'nang', 'family', 'beach', 'amazing'], need: 0.55 },
      ask: 'Câu vừa luyện nói thuộc chủ đề nào?',
      options: [
        { text: 'Kể về một kỳ nghỉ trong quá khứ' },
        { text: 'Miêu tả thời khoá biểu hằng ngày' },
        { text: 'Xin lỗi vì đến muộn' },
        { text: 'Hỏi đường đến nhà ga' }
      ],
      answer: 0, eliminate: 1,
      hint: '“Last summer” là mùa hè trước; “went” là quá khứ của “go” — đang kể về kỳ nghỉ đã qua.',
      explain: '“I went to Da Nang with my family. The beach was amazing!” = Tôi đã đến Đà Nẵng cùng gia đình. Bãi biển tuyệt vời!',
      vi: 'Tôi đã đến Đà Nẵng cùng gia đình. Bãi biển tuyệt vời!'
    },
    {
      id: 'b-s11', skill: 'speak', cefr: 'A2', kind: 'builder',
      title: 'Đặt lịch hẹn', task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
      scene: { name: 'Lễ tân', avatar: '👩‍💼', line: 'When would you like to see the doctor?' },
      say: { text: 'Could I make an appointment for Wednesday morning?', vi: 'Tôi có thể đặt lịch hẹn vào sáng thứ Tư không?', keywords: ['could', 'make', 'appointment', 'wednesday', 'morning'], need: 0.55 },
      ask: 'Xếp các thẻ từ thành câu đặt lịch hẹn hoàn chỉnh:',
      chips: ['appointment', 'I', 'for', 'Could', 'an', 'make', 'Wednesday', 'morning'],
      order: [3, 1, 5, 4, 0, 2, 6, 7],
      sentence: 'Could I make an appointment for Wednesday morning?',
      hint: '“Could I + động từ nguyên mẫu …?” là câu hỏi lịch sự. “Make an appointment for + thời gian”.',
      explain: '“Could I make an appointment for Wednesday morning?” = Tôi có thể đặt lịch hẹn vào sáng thứ Tư không?',
      vi: 'Tôi có thể đặt lịch hẹn vào sáng thứ Tư không?'
    },
    {
      id: 'b-s12', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Đưa ra lời khuyên', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn cùng lớp', avatar: '👦', line: 'I always feel tired in the morning.' },
      say: { text: 'You should go to bed earlier and drink more water.', vi: 'Bạn nên đi ngủ sớm hơn và uống nhiều nước.', keywords: ['should', 'bed', 'earlier', 'drink', 'more', 'water'], need: 0.55 },
      ask: 'Bạn dùng câu vừa luyện nói để làm gì?',
      options: [
        { text: 'Để đưa ra lời khuyên cho bạn' },
        { text: 'Để xin lỗi bạn' },
        { text: 'Để kể một câu chuyện cười' },
        { text: 'Để hỏi đường' }
      ],
      answer: 0, eliminate: 1,
      hint: '“You should + động từ nguyên mẫu” là cấu trúc đưa lời khuyên.',
      explain: '“You should go to bed earlier and drink more water.” = Bạn nên đi ngủ sớm hơn và uống nhiều nước.',
      vi: 'Bạn nên đi ngủ sớm hơn và uống nhiều nước.'
    },
    {
      id: 'b-s13', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Gọi món ở quán cà phê', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Nhân viên quán', avatar: '🧑‍🍳', line: 'What can I get for you today?' },
      say: { text: 'I’d like a cup of coffee and a piece of cake, please.', vi: 'Tôi muốn một tách cà phê và một miếng bánh, làm ơn.', keywords: ['like', 'cup', 'coffee', 'piece', 'cake'], need: 0.55 },
      ask: 'Từ “a piece of cake” trong câu trên nghĩa là gì?',
      options: [
        { text: 'Một miếng bánh' },
        { text: 'Một tách trà' },
        { text: 'Một việc rất dễ dàng' },
        { text: 'Một ly nước ép' }
      ],
      answer: 0, eliminate: 3,
      hint: 'Trong quán cà phê, “a piece of cake” được hiểu theo nghĩa đen: một miếng bánh.',
      explain: '“A piece of cake” ở đây nghĩa đen là “một miếng bánh”. (Thành ngữ “a piece of cake” còn có nghĩa “việc dễ như ăn kẹo”.)',
      vi: 'Tôi muốn một tách cà phê và một miếng bánh, làm ơn.'
    },
    {
      id: 'b-s14', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Mời bạn đi ăn tối', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn mới quen', avatar: '👩', line: 'Are you free this Saturday evening?' },
      say: { text: 'Would you like to have dinner with us on Saturday?', vi: 'Bạn có muốn ăn tối cùng chúng tôi vào thứ Bảy không?', keywords: ['would', 'like', 'dinner', 'with', 'us', 'saturday'], need: 0.55 },
      ask: 'Câu vừa luyện nói dùng để làm gì?',
      options: [
        { text: 'Để từ chối lời mời' },
        { text: 'Để mời bạn đi ăn tối một cách lịch sự' },
        { text: 'Để xin lỗi vì không đến được' },
        { text: 'Để hỏi giá bữa tối' }
      ],
      answer: 1, eliminate: 0,
      hint: '“Would you like to + động từ nguyên mẫu …?” là lời mời lịch sự.',
      explain: '“Would you like to have dinner with us on Saturday?” = Bạn có muốn ăn tối cùng chúng tôi vào thứ Bảy không?',
      vi: 'Bạn có muốn ăn tối cùng chúng tôi vào thứ Bảy không?'
    },
    {
      id: 'b-s15', skill: 'speak', cefr: 'A2', kind: 'builder',
      title: 'Mô tả thời tiết', task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
      scene: { name: 'Bạn cùng phòng', avatar: '👦', line: 'What’s the weather like in Ha Noi today?' },
      say: { text: 'It is sunny and very hot today.', vi: 'Hôm nay trời nắng và rất nóng.', keywords: ['sunny', 'very', 'hot', 'today'], need: 0.6 },
      ask: 'Xếp các thẻ từ thành câu mô tả thời tiết hoàn chỉnh:',
      chips: ['very', 'is', 'sunny', 'It', 'hot', 'and', 'today'],
      order: [3, 1, 2, 5, 0, 4, 6],
      sentence: 'It is sunny and very hot today.',
      hint: 'Cấu trúc “It is + tính từ thời tiết + and + tính từ + today”.',
      explain: '“It is sunny and very hot today.” = Hôm nay trời nắng và rất nóng.',
      vi: 'Hôm nay trời nắng và rất nóng.'
    },
    {
      id: 'b-s16', skill: 'speak', cefr: 'A2', kind: 'mc',
      title: 'Chúc mừng chiến thắng', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn cùng đội', avatar: '👦', line: 'We won the football match!' },
      say: { text: 'Congratulations! That’s wonderful news!', vi: 'Chúc mừng nhé! Đó là tin tuyệt vời!', keywords: ['congratulations', 'wonderful', 'news'], need: 0.6 },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { text: 'Khi bạn chia buồn cùng ai đó' },
        { text: 'Khi bạn muốn hỏi bài tập' },
        { text: 'Khi bạn chúc mừng thành công của ai đó' },
        { text: 'Khi bạn muốn mượn xe đạp' }
      ],
      answer: 2, eliminate: 0,
      hint: '“Congratulations!” là lời chúc mừng khi người khác thành công hoặc thắng lợi.',
      explain: '“Congratulations! That’s wonderful news!” = Chúc mừng nhé! Đó là tin tuyệt vời!',
      vi: 'Chúc mừng nhé! Đó là tin tuyệt vời!'
    },

    /* ══════════ B1 · NGHE ══════════ */
    {
      id: 'b-l19', skill: 'listen', cefr: 'B1', kind: 'mc',
      title: 'Kế hoạch cuối tuần', audio: { text: 'I am going to visit my aunt in Da Nang this weekend because she has been ill.', rate: 0.9 },
      ask: 'Nghe và chọn lý do người nói sẽ đi thăm cô:',
      options: [
        { text: 'Cô ấy đã bị ốm.' },
        { text: 'Cô ấy rất vui.' },
        { text: 'Người nói phải học bài.' },
        { text: 'Cô ấy sống ở Đà Nẵng từ lâu.' }
      ],
      answer: 0, eliminate: 2,
      hint: 'Nghe kỹ "because she has been ill" — lý do là cô ấy bị ốm.',
      explain: '"I am going to visit my aunt in Da Nang this weekend because she has been ill." — Tôi sẽ đi thăm cô ở Đà Nẵng cuối tuần này vì cô ấy đã bị ốm.',
      vi: 'Tôi sẽ đi thăm cô ở Đà Nẵng cuối tuần này vì cô ấy đã bị ốm.'
    },
    {
      id: 'b-l20', skill: 'listen', cefr: 'B1', kind: 'mc',
      title: 'Hỏi đường', audio: { text: 'Excuse me, could you tell me how I can get to the train station? I am in a hurry.', rate: 0.9 },
      ask: 'Người nói muốn làm gì:',
      options: [
        { text: 'Hỏi đường đến ga tàu.' },
        { text: 'Hỏi giờ.' },
        { text: 'Mua vé tàu.' },
        { text: 'Bắt taxi.' }
      ],
      answer: 0, eliminate: 3,
      hint: '"how I can get to the train station" = làm sao để đến ga tàu.',
      explain: '"Excuse me, could you tell me how I can get to the train station? I am in a hurry." — Xin lỗi, bạn có thể chỉ cho tôi cách đến ga tàu không? Tôi đang gấp.',
      vi: 'Xin lỗi, bạn có thể chỉ cho tôi cách đến ga tàu không? Tôi đang gấp.'
    },
    {
      id: 'b-l21', skill: 'listen', cefr: 'B1', kind: 'mc',
      title: 'Đổi ý tưởng', audio: { text: 'At first I wanted to study engineering, but I decided to change and study design instead.', rate: 0.9 },
      ask: 'Cuối cùng người nói chọn học gì:',
      options: [
        { text: 'Thiết kế.' },
        { text: 'Kỹ thuật.' },
        { text: 'Y tế.' },
        { text: 'Ngôn ngữ.' }
      ],
      answer: 0, eliminate: 1,
      hint: 'Nghe "decided to change and study design instead" — quyết định đổi sang học thiết kế.',
      explain: '"At first I wanted to study engineering, but I decided to change and study design instead." — Ban đầu tôi muốn học kỹ thuật, nhưng tôi quyết định đổi sang học thiết kế.',
      vi: 'Ban đầu tôi muốn học kỹ thuật, nhưng tôi quyết định đổi sang học thiết kế.'
    },
    {
      id: 'b-l22', skill: 'listen', cefr: 'B1', kind: 'mc',
      title: 'Lời khuyên', audio: { text: 'If I were you, I would save some money before booking the trip, because flights are expensive now.', rate: 0.9 },
      ask: 'Người nói khuyên nên làm gì trước khi đặt vé:',
      options: [
        { text: 'Tiết kiệm một khoản tiền.' },
        { text: 'Hủy chuyến đi.' },
        { text: 'Mua vé ngay lập tức.' },
        { text: 'Đi bằng tàu thay vì máy bay.' }
      ],
      answer: 0, eliminate: 2,
      hint: '"I would save some money before booking the trip" — nên tiết kiệm tiền trước.',
      explain: '"If I were you, I would save some money before booking the trip, because flights are expensive now." — Nếu tôi là bạn, tôi sẽ tiết kiệm một khoản trước khi đặt vé, vì giá vé máy bay đang đắt.',
      vi: 'Nếu tôi là bạn, tôi sẽ tiết kiệm một khoản trước khi đặt vé, vì giá vé máy bay đang đắt.'
    },
    {
      id: 'b-l23', skill: 'listen', cefr: 'B1', kind: 'mc',
      title: 'Trễ công việc', audio: { text: 'I am sorry I am late. I missed the bus and had to wait twenty minutes for the next one.', rate: 0.88 },
      ask: 'Vì sao người nói đến muộn:',
      options: [
        { text: 'Bắt nhầm chuyến và phải đợi chuyến tiếp.' },
        { text: 'Xe bus bị hỏng giữa đường.' },
        { text: 'Kẹt đường suốt một tiếng.' },
        { text: 'Thức dậy quá muộn.' }
      ],
      answer: 0, eliminate: 3,
      hint: '"I missed the bus and had to wait twenty minutes for the next one" — lỡ xe, phải đợi chuyến tiếp 20 phút.',
      explain: '"I am sorry I am late. I missed the bus and had to wait twenty minutes for the next one." — Xin lỗi tôi đến muộn. Tôi lỡ mất xe buýt và phải đợi hai mươi phút cho chuyến tiếp theo.',
      vi: 'Xin lỗi tôi đến muộn. Tôi lỡ mất xe buýt và phải đợi hai mươi phút cho chuyến tiếp theo.'
    },
    {
      id: 'b-l24', skill: 'listen', cefr: 'B1', kind: 'mc',
      title: 'Dọn nhà mới', audio: { text: 'We have just moved into our new house. We are tired, but we are happy to have a garden now.', rate: 0.9 },
      ask: 'Người nói vừa làm gì:',
      options: [
        { text: 'Vừa chuyển vào nhà mới.' },
        { text: 'Đã sửa lại nhà cũ.' },
        { text: 'Đang tìm nhà mới.' },
        { text: 'Vừa xây một cái vườn.' }
      ],
      answer: 0, eliminate: 1,
      hint: '"We have just moved into our new house" — vừa chuyển vào nhà mới.',
      explain: '"We have just moved into our new house. We are tired, but we are happy to have a garden now." — Chúng tôi vừa chuyển vào nhà mới. Chúng tôi mệt, nhưng vui vì giờ có vườn.',
      vi: 'Chúng tôi vừa chuyển vào nhà mới. Chúng tôi mệt, nhưng vui vì giờ có vườn.'
    },

    /* ══════════ B1 · NGHE · xếp thẻ từ ══════════ */
    {
      id: 'b-l25', skill: 'listen', cefr: 'B1', kind: 'builder',
      title: 'Học được ba năm', audio: { text: 'I have been learning English for three years.', rate: 0.85 },
      ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['English', 'for', 'years', 'learning', 'I', 'have', 'been', 'three'],
      order: [4, 5, 6, 3, 0, 1, 7, 2],
      sentence: 'I have been learning English for three years.',
      hint: 'Thì hiện tại hoàn thành tiếp diễn: have/has been + V-ing. “for three years” = trong ba năm.',
      explain: '“I have been learning English for three years.” = Tôi đã và đang học tiếng Anh được ba năm. Cấu trúc: have been + V-ing chỉ hành động kéo dài từ quá khứ đến hiện tại.',
      vi: 'Tôi đã và đang học tiếng Anh được ba năm.'
    },
    {
      id: 'b-l26', skill: 'listen', cefr: 'B1', kind: 'builder',
      title: 'Dự báo trời mưa', audio: { text: 'If it rains tomorrow, we will stay at home.', rate: 0.88 },
      ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['home', 'tomorrow', 'If', 'stay', 'we', 'at', 'it', 'rains', 'will'],
      order: [2, 6, 7, 1, 4, 8, 3, 5, 0],
      sentence: 'If it rains tomorrow, we will stay at home.',
      hint: 'Câu điều kiện loại 1: If + hiện tại simple, will + V. “stay at home” = ở nhà.',
      explain: '“If it rains tomorrow, we will stay at home.” = Nếu ngày mai trời mưa, chúng ta sẽ ở nhà. Sau “if” dùng thì hiện tại, sau đó dùng “will + V”.',
      vi: 'Nếu ngày mai trời mưa, chúng ta sẽ ở nhà.'
    },
    {
      id: 'b-l27', skill: 'listen', cefr: 'B1', kind: 'builder',
      title: 'Lời kể lại', audio: { text: 'She asked me where I lived.', rate: 0.88 },
      ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['lived', 'where', 'me', 'She', 'asked', 'I'],
      order: [3, 4, 2, 1, 5, 0],
      sentence: 'She asked me where I lived.',
      hint: 'Câu kểại (reported speech): “asked me where I lived” — hỏi tôi rằng tôi sống ở đâu. Động từ lùi thì: live → lived.',
      explain: '“She asked me where I lived.” = Cô ấy hỏi tôi là tôi sống ở đâu. Khi kể lại câu hỏi, động từ thường lùi về quá khứ (live → lived).',
      vi: 'Cô ấy hỏi tôi là tôi sống ở đâu.'
    },

    /* ══════════ B1 · ĐỌC · suy luận ══════════ */
    {
      id: 'b-r19', skill: 'read', cefr: 'B1', kind: 'mc',
      title: 'Email về chuyến đi', task: 'Đọc email và trả lời câu hỏi',
      passage: {
        type: 'email', tag: '📧 Email', to: 'From: Maria · To: Ba', greet: 'Hi Ba,',
        lines: ["I've already booked our hotel in Da Nang, and I found a great place to rent a motorbike. However, I'm worried about the weather — the forecast says it might rain a lot next week. What do you think we should do?"],
        sign: '— Maria'
      },
      ask: 'What is Maria worried about?',
      askVi: 'Maria lo lắng về điều gì?',
      options: [
        { id: 'a', text: 'The hotel is too expensive.' },
        { id: 'b', text: 'It might rain a lot next week.' },
        { id: 'c', text: 'She cannot find a motorbike.' },
        { id: 'd', text: 'Ba does not like Da Nang.' }
      ],
      answer: 1, eliminate: 0,
      hint: 'Tìm cụm “I’m worried about” — cô ấy lo về thời tiết: “it might rain a lot next week”.',
      explain: '“I’m worried about the weather — the forecast says it might rain a lot next week.” — Tôi lo về thời tiết — dự báo nói rằng có thể mưa nhiều vào tuần tới.',
      vi: 'Tuần tới có thể mưa nhiều.'
    },
    {
      id: 'b-r20', skill: 'read', cefr: 'B1', kind: 'mc',
      title: 'Thông báo tình nguyện', task: 'Đọc thông báo và trả lời câu hỏi',
      passage: {
        type: 'notice', tag: '📢 Thông báo', to: 'Nhóm tình nguyện thư viện', greet: 'Hello everyone,',
        lines: ["Our book-drive weekend is set for Saturday and Sunday. If you would like to help, please bring a bag of old books and come to the community centre at 9 a.m. on Saturday. You do not need any experience — we will show you everything."],
        sign: '— Nhóm tổ chức'
      },
      ask: 'What do we know about the book-drive?',
      askVi: 'Chúng ta biết gì về hoạt động quyên góp sách?',
      options: [
        { id: 'a', text: 'You need experience to join.' },
        { id: 'b', text: 'It only happens on Sunday.' },
        { id: 'c', text: 'Helpers should bring old books.' },
        { id: 'd', text: 'It starts at 9 p.m.' }
      ],
      answer: 2, eliminate: 0,
      hint: '“please bring a bag of old books” — người tham gia mang theo sách cũ. Không cần kinh nghiệm, diễn ra cả hai ngày, bắt đầu 9 giờ sáng.',
      explain: '“If you would like to help, please bring a bag of old books...” — Nếu bạn muốn giúp đỡ, hãy mang theo một túi sách cũ. Thông báo khẳng định người tham gia không cần kinh nghiệm.',
      vi: 'Người tham gia nên mang theo sách cũ.'
    },
    {
      id: 'b-r21', skill: 'read', cefr: 'B1', kind: 'mc',
      title: 'Buổi đầu đi làm', task: 'Đọc đoạn kể và trả lời câu hỏi',
      passage: {
        type: 'story', tag: '📖 Đoạn kể', to: 'Nhật ký của Trang', greet: 'Monday,',
        lines: ["Today was my first day at the new café. I was a little nervous because I had never served coffee before. My manager was patient, though, and she showed me every step. By the end of the day, I finally felt proud of myself."],
        sign: '— Trang'
      },
      ask: 'How did Trang feel at the end of the day?',
      askVi: 'Cuối ngày, Trang cảm thấy thế nào?',
      options: [
        { id: 'a', text: 'She felt proud of herself.' },
        { id: 'b', text: 'She felt very nervous.' },
        { id: 'c', text: 'She was angry with her manager.' },
        { id: 'd', text: 'She was scared of serving coffee.' } ],
      answer: 0, eliminate: 1,
      hint: 'Câu cuối: “I finally felt proud of myself” — cuối cùng cô ấy tự hào về bản thân. Sự lo lắng chỉ là lúc mới đầu.',
      explain: '“By the end of the day, I finally felt proud of myself.” — Đến cuối ngày, cô ấy cuối cùng đã cảm thấy tự hào về bản thân. Ban đầu hơi lo vì chưa từng phục vụ cà phê, nhưng quản lý rất kiên nhẫn.',
      vi: 'Cô ấy cảm thấy tự hào về bản thân.'
    },

    /* ══════════ B1 · ĐỌC · điền khuyết ══════════ */
    {
      id: 'b-r24', skill: 'read', cefr: 'B1', kind: 'cloze',
      title: 'Lịch hoạt động câu lạc bộ', task: 'Đọc lịch và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'Our club meets [0] Monday and Wednesday. We meet [1] the library room because it is quieter, and we always finish [2] 5 p.m.',
      bank: ['on', 'in', 'at', 'by'],
      answers: [0, 1, 2],
      hint: 'Ngày dùng “on” (on Monday); trong phòng dùng “in” (in the room); giờ cụ thể dùng “at” (at 5 p.m.).',
      explain: '“Our club meets on Monday and Wednesday. We meet in the library room because it is quieter, and we always finish at 5 p.m.” — Câu lạc bộ của chúng tôi gặp nhau vào thứ Hai và thứ Tư. Chúng tôi gặp trong phòng thư viện vì nó yên hơn, và luôn kết thúc lúc 5 giờ chiều.',
      vi: 'Câu lạc bộ gặp nhau vào thứ Hai và thứ Tư, trong phòng thư viện, kết thúc lúc 5 giờ chiều.'
    },
    {
      id: 'b-r25', skill: 'read', cefr: 'B1', kind: 'cloze',
      title: 'Trả lời email của bạn', task: 'Đọc email và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'Thanks for your email! I have [0] finished my homework, [1] I can join the trip. However, I [2] stay long because I have exams next week.',
      bank: ['just', 'so', "can't", 'but'],
      answers: [0, 1, 2],
      hint: '“have just finished” = vừa mới xong; “so” = vì vậy nên có thể đi; “can’t stay long” = không thể ở lâu.',
      explain: '“Thanks for your email! I have just finished my homework, so I can join the trip. However, I can’t stay long because I have exams next week.” — Cảm ơn bạn vì đã gửi email! Tôi vừa mới xong bài tập, nên tôi có thể đi chuyến đi. Tuy nhiên, tôi không thể ở lâu vì tuần tới có thi.',
      vi: 'Tôi vừa xong bài tập nên có thể đi chuyến đi, nhưng không thể ở lâu vì tuần tới có thi.'
    },
    {
      id: 'b-r26', skill: 'read', cefr: 'B1', kind: 'cloze',
      title: 'Chuyến đi trong quá khứ', task: 'Đọc đoạn kể và điền từ còn thiếu',
      sample: 'read',
      ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
      text: 'Last summer, we [0] to Hue. We [1] visited the old town and [2] many delicious dishes there.',
      bank: ['went', 'all', 'ate', 'go'],
      answers: [0, 1, 2],
      hint: '“went” là quá khứ của “go” (we went to Hue); “all visited” = tất cả đều thăm; “ate” là quá khứ của “eat”.',
      explain: '“Last summer, we went to Hue. We all visited the old town and ate many delicious dishes there.” — Mùa hè năm ngoái, chúng tôi đi Huế. Tất cả đều thăm khu phố cổ và ăn nhiều món ngon ở đó.',
      vi: 'Mùa hè năm ngoái chúng tôi đi Huế, thăm khu phố cổ và ăn nhiều món ngon.'
    },

    /* ══════════ B1 · VIẾT · xếp thẻ từ ══════════ */
    {
      id: 'b-w21', skill: 'write', cefr: 'B1', kind: 'builder',
      title: 'Làm việc từ năm 2020', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Tôi đã làm việc ở đây từ năm 2020.',
      chips: ['working', 'have', 'been', 'I', 'here', 'since', '2020'],
      order: [3, 1, 2, 0, 4, 5, 6],
      sentence: 'I have been working here since 2020.',
      hint: 'Thì hiện tại hoàn thành tiếp diễn: “have been + V-ing”. “since + mốc thời gian” (since 2020) đi với thì này.',
      explain: '“I have been working here since 2020.” = Tôi đã làm việc ở đây từ năm 2020. Hành động bắt đầu quá khứ và còn tiếp diễn đến hiện tại.',
      vi: 'Tôi đã làm việc ở đây từ năm 2020.'
    },
    {
      id: 'b-w22', skill: 'write', cefr: 'B1', kind: 'builder',
      title: 'Mệnh đề quan hệ', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Người phụ nữ sống cạnh nhà là bác sĩ.',
      chips: ['woman', 'doctor', 'who', 'The', 'lives', 'is', 'a', 'next', 'door'],
      order: [3, 0, 2, 4, 7, 8, 5, 6, 1],
      sentence: 'The woman who lives next door is a doctor.',
      hint: 'Mệnh đề quan hệ: “who lives next door” bổ sung cho “the woman”. “next door” = cạnh nhà.',
      explain: '“The woman who lives next door is a doctor.” = Người phụ nữ sống cạnh nhà là bác sĩ. “Who” thay cho người, đứng ngay sau danh từ chỉ người.',
      vi: 'Người phụ nữ sống cạnh nhà là bác sĩ.'
    },
    {
      id: 'b-w23', skill: 'write', cefr: 'B1', kind: 'builder',
      title: 'Câu bị động', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Xe đạp của tôi đã bị mất trộm hôm qua.',
      chips: ['bike', 'was', 'My', 'stolen', 'yesterday'],
      order: [2, 0, 1, 3, 4],
      sentence: 'My bike was stolen yesterday.',
      hint: 'Câu bị động ở quá khứ đơn: “was/were + V3 (stolen)”. Không cần nêu kẻ trộm.',
      explain: '“My bike was stolen yesterday.” = Xe đạp của tôi đã bị mất trộm hôm qua. Công thức bị động: was + V3.',
      vi: 'Xe đạp của tôi đã bị mất trộm hôm qua.'
    },
    {
      id: 'b-w24', skill: 'write', cefr: 'B1', kind: 'builder',
      title: 'Đoán về quá khứ', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Chắc cô ấy đã quên cuộc họp của chúng tôi rồi.',
      chips: ['must', 'have', 'forgotten', 'She', 'our', 'meeting'],
      order: [3, 0, 1, 2, 4, 5],
      sentence: 'She must have forgotten our meeting.',
      hint: 'Đoán chắc chắn về việc đã qua: “must have + V3 (forgotten)”.',
      explain: '“She must have forgotten our meeting.” = Chắc cô ấy đã quên cuộc họp của chúng tôi rồi. “Must have + V3” dùng để suy đoán có độ chắc chắn cao.',
      vi: 'Chắc cô ấy đã quên cuộc họp của chúng tôi rồi.'
    },
    {
      id: 'b-w25', skill: 'write', cefr: 'B1', kind: 'builder',
      title: 'Mong gặp lại', task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
      ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
      cueVi: 'Tôi mong được gặp lại bạn.',
      chips: ['forward', 'looking', 'to', 'seeing', 'I', 'am', 'you', 'again'],
      order: [4, 5, 1, 0, 2, 3, 6, 7],
      sentence: 'I am looking forward to seeing you again.',
      hint: 'Cụm “look forward to + V-ing” = mong đợi làm gì. Sau “to” là động từ V-ing (seeing), không phải nguyên mẫu.',
      explain: '“I am looking forward to seeing you again.” = Tôi mong được gặp lại bạn. Đây là mẫu câu lịch sự hay dùng khi chia tay hoặc viết thư.',
      vi: 'Tôi mong được gặp lại bạn.'
    },

    /* ══════════ B1 · VIẾT · điền khuyết ══════════ */
    {
      id: 'b-w26', skill: 'write', cefr: 'B1', kind: 'cloze',
      title: 'Câu điều kiện loại 2', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Nếu tôi có tiền, tôi sẽ mua một ngôi nhà lớn.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'If I [0] rich, I [1] buy a big house.',
      bank: ['were', 'would', 'was', 'will'],
      answers: [0, 1],
      hint: 'Câu điều kiện loại 2: “If + quá khứ đơn (were), would + V”. Với “to be”, dùng “were” cho mọi ngôi.',
      explain: '“If I were rich, I would buy a big house.” = Nếu tôi có tiền, tôi sẽ mua một ngôi nhà lớn. Điều kiện loại 2 nói về tình huống không thật ở hiện tại.',
      vi: 'Nếu tôi có tiền, tôi sẽ mua một ngôi nhà lớn.'
    },
    {
      id: 'b-w27', skill: 'write', cefr: 'B1', kind: 'cloze',
      title: 'Đại từ quan hệ & superlative', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Đây là bài hát cô ấy hát ở bữa tiệc. Đó là bài hát hay nhất tôi từng nghe.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'This is the song [0] she sang at the party. It is the [1] beautiful song I have ever heard.',
      bank: ['that', 'most', 'who', 'more'],
      answers: [0, 1],
      hint: '“that/which” thay cho đồ vật (the song); superlative: “the most + tính từ” đi với “ever heard”.',
      explain: '“This is the song that she sang at the party. It is the most beautiful song I have ever heard.” — Đây là bài hát cô ấy hát ở bữa tiệc. Đó là bài hát hay nhất tôi từng nghe.',
      vi: 'Đây là bài hát cô ấy hát ở bữa tiệc. Đó là bài hát hay nhất tôi từng nghe.'
    },
    {
      id: 'b-w28', skill: 'write', cefr: 'B1', kind: 'cloze',
      title: 'V-ing hay to + V?', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Tôi thích đọc sách và tôi đã quyết định mua cuốn này.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'I enjoy [0] books and I decided [1] this one.',
      bank: ['reading', 'to buy', 'to read', 'buying'],
      answers: [0, 1],
      hint: '“enjoy + V-ing” (enjoy reading); “decide + to + V” (decide to buy). Hai động từ này đi với hai cấu trúc khác nhau.',
      explain: '“I enjoy reading books and I decided to buy this one.” = Tôi thích đọc sách và đã quyết định mua cuốn này. enjoy + V-ing; decide + to + V.',
      vi: 'Tôi thích đọc sách và đã quyết định mua cuốn này.'
    },
    {
      id: 'b-w29', skill: 'write', cefr: 'B1', kind: 'cloze',
      title: 'Thói quen trong quá khứ', task: 'Chọn từ đúng để hoàn thành câu',
      cueVi: 'Khi tôi còn nhỏ, tôi hay chơi ngoài trời mỗi ngày, nhưng giờ tôi không chơi nhiều nữa.',
      ask: 'Chọn từ đúng để điền vào chỗ trống:',
      text: 'When I was young, I [0] play outside every day, but I [1] play much now.',
      bank: ['would', "don't", 'will', 'use'],
      answers: [0, 1],
      hint: '“would + V” nói thói quen đã qua (giống “used to”); hiện tại phủ định với “I” dùng “don’t”.',
      explain: '“When I was young, I would play outside every day, but I don’t play much now.” = Khi còn nhỏ, tôi hay chơi ngoài trời mỗi ngày, nhưng giờ không chơi nhiều nữa.',
      vi: 'Khi còn nhỏ, tôi hay chơi ngoài trời mỗi ngày, nhưng giờ không chơi nhiều nữa.'
    },

    /* ══════════ B1 · VIẾT · phân loại ══════════ */
    {
      id: 'b-w30', skill: 'write', cefr: 'B1', kind: 'sort',
      title: 'Giới từ đi với động từ', task: 'Phân loại động từ theo giới từ đi kèm',
      ask: 'Phân loại động từ theo giới từ đi kèm:',
      buckets: [
        { label: '+ in', emoji: '🔷', sub: 'interested ___ reading' },
        { label: '+ on', emoji: '🔶', sub: 'depend ___ the weather' }
      ],
      items: [
        { text: 'interested', bucket: 0 },
        { text: 'believe', bucket: 0 },
        { text: 'depend', bucket: 1 },
        { text: 'rely', bucket: 1 }
      ],
      hint: 'interested in, believe in (+ in); depend on, rely on (+ on). Học giới từ kèm theo động từ.',
      explain: 'interested in / believe in (+ in); depend on / rely on (+ on). Với nhóm B1, giới từ đi với động từ cần học thuộc như một cụm.',
      vi: 'interested in, believe in (+ in); depend on, rely on (+ on).'
    },
    {
      id: 'b-w31', skill: 'write', cefr: 'B1', kind: 'sort',
      title: 'Tính từ -ing và -ed', task: 'Phân loại tính từ theo cách dùng',
      ask: 'Phân loại tính từ theo nhóm:',
      buckets: [
        { label: '-ing · tả sự vật', emoji: '🎬', sub: 'The film was ___' },
        { label: '-ed · tả cảm xúc người', emoji: '🙂', sub: 'I felt ___' }
      ],
      items: [
        { text: 'boring', bucket: 0 },
        { text: 'bored', bucket: 1 },
        { text: 'exciting', bucket: 0 },
        { text: 'excited', bucket: 1 }
      ],
      hint: 'Tính từ -ing tả thứ gây cảm giác (a boring film); -ed tả người đang có cảm xúc đó (I am bored).',
      explain: 'a boring / exciting film (sự vật dùng -ing); I am bored / excited (người dùng -ed). Đây là cặp tính từ B1 rất hay bị nhầm.',
      vi: 'Sự vật: boring, exciting; cảm xúc người: bored, excited.'
    },
    {
      id: 'b-w32', skill: 'write', cefr: 'B1', kind: 'sort',
      title: 'Từ nối bổ sung & tương phản', task: 'Phân loại từ nối theo chức năng',
      ask: 'Phân loại từ nối theo chức năng:',
      buckets: [
        { label: 'Bổ sung', emoji: '➕', sub: 'I like tea ___ coffee' },
        { label: 'Tương phản', emoji: '🔀', sub: 'It is cheap, ___ heavy' }
      ],
      items: [
        { text: 'and', bucket: 0 },
        { text: 'also', bucket: 0 },
        { text: 'but', bucket: 1 },
        { text: 'however', bucket: 1 }
      ],
      hint: 'and / also diễn đạt bổ sung; but / however diễn đạt tương phản. Lưu ý: “however” thường đứng đầu câu mới.',
      explain: 'and, also (bổ sung); but, however (tương phản). Ví dụ: “The bag is cheap, however it is heavy.” — Tuy nhiên, “however” thường nối hai câu riêng.',
      vi: 'and, also (bổ sung); but, however (tương phản).'
    },

    /* ══════════ B1 · VIẾT · nối cặp ══════════ */
    {
      id: 'b-w33', skill: 'write', cefr: 'B1', kind: 'match',
      title: 'Phrasal verbs quen thuộc', task: 'Nối phrasal verb với nghĩa của nó',
      ask: 'Nối mỗi phrasal verb với nghĩa đúng:',
      left: ['give up', 'look after', 'run out of', 'put up with'],
      right: ['take care of', 'tolerate', 'stop doing something', 'have none left'],
      answer: [2, 0, 3, 1],
      hint: 'give up = bỏ cuộc; look after = chăm sóc; run out of = hết (không còn); put up with = chịu đựng.',
      explain: 'give up (bỏ cuộc), look after (chăm sóc), run out of (hết), put up with (chịu đựng). Phrasal verbs là một trọng tâm lớn ở trình độ B1.',
      vi: 'give up = bỏ cuộc; look after = chăm sóc; run out of = hết; put up with = chịu đựng.'
    },
    {
      id: 'b-w34', skill: 'write', cefr: 'B1', kind: 'match',
      title: 'Cụm động từ - danh từ', task: 'Nối danh từ với động từ đi kèm đúng',
      ask: 'Nối mỗi danh từ với động từ đi kèm nó:',
      left: ['a photo', 'a mistake', 'homework', 'a shower'],
      right: ['do', 'take', 'have', 'make'],
      answer: [2, 3, 0, 1],
      hint: 'take a photo; make a mistake; do homework; have a shower. Đây là các collocation (cụm từ cố định) trong tiếng Anh.',
      explain: 'take a photo, make a mistake, do homework, have a shower. Các collocation là cặp từ đi với nhau cố định — học cả cụm, không dịch từng từ.',
      vi: 'take a photo; make a mistake; do homework; have a shower.'
    },

    /* ══════════ B1 · VIẾT · gõ đáp án ══════════ */
    {
      id: 'b-t01', skill: 'write', cefr: 'B1', kind: 'type',
      title: 'Sống ở đây năm năm', task: 'Gõ dạng đúng của động từ trong ngoặc',
      cueVi: 'Tôi đã sống ở TP.HCM được năm năm rồi.',
      ask: 'Gõ dạng đúng của động từ trong ngoặc:',
      prompt: 'I ___ (live) in Sai Gon for five years.',
      accept: ['have lived'],
      hint: '“for five years” → thì hiện tại hoàn thành: have/has + V3. Chủ ngữ “I” dùng “have lived”.',
      explain: '“I have lived in Sai Gon for five years.” = Tôi đã sống ở TP.HCM được năm năm rồi. Với “for + khoảng thời gian”, dùng hiện tại hoàn thành.',
      vi: 'Tôi đã sống ở TP.HCM được năm năm rồi.'
    },
    {
      id: 'b-t02', skill: 'write', cefr: 'B1', kind: 'type',
      title: 'Nếu tôi là bạn', task: 'Gõ dạng đúng của động từ trong ngoặc',
      cueVi: 'Nếu tôi là bạn, tôi sẽ học chăm hơn.',
      ask: 'Gõ dạng đúng của động từ trong ngoặc:',
      prompt: 'If I ___ (be) you, I would study harder.',
      accept: ['were', 'was'],
      hint: 'Câu điều kiện loại 2: If + quá khứ đơn. Với “to be”, dùng “were” cho mọi ngôi (informally “was” cũng được).',
      explain: '“If I were you, I would study harder.” = Nếu tôi là bạn, tôi sẽ học chăm hơn. “If I were you” là mẫu câu khuyên bảo rất phổ biến.',
      vi: 'Nếu tôi là bạn, tôi sẽ học chăm hơn.'
    },
    {
      id: 'b-t03', skill: 'write', cefr: 'B1', kind: 'type',
      title: 'Ngôi nhà được xây năm 1990', task: 'Gõ dạng đúng của động từ trong ngoặc',
      cueVi: 'Ngôi nhà được xây vào năm 1990.',
      ask: 'Gõ dạng đúng của động từ trong ngoặc:',
      prompt: 'The house ___ (build) in 1990.',
      accept: ['was built'],
      hint: 'Câu bị động ở quá khứ đơn: was/were + V3. “The house” (số nhiều? không — số ít) → “was built”.',
      explain: '“The house was built in 1990.” = Ngôi nhà được xây vào năm 1990. Bị động: be + V3 (build → built).',
      vi: 'Ngôi nhà được xây vào năm 1990.'
    },
    {
      id: 'b-t04', skill: 'write', cefr: 'B1', kind: 'type',
      title: 'Giỏi ở việc gì?', task: 'Gõ dạng đúng của động từ trong ngoặc',
      cueVi: 'Cô ấy giỏi nói tiếng Anh.',
      ask: 'Gõ dạng đúng của động từ trong ngoặc:',
      prompt: 'She is good at ___ (speak) English.',
      accept: ['speaking'],
      hint: 'Sau giới từ (at, in, of…), dùng động từ V-ing: “good at speaking”.',
      explain: '“She is good at speaking English.” = Cô ấy giỏi nói tiếng Anh. Sau giới từ luôn là V-ing.',
      vi: 'Cô ấy giỏi nói tiếng Anh.'
    },

    /* ══════════ B1 · NÓI · theo tình huống ══════════ */
    {
      id: 'b-s17', skill: 'speak', cefr: 'B1', kind: 'mc',
      title: 'Rủ góp ý nhóm bạn', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn cùng nhóm', avatar: '🧑‍🤝‍🧑', line: 'This project is really hard. We need a better plan.' },
      say: {
        text: "Why don't we split the work and start with the easy parts?",
        vi: 'Sao chúng ta không chia việc và bắt đầu với những phần dễ?',
        keywords: ['why', "don't", 'split', 'work', 'start', 'easy'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn phê bình kế hoạch của nhóm' },
        { id: 'b', text: 'Khi bạn muốn gợi ý một cách giải pháp cho nhóm' },
        { id: 'c', text: 'Khi bạn than phiền về công việc khó nhọc' },
        { id: 'd', text: 'Khi bạn chia tay bạn bè sau giờ học' }
      ],
      answer: 1, eliminate: 0,
      hint: '“Why don’t we + V” là cấu trúc gợi ý giải pháp. “split the work” = chia việc.',
      explain: '“Why don’t we split the work and start with the easy parts?” = Sao chúng ta không chia việc và bắt đầu với phần dễ? Đây là cách gợi ý thân thiện, không áp đặt.',
      vi: 'Sao chúng ta không chia việc và bắt đầu với những phần dễ?'
    },
    {
      id: 'b-s18', skill: 'speak', cefr: 'B1', kind: 'mc',
      title: 'Xin lỗi vì bỏ buổi club', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Thầy giáo', avatar: '👩‍🏫', line: 'You missed the English club last Wednesday.' },
      say: {
        text: "I'm sorry I missed it. I had to look after my little brother.",
        vi: 'Mình xin lỗi vì đã bỏ buổi đó. Mình phải trông em trai nhỏ.',
        keywords: ['sorry', 'missed', 'had', 'look', 'little', 'brother'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn giải thích lý do không tham gia một việc' },
        { id: 'b', text: 'Khi bạn muốn rủ ai đó đi club tiếng Anh' },
        { id: 'c', text: 'Khi bạn muốn hỏi đường đến trường' },
        { id: 'd', text: 'Khi bạn gọi món trong căng tin' }
      ],
      answer: 0, eliminate: 2,
      hint: '“I’m sorry I missed it” = mình xin lỗi vì đã bỏ lỡ — dùng để giải thích lý do không tham gia.',
      explain: '“I’m sorry I missed it. I had to look after my little brother.” = Mình xin lỗi vì đã bỏ buổi đó. Mình phải trông em trai. “had to” = phải (quá khứ của must).',
      vi: 'Mình xin lỗi vì đã bỏ buổi đó. Mình phải trông em trai nhỏ.'
    },
    {
      id: 'b-s19', skill: 'speak', cefr: 'B1', kind: 'mc',
      title: 'Nêu quan điểm riêng', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn mới', avatar: '🧑', line: "I can't decide which university to study at." },
      say: {
        text: 'In my opinion, you should choose the one closest to your home.',
        vi: 'Theo mình, bạn nên chọn trường gần nhà bạn nhất.',
        keywords: ['my', 'opinion', 'should', 'choose', 'closest', 'home'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn nêu quan điểm cá nhân về một việc' },
        { id: 'b', text: 'Khi bạn muốn hỏi ý kiến người khác' },
        { id: 'c', text: 'Khi bạn khuyên ai đó tiết kiệm tiền' },
        { id: 'd', text: 'Khi bạn giới thiệu gia đình mình' }
      ],
      answer: 0, eliminate: 1,
      hint: '“In my opinion” = theo quan điểm của tôi — cấu trúc dùng để nêu ý kiến của chính mình.',
      explain: '“In my opinion, you should choose the one closest to your home.” = Theo mình, bạn nên chọn trường gần nhà nhất. “In my opinion / I think” dùng để nêu quan điểm.',
      vi: 'Theo mình, bạn nên chọn trường gần nhà bạn nhất.'
    },
    {
      id: 'b-s20', skill: 'speak', cefr: 'B1', kind: 'mc',
      title: 'Góp ý nhẹ nhàng', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Nhân viên quán cà phê', avatar: '👩‍🍳', line: 'Thank you for coming to our café!' },
      say: {
        text: 'Actually, the coffee here is a bit cold. Could you make it hotter, please?',
        vi: 'Thực ra, cà phê ở đây hơi lạnh. Bạn có thể làm nó nóng hơn không?',
        keywords: ['actually', 'coffee', 'cold', 'could', 'hotter'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn khen cà phê ở quán' },
        { id: 'b', text: 'Khi bạn muốn góp ý nhẹ nhàng và yêu cầu cải thiện' },
        { id: 'c', text: 'Khi bạn muốn nhân viên đóng cửa quán' },
        { id: 'd', text: 'Khi bạn rủ bạn bè đi cà phê' }
      ],
      answer: 1, eliminate: 0,
      hint: '“Could you + V” là cầu khiến lịch sự. Nói rõ vấn đề (cold) rồi mới yêu cầu cải thiện (hotter).',
      explain: '“Actually, the coffee here is a bit cold. Could you make it hotter, please?” = Thực ra cà phê ở đây hơi lạnh. Bạn có thể làm nóng hơn không? Đây là cách góp ý lịch sự, không trách móc.',
      vi: 'Thực ra, cà phê ở đây hơi lạnh. Bạn có thể làm nó nóng hơn không?'
    },
    {
      id: 'b-s21', skill: 'speak', cefr: 'B1', kind: 'mc',
      title: 'Kể về kế hoạch hè', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Bạn học', avatar: '🧑‍🦱', line: 'What are you going to do this summer?' },
      say: {
        text: "I'm going to volunteer at an animal shelter for two weeks.",
        vi: 'Mình sẽ tình nguyện tại một trạm cứu hộ động vật trong hai tuần.',
        keywords: ['going', 'volunteer', 'animal', 'shelter', 'weeks'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn trả lời câu hỏi về kế hoạch trong tương lai' },
        { id: 'b', text: 'Khi bạn kể về một việc đã làm trong quá khứ' },
        { id: 'c', text: 'Khi bạn hỏi lại người khác về mùa hè của họ' },
        { id: 'd', text: 'Khi bạn than phiền về công việc nhàn nhạt' }
      ],
      answer: 0, eliminate: 2,
      hint: '“I’m going to + V” nói kế hoạch đã dự tính ở tương lai. “volunteer” = làm tình nguyện.',
      explain: '“I’m going to volunteer at an animal shelter for two weeks.” = Mình sẽ tình nguyện tại trạm cứu hộ động vật trong hai tuần. “be going to” dùng cho kế hoạch đã định trước.',
      vi: 'Mình sẽ tình nguyện tại một trạm cứu hộ động vật trong hai tuần.'
    },
    {
      id: 'b-s22', skill: 'speak', cefr: 'B1', kind: 'mc',
      title: 'An ủi khi bạn buồn', task: 'Luyện nói theo mẫu rồi chọn ý đúng',
      scene: { name: 'Lan', avatar: '👧', line: "I failed my maths exam yesterday. I'm so sad." },
      say: {
        text: "I'm really sorry to hear that. Don't worry, you can retake it next month.",
        vi: 'Mình rất tiếc khi nghe vậy. Đừng lo, bạn có thể thi lại vào tháng tới.',
        keywords: ['sorry', 'hear', 'worry', 'retake', 'month'], need: 0.6
      },
      ask: 'Bạn dùng câu vừa luyện nói khi nào?',
      options: [
        { id: 'a', text: 'Khi bạn muốn động viên, đồng cảm với người có tin buồn' },
        { id: 'b', text: 'Khi bạn chúc mừng ai đó đạt thành tích cao' },
        { id: 'c', text: 'Khi bạn yêu cầu ai đó học bài chăm hơn' },
        { id: 'd', text: 'Khi bạn chào tạm biệt Lan trước khi đi' }
      ],
      answer: 0, eliminate: 1,
      hint: '“I’m sorry to hear that” = mình rất tiếc khi nghe vậy — câu đồng cảm chuẩn khi người khác có tin buồn.',
      explain: '“I’m really sorry to hear that. Don’t worry, you can retake it next month.” = Mình rất tiếc khi nghe vậy. Đừng lo, bạn có thể thi lại vào tháng tới. Đây là cách an ủi tự nhiên nhất.',
      vi: 'Mình rất tiếc khi nghe vậy. Đừng lo, bạn có thể thi lại vào tháng tới.'
    },

    /* ══════════ B1 · NÓI · xếp thẻ từ ══════════ */
    {
      id: 'b-s23', skill: 'speak', cefr: 'B1', kind: 'builder',
      title: 'Ước mơ đi Nhật', task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
      scene: { name: 'Bạn quốc tế', avatar: '🌏', line: 'Where would you like to travel one day?' },
      say: {
        text: 'I would love to visit Japan one day.',
        vi: 'Mình rất muốn đi Nhật Bản một ngày nào đó.',
        keywords: ['would', 'love', 'visit', 'Japan', 'day'], need: 0.6
      },
      ask: 'Xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['visit', 'love', 'to', 'I', 'would', 'Japan', 'one', 'day'],
      order: [3, 4, 1, 2, 0, 5, 6, 7],
      sentence: 'I would love to visit Japan one day.',
      hint: '“would love to + V” = rất muốn làm gì — cách nói mong muốn lịch sự. “one day” = một ngày nào đó.',
      explain: '“I would love to visit Japan one day.” = Mình rất muốn đi Nhật Bản một ngày nào đó. “would love to” là cách diễn đạt mong muốn nhẹ nhàng, lịch sự.',
      vi: 'Mình rất muốn đi Nhật Bản một ngày nào đó.'
    },
    {
      id: 'b-s24', skill: 'speak', cefr: 'B1', kind: 'builder',
      title: 'Hoàn thành đúng hạn', task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
      scene: { name: 'Trưởng nhóm', avatar: '🧑‍🏫', line: 'Was the deadline project difficult?' },
      say: {
        text: 'We managed to finish it on time.',
        vi: 'Chúng tôi đã xoay xở để hoàn thành nó đúng hạn.',
        keywords: ['managed', 'finish', 'time'], need: 0.6
      },
      ask: 'Xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['finish', 'managed', 'to', 'We', 'it', 'on', 'time'],
      order: [3, 1, 2, 0, 4, 5, 6],
      sentence: 'We managed to finish it on time.',
      hint: '“manage to + V” = xoay xở làm được gì trong hoàn cảnh khó. “on time” = đúng hạn.',
      explain: '“We managed to finish it on time.” = Chúng tôi đã xoay xở để hoàn thành đúng hạn. “manage to” dùng khi làm được điều gì đó khó.',
      vi: 'Chúng tôi đã xoay xở để hoàn thành nó đúng hạn.'
    },
    {
      id: 'b-s25', skill: 'speak', cefr: 'B1', kind: 'builder',
      title: 'Nhờ giúp đỡ', task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
      scene: { name: 'Đồng nghiệp', avatar: '🧑‍💼', line: 'Oh, that box looks heavy!' },
      say: {
        text: 'Could you give me a hand with this box, please?',
        vi: 'Bạn có thể giúp mình với cái hộp này không?',
        keywords: ['could', 'hand', 'box'], need: 0.6
      },
      ask: 'Xếp các thẻ từ thành câu hoàn chỉnh:',
      chips: ['hand', 'this', 'Could', 'you', 'give', 'me', 'a', 'with', 'box', 'please'],
      order: [2, 3, 4, 5, 6, 0, 7, 1, 8, 9],
      sentence: 'Could you give me a hand with this box, please?',
      hint: '“give me a hand” = giúp tôi một tay. “Could you + V...?” là cầu khiến lịch sự.',
      explain: '“Could you give me a hand with this box, please?” = Bạn có thể giúp mình với cái hộp này không? “give someone a hand” là thành ngữ có nghĩa là giúp đỡ.',
      vi: 'Bạn có thể giúp mình với cái hộp này không?'
    }
  ];

  return {
    START_STARS: 3,
    START_ENERGY: 4,
    REVIVE_ENERGY: 2,
    STREAK_BONUS: 5,
    SPEAK_BONUS: 5,
    A1_POINTS: 10,
    A2_POINTS: 20,
    B1_POINTS: 30,
    BET_MULT: 2,
    ROUNDS_PER_CHAPTER: 2,
    MAX_LEVEL: LEVELS.length,
    SKILLS: SKILLS,
    KINDS: KINDS,
    CHAPTERS: CHAPTERS,
    LEVELS: LEVELS,
    BANK: BANK
  };
});
