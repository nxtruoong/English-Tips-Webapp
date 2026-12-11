// Beginner / lost-foundation starter kit content:
// 1) Essential IPA sounds Vietnamese learners commonly mix up
// 2) 8 survival sentence frames & core grammar patterns
// 3) 6-question no-pressure 5-minute warm-up quiz

export interface IpaItem {
  symbol: string;
  group: 'vowels' | 'diphthongs' | 'consonants';
  tip: string;
  examples: { word: string; ipa: string; meaning: string }[];
}

export interface SentenceFrame {
  id: string;
  title: string;
  formula: string;
  use: string;
  examples: { en: string; vi: string }[];
  prompt: string;
  placeholder: string;
}

export interface WarmupQuestion {
  id: string;
  skill: string;
  prompt: string;
  speakText?: string;
  options: string[];
  answer: number;
  explanation: string;
  vocab?: { word: string; meaning: string; example: string };
}

export const ipaGroupLabels: Record<IpaItem['group'], string> = {
  vowels: 'Nguyên âm đơn hay nhầm',
  diphthongs: 'Nguyên âm đôi cơ bản',
  consonants: 'Phụ âm người Việt hay đọc lệch',
};

export const ipaItems: IpaItem[] = [
  {
    symbol: '/iː/ vs /ɪ/',
    group: 'vowels',
    tip: '/iː/ kéo dài và căng miệng như cười; /ɪ/ ngắn, thả lỏng, gần như giữa “i” và “ê”.',
    examples: [
      { word: 'sheep', ipa: '/ʃiːp/', meaning: 'con cừu' },
      { word: 'ship', ipa: '/ʃɪp/', meaning: 'con tàu' },
    ],
  },
  {
    symbol: '/æ/ vs /e/',
    group: 'vowels',
    tip: '/æ/ mở miệng rộng theo chiều dọc (nửa “a” nửa “e”); /e/ gọn và mở miệng vừa.',
    examples: [
      { word: 'bad', ipa: '/bæd/', meaning: 'tệ, xấu' },
      { word: 'bed', ipa: '/bed/', meaning: 'cái giường' },
    ],
  },
  {
    symbol: '/uː/ vs /ʊ/',
    group: 'vowels',
    tip: '/uː/ chu môi và kéo dài; /ʊ/ rất ngắn, thả lỏng môi, hơi ngả sang “ư”.',
    examples: [
      { word: 'food', ipa: '/fuːd/', meaning: 'đồ ăn' },
      { word: 'good', ipa: '/ɡʊd/', meaning: 'tốt' },
    ],
  },
  {
    symbol: '/ɑː/ vs /ʌ/',
    group: 'vowels',
    tip: '/ɑː/ hạ hàm, kéo dài sâu trong họng; /ʌ/ ngắn, dứt khoát như “â” nhẹ.',
    examples: [
      { word: 'heart', ipa: '/hɑːt/', meaning: 'trái tim' },
      { word: 'hut', ipa: '/hʌt/', meaning: 'túp lều' },
    ],
  },
  {
    symbol: '/eɪ/',
    group: 'diphthongs',
    tip: 'Trượt liền từ /e/ sang /ɪ/, tránh đọc thành “ê” cứng.',
    examples: [
      { word: 'day', ipa: '/deɪ/', meaning: 'ngày' },
      { word: 'make', ipa: '/meɪk/', meaning: 'làm, tạo ra' },
    ],
  },
  {
    symbol: '/aɪ/',
    group: 'diphthongs',
    tip: 'Mở rõ âm /a/ rồi khép nhẹ lên /ɪ/.',
    examples: [
      { word: 'time', ipa: '/taɪm/', meaning: 'thời gian' },
      { word: 'try', ipa: '/traɪ/', meaning: 'thử, cố gắng' },
    ],
  },
  {
    symbol: '/əʊ/',
    group: 'diphthongs',
    tip: 'Bắt đầu thả lỏng ở /ə/ rồi tròn môi về /ʊ/, không đọc cứng như “ô”.',
    examples: [
      { word: 'goal', ipa: '/ɡəʊl/', meaning: 'mục tiêu' },
      { word: 'slow', ipa: '/sləʊ/', meaning: 'chậm' },
    ],
  },
  {
    symbol: '/aʊ/',
    group: 'diphthongs',
    tip: 'Mở rộng /a/ rồi chu môi gọn về /ʊ/.',
    examples: [
      { word: 'sound', ipa: '/saʊnd/', meaning: 'âm thanh' },
      { word: 'about', ipa: '/əˈbaʊt/', meaning: 'về (chủ đề)' },
    ],
  },
  {
    symbol: '/θ/',
    group: 'consonants',
    tip: 'Đặt nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi ra, cổ họng không rung (không đọc thành “th” Việt).',
    examples: [
      { word: 'think', ipa: '/θɪŋk/', meaning: 'suy nghĩ' },
      { word: 'thank', ipa: '/θæŋk/', meaning: 'cảm ơn' },
    ],
  },
  {
    symbol: '/ð/',
    group: 'consonants',
    tip: 'Đặt lưỡi giống /θ/ nhưng làm rung cổ họng.',
    examples: [
      { word: 'this', ipa: '/ðɪs/', meaning: 'cái này' },
      { word: 'they', ipa: '/ðeɪ/', meaning: 'họ' },
    ],
  },
  {
    symbol: '/ʃ/ vs /s/',
    group: 'consonants',
    tip: '/ʃ/ chu môi nhẹ, hơi dày như lúc ra hiệu im lặng “suỵt”; /s/ kéo khóe miệng, hơi mảnh.',
    examples: [
      { word: 'she', ipa: '/ʃiː/', meaning: 'cô ấy' },
      { word: 'see', ipa: '/siː/', meaning: 'nhìn thấy' },
    ],
  },
  {
    symbol: '/tʃ/ vs /dʒ/',
    group: 'consonants',
    tip: '/tʃ/ bật hơi mạnh không rung cổ họng; /dʒ/ giữ cùng khẩu hình nhưng rung cổ họng.',
    examples: [
      { word: 'check', ipa: '/tʃek/', meaning: 'kiểm tra' },
      { word: 'job', ipa: '/dʒɒb/', meaning: 'công việc' },
    ],
  },
  {
    symbol: '/p/ vs /b/',
    group: 'consonants',
    tip: '/p/ mím hai môi rồi bật luồng hơi rõ (đặt tay trước miệng thấy gió); /b/ rung cổ họng, ít hơi.',
    examples: [
      { word: 'plan', ipa: '/plæn/', meaning: 'kế hoạch' },
      { word: 'back', ipa: '/bæk/', meaning: 'quay lại' },
    ],
  },
  {
    symbol: '/s/ & /z/ cuối từ',
    group: 'consonants',
    tip: 'Đừng nuốt âm đuôi: giữ nhẹ tiếng xì ở cuối từ để phân biệt số nhiều và nghĩa câu.',
    examples: [
      { word: 'books', ipa: '/bʊks/', meaning: 'những cuốn sách' },
      { word: 'days', ipa: '/deɪz/', meaning: 'những ngày' },
    ],
  },
];

