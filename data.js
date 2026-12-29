/* Lingo Party — nội dung học thuật A1–B1 cho 4 kỹ năng: Nghe, Đọc, Viết, Nói.
   Một nguồn dữ liệu duy nhất, dùng chung cho trình duyệt và script kiểm thử Node.
   - LEVELS: 18 vòng của chặng đua chính (9 chặng × 2 vòng), mỗi vòng 1 câu hỏi.
   - BANK:   342 câu luyện tập tự do (A1 150 · A2 150 · B1 42), đủ 6 dạng bài tập.
   - UNITS:  chủ đề theo trình độ để nhóm câu trong Phòng luyện tập.
   - GRAD_EXAM: cấu hình bài thi tốt nghiệp A1/A2 (20 câu, 5 câu mỗi kỹ năng, đạt ≥ 80%).
   Tổng cộng 360 câu hỏi (18 vòng đua + 342 câu luyện tập, chưa kể các bước luyện nói mic). */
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
      id: 'b-l01',
      topic: 'a1-u1', skill: 'listen', cefr: 'A1', kind: 'mc',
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
      id: 'b-l02',
      topic: 'a1-u7', skill: 'listen', cefr: 'A1', kind: 'mc',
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
      id: 'b-l03',
      topic: 'a1-u5', skill: 'listen', cefr: 'A1', kind: 'mc',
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
      id: 'b-l04',
      topic: 'a1-u8', skill: 'listen', cefr: 'A1', kind: 'mc',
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
      id: 'b-l05',
      topic: 'a1-u9', skill: 'listen', cefr: 'A1', kind: 'mc',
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
      id: 'b-l06',
      topic: 'a1-u6', skill: 'listen', cefr: 'A1', kind: 'mc',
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
      id: 'b-l07',
      topic: 'a1-u9', skill: 'listen', cefr: 'A1', kind: 'mc',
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
      id: 'b-l08',
      topic: 'a1-u7', skill: 'listen', cefr: 'A1', kind: 'builder',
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
      id: 'b-l09',
      topic: 'a1-u2', skill: 'listen', cefr: 'A1', kind: 'builder',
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
      id: 'b-l10',
      topic: 'a2-u6', skill: 'listen', cefr: 'A2', kind: 'mc',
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
      id: 'b-l11',
      topic: 'a2-u3', skill: 'listen', cefr: 'A2', kind: 'mc',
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
      id: 'b-l12',
      topic: 'a2-u3', skill: 'listen', cefr: 'A2', kind: 'mc',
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
      id: 'b-l13',
      topic: 'a2-u6', skill: 'listen', cefr: 'A2', kind: 'mc',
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
      id: 'b-l14',
      topic: 'a2-u6', skill: 'listen', cefr: 'A2', kind: 'mc',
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
      id: 'b-l15',
      topic: 'a2-u9', skill: 'listen', cefr: 'A2', kind: 'mc',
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
      id: 'b-l16',
      topic: 'a2-u5', skill: 'listen', cefr: 'A2', kind: 'builder',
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
      id: 'b-l17',
      topic: 'a2-u2', skill: 'listen', cefr: 'A2', kind: 'builder',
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
      id: 'b-l18',
      topic: 'a2-u9', skill: 'listen', cefr: 'A2', kind: 'mc',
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
      id: 'b-r01',
      topic: 'a1-u7', skill: 'read', cefr: 'A1', kind: 'mc',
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
      id: 'b-r02',
      topic: 'a1-u2', skill: 'read', cefr: 'A1', kind: 'mc',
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
      id: 'b-r03',
      topic: 'a1-u5', skill: 'read', cefr: 'A1', kind: 'mc',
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
      id: 'b-r04',
      topic: 'a1-u4', skill: 'read', cefr: 'A1', kind: 'mc',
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
      id: 'b-r05',
      topic: 'a1-u8', skill: 'read', cefr: 'A1', kind: 'mc',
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
      id: 'b-r06',
      topic: 'a1-u4', skill: 'read', cefr: 'A1', kind: 'mc',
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
      id: 'b-r07',
      topic: 'a1-u9', skill: 'read', cefr: 'A1', kind: 'cloze',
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
      id: 'b-r08',
      topic: 'a1-u4', skill: 'read', cefr: 'A1', kind: 'cloze',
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
      id: 'b-r09',
      topic: 'a1-u7', skill: 'read', cefr: 'A1', kind: 'mc',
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
      id: 'b-r10',
      topic: 'a2-u1', skill: 'read', cefr: 'A2', kind: 'mc',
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
      id: 'b-r11',
      topic: 'a2-u5', skill: 'read', cefr: 'A2', kind: 'mc',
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
      id: 'b-r12',
      topic: 'a2-u7', skill: 'read', cefr: 'A2', kind: 'mc',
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
      id: 'b-r13',
      topic: 'a2-u2', skill: 'read', cefr: 'A2', kind: 'mc',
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
      id: 'b-r14',
      topic: 'a2-u4', skill: 'read', cefr: 'A2', kind: 'mc',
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
      id: 'b-r15',
      topic: 'a2-u2', skill: 'read', cefr: 'A2', kind: 'cloze',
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
      id: 'b-r16',
      topic: 'a2-u5', skill: 'read', cefr: 'A2', kind: 'cloze',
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
      id: 'b-r17',
      topic: 'a2-u9', skill: 'read', cefr: 'A2', kind: 'mc',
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
      id: 'b-r18',
      topic: 'a2-u1', skill: 'read', cefr: 'A2', kind: 'mc',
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
      id: 'b-w01',
      topic: 'a1-u9', skill: 'write', cefr: 'A1', kind: 'builder',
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
      id: 'b-w02',
      topic: 'a1-u5', skill: 'write', cefr: 'A1', kind: 'builder',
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
      id: 'b-w03',
      topic: 'a1-u3', skill: 'write', cefr: 'A1', kind: 'builder',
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
      id: 'b-w04',
      topic: 'a1-u5', skill: 'write', cefr: 'A1', kind: 'builder', unit: 'letters',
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
      id: 'b-w05',
      topic: 'a1-u2', skill: 'write', cefr: 'A1', kind: 'builder', unit: 'letters',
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
      id: 'b-w06',
      topic: 'a1-u4', skill: 'write', cefr: 'A1', kind: 'cloze',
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
      id: 'b-w07',
      topic: 'a1-u7', skill: 'write', cefr: 'A1', kind: 'cloze',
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
      id: 'b-w08',
      topic: 'a1-u4', skill: 'write', cefr: 'A1', kind: 'sort',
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
      id: 'b-w09',
      topic: 'a1-u3', skill: 'write', cefr: 'A1', kind: 'sort',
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
      id: 'b-w10',
      topic: 'a1-u2', skill: 'write', cefr: 'A1', kind: 'type',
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
      id: 'b-w11',
      topic: 'a2-u2', skill: 'write', cefr: 'A2', kind: 'builder',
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
      id: 'b-w12',
      topic: 'a2-u3', skill: 'write', cefr: 'A2', kind: 'builder',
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
      id: 'b-w13',
      topic: 'a2-u10', skill: 'write', cefr: 'A2', kind: 'builder', unit: 'letters',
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
      id: 'b-w14',
      topic: 'a2-u2', skill: 'write', cefr: 'A2', kind: 'cloze',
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
      id: 'b-w15',
      topic: 'a2-u4', skill: 'write', cefr: 'A2', kind: 'cloze',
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
      id: 'b-w16',
      topic: 'a2-u1', skill: 'write', cefr: 'A2', kind: 'cloze',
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
      id: 'b-w17',
      topic: 'a2-u2', skill: 'write', cefr: 'A2', kind: 'sort',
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
      id: 'b-w18',
      topic: 'a2-u2', skill: 'write', cefr: 'A2', kind: 'type',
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
      id: 'b-w19',
      topic: 'a2-u1', skill: 'write', cefr: 'A2', kind: 'match',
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
      id: 'b-w20',
      topic: 'a2-u9', skill: 'write', cefr: 'A2', kind: 'match',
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
      id: 'b-s01',
      topic: 'a1-u1', skill: 'speak', cefr: 'A1', kind: 'mc',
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
      id: 'b-s02',
      topic: 'a1-u1', skill: 'speak', cefr: 'A1', kind: 'mc',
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
      id: 'b-s03',
      topic: 'a1-u1', skill: 'speak', cefr: 'A1', kind: 'mc',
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
      id: 'b-s04',
      topic: 'a1-u5', skill: 'speak', cefr: 'A1', kind: 'mc',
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
      id: 'b-s05',
      topic: 'a1-u8', skill: 'speak', cefr: 'A1', kind: 'builder',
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
      id: 'b-s06',
      topic: 'a1-u1', skill: 'speak', cefr: 'A1', kind: 'mc',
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
      id: 'b-s07',
      topic: 'a1-u9', skill: 'speak', cefr: 'A1', kind: 'mc',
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
      id: 'b-s08',
      topic: 'a1-u5', skill: 'speak', cefr: 'A1', kind: 'mc',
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
      id: 'b-s09',
      topic: 'a2-u6', skill: 'speak', cefr: 'A2', kind: 'mc',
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
      id: 'b-s10',
      topic: 'a2-u1', skill: 'speak', cefr: 'A2', kind: 'mc',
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
      id: 'b-s11',
      topic: 'a2-u9', skill: 'speak', cefr: 'A2', kind: 'builder',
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
      id: 'b-s12',
      topic: 'a2-u5', skill: 'speak', cefr: 'A2', kind: 'mc',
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
      id: 'b-s13',
      topic: 'a2-u7', skill: 'speak', cefr: 'A2', kind: 'mc',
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
      id: 'b-s14',
      topic: 'a2-u7', skill: 'speak', cefr: 'A2', kind: 'mc',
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
      id: 'b-s15',
      topic: 'a2-u10', skill: 'speak', cefr: 'A2', kind: 'builder',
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
      id: 'b-s16',
      topic: 'a2-u9', skill: 'speak', cefr: 'A2', kind: 'mc',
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
      id: 'b-l19',
      topic: 'b1-u2', skill: 'listen', cefr: 'B1', kind: 'mc',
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
      id: 'b-l20',
      topic: 'b1-u3', skill: 'listen', cefr: 'B1', kind: 'mc',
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
      id: 'b-l21',
      topic: 'b1-u2', skill: 'listen', cefr: 'B1', kind: 'mc',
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
      id: 'b-l22',
      topic: 'b1-u4', skill: 'listen', cefr: 'B1', kind: 'mc',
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
      id: 'b-l23',
      topic: 'b1-u1', skill: 'listen', cefr: 'B1', kind: 'mc',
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
      id: 'b-l24',
      topic: 'b1-u1', skill: 'listen', cefr: 'B1', kind: 'mc',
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
      id: 'b-l25',
      topic: 'b1-u3', skill: 'listen', cefr: 'B1', kind: 'builder',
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
      id: 'b-l26',
      topic: 'b1-u3', skill: 'listen', cefr: 'B1', kind: 'builder',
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
      id: 'b-l27',
      topic: 'b1-u3', skill: 'listen', cefr: 'B1', kind: 'builder',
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
      id: 'b-r19',
      topic: 'b1-u3', skill: 'read', cefr: 'B1', kind: 'mc',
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
      id: 'b-r20',
      topic: 'b1-u2', skill: 'read', cefr: 'B1', kind: 'mc',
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
      id: 'b-r21',
      topic: 'b1-u1', skill: 'read', cefr: 'B1', kind: 'mc',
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
      id: 'b-r24',
      topic: 'b1-u2', skill: 'read', cefr: 'B1', kind: 'cloze',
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
      id: 'b-r25',
      topic: 'b1-u3', skill: 'read', cefr: 'B1', kind: 'cloze',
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
      id: 'b-r26',
      topic: 'b1-u3', skill: 'read', cefr: 'B1', kind: 'cloze',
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
      id: 'b-w21',
      topic: 'b1-u2', skill: 'write', cefr: 'B1', kind: 'builder',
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
      id: 'b-w22',
      topic: 'b1-u3', skill: 'write', cefr: 'B1', kind: 'builder',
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
      id: 'b-w23',
      topic: 'b1-u4', skill: 'write', cefr: 'B1', kind: 'builder',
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
      id: 'b-w24',
      topic: 'b1-u3', skill: 'write', cefr: 'B1', kind: 'builder',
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
      id: 'b-w25',
      topic: 'b1-u1', skill: 'write', cefr: 'B1', kind: 'builder',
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
      id: 'b-w26',
      topic: 'b1-u4', skill: 'write', cefr: 'B1', kind: 'cloze',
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
      id: 'b-w27',
      topic: 'b1-u4', skill: 'write', cefr: 'B1', kind: 'cloze',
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
      id: 'b-w28',
      topic: 'b1-u2', skill: 'write', cefr: 'B1', kind: 'cloze',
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
      id: 'b-w29',
      topic: 'b1-u1', skill: 'write', cefr: 'B1', kind: 'cloze',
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
      id: 'b-w30',
      topic: 'b1-u2', skill: 'write', cefr: 'B1', kind: 'sort',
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
      id: 'b-w31',
      topic: 'b1-u4', skill: 'write', cefr: 'B1', kind: 'sort',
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
      id: 'b-w32',
      topic: 'b1-u1', skill: 'write', cefr: 'B1', kind: 'sort',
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
      id: 'b-w33',
      topic: 'b1-u3', skill: 'write', cefr: 'B1', kind: 'match',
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
      id: 'b-w34',
      topic: 'b1-u1', skill: 'write', cefr: 'B1', kind: 'match',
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
      id: 'b-t01',
      topic: 'b1-u2', skill: 'write', cefr: 'B1', kind: 'type',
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
      id: 'b-t02',
      topic: 'b1-u2', skill: 'write', cefr: 'B1', kind: 'type',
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
      id: 'b-t03',
      topic: 'b1-u4', skill: 'write', cefr: 'B1', kind: 'type',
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
      id: 'b-t04',
      topic: 'b1-u2', skill: 'write', cefr: 'B1', kind: 'type',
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
      id: 'b-s17',
      topic: 'b1-u1', skill: 'speak', cefr: 'B1', kind: 'mc',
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
      id: 'b-s18',
      topic: 'b1-u1', skill: 'speak', cefr: 'B1', kind: 'mc',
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
      id: 'b-s19',
      topic: 'b1-u2', skill: 'speak', cefr: 'B1', kind: 'mc',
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
      id: 'b-s20',
      topic: 'b1-u4', skill: 'speak', cefr: 'B1', kind: 'mc',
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
      id: 'b-s21',
      topic: 'b1-u3', skill: 'speak', cefr: 'B1', kind: 'mc',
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
      id: 'b-s22',
      topic: 'b1-u1', skill: 'speak', cefr: 'B1', kind: 'mc',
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
      id: 'b-s23',
      topic: 'b1-u4', skill: 'speak', cefr: 'B1', kind: 'builder',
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
      id: 'b-s24',
      topic: 'b1-u2', skill: 'speak', cefr: 'B1', kind: 'builder',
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
      id: 'b-s25',
      topic: 'b1-u1', skill: 'speak', cefr: 'B1', kind: 'builder',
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
    },
    {
          id: 'a1-l01',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u1',
          title: 'Đánh vần tên',
          audio: {
            text: 'Hello, my name is Sarah. That\'s S-A-R-A-H.',
            rate: 0.85
          },
          ask: 'Nghe và chọn tên đúng của người nói:',
          options: [
            {
              text: 'Sarah'
            },
            {
              text: 'Sara'
            },
            {
              text: 'Shara'
            },
            {
              text: 'Sariah'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Người nói đánh vần từng chữ cái: S-A-R-A-H. Chú ý có hai chữ “r” đứng cạnh nhau: S-a-r-a-h.',
          explain: '“Hello, my name is Sarah. That’s S-A-R-A-H.” = Xin chào, tôi tên là Sarah. Đánh vần là S-A-R-A-H.',
          vi: 'Xin chào, tôi tên là Sarah.'
        },
    {
          id: 'a1-l02',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u1',
          title: 'Rất vui được gặp bạn',
          audio: {
            text: 'It is nice to meet you.',
            rate: 0.85
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['meet', 'is', 'nice', 'It', 'to', 'you'],
          order: [3, 1, 2, 4, 0, 5],
          sentence: 'It is nice to meet you.',
          hint: 'Câu bắt đầu bằng “It is…”, sau đó là “nice to meet you” — rất vui được gặp bạn.',
          explain: '“It is nice to meet you.” = Rất vui được gặp bạn. Câu nói lịch sự khi lần đầu gặp ai đó.',
          vi: 'Rất vui được gặp bạn.'
        },
    {
          id: 'a1-r01',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u1',
          title: 'Email làm quen',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Mai',
            greet: 'Chào Mai,',
            lines: ['My name is Hoa. I am twelve years old and I am from Da Nang. I like listening to music. Please write to me soon!'],
            sign: '— Hoa'
          },
          ask: 'How old is Hoa?',
          askVi: 'Hoa bao nhiêu tuổi?',
          options: [
            {
              text: 'Ten years old'
            },
            {
              text: 'Twelve years old'
            },
            {
              text: 'Fourteen years old'
            },
            {
              text: 'Twenty years old'
            }
          ],
          answer: 1,
          eliminate: 0,
          hint: 'Tìm cụm “years old” trong email: “I am twelve years old” — twelve = mười hai.',
          explain: '“I am twelve years old.” = Mình mười hai tuổi. Hoa sống ở Đà Nẵng và thích nghe nhạc.',
          vi: 'Hoa mười hai tuổi.'
        },
    {
          id: 'a1-r02',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u1',
          title: 'Bạn mới của tôi',
          task: 'Đọc đoạn giới thiệu và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Hi! My [0] is Ben. I [1] from London. I am eleven years old.',
          bank: ['name', 'am', 'is', 'are'],
          answers: [0, 1],
          hint: '“My name is…” = tôi tên là…; “I am from…” = tôi đến từ…',
          explain: '“Hi! My name is Ben. I am from London. I am eleven years old.” = Xin chào! Tôi tên là Ben. Tôi đến từ Luân Đôn. Tôi mười một tuổi.',
          vi: 'Xin chào! Tôi là Ben, đến từ Luân Đôn, năm nay mười một tuổi.'
        },
    {
          id: 'a1-w01',
          skill: 'write',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u1',
          title: 'Vui được gặp bạn',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Tôi rất vui được gặp bạn.',
          chips: ['happy', 'am', 'to', 'I', 'you', 'meet'],
          order: [3, 1, 0, 2, 5, 4],
          sentence: 'I am happy to meet you.',
          hint: 'Cấu trúc “I am + tính từ + to + động từ”: I am happy to meet you.',
          explain: '“I am happy to meet you.” = Tôi rất vui được gặp bạn. “be happy to + V” nghĩa là vui khi làm gì.',
          vi: 'Tôi rất vui được gặp bạn.'
        },
    {
          id: 'a1-w02',
          skill: 'write',
          cefr: 'A1',
          kind: 'sort',
          topic: 'a1-u1',
          title: 'Chào hỏi hay tạm biệt?',
          task: 'Phân loại câu chào theo tình huống',
          ask: 'Câu này dùng khi gặp nhau hay khi chia tay?',
          buckets: [
            {
              label: 'Khi gặp nhau',
              emoji: '👋',
              sub: 'Hello! Good morning!'
            },
            {
              label: 'Khi chia tay',
              emoji: '🚪',
              sub: 'Goodbye! See you!'
            }
          ],
          items: [
            {
              text: 'Hello',
              bucket: 0
            },
            {
              text: 'Goodbye',
              bucket: 1
            },
            {
              text: 'Good morning',
              bucket: 0
            },
            {
              text: 'See you later',
              bucket: 1
            },
            {
              text: 'Hi',
              bucket: 0
            },
            {
              text: 'Good night',
              bucket: 1
            }
          ],
          hint: 'Hello, Hi, Good morning dùng khi bắt đầu gặp nhau. Goodbye, See you later, Good night dùng khi chia tay.',
          explain: 'Khi gặp: Hello / Hi / Good morning. Khi chia tay: Goodbye / See you later / Good night. “Good night” là lời chúc ngủ ngon trước khi chia tay buổi tối.',
          vi: 'Gặp nhau: Hello, Hi, Good morning. Chia tay: Goodbye, See you later, Good night.'
        },
    {
          id: 'a1-w03',
          skill: 'write',
          cefr: 'A1',
          kind: 'type',
          topic: 'a1-u1',
          title: 'Cô ấy mười hai tuổi',
          task: 'Gõ dạng đúng của động từ trong ngoặc',
          cueVi: 'Cô ấy mười hai tuổi.',
          ask: 'Gõ dạng đúng của động từ trong ngoặc:',
          prompt: 'She ___ (be) twelve years old.',
          accept: ['is'],
          hint: 'Chủ ngữ “She” đi với “is”: I am – He/She/It is – We/You/They are.',
          explain: '“She is twelve years old.” = Cô ấy mười hai tuổi. Với she/he/it, động từ “be” chia thành “is”.',
          vi: 'Cô ấy mười hai tuổi.'
        },
    {
          id: 'a1-s01',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u1',
          title: 'Làm quen bạn mới',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '🧒',
            line: 'Hello, I\'m Nam. What\'s your name?'
          },
          say: {
            text: 'Hi Nam, I\'m Linh. Nice to meet you.',
            vi: 'Chào Nam, mình là Linh. Rất vui được gặp bạn.',
            keywords: ['hi', 'linh', 'nice', 'meet'],
            need: 0.6
          },
          ask: 'Câu vừa luyện nói dùng trong tình huống nào?',
          options: [
            {
              text: 'Chào và tự giới thiệu tên khi gặp người mới'
            },
            {
              text: 'Chào tạm biệt bạn trước khi ra về'
            },
            {
              text: 'Xin lỗi vì đến lớp muộn'
            },
            {
              text: 'Cảm ơn bạn vì món quà sinh nhật'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“I’m + tên” = mình là…; “Nice to meet you” = rất vui được gặp bạn — dùng khi làm quen.',
          explain: '“Hi Nam, I’m Linh. Nice to meet you.” = Chào Nam, mình là Linh. Rất vui được gặp bạn. Đây là cách chào và giới thiệu tên khi gặp người mới.',
          vi: 'Chào Nam, mình là Linh. Rất vui được gặp bạn.'
        },
    {
          id: 'a1-s02',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u1',
          title: 'Bạn đến từ đâu?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Khách du lịch',
            avatar: '🧑‍🦱',
            line: 'Where are you from?'
          },
          say: {
            text: 'I\'m from Hue. What about you?',
            vi: 'Mình đến từ Huế. Còn bạn thì sao?',
            keywords: ['from', 'hue', 'what', 'about'],
            need: 0.6
          },
          ask: 'Người nói đang trả lời câu hỏi nào?',
          options: [
            {
              text: 'Bạn đến từ đâu?'
            },
            {
              text: 'Bạn bao nhiêu tuổi?'
            },
            {
              text: 'Bạn thích món ăn gì?'
            },
            {
              text: 'Bạn tên là gì?'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: '“Where are you from?” = Bạn đến từ đâu? Câu trả lời có “I’m from + địa danh”.',
          explain: '“I’m from Hue. What about you?” = Mình đến từ Huế. Còn bạn thì sao? “What about you?” dùng để hỏi ngược lại người kia.',
          vi: 'Mình đến từ Huế. Còn bạn thì sao?'
        },
    {
          id: 'a1-s03',
          skill: 'speak',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u1',
          title: 'Ngày đầu đến lớp',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Cô giáo',
            avatar: '👩‍🏫',
            line: 'Welcome to our English class!'
          },
          say: {
            text: 'I am very happy to be here.',
            vi: 'Em rất vui được ở đây.',
            keywords: ['very', 'happy', 'here'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['happy', 'here', 'am', 'very', 'I', 'to', 'be'],
          order: [4, 2, 3, 0, 5, 6, 1],
          sentence: 'I am very happy to be here.',
          hint: '“I am + very + tính từ + to be here”: rất vui được ở đây.',
          explain: '“I am very happy to be here.” = Mình rất vui được ở đây. Câu đáp lịch sự khi được chào đón đến lớp hoặc buổi tiệc.',
          vi: 'Mình rất vui được ở đây.'
        },
    {
          id: 'a1-l03',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u2',
          title: 'Ảnh gia đình',
          audio: {
            text: 'This is my family. I have one brother and two sisters.',
            rate: 0.88
          },
          ask: 'How many sisters does the speaker have?',
          askVi: 'Người nói có mấy chị/em gái?',
          options: [
            {
              text: 'One'
            },
            {
              text: 'Two'
            },
            {
              text: 'Three'
            },
            {
              text: 'Four'
            }
          ],
          answer: 1,
          eliminate: 0,
          hint: 'Nghe kỹ cụm “two sisters” = hai chị/em gái. “One brother” là anh/em trai.',
          explain: '“I have one brother and two sisters.” = Tôi có một anh/em trai và hai chị/em gái.',
          vi: 'Hai chị/em gái.'
        },
    {
          id: 'a1-l04',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u2',
          title: 'Mẹ làm nghề gì?',
          audio: {
            text: 'My mother is a doctor. She works in a hospital.',
            rate: 0.88
          },
          ask: 'What does the speaker’s mother do?',
          askVi: 'Mẹ của người nói làm nghề gì?',
          options: [
            {
              text: 'A teacher'
            },
            {
              text: 'A nurse'
            },
            {
              text: 'A doctor'
            },
            {
              text: 'A driver'
            }
          ],
          answer: 2,
          eliminate: 0,
          hint: 'Nghe từ chỉ nghề nghiệp sau “My mother is a…”: “doctor” = bác sĩ.',
          explain: '“My mother is a doctor. She works in a hospital.” = Mẹ tôi là bác sĩ. Bà làm việc trong bệnh viện.',
          vi: 'Bác sĩ.'
        },
    {
          id: 'a1-l10',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u2',
          title: 'Em trai tôi mười tuổi',
          audio: {
            text: 'My little brother is ten years old.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['years', 'brother', 'ten', 'My', 'is', 'old', 'little'],
          order: [3, 6, 1, 4, 2, 0, 5],
          sentence: 'My little brother is ten years old.',
          hint: 'Cụm “little brother” = em trai; nói tuổi dùng “is + số tuổi + years old”.',
          explain: '“My little brother is ten years old.” = Em trai tôi mười tuổi.',
          vi: 'Em trai tôi mười tuổi.'
        },
    {
          id: 'a1-r03',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u2',
          title: 'Gia đình của Linh',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Nam',
            greet: 'Chào Nam,',
            lines: ['This is a photo of my family. There are five people in my family: my parents, my two sisters and me. My father is a teacher and my mother is a nurse. My sisters are students.'],
            sign: '— Linh'
          },
          ask: 'How many people are there in Linh’s family?',
          askVi: 'Gia đình Linh có bao nhiêu người?',
          options: [
            {
              text: 'Three'
            },
            {
              text: 'Four'
            },
            {
              text: 'Five'
            },
            {
              text: 'Six'
            }
          ],
          answer: 2,
          eliminate: 0,
          hint: 'Tìm câu “There are five people in my family” — five = năm.',
          explain: '“There are five people in my family: my parents, my two sisters and me.” = Gia đình mình có năm người: bố mẹ, hai chị/em gái và mình.',
          vi: 'Năm người.'
        },
    {
          id: 'a1-r04',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u2',
          title: 'Đi xem phim cùng bạn',
          task: 'Đọc tin nhắn và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '💬 Tin nhắn',
            to: 'Gửi: Tom',
            greet: 'Hi Tom,',
            lines: ['Are you free on Saturday? I want to go to the cinema with you. The film starts at 7 p.m. Let’s meet at the cinema at 6:45 p.m.'],
            sign: '— Minh'
          },
          ask: 'What time will they meet?',
          askVi: 'Họ sẽ gặp nhau lúc mấy giờ?',
          options: [
            {
              text: 'At 6:45 p.m.'
            },
            {
              text: 'At 7 p.m.'
            },
            {
              text: 'At 6:30 p.m.'
            },
            {
              text: 'At 7:45 p.m.'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Đừng nhầm giờ phim bắt đầu (7 p.m.) với giờ gặp nhau: “Let’s meet… at 6:45 p.m.”',
          explain: '“Let’s meet at the cinema at 6:45 p.m.” = Chúng mình gặp nhau ở rạp chiếu phim lúc 6 giờ 45 tối nhé. Phim bắt đầu lúc 7 giờ.',
          vi: 'Lúc 6 giờ 45 tối.'
        },
    {
          id: 'a1-r05',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u2',
          title: 'Bạn thân của tôi',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'My best friend is Anna. She [0] tall and she has long hair. We [1] in the same class. I [2] very happy because she is kind.',
          bank: ['am', 'is', 'are', 'be'],
          answers: [1, 2, 0],
          hint: 'Chia động từ “be”: She is – We are – I am.',
          explain: '“My best friend is Anna. She is tall and she has long hair. We are in the same class. I am very happy because she is kind.” = Bạn thân nhất của mình là Anna. Cô ấy cao và có mái tóc dài. Chúng mình cùng lớp. Mình rất vui vì cô ấy tốt bụng.',
          vi: 'Bạn thân của mình là Anna, cô ấy cao, tóc dài và rất tốt bụng.'
        },
    {
          id: 'a1-w04',
          skill: 'write',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u2',
          title: 'Anh trai tôi mười tám tuổi',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Anh trai tôi mười tám tuổi.',
          chips: ['old', 'My', 'eighteen', 'is', 'years', 'brother'],
          order: [1, 5, 3, 2, 4, 0],
          sentence: 'My brother is eighteen years old.',
          hint: 'Nói tuổi: “My brother + is + số tuổi + years old”. “eighteen” = mười tám.',
          explain: '“My brother is eighteen years old.” = Anh trai tôi mười tám tuổi. Nhớ dùng “is” với chủ ngữ số ít.',
          vi: 'Anh trai tôi mười tám tuổi.'
        },
    {
          id: 'a1-w05',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u2',
          title: 'Chị gái tôi là giáo viên',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Chị gái tôi là giáo viên. Cô ấy thích đọc sách.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'My sister [0] a teacher. She [1] reading books.',
          bank: ['likes', 'is', 'like', 'are'],
          answers: [1, 0],
          hint: '“My sister is a teacher” (be → is); “She likes reading books” (thêm -s vì chủ ngữ số ít).',
          explain: '“My sister is a teacher. She likes reading books.” = Chị gái tôi là giáo viên. Cô ấy thích đọc sách. Với she/he/it ở hiện tại đơn, động từ thêm -s.',
          vi: 'Chị gái tôi là giáo viên. Cô ấy thích đọc sách.'
        },
    {
          id: 'a1-w06',
          skill: 'write',
          cefr: 'A1',
          kind: 'type',
          topic: 'a1-u2',
          title: 'Họ là bạn thân của tôi',
          task: 'Gõ dạng đúng của động từ trong ngoặc',
          cueVi: 'Họ là bạn thân của tôi.',
          ask: 'Gõ dạng đúng của động từ trong ngoặc:',
          prompt: 'They ___ (be) my close friends.',
          accept: ['are'],
          hint: 'Chủ ngữ “They” đi với “are”: We/You/They are.',
          explain: '“They are my close friends.” = Họ là bạn thân của tôi. “close friends” = bạn thân.',
          vi: 'Họ là bạn thân của tôi.'
        },
    {
          id: 'a1-s04',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u2',
          title: 'Khen ảnh chị gái',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng bàn',
            avatar: '👧',
            line: 'Look! This is my sister.'
          },
          say: {
            text: 'She looks very nice. What\'s her name?',
            vi: 'Cô ấy trông thật dễ mến. Chị ấy tên là gì?',
            keywords: ['looks', 'very', 'nice', 'name'],
            need: 0.6
          },
          ask: 'Câu vừa luyện nói dùng để làm gì?',
          options: [
            {
              text: 'Khen chị gái của bạn và hỏi tên chị ấy'
            },
            {
              text: 'Chê bức ảnh của bạn'
            },
            {
              text: 'Hỏi bạn mấy giờ rồi'
            },
            {
              text: 'Mời bạn đi ăn tối'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“She looks + tính từ” = trông thế nào; “What’s her name?” = chị ấy tên là gì?',
          explain: '“She looks very nice. What’s her name?” = Cô ấy trông thật dễ mến. Chị ấy tên là gì? “look + tính từ” dùng để nhận xét vẻ ngoài.',
          vi: 'Cô ấy trông thật dễ mến. Chị ấy tên là gì?'
        },
    {
          id: 'a1-s05',
          skill: 'speak',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u2',
          title: 'Sống cùng bố mẹ',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Bạn mới',
            avatar: '🧑',
            line: 'Do you live with your family?'
          },
          say: {
            text: 'Yes, I live with my parents.',
            vi: 'Có, mình sống cùng bố mẹ.',
            keywords: ['yes', 'live', 'with', 'parents'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['with', 'Yes', 'parents', 'live', 'I', 'my'],
          order: [1, 4, 3, 0, 5, 2],
          sentence: 'Yes, I live with my parents.',
          hint: '“live with + người” = sống cùng ai. “parents” = bố mẹ.',
          explain: '“Yes, I live with my parents.” = Có, mình sống cùng bố mẹ. “live with someone” là sống chung với ai.',
          vi: 'Có, mình sống cùng bố mẹ.'
        },
    {
          id: 'a1-l05',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u3',
          title: 'Căn hộ mới',
          audio: {
            text: 'Our new flat has three bedrooms and a small balcony.',
            rate: 0.88
          },
          ask: 'How many bedrooms are there in the speaker’s flat?',
          askVi: 'Căn hộ mới của người nói có mấy phòng ngủ?',
          options: [
            {
              text: 'Two'
            },
            {
              text: 'Three'
            },
            {
              text: 'Four'
            },
            {
              text: 'One'
            }
          ],
          answer: 1,
          eliminate: 0,
          hint: 'Nghe số đếm trước từ “bedrooms”: “three bedrooms” = ba phòng ngủ.',
          explain: '“Our new flat has three bedrooms and a small balcony.” = Căn hộ mới của chúng tôi có ba phòng ngủ và một ban công nhỏ.',
          vi: 'Ba phòng ngủ.'
        },
    {
          id: 'a1-l06',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u3',
          title: 'Chìa khóa ở đâu?',
          audio: {
            text: 'Where are my keys? Oh, they are on the table, next to the lamp.',
            rate: 0.88
          },
          ask: 'Where are the keys?',
          askVi: 'Chìa khóa ở đâu?',
          options: [
            {
              text: 'On the table'
            },
            {
              text: 'In the bag'
            },
            {
              text: 'Under the chair'
            },
            {
              text: 'On the bed'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Nghe giới từ chỉ vị trí: “on the table, next to the lamp” = ở trên bàn, cạnh chiếc đèn.',
          explain: '“They are on the table, next to the lamp.” = Chúng ở trên bàn, ngay cạnh chiếc đèn.',
          vi: 'Trên bàn, cạnh chiếc đèn.'
        },
    {
          id: 'a1-l11',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u3',
          title: 'Hai chiếc ghế trong bếp',
          audio: {
            text: 'There are two chairs in the kitchen.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['chairs', 'There', 'the', 'two', 'in', 'are', 'kitchen'],
          order: [1, 5, 3, 0, 4, 2, 6],
          sentence: 'There are two chairs in the kitchen.',
          hint: 'Cấu trúc “There are + danh từ số nhiều + in the kitchen”: có hai chiếc ghế trong bếp.',
          explain: '“There are two chairs in the kitchen.” = Có hai chiếc ghế trong nhà bếp.',
          vi: 'Có hai chiếc ghế trong nhà bếp.'
        },
    {
          id: 'a1-r06',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u3',
          title: 'Ngôi nhà mới',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Huy',
            greet: 'Chào Huy,',
            lines: ['We moved to a new house last week. It has a big living room, two bedrooms and a small garden. My favourite room is my bedroom because it is quiet and has a big window.'],
            sign: '— Trang'
          },
          ask: 'Why does Trang like her bedroom best?',
          askVi: 'Vì sao Trang thích phòng ngủ nhất?',
          options: [
            {
              text: 'Because it is quiet and has a big window'
            },
            {
              text: 'Because it is very big'
            },
            {
              text: 'Because it has a new TV'
            },
            {
              text: 'Because it is next to the garden'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm từ “because” sau “My favourite room is my bedroom”: “it is quiet and has a big window”.',
          explain: '“My favourite room is my bedroom because it is quiet and has a big window.” = Căn phòng mình thích nhất là phòng ngủ vì nó yên tĩnh và có cửa sổ lớn.',
          vi: 'Vì phòng yên tĩnh và có cửa sổ lớn.'
        },
    {
          id: 'a1-r07',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u3',
          title: 'Lời nhắn của mẹ',
          task: 'Đọc lời nhắn và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '📝 Lời nhắn',
            to: 'Gửi: Bin',
            greet: 'Bin ơi,',
            lines: ['Please don’t put your shoes in the living room. Leave them at the door. Your room is clean now, so keep it tidy!'],
            sign: '— Mẹ'
          },
          ask: 'What should Bin do with his shoes?',
          askVi: 'Bin nên làm gì với đôi giày của mình?',
          options: [
            {
              text: 'Leave them at the door'
            },
            {
              text: 'Put them on the sofa'
            },
            {
              text: 'Wash them in the kitchen'
            },
            {
              text: 'Take them to the garden'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Câu thứ hai: “Leave them at the door” — để chúng ở cửa. “Them” thay cho “your shoes”.',
          explain: '“Please don’t put your shoes in the living room. Leave them at the door.” = Con đừng để giày trong phòng khách nhé. Hãy để chúng ở cửa.',
          vi: 'Để giày ở cửa.'
        },
    {
          id: 'a1-r08',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u3',
          title: 'Phòng của tôi',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'This is my room. There [0] a bed and a desk in it. My books [1] on the shelf. I [2] a small lamp next to my bed.',
          bank: ['are', 'is', 'have', 'has'],
          answers: [1, 0, 2],
          hint: '“There is + một vật” (a bed); “My books are…” (số nhiều); “I have…” (tôi có).',
          explain: '“This is my room. There is a bed and a desk in it. My books are on the shelf. I have a small lamp next to my bed.” = Đây là phòng của mình. Trong phòng có một chiếc giường và một cái bàn. Sách của mình ở trên kệ. Mình có một chiếc đèn nhỏ cạnh giường.',
          vi: 'Phòng tôi có giường, bàn, kệ sách và một chiếc đèn nhỏ cạnh giường.'
        },
    {
          id: 'a1-r09',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u3',
          title: 'Căn hộ trên tầng ba',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Our flat is on the third floor. It [0] two bedrooms and a small kitchen. There isn’t [1] balcony, but the living room is very bright.',
          bank: ['has', 'a', 'any', 'some'],
          answers: [0, 2],
          hint: '“It has…” = nó có (chủ ngữ số ít). Câu phủ định “There isn’t …” dùng “any”, không dùng “some”.',
          explain: '“Our flat is on the third floor. It has two bedrooms and a small kitchen. There isn’t any balcony, but the living room is very bright.” = Căn hộ của chúng tôi ở tầng ba. Nó có hai phòng ngủ và một bếp nhỏ. Không có ban công, nhưng phòng khách rất sáng.',
          vi: 'Căn hộ tầng ba có hai phòng ngủ, bếp nhỏ, không có ban công nhưng phòng khách rất sáng.'
        },
    {
          id: 'a1-w07',
          skill: 'write',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u3',
          title: 'Tivi trong phòng khách',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Có một chiếc tivi lớn trong phòng khách.',
          chips: ['big', 'is', 'living', 'There', 'a', 'room', 'TV', 'in', 'the'],
          order: [3, 1, 4, 0, 6, 7, 8, 2, 5],
          sentence: 'There is a big TV in the living room.',
          hint: '“There is + a + tính từ + danh từ + in the living room” — có một vật gì đó ở phòng khách.',
          explain: '“There is a big TV in the living room.” = Có một chiếc tivi lớn trong phòng khách. “There is” dùng với danh từ số ít.',
          vi: 'Có một chiếc tivi lớn trong phòng khách.'
        },
    {
          id: 'a1-w08',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u3',
          title: 'Hai bức tranh trên tường',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Có hai bức tranh trên tường. Giường của tôi ở gần cửa sổ.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'There [0] two pictures on the wall. My bed is [1] the window.',
          bank: ['are', 'under', 'is', 'near'],
          answers: [0, 3],
          hint: '“two pictures” là số nhiều nên dùng “There are”. “near the window” = gần cửa sổ.',
          explain: '“There are two pictures on the wall. My bed is near the window.” = Có hai bức tranh trên tường. Giường của mình ở gần cửa sổ.',
          vi: 'Có hai bức tranh trên tường; giường tôi ở gần cửa sổ.'
        },
    {
          id: 'a1-w09',
          skill: 'write',
          cefr: 'A1',
          kind: 'sort',
          topic: 'a1-u3',
          title: 'Đồ vật trong phòng nào?',
          task: 'Phân loại đồ vật theo căn phòng',
          ask: 'Món đồ này thường ở phòng khách hay phòng ngủ?',
          buckets: [
            {
              label: 'Phòng khách',
              emoji: '🛋️',
              sub: 'nơi tiếp khách, xem tivi'
            },
            {
              label: 'Phòng ngủ',
              emoji: '🛏️',
              sub: 'nơi ngủ và nghỉ ngơi'
            }
          ],
          items: [
            {
              text: 'sofa',
              bucket: 0
            },
            {
              text: 'bed',
              bucket: 1
            },
            {
              text: 'TV',
              bucket: 0
            },
            {
              text: 'pillow',
              bucket: 1
            },
            {
              text: 'armchair',
              bucket: 0
            },
            {
              text: 'wardrobe',
              bucket: 1
            }
          ],
          hint: 'sofa (ghế sofa), TV (tivi), armchair (ghế bành) ở phòng khách; bed (giường), pillow (gối), wardrobe (tủ quần áo) ở phòng ngủ.',
          explain: 'Phòng khách: sofa, TV, armchair. Phòng ngủ: bed, pillow, wardrobe. Học từ vựng theo nhóm phòng giúp nhớ nhanh hơn.',
          vi: 'Phòng khách: sofa, TV, armchair. Phòng ngủ: bed, pillow, wardrobe.'
        },
    {
          id: 'a1-w15',
          skill: 'write',
          cefr: 'A1',
          kind: 'match',
          topic: 'a1-u3',
          title: 'Đồ vật ở đâu trong nhà?',
          task: 'Nối mỗi đồ vật với căn phòng của nó',
          ask: 'Nối mỗi đồ vật với căn phòng thường có nó:',
          left: ['The sofa', 'The bed', 'The fridge', 'The shower'],
          right: ['is in the bedroom.', 'is in the kitchen.', 'is in the bathroom.', 'is in the living room.'],
          answer: [3, 0, 1, 2],
          hint: 'sofa → living room; bed → bedroom; fridge (tủ lạnh) → kitchen; shower (vòi sen) → bathroom.',
          explain: 'The sofa is in the living room. / The bed is in the bedroom. / The fridge is in the kitchen. / The shower is in the bathroom. Mỗi đồ vật trong nhà đều có căn phòng quen thuộc của nó.',
          vi: 'Sofa ở phòng khách, giường ở phòng ngủ, tủ lạnh ở bếp, vòi sen ở phòng tắm.'
        },
    {
          id: 'a1-s06',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u3',
          title: 'Khen căn phòng',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn đến chơi',
            avatar: '🧑‍🦰',
            line: 'Your room is so nice!'
          },
          say: {
            text: 'Thank you! I love my new bedroom.',
            vi: 'Cảm ơn bạn! Mình rất thích phòng ngủ mới của mình.',
            keywords: ['thank', 'love', 'new', 'bedroom'],
            need: 0.6
          },
          ask: 'Câu vừa luyện nói dùng khi nào?',
          options: [
            {
              text: 'Khi được khen căn phòng và đáp lại lịch sự'
            },
            {
              text: 'Khi muốn mượn phòng của bạn'
            },
            {
              text: 'Khi phàn nàn căn phòng quá bẩn'
            },
            {
              text: 'Khi hỏi giá thuê phòng'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“Thank you!” là lời cảm ơn khi được khen; “I love my new bedroom” = mình rất thích phòng ngủ mới.',
          explain: '“Thank you! I love my new bedroom.” = Cảm ơn bạn! Mình rất thích phòng ngủ mới của mình. Khi được khen, hãy nói “Thank you!” thật vui vẻ nhé.',
          vi: 'Cảm ơn bạn! Mình rất thích phòng ngủ mới của mình.'
        },
    {
          id: 'a1-s07',
          skill: 'speak',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u3',
          title: 'Khu vườn nhỏ sau nhà',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Bạn nước ngoài',
            avatar: '🧑‍🦱',
            line: 'Do you have a garden?'
          },
          say: {
            text: 'Yes, we have a small garden behind the house.',
            vi: 'Có, chúng mình có một khu vườn nhỏ sau nhà.',
            keywords: ['yes', 'have', 'small', 'garden', 'behind'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['garden', 'we', 'behind', 'Yes', 'a', 'have', 'small', 'house', 'the'],
          order: [3, 1, 5, 4, 6, 0, 2, 8, 7],
          sentence: 'Yes, we have a small garden behind the house.',
          hint: '“behind the house” = ở phía sau nhà. “a small garden” = một khu vườn nhỏ.',
          explain: '“Yes, we have a small garden behind the house.” = Có, chúng mình có một khu vườn nhỏ ở sau nhà. Giới từ “behind” có nghĩa là ở phía sau.',
          vi: 'Có, chúng mình có một khu vườn nhỏ sau nhà.'
        },
    {
          id: 'a1-l07',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u4',
          title: 'Thời khoá biểu',
          audio: {
            text: 'On Monday we have maths, and on Tuesday we have English.',
            rate: 0.88
          },
          ask: 'When do they have English?',
          askVi: 'Họ có tiết tiếng Anh vào ngày nào?',
          options: [
            {
              text: 'On Monday'
            },
            {
              text: 'On Tuesday'
            },
            {
              text: 'On Wednesday'
            },
            {
              text: 'On Friday'
            }
          ],
          answer: 1,
          eliminate: 0,
          hint: 'Nghe kỹ: “on Monday… maths” còn “on Tuesday… English”. Tiếng Anh là thứ Ba.',
          explain: '“On Monday we have maths, and on Tuesday we have English.” = Thứ Hai chúng tôi có tiết toán, còn thứ Ba có tiết tiếng Anh.',
          vi: 'Vào thứ Ba.'
        },
    {
          id: 'a1-l12',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u4',
          title: 'Môn học yêu thích',
          audio: {
            text: 'My favourite subject is art.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['art', 'favourite', 'is', 'My', 'subject'],
          order: [3, 1, 4, 2, 0],
          sentence: 'My favourite subject is art.',
          hint: '“favourite subject” = môn học yêu thích; “art” = môn Mỹ thuật.',
          explain: '“My favourite subject is art.” = Môn học yêu thích của mình là Mỹ thuật.',
          vi: 'Môn học yêu thích của mình là Mỹ thuật.'
        },
    {
          id: 'a1-r10',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u4',
          title: 'Chuyến đi thăm sở thú',
          task: 'Đọc thông báo và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '📢 Thông báo',
            title: 'SCHOOL TRIP TO THE ZOO',
            lines: ['Friday, 8 a.m. – 4 p.m.', 'Bring a hat, some water and a sandwich.', 'Meet in front of the school gate at 7:45 a.m.']
          },
          ask: 'What must students bring?',
          askVi: 'Học sinh cần mang theo những gì?',
          options: [
            {
              text: 'A hat, water and a sandwich'
            },
            {
              text: 'A book and a pen'
            },
            {
              text: 'A camera and some money'
            },
            {
              text: 'A raincoat and boots'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm dòng bắt đầu bằng “Bring…”: “a hat, some water and a sandwich” — mũ, nước và bánh sandwich.',
          explain: '“Bring a hat, some water and a sandwich.” = Hãy mang theo mũ, nước và một chiếc bánh sandwich. Học sinh tập trung ở cổng trường lúc 7 giờ 45.',
          vi: 'Mũ, nước và bánh sandwich.'
        },
    {
          id: 'a1-r11',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u4',
          title: 'Thư viện trường',
          task: 'Đọc nội quy và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'The school library is [0] to all students. You can borrow three books [1] two weeks. Please be quiet and [2] the books back on time.',
          bank: ['open', 'for', 'give', 'at', 'bring'],
          answers: [0, 1, 4],
          hint: '“open to all students” = mở cửa cho mọi học sinh; “for two weeks” = trong hai tuần; “bring the books back” = mang sách trả lại.',
          explain: '“The school library is open to all students. You can borrow three books for two weeks. Please be quiet and bring the books back on time.” = Thư viện trường mở cho tất cả học sinh. Bạn có thể mượn ba cuốn sách trong hai tuần. Hãy giữ yên lặng và trả sách đúng hạn.',
          vi: 'Thư viện trường mở cho mọi học sinh, cho mượn ba cuốn trong hai tuần và nhắc trả sách đúng hạn.'
        },
    {
          id: 'a1-w11',
          skill: 'write',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u4',
          title: 'Tiết tiếng Anh sáng thứ Ba',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Chúng tôi có tiết tiếng Anh vào sáng thứ Ba.',
          chips: ['on', 'English', 'have', 'morning', 'We', 'Tuesday'],
          order: [4, 2, 1, 0, 5, 3],
          sentence: 'We have English on Tuesday morning.',
          hint: 'Thứ trong tuần dùng “on”: on Tuesday morning. “have + môn học” = có tiết môn đó.',
          explain: '“We have English on Tuesday morning.” = Chúng tôi có tiết tiếng Anh vào sáng thứ Ba. Nhớ dùng giới từ “on” trước thứ trong tuần.',
          vi: 'Chúng tôi có tiết tiếng Anh vào sáng thứ Ba.'
        },
    {
          id: 'a1-w12',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u4',
          title: 'Chủ nhật không đi học',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Cô ấy không đi học vào Chủ nhật. Cô ấy làm bài tập ở nhà.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'She [0] go to school on Sunday. She [1] her homework at home.',
          bank: ['doesn’t', 'does', 'do', 'don’t'],
          answers: [0, 1],
          hint: 'Chủ ngữ “She” dùng “doesn’t” cho phủ định và “does” cho khẳng định: She doesn’t go… / She does her homework.',
          explain: '“She doesn’t go to school on Sunday. She does her homework at home.” = Cô ấy không đi học vào Chủ nhật. Cô ấy làm bài tập về nhà ở nhà.',
          vi: 'Cô ấy không đi học vào Chủ nhật mà làm bài tập ở nhà.'
        },
    {
          id: 'a1-w13',
          skill: 'write',
          cefr: 'A1',
          kind: 'sort',
          topic: 'a1-u4',
          title: 'Trong lớp hay ở sân trường?',
          task: 'Phân loại từ theo nơi xuất hiện',
          ask: 'Từ này thuộc về lớp học hay sân trường?',
          buckets: [
            {
              label: 'Trong lớp học',
              emoji: '🏫',
              sub: 'bảng, thước kẻ, giáo viên…'
            },
            {
              label: 'Sân trường & thể thao',
              emoji: '⚽',
              sub: 'bóng đá, sân chơi…'
            }
          ],
          items: [
            {
              text: 'blackboard',
              bucket: 0
            },
            {
              text: 'football',
              bucket: 1
            },
            {
              text: 'ruler',
              bucket: 0
            },
            {
              text: 'playground',
              bucket: 1
            },
            {
              text: 'teacher',
              bucket: 0
            },
            {
              text: 'basketball',
              bucket: 1
            }
          ],
          hint: 'blackboard (bảng), ruler (thước kẻ), teacher (giáo viên) ở trong lớp; football, basketball, playground ở sân trường.',
          explain: 'Trong lớp: blackboard, ruler, teacher. Ở sân trường: football, playground, basketball. Học từ theo chủ đề giúp bạn nhớ theo cụm.',
          vi: 'Trong lớp: bảng, thước, giáo viên. Sân trường: bóng đá, sân chơi, bóng rổ.'
        },
    {
          id: 'a1-w16',
          skill: 'write',
          cefr: 'A1',
          kind: 'type',
          topic: 'a1-u4',
          title: 'Nam học tiếng Anh mỗi ngày',
          task: 'Gõ dạng đúng của động từ trong ngoặc',
          cueVi: 'Nam học tiếng Anh mỗi ngày.',
          ask: 'Gõ dạng đúng của động từ trong ngoặc:',
          prompt: 'Nam ___ (study) English every day.',
          accept: ['studies'],
          hint: 'Chủ ngữ “Nam” (he) ở hiện tại đơn: study tận cùng là phụ âm + y → đổi y thành i rồi thêm -es: studies.',
          explain: '“Nam studies English every day.” = Nam học tiếng Anh mỗi ngày. Với he/she/it, “study” thành “studies”.',
          vi: 'Nam học tiếng Anh mỗi ngày.'
        },
    {
          id: 'a1-s08',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u4',
          title: 'Môn học yêu thích',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'What’s your favourite subject?'
          },
          say: {
            text: 'My favourite subject is science because I like doing experiments.',
            vi: 'Môn yêu thích của mình là Khoa học vì mình thích làm thí nghiệm.',
            keywords: ['favourite', 'subject', 'science', 'like', 'experiments'],
            need: 0.55
          },
          ask: 'Vì sao người nói thích môn Khoa học?',
          options: [
            {
              text: 'Vì bạn ấy thích làm thí nghiệm'
            },
            {
              text: 'Vì thầy giáo rất vui tính'
            },
            {
              text: 'Vì môn này không có bài tập'
            },
            {
              text: 'Vì bạn ấy muốn làm bác sĩ'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Lý do đứng sau “because”: “I like doing experiments” = thích làm thí nghiệm.',
          explain: '“My favourite subject is science because I like doing experiments.” = Môn yêu thích của mình là Khoa học vì mình thích làm thí nghiệm. Sau “like” có thể dùng V-ing: like doing.',
          vi: 'Môn yêu thích của mình là Khoa học vì mình thích làm thí nghiệm.'
        },
    {
          id: 'a1-s09',
          skill: 'speak',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u4',
          title: 'Hỏi bài cô giáo',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Cô giáo',
            avatar: '👩‍🏫',
            line: 'Do you have any questions?'
          },
          say: {
            text: 'Yes, I have a question about the homework.',
            vi: 'Có ạ, em có một câu hỏi về bài tập về nhà.',
            keywords: ['yes', 'have', 'question', 'about', 'homework'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['homework', 'I', 'about', 'Yes', 'a', 'question', 'have', 'the'],
          order: [3, 1, 6, 4, 5, 2, 7, 0],
          sentence: 'Yes, I have a question about the homework.',
          hint: '“have a question about + chủ đề” = có câu hỏi về điều gì. “homework” là danh từ không đếm được nên có “the”.',
          explain: '“Yes, I have a question about the homework.” = Có ạ, em có một câu hỏi về bài tập về nhà. “a question about something” là cụm hay dùng trong lớp học.',
          vi: 'Có ạ, em có một câu hỏi về bài tập về nhà.'
        },
    {
          id: 'a1-l08',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u5',
          title: 'Gọi món ở quán',
          audio: {
            text: 'I’d like a bowl of noodles and a glass of orange juice, please.',
            rate: 0.88
          },
          ask: 'Người khách gọi đồ uống gì?',
          options: [
            {
              text: 'Nước cam'
            },
            {
              text: 'Nước táo'
            },
            {
              text: 'Sữa'
            },
            {
              text: 'Trà'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe phần sau “a glass of…”: “orange juice” = nước cam.',
          explain: '“I’d like a bowl of noodles and a glass of orange juice, please.” = Cho tôi một bát mì và một ly nước cam. “I’d like…” là cách gọi món lịch sự.',
          vi: 'Một bát mì và một ly nước cam.'
        },
    {
          id: 'a1-l13',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u5',
          title: 'Bữa sáng của tôi',
          audio: {
            text: 'I have bread and milk for breakfast.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['milk', 'and', 'breakfast', 'I', 'bread', 'for', 'have'],
          order: [3, 6, 4, 1, 0, 5, 2],
          sentence: 'I have bread and milk for breakfast.',
          hint: '“have + món ăn + for breakfast” = ăn gì vào bữa sáng. bread = bánh mì, milk = sữa.',
          explain: '“I have bread and milk for breakfast.” = Mình ăn bánh mì và uống sữa vào bữa sáng.',
          vi: 'Mình ăn bánh mì và uống sữa vào bữa sáng.'
        },
    {
          id: 'a1-r12',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u5',
          title: 'Thực đơn bữa trưa',
          task: 'Đọc thực đơn và trả lời câu hỏi',
          passage: {
            type: 'menu',
            tag: '🍽️ Thực đơn',
            title: 'LUNCH MENU',
            lines: ['Chicken rice with soup — 45,000đ', 'Beef noodles — 50,000đ', 'Vegetarian salad — 35,000đ', 'Free iced tea with every meal']
          },
          ask: 'Which dish is the cheapest?',
          askVi: 'Món nào rẻ nhất?',
          options: [
            {
              text: 'Chicken rice'
            },
            {
              text: 'Beef noodles'
            },
            {
              text: 'Vegetarian salad'
            },
            {
              text: 'Iced tea'
            }
          ],
          answer: 2,
          eliminate: 0,
          hint: 'So sánh giá: 45,000đ – 50,000đ – 35,000đ. 35,000đ là rẻ nhất, thuộc món “Vegetarian salad”.',
          explain: '“Vegetarian salad — 35,000đ” là món rẻ nhất trong thực đơn (35 nghìn đồng). “Free iced tea” là đồ uống miễn phí kèm mỗi suất ăn.',
          vi: 'Món salad rau củ (Vegetarian salad).'
        },
    {
          id: 'a1-r13',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u5',
          title: 'Bữa tối của gia đình',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'We usually have dinner at 7 p.m. My mother cooks rice and fish. I [0] like fish, so she often makes chicken [1] me. After dinner, we [2] some fruit.',
          bank: ['don’t', 'for', 'eat', 'doesn’t', 'drink'],
          answers: [0, 1, 2],
          hint: '“I don’t like fish” (phủ định với I); “chicken for me” = gà cho mình; “eat some fruit” = ăn chút trái cây.',
          explain: '“I don’t like fish, so she often makes chicken for me. After dinner, we eat some fruit.” = Mình không thích cá nên mẹ hay nấu gà cho mình. Sau bữa tối, cả nhà ăn chút trái cây.',
          vi: 'Cả nhà ăn tối lúc 7 giờ; mình không thích cá nên mẹ nấu gà cho mình, sau đó ăn trái cây.'
        },
    {
          id: 'a1-w17',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u5',
          title: 'Bao nhiêu nước trong chai?',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Có bao nhiêu nước trong chai? — Có một ít nước.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'How [0] water is there in the bottle? — There is [1] water.',
          bank: ['much', 'many', 'a little', 'a few'],
          answers: [0, 2],
          hint: '“water” là danh từ không đếm được nên hỏi bằng “How much”; “a little + danh từ không đếm được” = một ít.',
          explain: '“How much water is there in the bottle? — There is a little water.” = Có bao nhiêu nước trong chai? — Có một ít nước. “Much” và “a little” đi với danh từ không đếm được.',
          vi: 'Có bao nhiêu nước trong chai? — Có một ít nước.'
        },
    {
          id: 'a1-w18',
          skill: 'write',
          cefr: 'A1',
          kind: 'type',
          topic: 'a1-u5',
          title: 'Mời uống trà',
          task: 'Gõ dạng đúng của động từ trong ngoặc',
          cueVi: 'Bạn có muốn uống chút trà không?',
          ask: 'Gõ dạng đúng của động từ trong ngoặc:',
          prompt: 'Would you like ___ (drink) some tea?',
          accept: ['to drink'],
          hint: 'Cấu trúc lời mời: “Would you like + to + động từ nguyên mẫu?” — Would you like to drink…?',
          explain: '“Would you like to drink some tea?” = Bạn có muốn uống chút trà không? Sau “would like” dùng “to + V” khi nói muốn làm gì.',
          vi: 'Bạn có muốn uống chút trà không?'
        },
    {
          id: 'a1-w19',
          skill: 'write',
          cefr: 'A1',
          kind: 'match',
          topic: 'a1-u5',
          title: 'Một bát, một ly…',
          task: 'Nối lượng từ với danh từ đi kèm đúng',
          ask: 'Nối mỗi cụm lượng từ với danh từ phù hợp:',
          left: ['a bowl of', 'a glass of', 'a cup of', 'a plate of'],
          right: ['rice', 'soup', 'water', 'tea'],
          answer: [1, 2, 3, 0],
          hint: 'a bowl of soup (một bát súp), a glass of water (một ly nước), a cup of tea (một tách trà), a plate of rice (một đĩa cơm).',
          explain: 'a bowl of soup / a glass of water / a cup of tea / a plate of rice. Mỗi loại đồ ăn, thức uống đi với một lượng từ quen thuộc: bát, ly, tách, đĩa.',
          vi: 'Một bát súp, một ly nước, một tách trà, một đĩa cơm.'
        },
    {
          id: 'a1-s10',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u5',
          title: 'Gọi đồ uống',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Nhân viên phục vụ',
            avatar: '🧑‍🍳',
            line: 'What would you like to drink?'
          },
          say: {
            text: 'I\'d like a glass of orange juice, please.',
            vi: 'Cho mình một ly nước cam nhé.',
            keywords: ['like', 'glass', 'orange', 'juice'],
            need: 0.6
          },
          ask: 'Câu vừa luyện nói dùng khi nào?',
          options: [
            {
              text: 'Khi gọi đồ uống ở quán'
            },
            {
              text: 'Khi xin hóa đơn thanh toán'
            },
            {
              text: 'Khi mời bạn về nhà ăn cơm'
            },
            {
              text: 'Khi khen món ăn ngon'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“I’d like + đồ uống” = cho tôi …; “a glass of orange juice” = một ly nước cam — câu gọi đồ uống.',
          explain: '“I’d like a glass of orange juice, please.” = Cho mình một ly nước cam nhé. “I’d like…” (I would like) là cách gọi món lịch sự.',
          vi: 'Cho mình một ly nước cam nhé.'
        },
    {
          id: 'a1-s11',
          skill: 'speak',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u5',
          title: 'Từ chối thêm cơm',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Chị gái',
            avatar: '👩',
            line: 'Would you like some more rice?'
          },
          say: {
            text: 'No, thank you. I\'m full.',
            vi: 'Không, cảm ơn chị. Em no rồi.',
            keywords: ['no', 'thank', 'full'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu từ chối lịch sự:',
          chips: ['full', 'thank', 'I’m', 'No', 'you'],
          order: [3, 1, 4, 2, 0],
          sentence: 'No, thank you. I\'m full.',
          hint: 'Từ chối lịch sự: “No, thank you.” Sau đó giải thích “I’m full.” = mình no rồi.',
          explain: '“No, thank you. I’m full.” = Không, cảm ơn. Mình no rồi. Khi từ chối đồ ăn, hãy nói “No, thank you” thay vì chỉ nói “No”.',
          vi: 'Không, cảm ơn chị. Em no rồi.'
        },
    {
          id: 'a1-l14',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u6',
          title: 'Giá áo phông',
          audio: {
            text: 'How much is this T-shirt? — It’s one hundred and twenty thousand dong.',
            rate: 0.85
          },
          ask: 'How much is the T-shirt?',
          askVi: 'Chiếc áo phông giá bao nhiêu?',
          options: [
            {
              text: '100,000 đồng'
            },
            {
              text: '120,000 đồng'
            },
            {
              text: '150,000 đồng'
            },
            {
              text: '200,000 đồng'
            }
          ],
          answer: 1,
          eliminate: 0,
          hint: 'Nghe số tiền sau “It’s…”: “one hundred and twenty thousand dong” = một trăm hai mươi nghìn đồng.',
          explain: '“How much is this T-shirt? — It’s one hundred and twenty thousand dong.” = Chiếc áo phông này bao nhiêu tiền? — Một trăm hai mươi nghìn đồng.',
          vi: 'Một trăm hai mươi nghìn đồng.'
        },
    {
          id: 'a1-l15',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u6',
          title: 'Đôi giày chật',
          audio: {
            text: 'These shoes are too small. I need a bigger size.',
            rate: 0.88
          },
          ask: 'What is the problem with the shoes?',
          askVi: 'Đôi giày có vấn đề gì?',
          options: [
            {
              text: 'They are too small'
            },
            {
              text: 'They are too big'
            },
            {
              text: 'They are too expensive'
            },
            {
              text: 'They are too dirty'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe cụm “too small” = quá nhỏ, và “a bigger size” = cỡ lớn hơn.',
          explain: '“These shoes are too small. I need a bigger size.” = Đôi giày này quá nhỏ. Tôi cần cỡ lớn hơn.',
          vi: 'Đôi giày quá nhỏ.'
        },
    {
          id: 'a1-l16',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u6',
          title: 'Chiếc túi này giá bao nhiêu?',
          audio: {
            text: 'How much does this bag cost?',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['cost', 'bag', 'much', 'How', 'this', 'does'],
          order: [3, 2, 5, 4, 1, 0],
          sentence: 'How much does this bag cost?',
          hint: 'Hỏi giá với động từ “cost”: How much + does + this bag + cost?',
          explain: '“How much does this bag cost?” = Chiếc túi này giá bao nhiêu? “How much does + danh từ số ít + cost?” là mẫu hỏi giá.',
          vi: 'Chiếc túi này giá bao nhiêu?'
        },
    {
          id: 'a1-l17',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u6',
          title: 'Muốn mua áo mới',
          audio: {
            text: 'I would like to buy a new shirt.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['buy', 'like', 'new', 'I', 'to', 'shirt', 'a', 'would'],
          order: [3, 7, 1, 4, 0, 6, 2, 5],
          sentence: 'I would like to buy a new shirt.',
          hint: '“would like to + động từ” = muốn làm gì; “a new shirt” = một chiếc áo sơ mi mới.',
          explain: '“I would like to buy a new shirt.” = Tôi muốn mua một chiếc áo sơ mi mới.',
          vi: 'Tôi muốn mua một chiếc áo sơ mi mới.'
        },
    {
          id: 'a1-r14',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u6',
          title: 'Khuyến mãi cuối tuần',
          task: 'Đọc biển quảng cáo và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '🏷️ Khuyến mãi',
            title: 'BIG SALE THIS WEEKEND',
            lines: ['T-shirts: buy one, get one free', 'Shoes: 30% off', 'Open: 8 a.m. – 10 p.m., 2nd floor']
          },
          ask: 'What do you get if you buy one T-shirt?',
          askVi: 'Nếu mua một chiếc áo phông, bạn được gì?',
          options: [
            {
              text: 'One free T-shirt'
            },
            {
              text: 'A free pair of shoes'
            },
            {
              text: '30% off a T-shirt'
            },
            {
              text: 'A free bag'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Cụm “buy one, get one free” = mua một tặng một. Giảm 30% chỉ áp dụng cho giày.',
          explain: '“T-shirts: buy one, get one free” = Áo phông: mua một tặng một. “Shoes: 30% off” = Giày giảm 30%.',
          vi: 'Được tặng thêm một chiếc áo phông.'
        },
    {
          id: 'a1-r15',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u6',
          title: 'Đi trung tâm thương mại',
          task: 'Đọc tin nhắn và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '💬 Tin nhắn',
            to: 'Gửi: Mai',
            greet: 'Mai ơi,',
            lines: ['I’m free on Saturday morning. Let’s go to the new shopping centre. I want to buy a birthday present for my mum. See you at 9 a.m.!'],
            sign: '— Huy'
          },
          ask: 'Why does Huy want to go to the shopping centre?',
          askVi: 'Vì sao Huy muốn đến trung tâm thương mại?',
          options: [
            {
              text: 'To buy a birthday present for his mum'
            },
            {
              text: 'To buy new shoes for school'
            },
            {
              text: 'To meet his teacher'
            },
            {
              text: 'To watch a film'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm câu “I want to buy…”: “a birthday present for my mum” = quà sinh nhật cho mẹ.',
          explain: '“I want to buy a birthday present for my mum.” = Mình muốn mua quà sinh nhật cho mẹ. “present” = món quà.',
          vi: 'Mua quà sinh nhật cho mẹ.'
        },
    {
          id: 'a1-r16',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u6',
          title: 'Chọn áo khoác',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'I want to buy a jacket. The blue jacket is nice, but it is too [0]. The black one is cheaper, so I [1] the black one. It [2] 200,000 đồng.',
          bank: ['expensive', 'buy', 'costs', 'cheap', 'sell'],
          answers: [0, 1, 2],
          hint: '“too expensive” = quá đắt (nhưng cái màu đen thì “cheaper”); “I buy the black one”; “It costs 200,000 đồng”.',
          explain: '“The blue jacket is nice, but it is too expensive. The black one is cheaper, so I buy the black one. It costs 200,000 đồng.” = Áo khoác xanh đẹp nhưng quá đắt. Cái màu đen rẻ hơn nên mình mua cái màu đen. Nó giá 200.000 đồng.',
          vi: 'Áo khoác xanh quá đắt nên mình mua áo khoác đen rẻ hơn, giá 200.000 đồng.'
        },
    {
          id: 'a1-r17',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u6',
          title: 'Đi siêu thị',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'The supermarket is [0] to my house, so I walk there. I need some milk and eggs. There [1] any bread, so I buy some cake, [2].',
          bank: ['near', 'isn’t', 'too', 'far', 'aren’t'],
          answers: [0, 1, 2],
          hint: '“near to my house” = gần nhà; “There isn’t any bread” (bread không đếm được); “too” = cũng vậy.',
          explain: '“The supermarket is near to my house, so I walk there. I need some milk and eggs. There isn’t any bread, so I buy some cake, too.” = Siêu thị gần nhà nên mình đi bộ tới đó. Mình cần sữa và trứng. Ở đó không có bánh mì nên mình mua ít bánh ngọt nữa.',
          vi: 'Siêu thị gần nhà; mình mua sữa, trứng và bánh ngọt vì không có bánh mì.'
        },
    {
          id: 'a1-w21',
          skill: 'write',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u6',
          title: 'Chiếc áo này bao nhiêu tiền?',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Chiếc áo sơ mi này giá bao nhiêu tiền?',
          chips: ['is', 'shirt', 'much', 'How', 'this'],
          order: [3, 2, 0, 4, 1],
          sentence: 'How much is this shirt?',
          hint: 'Hỏi giá: “How much is + danh từ số ít?” — How much is this shirt?',
          explain: '“How much is this shirt?” = Chiếc áo sơ mi này giá bao nhiêu? Với danh từ số ít dùng “is”, với số nhiều dùng “are”.',
          vi: 'Chiếc áo sơ mi này giá bao nhiêu?'
        },
    {
          id: 'a1-w22',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u6',
          title: 'Đôi giày này bao nhiêu tiền?',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Tôi muốn mua đôi giày này. Chúng giá bao nhiêu tiền?',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'I want to buy [0] shoes. How [1] are they?',
          bank: ['these', 'much', 'this', 'many'],
          answers: [0, 1],
          hint: '“shoes” là số nhiều nên dùng “these shoes”; hỏi giá số nhiều: “How much are they?”',
          explain: '“I want to buy these shoes. How much are they?” = Tôi muốn mua đôi giày này. Chúng giá bao nhiêu tiền? “These” đi với danh từ số nhiều ở gần.',
          vi: 'Tôi muốn mua đôi giày này. Chúng giá bao nhiêu tiền?'
        },
    {
          id: 'a1-w23',
          skill: 'write',
          cefr: 'A1',
          kind: 'sort',
          topic: 'a1-u6',
          title: 'Hỏi giá hay hỏi cỡ?',
          task: 'Phân loại câu theo mục đích khi mua sắm',
          ask: 'Câu này dùng để hỏi giá tiền hay hỏi kích cỡ?',
          buckets: [
            {
              label: 'Hỏi giá tiền',
              emoji: '💰',
              sub: 'How much…? / cheap, expensive'
            },
            {
              label: 'Hỏi kích cỡ',
              emoji: '📏',
              sub: 'What size…? / small, large'
            }
          ],
          items: [
            {
              text: 'How much is it?',
              bucket: 0
            },
            {
              text: 'What size are they?',
              bucket: 1
            },
            {
              text: 'It is too expensive.',
              bucket: 0
            },
            {
              text: 'Do you have a larger size?',
              bucket: 1
            },
            {
              text: 'Can I try size M?',
              bucket: 1
            },
            {
              text: 'It is 50,000 đồng.',
              bucket: 0
            }
          ],
          hint: '“How much” và các từ expensive, đồng nói về giá tiền. “Size”, small/large/M nói về kích cỡ.',
          explain: 'Hỏi giá: How much is it? / It is too expensive. / It is 50,000 đồng. Hỏi cỡ: What size are they? / Do you have a larger size? / Can I try size M?',
          vi: 'Hỏi giá: How much is it? / too expensive / 50,000 đồng. Hỏi cỡ: What size…? / larger size / size M.'
        },
    {
          id: 'a1-w24',
          skill: 'write',
          cefr: 'A1',
          kind: 'match',
          topic: 'a1-u6',
          title: 'Hội thoại ở cửa hàng',
          task: 'Nối câu hỏi với câu trả lời phù hợp',
          ask: 'Nối mỗi câu hỏi của khách với câu trả lời đúng:',
          left: ['How much is this hat?', 'Can I try it on?', 'What size do you wear?', 'Do you have it in blue?'],
          right: ['Yes, here you are.', 'It’s 80,000 đồng.', 'Size M, please.', 'Sorry, only in red.'],
          answer: [1, 0, 2, 3],
          hint: 'Hỏi giá → trả lời bằng số tiền; “Can I…?” → “Yes, here you are.”; hỏi size → “Size M”; hỏi màu xanh → “Sorry, only in red.”',
          explain: 'How much is this hat? – It’s 80,000 đồng. / Can I try it on? – Yes, here you are. / What size do you wear? – Size M, please. / Do you have it in blue? – Sorry, only in red.',
          vi: 'Mẫu hội thoại mua sắm: hỏi giá, thử đồ, hỏi cỡ, hỏi màu.'
        },
    {
          id: 'a1-s12',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u6',
          title: 'Cần tìm áo khoác',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Nhân viên cửa hàng',
            avatar: '🧑‍💼',
            line: 'Hello! Can I help you?'
          },
          say: {
            text: 'Yes, I\'m looking for a jacket.',
            vi: 'Vâng, mình đang tìm một chiếc áo khoác.',
            keywords: ['yes', 'looking', 'jacket'],
            need: 0.6
          },
          ask: 'Câu vừa luyện nói dùng khi nào?',
          options: [
            {
              text: 'Khi vào cửa hàng và muốn tìm món đồ mình cần'
            },
            {
              text: 'Khi muốn trả lại hàng đã mua'
            },
            {
              text: 'Khi muốn thanh toán hóa đơn'
            },
            {
              text: 'Khi khen chiếc áo của bạn rất đẹp'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“I’m looking for + đồ vật” = mình đang tìm… — câu nói với nhân viên khi cần tìm món đồ.',
          explain: '“Yes, I’m looking for a jacket.” = Vâng, mình đang tìm một chiếc áo khoác. “look for” nghĩa là tìm kiếm.',
          vi: 'Vâng, mình đang tìm một chiếc áo khoác.'
        },
    {
          id: 'a1-s13',
          skill: 'speak',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u6',
          title: 'Thử đồ trước đã',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Nhân viên cửa hàng',
            avatar: '👩‍💼',
            line: 'Do you like this T-shirt?'
          },
          say: {
            text: 'Yes, but I want to try it on first.',
            vi: 'Có ạ, nhưng mình muốn thử nó trước đã.',
            keywords: ['yes', 'want', 'try', 'first'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['on', 'want', 'Yes', 'try', 'first', 'but', 'to', 'I', 'it'],
          order: [2, 5, 7, 1, 6, 3, 8, 0, 4],
          sentence: 'Yes, but I want to try it on first.',
          hint: '“try it on” = mặc thử nó; “want to + V” = muốn làm gì; “first” = trước đã.',
          explain: '“Yes, but I want to try it on first.” = Có ạ, nhưng mình muốn thử nó trước đã. Cụm “try something on” là mặc thử quần áo.',
          vi: 'Có ạ, nhưng mình muốn thử nó trước đã.'
        },
    {
          id: 'a1-l18',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u7',
          title: 'Đi học bằng gì?',
          audio: {
            text: 'I usually get up at six o’clock and go to school by bike.',
            rate: 0.88
          },
          ask: 'How does the speaker go to school?',
          askVi: 'Người nói đi học bằng phương tiện gì?',
          options: [
            {
              text: 'By bike'
            },
            {
              text: 'By bus'
            },
            {
              text: 'On foot'
            },
            {
              text: 'By car'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe cụm “by bike” ở cuối câu: đi bằng xe đạp.',
          explain: '“I usually get up at six o’clock and go to school by bike.” = Mình thường thức dậy lúc 6 giờ và đi học bằng xe đạp.',
          vi: 'Bằng xe đạp.'
        },
    {
          id: 'a1-l19',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u7',
          title: 'Mấy giờ phim bắt đầu?',
          audio: {
            text: 'What time does the film start? — At half past seven.',
            rate: 0.86
          },
          ask: 'What time does the film start?',
          askVi: 'Phim bắt đầu lúc mấy giờ?',
          options: [
            {
              text: '6:30'
            },
            {
              text: '7:00'
            },
            {
              text: '7:30'
            },
            {
              text: '8:00'
            }
          ],
          answer: 2,
          eliminate: 0,
          hint: '“Half past seven” = bảy giờ rưỡi (7 giờ 30).',
          explain: '“At half past seven.” = Lúc 7 giờ 30. “Half past + giờ” nghĩa là … giờ rưỡi.',
          vi: 'Lúc 7 giờ 30.'
        },
    {
          id: 'a1-l20',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u7',
          title: 'Bài tập mỗi tối',
          audio: {
            text: 'My sister does her homework every evening.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['homework', 'evening', 'does', 'My', 'her', 'every', 'sister'],
          order: [3, 6, 2, 4, 0, 5, 1],
          sentence: 'My sister does her homework every evening.',
          hint: 'Chủ ngữ “My sister” (she) + “does” + “her homework”; “every evening” = mỗi buổi tối.',
          explain: '“My sister does her homework every evening.” = Chị gái mình làm bài tập về nhà mỗi buổi tối. “Do homework” → “does homework” với she/he/it.',
          vi: 'Chị gái mình làm bài tập về nhà mỗi buổi tối.'
        },
    {
          id: 'a1-r18',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u7',
          title: 'Một ngày của Minh',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Lan',
            greet: 'Chào Lan,',
            lines: ['Every morning I get up at 5:30 and feed the chickens. I have breakfast at 6:30 and then I go to school by bus. In the evening, I do my homework and go to bed at 10 p.m.'],
            sign: '— Minh'
          },
          ask: 'What does Minh do at 5:30?',
          askVi: 'Minh làm gì lúc 5 giờ 30?',
          options: [
            {
              text: 'He gets up and feeds the chickens'
            },
            {
              text: 'He has breakfast'
            },
            {
              text: 'He goes to school'
            },
            {
              text: 'He does his homework'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm mốc giờ “5:30”: “I get up at 5:30 and feed the chickens” — thức dậy và cho gà ăn.',
          explain: '“Every morning I get up at 5:30 and feed the chickens.” = Mỗi sáng mình thức dậy lúc 5 giờ 30 và cho gà ăn. “feed the chickens” = cho gà ăn.',
          vi: 'Thức dậy và cho gà ăn.'
        },
    {
          id: 'a1-r19',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u7',
          title: 'Thời gian rảnh của Hà',
          task: 'Đọc đoạn văn và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '📖 Đoạn văn',
            to: 'Chủ đề: My free time',
            greet: 'My free time',
            lines: ['In my free time, I usually read comics or play chess with my brother. On Sundays, I go swimming with my dad. I don’t like watching TV.'],
            sign: '— Hà'
          },
          ask: 'What does Ha do on Sundays?',
          askVi: 'Hà làm gì vào Chủ nhật?',
          options: [
            {
              text: 'She goes swimming with her dad'
            },
            {
              text: 'She reads comics'
            },
            {
              text: 'She plays chess with her brother'
            },
            {
              text: 'She watches TV'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: 'Tìm cụm “On Sundays”: “I go swimming with my dad” — đi bơi cùng bố.',
          explain: '“On Sundays, I go swimming with my dad.” = Chủ nhật mình đi bơi cùng bố. Còn đọc truyện tranh và chơi cờ là việc thường làm lúc rảnh.',
          vi: 'Cô ấy đi bơi cùng bố.'
        },
    {
          id: 'a1-r20',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u7',
          title: 'Chủ nhật của tôi',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'On Sundays, I don’t get up early. I [0] breakfast with my family at 9 a.m. In the afternoon, I [1] my grandparents. My grandma [2] delicious cakes.',
          bank: ['have', 'visit', 'cooks', 'has', 'make'],
          answers: [0, 1, 2],
          hint: '“I have breakfast” (chủ ngữ I dùng “have”); “I visit my grandparents” = thăm ông bà; “My grandma cooks…” (she → thêm -s).',
          explain: '“I have breakfast with my family at 9 a.m. In the afternoon, I visit my grandparents. My grandma cooks delicious cakes.” = Mình ăn sáng cùng gia đình lúc 9 giờ. Chiều mình đi thăm ông bà. Bà nấu những chiếc bánh ngon tuyệt.',
          vi: 'Chủ nhật mình dậy muộn, ăn sáng lúc 9 giờ, chiều thăm ông bà và ăn bánh bà nấu.'
        },
    {
          id: 'a1-w25',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u7',
          title: 'Đi ngủ lúc mười giờ',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Tôi thường đi ngủ lúc mười giờ tối.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'I usually [0] to bed at ten o’clock [1] night.',
          bank: ['go', 'at', 'in', 'on'],
          answers: [0, 1],
          hint: '“go to bed” = đi ngủ; cụm cố định “at night” = vào ban đêm (dùng “at”, không dùng “in” hay “on”).',
          explain: '“I usually go to bed at ten o’clock at night.” = Tôi thường đi ngủ lúc mười giờ tối. “At night” là cụm cố định.',
          vi: 'Tôi thường đi ngủ lúc mười giờ tối.'
        },
    {
          id: 'a1-w26',
          skill: 'write',
          cefr: 'A1',
          kind: 'match',
          topic: 'a1-u7',
          title: 'Cụm từ thói quen hằng ngày',
          task: 'Nối mỗi cụm từ với phần còn thiếu để tạo câu đúng',
          ask: 'Nối mỗi cụm từ ở cột trái với phần phù hợp ở cột phải:',
          left: ['I get up', 'I brush my', 'I have', 'I go'],
          right: ['lunch at noon.', 'to bed at ten.', 'early every day.', 'teeth before bed.'],
          answer: [2, 3, 0, 1],
          hint: 'get up early (dậy sớm); brush my teeth (đánh răng); have lunch (ăn trưa); go to bed (đi ngủ).',
          explain: 'I get up early every day. / I brush my teeth before bed. / I have lunch at noon. / I go to bed at ten. Đây là các cụm từ cố định khi nói về thói quen hằng ngày.',
          vi: 'Dậy sớm mỗi ngày, đánh răng trước khi ngủ, ăn trưa lúc 12 giờ, đi ngủ lúc 10 giờ.'
        },
    {
          id: 'a1-s14',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u7',
          title: 'Mấy giờ bạn thức dậy?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '🧑',
            line: 'What time do you usually get up?'
          },
          say: {
            text: 'I usually get up at half past six on weekdays.',
            vi: 'Mình thường thức dậy lúc 6 giờ rưỡi vào các ngày trong tuần.',
            keywords: ['usually', 'get', 'half', 'past', 'six', 'weekdays'],
            need: 0.55
          },
          ask: 'Người nói thức dậy lúc mấy giờ?',
          options: [
            {
              text: '6:30'
            },
            {
              text: '6:00'
            },
            {
              text: '7:30'
            },
            {
              text: '5:30'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“Half past six” = sáu giờ rưỡi = 6 giờ 30. “On weekdays” = vào các ngày trong tuần.',
          explain: '“I usually get up at half past six on weekdays.” = Mình thường thức dậy lúc 6 giờ rưỡi vào các ngày đi học. “Half past six” là 6:30.',
          vi: 'Mình thường thức dậy lúc 6 giờ rưỡi vào các ngày trong tuần.'
        },
    {
          id: 'a1-s15',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u7',
          title: 'Chơi cầu lông mỗi chiều',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn thân',
            avatar: '👦',
            line: 'Do you often play sports after school?'
          },
          say: {
            text: 'Yes, I play badminton with my friends every afternoon.',
            vi: 'Có, mình chơi cầu lông cùng bạn bè mỗi buổi chiều.',
            keywords: ['yes', 'play', 'badminton', 'friends', 'every', 'afternoon'],
            need: 0.6
          },
          ask: 'Người nói thường làm gì mỗi buổi chiều?',
          options: [
            {
              text: 'Chơi cầu lông cùng bạn bè'
            },
            {
              text: 'Đi bơi cùng bố'
            },
            {
              text: 'Xem tivi ở nhà'
            },
            {
              text: 'Làm bài tập về nhà'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“play badminton with my friends” = chơi cầu lông cùng bạn bè; “every afternoon” = mỗi buổi chiều.',
          explain: '“Yes, I play badminton with my friends every afternoon.” = Có, mình chơi cầu lông cùng bạn bè mỗi buổi chiều. “Every + khoảng thời gian” diễn tả thói quen.',
          vi: 'Chơi cầu lông cùng bạn bè mỗi buổi chiều.'
        },
    {
          id: 'a1-l21',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u8',
          title: 'Hỏi đường đến nhà ga',
          audio: {
            text: 'Excuse me, how can I get to the train station? — Go straight and turn left at the bank.',
            rate: 0.88
          },
          ask: 'Where does the person want to go?',
          askVi: 'Người hỏi muốn đi đâu?',
          options: [
            {
              text: 'The train station'
            },
            {
              text: 'The bank'
            },
            {
              text: 'The supermarket'
            },
            {
              text: 'The post office'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Câu hỏi đầu tiên: “how can I get to the train station?” — ngân hàng (bank) chỉ là mốc để rẽ trái.',
          explain: '“How can I get to the train station?” = Làm thế nào để đến nhà ga? Người trả lời chỉ: đi thẳng rồi rẽ trái ở ngân hàng.',
          vi: 'Nhà ga.'
        },
    {
          id: 'a1-l22',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u8',
          title: 'Xe buýt số mấy?',
          audio: {
            text: 'The bus number twelve stops in front of the museum.',
            rate: 0.86
          },
          ask: 'Which bus stops in front of the museum?',
          askVi: 'Xe buýt số mấy dừng trước bảo tàng?',
          options: [
            {
              text: 'Bus 12'
            },
            {
              text: 'Bus 20'
            },
            {
              text: 'Bus 2'
            },
            {
              text: 'Bus 22'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Nghe kỹ số sau “bus number”: “twelve” = mười hai (12), khác với “twenty” (20).',
          explain: '“The bus number twelve stops in front of the museum.” = Xe buýt số 12 dừng ngay trước bảo tàng.',
          vi: 'Xe buýt số 12.'
        },
    {
          id: 'a1-l23',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u8',
          title: 'Công viên cạnh thư viện',
          audio: {
            text: 'The park is near a library.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['library', 'is', 'near', 'The', 'a', 'park'],
          order: [3, 5, 1, 2, 4, 0],
          sentence: 'The park is near a library.',
          hint: '“near” = ở gần. Cấu trúc: The park + is + near + a library.',
          explain: '“The park is near a library.” = Công viên ở gần một thư viện.',
          vi: 'Công viên ở gần một thư viện.'
        },
    {
          id: 'a1-r21',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u8',
          title: 'Chỉ đường từ nhà ga',
          task: 'Đọc đoạn chỉ đường và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '🗺️ Chỉ đường',
            to: 'Từ nhà ga',
            greet: 'Walk along Green Street',
            lines: ['From the train station, walk along Green Street for about 200 metres. The post office is on your left, opposite the bank.'],
            sign: '— Bản đồ thành phố'
          },
          ask: 'Where is the post office?',
          askVi: 'Bưu điện ở đâu?',
          options: [
            {
              text: 'On the left, opposite the bank'
            },
            {
              text: 'On the right, next to the bank'
            },
            {
              text: 'Inside the train station'
            },
            {
              text: 'At the end of Green Street'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Câu thứ hai: “on your left, opposite the bank” — ở bên trái, đối diện ngân hàng.',
          explain: '“The post office is on your left, opposite the bank.” = Bưu điện ở phía bên trái của bạn, đối diện ngân hàng. “Opposite” = đối diện.',
          vi: 'Ở bên trái, đối diện ngân hàng.'
        },
    {
          id: 'a1-r22',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u8',
          title: 'Vé xe buýt thành phố',
          task: 'Đọc thông báo và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '🚌 Xe buýt',
            title: 'CITY BUS',
            lines: ['Day ticket: 30,000 đồng', 'Children under 6: free', 'Buses run every 15 minutes from 5 a.m. to 10 p.m.']
          },
          ask: 'How often do the buses run?',
          askVi: 'Bao lâu lại có một chuyến xe buýt?',
          options: [
            {
              text: 'Every 15 minutes'
            },
            {
              text: 'Every 30 minutes'
            },
            {
              text: 'Every hour'
            },
            {
              text: 'Every 6 minutes'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm cụm “Buses run every…”: “every 15 minutes” = 15 phút một chuyến.',
          explain: '“Buses run every 15 minutes from 5 a.m. to 10 p.m.” = Xe buýt chạy 15 phút một chuyến từ 5 giờ sáng đến 10 giờ tối.',
          vi: '15 phút một chuyến.'
        },
    {
          id: 'a1-r23',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u8',
          title: 'Đường đến bảo tàng',
          task: 'Đọc đoạn chỉ đường và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Go straight [0] this street and turn right at the traffic lights. The museum is [1] the left, next [2] the post office.',
          bank: ['along', 'on', 'to', 'in', 'at'],
          answers: [0, 1, 2],
          hint: '“go straight along this street” = đi thẳng dọc theo con phố này; “on the left” = ở bên trái; “next to” = bên cạnh.',
          explain: '“Go straight along this street and turn right at the traffic lights. The museum is on the left, next to the post office.” = Đi thẳng dọc theo con phố này rồi rẽ phải ở đèn giao thông. Bảo tàng ở bên trái, cạnh bưu điện.',
          vi: 'Đi thẳng dọc phố, rẽ phải ở đèn giao thông; bảo tàng ở bên trái, cạnh bưu điện.'
        },
    {
          id: 'a1-w27',
          skill: 'write',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u8',
          title: 'Rạp chiếu phim cạnh siêu thị',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Rạp chiếu phim ở cạnh một siêu thị.',
          chips: ['supermarket', 'cinema', 'next', 'The', 'to', 'is', 'a'],
          order: [3, 1, 5, 2, 4, 6, 0],
          sentence: 'The cinema is next to a supermarket.',
          hint: '“next to + địa điểm” = ở cạnh đâu. “cinema” = rạp chiếu phim; “supermarket” = siêu thị.',
          explain: '“The cinema is next to a supermarket.” = Rạp chiếu phim ở ngay cạnh một siêu thị. “Next to” là giới từ chỉ vị trí rất hay dùng khi chỉ đường.',
          vi: 'Rạp chiếu phim ở ngay cạnh một siêu thị.'
        },
    {
          id: 'a1-w28',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u8',
          title: 'Rẽ trái ở ngã tư',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Đi thẳng rồi rẽ trái ở ngã tư.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: '[0] straight and turn left [1] the crossroads.',
          bank: ['Go', 'at', 'Turn', 'on'],
          answers: [0, 1],
          hint: 'Câu chỉ đường bắt đầu bằng động từ nguyên mẫu: “Go straight…”. “At the crossroads” = ở ngã tư.',
          explain: '“Go straight and turn left at the crossroads.” = Đi thẳng rồi rẽ trái ở ngã tư. Câu mệnh lệnh chỉ đường bắt đầu bằng “Go”, “Turn”… không có chủ ngữ.',
          vi: 'Đi thẳng rồi rẽ trái ở ngã tư.'
        },
    {
          id: 'a1-w29',
          skill: 'write',
          cefr: 'A1',
          kind: 'type',
          topic: 'a1-u8',
          title: 'Đi học bằng xe buýt',
          task: 'Gõ từ còn thiếu vào chỗ trống',
          cueVi: 'Tôi đi học bằng xe buýt mỗi ngày.',
          ask: 'Gõ từ còn thiếu vào chỗ trống:',
          prompt: 'I go to school ___ bus every day.',
          accept: ['by'],
          hint: 'Nói phương tiện đi lại dùng “by + phương tiện”: by bus, by bike, by car.',
          explain: '“I go to school by bus every day.” = Tôi đi học bằng xe buýt mỗi ngày. “By bus” = bằng xe buýt (không dùng “with” hay “on” trong trường hợp này).',
          vi: 'Tôi đi học bằng xe buýt mỗi ngày.'
        },
    {
          id: 'a1-w32',
          skill: 'write',
          cefr: 'A1',
          kind: 'match',
          topic: 'a1-u8',
          title: 'Hỏi đường và đáp lại',
          task: 'Nối câu hỏi với câu trả lời phù hợp',
          ask: 'Nối mỗi câu hỏi với câu trả lời đúng:',
          left: ['How can I get to the zoo?', 'Is it far from here?', 'Thank you very much!', 'Where is the bus stop?'],
          right: ['No, it’s only five minutes on foot.', 'Go straight and turn left.', 'You’re welcome.', 'It’s over there, next to the bank.'],
          answer: [1, 0, 2, 3],
          hint: '“How can I get to…?” → câu chỉ đường “Go straight…”. “Is it far…?” → “No, it’s only five minutes…”. “Thank you” → “You’re welcome.”; “Where is…?” → “It’s over there…”',
          explain: 'How can I get to the zoo? – Go straight and turn left. / Is it far from here? – No, it’s only five minutes on foot. / Thank you very much! – You’re welcome. / Where is the bus stop? – It’s over there, next to the bank.',
          vi: 'Hội thoại hỏi đường: chỉ đường, hỏi có xa không, cảm ơn và hỏi vị trí trạm xe buýt.'
        },
    {
          id: 'a1-s16',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u8',
          title: 'Chỉ đường cho khách',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Khách du lịch',
            avatar: '🧑‍🦳',
            line: 'Excuse me, where is the nearest bank?'
          },
          say: {
            text: 'Go along this street and it’s on your right.',
            vi: 'Đi dọc theo con phố này, nó ở bên phải của bạn.',
            keywords: ['go', 'along', 'street', 'right'],
            need: 0.6
          },
          ask: 'Câu vừa luyện nói dùng để làm gì?',
          options: [
            {
              text: 'Chỉ đường cho khách du lịch'
            },
            {
              text: 'Hỏi giá tiền một món đồ'
            },
            {
              text: 'Mời khách đi ăn tối'
            },
            {
              text: 'Kể về công việc ở ngân hàng'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“Go along this street…” và “on your right” là mẫu câu chỉ đường quen thuộc.',
          explain: '“Go along this street and it’s on your right.” = Đi dọc theo con phố này, nó ở bên phải của bạn. Đây là cách chỉ đường ngắn gọn và lịch sự.',
          vi: 'Đi dọc theo con phố này, nó ở bên phải của bạn.'
        },
    {
          id: 'a1-s17',
          skill: 'speak',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u8',
          title: 'Trạm xe buýt ở trước bưu điện',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Khách du lịch',
            avatar: '🧑',
            line: 'Is there a bus stop near here?'
          },
          say: {
            text: 'Yes, there is one in front of the post office.',
            vi: 'Có, có một trạm ở ngay trước bưu điện.',
            keywords: ['yes', 'there', 'one', 'front', 'post', 'office'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['post', 'one', 'there', 'front', 'of', 'Yes', 'is', 'office', 'in', 'the'],
          order: [5, 2, 6, 1, 8, 3, 4, 9, 0, 7],
          sentence: 'Yes, there is one in front of the post office.',
          hint: '“in front of” = ở phía trước. “there is one” = có một cái (một trạm xe buýt).',
          explain: '“Yes, there is one in front of the post office.” = Có, có một trạm ở ngay trước bưu điện. “One” thay cho “a bus stop” để tránh lặp từ.',
          vi: 'Có, có một trạm ở ngay trước bưu điện.'
        },
    {
          id: 'a1-l24',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u9',
          title: 'Thời tiết ngày mai',
          audio: {
            text: 'It is sunny in Da Nang today, but it will be rainy tomorrow.',
            rate: 0.86
          },
          ask: 'What will the weather be like in Da Nang tomorrow?',
          askVi: 'Ngày mai thời tiết Đà Nẵng thế nào?',
          options: [
            {
              text: 'Sunny'
            },
            {
              text: 'Rainy'
            },
            {
              text: 'Windy'
            },
            {
              text: 'Cloudy'
            }
          ],
          answer: 1,
          eliminate: 0,
          hint: 'Nghe phần sau “but it will be…”: “rainy tomorrow” = ngày mai trời mưa. “Sunny” chỉ là thời tiết hôm nay.',
          explain: '“It is sunny in Da Nang today, but it will be rainy tomorrow.” = Hôm nay Đà Nẵng nắng, nhưng ngày mai trời sẽ mưa.',
          vi: 'Trời mưa.'
        },
    {
          id: 'a1-l25',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u9',
          title: 'Sở thích lúc rảnh rỗi',
          audio: {
            text: 'In my free time, I like playing the guitar and singing.',
            rate: 0.86
          },
          ask: 'What does the speaker like doing in his free time?',
          askVi: 'Người nói thích làm gì lúc rảnh?',
          options: [
            {
              text: 'Playing the guitar and singing'
            },
            {
              text: 'Playing football with friends'
            },
            {
              text: 'Reading comic books'
            },
            {
              text: 'Cooking with his mother'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe sau “I like…”: “playing the guitar and singing” — chơi đàn ghi-ta và hát.',
          explain: '“In my free time, I like playing the guitar and singing.” = Lúc rảnh, mình thích chơi đàn ghi-ta và hát.',
          vi: 'Chơi đàn ghi-ta và hát.'
        },
    {
          id: 'a1-l26',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u9',
          title: 'Nghe nhạc lúc rảnh',
          audio: {
            text: 'I like listening to music in my free time.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['music', 'to', 'like', 'I', 'listening', 'free', 'my', 'in', 'time'],
          order: [3, 2, 4, 1, 0, 7, 6, 5, 8],
          sentence: 'I like listening to music in my free time.',
          hint: '“like + V-ing”: like listening; “listen to music” = nghe nhạc; “in my free time” = lúc rảnh.',
          explain: '“I like listening to music in my free time.” = Mình thích nghe nhạc vào lúc rảnh.',
          vi: 'Mình thích nghe nhạc vào lúc rảnh.'
        },
    {
          id: 'a1-r24',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u9',
          title: 'Thư kể về thời tiết',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Anna',
            greet: 'Chào Anna,',
            lines: ['I am in Ha Noi now. The weather is cold and wet in winter. I don’t like winter because I can’t go out much. My favourite season is autumn. It is cool and the sky is blue.'],
            sign: '— Mai'
          },
          ask: 'Why doesn’t Mai like winter?',
          askVi: 'Vì sao Mai không thích mùa đông?',
          options: [
            {
              text: 'Because it is cold and wet, and she can’t go out much'
            },
            {
              text: 'Because the sky is blue'
            },
            {
              text: 'Because she has no warm clothes'
            },
            {
              text: 'Because autumn is cool'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm câu có “I don’t like winter because…”: “I can’t go out much” vì trời lạnh và ẩm ướt.',
          explain: '“I don’t like winter because I can’t go out much.” = Mình không thích mùa đông vì không thể ra ngoài nhiều. Mùa yêu thích của Mai là mùa thu, trời mát và bầu trời xanh.',
          vi: 'Vì trời lạnh, ẩm ướt và cô ấy không thể ra ngoài nhiều.'
        },
    {
          id: 'a1-r25',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u9',
          title: 'Sở thích chụp ảnh',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'I love [0] photos. I usually take my camera when I [1] to the park. I [2] my photos on my blog.',
          bank: ['taking', 'go', 'post', 'takes', 'goes'],
          answers: [0, 1, 2],
          hint: '“love + V-ing”: love taking photos; “I go to the park” (chủ ngữ I không thêm -s); “I post my photos” = đăng ảnh lên blog.',
          explain: '“I love taking photos. I usually take my camera when I go to the park. I post my photos on my blog.” = Mình thích chụp ảnh. Mình thường mang máy ảnh khi ra công viên và đăng ảnh lên blog.',
          vi: 'Mình thích chụp ảnh, thường ra công viên chụp và đăng lên blog.'
        },
    {
          id: 'a1-w30',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u9',
          title: 'Thời tiết mùa đông',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Thời tiết mùa đông ở Hà Nội thế nào? — Trời lạnh và có nhiều gió.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'What is the weather [0] in Ha Noi in winter? — It is [1] and windy.',
          bank: ['like', 'cold', 'hot', 'likes'],
          answers: [0, 1],
          hint: 'Hỏi thời tiết: “What is the weather like?”; “cold and windy” = lạnh và có gió.',
          explain: '“What is the weather like in Ha Noi in winter? — It is cold and windy.” = Thời tiết mùa đông ở Hà Nội thế nào? — Trời lạnh và có gió. “What is the weather like?” là mẫu câu hỏi thời tiết.',
          vi: 'Thời tiết mùa đông ở Hà Nội thế nào? — Trời lạnh và có gió.'
        },
    {
          id: 'a1-w31',
          skill: 'write',
          cefr: 'A1',
          kind: 'type',
          topic: 'a1-u9',
          title: 'Thích bơi vào mùa hè',
          task: 'Gõ dạng đúng của động từ trong ngoặc',
          cueVi: 'Mình thích bơi lội vào mùa hè.',
          ask: 'Gõ dạng đúng của động từ trong ngoặc:',
          prompt: 'I like ___ (swim) in summer.',
          accept: ['swimming'],
          hint: 'Sau “like” có thể dùng V-ing. “swim” gấp đôi phụ âm cuối: swim → swimming.',
          explain: '“I like swimming in summer.” = Mình thích bơi lội vào mùa hè. “Like + V-ing” diễn tả sở thích.',
          vi: 'Mình thích bơi lội vào mùa hè.'
        },
    {
          id: 'a1-s18',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u9',
          title: 'Lúc rảnh bạn làm gì?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '🧒',
            line: 'What do you do in your free time?'
          },
          say: {
            text: 'I usually play badminton with my friends.',
            vi: 'Mình thường chơi cầu lông cùng bạn bè.',
            keywords: ['usually', 'play', 'badminton', 'friends'],
            need: 0.6
          },
          ask: 'Người nói thường làm gì lúc rảnh?',
          options: [
            {
              text: 'Chơi cầu lông cùng bạn bè'
            },
            {
              text: 'Đọc truyện tranh một mình'
            },
            {
              text: 'Đi bơi với bố'
            },
            {
              text: 'Chơi đàn ghi-ta'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: '“play badminton with my friends” = chơi cầu lông cùng bạn bè.',
          explain: '“I usually play badminton with my friends.” = Mình thường chơi cầu lông cùng bạn bè. “Usually” diễn tả thói quen.',
          vi: 'Mình thường chơi cầu lông cùng bạn bè.'
        },
    {
          id: 'a1-s19',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u9',
          title: 'Mùa yêu thích',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn nước ngoài',
            avatar: '🧑‍🦱',
            line: 'What’s your favourite season?'
          },
          say: {
            text: 'My favourite season is autumn because the weather is cool.',
            vi: 'Mùa yêu thích của mình là mùa thu vì thời tiết mát mẻ.',
            keywords: ['favourite', 'season', 'autumn', 'cool'],
            need: 0.55
          },
          ask: 'Vì sao người nói thích mùa thu?',
          options: [
            {
              text: 'Vì thời tiết mát mẻ'
            },
            {
              text: 'Vì được nghỉ học'
            },
            {
              text: 'Vì có nhiều hoa'
            },
            {
              text: 'Vì thời tiết rất nóng'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: 'Lý do sau “because”: “the weather is cool” = thời tiết mát mẻ.',
          explain: '“My favourite season is autumn because the weather is cool.” = Mùa yêu thích của mình là mùa thu vì thời tiết mát mẻ. “Cool” = mát, khác với “cold” = lạnh.',
          vi: 'Mùa thu, vì thời tiết mát mẻ.'
        },
    {
          id: 'a1-s20',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u9',
          title: 'Thích xem bóng đá không?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Anh họ',
            avatar: '🧑',
            line: 'Do you like watching football?'
          },
          say: {
            text: 'No, I don’t. I prefer reading comic books.',
            vi: 'Không, mình không thích. Mình thích đọc truyện tranh hơn.',
            keywords: ['no', 'prefer', 'reading', 'comic', 'books'],
            need: 0.55
          },
          ask: 'Người nói thích làm gì hơn?',
          options: [
            {
              text: 'Đọc truyện tranh'
            },
            {
              text: 'Xem bóng đá'
            },
            {
              text: 'Chơi bóng đá'
            },
            {
              text: 'Xem phim ở rạp'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“prefer + V-ing” = thích làm gì hơn; “reading comic books” = đọc truyện tranh.',
          explain: '“No, I don’t. I prefer reading comic books.” = Không, mình không thích. Mình thích đọc truyện tranh hơn. “Prefer + V-ing” dùng để so sánh sở thích.',
          vi: 'Đọc truyện tranh.'
        },
    {
          id: 'a1-l27',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u10',
          title: 'Bị cảm',
          audio: {
            text: 'I have a headache and a sore throat. I should drink warm water and rest.',
            rate: 0.86
          },
          ask: 'What is wrong with the speaker?',
          askVi: 'Người nói bị làm sao?',
          options: [
            {
              text: 'A headache and a sore throat'
            },
            {
              text: 'A stomach ache'
            },
            {
              text: 'A toothache'
            },
            {
              text: 'A backache'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe hai cụm bệnh sau “I have…”: “a headache and a sore throat” = đau đầu và đau họng.',
          explain: '“I have a headache and a sore throat. I should drink warm water and rest.” = Mình bị đau đầu và đau họng. Mình nên uống nước ấm và nghỉ ngơi.',
          vi: 'Đau đầu và đau họng.'
        },
    {
          id: 'a1-l28',
          skill: 'listen',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u10',
          title: 'Lời khuyên sức khỏe',
          audio: {
            text: 'You should eat more vegetables and do exercise every day.',
            rate: 0.86
          },
          ask: 'What should the listener do?',
          askVi: 'Người nghe nên làm gì?',
          options: [
            {
              text: 'Eat more vegetables and do exercise'
            },
            {
              text: 'Eat more candy and sleep all day'
            },
            {
              text: 'Drink cold water every morning'
            },
            {
              text: 'Watch TV every evening'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Sau “You should…”: “eat more vegetables and do exercise every day” — ăn nhiều rau hơn và tập thể dục mỗi ngày.',
          explain: '“You should eat more vegetables and do exercise every day.” = Bạn nên ăn nhiều rau hơn và tập thể dục mỗi ngày.',
          vi: 'Ăn nhiều rau hơn và tập thể dục mỗi ngày.'
        },
    {
          id: 'a1-l29',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u10',
          title: 'Hôm nay bị cảm nặng',
          audio: {
            text: 'I have a bad cold today.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['cold', 'have', 'today', 'I', 'a', 'bad'],
          order: [3, 1, 4, 5, 0, 2],
          sentence: 'I have a bad cold today.',
          hint: '“have a bad cold” = bị cảm nặng; “today” = hôm nay.',
          explain: '“I have a bad cold today.” = Hôm nay mình bị cảm nặng.',
          vi: 'Hôm nay mình bị cảm nặng.'
        },
    {
          id: 'a1-l30',
          skill: 'listen',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u10',
          title: 'Nên đi ngủ sớm',
          audio: {
            text: 'You should go to bed early.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['early', 'go', 'to', 'You', 'bed', 'should'],
          order: [3, 5, 1, 2, 4, 0],
          sentence: 'You should go to bed early.',
          hint: '“should + động từ nguyên mẫu”: should go; “go to bed early” = đi ngủ sớm.',
          explain: '“You should go to bed early.” = Bạn nên đi ngủ sớm. “Should” dùng để đưa ra lời khuyên.',
          vi: 'Bạn nên đi ngủ sớm.'
        },
    {
          id: 'a1-r26',
          skill: 'read',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u10',
          title: 'Áp phích sống khỏe',
          task: 'Đọc áp phích và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '🩺 Sống khỏe',
            title: 'HOW TO STAY HEALTHY',
            lines: ['Wash your hands before meals.', 'Eat fruit and vegetables every day.', 'Sleep eight hours a night.', 'Don’t drink too much soda.']
          },
          ask: 'Which is NOT a good habit?',
          askVi: 'Đâu KHÔNG phải là thói quen tốt?',
          options: [
            {
              text: 'Drinking too much soda'
            },
            {
              text: 'Washing your hands before meals'
            },
            {
              text: 'Eating fruit and vegetables'
            },
            {
              text: 'Sleeping eight hours a night'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm dòng có “Don’t…”: “Don’t drink too much soda” — đừng uống quá nhiều nước ngọt có ga.',
          explain: '“Don’t drink too much soda.” = Đừng uống quá nhiều nước ngọt. Ba thói quen còn lại đều tốt cho sức khỏe.',
          vi: 'Uống quá nhiều nước ngọt.'
        },
    {
          id: 'a1-r27',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u10',
          title: 'Ở phòng khám',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Lan doesn’t feel well. She has a [0] and a cough. The doctor says she should [1] some medicine and stay [2] bed.',
          bank: ['fever', 'take', 'in', 'make', 'on'],
          answers: [0, 1, 2],
          hint: '“have a fever” = bị sốt; “take some medicine” = uống thuốc; “stay in bed” = nằm nghỉ trên giường.',
          explain: '“Lan doesn’t feel well. She has a fever and a cough. The doctor says she should take some medicine and stay in bed.” = Lan không khỏe. Cô ấy bị sốt và ho. Bác sĩ nói cô nên uống thuốc và nằm nghỉ.',
          vi: 'Lan bị sốt và ho; bác sĩ khuyên cô uống thuốc và nằm nghỉ.'
        },
    {
          id: 'a1-r28',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u10',
          title: 'Một ngày khỏe mạnh',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Every morning, I [0] up early and run in the park. I eat [1] fruit for breakfast. I [2] eat fast food.',
          bank: ['get', 'some', 'never', 'gets', 'any'],
          answers: [0, 1, 2],
          hint: 'Chủ ngữ “I” nên dùng “get up”; “some fruit” = một ít trái cây; “never eat fast food” = không bao giờ ăn đồ ăn nhanh.',
          explain: '“Every morning, I get up early and run in the park. I eat some fruit for breakfast. I never eat fast food.” = Mỗi sáng mình dậy sớm và chạy bộ trong công viên. Mình ăn chút trái cây vào bữa sáng và không bao giờ ăn đồ ăn nhanh.',
          vi: 'Mỗi sáng mình dậy sớm, chạy bộ, ăn trái cây và không bao giờ ăn đồ ăn nhanh.'
        },
    {
          id: 'a1-r29',
          skill: 'read',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u10',
          title: 'Thư hỏi thăm bạn ốm',
          task: 'Đọc thư và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Hi Ben, I’m sorry you are [0] today. You should drink [1] water and get some [2]. I hope you feel better soon!',
          bank: ['sick', 'warm', 'rest', 'well', 'cold'],
          answers: [0, 1, 2],
          hint: '“you are sick” = bạn bị ốm; “warm water” = nước ấm; “get some rest” = nghỉ ngơi một chút.',
          explain: '“I’m sorry you are sick today. You should drink warm water and get some rest. I hope you feel better soon!” = Mình rất tiếc vì hôm nay bạn bị ốm. Bạn nên uống nước ấm và nghỉ ngơi. Mong bạn sớm khỏe lại!',
          vi: 'Lời hỏi thăm bạn bị ốm: khuyên uống nước ấm, nghỉ ngơi và chúc mau khỏe.'
        },
    {
          id: 'a1-w10',
          skill: 'write',
          cefr: 'A1',
          kind: 'builder',
          topic: 'a1-u10',
          title: 'Hôm nay tôi bị đau đầu',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Hôm nay tôi bị đau đầu nặng.',
          chips: ['headache', 'have', 'today', 'I', 'a', 'bad'],
          order: [3, 1, 4, 5, 0, 2],
          sentence: 'I have a bad headache today.',
          hint: '“have a headache” = bị đau đầu; thêm “bad” để nói đau nặng; “today” đứng cuối câu.',
          explain: '“I have a bad headache today.” = Hôm nay tôi bị đau đầu nặng. “Have a headache” là cụm cố định khi nói bị đau đầu.',
          vi: 'Hôm nay tôi bị đau đầu nặng.'
        },
    {
          id: 'a1-w14',
          skill: 'write',
          cefr: 'A1',
          kind: 'cloze',
          topic: 'a1-u10',
          title: 'Lời khuyên khi bị sốt',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Bạn nên uống nhiều nước và nghỉ ngơi một chút.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'You [0] drink a lot of water and [1] a rest.',
          bank: ['should', 'take', 'shouldn’t', 'make'],
          answers: [0, 1],
          hint: 'Đưa lời khuyên dùng “should + V”; “take a rest” = nghỉ ngơi.',
          explain: '“You should drink a lot of water and take a rest.” = Bạn nên uống nhiều nước và nghỉ ngơi. “Take a rest” là cụm cố định, không dùng “make a rest”.',
          vi: 'Bạn nên uống nhiều nước và nghỉ ngơi.'
        },
    {
          id: 'a1-w20',
          skill: 'write',
          cefr: 'A1',
          kind: 'sort',
          topic: 'a1-u10',
          title: 'Tốt hay không tốt cho sức khỏe?',
          task: 'Phân loại thói quen theo ảnh hưởng đến sức khỏe',
          ask: 'Thói quen này tốt hay không tốt cho sức khỏe?',
          buckets: [
            {
              label: 'Tốt cho sức khỏe',
              emoji: '💪',
              sub: 'ăn rau, tập thể dục, ngủ đủ giấc'
            },
            {
              label: 'Không tốt cho sức khỏe',
              emoji: '🚫',
              sub: 'ăn nhiều kẹo, thức khuya, uống nhiều nước ngọt'
            }
          ],
          items: [
            {
              text: 'eat vegetables',
              bucket: 0
            },
            {
              text: 'drink enough water',
              bucket: 0
            },
            {
              text: 'eat too much candy',
              bucket: 1
            },
            {
              text: 'play sports every day',
              bucket: 0
            },
            {
              text: 'stay up late every night',
              bucket: 1
            },
            {
              text: 'drink too much soda',
              bucket: 1
            }
          ],
          hint: 'Ăn rau, uống đủ nước, chơi thể thao là tốt. Ăn nhiều kẹo, thức khuya, uống nhiều nước ngọt có ga là không tốt.',
          explain: 'Tốt: eat vegetables, drink enough water, play sports every day. Không tốt: eat too much candy, stay up late every night, drink too much soda. “Too much” mang nghĩa tiêu cực: quá nhiều.',
          vi: 'Tốt: ăn rau, uống đủ nước, chơi thể thao. Không tốt: ăn nhiều kẹo, thức khuya, uống nhiều nước ngọt.'
        },
    {
          id: 'a1-s21',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u10',
          title: 'Bạn thấy trong người thế nào?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bác sĩ',
            avatar: '👨‍⚕️',
            line: 'How do you feel today?'
          },
          say: {
            text: 'I have a sore throat and a headache.',
            vi: 'Cháu bị đau họng và đau đầu ạ.',
            keywords: ['have', 'sore', 'throat', 'headache'],
            need: 0.55
          },
          ask: 'Người nói đang bị làm sao?',
          options: [
            {
              text: 'Đau họng và đau đầu'
            },
            {
              text: 'Đau bụng và sốt'
            },
            {
              text: 'Đau răng'
            },
            {
              text: 'Bị cảm và ho'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“a sore throat” = đau họng; “a headache” = đau đầu.',
          explain: '“I have a sore throat and a headache.” = Cháu bị đau họng và đau đầu ạ. “Sore” nghĩa là đau, rát.',
          vi: 'Đau họng và đau đầu.'
        },
    {
          id: 'a1-s22',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u10',
          title: 'Trông bạn mệt mỏi',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'You look tired today.'
          },
          say: {
            text: 'Yes, I didn’t sleep well last night.',
            vi: 'Ừ, tối qua mình ngủ không ngon.',
            keywords: ['yes', 'sleep', 'well', 'last', 'night'],
            need: 0.55
          },
          ask: 'Vì sao người nói trông mệt?',
          options: [
            {
              text: 'Vì tối qua ngủ không ngon'
            },
            {
              text: 'Vì bị đau răng'
            },
            {
              text: 'Vì vừa chạy bộ xong'
            },
            {
              text: 'Vì vừa ăn quá nhiều'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“didn’t sleep well last night” = tối qua ngủ không ngon.',
          explain: '“Yes, I didn’t sleep well last night.” = Ừ, tối qua mình ngủ không ngon. “Didn’t + V” là phủ định ở quá khứ đơn.',
          vi: 'Vì tối qua ngủ không ngon.'
        },
    {
          id: 'a1-s23',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u10',
          title: 'Tập thể dục bao lâu một lần?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Huấn luyện viên',
            avatar: '🧑‍🏫',
            line: 'How often do you exercise?'
          },
          say: {
            text: 'I go swimming twice a week.',
            vi: 'Mình đi bơi hai lần một tuần.',
            keywords: ['go', 'swimming', 'twice', 'week'],
            need: 0.55
          },
          ask: 'Người nói đi bơi bao lâu một lần?',
          options: [
            {
              text: 'Hai lần một tuần'
            },
            {
              text: 'Mỗi ngày'
            },
            {
              text: 'Ba lần một tuần'
            },
            {
              text: 'Mỗi tháng một lần'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“twice a week” = hai lần một tuần; “once a week” = một lần một tuần.',
          explain: '“I go swimming twice a week.” = Mình đi bơi hai lần một tuần. “Twice a week” dùng để trả lời câu hỏi “How often…?”.',
          vi: 'Hai lần một tuần.'
        },
    {
          id: 'a1-s24',
          skill: 'speak',
          cefr: 'A1',
          kind: 'mc',
          topic: 'a1-u10',
          title: 'Bị đau răng',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn thân',
            avatar: '👦',
            line: 'I have a toothache.'
          },
          say: {
            text: 'You should see a dentist.',
            vi: 'Bạn nên đi khám nha sĩ.',
            keywords: ['should', 'see', 'dentist'],
            need: 0.6
          },
          ask: 'Người nói khuyên bạn làm gì?',
          options: [
            {
              text: 'Đi khám nha sĩ'
            },
            {
              text: 'Uống nhiều nước lạnh'
            },
            {
              text: 'Ăn nhiều kẹo hơn'
            },
            {
              text: 'Đi ngủ sớm'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“should see a dentist” = nên đi khám nha sĩ; “toothache” = đau răng.',
          explain: '“You should see a dentist.” = Bạn nên đi khám nha sĩ. “See a dentist” là cụm từ cố định khi bị đau răng.',
          vi: 'Bạn nên đi khám nha sĩ.'
        },
    {
          id: 'a2-l01',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u1',
          title: 'Đi chợ hôm qua',
          audio: {
            text: 'Yesterday I went to the market and bought some fresh fish for dinner.',
            rate: 0.88
          },
          ask: 'What did the speaker buy at the market?',
          askVi: 'Người nói đã mua gì ở chợ?',
          options: [
            {
              text: 'Some fish'
            },
            {
              text: 'Some beef'
            },
            {
              text: 'Some vegetables'
            },
            {
              text: 'Some bread'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe kỹ tân ngữ sau “bought”: “some fresh fish” = một ít cá tươi.',
          explain: '“Yesterday I went to the market and bought some fresh fish for dinner.” = Hôm qua mình đi chợ và mua một ít cá tươi về nấu bữa tối.',
          vi: 'Một ít cá tươi.'
        },
    {
          id: 'a2-l02',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u1',
          title: 'Thăm ông bà cuối tuần',
          audio: {
            text: 'We visited our grandparents last weekend and stayed there for two nights.',
            rate: 0.86
          },
          ask: 'How long did they stay with their grandparents?',
          askVi: 'Họ đã ở nhà ông bà bao lâu?',
          options: [
            {
              text: 'For two nights'
            },
            {
              text: 'For three nights'
            },
            {
              text: 'For one night'
            },
            {
              text: 'For two weeks'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe cụm sau “stayed there for…”: “two nights” = hai đêm.',
          explain: '“We visited our grandparents last weekend and stayed there for two nights.” = Cuối tuần trước chúng mình về thăm ông bà và ở đó hai đêm.',
          vi: 'Hai đêm.'
        },
    {
          id: 'a2-l03',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u1',
          title: 'Bộ phim tối qua',
          audio: {
            text: 'I watched a funny film last night.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['film', 'a', 'watched', 'last', 'I', 'funny', 'night'],
          order: [4, 2, 1, 5, 0, 3, 6],
          sentence: 'I watched a funny film last night.',
          hint: 'Thì quá khứ đơn với động từ có quy tắc: watch → watched. Trật tự: I + watched + a funny film + last night.',
          explain: '“I watched a funny film last night.” = Tối qua mình đã xem một bộ phim hài hước.',
          vi: 'Tối qua mình đã xem một bộ phim hài hước.'
        },
    {
          id: 'a2-r01',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u1',
          title: 'Chuyến đi Hội An',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Nick',
            greet: 'Chào Nick,',
            lines: ['Last summer, my family went to Hoi An for five days. We walked around the old town and took a boat trip on the river. I bought a beautiful lantern for my room. The food was delicious, especially the cao lau. I hope we can go back next year.'],
            sign: '— Lan'
          },
          ask: 'What did Lan buy in Hoi An?',
          askVi: 'Lan đã mua gì ở Hội An?',
          options: [
            {
              text: 'A beautiful lantern'
            },
            {
              text: 'A boat'
            },
            {
              text: 'Some cao lau'
            },
            {
              text: 'A new camera'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm câu có “I bought…”: “a beautiful lantern for my room” — một chiếc đèn lồng xinh xắn.',
          explain: '“I bought a beautiful lantern for my room.” = Mình đã mua một chiếc đèn lồng xinh xắn cho phòng mình. Cô ấy còn đi thuyền trên sông và ăn cao lầu.',
          vi: 'Một chiếc đèn lồng xinh xắn.'
        },
    {
          id: 'a2-r02',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u1',
          title: 'Chuyến đi Đà Lạt',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Last summer, we [0] to Da Lat by coach. The weather [1] cool and the flowers were beautiful. We [2] lots of photos there.',
          bank: ['went', 'was', 'took', 'go', 'were'],
          answers: [0, 1, 2],
          hint: '“go” ở quá khứ là “went”; “The weather” là danh từ không đếm được nên dùng “was”; “take photos” ở quá khứ là “took photos”.',
          explain: '“Last summer, we went to Da Lat by coach. The weather was cool and the flowers were beautiful. We took lots of photos there.” = Mùa hè trước, chúng mình đi Đà Lạt bằng xe khách. Thời tiết mát mẻ, hoa rất đẹp. Chúng mình chụp rất nhiều ảnh ở đó.',
          vi: 'Mùa hè trước cả nhà đi Đà Lạt bằng xe khách, thời tiết mát và chụp nhiều ảnh.'
        },
    {
          id: 'a2-w01',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u1',
          title: 'Bộ phim rất hay tối qua',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Tối qua tôi đã xem một bộ phim rất hay.',
          chips: ['film', 'a', 'watched', 'last', 'I', 'very', 'good', 'night'],
          order: [4, 2, 1, 5, 6, 0, 3, 7],
          sentence: 'I watched a very good film last night.',
          hint: '“last night” đứng cuối câu; trật tự: I + watched + a + very good + film + last night.',
          explain: '“I watched a very good film last night.” = Tối qua tôi đã xem một bộ phim rất hay. “Very” đứng trước tính từ “good” để nhấn mạnh.',
          vi: 'Tối qua tôi đã xem một bộ phim rất hay.'
        },
    {
          id: 'a2-w02',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u1',
          title: 'Hôm qua trời mưa',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Hôm qua trời mưa to nên chúng tôi ở nhà.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'Yesterday it [0] heavily, so we [1] at home.',
          bank: ['rained', 'stayed', 'rains', 'stay'],
          answers: [0, 1],
          hint: 'Có “Yesterday” nên dùng quá khứ đơn: rain → rained, stay → stayed.',
          explain: '“Yesterday it rained heavily, so we stayed at home.” = Hôm qua trời mưa to nên chúng tôi ở nhà. “Heavily” = nặng hạt, to.',
          vi: 'Hôm qua trời mưa to nên chúng tôi ở nhà.'
        },
    {
          id: 'a2-w03',
          skill: 'write',
          cefr: 'A2',
          kind: 'type',
          topic: 'a2-u1',
          title: 'Cô ấy đi Huế tuần trước',
          task: 'Gõ dạng đúng của động từ trong ngoặc',
          cueVi: 'Cô ấy đã đi Huế tuần trước.',
          ask: 'Gõ dạng đúng của động từ trong ngoặc:',
          prompt: 'She ___ (go) to Hue last week.',
          accept: ['went'],
          hint: '“last week” là dấu hiệu quá khứ đơn; “go” là động từ bất quy tắc: go → went.',
          explain: '“She went to Hue last week.” = Cô ấy đã đi Huế tuần trước. “Go” chia quá khứ là “went”, không thêm -ed.',
          vi: 'Cô ấy đã đi Huế tuần trước.'
        },
    {
          id: 'a2-s01',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u1',
          title: 'Cuối tuần trước làm gì?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'What did you do last weekend?'
          },
          say: {
            text: 'I visited my aunt and helped her in the garden.',
            vi: 'Mình đến thăm dì và giúp dì làm vườn.',
            keywords: ['visited', 'aunt', 'helped', 'garden'],
            need: 0.55
          },
          ask: 'Người nói đã làm gì cuối tuần trước?',
          options: [
            {
              text: 'Đến thăm dì và giúp dì làm vườn'
            },
            {
              text: 'Đi chợ mua cá'
            },
            {
              text: 'Đi xem phim cùng bạn'
            },
            {
              text: 'Đi bơi ở bể bơi'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“visited my aunt” = đến thăm dì; “helped her in the garden” = giúp dì làm vườn.',
          explain: '“I visited my aunt and helped her in the garden.” = Mình đến thăm dì và giúp dì làm vườn. “Visited” và “helped” là quá khứ đơn của động từ có quy tắc.',
          vi: 'Đến thăm dì và giúp dì làm vườn.'
        },
    {
          id: 'a2-s02',
          skill: 'speak',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u1',
          title: 'Tối qua không đi đâu',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Bạn thân',
            avatar: '👦',
            line: 'Did you go out last night?'
          },
          say: {
            text: 'No, I stayed at home and read a book.',
            vi: 'Không, mình ở nhà và đọc một cuốn sách.',
            keywords: ['no', 'stayed', 'home', 'read', 'book'],
            need: 0.55
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['book', 'home', 'read', 'stayed', 'No', 'I', 'a', 'and', 'at'],
          order: [4, 5, 3, 8, 1, 7, 2, 6, 0],
          sentence: 'No, I stayed at home and read a book.',
          hint: '“stay at home” = ở nhà; “read a book” = đọc sách. “Read” ở quá khứ vẫn viết là “read”.',
          explain: '“No, I stayed at home and read a book.” = Không, mình ở nhà và đọc một cuốn sách. “Read” ở quá khứ đơn được phát âm là /red/ nhưng vẫn viết “read”.',
          vi: 'Không, mình ở nhà và đọc một cuốn sách.'
        },
    {
          id: 'a2-l04',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u2',
          title: 'Đã đến Vịnh Hạ Long',
          audio: {
            text: 'I have been to Ha Long Bay twice, and I want to go again.',
            rate: 0.88
          },
          ask: 'How many times has the speaker been to Ha Long Bay?',
          askVi: 'Người nói đã đến Vịnh Hạ Long mấy lần?',
          options: [
            {
              text: 'Once'
            },
            {
              text: 'Twice'
            },
            {
              text: 'Three times'
            },
            {
              text: 'Never'
            }
          ],
          answer: 1,
          eliminate: 3,
          hint: '“twice” = hai lần. Đừng nhầm với “two” chỉ số lượng.',
          explain: '“I have been to Ha Long Bay twice, and I want to go again.” = Mình đã đến Vịnh Hạ Long hai lần và vẫn muốn đi nữa.',
          vi: 'Hai lần.'
        },
    {
          id: 'a2-l05',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u2',
          title: 'Đã từng thử đồ ăn Nhật',
          audio: {
            text: 'Have you ever tried Japanese food?',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['food', 'ever', 'you', 'Have', 'Japanese', 'tried'],
          order: [3, 2, 1, 5, 4, 0],
          sentence: 'Have you ever tried Japanese food?',
          hint: 'Câu hỏi trải nghiệm với hiện tại hoàn thành: Have + you + ever + V3 (tried)…?',
          explain: '“Have you ever tried Japanese food?” = Bạn đã bao giờ thử món ăn Nhật Bản chưa? “Ever” thường dùng trong câu hỏi với thì hiện tại hoàn thành.',
          vi: 'Bạn đã bao giờ thử món ăn Nhật Bản chưa?'
        },
    {
          id: 'a2-r03',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u2',
          title: 'Tin vui từ cuộc thi',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Hà',
            greet: 'Chào Hà,',
            lines: ['I have some great news! Last Friday I took part in our school’s English speaking contest. I was very nervous, but I won first prize! My teacher said I spoke clearly and confidently. I have never felt so happy.'],
            sign: '— Tuấn'
          },
          ask: 'What did Tuan win?',
          askVi: 'Tuấn đã giành được gì?',
          options: [
            {
              text: 'First prize in the English speaking contest'
            },
            {
              text: 'A new English book'
            },
            {
              text: 'Second prize in a writing contest'
            },
            {
              text: 'A trip to England'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm câu “I won…”: “first prize” = giải nhất trong cuộc thi nói tiếng Anh của trường.',
          explain: '“I won first prize!” = Mình đã giành giải nhất! Tuấn rất hồi hộp nhưng đã nói rõ ràng và tự tin. “Have never felt so happy” = chưa bao giờ thấy vui đến thế.',
          vi: 'Giải nhất cuộc thi nói tiếng Anh.'
        },
    {
          id: 'a2-r04',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u2',
          title: 'Trải nghiệm du lịch',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'I [0] never been to another country, but my brother [1] visited Japan twice. It is [2] most beautiful place he has ever seen.',
          bank: ['have', 'has', 'the', 'hasn’t', 'a'],
          answers: [0, 1, 2],
          hint: 'Chủ ngữ “I” đi với “have”, “my brother” (he) đi với “has”; so sánh nhất dùng “the most + tính từ dài”.',
          explain: '“I have never been to another country, but my brother has visited Japan twice. It is the most beautiful place he has ever seen.” = Mình chưa bao giờ đến nước khác, nhưng anh trai mình đã đến Nhật hai lần. Đó là nơi đẹp nhất anh ấy từng thấy.',
          vi: 'Mình chưa ra nước ngoài, còn anh trai đã đến Nhật hai lần và thấy đó là nơi đẹp nhất.'
        },
    {
          id: 'a2-w04',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u2',
          title: 'Chưa từng thử món Ý',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Tôi chưa bao giờ thử món ăn Ý.',
          chips: ['food', 'never', 'tried', 'I', 'have', 'Italian'],
          order: [3, 4, 1, 2, 5, 0],
          sentence: 'I have never tried Italian food.',
          hint: 'Thì hiện tại hoàn thành: I + have + never + V3 (tried) + tân ngữ.',
          explain: '“I have never tried Italian food.” = Tôi chưa bao giờ thử món ăn Ý. “Never” đứng giữa “have” và động từ phân từ hai.',
          vi: 'Tôi chưa bao giờ thử món ăn Ý.'
        },
    {
          id: 'a2-w05',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u2',
          title: 'Sống ở Hà Nội ba năm',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Cô ấy đã sống ở Hà Nội được ba năm.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'She [0] lived in Ha Noi [1] three years.',
          bank: ['has', 'for', 'have', 'since'],
          answers: [0, 1],
          hint: 'Chủ ngữ “She” đi với “has”; “for + khoảng thời gian” (three years), còn “since + mốc thời gian”.',
          explain: '“She has lived in Ha Noi for three years.” = Cô ấy đã sống ở Hà Nội được ba năm. “For” đi với khoảng thời gian, “since” đi với mốc thời gian.',
          vi: 'Cô ấy đã sống ở Hà Nội được ba năm.'
        },
    {
          id: 'a2-s03',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u2',
          title: 'Chúc mừng chiến thắng',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '🧑',
            line: 'Congratulations! You won the race!'
          },
          say: {
            text: 'Thank you! I have trained hard for months.',
            vi: 'Cảm ơn bạn! Mình đã luyện tập chăm chỉ suốt nhiều tháng.',
            keywords: ['thank', 'trained', 'hard', 'months'],
            need: 0.55
          },
          ask: 'Người nói đã làm gì để giành chiến thắng?',
          options: [
            {
              text: 'Luyện tập chăm chỉ suốt nhiều tháng'
            },
            {
              text: 'May mắn vì không phải thi'
            },
            {
              text: 'Được bạn bè chạy thay'
            },
            {
              text: 'Chỉ luyện tập một ngày'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: '“I have trained hard for months” = mình đã luyện tập chăm chỉ suốt nhiều tháng.',
          explain: '“Thank you! I have trained hard for months.” = Cảm ơn bạn! Mình đã luyện tập chăm chỉ suốt nhiều tháng. “For months” = trong nhiều tháng.',
          vi: 'Luyện tập chăm chỉ suốt nhiều tháng.'
        },
    {
          id: 'a2-s04',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u2',
          title: 'Đã từng đến Đà Lạt chưa?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn nước ngoài',
            avatar: '🧑‍🦱',
            line: 'Have you ever been to Da Lat?'
          },
          say: {
            text: 'Yes, I went there with my family two years ago.',
            vi: 'Có, mình đã đến đó cùng gia đình hai năm trước.',
            keywords: ['yes', 'went', 'family', 'two', 'years'],
            need: 0.55
          },
          ask: 'Người nói đã đến Đà Lạt khi nào?',
          options: [
            {
              text: 'Hai năm trước, cùng gia đình'
            },
            {
              text: 'Năm ngoái, cùng bạn bè'
            },
            {
              text: 'Chưa từng đến Đà Lạt'
            },
            {
              text: 'Hai tháng trước, một mình'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“two years ago” = hai năm trước; “with my family” = cùng gia đình.',
          explain: '“Yes, I went there with my family two years ago.” = Có, mình đã đến đó cùng gia đình hai năm trước. Khi đã nói rõ thời điểm quá khứ, dùng quá khứ đơn “went”.',
          vi: 'Hai năm trước, cùng gia đình.'
        },
    {
          id: 'a2-l06',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u3',
          title: 'Kế hoạch mùa hè',
          audio: {
            text: 'We are going to visit our uncle in the countryside this summer.',
            rate: 0.88
          },
          ask: 'Where are they going to visit this summer?',
          askVi: 'Mùa hè này họ sẽ đi thăm ai, ở đâu?',
          options: [
            {
              text: 'Their uncle in the countryside'
            },
            {
              text: 'Their grandparents in the city'
            },
            {
              text: 'Their aunt in Hue'
            },
            {
              text: 'Their friend at the beach'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe sau “visit”: “our uncle in the countryside” = chú/bác của họ ở vùng nông thôn.',
          explain: '“We are going to visit our uncle in the countryside this summer.” = Mùa hè này chúng mình sẽ đi thăm chú ở vùng nông thôn. “Be going to + V” diễn tả dự định đã có trước.',
          vi: 'Đi thăm chú ở vùng nông thôn.'
        },
    {
          id: 'a2-l07',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u3',
          title: 'Điện thoại đang reo',
          audio: {
            text: 'The phone is ringing. I will answer it.',
            rate: 0.86
          },
          ask: 'What will the speaker do?',
          askVi: 'Người nói sẽ làm gì?',
          options: [
            {
              text: 'Answer the phone'
            },
            {
              text: 'Turn off the phone'
            },
            {
              text: 'Go out for a walk'
            },
            {
              text: 'Call back later'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe câu thứ hai: “I will answer it” = tôi sẽ nghe máy.',
          explain: '“The phone is ringing. I will answer it.” = Điện thoại đang reo. Tôi sẽ nghe máy. Quyết định đưa ra ngay lúc nói thường dùng “will + V”.',
          vi: 'Nghe điện thoại.'
        },
    {
          id: 'a2-l08',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u3',
          title: 'Dự định du học',
          audio: {
            text: 'I am going to study abroad next year.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['abroad', 'going', 'study', 'I', 'to', 'am', 'next', 'year'],
          order: [3, 5, 1, 4, 2, 0, 6, 7],
          sentence: 'I am going to study abroad next year.',
          hint: 'Cấu trúc “be going to + động từ nguyên mẫu”: I am going to study…; “abroad” = ở nước ngoài.',
          explain: '“I am going to study abroad next year.” = Năm sau mình dự định đi du học.',
          vi: 'Năm sau mình dự định đi du học.'
        },
    {
          id: 'a2-l09',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u3',
          title: 'Công việc mới thứ Hai',
          audio: {
            text: 'She is going to start a new job on Monday.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['job', 'new', 'going', 'She', 'start', 'on', 'is', 'a', 'to', 'Monday'],
          order: [3, 6, 2, 8, 4, 7, 1, 0, 5, 9],
          sentence: 'She is going to start a new job on Monday.',
          hint: '“She is going to + V” = cô ấy sẽ/dự định làm gì; thứ trong tuần dùng giới từ “on”.',
          explain: '“She is going to start a new job on Monday.” = Thứ Hai cô ấy sẽ bắt đầu một công việc mới.',
          vi: 'Thứ Hai cô ấy sẽ bắt đầu một công việc mới.'
        },
    {
          id: 'a2-r05',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u3',
          title: 'Bữa tiệc thứ Bảy',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Tom',
            greet: 'Chào Tom,',
            lines: ['I am going to have a small party at my house this Saturday. It starts at 6 p.m. My mum is going to cook noodles, and we will have a cake. Can you bring some music? Please tell me before Friday if you can come.'],
            sign: '— Mai'
          },
          ask: 'What is Mai going to do this Saturday?',
          askVi: 'Thứ Bảy này Mai sẽ làm gì?',
          options: [
            {
              text: 'Have a small party at her house'
            },
            {
              text: 'Visit Tom at his house'
            },
            {
              text: 'Eat noodles at a restaurant'
            },
            {
              text: 'Buy a birthday cake for her mum'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Câu đầu tiên: “I am going to have a small party at my house” — tổ chức một bữa tiệc nhỏ tại nhà.',
          explain: '“I am going to have a small party at my house this Saturday.” = Thứ Bảy này mình sẽ tổ chức một bữa tiệc nhỏ tại nhà. Mẹ Mai sẽ nấu mì và cả nhóm sẽ có bánh ngọt.',
          vi: 'Tổ chức một bữa tiệc nhỏ tại nhà.'
        },
    {
          id: 'a2-r06',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u3',
          title: 'Chuyến đi bảo tàng',
          task: 'Đọc thông báo và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '🏫 Thông báo',
            title: 'SCHOOL TRIP TO THE MUSEUM',
            lines: ['Friday: meet at the school gate at 8:30 a.m.', 'We are going to take the bus at 9 a.m.', 'Lunch will be at 12 p.m. in the museum garden.', 'Don’t forget your notebook!']
          },
          ask: 'How are they going to get to the museum?',
          askVi: 'Họ sẽ đến bảo tàng bằng phương tiện gì?',
          options: [
            {
              text: 'By bus'
            },
            {
              text: 'By train'
            },
            {
              text: 'On foot'
            },
            {
              text: 'By car'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm dòng có “going to take…”: “We are going to take the bus at 9 a.m.” — đi xe buýt.',
          explain: '“We are going to take the bus at 9 a.m.” = Chúng ta sẽ lên xe buýt lúc 9 giờ sáng. “Take the bus” = đi xe buýt.',
          vi: 'Bằng xe buýt.'
        },
    {
          id: 'a2-r07',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u3',
          title: 'Leo núi Ba Vì',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Next weekend, we [0] going to climb Ba Vi Mountain. My brother [1] bring his camera. I think it [2] be a great trip.',
          bank: ['are', 'will', 'is', 'going', 'am'],
          answers: [0, 1, 2],
          hint: '“we are going to”; dự đoán tương lai dùng “will + V” cho cả “My brother will bring” và “it will be”.',
          explain: '“Next weekend, we are going to climb Ba Vi Mountain. My brother will bring his camera. I think it will be a great trip.” = Cuối tuần tới chúng mình sẽ leo núi Ba Vì. Anh trai mình sẽ mang máy ảnh. Mình nghĩ đó sẽ là một chuyến đi tuyệt vời.',
          vi: 'Cuối tuần tới cả nhóm leo núi Ba Vì; anh trai mang máy ảnh và chuyến đi sẽ rất tuyệt.'
        },
    {
          id: 'a2-w06',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u3',
          title: 'Tắm biển Chủ nhật',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Chủ nhật này chúng tôi sẽ đi tắm biển.',
          chips: ['sea', 'going', 'swim', 'We', 'to', 'in', 'the', 'are', 'on', 'Sunday'],
          order: [3, 7, 1, 4, 2, 5, 6, 0, 8, 9],
          sentence: 'We are going to swim in the sea on Sunday.',
          hint: '“be going to + V” cho dự định; “in the sea” = ở biển; “on Sunday” = vào Chủ nhật.',
          explain: '“We are going to swim in the sea on Sunday.” = Chủ nhật này chúng tôi sẽ đi tắm biển. “Go swimming” / “swim in the sea” đều diễn tả hoạt động bơi.',
          vi: 'Chủ nhật này chúng tôi sẽ đi tắm biển.'
        },
    {
          id: 'a2-w07',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u3',
          title: 'Tối nay nấu mì',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Tối nay tôi sẽ nấu mì cho bữa tối. Còn bạn định ăn gì?',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'Tonight I [0] cook noodles for dinner. What [1] you going to have?',
          bank: ['will', 'are', 'am', 'do'],
          answers: [0, 1],
          hint: 'Quyết định ngay lúc nói dùng “will + V”; câu hỏi dự định: “What are you going to have?”',
          explain: '“Tonight I will cook noodles for dinner. What are you going to have?” = Tối nay mình sẽ nấu mì cho bữa tối. Còn bạn định ăn gì? “Will” dùng cho quyết định tức thời, “be going to” cho dự định đã có.',
          vi: 'Tối nay tôi sẽ nấu mì; còn bạn định ăn gì?'
        },
    {
          id: 'a2-s05',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u3',
          title: 'Dự định mùa hè',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '🧑',
            line: 'What are you going to do this summer?'
          },
          say: {
            text: 'I’m going to visit my grandparents in Hue.',
            vi: 'Mình sẽ về thăm ông bà ở Huế.',
            keywords: ['going', 'visit', 'grandparents', 'hue'],
            need: 0.55
          },
          ask: 'Người nói sẽ làm gì vào mùa hè này?',
          options: [
            {
              text: 'Về thăm ông bà ở Huế'
            },
            {
              text: 'Đi biển cùng bạn bè'
            },
            {
              text: 'Học tiếng Anh ở thành phố'
            },
            {
              text: 'Đi thăm chú ở Đà Nẵng'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: '“visit my grandparents in Hue” = về thăm ông bà ở Huế.',
          explain: '“I’m going to visit my grandparents in Hue.” = Mình sẽ về thăm ông bà ở Huế. “Be going to + V” dùng để nói dự định.',
          vi: 'Về thăm ông bà ở Huế.'
        },
    {
          id: 'a2-s06',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u3',
          title: 'Chọn xe đạp màu gì?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn thân',
            avatar: '👦',
            line: 'I’m going to buy a new bike. Which one are you going to choose?'
          },
          say: {
            text: 'I think I’ll choose the blue one.',
            vi: 'Mình nghĩ mình sẽ chọn chiếc màu xanh dương.',
            keywords: ['think', 'choose', 'blue', 'one'],
            need: 0.55
          },
          ask: 'Người nói sẽ chọn chiếc xe đạp nào?',
          options: [
            {
              text: 'Chiếc màu xanh dương'
            },
            {
              text: 'Chiếc màu đỏ'
            },
            {
              text: 'Chiếc màu đen'
            },
            {
              text: 'Chưa quyết định'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“I’ll choose the blue one” = mình sẽ chọn chiếc màu xanh dương. “One” thay cho “bike”.',
          explain: '“I think I’ll choose the blue one.” = Mình nghĩ mình sẽ chọn chiếc màu xanh dương. “Will” dùng khi đưa ra quyết định ngay lúc nói.',
          vi: 'Chiếc màu xanh dương.'
        },
    {
          id: 'a2-s07',
          skill: 'speak',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u3',
          title: 'Làm bài tập trước đã',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Mẹ',
            avatar: '👩',
            line: 'What are your plans for tonight?'
          },
          say: {
            text: 'I am going to finish my homework first.',
            vi: 'Con sẽ làm xong bài tập về nhà trước đã.',
            keywords: ['going', 'finish', 'homework', 'first'],
            need: 0.55
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['homework', 'going', 'finish', 'I', 'to', 'am', 'my', 'first'],
          order: [3, 5, 1, 4, 2, 6, 0, 7],
          sentence: 'I am going to finish my homework first.',
          hint: '“be going to + V” chỉ dự định; “finish my homework” = làm xong bài tập; “first” = trước đã.',
          explain: '“I am going to finish my homework first.” = Con sẽ làm xong bài tập về nhà trước đã. “Finish + V-ing/danh từ” nghĩa là hoàn thành việc gì.',
          vi: 'Con sẽ làm xong bài tập về nhà trước đã.'
        },
    {
          id: 'a2-l10',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u4',
          title: 'Thành phố hay quê nhà?',
          audio: {
            text: 'This city is much busier than my hometown.',
            rate: 0.88
          },
          ask: 'What does the speaker say about the city?',
          askVi: 'Người nói nói gì về thành phố?',
          options: [
            {
              text: 'It is much busier than his hometown'
            },
            {
              text: 'It is quieter than his hometown'
            },
            {
              text: 'It is smaller than his hometown'
            },
            {
              text: 'It is the same as his hometown'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe cụm so sánh hơn: “much busier than my hometown” = nhộn nhịp hơn nhiều so với quê tôi.',
          explain: '“This city is much busier than my hometown.” = Thành phố này nhộn nhịp hơn nhiều so với quê mình. “Much” đứng trước tính từ so sánh hơn để nhấn mạnh.',
          vi: 'Thành phố nhộn nhịp hơn nhiều so với quê anh ấy.'
        },
    {
          id: 'a2-l11',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u4',
          title: 'Cuốn sách thú vị hơn',
          audio: {
            text: 'This book is more interesting than that one.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['interesting', 'book', 'more', 'This', 'than', 'is', 'that', 'one'],
          order: [3, 1, 5, 2, 0, 4, 6, 7],
          sentence: 'This book is more interesting than that one.',
          hint: 'Tính từ dài “interesting” tạo so sánh hơn bằng “more + tính từ + than”. “One” thay cho “book”.',
          explain: '“This book is more interesting than that one.” = Cuốn sách này thú vị hơn cuốn kia.',
          vi: 'Cuốn sách này thú vị hơn cuốn kia.'
        },
    {
          id: 'a2-r08',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u4',
          title: 'Mô tả Đà Nẵng',
          task: 'Đọc đoạn văn và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '📖 Đoạn văn',
            to: 'Chủ đề: A great city',
            greet: 'A great city',
            lines: ['Da Nang is one of the largest cities in Viet Nam. It has beautiful beaches and modern bridges. The weather is usually hot in summer, but the people are very friendly. My brother says Da Nang is more exciting than his hometown.'],
            sign: '— Minh'
          },
          ask: 'What does Minh’s brother think about Da Nang?',
          askVi: 'Anh trai của Minh nghĩ gì về Đà Nẵng?',
          options: [
            {
              text: 'It is more exciting than his hometown'
            },
            {
              text: 'It is smaller than his hometown'
            },
            {
              text: 'It is quieter than his hometown'
            },
            {
              text: 'It is colder than his hometown'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm câu cuối: “My brother says Da Nang is more exciting than his hometown.”',
          explain: '“My brother says Da Nang is more exciting than his hometown.” = Anh trai mình nói Đà Nẵng thú vị hơn quê anh ấy. “Exciting” là tính từ dài nên dùng “more exciting”.',
          vi: 'Đà Nẵng thú vị hơn quê của anh ấy.'
        },
    {
          id: 'a2-r09',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u4',
          title: 'Phố cổ Hội An',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Hoi An is [0] than my city. The streets are smaller, and the houses are [1] beautiful. However, the food here is [2] most delicious in the country.',
          bank: ['quieter', 'more', 'the', 'quiet', 'most'],
          answers: [0, 1, 2],
          hint: 'So sánh hơn với “than” dùng “quieter”; so sánh hơn của tính từ dài “beautiful” là “more beautiful”; so sánh nhất là “the most delicious”.',
          explain: '“Hoi An is quieter than my city. The streets are smaller, and the houses are more beautiful. However, the food here is the most delicious in the country.” = Hội An yên bình hơn thành phố của mình. Đường phố nhỏ hơn và những ngôi nhà đẹp hơn. Tuy nhiên, đồ ăn ở đây ngon nhất cả nước.',
          vi: 'Hội An yên bình hơn, nhà cửa đẹp hơn và đồ ăn ngon nhất cả nước.'
        },
    {
          id: 'a2-r10',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u4',
          title: 'Mô tả bạn thân',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'My best friend Lan is tall [0] long black hair. She is [1] most hard-working student in our class. She always helps me [2] I have a difficult question.',
          bank: ['with', 'the', 'when', 'and', 'than'],
          answers: [0, 1, 2],
          hint: 'Mô tả ngoại hình: “tall with long black hair”; so sánh nhất: “the most hard-working”; “when” = khi (nào).',
          explain: '“My best friend Lan is tall with long black hair. She is the most hard-working student in our class. She always helps me when I have a difficult question.” = Bạn thân nhất của mình là Lan, cao và có mái tóc đen dài. Cô ấy là học sinh chăm chỉ nhất lớp. Cô ấy luôn giúp mình khi mình gặp câu hỏi khó.',
          vi: 'Lan cao, tóc đen dài, chăm chỉ nhất lớp và luôn giúp mình khi gặp câu khó.'
        },
    {
          id: 'a2-w08',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u4',
          title: 'Thành phố đông đúc hơn quê',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Thành phố này nhộn nhịp hơn quê tôi.',
          chips: ['hometown', 'is', 'than', 'This', 'busier', 'city', 'my'],
          order: [3, 5, 1, 4, 2, 6, 0],
          sentence: 'This city is busier than my hometown.',
          hint: '“busy” tận cùng là phụ âm + y → đổi y thành i rồi thêm -er: busier than. “hometown” = quê hương.',
          explain: '“This city is busier than my hometown.” = Thành phố này nhộn nhịp hơn quê tôi. Cấu trúc so sánh hơn với tính từ ngắn: tính từ + -er + than.',
          vi: 'Thành phố này nhộn nhịp hơn quê tôi.'
        },
    {
          id: 'a2-w09',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u4',
          title: 'Hôm nay nóng hơn hôm qua',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Hôm nay trời nóng hơn hôm qua. Mình nghĩ đây là ngày nóng nhất trong tuần.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'Today is [0] than yesterday. I think it is [1] hottest day of the week.',
          bank: ['hotter', 'the', 'more', 'hot'],
          answers: [0, 1],
          hint: '“hot” gấp đôi phụ âm cuối: hot → hotter; so sánh nhất dùng “the hottest”.',
          explain: '“Today is hotter than yesterday. I think it is the hottest day of the week.” = Hôm nay trời nóng hơn hôm qua. Mình nghĩ đây là ngày nóng nhất trong tuần. Nhớ gấp đôi phụ âm cuối trước -er/-est: hot → hotter → hottest.',
          vi: 'Hôm nay nóng hơn hôm qua và là ngày nóng nhất tuần.'
        },
    {
          id: 'a2-w10',
          skill: 'write',
          cefr: 'A2',
          kind: 'sort',
          topic: 'a2-u4',
          title: 'So sánh hơn hay so sánh nhất?',
          task: 'Phân loại cụm từ theo loại so sánh',
          ask: 'Cụm từ này thuộc so sánh hơn hay so sánh nhất?',
          buckets: [
            {
              label: 'So sánh hơn',
              emoji: '⚖️',
              sub: 'thường có “than”'
            },
            {
              label: 'So sánh nhất',
              emoji: '🏆',
              sub: 'thường có “the … in / of”'
            }
          ],
          items: [
            {
              text: 'taller than my brother',
              bucket: 0
            },
            {
              text: 'the tallest in the class',
              bucket: 1
            },
            {
              text: 'more expensive than this one',
              bucket: 0
            },
            {
              text: 'the most beautiful in the city',
              bucket: 1
            },
            {
              text: 'cheaper than the blue bag',
              bucket: 0
            },
            {
              text: 'the best film I have seen',
              bucket: 1
            }
          ],
          hint: 'Có “than” là so sánh hơn; có “the” + tính từ -est/most là so sánh nhất. “the best” là so sánh nhất của “good”.',
          explain: 'So sánh hơn: taller than my brother, more expensive than this one, cheaper than the blue bag. So sánh nhất: the tallest in the class, the most beautiful in the city, the best film I have seen. “Best” là dạng so sánh nhất bất quy tắc của “good”.',
          vi: 'So sánh hơn: taller than, more expensive than, cheaper than. So sánh nhất: the tallest, the most beautiful, the best.'
        },
    {
          id: 'a2-w11',
          skill: 'write',
          cefr: 'A2',
          kind: 'sort',
          topic: 'a2-u4',
          title: 'Tính từ ngắn hay tính từ dài?',
          task: 'Phân loại tính từ theo cách tạo so sánh',
          ask: 'Tính từ này tạo so sánh bằng cách thêm -er/-est hay dùng more/most?',
          buckets: [
            {
              label: 'Tính từ ngắn',
              emoji: '📏',
              sub: 'thêm -er / -est'
            },
            {
              label: 'Tính từ dài',
              emoji: '📚',
              sub: 'dùng more / most'
            }
          ],
          items: [
            {
              text: 'cheap',
              bucket: 0
            },
            {
              text: 'expensive',
              bucket: 1
            },
            {
              text: 'tall',
              bucket: 0
            },
            {
              text: 'beautiful',
              bucket: 1
            },
            {
              text: 'small',
              bucket: 0
            },
            {
              text: 'interesting',
              bucket: 1
            }
          ],
          hint: 'Tính từ ngắn (một âm tiết) như cheap, tall, small thêm -er/-est. Tính từ dài như expensive, beautiful, interesting dùng more/most.',
          explain: 'Tính từ ngắn: cheap → cheaper, tall → taller, small → smaller. Tính từ dài: expensive → more expensive, beautiful → more beautiful, interesting → more interesting.',
          vi: 'Ngắn: cheap, tall, small → thêm -er/-est. Dài: expensive, beautiful, interesting → more/most.'
        },
    {
          id: 'a2-w12',
          skill: 'write',
          cefr: 'A2',
          kind: 'type',
          topic: 'a2-u4',
          title: 'Cuốn sách thú vị nhất',
          task: 'Gõ dạng đúng của tính từ trong ngoặc',
          cueVi: 'Đây là cuốn sách thú vị nhất mà tôi từng đọc.',
          ask: 'Gõ dạng đúng của tính từ trong ngoặc:',
          prompt: 'This is the ___ (interesting) book I have ever read.',
          accept: ['most interesting'],
          hint: 'So sánh nhất với tính từ dài: the + most + tính từ. Đã có “the” trong câu nên chỉ cần gõ “most interesting”.',
          explain: '“This is the most interesting book I have ever read.” = Đây là cuốn sách thú vị nhất mà tôi từng đọc. “Interesting” là tính từ dài nên dùng “the most interesting”.',
          vi: 'Đây là cuốn sách thú vị nhất mà tôi từng đọc.'
        },
    {
          id: 'a2-w13',
          skill: 'write',
          cefr: 'A2',
          kind: 'type',
          topic: 'a2-u4',
          title: 'Nam cao hơn tôi',
          task: 'Gõ dạng đúng của tính từ trong ngoặc',
          cueVi: 'Nam cao hơn tôi.',
          ask: 'Gõ dạng đúng của tính từ trong ngoặc:',
          prompt: 'Nam is ___ (tall) than me.',
          accept: ['taller'],
          hint: 'So sánh hơn với tính từ ngắn: tall + -er → taller. Đã có “than” trong câu.',
          explain: '“Nam is taller than me.” = Nam cao hơn tôi. Với tính từ ngắn, thêm -er rồi dùng “than” để so sánh.',
          vi: 'Nam cao hơn tôi.'
        },
    {
          id: 'a2-s08',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u4',
          title: 'Chiếc áo nào đẹp hơn?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'Which is better, the red shirt or the blue one?'
          },
          say: {
            text: 'I think the blue one is nicer and cheaper.',
            vi: 'Mình nghĩ chiếc màu xanh vừa đẹp hơn vừa rẻ hơn.',
            keywords: ['think', 'blue', 'one', 'nicer', 'cheaper'],
            need: 0.55
          },
          ask: 'Người nói thích chiếc áo nào hơn?',
          options: [
            {
              text: 'Chiếc màu xanh, vì đẹp hơn và rẻ hơn'
            },
            {
              text: 'Chiếc màu đỏ, vì đẹp hơn'
            },
            {
              text: 'Cả hai đều giống nhau'
            },
            {
              text: 'Không thích chiếc nào cả'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“the blue one is nicer and cheaper” = chiếc màu xanh đẹp hơn và rẻ hơn.',
          explain: '“I think the blue one is nicer and cheaper.” = Mình nghĩ chiếc màu xanh vừa đẹp hơn vừa rẻ hơn. “Nicer” và “cheaper” là so sánh hơn của “nice” và “cheap”.',
          vi: 'Chiếc màu xanh, vì đẹp hơn và rẻ hơn.'
        },
    {
          id: 'a2-s09',
          skill: 'speak',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u4',
          title: 'Ai cao hơn?',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Bạn nước ngoài',
            avatar: '🧑‍🦱',
            line: 'Who is taller, you or your sister?'
          },
          say: {
            text: 'My sister is taller than me.',
            vi: 'Chị gái mình cao hơn mình.',
            keywords: ['sister', 'taller', 'than', 'me'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['me', 'is', 'than', 'My', 'taller', 'sister'],
          order: [3, 5, 1, 4, 2, 0],
          sentence: 'My sister is taller than me.',
          hint: 'So sánh hơn với “tall”: taller than. “than me” = hơn tôi (thân mật); trang trọng hơn có thể nói “than I am”.',
          explain: '“My sister is taller than me.” = Chị gái mình cao hơn mình. “Tall” là tính từ ngắn nên thêm -er khi so sánh hơn.',
          vi: 'Chị gái mình cao hơn mình.'
        },
    {
          id: 'a2-l12',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u5',
          title: 'Uống thuốc mấy lần?',
          audio: {
            text: 'You should take this medicine three times a day after meals.',
            rate: 0.86
          },
          ask: 'How often should the patient take the medicine?',
          askVi: 'Bệnh nhân nên uống thuốc mấy lần một ngày?',
          options: [
            {
              text: 'Three times a day'
            },
            {
              text: 'Twice a day'
            },
            {
              text: 'Once a day'
            },
            {
              text: 'Every four hours'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe cụm tần suất sau “take this medicine”: “three times a day” = ba lần một ngày, sau bữa ăn.',
          explain: '“You should take this medicine three times a day after meals.” = Bạn nên uống thuốc này ba lần một ngày sau bữa ăn. “Three times a day” là cụm chỉ tần suất.',
          vi: 'Ba lần một ngày, sau bữa ăn.'
        },
    {
          id: 'a2-l13',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u5',
          title: 'Uống nhiều nước hơn',
          audio: {
            text: 'You should drink more water every day.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['water', 'should', 'more', 'You', 'every', 'drink', 'day'],
          order: [3, 1, 5, 2, 0, 4, 6],
          sentence: 'You should drink more water every day.',
          hint: 'Lời khuyên: You + should + động từ nguyên mẫu. “more water” = nhiều nước hơn; “every day” = mỗi ngày.',
          explain: '“You should drink more water every day.” = Bạn nên uống nhiều nước hơn mỗi ngày. “Should” dùng để khuyên ai đó nên làm gì.',
          vi: 'Bạn nên uống nhiều nước hơn mỗi ngày.'
        },
    {
          id: 'a2-r11',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u5',
          title: 'Luôn thấy mệt vào buổi sáng',
          task: 'Đọc thư và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Hỏi bác sĩ',
            to: 'Gửi: Bác sĩ',
            greet: 'Chào Bác sĩ,',
            lines: ['I feel tired every morning because I go to bed late. I often use my phone in bed. What should I do?', '— Nam', 'Chào Nam, bạn nên đi ngủ trước 11 giờ tối và cất điện thoại đi. Bạn không nên uống cà phê buổi tối. Hãy ngủ đủ tám tiếng mỗi đêm.'],
            sign: '— Bác sĩ'
          },
          ask: 'What is Nam’s problem?',
          askVi: 'Nam gặp vấn đề gì?',
          options: [
            {
              text: 'He feels tired every morning'
            },
            {
              text: 'He has a bad headache'
            },
            {
              text: 'He can’t eat anything'
            },
            {
              text: 'He has a toothache'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Câu đầu tiên của Nam: “I feel tired every morning because I go to bed late.” — luôn thấy mệt vì đi ngủ muộn.',
          explain: '“I feel tired every morning because I go to bed late.” = Sáng nào mình cũng thấy mệt vì đi ngủ muộn. Bác sĩ khuyên Nam nên ngủ trước 11 giờ, cất điện thoại và không uống cà phê buổi tối.',
          vi: 'Nam luôn thấy mệt vào buổi sáng vì đi ngủ muộn.'
        },
    {
          id: 'a2-r12',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u5',
          title: 'Nam bị cảm tuần trước',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Last week, Nam had a bad cold. He [0] stay in bed for two days. The doctor [1] him to drink warm water. Now he feels [2] than before.',
          bank: ['had', 'told', 'better', 'has', 'said'],
          answers: [0, 1, 2],
          hint: '“have to” ở quá khứ là “had to” (phải); “tell somebody to do something” ở quá khứ là “told”; so sánh hơn của “good” là “better”.',
          explain: '“Last week, Nam had a bad cold. He had to stay in bed for two days. The doctor told him to drink warm water. Now he feels better than before.” = Tuần trước Nam bị cảm nặng. Cậu ấy phải nằm trên giường hai ngày. Bác sĩ bảo cậu uống nước ấm. Giờ cậu thấy khỏe hơn trước.',
          vi: 'Nam bị cảm, phải nằm nghỉ hai ngày, được bác sĩ dặn uống nước ấm và giờ đã khỏe hơn.'
        },
    {
          id: 'a2-r13',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u5',
          title: 'Ngủ đủ giấc',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'You [0] play on your phone before bed because the light makes it hard to sleep. Instead, you should [1] a book or listen to quiet music. Getting enough sleep is very [2] for your health.',
          bank: ['shouldn’t', 'read', 'important', 'must', 'see'],
          answers: [0, 1, 2],
          hint: '“shouldn’t + V” = không nên; “read a book” = đọc sách; “important for your health” = quan trọng cho sức khỏe.',
          explain: '“You shouldn’t play on your phone before bed because the light makes it hard to sleep. Instead, you should read a book or listen to quiet music. Getting enough sleep is very important for your health.” = Bạn không nên chơi điện thoại trước khi ngủ vì ánh sáng khiến bạn khó ngủ. Thay vào đó, hãy đọc sách hoặc nghe nhạc nhẹ. Ngủ đủ giấc rất quan trọng cho sức khỏe.',
          vi: 'Không nên dùng điện thoại trước khi ngủ; hãy đọc sách hoặc nghe nhạc nhẹ vì ngủ đủ rất quan trọng.'
        },
    {
          id: 'a2-w14',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u5',
          title: 'Tập thể dục và thức khuya',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Bạn nên tập thể dục mỗi ngày và không nên thức khuya.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'You [0] exercise every day, and you [1] stay up late.',
          bank: ['should', 'shouldn’t', 'must', 'don’t'],
          answers: [0, 1],
          hint: 'Lời khuyên nên làm dùng “should + V”; không nên làm dùng “shouldn’t + V”.',
          explain: '“You should exercise every day, and you shouldn’t stay up late.” = Bạn nên tập thể dục mỗi ngày và không nên thức khuya. “Shouldn’t” là dạng phủ định của “should”.',
          vi: 'Bạn nên tập thể dục mỗi ngày và không nên thức khuya.'
        },
    {
          id: 'a2-w15',
          skill: 'write',
          cefr: 'A2',
          kind: 'sort',
          topic: 'a2-u5',
          title: 'Nên làm hay không nên làm?',
          task: 'Phân loại thói quen theo lời khuyên sức khỏe',
          ask: 'Thói quen này nên làm hay không nên làm?',
          buckets: [
            {
              label: 'Nên làm',
              emoji: '✅',
              sub: 'You should…'
            },
            {
              label: 'Không nên làm',
              emoji: '❌',
              sub: 'You shouldn’t…'
            }
          ],
          items: [
            {
              text: 'drink enough water',
              bucket: 0
            },
            {
              text: 'smoke cigarettes',
              bucket: 1
            },
            {
              text: 'sleep eight hours a night',
              bucket: 0
            },
            {
              text: 'stay up late every night',
              bucket: 1
            },
            {
              text: 'eat more fruit and vegetables',
              bucket: 0
            },
            {
              text: 'skip breakfast',
              bucket: 1
            }
          ],
          hint: 'Uống đủ nước, ngủ đủ 8 tiếng, ăn nhiều rau quả là nên làm. Hút thuốc, thức khuya, bỏ bữa sáng là không nên làm.',
          explain: 'Nên làm: drink enough water, sleep eight hours a night, eat more fruit and vegetables. Không nên làm: smoke cigarettes, stay up late every night, skip breakfast. “Skip breakfast” = bỏ bữa sáng.',
          vi: 'Nên: uống đủ nước, ngủ đủ 8 tiếng, ăn nhiều rau quả. Không nên: hút thuốc, thức khuya, bỏ bữa sáng.'
        },
    {
          id: 'a2-w16',
          skill: 'write',
          cefr: 'A2',
          kind: 'type',
          topic: 'a2-u5',
          title: 'Bạn nên đi khám bác sĩ',
          task: 'Gõ từ còn thiếu vào chỗ trống',
          cueVi: 'Bạn nên đi khám bác sĩ vì cơn ho đang nặng hơn.',
          ask: 'Gõ từ còn thiếu vào chỗ trống:',
          prompt: 'You ___ see a doctor because your cough is getting worse.',
          accept: ['should'],
          hint: 'Để đưa lời khuyên “nên làm gì”, dùng động từ khuyết thiếu “should” + động từ nguyên mẫu.',
          explain: '“You should see a doctor because your cough is getting worse.” = Bạn nên đi khám bác sĩ vì cơn ho đang nặng hơn. “Should + V” dùng để khuyên bảo.',
          vi: 'Bạn nên đi khám bác sĩ vì cơn ho đang nặng hơn.'
        },
    {
          id: 'a2-w17',
          skill: 'write',
          cefr: 'A2',
          kind: 'match',
          topic: 'a2-u5',
          title: 'Triệu chứng và lời khuyên',
          task: 'Nối mỗi triệu chứng với lời khuyên phù hợp',
          ask: 'Nối mỗi vấn đề sức khỏe với lời khuyên đúng:',
          left: ['I have a bad cold.', 'I have a toothache.', 'I can’t sleep at night.', 'I feel very tired.'],
          right: ['You should see a dentist.', 'You should drink warm water and rest.', 'You shouldn’t drink coffee in the evening.', 'You should take a short break.'],
          answer: [1, 0, 2, 3],
          hint: 'Cảm → uống nước ấm, nghỉ ngơi; đau răng → khám nha sĩ; khó ngủ → tránh cà phê buổi tối; mệt → nghỉ một chút.',
          explain: 'I have a bad cold. – You should drink warm water and rest. / I have a toothache. – You should see a dentist. / I can’t sleep at night. – You shouldn’t drink coffee in the evening. / I feel very tired. – You should take a short break.',
          vi: 'Cảm → uống nước ấm, nghỉ ngơi; đau răng → khám nha sĩ; khó ngủ → tránh cà phê tối; mệt → nghỉ ngơi một chút.'
        },
    {
          id: 'a2-s10',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u5',
          title: 'Đau đầu quá',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng phòng',
            avatar: '🧑',
            line: 'I have a terrible headache.'
          },
          say: {
            text: 'You should lie down and take some rest.',
            vi: 'Bạn nên nằm xuống và nghỉ ngơi một chút.',
            keywords: ['should', 'lie', 'down', 'rest'],
            need: 0.6
          },
          ask: 'Người nói khuyên bạn mình làm gì?',
          options: [
            {
              text: 'Nằm xuống và nghỉ ngơi'
            },
            {
              text: 'Uống nhiều cà phê'
            },
            {
              text: 'Ra ngoài chạy bộ'
            },
            {
              text: 'Ăn thêm nhiều kẹo'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“lie down” = nằm xuống; “take some rest” = nghỉ ngơi một chút.',
          explain: '“You should lie down and take some rest.” = Bạn nên nằm xuống và nghỉ ngơi một chút. “Lie down” là cụm động từ chỉ việc nằm xuống nghỉ.',
          vi: 'Nằm xuống và nghỉ ngơi một chút.'
        },
    {
          id: 'a2-s11',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u5',
          title: 'Giữ dáng thế nào?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn nước ngoài',
            avatar: '🧑‍🦰',
            line: 'How do you stay fit?'
          },
          say: {
            text: 'I walk to school every day and play badminton twice a week.',
            vi: 'Mình đi bộ đến trường mỗi ngày và chơi cầu lông hai lần một tuần.',
            keywords: ['walk', 'school', 'every', 'day', 'play', 'badminton', 'twice', 'week'],
            need: 0.55
          },
          ask: 'Người nói giữ dáng bằng cách nào?',
          options: [
            {
              text: 'Đi bộ đến trường mỗi ngày và chơi cầu lông hai lần một tuần'
            },
            {
              text: 'Đến phòng gym mỗi ngày'
            },
            {
              text: 'Chạy bộ mỗi sáng'
            },
            {
              text: 'Chỉ ăn rau và trái cây'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“walk to school every day” = đi bộ đến trường mỗi ngày; “play badminton twice a week” = chơi cầu lông hai lần một tuần.',
          explain: '“I walk to school every day and play badminton twice a week.” = Mình đi bộ đến trường mỗi ngày và chơi cầu lông hai lần một tuần. Đó là hai thói quen giúp bạn ấy giữ dáng.',
          vi: 'Đi bộ đến trường mỗi ngày và chơi cầu lông hai lần một tuần.'
        },
    {
          id: 'a2-l14',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u6',
          title: 'Chuyến tàu đến Huế',
          audio: {
            text: 'The train to Hue leaves at 8:15 and arrives at 10:30.',
            rate: 0.86
          },
          ask: 'What time does the train arrive in Hue?',
          askVi: 'Tàu đến Huế lúc mấy giờ?',
          options: [
            {
              text: '10:30'
            },
            {
              text: '8:15'
            },
            {
              text: '8:30'
            },
            {
              text: '10:15'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe sau động từ “arrives”: “at 10:30” = lúc 10 giờ 30. 8:15 là giờ khởi hành.',
          explain: '“The train to Hue leaves at 8:15 and arrives at 10:30.” = Tàu đi Huế khởi hành lúc 8 giờ 15 và đến nơi lúc 10 giờ 30.',
          vi: 'Lúc 10 giờ 30.'
        },
    {
          id: 'a2-l15',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u6',
          title: 'Mua vé phà ở đâu?',
          audio: {
            text: 'Excuse me, where can I buy a ticket for the ferry? — At the ticket office near the harbour.',
            rate: 0.85
          },
          ask: 'Where can the person buy a ferry ticket?',
          askVi: 'Người đó có thể mua vé phà ở đâu?',
          options: [
            {
              text: 'At the ticket office near the harbour'
            },
            {
              text: 'On the ferry'
            },
            {
              text: 'At the hotel'
            },
            {
              text: 'At the bus station'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Câu trả lời bắt đầu bằng “At the ticket office…”: phòng bán vé gần bến cảng (“near the harbour”).',
          explain: '“At the ticket office near the harbour.” = Ở phòng bán vé gần bến cảng. “Ferry” = phà; “harbour” = bến cảng.',
          vi: 'Ở phòng bán vé gần bến cảng.'
        },
    {
          id: 'a2-l16',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u6',
          title: 'Đi Nha Trang bằng tàu',
          audio: {
            text: 'We travelled to Nha Trang by train last month.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['train', 'to', 'travelled', 'Nha', 'We', 'by', 'Trang', 'last', 'month'],
          order: [4, 2, 1, 3, 6, 5, 0, 7, 8],
          sentence: 'We travelled to Nha Trang by train last month.',
          hint: '“travel to + địa danh + by + phương tiện”: đi đâu bằng gì. “last month” = tháng trước.',
          explain: '“We travelled to Nha Trang by train last month.” = Tháng trước chúng mình đi Nha Trang bằng tàu hỏa. “By train” = bằng tàu hỏa.',
          vi: 'Tháng trước chúng mình đi Nha Trang bằng tàu hỏa.'
        },
    {
          id: 'a2-l17',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u6',
          title: 'Mất bao lâu để ra sân bay?',
          audio: {
            text: 'How long does it take to reach the airport?',
            rate: 0.85
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['airport', 'long', 'it', 'How', 'take', 'to', 'reach', 'does', 'the'],
          order: [3, 1, 7, 2, 4, 5, 6, 8, 0],
          sentence: 'How long does it take to reach the airport?',
          hint: 'Mẫu hỏi thời gian: How long + does + it + take + to + V? “reach the airport” = đến sân bay.',
          explain: '“How long does it take to reach the airport?” = Mất bao lâu để đến sân bay? “It takes + thời gian + to + V” dùng để nói mất bao lâu làm việc gì.',
          vi: 'Mất bao lâu để đến sân bay?'
        },
    {
          id: 'a2-r14',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u6',
          title: 'Kỳ nghỉ ở Phú Quốc',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Anna',
            greet: 'Chào Anna,',
            lines: ['Next week, my family is going to fly to Phu Quoc for a holiday. We will stay at a small hotel near the beach for four days. My dad wants to go scuba-diving, and my mum and I are going to visit the night market. We will come back on Sunday evening.'],
            sign: '— Vy'
          },
          ask: 'How long will Vy’s family stay in Phu Quoc?',
          askVi: 'Gia đình Vy sẽ ở Phú Quốc bao lâu?',
          options: [
            {
              text: 'For four days'
            },
            {
              text: 'For three days'
            },
            {
              text: 'For a week'
            },
            {
              text: 'For one day'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm cụm “for…”: “stay at a small hotel near the beach for four days” — ở bốn ngày.',
          explain: '“We will stay at a small hotel near the beach for four days.” = Cả nhà mình sẽ ở một khách sạn nhỏ gần biển trong bốn ngày. Bố Vy thích lặn biển, còn Vy và mẹ sẽ đi chợ đêm.',
          vi: 'Bốn ngày.'
        },
    {
          id: 'a2-r15',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u6',
          title: 'Giờ tàu đi Sa Pa',
          task: 'Đọc bảng giờ tàu và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '🚆 Giờ tàu',
            title: 'TRAIN TIMETABLE: HA NOI – SA PA',
            lines: ['Departure times: 7:00, 9:30, 13:15', 'Journey time: 5 hours', 'Ticket price: 180,000 đồng', 'Please arrive 30 minutes before departure.']
          },
          ask: 'A train leaves at 9:30. What time does it arrive in Sa Pa?',
          askVi: 'Một chuyến tàu khởi hành lúc 9:30. Mấy giờ thì tới Sa Pa?',
          options: [
            {
              text: '14:30'
            },
            {
              text: '12:30'
            },
            {
              text: '15:00'
            },
            {
              text: '9:35'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Thời gian đi là 5 tiếng: 9:30 + 5 giờ = 14:30 (tức 2 giờ 30 chiều).',
          explain: '“Journey time: 5 hours” = thời gian đi là 5 tiếng. Tàu khởi hành lúc 9:30 nên đến Sa Pa lúc 14:30. Hành khách cần có mặt trước giờ khởi hành 30 phút.',
          vi: 'Lúc 14:30 (2 giờ 30 chiều).'
        },
    {
          id: 'a2-r16',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u6',
          title: 'Chuyến đi Phú Quốc',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Last summer, we [0] a trip to Phu Quoc. We stayed at a small hotel [1] the beach. Every morning, we [2] breakfast at a café near the market.',
          bank: ['took', 'near', 'had', 'made', 'on'],
          answers: [0, 1, 2],
          hint: '“take a trip” = thực hiện một chuyến đi (quá khứ: took); “near the beach” = gần bờ biển; “have breakfast” = ăn sáng (quá khứ: had).',
          explain: '“Last summer, we took a trip to Phu Quoc. We stayed at a small hotel near the beach. Every morning, we had breakfast at a café near the market.” = Mùa hè trước, chúng mình có chuyến đi Phú Quốc. Chúng mình ở một khách sạn nhỏ gần biển. Mỗi sáng, cả nhóm ăn sáng ở quán cà phê gần chợ.',
          vi: 'Mùa hè trước cả nhóm đi Phú Quốc, ở khách sạn gần biển và ăn sáng ở quán gần chợ.'
        },
    {
          id: 'a2-w18',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u6',
          title: 'Bay đi Đà Nẵng tuần trước',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Chúng tôi đã bay đi Đà Nẵng vào tuần trước.',
          chips: ['Da', 'to', 'flew', 'We', 'Nang', 'last', 'week'],
          order: [3, 2, 1, 0, 4, 5, 6],
          sentence: 'We flew to Da Nang last week.',
          hint: '“fly” là động từ bất quy tắc: fly → flew. “fly to + địa danh” = bay đến đâu.',
          explain: '“We flew to Da Nang last week.” = Chúng tôi đã bay đến Đà Nẵng vào tuần trước. “Flew” là quá khứ của “fly”.',
          vi: 'Chúng tôi đã bay đến Đà Nẵng vào tuần trước.'
        },
    {
          id: 'a2-s12',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u6',
          title: 'Mua vé khứ hồi',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Nhân viên bán vé',
            avatar: '🧑‍💼',
            line: 'Good morning! How can I help you?'
          },
          say: {
            text: 'I’d like a return ticket to Hue, please.',
            vi: 'Cho tôi một vé khứ hồi đi Huế nhé.',
            keywords: ['like', 'return', 'ticket', 'hue'],
            need: 0.55
          },
          ask: 'Người nói muốn mua loại vé nào?',
          options: [
            {
              text: 'Một vé khứ hồi đi Huế'
            },
            {
              text: 'Một vé một chiều đi Huế'
            },
            {
              text: 'Một vé đi Đà Nẵng'
            },
            {
              text: 'Hai vé khứ hồi đi Huế'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“a return ticket” = vé khứ hồi (đi và về); “a one-way ticket” = vé một chiều.',
          explain: '“I’d like a return ticket to Hue, please.” = Cho tôi một vé khứ hồi đi Huế nhé. “Return ticket” là vé đi cả lượt đi và lượt về.',
          vi: 'Một vé khứ hồi đi Huế.'
        },
    {
          id: 'a2-s13',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u6',
          title: 'Đi biển bằng xe buýt nào?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Khách du lịch',
            avatar: '🧑‍🦳',
            line: 'Excuse me, how do I get to the beach?'
          },
          say: {
            text: 'Take the number 5 bus and get off at the last stop.',
            vi: 'Hãy đi xe buýt số 5 và xuống ở bến cuối cùng.',
            keywords: ['take', 'number', 'bus', 'get', 'off', 'last', 'stop'],
            need: 0.55
          },
          ask: 'Người nói hướng dẫn đi biển bằng cách nào?',
          options: [
            {
              text: 'Đi xe buýt số 5 và xuống ở bến cuối'
            },
            {
              text: 'Đi bộ khoảng 5 phút'
            },
            {
              text: 'Bắt taxi đến nhà ga'
            },
            {
              text: 'Đi xe buýt số 15'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“Take the number 5 bus” = đi xe buýt số 5; “get off at the last stop” = xuống ở bến cuối cùng.',
          explain: '“Take the number 5 bus and get off at the last stop.” = Hãy đi xe buýt số 5 và xuống ở bến cuối cùng. “Get off” dùng khi xuống xe buýt, tàu; “get on” dùng khi lên xe.',
          vi: 'Đi xe buýt số 5 và xuống ở bến cuối cùng.'
        },
    {
          id: 'a2-s14',
          skill: 'speak',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u6',
          title: 'Đi du lịch bằng tàu hỏa',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'How are you going to travel this summer?'
          },
          say: {
            text: 'We are going to travel by train this summer.',
            vi: 'Mùa hè này chúng mình sẽ đi du lịch bằng tàu hỏa.',
            keywords: ['going', 'travel', 'train', 'summer'],
            need: 0.55
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['train', 'going', 'travel', 'We', 'to', 'by', 'are', 'this', 'summer'],
          order: [3, 6, 1, 4, 2, 5, 0, 7, 8],
          sentence: 'We are going to travel by train this summer.',
          hint: '“be going to + V” chỉ dự định; “by train” = bằng tàu hỏa; “this summer” = mùa hè này.',
          explain: '“We are going to travel by train this summer.” = Mùa hè này chúng mình sẽ đi du lịch bằng tàu hỏa. “By + phương tiện” dùng để nói cách di chuyển.',
          vi: 'Mùa hè này chúng mình sẽ đi du lịch bằng tàu hỏa.'
        },
    {
          id: 'a2-l18',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u7',
          title: 'Gọi món ở nhà hàng',
          audio: {
            text: 'I ordered grilled fish and a green salad, and the waiter brought us some free bread.',
            rate: 0.87
          },
          ask: 'What did the speaker order?',
          askVi: 'Người nói đã gọi món gì?',
          options: [
            {
              text: 'Grilled fish and a green salad'
            },
            {
              text: 'Fried rice and chicken soup'
            },
            {
              text: 'Beef noodles and a salad'
            },
            {
              text: 'Bread and some soup'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: 'Nghe sau “I ordered”: “grilled fish and a green salad” = cá nướng và salad rau xanh. Bánh mì là món quán tặng kèm.',
          explain: '“I ordered grilled fish and a green salad, and the waiter brought us some free bread.” = Mình gọi cá nướng và salad rau xanh, và anh phục vụ mang cho chúng mình ít bánh mì miễn phí.',
          vi: 'Cá nướng và salad rau xanh.'
        },
    {
          id: 'a2-l19',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u7',
          title: 'Món súp ngon nhất',
          audio: {
            text: 'This soup is the best I have ever tasted.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['tasted', 'soup', 'the', 'best', 'This', 'I', 'is', 'have', 'ever'],
          order: [4, 1, 6, 2, 3, 5, 7, 8, 0],
          sentence: 'This soup is the best I have ever tasted.',
          hint: 'So sánh nhất “the best” + mệnh đề “I have ever tasted” (tôi từng nếm). “Tasted” là phân từ hai của “taste”.',
          explain: '“This soup is the best I have ever tasted.” = Món súp này là món ngon nhất mình từng nếm. “The best I have ever + V3” là cấu trúc nhấn mạnh trải nghiệm.',
          vi: 'Món súp này là món ngon nhất mình từng nếm.'
        },
    {
          id: 'a2-r17',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u7',
          title: 'Nhận xét nhà hàng Ý',
          task: 'Đọc đoạn văn và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '📖 Nhận xét',
            to: 'Chủ đề: Dinner at a new restaurant',
            greet: 'Dinner at a new restaurant',
            lines: ['Last night, my friends and I had dinner at a new Italian restaurant. I ordered spaghetti with tomato sauce and a glass of apple juice. The food was delicious, but the service was slow. We waited thirty minutes for our drinks. The prices are reasonable, so I will come back.'],
            sign: '— Quang'
          },
          ask: 'What was the problem at the restaurant?',
          askVi: 'Vấn đề ở nhà hàng là gì?',
          options: [
            {
              text: 'The service was slow'
            },
            {
              text: 'The food was cold'
            },
            {
              text: 'The prices were too high'
            },
            {
              text: 'There was no apple juice'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm câu có “but”: “The food was delicious, but the service was slow.” — đồ ăn ngon nhưng phục vụ chậm.',
          explain: '“The food was delicious, but the service was slow. We waited thirty minutes for our drinks.” = Đồ ăn rất ngon nhưng phục vụ chậm. Chúng mình đợi ba mươi phút mới có đồ uống. Giá cả hợp lý nên Quang sẽ quay lại.',
          vi: 'Phục vụ chậm.'
        },
    {
          id: 'a2-r18',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u7',
          title: 'Công thức sinh tố chuối',
          task: 'Đọc công thức và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'To make a banana smoothie, first [0] the bananas. Then [1] them with milk and some sugar. [2] the mixture into a glass and enjoy!',
          bank: ['peel', 'mix', 'Pour', 'put', 'boil'],
          answers: [0, 1, 2],
          hint: '“peel” = bóc vỏ; “mix” = trộn/trộn đều; “pour” = rót (chất lỏng) vào cốc.',
          explain: '“To make a banana smoothie, first peel the bananas. Then mix them with milk and some sugar. Pour the mixture into a glass and enjoy!” = Để làm sinh tố chuối, trước tiên bóc vỏ chuối. Sau đó trộn chuối với sữa và một chút đường. Rót hỗn hợp vào cốc và thưởng thức!',
          vi: 'Bóc chuối, trộn với sữa và đường, rồi rót vào cốc.'
        },
    {
          id: 'a2-w19',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u7',
          title: 'Món phở ngon nhất từng ăn',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Món phở này ngon nhất tôi từng ăn.',
          chips: ['had', 'pho', 'the', 'best', 'This', 'I', 'is', 'have', 'ever'],
          order: [4, 1, 6, 2, 3, 5, 7, 8, 0],
          sentence: 'This pho is the best I have ever had.',
          hint: '“the best I have ever had” = ngon nhất tôi từng ăn; “had” là phân từ hai của “have”.',
          explain: '“This pho is the best I have ever had.” = Món phở này ngon nhất tôi từng ăn. “Have ever had” diễn tả trải nghiệm tính đến hiện tại.',
          vi: 'Món phở này ngon nhất tôi từng ăn.'
        },
    {
          id: 'a2-w20',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u7',
          title: 'Bữa tối đã sẵn sàng',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Bữa tối đã sẵn sàng. Mời cả nhà ngồi xuống bàn và thưởng thức.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'Dinner is [0]. Please sit [1] at the table and enjoy your meal!',
          bank: ['ready', 'down', 'up', 'over'],
          answers: [0, 1],
          hint: '“ready” = sẵn sàng; “sit down” = ngồi xuống. Đây là cụm cố định, không dùng “sit up” trong ngữ cảnh mời ngồi vào bàn.',
          explain: '“Dinner is ready. Please sit down at the table and enjoy your meal!” = Bữa tối đã sẵn sàng. Mời cả nhà ngồi xuống bàn và thưởng thức bữa ăn! “Sit down” là ngồi xuống.',
          vi: 'Bữa tối đã sẵn sàng. Mời cả nhà ngồi xuống bàn và thưởng thức.'
        },
    {
          id: 'a2-w21',
          skill: 'write',
          cefr: 'A2',
          kind: 'sort',
          topic: 'a2-u7',
          title: 'Món khai vị, món chính hay đồ uống?',
          task: 'Phân loại món theo thực đơn',
          ask: 'Món này thuộc món khai vị, món chính hay đồ uống?',
          buckets: [
            {
              label: 'Món khai vị',
              emoji: '🥗',
              sub: 'ăn nhẹ trước bữa chính'
            },
            {
              label: 'Món chính',
              emoji: '🍽️',
              sub: 'món no, dùng cùng cơm hoặc bún'
            },
            {
              label: 'Đồ uống',
              emoji: '🥤',
              sub: 'giải khát'
            }
          ],
          items: [
            {
              text: 'spring rolls',
              bucket: 0
            },
            {
              text: 'grilled fish',
              bucket: 1
            },
            {
              text: 'iced tea',
              bucket: 2
            },
            {
              text: 'pumpkin soup',
              bucket: 0
            },
            {
              text: 'beef noodles',
              bucket: 1
            },
            {
              text: 'orange juice',
              bucket: 2
            },
            {
              text: 'green salad',
              bucket: 0
            },
            {
              text: 'chicken curry',
              bucket: 1
            },
            {
              text: 'milk coffee',
              bucket: 2
            }
          ],
          hint: 'Khai vị: spring rolls (chả giò), pumpkin soup (súp bí), green salad. Món chính: grilled fish, beef noodles, chicken curry. Đồ uống: iced tea, orange juice, milk coffee.',
          explain: 'Món khai vị: spring rolls, pumpkin soup, green salad. Món chính: grilled fish, beef noodles, chicken curry. Đồ uống: iced tea, orange juice, milk coffee. Trong thực đơn, món khai vị thường được phục vụ trước món chính.',
          vi: 'Khai vị: chả giò, súp bí, salad. Món chính: cá nướng, phở bò, cà ri gà. Đồ uống: trà đá, nước cam, cà phê sữa.'
        },
    {
          id: 'a2-w22',
          skill: 'write',
          cefr: 'A2',
          kind: 'type',
          topic: 'a2-u7',
          title: 'Xin thực đơn',
          task: 'Gõ từ còn thiếu vào chỗ trống',
          cueVi: 'Bạn có thể mang cho tôi thực đơn được không?',
          ask: 'Gõ từ còn thiếu vào chỗ trống:',
          prompt: 'Could you ___ me the menu, please?',
          accept: ['bring', 'get'],
          hint: 'Lời nhờ lịch sự: Could you + động từ nguyên mẫu + me + the menu? “bring” = mang đến; “get” = lấy giúp.',
          explain: '“Could you bring me the menu, please?” = Bạn có thể mang cho tôi thực đơn được không? “Could you + V…?” là cấu trúc nhờ vả lịch sự trong nhà hàng.',
          vi: 'Bạn có thể mang cho tôi thực đơn được không?'
        },
    {
          id: 'a2-w23',
          skill: 'write',
          cefr: 'A2',
          kind: 'match',
          topic: 'a2-u7',
          title: 'Món ăn nổi tiếng đến từ đâu?',
          task: 'Nối mỗi món ăn với mô tả đúng',
          ask: 'Nối mỗi món ăn với lời giới thiệu phù hợp:',
          left: ['Pho', 'Sushi', 'Pizza', 'Tacos'],
          right: ['is an Italian food with cheese and tomato.', 'is a famous noodle soup from Viet Nam.', 'is a Mexican food with meat and vegetables.', 'is a Japanese dish with rice and fish.'],
          answer: [1, 3, 0, 2],
          hint: 'Phở là món bún nước nổi tiếng của Việt Nam; sushi của Nhật (cơm và cá); pizza của Ý (phô mai, cà chua); tacos của Mexico.',
          explain: 'Pho is a famous noodle soup from Viet Nam. / Sushi is a Japanese dish with rice and fish. / Pizza is an Italian food with cheese and tomato. / Tacos is a Mexican food with meat and vegetables.',
          vi: 'Phở – Việt Nam; Sushi – Nhật Bản; Pizza – Ý; Tacos – Mexico.'
        },
    {
          id: 'a2-s15',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u7',
          title: 'Sẵn sàng gọi món',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Nhân viên phục vụ',
            avatar: '🧑‍🍳',
            line: 'Are you ready to order?'
          },
          say: {
            text: 'Yes, I’ll have the chicken curry with rice, please.',
            vi: 'Vâng, cho tôi món cà ri gà ăn kèm cơm nhé.',
            keywords: ['yes', 'have', 'chicken', 'curry', 'rice'],
            need: 0.55
          },
          ask: 'Người khách gọi món gì?',
          options: [
            {
              text: 'Cà ri gà ăn kèm cơm'
            },
            {
              text: 'Phở bò'
            },
            {
              text: 'Cá nướng và salad'
            },
            {
              text: 'Súp rau'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“I’ll have the chicken curry with rice” = cho tôi món cà ri gà với cơm. “I’ll have…” là cách gọi món lịch sự.',
          explain: '“Yes, I’ll have the chicken curry with rice, please.” = Vâng, cho tôi món cà ri gà ăn kèm cơm nhé. “I’ll have…” dùng khi gọi món ở nhà hàng.',
          vi: 'Cà ri gà ăn kèm cơm.'
        },
    {
          id: 'a2-s16',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u7',
          title: 'Nhà hàng thế nào?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'How was the new restaurant?'
          },
          say: {
            text: 'The food was great, but the service was a bit slow.',
            vi: 'Đồ ăn rất ngon, nhưng phục vụ hơi chậm.',
            keywords: ['food', 'great', 'service', 'slow'],
            need: 0.55
          },
          ask: 'Người nói nhận xét gì về nhà hàng?',
          options: [
            {
              text: 'Đồ ăn ngon nhưng phục vụ hơi chậm'
            },
            {
              text: 'Đồ ăn dở và phục vụ nhanh'
            },
            {
              text: 'Cả đồ ăn và phục vụ đều tuyệt vời'
            },
            {
              text: 'Đồ ăn đắt và phục vụ tệ'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“The food was great, but the service was a bit slow” — đồ ăn tuyệt nhưng phục vụ hơi chậm. “A bit” = một chút, hơi.',
          explain: '“The food was great, but the service was a bit slow.” = Đồ ăn rất ngon, nhưng phục vụ hơi chậm. “But” nối hai ý tương phản; “a bit + tính từ” nghĩa là hơi…',
          vi: 'Đồ ăn ngon nhưng phục vụ hơi chậm.'
        },
    {
          id: 'a2-s17',
          skill: 'speak',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u7',
          title: 'Chỉ cần một ly nước',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Nhân viên phục vụ',
            avatar: '👨‍🍳',
            line: 'Would you like anything to drink?'
          },
          say: {
            text: 'Just a glass of water, please.',
            vi: 'Chỉ cần một ly nước thôi ạ.',
            keywords: ['just', 'glass', 'water'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu trả lời hoàn chỉnh:',
          chips: ['please', 'water', 'glass', 'Just', 'of', 'a'],
          order: [3, 5, 2, 4, 1, 0],
          sentence: 'Just a glass of water, please.',
          hint: '“a glass of water” = một ly nước; “Just…, please.” = chỉ cần… thôi ạ — cách trả lời ngắn gọn, lịch sự.',
          explain: '“Just a glass of water, please.” = Chỉ cần một ly nước thôi ạ. “Just” giúp câu trả lời nhẹ nhàng, không muốn gọi thêm đồ uống khác.',
          vi: 'Chỉ cần một ly nước thôi ạ.'
        },
    {
          id: 'a2-l20',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u8',
          title: 'Chị gái làm y tá',
          audio: {
            text: 'My sister works as a nurse at the city hospital. She often works at night.',
            rate: 0.86
          },
          ask: 'What does the speaker’s sister do?',
          askVi: 'Chị gái của người nói làm nghề gì?',
          options: [
            {
              text: 'A nurse'
            },
            {
              text: 'A doctor'
            },
            {
              text: 'A teacher'
            },
            {
              text: 'An engineer'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe cụm sau “works as a…”: “nurse” = y tá, làm ở bệnh viện thành phố.',
          explain: '“My sister works as a nurse at the city hospital. She often works at night.” = Chị gái mình làm y tá ở bệnh viện thành phố. Chị thường trực đêm.',
          vi: 'Y tá.'
        },
    {
          id: 'a2-l21',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u8',
          title: 'Cuộc họp sáng mai',
          audio: {
            text: 'The meeting will start at 9 a.m. in the big meeting room on the second floor.',
            rate: 0.86
          },
          ask: 'Where will the meeting take place?',
          askVi: 'Cuộc họp sẽ diễn ra ở đâu?',
          options: [
            {
              text: 'In the big meeting room on the second floor'
            },
            {
              text: 'In the small hall on the first floor'
            },
            {
              text: 'In the company canteen'
            },
            {
              text: 'Online on a video call'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe phần sau “in…”: “the big meeting room on the second floor” = phòng họp lớn ở tầng hai.',
          explain: '“The meeting will start at 9 a.m. in the big meeting room on the second floor.” = Cuộc họp sẽ bắt đầu lúc 9 giờ sáng tại phòng họp lớn trên tầng hai.',
          vi: 'Phòng họp lớn ở tầng hai.'
        },
    {
          id: 'a2-l22',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u8',
          title: 'Làm thêm giờ tối nay',
          audio: {
            text: 'I have to finish this report before Friday, so I will work late tonight.',
            rate: 0.86
          },
          ask: 'Why will the speaker work late tonight?',
          askVi: 'Vì sao tối nay người nói phải làm muộn?',
          options: [
            {
              text: 'To finish a report before Friday'
            },
            {
              text: 'To meet a friend for dinner'
            },
            {
              text: 'To go to the airport'
            },
            {
              text: 'To clean the office'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe mệnh đề nguyên nhân trước “so”: “finish this report before Friday” — hoàn thành báo cáo trước thứ Sáu.',
          explain: '“I have to finish this report before Friday, so I will work late tonight.” = Mình phải hoàn thành báo cáo này trước thứ Sáu nên tối nay sẽ làm muộn. “Have to + V” diễn tả nghĩa vụ.',
          vi: 'Để hoàn thành báo cáo trước thứ Sáu.'
        },
    {
          id: 'a2-l23',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u8',
          title: 'Làm ở ngân hàng năm năm',
          audio: {
            text: 'She has worked at this bank for five years.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['years', 'at', 'worked', 'She', 'this', 'has', 'bank', 'five', 'for'],
          order: [3, 5, 2, 1, 4, 6, 8, 7, 0],
          sentence: 'She has worked at this bank for five years.',
          hint: 'Hiện tại hoàn thành: She + has + worked; “for + khoảng thời gian” (for five years).',
          explain: '“She has worked at this bank for five years.” = Cô ấy đã làm việc ở ngân hàng này được năm năm.',
          vi: 'Cô ấy đã làm việc ở ngân hàng này được năm năm.'
        },
    {
          id: 'a2-r19',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u8',
          title: 'Công việc mới của Mai',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Linh',
            greet: 'Chào Linh,',
            lines: ['I have great news! I got a new job at a travel company in Ha Noi. I will start on Monday. My office is on the fifth floor of a building near Hoan Kiem Lake. I have to answer emails and help customers book tours. I am a little nervous, but I am also very excited.'],
            sign: '— Mai'
          },
          ask: 'What will Mai do at her new job?',
          askVi: 'Mai sẽ làm gì ở công việc mới?',
          options: [
            {
              text: 'Answer emails and help customers book tours'
            },
            {
              text: 'Teach English to children'
            },
            {
              text: 'Work as a nurse in a hospital'
            },
            {
              text: 'Drive a tour bus around the city'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm câu “I have to…”: “answer emails and help customers book tours” — trả lời email và giúp khách đặt tour.',
          explain: '“I have to answer emails and help customers book tours.” = Mình phải trả lời email và giúp khách hàng đặt tour. Mai bắt đầu công việc mới vào thứ Hai và vừa hồi hộp vừa háo hức.',
          vi: 'Trả lời email và giúp khách hàng đặt tour.'
        },
    {
          id: 'a2-r20',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u8',
          title: 'Hội thảo kỹ năng học tập',
          task: 'Đọc thông báo và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '📚 Thông báo',
            title: 'STUDY SKILLS WORKSHOP',
            lines: ['Do you want to get better marks?', 'Come to our free workshop in the school library this Saturday from 2 p.m. to 4 p.m.', 'You will learn how to take notes, plan your study time and remember new words.', 'Bring a notebook. Email Ms Hoa to join.']
          },
          ask: 'What will students learn at the workshop?',
          askVi: 'Học sinh sẽ học được gì ở hội thảo?',
          options: [
            {
              text: 'How to take notes, plan study time and remember new words'
            },
            {
              text: 'How to cook healthy meals'
            },
            {
              text: 'How to play chess and badminton'
            },
            {
              text: 'How to write a novel in English'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Tìm dòng “You will learn how to…”: “take notes, plan your study time and remember new words”.',
          explain: '“You will learn how to take notes, plan your study time and remember new words.” = Bạn sẽ học cách ghi chép, lên kế hoạch thời gian học và ghi nhớ từ mới. Hội thảo miễn phí tại thư viện trường, 2–4 giờ chiều thứ Bảy.',
          vi: 'Cách ghi chép, lên kế hoạch học tập và ghi nhớ từ mới.'
        },
    {
          id: 'a2-r21',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u8',
          title: 'Ứng tuyển việc làm thêm hè',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'I am applying for a summer job at a bookshop. I have to [0] my CV before Friday. If the manager [1] me, I will have an interview next week. I hope I will [2] the job.',
          bank: ['prepare', 'calls', 'get', 'write', 'call'],
          answers: [0, 1, 2],
          hint: '“prepare my CV” = chuẩn bị sơ yếu lý lịch; “the manager calls me” (chủ ngữ số ít thêm -s); “get the job” = nhận được việc.',
          explain: '“I am applying for a summer job at a bookshop. I have to prepare my CV before Friday. If the manager calls me, I will have an interview next week. I hope I will get the job.” = Mình đang ứng tuyển việc làm thêm hè ở hiệu sách. Mình phải chuẩn bị CV trước thứ Sáu. Nếu quản lý gọi, tuần sau mình sẽ phỏng vấn. Mong là mình sẽ nhận được việc.',
          vi: 'Chuẩn bị CV trước thứ Sáu; nếu được gọi sẽ phỏng vấn và hy vọng nhận được việc.'
        },
    {
          id: 'a2-r22',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u8',
          title: 'Anh trai học kỹ thuật',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'My brother is studying engineering at university. He has to [0] a lot of maths and physics. He usually [1] in the library after class. He wants to [2] an engineer after he graduates.',
          bank: ['study', 'stays', 'become', 'studies', 'stay'],
          answers: [0, 1, 2],
          hint: 'Sau “has to” dùng động từ nguyên mẫu “study”; “He usually” + động từ thêm -s: “stays”; “wants to become an engineer” = muốn trở thành kỹ sư.',
          explain: '“My brother is studying engineering at university. He has to study a lot of maths and physics. He usually stays in the library after class. He wants to become an engineer after he graduates.” = Anh trai mình đang học ngành kỹ thuật ở đại học. Anh phải học nhiều toán và vật lý. Sau giờ học anh thường ở thư viện. Anh muốn trở thành kỹ sư sau khi tốt nghiệp.',
          vi: 'Anh trai học kỹ thuật, phải học nhiều toán lý, thường ở thư viện và muốn thành kỹ sư.'
        },
    {
          id: 'a2-w24',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u8',
          title: 'Làm ở công ty từ năm 2020',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Tôi đã làm việc ở công ty này từ năm 2020.',
          chips: ['2020', 'worked', 'this', 'I', 'at', 'have', 'company', 'since'],
          order: [3, 5, 1, 4, 2, 6, 7, 0],
          sentence: 'I have worked at this company since 2020.',
          hint: 'Hiện tại hoàn thành với “since + mốc thời gian” (since 2020); cấu trúc: I + have + worked + at this company + since 2020.',
          explain: '“I have worked at this company since 2020.” = Tôi đã làm việc ở công ty này từ năm 2020. “Since” đi với mốc thời gian, còn “for” đi với khoảng thời gian.',
          vi: 'Tôi đã làm việc ở công ty này từ năm 2020.'
        },
    {
          id: 'a2-w25',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u8',
          title: 'Hoàn thành báo cáo trước thứ Sáu',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Cô ấy phải hoàn thành báo cáo trước thứ Sáu.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'She [0] to finish the report [1] Friday.',
          bank: ['has', 'before', 'have', 'after'],
          answers: [0, 1],
          hint: 'Chủ ngữ “She” đi với “has to + V” (phải làm gì); “before Friday” = trước thứ Sáu.',
          explain: '“She has to finish the report before Friday.” = Cô ấy phải hoàn thành báo cáo trước thứ Sáu. “Have to” chia theo chủ ngữ: she has to, they have to.',
          vi: 'Cô ấy phải hoàn thành báo cáo trước thứ Sáu.'
        },
    {
          id: 'a2-w26',
          skill: 'write',
          cefr: 'A2',
          kind: 'sort',
          topic: 'a2-u8',
          title: 'Công việc hay học tập?',
          task: 'Phân loại hoạt động theo môi trường',
          ask: 'Hoạt động này thuộc công việc hay học tập?',
          buckets: [
            {
              label: 'Công việc',
              emoji: '💼',
              sub: 'ở nơi làm việc'
            },
            {
              label: 'Học tập',
              emoji: '🎓',
              sub: 'ở trường, lớp, thư viện'
            }
          ],
          items: [
            {
              text: 'attend a meeting',
              bucket: 0
            },
            {
              text: 'take an exam',
              bucket: 1
            },
            {
              text: 'send emails to customers',
              bucket: 0
            },
            {
              text: 'hand in homework',
              bucket: 1
            },
            {
              text: 'work overtime',
              bucket: 0
            },
            {
              text: 'revise for a test',
              bucket: 1
            }
          ],
          hint: 'Công việc: attend a meeting (họp), send emails to customers, work overtime (làm thêm giờ). Học tập: take an exam (thi), hand in homework (nộp bài), revise for a test (ôn thi).',
          explain: 'Công việc: attend a meeting, send emails to customers, work overtime. Học tập: take an exam, hand in homework, revise for a test. “Revise for a test” = ôn bài để chuẩn bị kiểm tra.',
          vi: 'Công việc: họp, gửi email cho khách, làm thêm giờ. Học tập: thi, nộp bài tập, ôn thi.'
        },
    {
          id: 'a2-w27',
          skill: 'write',
          cefr: 'A2',
          kind: 'type',
          topic: 'a2-u8',
          title: 'Làm việc ở đây ba năm',
          task: 'Gõ dạng đúng của động từ trong ngoặc',
          cueVi: 'Cô ấy đã làm việc ở đây được ba năm.',
          ask: 'Gõ dạng đúng của động từ trong ngoặc:',
          prompt: 'She has ___ (work) here for three years.',
          accept: ['worked'],
          hint: 'Sau “has” dùng động từ phân từ hai (V3). “Work” là động từ có quy tắc nên thêm -ed: worked.',
          explain: '“She has worked here for three years.” = Cô ấy đã làm việc ở đây được ba năm. Thì hiện tại hoàn thành: have/has + V3; “work” → “worked”.',
          vi: 'Cô ấy đã làm việc ở đây được ba năm.'
        },
    {
          id: 'a2-w28',
          skill: 'write',
          cefr: 'A2',
          kind: 'match',
          topic: 'a2-u8',
          title: 'Nghề nghiệp và công việc',
          task: 'Nối mỗi nghề với mô tả công việc',
          ask: 'Nối mỗi nghề nghiệp với mô tả đúng:',
          left: ['A receptionist', 'A chef', 'A tour guide', 'An accountant'],
          right: ['cooks food in a restaurant.', 'answers the phone and welcomes visitors.', 'shows tourists around a city.', 'checks money and pays bills.'],
          answer: [1, 0, 2, 3],
          hint: 'Receptionist → trả lời điện thoại, đón khách; chef → nấu ăn; tour guide → dẫn khách du lịch; accountant → kiểm tra tiền và thanh toán hóa đơn.',
          explain: 'A receptionist answers the phone and welcomes visitors. / A chef cooks food in a restaurant. / A tour guide shows tourists around a city. / An accountant checks money and pays bills.',
          vi: 'Lễ tân: nghe điện thoại, đón khách. Đầu bếp: nấu ăn. Hướng dẫn viên: dẫn khách tham quan. Kế toán: kiểm tra tiền, thanh toán.'
        },
    {
          id: 'a2-s18',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u8',
          title: 'Phỏng vấn xin việc',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Người phỏng vấn',
            avatar: '🧑‍💼',
            line: 'Why do you want this job?'
          },
          say: {
            text: 'Because I enjoy working with people and I want to learn new skills.',
            vi: 'Vì tôi thích làm việc với mọi người và muốn học thêm những kỹ năng mới.',
            keywords: ['enjoy', 'working', 'people', 'learn', 'new', 'skills'],
            need: 0.55
          },
          ask: 'Vì sao ứng viên muốn công việc này?',
          options: [
            {
              text: 'Vì thích làm việc với mọi người và muốn học kỹ năng mới'
            },
            {
              text: 'Vì chỉ quan tâm đến mức lương cao'
            },
            {
              text: 'Vì muốn có nhiều thời gian rảnh hơn'
            },
            {
              text: 'Vì không muốn làm việc với ai'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: '“enjoy working with people” = thích làm việc với mọi người; “learn new skills” = học kỹ năng mới.',
          explain: '“Because I enjoy working with people and I want to learn new skills.” = Vì tôi thích làm việc với mọi người và muốn học thêm những kỹ năng mới. “Enjoy + V-ing” dùng để nói điều mình thích làm.',
          vi: 'Vì thích làm việc với mọi người và muốn học kỹ năng mới.'
        },
    {
          id: 'a2-s19',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u8',
          title: 'Chuẩn bị cho kỳ thi',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👦',
            line: 'How do you prepare for exams?'
          },
          say: {
            text: 'I usually make a study plan and review my notes every evening.',
            vi: 'Mình thường lập kế hoạch học tập và ôn lại ghi chép mỗi tối.',
            keywords: ['usually', 'make', 'study', 'plan', 'review', 'notes'],
            need: 0.55
          },
          ask: 'Người nói chuẩn bị cho kỳ thi như thế nào?',
          options: [
            {
              text: 'Lập kế hoạch học tập và ôn lại ghi chép mỗi tối'
            },
            {
              text: 'Học cả đêm ngay trước hôm thi'
            },
            {
              text: 'Chép bài của bạn rồi đi chơi'
            },
            {
              text: 'Chỉ nghe nhạc để thư giãn'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“make a study plan” = lập kế hoạch học tập; “review my notes every evening” = ôn lại ghi chép mỗi tối.',
          explain: '“I usually make a study plan and review my notes every evening.” = Mình thường lập kế hoạch học tập và ôn lại ghi chép mỗi tối. “Prepare for exams” = chuẩn bị cho kỳ thi.',
          vi: 'Lập kế hoạch học tập và ôn lại ghi chép mỗi tối.'
        },
    {
          id: 'a2-l24',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u9',
          title: 'Lời xin lỗi',
          audio: {
            text: 'I am really sorry I forgot your birthday. Let me buy you a coffee.',
            rate: 0.86
          },
          ask: 'Why is the speaker apologizing?',
          askVi: 'Vì sao người nói xin lỗi?',
          options: [
            {
              text: 'Because he forgot the listener’s birthday'
            },
            {
              text: 'Because he bought the wrong coffee'
            },
            {
              text: 'Because he was late for work'
            },
            {
              text: 'Because he lost the listener’s book'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe sau “sorry”: “I forgot your birthday” — mình đã quên sinh nhật bạn.',
          explain: '“I am really sorry I forgot your birthday. Let me buy you a coffee.” = Mình thật sự xin lỗi vì đã quên sinh nhật bạn. Để mình mua cho bạn một ly cà phê nhé. “Let me + V” dùng để đề nghị làm gì cho ai.',
          vi: 'Vì quên sinh nhật của bạn.'
        },
    {
          id: 'a2-l25',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u9',
          title: 'Động viên trước buổi thuyết trình',
          audio: {
            text: 'Don’t be nervous about the presentation. You have prepared very well and everyone will support you.',
            rate: 0.86
          },
          ask: 'How does the speaker try to help?',
          askVi: 'Người nói đang cố gắng giúp bạn mình như thế nào?',
          options: [
            {
              text: 'By encouraging her before the presentation'
            },
            {
              text: 'By blaming her for not preparing'
            },
            {
              text: 'By giving her more homework'
            },
            {
              text: 'By cancelling the presentation'
            }
          ],
          answer: 0,
          eliminate: 3,
          hint: '“Don’t be nervous” = đừng hồi hộp; “You have prepared very well” = bạn đã chuẩn bị rất tốt — lời động viên.',
          explain: '“Don’t be nervous about the presentation. You have prepared very well and everyone will support you.” = Đừng hồi hộp về buổi thuyết trình. Bạn đã chuẩn bị rất tốt và mọi người sẽ ủng hộ bạn. “Don’t + V” là câu mệnh lệnh dùng để trấn an.',
          vi: 'Động viên cô ấy trước buổi thuyết trình.'
        },
    {
          id: 'a2-l26',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u9',
          title: 'Mừng tin vui của bạn',
          audio: {
            text: 'I am so happy to hear your good news.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['news', 'happy', 'to', 'I', 'so', 'hear', 'am', 'good', 'your'],
          order: [3, 6, 4, 1, 2, 5, 8, 7, 0],
          sentence: 'I am so happy to hear your good news.',
          hint: '“be happy to + V” = vui khi làm gì; “hear your good news” = nghe tin vui của bạn.',
          explain: '“I am so happy to hear your good news.” = Mình rất vui khi nghe tin vui của bạn. “So” đứng trước tính từ để nhấn mạnh cảm xúc.',
          vi: 'Mình rất vui khi nghe tin vui của bạn.'
        },
    {
          id: 'a2-r23',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u9',
          title: 'Lời mời ăn tối sinh nhật',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Mai',
            greet: 'Chào Mai,',
            lines: ['I am having a small birthday dinner at my flat on Saturday at 7 p.m. I would really love you to come. My sister is making her famous chocolate cake. Could you let me know by Thursday? I am a bit worried that you are busy, but I hope you can make it.'],
            sign: '— Linh'
          },
          ask: 'What is Linh doing in the email?',
          askVi: 'Linh đang làm gì trong email?',
          options: [
            {
              text: 'Inviting Mai to her birthday dinner'
            },
            {
              text: 'Asking Mai to bake a cake for her'
            },
            {
              text: 'Cancelling the dinner because she is busy'
            },
            {
              text: 'Thanking Mai for a birthday present'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Câu đầu: “I am having a small birthday dinner… I would really love you to come.” — mời Mai đến bữa tối sinh nhật.',
          explain: '“I would really love you to come.” = Mình rất mong bạn đến. Linh mời Mai đến bữa tối sinh nhật nhỏ tại nhà vào thứ Bảy lúc 7 giờ tối. Cô ấy hơi lo Mai bận nhưng hy vọng Mai đến được.',
          vi: 'Mời Mai đến bữa tối sinh nhật của mình.'
        },
    {
          id: 'a2-r24',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u9',
          title: 'Nỗi nhớ bạn thân',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'When my best friend moved to another city, I felt very [0]. I missed her a lot. We now call each other every weekend, and talking to her makes me feel much [1]. I am happy that our friendship is still [2].',
          bank: ['sad', 'happier', 'strong', 'happy', 'sadder'],
          answers: [0, 1, 2],
          hint: 'Bạn thân chuyển đi nơi khác nên cảm thấy “sad” (buồn); gọi điện khiến mình thấy “happier” (vui hơn); tình bạn vẫn “strong” (bền chặt).',
          explain: '“When my best friend moved to another city, I felt very sad. I missed her a lot. We now call each other every weekend, and talking to her makes me feel much happier. I am happy that our friendship is still strong.” = Khi bạn thân chuyển đến thành phố khác, mình rất buồn và nhớ bạn. Giờ cuối tuần nào hai đứa cũng gọi cho nhau, nói chuyện với bạn khiến mình vui hơn nhiều. Mình vui vì tình bạn của chúng mình vẫn bền chặt.',
          vi: 'Buồn khi bạn thân chuyển đi; gọi điện cuối tuần làm mình vui hơn và tình bạn vẫn bền chặt.'
        },
    {
          id: 'a2-w29',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u9',
          title: 'Đừng lo lắng nhé',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Đừng lo lắng, mọi chuyện sẽ ổn thôi.',
          chips: ['fine', 'worry', 'everything', 'Don\'t', 'will', 'be'],
          order: [3, 1, 2, 4, 5, 0],
          sentence: 'Don\'t worry, everything will be fine.',
          hint: 'Câu mệnh lệnh phủ định: Don’t + V (worry). “Everything will be fine” = mọi chuyện sẽ ổn thôi.',
          explain: '“Don’t worry, everything will be fine.” = Đừng lo lắng, mọi chuyện sẽ ổn thôi. “Will + V” dùng để dự đoán tương lai; câu này thường dùng để an ủi, động viên.',
          vi: 'Đừng lo lắng, mọi chuyện sẽ ổn thôi.'
        },
    {
          id: 'a2-s20',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u9',
          title: 'Động viên bạn khi thi trượt',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn thân',
            avatar: '👦',
            line: 'I failed my English test. I feel terrible.'
          },
          say: {
            text: 'Don’t worry. You can try again next time.',
            vi: 'Đừng lo. Lần tới bạn có thể thử lại mà.',
            keywords: ['worry', 'try', 'again', 'next', 'time'],
            need: 0.55
          },
          ask: 'Người nói phản hồi bạn mình như thế nào?',
          options: [
            {
              text: 'Động viên bạn ấy thử lại lần sau'
            },
            {
              text: 'Cười nhạo bạn ấy'
            },
            {
              text: 'Đổ lỗi cho giáo viên'
            },
            {
              text: 'Nói rằng mình không quan tâm'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“Don’t worry” = đừng lo; “You can try again next time” = bạn có thể thử lại lần sau.',
          explain: '“Don’t worry. You can try again next time.” = Đừng lo. Lần tới bạn có thể thử lại mà. “Can + V” dùng để nói khả năng hoặc lời động viên.',
          vi: 'Đừng lo, lần tới bạn thử lại nhé.'
        },
    {
          id: 'a2-s21',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u9',
          title: 'Chúc mừng giải nhất',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'I got first prize in the singing contest!'
          },
          say: {
            text: 'That’s wonderful! I’m so proud of you.',
            vi: 'Tuyệt quá! Mình rất tự hào về bạn.',
            keywords: ['wonderful', 'proud', 'you'],
            need: 0.6
          },
          ask: 'Người nói cảm thấy thế nào?',
          options: [
            {
              text: 'Vui và tự hào về bạn mình'
            },
            {
              text: 'Buồn và thất vọng'
            },
            {
              text: 'Tức giận vì bạn thắng'
            },
            {
              text: 'Thấy chán nản, không quan tâm'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“wonderful” = tuyệt vời; “proud of you” = tự hào về bạn.',
          explain: '“That’s wonderful! I’m so proud of you.” = Tuyệt quá! Mình rất tự hào về bạn. “Be proud of somebody” là cụm cố định nghĩa là tự hào về ai.',
          vi: 'Vui và tự hào về bạn mình.'
        },
    {
          id: 'a2-s22',
          skill: 'speak',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u9',
          title: 'Không có gì đâu',
          task: 'Luyện nói theo mẫu rồi xếp các thẻ từ thành câu đúng',
          scene: {
            name: 'Bạn cùng bàn',
            avatar: '🧑',
            line: 'Thank you for helping me with my homework.'
          },
          say: {
            text: 'You\'re welcome. I\'m glad I could help.',
            vi: 'Không có gì đâu. Mình vui vì đã giúp được bạn.',
            keywords: ['welcome', 'glad', 'help'],
            need: 0.6
          },
          ask: 'Xếp các thẻ từ thành câu đáp lời cảm ơn hoàn chỉnh:',
          chips: ['glad', 'welcome', 'help', 'You\'re', 'could', 'I', 'I\'m'],
          order: [3, 1, 6, 0, 5, 4, 2],
          sentence: 'You\'re welcome. I\'m glad I could help.',
          hint: '“You’re welcome” = không có gì; “I’m glad I could help” = mình vui vì đã giúp được. “Could” là quá khứ của “can”.',
          explain: '“You’re welcome. I’m glad I could help.” = Không có gì đâu. Mình vui vì đã giúp được bạn. “You’re welcome” là cách đáp lời “Thank you” lịch sự nhất.',
          vi: 'Không có gì đâu. Mình vui vì đã giúp được bạn.'
        },
    {
          id: 'a2-l27',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u10',
          title: 'Kẹt xe ở trung tâm',
          audio: {
            text: 'There is too much traffic in the city centre, so we should use public transport more often.',
            rate: 0.86
          },
          ask: 'What should people do to reduce traffic?',
          askVi: 'Mọi người nên làm gì để giảm ùn tắc?',
          options: [
            {
              text: 'Use public transport more often'
            },
            {
              text: 'Drive cars into the city centre more'
            },
            {
              text: 'Build more roads in the city centre'
            },
            {
              text: 'Never visit the city centre again'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Nghe sau “so we should…”: “use public transport more often” — dùng phương tiện công cộng thường xuyên hơn.',
          explain: '“There is too much traffic in the city centre, so we should use public transport more often.” = Trung tâm thành phố có quá nhiều xe cộ nên chúng ta nên dùng phương tiện công cộng thường xuyên hơn. “Public transport” = xe buýt, tàu điện, tàu hỏa…',
          vi: 'Dùng phương tiện công cộng thường xuyên hơn.'
        },
    {
          id: 'a2-l28',
          skill: 'listen',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u10',
          title: 'Tiết kiệm điện',
          audio: {
            text: 'Remember to turn off the lights when you leave the room to save electricity.',
            rate: 0.86
          },
          ask: 'What should the listener do when leaving the room?',
          askVi: 'Người nghe nên làm gì khi rời khỏi phòng?',
          options: [
            {
              text: 'Turn off the lights'
            },
            {
              text: 'Open the windows'
            },
            {
              text: 'Turn on the fan'
            },
            {
              text: 'Leave the TV on'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Nghe sau “Remember to…”: “turn off the lights” — tắt đèn để tiết kiệm điện.',
          explain: '“Remember to turn off the lights when you leave the room to save electricity.” = Hãy nhớ tắt đèn khi rời khỏi phòng để tiết kiệm điện. “Turn off” = tắt; “turn on” = bật.',
          vi: 'Tắt đèn.'
        },
    {
          id: 'a2-l29',
          skill: 'listen',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u10',
          title: 'Trồng thêm cây xanh',
          audio: {
            text: 'We should plant more trees in our neighbourhood.',
            rate: 0.86
          },
          ask: 'Nghe rồi xếp các thẻ từ thành câu hoàn chỉnh:',
          chips: ['neighbourhood', 'more', 'plant', 'We', 'trees', 'in', 'should', 'our'],
          order: [3, 6, 2, 1, 4, 5, 7, 0],
          sentence: 'We should plant more trees in our neighbourhood.',
          hint: '“should + V” đưa lời khuyên; “plant more trees” = trồng thêm cây; “in our neighbourhood” = trong khu phố của chúng ta.',
          explain: '“We should plant more trees in our neighbourhood.” = Chúng ta nên trồng thêm cây xanh trong khu phố của mình. “Neighbourhood” là khu vực dân cư nơi mình sống.',
          vi: 'Chúng ta nên trồng thêm cây xanh trong khu phố của mình.'
        },
    {
          id: 'a2-r25',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u10',
          title: 'Chiến dịch thành phố xanh',
          task: 'Đọc thông báo và trả lời câu hỏi',
          passage: {
            type: 'notice',
            tag: '🌳 Chiến dịch',
            title: 'GREEN CITY CAMPAIGN',
            lines: ['Every Saturday morning, volunteers meet at the city park to collect rubbish.', 'Please bring gloves and a bottle of water.', 'We will separate plastic, paper and glass for recycling.', 'Everyone is welcome!']
          },
          ask: 'What will volunteers do on Saturday morning?',
          askVi: 'Các tình nguyện viên sẽ làm gì vào sáng thứ Bảy?',
          options: [
            {
              text: 'Collect rubbish at the park and separate it for recycling'
            },
            {
              text: 'Plant trees along the river'
            },
            {
              text: 'Sell plastic bottles at the park'
            },
            {
              text: 'Clean the windows of the city hall'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: 'Dòng đầu: “volunteers meet at the city park to collect rubbish”; dòng ba: “separate plastic, paper and glass for recycling”.',
          explain: '“Volunteers meet at the city park to collect rubbish. We will separate plastic, paper and glass for recycling.” = Tình nguyện viên gặp nhau ở công viên thành phố để nhặt rác. Chúng ta sẽ phân loại nhựa, giấy và thủy tinh để tái chế. “Rubbish” = rác; “recycling” = tái chế.',
          vi: 'Nhặt rác ở công viên và phân loại để tái chế.'
        },
    {
          id: 'a2-r26',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u10',
          title: 'Giao thông ở Hà Nội',
          task: 'Đọc đoạn văn và trả lời câu hỏi',
          passage: {
            type: 'note',
            tag: '📖 Đoạn văn',
            to: 'Chủ đề: Traffic in Ha Noi',
            greet: 'Traffic in Ha Noi',
            lines: ['Ha Noi has more than eight million people, and the number of cars and motorbikes is growing every year. This causes traffic jams and air pollution. The city is building a new metro line and more bus routes to encourage people to use public transport. If more people take the bus or metro, the air will be cleaner.'],
            sign: '— Báo Thiếu niên'
          },
          ask: 'What is the city doing to solve the traffic problem?',
          askVi: 'Thành phố đang làm gì để giải quyết vấn đề giao thông?',
          options: [
            {
              text: 'Building a new metro line and more bus routes'
            },
            {
              text: 'Banning all cars and motorbikes'
            },
            {
              text: 'Building more factories in the centre'
            },
            {
              text: 'Closing all schools in the city'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Tìm câu “The city is building…”: “a new metro line and more bus routes” — tuyến metro mới và thêm nhiều tuyến xe buýt.',
          explain: '“The city is building a new metro line and more bus routes to encourage people to use public transport.” = Thành phố đang xây tuyến metro mới và thêm nhiều tuyến xe buýt để khuyến khích người dân dùng phương tiện công cộng. Nếu nhiều người đi xe buýt hoặc metro hơn, không khí sẽ sạch hơn.',
          vi: 'Xây tuyến metro mới và thêm nhiều tuyến xe buýt.'
        },
    {
          id: 'a2-r27',
          skill: 'read',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u10',
          title: 'Dự án Clean and Green',
          task: 'Đọc email và trả lời câu hỏi',
          passage: {
            type: 'email',
            tag: '✉️ Email',
            to: 'Gửi: Nam',
            greet: 'Chào Nam,',
            lines: ['Our class is going to start a project called “Clean and Green”. We will grow vegetables in the school garden and use the money to buy more trees. We also want to put recycling bins in every classroom. Can you design a poster for the project?'],
            sign: '— Hoa'
          },
          ask: 'What does Hoa ask Nam to do?',
          askVi: 'Hoa nhờ Nam làm gì?',
          options: [
            {
              text: 'Design a poster for the project'
            },
            {
              text: 'Grow vegetables in the school garden'
            },
            {
              text: 'Buy more trees for the school'
            },
            {
              text: 'Empty the recycling bins every day'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: 'Câu hỏi cuối thư: “Can you design a poster for the project?” — thiết kế áp phích cho dự án.',
          explain: '“Can you design a poster for the project?” = Bạn có thể thiết kế một tấm áp phích cho dự án không? Lớp Hoa sẽ trồng rau trong vườn trường, lấy tiền mua thêm cây xanh và đặt thùng tái chế trong mỗi lớp học.',
          vi: 'Thiết kế áp phích cho dự án.'
        },
    {
          id: 'a2-r28',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u10',
          title: 'Thành phố xanh hơn',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'Our city is trying to become [0] greener place. People are encouraged to recycle plastic, paper and glass. Many families also ride bikes to work [1] reduce air pollution. I think these small actions can make a big [2].',
          bank: ['a', 'to', 'difference', 'the', 'for'],
          answers: [0, 1, 2],
          hint: '“a greener place” (một nơi xanh hơn); “to + V” chỉ mục đích (to reduce); “make a big difference” = tạo ra khác biệt lớn.',
          explain: '“Our city is trying to become a greener place. People are encouraged to recycle plastic, paper and glass. Many families also ride bikes to work to reduce air pollution. I think these small actions can make a big difference.” = Thành phố của chúng ta đang cố gắng trở thành một nơi xanh hơn. Mọi người được khuyến khích tái chế nhựa, giấy và thủy tinh. Nhiều gia đình còn đi xe đạp đi làm để giảm ô nhiễm không khí. Mình nghĩ những hành động nhỏ này có thể tạo ra khác biệt lớn.',
          vi: 'Thành phố đang xanh hơn nhờ tái chế và đi xe đạp; những hành động nhỏ tạo nên khác biệt lớn.'
        },
    {
          id: 'a2-r29',
          skill: 'read',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u10',
          title: 'Dòng sông ô nhiễm',
          task: 'Đọc đoạn văn và điền từ còn thiếu',
          sample: 'read',
          ask: 'Chọn từ đúng trong ngân từ để điền vào chỗ trống:',
          text: 'A lot of rubbish [0] thrown into the river every day. This makes the water dirty and kills fish. We [1] put rubbish in the bins and join clean-up days. If we all help, our river [2] be clean again.',
          bank: ['is', 'can', 'will', 'are', 'was'],
          answers: [0, 1, 2],
          hint: 'Câu bị động với chủ ngữ không đếm được “rubbish”: “is thrown”; “We can + V” = chúng ta có thể; “If we all help, our river will be clean again” (câu điều kiện loại 1).',
          explain: '“A lot of rubbish is thrown into the river every day. This makes the water dirty and kills fish. We can put rubbish in the bins and join clean-up days. If we all help, our river will be clean again.” = Rất nhiều rác bị ném xuống sông mỗi ngày. Điều này làm nước bẩn và cá chết. Chúng ta có thể bỏ rác vào thùng và tham gia các ngày dọn dẹp. Nếu tất cả cùng giúp, dòng sông của chúng ta sẽ sạch trở lại.',
          vi: 'Rác bị xả xuống sông làm nước bẩn; hãy bỏ rác đúng chỗ, dọn dẹp và sông sẽ sạch trở lại.'
        },
    {
          id: 'a2-w30',
          skill: 'write',
          cefr: 'A2',
          kind: 'builder',
          topic: 'a2-u10',
          title: 'Dùng túi vải bảo vệ môi trường',
          task: 'Xếp các thẻ từ thành câu tiếng Anh đúng',
          ask: 'Xếp các thẻ từ thành câu tiếng Anh hoàn chỉnh:',
          cueVi: 'Chúng ta nên dùng túi vải để bảo vệ môi trường.',
          chips: ['environment', 'cloth', 'use', 'We', 'bags', 'protect', 'should', 'the', 'to'],
          order: [3, 6, 2, 1, 4, 8, 5, 7, 0],
          sentence: 'We should use cloth bags to protect the environment.',
          hint: '“should + V” đưa lời khuyên; “to protect the environment” chỉ mục đích (để bảo vệ môi trường).',
          explain: '“We should use cloth bags to protect the environment.” = Chúng ta nên dùng túi vải để bảo vệ môi trường. “To + V” đứng sau hành động để nói mục đích.',
          vi: 'Chúng ta nên dùng túi vải để bảo vệ môi trường.'
        },
    {
          id: 'a2-w31',
          skill: 'write',
          cefr: 'A2',
          kind: 'cloze',
          topic: 'a2-u10',
          title: 'Đường phố quá nhiều xe',
          task: 'Chọn từ đúng để hoàn thành câu',
          cueVi: 'Có quá nhiều xe cộ trên đường nên không khí bị ô nhiễm.',
          ask: 'Chọn từ đúng để điền vào chỗ trống:',
          text: 'There is too [0] traffic on the road, so the air is [1].',
          bank: ['much', 'polluted', 'many', 'pollution'],
          answers: [0, 1],
          hint: '“traffic” là danh từ không đếm được nên dùng “too much”; sau “is” cần tính từ “polluted” (bị ô nhiễm).',
          explain: '“There is too much traffic on the road, so the air is polluted.” = Có quá nhiều xe cộ trên đường nên không khí bị ô nhiễm. “Too much + danh từ không đếm được”; “polluted” là tính từ, còn “pollution” là danh từ.',
          vi: 'Có quá nhiều xe cộ trên đường nên không khí bị ô nhiễm.'
        },
    {
          id: 'a2-w32',
          skill: 'write',
          cefr: 'A2',
          kind: 'sort',
          topic: 'a2-u10',
          title: 'Nên hay không nên làm vì môi trường?',
          task: 'Phân loại hành động theo tác động đến môi trường',
          ask: 'Hành động này nên làm hay không nên làm vì môi trường?',
          buckets: [
            {
              label: 'Nên làm',
              emoji: '🌱',
              sub: 'giúp môi trường sạch hơn'
            },
            {
              label: 'Không nên làm',
              emoji: '🚯',
              sub: 'gây ô nhiễm'
            }
          ],
          items: [
            {
              text: 'recycle paper and plastic',
              bucket: 0
            },
            {
              text: 'throw rubbish into the river',
              bucket: 1
            },
            {
              text: 'plant trees in the park',
              bucket: 0
            },
            {
              text: 'leave the tap running',
              bucket: 1
            },
            {
              text: 'use public transport',
              bucket: 0
            },
            {
              text: 'burn plastic bags',
              bucket: 1
            }
          ],
          hint: 'Tái chế giấy nhựa, trồng cây, đi phương tiện công cộng là nên làm. Ném rác xuống sông, để nước chảy tràn, đốt túi nilon gây ô nhiễm.',
          explain: 'Nên làm: recycle paper and plastic, plant trees in the park, use public transport. Không nên làm: throw rubbish into the river, leave the tap running, burn plastic bags. “Leave the tap running” = để vòi nước chảy liên tục gây lãng phí nước.',
          vi: 'Nên: tái chế, trồng cây, đi xe công cộng. Không nên: xả rác xuống sông, để nước chảy tràn, đốt túi nilon.'
        },
    {
          id: 'a2-s23',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u10',
          title: 'Bảo vệ môi trường thế nào?',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn nước ngoài',
            avatar: '🧑‍🦱',
            line: 'What should we do to protect the environment?'
          },
          say: {
            text: 'We should recycle more and use less plastic.',
            vi: 'Chúng ta nên tái chế nhiều hơn và dùng ít nhựa hơn.',
            keywords: ['should', 'recycle', 'more', 'use', 'less', 'plastic'],
            need: 0.55
          },
          ask: 'Người nói đề xuất làm gì?',
          options: [
            {
              text: 'Tái chế nhiều hơn và dùng ít nhựa hơn'
            },
            {
              text: 'Đốt rác nhiều hơn'
            },
            {
              text: 'Lái xe ô tô nhiều hơn'
            },
            {
              text: 'Dùng nhiều túi nilon hơn'
            }
          ],
          answer: 0,
          eliminate: 2,
          hint: '“recycle more” = tái chế nhiều hơn; “use less plastic” = dùng ít nhựa hơn.',
          explain: '“We should recycle more and use less plastic.” = Chúng ta nên tái chế nhiều hơn và dùng ít nhựa hơn. “Less + danh từ không đếm được” (less plastic) nghĩa là ít hơn.',
          vi: 'Tái chế nhiều hơn và dùng ít nhựa hơn.'
        },
    {
          id: 'a2-s24',
          skill: 'speak',
          cefr: 'A2',
          kind: 'mc',
          topic: 'a2-u10',
          title: 'Làm trường học xanh hơn',
          task: 'Luyện nói theo mẫu rồi chọn ý đúng',
          scene: {
            name: 'Bạn cùng lớp',
            avatar: '👧',
            line: 'How can we make our school greener?'
          },
          say: {
            text: 'We can plant trees and put recycling bins in every classroom.',
            vi: 'Chúng ta có thể trồng cây và đặt thùng tái chế trong mỗi lớp học.',
            keywords: ['plant', 'trees', 'put', 'recycling', 'bins', 'every', 'classroom'],
            need: 0.55
          },
          ask: 'Người nói gợi ý làm gì để trường xanh hơn?',
          options: [
            {
              text: 'Trồng cây và đặt thùng tái chế trong mỗi lớp học'
            },
            {
              text: 'Xây thêm bãi đỗ xe trong sân trường'
            },
            {
              text: 'Đóng cửa vườn trường'
            },
            {
              text: 'Mua thêm nhiều giấy hơn'
            }
          ],
          answer: 0,
          eliminate: 1,
          hint: '“plant trees” = trồng cây; “put recycling bins in every classroom” = đặt thùng tái chế trong mỗi lớp học.',
          explain: '“We can plant trees and put recycling bins in every classroom.” = Chúng ta có thể trồng cây và đặt thùng tái chế trong mỗi lớp học. “Can + V” dùng để đề xuất ý tưởng.',
          vi: 'Trồng cây và đặt thùng tái chế trong mỗi lớp học.'
        }
  ];

  /* 10 chủ đề cho mỗi trình độ A1/A2, 4 chủ đề B1 (dùng cho nhóm trong Phòng luyện tập). */
  const UNITS = {
    A1: [
      {
        id: 'a1-u1',
        label: 'Chào hỏi & Làm quen'
      },
      {
        id: 'a1-u2',
        label: 'Gia đình & Bạn bè'
      },
      {
        id: 'a1-u3',
        label: 'Nhà cửa & Đồ vật'
      },
      {
        id: 'a1-u4',
        label: 'Trường học & Học tập'
      },
      {
        id: 'a1-u5',
        label: 'Thức ăn & Đồ uống'
      },
      {
        id: 'a1-u6',
        label: 'Mua sắm & Giá cả'
      },
      {
        id: 'a1-u7',
        label: 'Thói quen hằng ngày'
      },
      {
        id: 'a1-u8',
        label: 'Thành phố & Đi lại'
      },
      {
        id: 'a1-u9',
        label: 'Sở thích & Thời tiết'
      },
      {
        id: 'a1-u10',
        label: 'Sức khỏe & Cơ thể'
      }
    ],
    A2: [
      {
        id: 'a2-u1',
        label: 'Kể chuyện quá khứ'
      },
      {
        id: 'a2-u2',
        label: 'Trải nghiệm & Thành tựu'
      },
      {
        id: 'a2-u3',
        label: 'Kế hoạch & Dự định'
      },
      {
        id: 'a2-u4',
        label: 'So sánh & Mô tả'
      },
      {
        id: 'a2-u5',
        label: 'Sức khỏe & Lời khuyên'
      },
      {
        id: 'a2-u6',
        label: 'Du lịch & Phương tiện'
      },
      {
        id: 'a2-u7',
        label: 'Ẩm thực & Nhà hàng'
      },
      {
        id: 'a2-u8',
        label: 'Công việc & Học tập'
      },
      {
        id: 'a2-u9',
        label: 'Giao tiếp & Cảm xúc'
      },
      {
        id: 'a2-u10',
        label: 'Thành phố & Môi trường'
      }
    ],
    B1: [
      {
        id: 'b1-u1',
        label: 'Giao tiếp & Đời sống'
      },
      {
        id: 'b1-u2',
        label: 'Học tập & Công việc'
      },
      {
        id: 'b1-u3',
        label: 'Du lịch & Trải nghiệm'
      },
      {
        id: 'b1-u4',
        label: 'Ngữ pháp nâng cao'
      }
    ]
  };

  /* Cấu hình bài thi tốt nghiệp: 20 câu ngẫu nhiên (5 câu mỗi kỹ năng), đạt từ 80%. */
  const GRAD_EXAM = {
    size: 20,
    perSkill: 5,
    passPercent: 80
  };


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
    BANK: BANK,
    UNITS: UNITS,
    GRAD_EXAM: GRAD_EXAM
  };
});
