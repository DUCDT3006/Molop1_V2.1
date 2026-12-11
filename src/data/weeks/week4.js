/* ====================================
   Molop1 V3.0 - Lesson Data (Week 4)
   Chuẩn GDPT 2018: Toán KNTT (Tách-Gộp số "Mấy và mấy", Cộng trừ PV10, Hình phẳng, Thứ trong tuần)
   TV Cánh Diều: gh, gi, k, kh, m, n, nh & quy tắc chính tả k/c, gh/g đi với e, ê, i
   Toán tư duy TIMO / IKMC / Kangaroo
   ==================================== */

export const week4Lessons = [
  /* ===== TUẦN 4 - NGÀY 1 (Thứ Hai) ===== */
  {
    week: 4, day: 1,
    dayName: 'Thứ Hai',
    title: 'Chặng 1: Tách – Gộp số & Chữ ghép GH',
    theme: 'Mấy và mấy (Tách–Gộp PV10) & Âm GH — Mức nâng cao',
    emoji: '🧩',
    difficulty: 2,
    curriculumRef: 'Toán: Mấy và mấy - Tách gộp số PV10 (KNTT). TV: Bài 16 Cánh Diều (gh đi với e, ê, i)',
    basicMath: {
      title: 'Tách và Gộp số (Mấy và mấy)',
      instruction: 'Điền số còn thiếu vào sơ đồ tách – gộp số nhé!',
      questions: [
        { id: 'w4m1-1', text: 'Gộp 4 và 5 được mấy?', answer: 9, options: [8, 9, 10, 7] },
        { id: 'w4m1-2', text: '8 gồm 3 và mấy?', answer: 5, options: [4, 5, 6, 3] },
        { id: 'w4m1-3', text: '10 gồm 7 và mấy?', answer: 3, options: [2, 3, 4, 5] },
        { id: 'w4m1-4', text: 'Có 9 cái bánh chia vào 2 đĩa: một đĩa có 5 cái, đĩa còn lại có mấy cái?', answer: 4, options: [3, 4, 5, 6] },
        { id: 'w4m1-5', text: 'Gộp 6 và 4 ta được số nào?', answer: 10, options: [8, 9, 10, 7] }
      ]
    },
    basicVietnamese: {
      title: 'Chính tả & Đọc hiểu: Âm ghép GH',
      instruction: 'Ghi nhớ quy tắc: "gh" chỉ đứng trước e, ê, i nhé!',
      passage: {
        title: 'Chiếc ghế gỗ nhà bé',
        text: 'Trong phòng khách nhà bé có bộ bàn ghế gỗ rất đẹp. Bố hay ngồi trên ghế đọc báo. Bé thì ngồi vào chiếc ghế nhỏ ghi chép bài học hằng ngày. Bé luôn giữ bàn ghế sạch sẽ.',
        wordCount: 40
      },
      questions: [
        { id: 'w4v1-1', text: 'Tiếng nào trong bài viết đúng quy tắc gh + ê/i?', answer: 'ghế, ghi', options: ['ghà, ghỗ', 'ghế, ghi', 'gế, gi', 'gho, ghô'] },
        { id: 'w4v1-2', text: 'Bé ngồi trên ghế nhỏ để làm gì?', answer: 'Ghi chép bài học', options: ['Xem tivi', 'Ghi chép bài học', 'Ngủ trưa', 'Ăn kẹo'] },
        { id: 'w4v1-3', text: 'Quy tắc chính tả đúng là:', answer: 'gh đi với e, ê, i', options: ['gh đi với a, o, ô', 'gh đi với e, ê, i', 'gh đi với u, ư', 'g đi với e, ê, i'] }
      ]
    },
    coding: {
      targetWord: 'ghế',
      maze: [['g', 'h', ' '], [' ', 'ế', ' '], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình cho Astro nhặt g → h → ế → đến đích 🌀 để ghép từ "ghế"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🪑', '📖', '✏️'],
      initial: [[0, -1, 2], [-1, 2, -1], [2, -1, 1]],
      solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]]
    },
    sudoku: {
      size: 4, symbols: ['🪑', '📖', '✏️', '🪴'],
      initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [3, -1, 1, -1]],
      solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]]
    },
    memory: [
      { id: 1, type: 'text', val: '10 = 6+?', matchId: 2 },
      { id: 2, type: 'text', val: '4', matchId: 1 },
      { id: 3, type: 'text', val: '9 = 4+?', matchId: 4 },
      { id: 4, type: 'text', val: '5', matchId: 3 },
      { id: 5, type: 'text', val: 'ghế', matchId: 6 },
      { id: 6, type: 'emoji', val: '🪑', matchId: 5 },
      { id: 7, type: 'text', val: 'sách', matchId: 8 },
      { id: 8, type: 'emoji', val: '📖', matchId: 7 }
    ],
    supermarket: {
      budget: 28,
      rule: { exactItems: 3 },
      instruction: 'Em có 28 xu. Mua đúng 3 món đồ dùng học tập để đặt trên bàn nhé!',
      items: [
        { id: 'w4s11', name: 'Đèn bàn', emoji: '🛋️', price: 10 },
        { id: 'w4s12', name: 'Hộp bút', emoji: '✏️', price: 8 },
        { id: 'w4s13', name: 'Quyển vở', emoji: '📓', price: 6 },
        { id: 'w4s14', name: 'Đồng hồ', emoji: '⏰', price: 9 },
        { id: 'w4s15', name: 'Gọt bút', emoji: '📐', price: 4 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Cặp tách của 10: (1, 9), (2, 8), (3, ?)', sequence: [9, 8, '?'], answer: '7', options: ['6', '7', '8'], hint: '3 + ? = 10' },
      { type: 'shape', text: 'Hình tiếp theo?', sequence: ['🪑', '📖', '🪑', '📖', '?'], answer: '🪑', options: ['🪑', '📖', '✏️'], hint: 'Ghế - Sách lặp lại' },
      { type: 'number', text: 'Điền số: 2, 4, 6, 8, ?', sequence: [2, 4, 6, 8, '?'], answer: '10', options: ['9', '10', '11'], hint: 'Cộng 2' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['🟦', '⭕', '🔺', '🟦', '⭕', '?'], answer: '🔺', options: ['🟦', '⭕', '🔺'], hint: 'Vuông - Tròn - Tam giác' },
      { type: 'number', text: 'Dãy: 10, 8, 6, 4, ?', sequence: [10, 8, 6, 4, '?'], answer: '2', options: ['0', '2', '3'], hint: 'Trừ 2' }
    ],
    mathPuzzles: [
      { category: 'balance', text: 'Cân thăng bằng: 1 🍉 = 3 🍎 và 1 🍎 = 2 🍋. Vậy 1 🍉 = mấy 🍋?', answer: '6', options: ['5', '6', '7'], explanation: '3 táo × 2 chanh = 6 chanh' },
      { category: 'reverse', text: 'Số 10 tách thành 2 số bằng nhau là mấy và mấy?', answer: '5 và 5', options: ['4 và 6', '5 và 5', '3 và 7'], explanation: '5 + 5 = 10' },
      { category: 'logic', text: 'Mỗi hộp đựng được tối đa 5 cái bánh. Để đựng 9 cái bánh cần ít nhất mấy hộp?', answer: '2', options: ['1', '2', '3'], explanation: '1 hộp đựng 5 cái, còn 4 cái bỏ vào hộp thứ 2 → cần 2 hộp' },
      { category: 'spatial', text: 'Hình vuông có mấy cạnh bằng nhau?', answer: '4 cạnh', options: ['3 cạnh', '4 cạnh', '2 cạnh'], explanation: 'Hình vuông có 4 cạnh dài bằng nhau' },
      { category: 'word', text: 'Tổ Một có 4 bạn nam và 5 bạn nữ. Tổ Một có tất cả mấy bạn?', answer: '9', options: ['8', '9', '10'], explanation: '4 + 5 = 9 bạn' }
    ],
    advanced: [
      { id: 'w4a1-1', text: 'Tách 8 thành tổng của 3 số khác 0 (1 + 2 + ?). Số ? là?', answer: '5', options: ['4', '5', '6'] },
      { id: 'w4a1-2', text: 'Nếu 🍎 + 🍌 = 10 và 🍎 - 🍌 = 2 thì 🍎 = ?', answer: '6', options: ['5', '6', '7'] },
      { id: 'w4a1-3', text: 'Từ nào viết SAI chính tả?', answer: 'gế gỗ', options: ['ghế gỗ', 'gế gỗ', 'con gà'] },
      { id: 'w4a1-4', text: 'Mẹ chia 7 quả cam vào 2 rổ sao cho rổ nào cũng có ít nhất 3 quả. Rổ nhiều hơn có mấy quả?', answer: '4', options: ['3', '4', '5'] },
      { id: 'w4a1-5', text: 'Số nào ghép với 0 để được chính nó?', answer: 'Mọi số (ví dụ 5 + 0 = 5)', options: ['Chỉ số 1', 'Chỉ số 10', 'Mọi số (ví dụ 5 + 0 = 5)'] }
    ],
    extraExercises: {
      review: [
        { text: '7 gồm 4 và mấy?', answer: '3', options: ['2', '3', '4'] },
        { text: 'Chọn từ viết đúng:', answer: 'ghi bài', options: ['gi bài', 'ghi bài', 'gì bài'] }
      ],
      practice: [
        { text: 'Gộp 3 và 6 được mấy?', answer: '9', options: ['8', '9', '10'] },
        { text: '10 gồm 8 và mấy?', answer: '2', options: ['1', '2', '3'] }
      ],
      challenge: [
        { text: 'Một sợi dây dài 9 cm cắt thành 2 đoạn, đoạn ngắn dài 4 cm. Đoạn dài hơn mấy cm so với đoạn ngắn?', answer: '1 cm', options: ['1 cm', '2 cm', '5 cm'] },
        { text: '🌟 + 🌟 + 2 = 10. Vậy 🌟 = ?', answer: '4', options: ['3', '4', '5'] }
      ]
    }
  },

  /* ===== TUẦN 4 - NGÀY 2 (Thứ Ba) ===== */
  {
    week: 4, day: 2,
    dayName: 'Thứ Ba',
    title: 'Chặng 2: Quy tắc K / C & Phép cộng PV10',
    theme: 'Âm GI, K (kẻ, kì) & Cộng không nhớ PV10 — Mức nâng cao',
    emoji: '📐',
    difficulty: 2,
    curriculumRef: 'Toán: Phép cộng trong phạm vi 10 (KNTT). TV: Bài 17 Cánh Diều (gi, k đi với e, ê, i)',
    basicMath: {
      title: 'Phép cộng trong phạm vi 10',
      instruction: 'Tính nhẩm nhanh các phép cộng đến 10 nhé!',
      questions: [
        { id: 'w4m2-1', text: '6 + 4 = ?', answer: 10, options: [8, 9, 10, 7] },
        { id: 'w4m2-2', text: '3 + 6 = ?', answer: 9, options: [8, 9, 10, 7] },
        { id: 'w4m2-3', text: 'Bé gấp được 5 chiếc thuyền giấy, anh gấp thêm 4 chiếc. Hai anh em có tất cả mấy chiếc?', answer: 9, options: [8, 9, 10, 7] },
        { id: 'w4m2-4', text: '4 + 4 + 2 = ?', answer: 10, options: [8, 9, 10, 7] },
        { id: 'w4m2-5', text: '2 + ? = 8 + 1. Tìm số ?', answer: 7, options: [6, 7, 8, 5] }
      ]
    },
    basicVietnamese: {
      title: 'Chính tả & Đọc hiểu: Âm GI và K',
      instruction: 'Nhớ mẹo: Chữ "k" luôn đi với e, ê, i nhé!',
      passage: {
        title: 'Chiếc giỏ quà kì diệu',
        text: 'Bà ngoại đan một chiếc giỏ mây thật xinh tặng bé. Trong giỏ có thước kẻ, bút chì màu và quyển vở kì thú. Bé cảm ơn bà rồi giữ gìn đồ dùng rất cẩn thận.',
        wordCount: 36
      },
      questions: [
        { id: 'w4v2-1', text: 'Từ nào tuân đúng quy tắc "k đi với e, ê, i"?', answer: 'kẻ, kì', options: ['ka, ko', 'kẻ, kì', 'ku, kô', 'cẻ, cì'] },
        { id: 'w4v2-2', text: 'Bà tặng bé chiếc giỏ làm bằng gì?', answer: 'Giỏ mây', options: ['Giỏ nhựa', 'Giỏ mây', 'Giỏ sắt', 'Giỏ giấy'] },
        { id: 'w4v2-3', text: 'Tiếng nào bắt đầu bằng âm gi?', answer: 'giỏ, giữ gìn', options: ['bà, tặng', 'giỏ, giữ gìn', 'thước, bút', 'màu, xinh'] }
      ]
    },
    coding: {
      targetWord: 'giỏ',
      maze: [['g', 'i', ' '], [' ', 'ỏ', ' '], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình cho Astro nhặt g → i → ỏ → đến đích 🌀 để ghép từ "giỏ"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🧺', '📏', '🖍️'],
      initial: [[-1, 1, 0], [0, -1, -1], [-1, 0, 2]],
      solution: [[2, 1, 0], [0, 2, 1], [1, 0, 2]]
    },
    sudoku: {
      size: 4, symbols: ['🧺', '📏', '🖍️', '📘'],
      initial: [[1, -1, 3, -1], [-1, 0, -1, 2], [0, -1, 2, -1], [-1, 1, -1, 3]],
      solution: [[1, 2, 3, 0], [3, 0, 1, 2], [0, 3, 2, 1], [2, 1, 0, 3]]
    },
    memory: [
      { id: 1, type: 'text', val: '3+7', matchId: 2 },
      { id: 2, type: 'text', val: '10', matchId: 1 },
      { id: 3, type: 'text', val: '4+5', matchId: 4 },
      { id: 4, type: 'text', val: '9', matchId: 3 },
      { id: 5, type: 'text', val: 'giỏ', matchId: 6 },
      { id: 6, type: 'emoji', val: '🧺', matchId: 5 },
      { id: 7, type: 'text', val: 'thước', matchId: 8 },
      { id: 8, type: 'emoji', val: '📏', matchId: 7 }
    ],
    supermarket: {
      budget: 25,
      rule: { minChange: 5 },
      instruction: 'Em có 25 xu. Mua quà vào giỏ sao cho còn dư ít nhất 5 xu!',
      items: [
        { id: 'w4s21', name: 'Thước kẻ', emoji: '📏', price: 5 },
        { id: 'w4s22', name: 'Bút màu', emoji: '🖍️', price: 9 },
        { id: 'w4s23', name: 'Sổ tay', emoji: '📒', price: 6 },
        { id: 'w4s24', name: 'Kéo nhỏ', emoji: '✂️', price: 7 },
        { id: 'w4s25', name: 'Nhãn dán', emoji: '⭐', price: 3 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Tìm số tiếp theo:', sequence: [1, 4, 7, '?'], answer: '10', options: ['8', '9', '10'], hint: 'Cộng thêm 3 mỗi bước' },
      { type: 'shape', text: 'Hình nào tiếp?', sequence: ['🧺', '📏', '📏', '🧺', '📏', '?'], answer: '📏', options: ['🧺', '📏', '🖍️'], hint: '1 giỏ rồi 2 thước' },
      { type: 'number', text: 'Dãy: 2, 3, 5, 8, ?. Tăng lần lượt +1, +2, +3', sequence: [2, 3, 5, 8], answer: 'Đúng quy luật', options: ['Đúng quy luật', 'Sai quy luật'], hint: '2+1=3, 3+2=5, 5+3=8' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['🟡', '🔵', '🔴', '🟡', '🔵', '?'], answer: '🔴', options: ['🟡', '🔵', '🔴'], hint: 'Vàng - Xanh - Đỏ' },
      { type: 'number', text: 'Điền số: 1, 5, 2, 6, 3, ?', sequence: [1, 5, 2, 6, 3, '?'], answer: '7', options: ['4', '6', '7'], hint: 'Cộng 4 rồi trừ 3' }
    ],
    mathPuzzles: [
      { category: 'spatial', text: 'Quan sát hình: Một hình vuông bị cắt bỏ 1 phần. Mảnh ghép nào bù vào để thành hình vuông nguyên vẹn?', image: '🟩🟩\n🟩❓', answer: '1 ô vuông 🟩', options: ['1 hình tròn ⭕', '1 ô vuông 🟩', '2 ô vuông 🟩🟩'], explanation: 'Lưới 2×2 đang có 3 ô nên thiếu đúng 1 ô vuông nữa' },
      { category: 'word', text: 'Có 2 giỏ cam, giỏ 1 có 4 quả, giỏ 2 có 6 quả. Muốn cả 2 giỏ có số cam bằng nhau thì chuyển từ giỏ 2 sang giỏ 1 mấy quả?', answer: '1', options: ['1', '2', '3'], explanation: 'Chuyển 1 quả thì cả hai giỏ đều có 5 quả' },
      { category: 'logic', text: 'Hôm nay là Thứ Ba. Ngày mai là thứ mấy?', answer: 'Thứ Tư', options: ['Thứ Hai', 'Thứ Tư', 'Thứ Năm'], explanation: 'Sau Thứ Ba là Thứ Tư' },
      { category: 'balance', text: '1 🖍️ + 1 📏 = 9 xu. Biết 1 📏 = 4 xu. Vậy 1 🖍️ = ?', answer: '5 xu', options: ['4 xu', '5 xu', '6 xu'], explanation: '9 - 4 = 5 xu' },
      { category: 'reverse', text: '? + 3 + 2 = 10. Tìm ?', answer: '5', options: ['4', '5', '6'], explanation: '3 + 2 = 5; 5 + 5 = 10' }
    ],
    advanced: [
      { id: 'w4a2-1', text: 'Chọn từ viết đúng chính tả:', answer: 'kính mến', options: ['cính mến', 'kính mến', 'kó khăn'] },
      { id: 'w4a2-2', text: 'Có bao nhiêu cách chọn 2 số khác nhau từ {2, 4, 6, 8} có tổng bằng 10?', answer: '2 cách', options: ['1 cách', '2 cách', '3 cách'] },
      { id: 'w4a2-3', text: 'Bạn Mai đi học từ thứ Hai đến thứ Sáu. Một tuần Mai đi học mấy ngày?', answer: '5 ngày', options: ['4 ngày', '5 ngày', '7 ngày'] },
      { id: 'w4a2-4', text: '5 + ? = 9 - 1. Tìm ?', answer: '3', options: ['2', '3', '4'] },
      { id: 'w4a2-5', text: 'Một con kiến bò 3 bước sang phải, rồi 2 bước sang phải tiếp. Kiến bò tất cả mấy bước?', answer: '5 bước', options: ['1 bước', '5 bước', '6 bước'] }
    ],
    extraExercises: {
      review: [
        { text: '5 + 5 = ?', answer: '10', options: ['9', '10', '8'] },
        { text: 'Chữ k đi với chữ nào dưới đây?', answer: 'e, ê, i', options: ['a, o, ô', 'e, ê, i', 'u, ư'] }
      ],
      practice: [
        { text: '4 + 6 = 7 + ?. Tìm ?', answer: '3', options: ['2', '3', '4'] },
        { text: 'Từ nào viết đúng?', answer: 'thước kẻ', options: ['thước cẻ', 'thước kẻ', 'thước ghẻ'] }
      ],
      challenge: [
        { text: 'Hôm qua là Thứ Năm. Hỏi ngày mai là Thứ mấy?', answer: 'Thứ Bảy', options: ['Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'] },
        { text: '2 + 3 + 5 = ?', answer: '10', options: ['9', '10', '11'] }
      ]
    }
  },

  /* ===== TUẦN 4 - NGÀY 3 (Thứ Tư) ===== */
  {
    week: 4, day: 3,
    dayName: 'Thứ Tư',
    title: 'Chặng 3: Hình phẳng & Âm KH, M',
    theme: 'Hình vuông, tròn, tam giác, chữ nhật & Âm KH, M — Mức nâng cao',
    emoji: '🔺',
    difficulty: 2,
    curriculumRef: 'Toán: Hình vuông, hình tròn, hình tam giác, hình chữ nhật (KNTT). TV: Bài 18 Cánh Diều (kh, m)',
    basicMath: {
      title: 'Nhận diện Hình phẳng & Phép trừ PV10',
      instruction: 'Nhận biết các hình phẳng và luyện trừ nhanh trong phạm vi 10!',
      questions: [
        { id: 'w4m3-1', text: 'Hình nào có 3 cạnh và 3 góc?', answer: 'Hình tam giác', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'] },
        { id: 'w4m3-2', text: 'Hình nào có 4 cạnh bằng nhau?', answer: 'Hình vuông', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác'] },
        { id: 'w4m3-3', text: '10 - 4 = ?', answer: 6, options: [5, 6, 7, 4] },
        { id: 'w4m3-4', text: '9 - 5 = ?', answer: 4, options: [3, 4, 5, 6] },
        { id: 'w4m3-5', text: 'Mặt đồng hồ treo tường hình tròn hay mặt quyển sách hình chữ nhật có góc vuông?', answer: 'Quyển sách hình chữ nhật', options: ['Mặt đồng hồ hình tròn', 'Quyển sách hình chữ nhật', 'Không có hình nào'] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm KH và M',
      instruction: 'Đọc đoạn văn về quả khế ngọt và trả lời câu hỏi nhé!',
      passage: {
        title: 'Cây khế sau nhà mẹ',
        text: 'Sau nhà có cây khế do mẹ trồng từ lâu. Mùa hè, cây khế ra hoa tím li ti rồi kết từng chùm quả chín vàng. Mẹ hái khế làm mứt thơm lừng mời cả nhà thưởng thức.',
        wordCount: 38
      },
      questions: [
        { id: 'w4v3-1', text: 'Cây khế sau nhà do ai trồng?', answer: 'Do mẹ trồng', options: ['Do bà trồng', 'Do mẹ trồng', 'Do bố trồng', 'Do bé trồng'] },
        { id: 'w4v3-2', text: 'Hoa khế có màu gì?', answer: 'Màu tím', options: ['Màu đỏ', 'Màu vàng', 'Màu tím', 'Màu trắng'] },
        { id: 'w4v3-3', text: 'Tiếng nào chứa âm kh?', answer: 'khế', options: ['hoa', 'khế', 'vàng', 'mẹ'] }
      ]
    },
    coding: {
      targetWord: 'khế',
      maze: [['k', 'h', ' ', ' '], [' ', 'ế', ' ', ' '], [' ', ' ', ' ', ' '], [' ', ' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [3, 3],
      instruction: 'Mê cung 4×4! Astro nhặt k → h → ế → đến 🌀 ghép từ "khế"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🔺', '🟦', '⭕'],
      initial: [[0, -1, -1], [-1, -1, 2], [-1, 1, -1]],
      solution: [[0, 2, 1], [1, 0, 2], [2, 1, 0]]
    },
    sudoku: {
      size: 4, symbols: ['🔺', '🟦', '⭕', '⭐'],
      initial: [[3, -1, 1, -1], [-1, 0, -1, 2], [2, -1, -1, 1], [-1, 1, 2, -1]],
      solution: [[3, 2, 1, 0], [1, 0, 3, 2], [2, 3, 0, 1], [0, 1, 2, 3]]
    },
    memory: [
      { id: 1, type: 'text', val: '10-4', matchId: 2 },
      { id: 2, type: 'text', val: '6', matchId: 1 },
      { id: 3, type: 'text', val: '9-6', matchId: 4 },
      { id: 4, type: 'text', val: '3', matchId: 3 },
      { id: 5, type: 'text', val: 'khế', matchId: 6 },
      { id: 6, type: 'emoji', val: '🍈', matchId: 5 },
      { id: 7, type: 'text', val: 'tam giác', matchId: 8 },
      { id: 8, type: 'emoji', val: '🔺', matchId: 7 }
    ],
    supermarket: {
      budget: 21,
      rule: { exactItems: 3, exactBudget: true },
      instruction: 'Em có 21 xu. Mua đúng 3 bộ xếp hình sao cho hết tròn 21 xu!',
      items: [
        { id: 'w4s31', name: 'Hình vuông', emoji: '🟦', price: 7 },
        { id: 'w4s32', name: 'Hình tam giác', emoji: '🔺', price: 6 },
        { id: 'w4s33', name: 'Hình tròn', emoji: '⭕', price: 8 },
        { id: 'w4s34', name: 'Ngôi sao', emoji: '⭐', price: 5 },
        { id: 'w4s35', name: 'Khối gỗ', emoji: '🪵', price: 9 }
      ]
    },
    patterns: [
      { type: 'shape', text: 'Hình nào tiếp theo?', sequence: ['🔺', '🟦', '⭕', '🔺', '🟦', '?'], answer: '⭕', options: ['🔺', '🟦', '⭕'], hint: 'Tam giác - Vuông - Tròn' },
      { type: 'number', text: 'Tìm số: 10, 7, 4, ?', sequence: [10, 7, 4, '?'], answer: '1', options: ['0', '1', '2'], hint: 'Trừ 3' },
      { type: 'shape', text: 'Tiếp theo?', sequence: ['🟦', '🟦', '🔺', '🟦', '🟦', '?'], answer: '🔺', options: ['🟦', '🔺', '⭕'], hint: '2 vuông rồi 1 tam giác' },
      { type: 'number', text: 'Dãy: 0, 2, 4, 6, 8, ?', sequence: [0, 2, 4, 6, 8, '?'], answer: '10', options: ['9', '10', '12'], hint: 'Cộng 2' },
      { type: 'number', text: 'Điền số: 9, 6, 3, ?', sequence: [9, 6, 3, '?'], answer: '0', options: ['0', '1', '2'], hint: 'Mỗi bước giảm 3' }
    ],
    mathPuzzles: [
      { category: 'spatial', text: 'Một chiếc bánh quy hình tròn được cắt thành 2 nửa bằng nhau. Mỗi nửa có dạng hình gì?', answer: 'Nửa hình tròn', options: ['Hình vuông', 'Nửa hình tròn', 'Hình chữ nhật'], explanation: 'Cắt đôi hình tròn được 2 nửa hình tròn' },
      { category: 'spatial', text: 'Cần ít nhất mấy que tính bằng nhau để xếp thành 1 hình tam giác?', answer: '3 que', options: ['2 que', '3 que', '4 que'], explanation: 'Hình tam giác có 3 cạnh nên cần 3 que' },
      { category: 'logic', text: 'Đồ vật nào có mặt hình chữ nhật?', answer: 'Cửa sổ hoặc quyển sách', options: ['Quả bóng bàn', 'Cửa sổ hoặc quyển sách', 'Cái nón lá'], explanation: 'Quyển sách có 4 góc vuông và 2 cặp cạnh đối bằng nhau' },
      { category: 'reverse', text: '10 trừ đi số nào thì vẫn bằng 10?', answer: '0', options: ['0', '1', '10'], explanation: '10 - 0 = 10' },
      { category: 'word', text: 'Bé ghép 4 hình tam giác và 2 hình vuông để làm ngôi nhà. Bé đã dùng tất cả mấy mảnh ghép?', answer: '6', options: ['5', '6', '7'], explanation: '4 + 2 = 6 mảnh ghép' }
    ],
    advanced: [
      { id: 'w4a3-1', text: 'Hình chữ nhật có mấy đỉnh và mấy cạnh?', answer: '4 đỉnh, 4 cạnh', options: ['3 đỉnh, 3 cạnh', '4 đỉnh, 4 cạnh', '4 đỉnh, 3 cạnh'] },
      { id: 'w4a3-2', text: 'Cần ít nhất mấy que tính bằng nhau để xếp 2 hình vuông rời nhau?', answer: '8 que', options: ['6 que', '7 que', '8 que'] },
      { id: 'w4a3-3', text: 'Nếu xếp 2 hình vuông cạnh nhau dính liền 1 cạnh chung thì cần mấy que?', answer: '7 que', options: ['6 que', '7 que', '8 que'] },
      { id: 'w4a3-4', text: '10 - 2 - 3 = ?', answer: '5', options: ['4', '5', '6'] },
      { id: 'w4a3-5', text: 'Hình nào không có cạnh thẳng?', answer: 'Hình tròn', options: ['Hình tam giác', 'Hình tròn', 'Hình vuông'] }
    ],
    extraExercises: {
      review: [
        { text: 'Hình nào có 3 cạnh?', answer: 'Hình tam giác', options: ['Hình tròn', 'Hình tam giác', 'Hình vuông'] },
        { text: '9 - 3 = ?', answer: '6', options: ['5', '6', '7'] }
      ],
      practice: [
        { text: '10 - 7 = ?', answer: '3', options: ['2', '3', '4'] },
        { text: 'Từ nào có âm m?', answer: 'mứt', options: ['khế', 'mứt', 'nhà'] }
      ],
      challenge: [
        { text: 'Ghép 2 hình vuông cạnh 1 cm sát nhau tạo thành hình gì?', answer: 'Hình chữ nhật', options: ['Hình tròn', 'Hình tam giác', 'Hình chữ nhật'] },
        { text: '🔺 + 🔺 + 🟦 = 10, biết 🔺 = 3. Vậy 🟦 = ?', answer: '4', options: ['3', '4', '5'] }
      ]
    }
  },

  /* ===== TUẦN 4 - NGÀY 4 (Thứ Năm) ===== */
  {
    week: 4, day: 4,
    dayName: 'Thứ Năm',
    title: 'Chặng 4: Thời gian & Âm N, NH',
    theme: 'Thứ trong tuần, Cộng trừ PV10 & Âm N, NH — Mức nâng cao',
    emoji: '📅',
    difficulty: 2,
    curriculumRef: 'Toán: Ôn tập cộng trừ PV10 & thứ ngày (KNTT). TV: Bài 19 Cánh Diều (n, nh)',
    basicMath: {
      title: 'Thứ trong tuần & Phép tính tổng hợp',
      instruction: 'Giải các bài toán về ngày trong tuần và phép tính đến 10!',
      questions: [
        { id: 'w4m4-1', text: 'Một tuần lễ có bao nhiêu ngày?', answer: 7, options: [5, 6, 7, 8] },
        { id: 'w4m4-2', text: 'Hôm nay là Thứ Sáu. Ngày mai là thứ mấy?', answer: 'Thứ Bảy', options: ['Thứ Năm', 'Thứ Bảy', 'Chủ Nhật'] },
        { id: 'w4m4-3', text: '8 + 2 - 5 = ?', answer: 5, options: [4, 5, 6, 3] },
        { id: 'w4m4-4', text: '10 - 3 + 2 = ?', answer: 9, options: [8, 9, 10, 7] },
        { id: 'w4m4-5', text: 'Hôm qua là Chủ Nhật. Hôm nay là thứ mấy?', answer: 'Thứ Hai', options: ['Thứ Bảy', 'Thứ Hai', 'Thứ Ba'] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm N và NH',
      instruction: 'Đọc bài về ngôi nhà nhỏ và chọn câu trả lời đúng nhé!',
      passage: {
        title: 'Ngôi nhà nhỏ bên đồi',
        text: 'Ngôi nhà nhỏ của bé có mái ngói đỏ tươi. Trước sân nhà nở rộ nhiều khóm hoa mười giờ. Chiều chiều, cả nhà quây quần bên nhau nghe bà kể chuyện cổ tích thật ấm áp.',
        wordCount: 36
      },
      questions: [
        { id: 'w4v4-1', text: 'Mái ngói ngôi nhà có màu gì?', answer: 'Đỏ tươi', options: ['Xanh lam', 'Đỏ tươi', 'Vàng rực', 'Tím nhạt'] },
        { id: 'w4v4-2', text: 'Tiếng nào chứa âm ghép nh?', answer: 'nhà, nhỏ, nhiều', options: ['mái, đỏ', 'nhà, nhỏ, nhiều', 'nở, nghe', 'hoa, bà'] },
        { id: 'w4v4-3', text: 'Buổi chiều cả nhà thường làm gì?', answer: 'Quây quần nghe bà kể chuyện', options: ['Đi siêu thị', 'Quây quần nghe bà kể chuyện', 'Đi bơi', 'Ngủ sớm'] }
      ]
    },
    coding: {
      targetWord: 'nhà',
      maze: [['n', 'h', ' '], [' ', 'à', ' '], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình cho Astro nhặt n → h → à → đến đích 🌀 để ghép từ "nhà"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🏠', '🌺', '📅'],
      initial: [[-1, 1, -1], [1, -1, 0], [-1, 0, -1]],
      solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]]
    },
    sudoku: {
      size: 4, symbols: ['🏠', '🌺', '📅', '🌞'],
      initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [-1, 2, -1, 0]],
      solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]]
    },
    memory: [
      { id: 1, type: 'text', val: '1 tuần', matchId: 2 },
      { id: 2, type: 'text', val: '7 ngày', matchId: 1 },
      { id: 3, type: 'text', val: '8+2-5', matchId: 4 },
      { id: 4, type: 'text', val: '5', matchId: 3 },
      { id: 5, type: 'text', val: 'nhà', matchId: 6 },
      { id: 6, type: 'emoji', val: '🏠', matchId: 5 },
      { id: 7, type: 'text', val: 'nơ', matchId: 8 },
      { id: 8, type: 'emoji', val: '🎀', matchId: 7 }
    ],
    supermarket: {
      budget: 24,
      rule: { minItems: 4 },
      instruction: 'Em có 24 xu. Mua ít nhất 4 món trang trí ngôi nhà nhỏ nhé!',
      items: [
        { id: 'w4s41', name: 'Chậu hoa', emoji: '🪴', price: 6 },
        { id: 'w4s42', name: 'Đèn lồng', emoji: '🏮', price: 5 },
        { id: 'w4s43', name: 'Dây ruy băng', emoji: '🎀', price: 3 },
        { id: 'w4s44', name: 'Chuông gió', emoji: '🎐', price: 7 },
        { id: 'w4s45', name: 'Lịch bàn', emoji: '📅', price: 8 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Tìm số tiếp theo:', sequence: [1, 2, 3, 5, 8], answer: 'Tổng 2 số trước', options: ['Tăng 1', 'Tổng 2 số trước', 'Giảm 1'], hint: '1+2=3, 2+3=5, 3+5=8' },
      { type: 'shape', text: 'Hình tiếp theo?', sequence: ['🏠', '🌺', '🌞', '🏠', '🌺', '?'], answer: '🌞', options: ['🏠', '🌺', '🌞'], hint: 'Nhà - Hoa - Mặt trời' },
      { type: 'number', text: 'Điền số: 10, 5, 10, 5, ?', sequence: [10, 5, 10, 5, '?'], answer: '10', options: ['5', '10', '0'], hint: '10 và 5 xen kẽ' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['🎀', '🎀', '🪴', '🎀', '🎀', '?'], answer: '🪴', options: ['🎀', '🪴', '🏠'], hint: '2 nơ rồi 1 cây' },
      { type: 'number', text: 'Thứ Hai, Thứ Tư, Thứ Sáu, ... (cách 1 ngày). Tiếp theo là?', sequence: ['T2', 'T4', 'T6', '?'], answer: 'Chủ Nhật', options: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Hai'], hint: 'Bỏ qua Thứ Bảy → Chủ Nhật' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'Hôm nay là Thứ Tư. 2 ngày sau là thứ mấy?', answer: 'Thứ Sáu', options: ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], explanation: 'Thứ Tư + 1 ngày = Thứ Năm, + 2 ngày = Thứ Sáu' },
      { category: 'balance', text: '🏠 + 🏠 = 10 và 🏠 - 🌺 = 2. Vậy 🌺 = ?', answer: '3', options: ['2', '3', '4'], explanation: '2 nhà = 10 → nhà = 5 → 5 - hoa = 2 → hoa = 3' },
      { category: 'word', text: 'Lan đọc 4 trang sách buổi sáng và 5 trang buổi tối. Hôm đó Lan đọc mấy trang?', answer: '9', options: ['8', '9', '10'], explanation: '4 + 5 = 9 trang' },
      { category: 'spatial', text: 'Đếm số cạnh của 2 hình tam giác tách rời nhau:', answer: '6 cạnh', options: ['4 cạnh', '5 cạnh', '6 cạnh'], explanation: '3 + 3 = 6 cạnh' },
      { category: 'reverse', text: '? - 4 + 2 = 7. Tìm ?', answer: '9', options: ['8', '9', '10'], explanation: '9 - 4 = 5; 5 + 2 = 7' }
    ],
    advanced: [
      { id: 'w4a4-1', text: 'Ngày thứ 5 trong tuần (tính từ Thứ Hai) là thứ mấy?', answer: 'Thứ Sáu', options: ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'] },
      { id: 'w4a4-2', text: 'Số nào cộng với chính nó rồi cộng thêm 2 thì bằng 10?', answer: '4', options: ['3', '4', '5'] },
      { id: 'w4a4-3', text: 'Có 10 bông hoa cúc và hồng. Số hoa cúc nhiều hơn hoa hồng 2 bông. Có mấy hoa cúc?', answer: '6', options: ['5', '6', '7'] },
      { id: 'w4a4-4', text: 'Từ nào bắt đầu bằng âm nh?', answer: 'nho', options: ['na', 'nho', 'mơ'] },
      { id: 'w4a4-5', text: 'Điền số: 9 - 2 - ? = 3', answer: '4', options: ['3', '4', '5'] }
    ],
    extraExercises: {
      review: [
        { text: '1 tuần có mấy ngày?', answer: '7', options: ['5', '6', '7'] },
        { text: '7 + 3 - 4 = ?', answer: '6', options: ['5', '6', '7'] }
      ],
      practice: [
        { text: 'Sau Thứ Bảy là ngày nào?', answer: 'Chủ Nhật', options: ['Thứ Sáu', 'Chủ Nhật', 'Thứ Hai'] },
        { text: 'Từ nào có âm nh?', answer: 'nhỏ', options: ['nơ', 'nhỏ', 'mẹ'] }
      ],
      challenge: [
        { text: 'Hôm nay Thứ Hai, hỏi 3 ngày nữa là Thứ mấy?', answer: 'Thứ Năm', options: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu'] },
        { text: '🎀 + 🎀 + 🎀 = 9. Vậy 🎀 + 7 = ?', answer: '10', options: ['8', '9', '10'] }
      ]
    }
  },

  /* ===== TUẦN 4 - NGÀY 5 (Boss Fight) ===== */
  {
    week: 4, day: 5,
    dayName: 'Thứ Sáu',
    title: 'Chặng 5: Siêu Robot Thiên Hà!',
    theme: '🛡️ Boss Fight - Tổng kết Học phần 1 (Tuần 1–4)',
    emoji: '🤖',
    difficulty: 3,
    curriculumRef: 'Tổng kết 4 Tuần: Số 0–10, Tách–Gộp, So sánh, Hình phẳng, Chính tả k/c & gh/g',
    isBossDay: true,
    bossEmoji: '🤖',
    bossName: 'Siêu Robot Thiên Hà',
    bossFight: [
      { id: 'w4bf-1', text: '10 gồm 6 và mấy?', answer: '4', options: ['3', '4', '5', '6'] },
      { id: 'w4bf-2', text: '4 + 5 - 3 = ?', answer: '6', options: ['5', '6', '7', '8'] },
      { id: 'w4bf-3', text: 'Chữ "gh" chỉ đứng trước các nguyên âm nào?', answer: 'e, ê, i', options: ['a, o, ô', 'e, ê, i', 'u, ư, ơ', 'a, ă, â'] },
      { id: 'w4bf-4', text: 'Chọn từ viết đúng chính tả:', answer: 'thước kẻ', options: ['thước cẻ', 'thước kẻ', 'thước ghẻ', 'cái gế'] },
      { id: 'w4bf-5', text: 'Hình nào có 3 cạnh và 3 đỉnh?', answer: 'Hình tam giác', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'] },
      { id: 'w4bf-6', text: 'Hôm nay là Thứ Năm. Ngày kia (2 ngày sau) là thứ mấy?', answer: 'Thứ Bảy', options: ['Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật', 'Thứ Tư'] },
      { id: 'w4bf-7', text: '1 🍉 = 2 🍎, 1 🍎 = 3 🍓. Vậy 1 🍉 = mấy 🍓?', answer: '6', options: ['5', '6', '7', '8'] },
      { id: 'w4bf-8', text: 'Cần ít nhất mấy que tính để xếp 1 hình vuông?', answer: '4', options: ['2', '3', '4', '5'] },
      { id: 'w4bf-9', text: 'Điền dấu: 8 - 3 ? 2 + 4', answer: '<', options: ['>', '<', '=', '+'] },
      { id: 'w4bf-10', text: 'An có 9 viên bi, cho Bình 2 viên thì số bi An còn nhiều hơn Bình 1 viên. Hỏi ban đầu Bình có mấy viên?', answer: '4', options: ['3', '4', '5', '6'] }
    ],
    basicMath: { title: 'Ôn tập Tuần 4', instruction: 'Tổng ôn cộng trừ PV10!', questions: [
      { id: 'w4m5-1', text: '9 - 4 + 3 = ?', answer: 8, options: [7, 8, 9] },
      { id: 'w4m5-2', text: '10 gồm 2 và mấy?', answer: 8, options: [7, 8, 9] }
    ]},
    basicVietnamese: { title: 'Ôn tập Tuần 4', instruction: 'Đọc và trả lời!',
      passage: { title: 'Ngôi nhà vui vẻ', text: 'Trong ngôi nhà nhỏ, bé ngồi trên ghế gỗ vẽ chiếc giỏ hoa đẹp.', wordCount: 14 },
      questions: [
        { id: 'w4v5-1', text: 'Bé vẽ gì?', answer: 'Chiếc giỏ hoa', options: ['Ngôi sao', 'Chiếc giỏ hoa', 'Quả khế'] },
        { id: 'w4v5-2', text: 'Bé ngồi trên vật gì?', answer: 'Ghế gỗ', options: ['Ghế gỗ', 'Bàn đá', 'Thảm cỏ'] }
      ]
    },
    coding: { targetWord: 'me', maze: [['m', ' ', ' '], [' ', 'e', ' '], [' ', ' ', '🌀']], startPos: [0, 0], goalPos: [2, 2], instruction: 'Ghép từ "me"!' },
    sudoku3x3: { size: 3, symbols: ['🤖', '🚀', '🛸'], initial: [[0, -1, 2], [-1, 2, -1], [2, -1, 1]], solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]] },
    sudoku: { size: 4, symbols: ['🤖', '🚀', '🛸', '🌟'], initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [3, -1, 1, -1]], solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]] },
    memory: [
      { id: 1, type: 'text', val: '10-3', matchId: 2 }, { id: 2, type: 'text', val: '7', matchId: 1 },
      { id: 3, type: 'text', val: '5+5', matchId: 4 }, { id: 4, type: 'text', val: '10', matchId: 3 },
      { id: 5, type: 'text', val: 'ghế', matchId: 6 }, { id: 6, type: 'emoji', val: '🪑', matchId: 5 },
      { id: 7, type: 'text', val: 'nhà', matchId: 8 }, { id: 8, type: 'emoji', val: '🏠', matchId: 7 }
    ],
    supermarket: { budget: 30, instruction: 'Mua quà vinh danh hoàn thành 4 Tuần!', items: [
      { id: 'w4s51', name: 'Cúp Vàng', emoji: '🏆', price: 15 },
      { id: 'w4s52', name: 'Tên lửa', emoji: '🚀', price: 10 },
      { id: 'w4s53', name: 'Huy hiệu', emoji: '🏅', price: 5 }
    ]},
    patterns: [
      { type: 'shape', text: '🔺, 🟦, ⭕, 🔺, 🟦, ?', sequence: ['🔺', '🟦', '⭕', '🔺', '🟦', '?'], answer: '⭕', options: ['🔺', '🟦', '⭕'], hint: 'Lặp 3 hình' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'Hôm nay Thứ Sáu, 2 ngày sau là?', answer: 'Chủ Nhật', options: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Hai'], explanation: 'Thứ Sáu → Thứ Bảy → Chủ Nhật' }
    ],
    advanced: [
      { id: 'w4a5-1', text: '10 = 3 + 4 + ?', answer: '3', options: ['2', '3', '4'] }
    ],
    extraExercises: {
      review: [{ text: '10 - 6 = ?', answer: '4', options: ['3', '4', '5'] }],
      practice: [{ text: '6 + 3 = ?', answer: '9', options: ['8', '9', '10'] }],
      challenge: [{ text: 'Chọn từ đúng:', answer: 'ghế', options: ['gế', 'ghế', 'giế'] }]
    }
  }
];