export const sentenceFrames: SentenceFrame[] = [
  {
    id: 'intro',
    title: '1. Giới thiệu bản thân & ngành học',
    formula: 'My name is [tên]. I am a [năm] student majoring in [ngành].',
    use: 'Dùng khi bắt đầu buổi nói, giới thiệu trong lớp hoặc tìm bạn học.',
    examples: [
      {
        en: 'My name is Nam. I am a second-year student majoring in Software Engineering.',
        vi: 'Mình tên Nam. Mình là sinh viên năm 2 ngành Kỹ thuật phần mềm.',
      },
      {
        en: 'I come from Dong Nai and I live in a dormitory near my university.',
        vi: 'Mình đến từ Đồng Nai và đang ở ký túc xá gần trường.',
      },
    ],
    prompt: 'Thử viết 1 câu giới thiệu tên và ngành học của bạn:',
    placeholder: 'My name is ... I am a student majoring in ...',
  },
  {
    id: 'routine',
    title: '2. Nói thói quen hằng ngày (Hiện tại đơn)',
    formula: 'I usually [động từ] + [tần suất / thời gian].',
    use: 'Kể lịch học, lịch tự học và sinh hoạt quen thuộc.',
    examples: [
      {
        en: 'I usually study English for 15 minutes before bed.',
        vi: 'Mình thường học tiếng Anh 15 phút trước khi ngủ.',
      },
      {
        en: 'On weekends, I review my flashcards and watch short videos.',
        vi: 'Cuối tuần, mình ôn thẻ từ vựng và xem video ngắn.',
      },
    ],
    prompt: 'Thử viết 1 câu về thói quen mỗi ngày của bạn:',
    placeholder: 'I usually ... every day.',
  },
  {
    id: 'hobby',
    title: '3. Nói sở thích (like / enjoy + V-ing)',
    formula: 'In my free time, I like / enjoy + [V-ing] because it helps me [lợi ích].',
    use: 'Mở rộng câu trả lời ngắn thay vì chỉ nói “Yes” hoặc “No”.',
    examples: [
      {
        en: 'In my free time, I enjoy listening to podcasts because it helps me relax.',
        vi: 'Lúc rảnh, mình thích nghe podcast vì nó giúp mình thư giãn.',
      },
      {
        en: 'I like playing badminton with my classmates after school.',
        vi: 'Mình thích chơi cầu lông với bạn cùng lớp sau giờ học.',
      },
    ],
    prompt: 'Thử viết 1 câu về việc bạn thích làm lúc rảnh:',
    placeholder: 'In my free time, I enjoy ... because ...',
  },
  {
    id: 'past',
    title: '4. Kể việc đã làm (Quá khứ đơn)',
    formula: 'Yesterday / Last week, I [V-ed / V2] + [chi tiết].',
    use: 'Thuật lại một buổi học, chuyến đi hoặc kỷ niệm đơn giản.',
    examples: [
      {
        en: 'Yesterday, I learned five new words and practiced pronunciation.',
        vi: 'Hôm qua mình đã học 5 từ mới và luyện phát âm.',
      },
      {
        en: 'Last week, we worked together on a small group project.',
        vi: 'Tuần trước tụi mình làm chung một đồ án nhóm nhỏ.',
      },
    ],
    prompt: 'Thử viết 1 câu kể việc bạn làm hôm qua:',
    placeholder: 'Yesterday, I ...',
  },
  {
    id: 'future',
    title: '5. Nói dự định sắp tới (be going to)',
    formula: 'I am going to [động từ nguyên mẫu] + [mục tiêu / thời gian].',
    use: 'Chia sẻ kế hoạch học tập hoặc mục tiêu nghề nghiệp.',
    examples: [
      {
        en: 'I am going to improve my speaking skills this semester.',
        vi: 'Học kỳ này mình dự định cải thiện kỹ năng nói.',
      },
      {
        en: 'Next month, I am going to join an English club at school.',
        vi: 'Tháng sau mình định tham gia một câu lạc bộ tiếng Anh ở trường.',
      },
    ],
    prompt: 'Thử viết 1 mục tiêu tiếng Anh gần của bạn:',
    placeholder: 'This month, I am going to ...',
  },
  {
    id: 'ask-clarify',
    title: '6. Câu “cứu nguy” khi nghe chưa kịp',
    formula: 'Sorry, could you repeat that slowly? / What does [từ] mean?',
    use: 'Giúp bạn tiếp tục hội thoại tự nhiên thay vì im lặng khi bí từ.',
    examples: [
      {
        en: 'Sorry, could you repeat that a little more slowly, please?',
        vi: 'Xin lỗi, bạn nhắc lại chậm hơn một chút được không?',
      },
      {
        en: 'Wait a second, let me think how to say it in English.',
        vi: 'Đợi một chút, để mình nghĩ cách diễn đạt bằng tiếng Anh.',
      },
    ],
    prompt: 'Thử viết 1 câu nhờ ai đó giải thích một từ mới:',
    placeholder: 'Excuse me, what does ... mean?',
  },
  {
    id: 'reason',
    title: '7. Nêu lý do và kết quả (because / so)',
    formula: '[Ý chính] + because + [lý do]. / [Nguyên nhân], so + [kết quả].',
    use: 'Nối 2 câu đơn thành câu rõ ràng hơn trong cả Nói và Viết.',
    examples: [
      {
        en: 'I study 10 minutes a day because my schedule is quite busy.',
        vi: 'Mình học 10 phút mỗi ngày vì lịch học khá bận.',
      },
      {
        en: 'I used to forget new words, so now I review flashcards daily.',
        vi: 'Trước đây mình hay quên từ mới, nên giờ mình ôn flashcard mỗi ngày.',
      },
    ],
    prompt: 'Thử nối 1 ý với lý do bằng because hoặc so:',
    placeholder: 'I want to learn English because ...',
  },
  {
    id: 'compare',
    title: '8. So sánh đơn giản (more … than / better than)',
    formula: 'A is [tính từ ngắn + -er / more + tính từ dài] than B.',
    use: 'Dùng khi nhận xét hai thói quen, hai công cụ hoặc xu hướng đơn giản.',
    examples: [
      {
        en: 'Studying a little every day is better than cramming once a month.',
        vi: 'Học mỗi ngày một ít tốt hơn là học dồn một lần mỗi tháng.',
      },
      {
        en: 'Listening at 0.75x speed is easier for beginners than normal speed.',
        vi: 'Nghe ở tốc độ 0.75x dễ hơn cho người mới so với tốc độ thường.',
      },
    ],
    prompt: 'Thử viết 1 câu so sánh hai cách học hoặc hai môn học:',
    placeholder: '... is easier than ...',
  },
];

