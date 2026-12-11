/* ====================================
   Molop1 V3.0 - Lesson Data (Week 2)
   Chuẩn GDPT 2018: Toán Kết nối tri thức (Số 6-10) & TV Cánh Diều (o, ô, ơ, d, đ, e; dấu hỏi, nặng)
   Toán tư duy TIMO / IKMC / Kangaroo
   ==================================== */

export const week2Lessons = [
  /* ===== TUẦN 2 - NGÀY 1 (Thứ Hai) ===== */
  {
    week: 2, day: 1,
    dayName: 'Thứ Hai',
    title: 'Chặng 1: Vệ tinh Số 6 & 7',
    theme: 'Âm O, Ô, dấu hỏi & Số 6, 7 — Mức nâng cao',
    emoji: '🛰️',
    difficulty: 2,
    curriculumRef: 'Toán: Các số 6, 7 (KNTT). TV: Bài 4-5 Cánh Diều (o, ô, dấu hỏi)',
    basicMath: {
      title: 'Toán nâng cao: Số 6 và 7',
      instruction: 'Đếm và giải các bài toán về số 6 và 7 nhé!',
      questions: [
        { id: 'w2m1-1', text: 'Có 4 quả cam và 3 quả táo. Hỏi có tất cả bao nhiêu quả?', answer: 7, options: [5, 6, 7, 8] },
        { id: 'w2m1-2', text: 'Trên cành có 6 con chim, 2 con bay đi. Còn mấy con chim?', answer: 4, options: [3, 4, 5, 6] },
        { id: 'w2m1-3', text: 'Tìm số còn thiếu trên tia số: 4, 5, ?, 7', answer: 6, options: [5, 6, 7, 8] },
        { id: 'w2m1-4', text: '? + 2 = 7. Số cần điền là?', answer: 5, options: [4, 5, 6, 3] },
        { id: 'w2m1-5', text: 'Lan có 7 nhãn vở, Lan tặng Mai 1 nhãn. Lan còn mấy nhãn vở?', answer: 6, options: [5, 6, 7, 4] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm O, Ô & Dấu hỏi',
      instruction: 'Đọc đoạn văn và trả lời câu hỏi về âm o, ô, dấu hỏi nhé!',
      passage: {
        title: 'Bò ăn cỏ',
        text: 'Sáng sớm, chú bò ra đồng ăn cỏ non. Cỏ ở bờ đê rất xanh. Gần đó có cô cò trắng đang mò cá dưới ao. Bò và cò là đôi bạn nhỏ thân thiết.',
        wordCount: 34
      },
      questions: [
        { id: 'w2v1-1', text: 'Chú bò ăn gì ở bờ đê?', answer: 'Cỏ non', options: ['Lá khô', 'Cỏ non', 'Hoa cúc', 'Quả na'] },
        { id: 'w2v1-2', text: 'Tiếng nào trong bài có dấu hỏi?', answer: 'cỏ, nhỏ', options: ['bò, cò', 'cỏ, nhỏ', 'cô, ao', 'bờ, đê'] },
        { id: 'w2v1-3', text: 'Cô cò trắng làm gì dưới ao?', answer: 'Mò cá', options: ['Ngủ trưa', 'Mò cá', 'Ăn cỏ', 'Ca hát'] }
      ]
    },
    coding: {
      targetWord: 'cỏ',
      maze: [['c', ' ', ' '], [' ', 'ỏ', ' '], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình cho Astro nhặt chữ c → ỏ → đến đích 🌀 để ghép từ "cỏ"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🐄', '🌿', '🐦'],
      initial: [[0, -1, 2], [-1, 2, -1], [2, -1, 1]],
      solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]]
    },
    sudoku: {
      size: 4, symbols: ['🐄', '🌿', '🐦', '🐟'],
      initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [3, -1, 1, -1]],
      solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]]
    },
    memory: [
      { id: 1, type: 'text', val: '3+4', matchId: 2 },
      { id: 2, type: 'text', val: '7', matchId: 1 },
      { id: 3, type: 'text', val: '2+4', matchId: 4 },
      { id: 4, type: 'text', val: '6', matchId: 3 },
      { id: 5, type: 'text', val: 'cỏ', matchId: 6 },
      { id: 6, type: 'emoji', val: '🌿', matchId: 5 },
      { id: 7, type: 'text', val: 'bò', matchId: 8 },
      { id: 8, type: 'emoji', val: '🐄', matchId: 7 }
    ],
    supermarket: {
      budget: 24,
      rule: { exactItems: 3, exactBudget: true },
      instruction: 'Em có 24 xu. Hãy mua đúng 3 món đồ sao cho vừa hết 24 xu!',
      items: [
        { id: 'w2s1', name: 'Sữa tươi', emoji: '🥛', price: 8 },
        { id: 'w2s2', name: 'Bánh mì', emoji: '🥖', price: 6 },
        { id: 'w2s3', name: 'Táo đỏ', emoji: '🍎', price: 10 },
        { id: 'w2s4', name: 'Nước cam', emoji: '🧃', price: 7 },
        { id: 'w2s5', name: 'Kẹo dẻo', emoji: '🍬', price: 4 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Tìm số tiếp theo:', sequence: [2, 4, 6, '?'], answer: '8', options: ['7', '8', '9'], hint: 'Mỗi số tăng thêm 2' },
      { type: 'shape', text: 'Hình nào tiếp theo?', sequence: ['🐄', '🌿', '🐄', '🌿', '?'], answer: '🐄', options: ['🐄', '🌿', '🐦'], hint: 'Bò - Cỏ lặp lại' },
      { type: 'number', text: 'Đếm lùi: 7, 6, ?, 4', sequence: [7, 6, '?', 4], answer: '5', options: ['4', '5', '6'], hint: 'Giảm 1 đơn vị' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['⭐', '🌙', '🌙', '⭐', '🌙', '?'], answer: '🌙', options: ['⭐', '🌙', '☀️'], hint: '1 sao rồi 2 trăng' },
      { type: 'number', text: 'Điền số: 1, 3, 5, ?', sequence: [1, 3, 5, '?'], answer: '7', options: ['6', '7', '8'], hint: 'Dãy số lẻ tăng 2' }
    ],
    mathPuzzles: [
      { category: 'spatial', text: 'Đếm tất cả hình vuông trong lưới 2×2:', image: '🟦🟦\n🟦🟦', answer: '5', options: ['4', '5', '6'], explanation: 'Có 4 ô vuông nhỏ và 1 hình vuông lớn bao ngoài = 5 hình vuông' },
      { category: 'logic', text: 'Có 6 bạn xếp hàng dọc. An đứng thứ 2 từ đầu. An đứng thứ mấy từ cuối?', answer: '5', options: ['4', '5', '6'], explanation: '6 - 2 + 1 = 5 (An đứng thứ 5 từ cuối lên)' },
      { category: 'balance', text: '1 🍎 nặng bằng 2 🍓. Vậy 3 🍎 nặng bằng mấy 🍓?', answer: '6', options: ['4', '5', '6'], explanation: '2 + 2 + 2 = 6 quả dâu' },
      { category: 'reverse', text: 'Số nào cộng với 3 thì bằng 7?', answer: '4', options: ['3', '4', '5'], explanation: '4 + 3 = 7' },
      { category: 'word', text: 'Hộp có 7 viên bi, lấy ra 3 viên rồi bỏ thêm 2 viên. Hộp có mấy viên?', answer: '6', options: ['5', '6', '7'], explanation: '7 - 3 + 2 = 6 viên' }
    ],
    advanced: [
      { id: 'w2a1-1', text: 'Có 7 cái kẹo chia vào 2 đĩa sao cho đĩa đỏ nhiều hơn đĩa xanh 1 cái. Đĩa đỏ có mấy cái?', answer: '4', options: ['3', '4', '5'] },
      { id: 'w2a1-2', text: 'Hình nào khác nhóm?', image: '🐄 🐕 🐈 🍎', answer: '🍎', options: ['🐄', '🐕', '🐈', '🍎'] },
      { id: 'w2a1-3', text: 'Từ 1 đến 7 có bao nhiêu số lẻ?', answer: '4', options: ['3', '4', '5'] },
      { id: 'w2a1-4', text: 'Cần thêm mấy chấm để đủ 7 chấm nếu đang có 4 chấm?', answer: '3', options: ['2', '3', '4'] },
      { id: 'w2a1-5', text: 'An đứng giữa hàng có 7 bạn. Trước An có mấy bạn?', answer: '3', options: ['2', '3', '4'] }
    ],
    extraExercises: {
      review: [
        { text: '4 + 2 = ?', answer: '6', options: ['5', '6', '7'] },
        { text: '7 - 3 = ?', answer: '4', options: ['3', '4', '5'] }
      ],
      practice: [
        { text: '6 - ? = 2. Tìm ?', answer: '4', options: ['3', '4', '5'] },
        { text: 'Tiếng nào có âm ô?', answer: 'cô', options: ['cá', 'cô', 'cỏ'] }
      ],
      challenge: [
        { text: '6 quả cam và 1 quả lê. Thêm 0 quả nữa. Có tất cả?', answer: '7', options: ['6', '7', '8'] },
        { text: '⭐ + ⭐ + 1 = 7 (2 sao giống nhau). ⭐ = ?', answer: '3', options: ['2', '3', '4'] }
      ]
    }
  },

  /* ===== TUẦN 2 - NGÀY 2 (Thứ Ba) ===== */
  {
    week: 2, day: 2,
    dayName: 'Thứ Ba',
    title: 'Chặng 2: Dấu nặng & Số 8',
    theme: 'Dấu nặng (cọ, bọ) & Số 8 — Mức nâng cao',
    emoji: '☄️',
    difficulty: 2,
    curriculumRef: 'Toán: Số 8, đếm và tách số 8. TV: Bài 5 Cánh Diều (Dấu nặng)',
    basicMath: {
      title: 'Toán nâng cao: Số 8',
      instruction: 'Khám phá mọi phép tính với số 8 nhé!',
      questions: [
        { id: 'w2m2-1', text: 'Có 5 ngôi sao xanh và 3 ngôi sao vàng. Tổng cộng có mấy ngôi sao?', answer: 8, options: [7, 8, 9, 6] },
        { id: 'w2m2-2', text: '8 - 3 = ?', answer: 5, options: [4, 5, 6, 3] },
        { id: 'w2m2-3', text: '? + 4 = 8. Số ? là mấy?', answer: 4, options: [3, 4, 5, 2] },
        { id: 'w2m2-4', text: 'Có 8 cái bánh, bé ăn hết 2 cái. Còn lại mấy cái bánh?', answer: 6, options: [5, 6, 7, 4] },
        { id: 'w2m2-5', text: 'Số liền trước của 8 là số nào?', answer: 7, options: [6, 7, 9, 8] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Dấu nặng (cọ, bọ)',
      instruction: 'Đọc bài và tìm tiếng chứa dấu nặng nhé!',
      passage: {
        title: 'Cây cọ đầu ngõ',
        text: 'Đầu ngõ nhà bé có một cây cọ xòe tán tròn. Dưới gốc cọ có chú bọ rùa áo đỏ chấm đen. Mẹ bảo bọ rùa là bạn tốt vì hay bắt sâu giúp cây cọ xanh tươi.',
        wordCount: 38
      },
      questions: [
        { id: 'w2v2-1', text: 'Cây gì mọc ở đầu ngõ nhà bé?', answer: 'Cây cọ', options: ['Cây đa', 'Cây cọ', 'Cây na', 'Cây bàng'] },
        { id: 'w2v2-2', text: 'Vì sao bọ rùa là bạn tốt của cây cọ?', answer: 'Vì bọ rùa bắt sâu', options: ['Vì áo màu đỏ', 'Vì bọ rùa bắt sâu', 'Vì biết bay', 'Vì rất to'] },
        { id: 'w2v2-3', text: 'Tiếng nào mang dấu nặng?', answer: 'cọ, bọ', options: ['cỏ, nhỏ', 'cọ, bọ', 'bờ, đê', 'đỏ, xanh'] }
      ]
    },
    coding: {
      targetWord: 'cọ',
      maze: [['c', ' ', ' '], [' ', ' ', 'ọ'], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình Astro nhặt c → ọ → đến đích 🌀 để ghép từ "cọ"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🌴', '🐞', '🍂'],
      initial: [[-1, 1, 0], [0, -1, -1], [-1, 0, 2]],
      solution: [[2, 1, 0], [0, 2, 1], [1, 0, 2]]
    },
    sudoku: {
      size: 4, symbols: ['🌴', '🐞', '🍂', '🌼'],
      initial: [[3, -1, 1, -1], [-1, 0, -1, 2], [2, -1, -1, 1], [-1, 1, 2, -1]],
      solution: [[3, 2, 1, 0], [1, 0, 3, 2], [2, 3, 0, 1], [0, 1, 2, 3]]
    },
    memory: [
      { id: 1, type: 'text', val: '4+4', matchId: 2 },
      { id: 2, type: 'text', val: '8', matchId: 1 },
      { id: 3, type: 'text', val: '8-2', matchId: 4 },
      { id: 4, type: 'text', val: '6', matchId: 3 },
      { id: 5, type: 'text', val: 'bọ', matchId: 6 },
      { id: 6, type: 'emoji', val: '🐞', matchId: 5 },
      { id: 7, type: 'text', val: 'cọ', matchId: 8 },
      { id: 8, type: 'emoji', val: '🌴', matchId: 7 }
    ],
    supermarket: {
      budget: 25,
      rule: { minItems: 4 },
      instruction: 'Em có 25 xu. Hãy mua ít nhất 4 món đồ tặng lớp học!',
      items: [
        { id: 'w2s21', name: 'Bút chì', emoji: '✏️', price: 5 },
        { id: 'w2s22', name: 'Thước kẻ', emoji: '📏', price: 6 },
        { id: 'w2s23', name: 'Cục tẩy', emoji: '🧽', price: 3 },
        { id: 'w2s24', name: 'Vở tập tô', emoji: '📓', price: 8 },
        { id: 'w2s25', name: 'Nhãn vở', emoji: '🏷️', price: 4 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Tìm số tiếp theo:', sequence: [0, 2, 4, 6, '?'], answer: '8', options: ['7', '8', '9'], hint: 'Mỗi số tăng 2 (số chẵn)' },
      { type: 'shape', text: 'Hình tiếp theo?', sequence: ['🐞', '🌴', '🐞', '🌴', '?'], answer: '🐞', options: ['🐞', '🌴', '🌼'], hint: 'Bọ rùa - Cây cọ xen kẽ' },
      { type: 'number', text: 'Đếm lùi: 8, 6, 4, ?', sequence: [8, 6, 4, '?'], answer: '2', options: ['1', '2', '3'], hint: 'Mỗi bước giảm 2' },
      { type: 'shape', text: 'Hình nào tiếp theo?', sequence: ['🔺', '⭕', '⭕', '🔺', '⭕', '?'], answer: '⭕', options: ['🔺', '⭕', '🟦'], hint: '1 tam giác rồi 2 hình tròn' },
      { type: 'number', text: 'Dãy: 2, 5, 8, ?. Tăng thêm mấy?', sequence: [2, 5, 8], answer: 'Tăng 3', options: ['Tăng 2', 'Tăng 3', 'Tăng 4'], hint: '2 + 3 = 5, 5 + 3 = 8' }
    ],
    mathPuzzles: [
      { category: 'spatial', text: 'Một hình chữ nhật được chia đôi thành 2 hình vuông bằng nhau. Có tất cả mấy hình vuông nhỏ?', answer: '2', options: ['1', '2', '3'], explanation: 'Chia đôi được 2 hình vuông nhỏ' },
      { category: 'logic', text: 'Hàng dọc có 8 bạn. Hùng đứng thứ 3 từ đầu. Hùng đứng thứ mấy từ cuối?', answer: '6', options: ['5', '6', '7'], explanation: '8 - 3 + 1 = 6' },
      { category: 'balance', text: '2 quả lê nặng bằng 8 viên bi. Vậy 1 quả lê nặng bằng mấy viên bi?', answer: '4', options: ['3', '4', '5'], explanation: '4 + 4 = 8 → 1 quả lê = 4 viên bi' },
      { category: 'reverse', text: '8 - ? = 5. Tìm số ?', answer: '3', options: ['2', '3', '4'], explanation: '8 - 3 = 5' },
      { category: 'word', text: 'Mẹ hái 8 bông hoa cắm vào 2 lọ bằng nhau. Mỗi lọ có mấy bông?', answer: '4', options: ['3', '4', '5'], explanation: '4 + 4 = 8 bông' }
    ],
    advanced: [
      { id: 'w2a2-1', text: '8 cái kẹo, mỗi lần ăn 2 cái. Ăn mấy lần thì hết?', answer: '4', options: ['3', '4', '5'] },
      { id: 'w2a2-2', text: 'Số nào vừa lớn hơn 6 vừa bé hơn 8?', answer: '7', options: ['6', '7', '8'] },
      { id: 'w2a2-3', text: 'Tìm cặp số cộng lại bằng 8:', answer: '5 và 3', options: ['5 và 2', '5 và 3', '4 và 3'] },
      { id: 'w2a2-4', text: 'Có 8 chiếc dép giống nhau thì ghép được mấy đôi dép?', answer: '4', options: ['2', '4', '8'] },
      { id: 'w2a2-5', text: 'Dãy: 8, 7, 6, ?, 4. Số thiếu là?', answer: '5', options: ['3', '5', '6'] }
    ],
    extraExercises: {
      review: [
        { text: '5 + 3 = ?', answer: '8', options: ['7', '8', '9'] },
        { text: 'Từ nào viết đúng: bọ rùa hay bỏ rùa?', answer: 'bọ rùa', options: ['bọ rùa', 'bỏ rùa', 'bò rùa'] }
      ],
      practice: [
        { text: '? + 2 = 8', answer: '6', options: ['5', '6', '7'] },
        { text: '8 - 4 = ?', answer: '4', options: ['3', '4', '5'] }
      ],
      challenge: [
        { text: '4 + 4 = 6 + ?. Số ? là?', answer: '2', options: ['1', '2', '3'] },
        { text: 'Có 8 con vịt. Một nửa số vịt xuống ao. Còn mấy con trên bờ?', answer: '4', options: ['2', '4', '6'] }
      ]
    }
  },

  /* ===== TUẦN 2 - NGÀY 3 (Thứ Tư) ===== */
  {
    week: 2, day: 3,
    dayName: 'Thứ Tư',
    title: 'Chặng 3: Hành tinh Ơ, D & Số 9',
    theme: 'Âm Ơ, D & Số 9 — Mức nâng cao',
    emoji: '🌕',
    difficulty: 2,
    curriculumRef: 'Toán: Số 9 (KNTT). TV: Bài 6 Cánh Diều (ơ, d)',
    basicMath: {
      title: 'Toán nâng cao: Số 9',
      instruction: 'Luyện đếm và cộng trừ với số 9!',
      questions: [
        { id: 'w2m3-1', text: '6 + 3 = ?', answer: 9, options: [8, 9, 7, 10] },
        { id: 'w2m3-2', text: 'Có 9 quả bóng, cho bạn 4 quả. Còn mấy quả bóng?', answer: 5, options: [4, 5, 6, 3] },
        { id: 'w2m3-3', text: 'Số nào đứng ngay sau số 8?', answer: 9, options: [7, 8, 9, 10] },
        { id: 'w2m3-4', text: '? + 5 = 9. Tìm ?', answer: 4, options: [3, 4, 5, 6] },
        { id: 'w2m3-5', text: 'Bình có 9 cái kẹo, Bình ăn 3 cái. Bình còn mấy cái?', answer: 6, options: [5, 6, 7, 4] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm Ơ và D',
      instruction: 'Đọc truyện ngắn về chú dế nhỏ và trả lời nhé!',
      passage: {
        title: 'Chú dế mơ làm ca sĩ',
        text: 'Dưới đám cỏ xanh có chú dế nhỏ rất thích ca hát. Tối nào dế cũng gảy đàn và ngân nga bên bờ hồ. Tiếng hát của dế làm cả khu vườn vui rộn rã. Dế mơ lớn lên thành ca sĩ.',
        wordCount: 41
      },
      questions: [
        { id: 'w2v3-1', text: 'Chú dế thích làm gì nhất?', answer: 'Ca hát', options: ['Ngủ ngày', 'Ca hát', 'Bơi lội', 'Leo cây'] },
        { id: 'w2v3-2', text: 'Tiếng nào trong bài có âm d?', answer: 'dưới, dế', options: ['cỏ, bờ', 'dưới, dế', 'hồ, vui', 'ca, hát'] },
        { id: 'w2v3-3', text: 'Dế ước mơ trở thành ai?', answer: 'Ca sĩ', options: ['Bác sĩ', 'Ca sĩ', 'Phi công', 'Cô giáo'] }
      ]
    },
    coding: {
      targetWord: 'dế',
      maze: [[' ', 'd', ' '], [' ', ' ', 'ế'], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình cho Astro đi nhặt d → ế → đến 🌀 ghép chữ "dế"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🦗', '🎵', '🌿'],
      initial: [[0, -1, -1], [-1, -1, 2], [-1, 1, -1]],
      solution: [[0, 2, 1], [1, 0, 2], [2, 1, 0]]
    },
    sudoku: {
      size: 4, symbols: ['🦗', '🎵', '🌿', '🌙'],
      initial: [[1, -1, 3, -1], [-1, 0, -1, 2], [0, -1, 2, -1], [-1, 1, -1, 3]],
      solution: [[1, 2, 3, 0], [3, 0, 1, 2], [0, 3, 2, 1], [2, 1, 0, 3]]
    },
    memory: [
      { id: 1, type: 'text', val: '5+4', matchId: 2 },
      { id: 2, type: 'text', val: '9', matchId: 1 },
      { id: 3, type: 'text', val: '9-2', matchId: 4 },
      { id: 4, type: 'text', val: '7', matchId: 3 },
      { id: 5, type: 'text', val: 'dế', matchId: 6 },
      { id: 6, type: 'emoji', val: '🦗', matchId: 5 },
      { id: 7, type: 'text', val: 'cờ', matchId: 8 },
      { id: 8, type: 'emoji', val: '🚩', matchId: 7 }
    ],
    supermarket: {
      budget: 18,
      rule: { exactItems: 3 },
      instruction: 'Em có 18 xu. Mua đúng 3 món nhạc cụ cổ vũ chú dế nhé!',
      items: [
        { id: 'w2s31', name: 'Trống nhỏ', emoji: '🥁', price: 7 },
        { id: 'w2s32', name: 'Sáo trúc', emoji: '🪈', price: 5 },
        { id: 'w2s33', name: 'Chuông lắc', emoji: '🔔', price: 4 },
        { id: 'w2s34', name: 'Đàn nhỏ', emoji: '🎸', price: 9 },
        { id: 'w2s35', name: 'Kèn đồng', emoji: '🎺', price: 6 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Tìm số tiếp theo:', sequence: [1, 3, 5, 7, '?'], answer: '9', options: ['8', '9', '10'], hint: 'Cộng thêm 2 mỗi bước' },
      { type: 'shape', text: 'Hình tiếp theo?', sequence: ['🦗', '🎵', '🎵', '🦗', '🎵', '?'], answer: '🎵', options: ['🦗', '🎵', '🌿'], hint: '1 dế rồi 2 nốt nhạc' },
      { type: 'number', text: 'Điền số: 9, 7, 5, ?', sequence: [9, 7, 5, '?'], answer: '3', options: ['2', '3', '4'], hint: 'Giảm 2 mỗi bước' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['🟦', '🟨', '🟩', '🟦', '🟨', '?'], answer: '🟩', options: ['🟦', '🟨', '🟩'], hint: 'Xanh dương - Vàng - Xanh lá' },
      { type: 'number', text: 'Dãy: 3, 6, ?', sequence: [3, 6, '?'], answer: '9', options: ['7', '8', '9'], hint: 'Mỗi số tăng thêm 3' }
    ],
    mathPuzzles: [
      { category: 'spatial', text: 'Đếm số hình tam giác trong hình xếp kề:', image: '🔺🔺🔺', answer: '3', options: ['2', '3', '4'], explanation: 'Có 3 hình tam giác rời nhau' },
      { category: 'logic', text: 'Có 9 bạn xếp thành 1 hàng ngang. Đứng ở chính giữa hàng là bạn thứ mấy?', answer: '5', options: ['4', '5', '6'], explanation: '4 bạn bên trái + bạn giữa (thứ 5) + 4 bạn bên phải = 9' },
      { category: 'reverse', text: '? - 4 = 5. Tìm số ?', answer: '9', options: ['8', '9', '7'], explanation: '9 - 4 = 5' },
      { category: 'balance', text: '🐱 + 🐶 = 9. Biết 🐱 = 4. Vậy 🐶 = ?', answer: '5', options: ['4', '5', '6'], explanation: '4 + 5 = 9' },
      { category: 'word', text: 'Có 9 con cò trên đồng, 3 con bay lên trời, rồi 1 con quay lại. Lúc này có mấy con?', answer: '7', options: ['6', '7', '8'], explanation: '9 - 3 + 1 = 7 con' }
    ],
    advanced: [
      { id: 'w2a3-1', text: 'Số 9 tách thành 2 số khác 0 sao cho 1 số lớn hơn số kia đúng 1 đơn vị. Đó là 2 số nào?', answer: '4 và 5', options: ['3 và 6', '4 và 5', '2 và 7'] },
      { id: 'w2a3-2', text: 'Có 9 cây bút xếp vào 3 hộp như nhau. Mỗi hộp có mấy cây?', answer: '3', options: ['2', '3', '4'] },
      { id: 'w2a3-3', text: 'Điền số: 9 - 2 - 2 = ?', answer: '5', options: ['4', '5', '6'] },
      { id: 'w2a3-4', text: 'Trong 9 quả bóng có 4 bóng đỏ, 2 bóng xanh, còn lại bóng vàng. Có mấy bóng vàng?', answer: '3', options: ['2', '3', '4'] },
      { id: 'w2a3-5', text: 'Chữ cái nào có nét cong khép kín?', answer: 'o', options: ['d', 'o', 'c'] }
    ],
    extraExercises: {
      review: [
        { text: '7 + 2 = ?', answer: '9', options: ['8', '9', '10'] },
        { text: '9 - 5 = ?', answer: '4', options: ['3', '4', '5'] }
      ],
      practice: [
        { text: '3 + 3 + 3 = ?', answer: '9', options: ['6', '9', '8'] },
        { text: 'Từ nào có âm ơ?', answer: 'mơ', options: ['me', 'mơ', 'mo'] }
      ],
      challenge: [
        { text: 'Cây cao nhất có 9 lá, cây thấp hơn có ít hơn 3 lá. Cây thấp có mấy lá?', answer: '6', options: ['5', '6', '7'] },
        { text: '9 - ? = 1 + 2. Tìm ?', answer: '6', options: ['5', '6', '7'] }
      ]
    }
  },

  /* ===== TUẦN 2 - NGÀY 4 (Thứ Năm) ===== */
  {
    week: 2, day: 4,
    dayName: 'Thứ Năm',
    title: 'Chặng 4: Đảo Đ, E & Số 10',
    theme: 'Âm Đ, E & Số 10 tròn chục — Mức nâng cao',
    emoji: '🛸',
    difficulty: 2,
    curriculumRef: 'Toán: Số 10 & 0–10 (KNTT). TV: Bài 7 Cánh Diều (đ, e)',
    basicMath: {
      title: 'Toán nâng cao: Số 10',
      instruction: 'Chinh phục số 10 — số có 2 chữ số đầu tiên!',
      questions: [
        { id: 'w2m4-1', text: '5 + 5 = ?', answer: 10, options: [8, 9, 10, 7] },
        { id: 'w2m4-2', text: 'Bé có 10 cái kẹo, cho bạn 4 cái. Bé còn mấy cái?', answer: 6, options: [5, 6, 7, 4] },
        { id: 'w2m4-3', text: '? + 3 = 10. Số cần điền là?', answer: 7, options: [6, 7, 8, 5] },
        { id: 'w2m4-4', text: 'Một bàn tay có 5 ngón. Hai bàn tay có bao nhiêu ngón?', answer: 10, options: [8, 9, 10, 5] },
        { id: 'w2m4-5', text: '10 - 6 = ?', answer: 4, options: [3, 4, 5, 6] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm Đ và E',
      instruction: 'Đọc bài về chiếc đò nhỏ và chọn đáp án đúng nhé!',
      passage: {
        title: 'Đi đò qua sông',
        text: 'Sáng Chủ nhật, mẹ đưa bé đi đò qua sông thăm bà ngoại. Trên bờ sông có nhiều khóm tre xanh. Chú lái đò chèo rất êm. Bé thích thú nhìn đàn vịt bơi lội theo sau đò.',
        wordCount: 39
      },
      questions: [
        { id: 'w2v4-1', text: 'Mẹ đưa bé đi đâu bằng đò?', answer: 'Thăm bà ngoại', options: ['Đi siêu thị', 'Thăm bà ngoại', 'Đi sở thú', 'Đi công viên'] },
        { id: 'w2v4-2', text: 'Tiếng nào có âm đ?', answer: 'đò, đàn', options: ['sông, tre', 'đò, đàn', 'mẹ, bé', 'xanh, êm'] },
        { id: 'w2v4-3', text: 'Con vật nào bơi theo sau đò?', answer: 'Đàn vịt', options: ['Đàn cá', 'Đàn vịt', 'Chú bò', 'Chú mèo'] }
      ]
    },
    coding: {
      targetWord: 'đò',
      maze: [['đ', ' ', ' ', ' '], [' ', ' ', 'ò', ' '], [' ', ' ', ' ', ' '], [' ', ' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [3, 3],
      instruction: 'Mê cung 4×4! Astro nhặt đ → ò → đến đích 🌀 ghép từ "đò"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['⛵', '🦆', '🎋'],
      initial: [[-1, 1, -1], [1, -1, 0], [-1, 0, -1]],
      solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]]
    },
    sudoku: {
      size: 4, symbols: ['⛵', '🦆', '🎋', '🌊'],
      initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [-1, 2, -1, 0]],
      solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]]
    },
    memory: [
      { id: 1, type: 'text', val: '7+3', matchId: 2 },
      { id: 2, type: 'text', val: '10', matchId: 1 },
      { id: 3, type: 'text', val: '10-2', matchId: 4 },
      { id: 4, type: 'text', val: '8', matchId: 3 },
      { id: 5, type: 'text', val: 'đò', matchId: 6 },
      { id: 6, type: 'emoji', val: '⛵', matchId: 5 },
      { id: 7, type: 'text', val: 'vịt', matchId: 8 },
      { id: 8, type: 'emoji', val: '🦆', matchId: 7 }
    ],
    supermarket: {
      budget: 20,
      rule: { minChange: 4 },
      instruction: 'Em có 20 xu. Mua đồ đi dã ngoại sao cho còn dư ít nhất 4 xu!',
      items: [
        { id: 'w2s41', name: 'Nước suối', emoji: '💧', price: 4 },
        { id: 'w2s42', name: 'Bánh bao', emoji: '🥟', price: 6 },
        { id: 'w2s43', name: 'Mũ che nắng', emoji: '👒', price: 9 },
        { id: 'w2s44', name: 'Táo xanh', emoji: '🍏', price: 5 },
        { id: 'w2s45', name: 'Kính râm', emoji: '🕶️', price: 8 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Điền số còn thiếu:', sequence: [2, 4, 6, 8, '?'], answer: '10', options: ['9', '10', '12'], hint: 'Cộng thêm 2 mỗi lần' },
      { type: 'shape', text: 'Hình nào tiếp theo?', sequence: ['⛵', '🌊', '⛵', '🌊', '?'], answer: '⛵', options: ['⛵', '🌊', '🦆'], hint: 'Thuyền - Sóng lặp lại' },
      { type: 'number', text: 'Đếm ngược: 10, 8, 6, ?', sequence: [10, 8, 6, '?'], answer: '4', options: ['2', '4', '5'], hint: 'Mỗi lần trừ đi 2' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['🦆', '🦆', '🐟', '🦆', '🦆', '?'], answer: '🐟', options: ['🦆', '🐟', '⛵'], hint: '2 vịt rồi 1 cá' },
      { type: 'number', text: 'Dãy: 1, 2, 4, 7, ?. Tăng thêm lần lượt 1, 2, 3, ...', sequence: [1, 2, 4, 7, '?'], answer: '11', options: ['9', '10', '11'], hint: '7 + 4 = 11' }
    ],
    mathPuzzles: [
      { category: 'reverse', text: '10 - ? = 3. Tìm ?', answer: '7', options: ['6', '7', '8'], explanation: '10 - 7 = 3' },
      { category: 'logic', text: 'Có 10 bạn xếp hàng. Mai đứng thứ 4 từ đầu. Mai đứng thứ mấy từ cuối?', answer: '7', options: ['6', '7', '8'], explanation: '10 - 4 + 1 = 7' },
      { category: 'balance', text: '1 🎂 nặng bằng 5 🧁. Vậy 2 🎂 nặng bằng mấy 🧁?', answer: '10', options: ['8', '9', '10'], explanation: '5 + 5 = 10 bánh nhỏ' },
      { category: 'spatial', text: 'Đếm tổng số hình tam giác khi đặt 2 hình vuông tách rời?', image: '🟦 🟦', answer: '0', options: ['0', '2', '4'], explanation: 'Hình vuông không phải hình tam giác nên có 0 hình tam giác!' },
      { category: 'word', text: 'Bình có 10 viên bi, cho An 3 viên rồi lại được mẹ thưởng 2 viên. Bình có mấy viên?', answer: '9', options: ['8', '9', '10'], explanation: '10 - 3 + 2 = 9 viên' }
    ],
    advanced: [
      { id: 'w2a4-1', text: 'Có bao nhiêu cặp số (a, b) khác 0 mà a + b = 10 (a < b)?', answer: '4 cặp', options: ['3 cặp', '4 cặp', '5 cặp'] },
      { id: 'w2a4-2', text: 'Đội bóng có 10 bạn, chia đều thành 2 nhóm. Mỗi nhóm có mấy bạn?', answer: '5', options: ['4', '5', '6'] },
      { id: 'w2a4-3', text: 'Số lớn nhất có 1 chữ số cộng thêm 1 bằng mấy?', answer: '10', options: ['9', '10', '11'] },
      { id: 'w2a4-4', text: 'Từ 0 đến 10 có tất cả bao nhiêu số?', answer: '11', options: ['9', '10', '11'] },
      { id: 'w2a4-5', text: '10 - 1 - 2 - 3 = ?', answer: '4', options: ['3', '4', '5'] }
    ],
    extraExercises: {
      review: [
        { text: '6 + 4 = ?', answer: '10', options: ['9', '10', '8'] },
        { text: 'Từ nào bắt đầu bằng chữ đ?', answer: 'đò', options: ['dế', 'đò', 'cò'] }
      ],
      practice: [
        { text: '10 - ? = 5', answer: '5', options: ['4', '5', '6'] },
        { text: '8 + 2 = 10 vậy 10 - 8 = ?', answer: '2', options: ['1', '2', '3'] }
      ],
      challenge: [
        { text: 'An có 6 kẹo, Bình có 4 kẹo. An phải cho Bình mấy kẹo để 2 bạn bằng nhau?', answer: '1', options: ['1', '2', '3'] },
        { text: '🎁 + 🎁 = 10. Vậy 🎁 + 3 = ?', answer: '8', options: ['5', '7', '8'] }
      ]
    }
  },

  /* ===== TUẦN 2 - NGÀY 5 (Boss Fight) ===== */
  {
    week: 2, day: 5,
    dayName: 'Thứ Sáu',
    title: 'Chặng 5: Khủng long Sao Băng!',
    theme: '🛡️ Boss Fight - Tổng kết Tuần 2 (Số 6–10 & Âm o, ô, ơ, d, đ, e)',
    emoji: '🦖',
    difficulty: 3,
    curriculumRef: 'Ôn tập Tuần 2: Số 6–10, đếm hình, xếp hàng, âm o, ô, ơ, d, đ, e, dấu hỏi/nặng',
    isBossDay: true,
    bossEmoji: '🦖',
    bossName: 'Khủng long Sao Băng',
    bossFight: [
      { id: 'w2bf-1', text: '6 + 4 = ?', answer: '10', options: ['8', '9', '10', '7'] },
      { id: 'w2bf-2', text: '9 - ? = 4. Tìm ?', answer: '5', options: ['4', '5', '6', '3'] },
      { id: 'w2bf-3', text: 'Tiếng nào có dấu hỏi?', answer: 'cỏ', options: ['bọ', 'cỏ', 'cò', 'cô'] },
      { id: 'w2bf-4', text: 'Tiếng nào có dấu nặng?', answer: 'cọ', options: ['cỏ', 'cọ', 'dế', 'bò'] },
      { id: 'w2bf-5', text: 'Số liền trước của 10 là số nào?', answer: '9', options: ['8', '9', '10', '11'] },
      { id: 'w2bf-6', text: 'Có 7 bạn xếp hàng. An đứng thứ 3 từ đầu. An đứng thứ mấy từ cuối?', answer: '5', options: ['4', '5', '6', '3'] },
      { id: 'w2bf-7', text: 'Lưới vuông 2×2 có tất cả bao nhiêu hình vuông?', answer: '5', options: ['4', '5', '6', '8'] },
      { id: 'w2bf-8', text: 'Dãy số chẵn: 2, 4, 6, ?, 10', answer: '8', options: ['7', '8', '9', '5'] },
      { id: 'w2bf-9', text: 'Từ nào bắt đầu bằng âm đ?', answer: 'đò', options: ['dế', 'đò', 'bò', 'cò'] },
      { id: 'w2bf-10', text: 'An có 8 viên bi, cho Bình 2 viên. Hỏi lúc này An hơn Bình mấy viên nếu Bình ban đầu có 4 viên?', answer: '0', options: ['0', '1', '2', '4'] }
    ],
    basicMath: { title: 'Ôn tập số 6-10', instruction: 'Ôn tập số 6-10!', questions: [
      { id: 'w2m5-1', text: '7 + 3 = ?', answer: 10, options: [9, 10, 8] },
      { id: 'w2m5-2', text: '8 - 5 = ?', answer: 3, options: [2, 3, 4] }
    ]},
    basicVietnamese: { title: 'Ôn tập Tuần 2', instruction: 'Đọc và trả lời!',
      passage: { title: 'Khu vườn buổi sáng', text: 'Sáng sớm, cây cọ vươn lá đón nắng. Chú dế nhỏ ca hát bên khóm cỏ xanh.', wordCount: 17 },
      questions: [
        { id: 'w2v5-1', text: 'Ai ca hát bên khóm cỏ?', answer: 'Chú dế', options: ['Chú bò', 'Chú dế', 'Cô cò'] },
        { id: 'w2v5-2', text: 'Cây gì vươn lá đón nắng?', answer: 'Cây cọ', options: ['Cây cọ', 'Cây na', 'Cây đa'] }
      ]
    },
    coding: { targetWord: 'bò', maze: [['b', ' ', ' '], [' ', 'ò', ' '], [' ', ' ', '🌀']], startPos: [0, 0], goalPos: [2, 2], instruction: 'Ghép từ "bò"!' },
    sudoku3x3: { size: 3, symbols: ['🦖', '☄️', '🌟'], initial: [[0, -1, 2], [-1, 2, -1], [2, -1, 1]], solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]] },
    sudoku: { size: 4, symbols: ['🦖', '☄️', '🌟', '🪐'], initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [-1, 2, -1, 0]], solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]] },
    memory: [
      { id: 1, type: 'text', val: '6+4', matchId: 2 }, { id: 2, type: 'text', val: '10', matchId: 1 },
      { id: 3, type: 'text', val: '9-1', matchId: 4 }, { id: 4, type: 'text', val: '8', matchId: 3 },
      { id: 5, type: 'text', val: 'đò', matchId: 6 }, { id: 6, type: 'emoji', val: '⛵', matchId: 5 },
      { id: 7, type: 'text', val: 'dế', matchId: 8 }, { id: 8, type: 'emoji', val: '🦗', matchId: 7 }
    ],
    supermarket: { budget: 30, instruction: 'Mua quà mừng chiến thắng Tuần 2!', items: [
      { id: 'w2s51', name: 'Sách ảnh', emoji: '📘', price: 10 },
      { id: 'w2s52', name: 'Hộp bút', emoji: '🖍️', price: 12 },
      { id: 'w2s53', name: 'Sticker', emoji: '🌟', price: 5 }
    ]},
    patterns: [
      { type: 'number', text: '2, 4, 6, 8, ?', sequence: [2, 4, 6, 8, '?'], answer: '10', options: ['9', '10', '11'], hint: 'Cộng 2' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'Có 8 quả táo xếp thành 2 hàng đều nhau. Mỗi hàng có mấy quả?', answer: '4', options: ['3', '4', '5'], explanation: '4 + 4 = 8' }
    ],
    advanced: [
      { id: 'w2a5-1', text: 'Số lớn nhất từ 0 đến 10 là?', answer: '10', options: ['9', '10', '8'] }
    ],
    extraExercises: {
      review: [{ text: '8 + 2 = ?', answer: '10', options: ['9', '10', '8'] }],
      practice: [{ text: '9 - 4 = ?', answer: '5', options: ['4', '5', '6'] }],
      challenge: [{ text: '🍎+🍎=10 → 🍎=?', answer: '5', options: ['4', '5', '6'] }]
    }
  }
];