export const warmupQuestions: WarmupQuestion[] = [
  {
    id: 'w1',
    skill: 'Giao tiếp cơ bản',
    prompt: 'Khi nghe người khác nói quá nhanh và bạn chưa kịp hiểu, câu nào lịch sự và tự nhiên nhất?',
    options: ['Stop talking now.', 'Could you repeat that slowly, please?', 'I am very fast.'],
    answer: 1,
    explanation:
      '“Could you repeat that slowly, please?” là mẫu câu lịch sự, dễ nhớ để nhờ người nói lặp lại chậm hơn.',
    vocab: {
      word: 'repeat',
      meaning: '/rɪˈpiːt/ — nhắc lại, lặp lại',
      example: 'Could you repeat that slowly, please?',
    },
  },
  {
    id: 'w2',
    skill: 'Ngữ pháp nền tảng',
    prompt: 'Chọn câu đúng để nói về thói quen hằng ngày:',
    options: [
      'I am study English every morning.',
      'I study English every morning.',
      'I studying English every morning.',
    ],
    answer: 1,
    explanation:
      'Thì Hiện tại đơn với chủ ngữ “I” dùng trực tiếp động từ nguyên mẫu (I study), không kèm “am”.',
    vocab: {
      word: 'habit',
      meaning: '/ˈhæb.ɪt/ — thói quen',
      example: 'Studying ten minutes a day is a good habit.',
    },
  },
  {
    id: 'w3',
    skill: 'Nghe nhận diện từ',
    prompt: 'Bấm nút nghe bên dưới và chọn đúng từ bạn nghe được:',
    speakText: 'schedule',
    options: ['schedule (lịch trình)', 'school (trường học)', 'student (sinh viên)'],
    answer: 0,
    explanation:
      'Từ được đọc là “schedule” (/ˈʃedʒ.uːl/ hoặc /ˈskedʒ.uːl/) — nghĩa là lịch trình, thời khóa biểu.',
    vocab: {
      word: 'schedule',
      meaning: '/ˈʃedʒ.uːl/ — lịch trình, thời khóa biểu',
      example: 'My class schedule starts at 7:30 a.m.',
    },
  },
  {
    id: 'w4',
    skill: 'Đọc câu ngắn',
    prompt: 'Đọc câu: “Linh practices speaking for ten minutes after dinner.” — Linh luyện nói khi nào?',
    options: ['Trước bữa sáng', 'Sau bữa tối', 'Chỉ vào cuối tuần'],
    answer: 1,
    explanation:
      '“after dinner” nghĩa là sau bữa tối; “for ten minutes” là khoảng thời gian luyện (10 phút).',
    vocab: {
      word: 'practice',
      meaning: '/ˈpræk.tɪs/ — luyện tập',
      example: 'Linh practices speaking for ten minutes after dinner.',
    },
  },
  {
    id: 'w5',
    skill: 'Nối ý cơ bản',
    prompt: 'Điền từ nối phù hợp: “I review five cards a day ___ I want to remember new words.”',
    options: ['because', 'but', 'or'],
    answer: 0,
    explanation: '“because” dùng để giải thích lý do (vì mình muốn nhớ từ mới).',
    vocab: {
      word: 'review',
      meaning: '/rɪˈvjuː/ — ôn lại',
      example: 'I review five cards a day to remember new words.',
    },
  },
  {
    id: 'w6',
    skill: 'Phát âm cặp âm',
    prompt: 'Cặp từ nào khác nhau ở nguyên âm dài /iː/ và nguyên âm ngắn /ɪ/?',
    options: ['sheep – ship', 'day – time', 'think – thank'],
    answer: 0,
    explanation: '“sheep” đọc dài /ʃiːp/ (con cừu), còn “ship” đọc ngắn /ʃɪp/ (con tàu).',
    vocab: {
      word: 'pronounce',
      meaning: '/prəˈnaʊns/ — phát âm',
      example: 'Check how to pronounce sheep and ship clearly.',
    },
  },
];
