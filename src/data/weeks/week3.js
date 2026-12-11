/* ====================================
   Molop1 V3.0 - Lesson Data (Week 3)
   Chuẩn GDPT 2018: Toán KNTT (Nhiều hơn, ít hơn, bằng nhau; so sánh >, <, = PV10)
   TV Cánh Diều: ê, l, bế, g, h, i, ia, dấu ngã (~)
   Toán tư duy TIMO / IKMC / Kangaroo
   ==================================== */

export const week3Lessons = [
  /* ===== TUẦN 3 - NGÀY 1 (Thứ Hai) ===== */
  {
    week: 3, day: 1,
    dayName: 'Thứ Hai',
    title: 'Chặng 1: Nhiều hơn, Ít hơn, Bằng nhau',
    theme: 'Âm Ê, L, tiếng "bế" & So sánh nhiều/ít — Mức nâng cao',
    emoji: '⚖️',
    difficulty: 2,
    curriculumRef: 'Toán: Nhiều hơn, ít hơn, bằng nhau (KNTT). TV: Bài 10-11 Cánh Diều (ê, l, bế)',
    basicMath: {
      title: 'So sánh: Nhiều hơn, Ít hơn, Bằng nhau',
      instruction: 'Quan sát số lượng và so sánh thật chính xác nhé!',
      questions: [
        { id: 'w3m1-1', text: 'Nhóm táo có 6 quả, nhóm lê có 4 quả. Nhóm nào nhiều hơn và nhiều hơn mấy quả?', answer: 'Táo nhiều hơn 2 quả', options: ['Lê nhiều hơn 2 quả', 'Táo nhiều hơn 2 quả', 'Bằng nhau', 'Táo nhiều hơn 3 quả'] },
        { id: 'w3m1-2', text: 'Có 7 cái bát và 5 cái thìa. Cần thêm mấy cái thìa để số thìa bằng số bát?', answer: 2, options: [1, 2, 3, 4] },
        { id: 'w3m1-3', text: 'An có 8 nhãn vở, Bình có 8 nhãn vở. So sánh số nhãn vở của hai bạn:', answer: 'Bằng nhau', options: ['An nhiều hơn', 'Bình nhiều hơn', 'Bằng nhau', 'An ít hơn'] },
        { id: 'w3m1-4', text: 'Số nào ít hơn 6 nhưng nhiều hơn 4?', answer: 5, options: [3, 4, 5, 7] },
        { id: 'w3m1-5', text: 'Trong giỏ có 9 quả cam và 6 quả quýt. Quýt ít hơn cam mấy quả?', answer: 3, options: [2, 3, 4, 5] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm Ê, L & Tiếng Bế',
      instruction: 'Đọc bài về mẹ và bé rồi trả lời câu hỏi nhé!',
      passage: {
        title: 'Mẹ bế em Lê',
        text: 'Mẹ bế em Lê ra hiên hóng mát. Trên cành lê có chú chim sâu đang hót líu lo. Em Lê cười híp mắt nhìn theo chú chim. Mẹ khe khẽ hát ru cho em Lê ngủ.',
        wordCount: 37
      },
      questions: [
        { id: 'w3v1-1', text: 'Mẹ bế em Lê ra đâu hóng mát?', answer: 'Ra hiên', options: ['Ra chợ', 'Ra hiên', 'Ra bờ sông', 'Ra sân trường'] },
        { id: 'w3v1-2', text: 'Tiếng nào trong bài chứa âm ê?', answer: 'bế, Lê', options: ['mát, chim', 'bế, Lê', 'hót, mắt', 'theo, ngủ'] },
        { id: 'w3v1-3', text: 'Chú chim sâu đậu ở đâu?', answer: 'Trên cành lê', options: ['Dưới gốc cỏ', 'Trên cành lê', 'Trên mái nhà', 'Ngoài bờ đê'] }
      ]
    },
    coding: {
      targetWord: 'bế',
      maze: [['b', ' ', ' '], [' ', 'ế', ' '], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình Astro nhặt b → ế → đến đích 🌀 để ghép từ "bế"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🍐', '🐦', '👶'],
      initial: [[0, -1, 2], [-1, 2, -1], [2, -1, 1]],
      solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]]
    },
    sudoku: {
      size: 4, symbols: ['🍐', '🐦', '👶', '🌸'],
      initial: [[1, -1, 3, -1], [-1, 0, -1, 2], [0, -1, 2, -1], [-1, 1, -1, 3]],
      solution: [[1, 2, 3, 0], [3, 0, 1, 2], [0, 3, 2, 1], [2, 1, 0, 3]]
    },
    memory: [
      { id: 1, type: 'text', val: '7 > ?', matchId: 2 },
      { id: 2, type: 'text', val: '6', matchId: 1 },
      { id: 3, type: 'text', val: '4 + 4', matchId: 4 },
      { id: 4, type: 'text', val: '8', matchId: 3 },
      { id: 5, type: 'text', val: 'lê', matchId: 6 },
      { id: 6, type: 'emoji', val: '🍐', matchId: 5 },
      { id: 7, type: 'text', val: 'chim', matchId: 8 },
      { id: 8, type: 'emoji', val: '🐦', matchId: 7 }
    ],
    supermarket: {
      budget: 22,
      rule: { exactItems: 3 },
      instruction: 'Em có 22 xu. Mua đúng 3 món quà tặng em Lê nhé!',
      items: [
        { id: 'w3s11', name: 'Sữa chua', emoji: '🥛', price: 6 },
        { id: 'w3s12', name: 'Gấu bông', emoji: '🧸', price: 10 },
        { id: 'w3s13', name: 'Quả lê', emoji: '🍐', price: 5 },
        { id: 'w3s14', name: 'Bánh mềm', emoji: '🧁', price: 7 },
        { id: 'w3s15', name: 'Xúc xắc', emoji: '🔔', price: 4 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Tìm số tiếp theo:', sequence: [3, 4, 5, 6, '?'], answer: '7', options: ['6', '7', '8'], hint: 'Tăng thêm 1 mỗi bước' },
      { type: 'shape', text: 'Hình tiếp theo?', sequence: ['🍐', '🐦', '🍐', '🐦', '?'], answer: '🍐', options: ['🍐', '🐦', '🌸'], hint: 'Lê - Chim lặp lại' },
      { type: 'number', text: 'Số nào tiếp theo: 10, 9, 8, ?', sequence: [10, 9, 8, '?'], answer: '7', options: ['6', '7', '8'], hint: 'Đếm lùi 1 đơn vị' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['🟡', '🟢', '🟢', '🟡', '🟢', '?'], answer: '🟢', options: ['🟡', '🟢', '🔵'], hint: '1 vàng rồi 2 xanh lá' },
      { type: 'number', text: 'Dãy: 2, 4, ?, 8, 10', sequence: [2, 4, '?', 8, 10], answer: '6', options: ['5', '6', '7'], hint: 'Dãy số chẵn tăng 2' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'An cao hơn Bình, Bình cao hơn Cường. Hỏi ai cao nhất?', answer: 'An', options: ['An', 'Bình', 'Cường'], explanation: 'An > Bình > Cường → An cao nhất' },
      { category: 'word', text: 'Lan có 6 bông hoa, Mai có 4 bông. Lan cần cho Mai mấy bông để hai bạn bằng nhau?', answer: '1', options: ['1', '2', '3'], explanation: 'Lan cho Mai 1 bông thì cả hai đều có 5 bông!' },
      { category: 'balance', text: '1 🍐 nặng bằng 3 🍓. 1 🍎 nặng bằng 2 🍓. Quả nào nặng hơn?', answer: 'Quả lê 🍐', options: ['Quả táo 🍎', 'Quả lê 🍐', 'Nặng bằng nhau'], explanation: '3 > 2 nên quả lê nặng hơn quả táo' },
      { category: 'spatial', text: 'Ghép 2 hình tam giác vuông bằng nhau cạnh huyền lại sẽ được hình gì?', answer: 'Hình vuông hoặc chữ nhật', options: ['Hình tròn', 'Hình vuông hoặc chữ nhật', 'Ngôi sao'], explanation: '2 nửa tam giác vuông ghép lại thành hình chữ nhật hoặc hình vuông' },
      { category: 'reverse', text: 'Số nào bé hơn 10 đúng 3 đơn vị?', answer: '7', options: ['6', '7', '8'], explanation: '10 - 3 = 7' }
    ],
    advanced: [
      { id: 'w3a1-1', text: 'Hồng nhiều bi hơn Hà, Hà nhiều bi hơn Cúc. Người ít bi nhất là?', answer: 'Cúc', options: ['Hồng', 'Hà', 'Cúc'] },
      { id: 'w3a1-2', text: 'Trên bàn có 5 cái cốc, thêm 4 cái nữa rồi cất đi 2 cái. Bây giờ trên bàn có mấy cốc?', answer: '7', options: ['6', '7', '8'] },
      { id: 'w3a1-3', text: 'Có mấy số tự nhiên lớn hơn 4 và bé hơn 8?', answer: '3', options: ['2', '3', '4'] },
      { id: 'w3a1-4', text: 'Số liền sau của 7 trừ đi số liền trước của 4 bằng mấy?', answer: '5', options: ['4', '5', '6'] },
      { id: 'w3a1-5', text: 'Hình nào có nhiều cạnh nhất?', answer: 'Hình vuông', options: ['Hình tròn', 'Hình tam giác', 'Hình vuông'] }
    ],
    extraExercises: {
      review: [
        { text: 'Số nào lớn hơn: 7 hay 5?', answer: '7', options: ['5', '7', 'Bằng nhau'] },
        { text: 'Tiếng nào có âm l?', answer: 'lê', options: ['bế', 'lê', 'cỏ'] }
      ],
      practice: [
        { text: 'Để 4 thành 7 cần thêm mấy?', answer: '3', options: ['2', '3', '4'] },
        { text: '9 nhiều hơn 5 mấy đơn vị?', answer: '4', options: ['3', '4', '5'] }
      ],
      challenge: [
        { text: 'Minh có 7 viên bi, Nam có 3 viên bi. Minh cho Nam mấy viên để 2 bạn bằng nhau?', answer: '2', options: ['1', '2', '3'] },
        { text: 'Trong rổ có 6 táo đỏ và 4 táo xanh. Cần bỏ thêm mấy táo xanh để số táo xanh bằng táo đỏ?', answer: '2', options: ['1', '2', '3'] }
      ]
    }
  },

  /* ===== TUẦN 3 - NGÀY 2 (Thứ Ba) ===== */
  {
    week: 3, day: 2,
    dayName: 'Thứ Ba',
    title: 'Chặng 2: Dấu > , < , = & Âm G',
    theme: 'Dấu >, <, = PV10 & Âm G — Mức nâng cao',
    emoji: '🐊',
    difficulty: 2,
    curriculumRef: 'Toán: So sánh số, dấu >, <, = (KNTT). TV: Bài 12 Cánh Diều (Âm g)',
    basicMath: {
      title: 'Điền dấu > , < , = trong PV10',
      instruction: 'Nhớ mẹo: Miệng cá sấu luôn há về phía số lớn hơn nhé!',
      questions: [
        { id: 'w3m2-1', text: 'Điền dấu thích hợp: 8 ? 5', answer: '>', options: ['>', '<', '='] },
        { id: 'w3m2-2', text: 'Điền dấu thích hợp: 4 + 3 ? 9', answer: '<', options: ['>', '<', '='] },
        { id: 'w3m2-3', text: 'Điền dấu thích hợp: 5 + 2 ? 7', answer: '=', options: ['>', '<', '='] },
        { id: 'w3m2-4', text: 'Số lớn nhất trong các số 6, 9, 4, 8 là:', answer: 9, options: [6, 8, 9, 4] },
        { id: 'w3m2-5', text: 'Tìm số ? sao cho: 7 < ? < 9', answer: 8, options: [6, 7, 8, 10] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm G (gà, gỗ)',
      instruction: 'Đọc truyện chú gà gô và trả lời câu hỏi nhé!',
      passage: {
        title: 'Chú gà con chăm chỉ',
        text: 'Mới sáng sớm, gà trống gáy vang gọi mọi người dậy. Đàn gà con lon ton theo gà mẹ ra sân nhặt thóc. Chú gà vàng tìm được hạt ngô to liền gọi các bạn lại cùng ăn.',
        wordCount: 38
      },
      questions: [
        { id: 'w3v2-1', text: 'Ai gáy vang vào sáng sớm?', answer: 'Gà trống', options: ['Gà con', 'Gà trống', 'Chú vịt', 'Chú mèo'] },
        { id: 'w3v2-2', text: 'Đức tính tốt của chú gà vàng là gì?', answer: 'Biết chia sẻ với bạn', options: ['Hay ngủ muộn', 'Biết chia sẻ với bạn', 'Chỉ ăn một mình', 'Hay chạy trốn'] },
        { id: 'w3v2-3', text: 'Tiếng nào bắt đầu bằng âm g?', answer: 'gà, gáy', options: ['thóc, sân', 'gà, gáy', 'sáng, sớm', 'bạn, ăn'] }
      ]
    },
    coding: {
      targetWord: 'gà',
      maze: [[' ', 'g', ' '], [' ', 'à', ' '], [' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Lập trình cho Astro nhặt g → à → đến đích 🌀 để ghép từ "gà"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🐥', '🌽', '🌞'],
      initial: [[-1, 1, 0], [0, -1, -1], [-1, 0, 2]],
      solution: [[2, 1, 0], [0, 2, 1], [1, 0, 2]]
    },
    sudoku: {
      size: 4, symbols: ['🐥', '🌽', '🌞', '🌾'],
      initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [3, -1, 1, -1]],
      solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]]
    },
    memory: [
      { id: 1, type: 'text', val: '9 > 6', matchId: 2 },
      { id: 2, type: 'text', val: 'Đúng', matchId: 1 },
      { id: 3, type: 'text', val: '5 + 5', matchId: 4 },
      { id: 4, type: 'text', val: '10', matchId: 3 },
      { id: 'm5', id: 5, type: 'text', val: 'gà', matchId: 6 },
      { id: 6, type: 'emoji', val: '🐔', matchId: 5 },
      { id: 7, type: 'text', val: 'ngô', matchId: 8 },
      { id: 8, type: 'emoji', val: '🌽', matchId: 7 }
    ].map(({ id, type, val, matchId }) => ({ id, type, val, matchId })),
    supermarket: {
      budget: 26,
      rule: { minChange: 6 },
      instruction: 'Em có 26 xu. Mua thức ăn cho đàn gà sao cho còn dư ít nhất 6 xu!',
      items: [
        { id: 'w3s21', name: 'Hạt ngô', emoji: '🌽', price: 6 },
        { id: 'w3s22', name: 'Bó lúa', emoji: '🌾', price: 8 },
        { id: 'w3s23', name: 'Rau xanh', emoji: '🥬', price: 4 },
        { id: 'w3s24', name: 'Nước sạch', emoji: '💧', price: 3 },
        { id: 'w3s25', name: 'Máng ăn', emoji: '🥣', price: 9 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Sắp xếp tăng dần: 3, 5, 7, ?', sequence: [3, 5, 7, '?'], answer: '9', options: ['8', '9', '10'], hint: 'Cộng 2' },
      { type: 'shape', text: 'Hình tiếp theo?', sequence: ['🐔', '🌽', '🐔', '🌽', '?'], answer: '🐔', options: ['🐔', '🌽', '🌞'], hint: 'Gà - Ngô lặp lại' },
      { type: 'number', text: 'Điền số: 10, 7, 4, ?', sequence: [10, 7, 4, '?'], answer: '1', options: ['0', '1', '2'], hint: 'Mỗi bước giảm 3' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['🔺', '🔺', '🟦', '🟦', '🔺', '🔺', '?'], answer: '🟦', options: ['🔺', '🟦', '⭕'], hint: '2 tam giác rồi 2 vuông' },
      { type: 'number', text: 'Số nào điền vào ?: 4 < ? < 6', sequence: [4, '?', 6], answer: '5', options: ['3', '5', '7'], hint: 'Ở giữa 4 và 6' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'Cân nặng: Mèo nặng hơn Gà, Chó nặng hơn Mèo. Con nào nhẹ nhất?', answer: 'Gà', options: ['Chó', 'Mèo', 'Gà'], explanation: 'Chó > Mèo > Gà → Gà nhẹ nhất' },
      { category: 'compare', text: 'So sánh hai tổng: (3 + 4) và (2 + 6). Tổng nào lớn hơn?', answer: '2 + 6', options: ['3 + 4', '2 + 6', 'Bằng nhau'], explanation: '3 + 4 = 7 < 2 + 6 = 8' },
      { category: 'word', text: 'An có 7 cái kẹo, An cho Bình 2 cái thì hai bạn có số kẹo bằng nhau. Hỏi ban đầu Bình có mấy cái?', answer: '3', options: ['2', '3', '4'], explanation: 'Sau khi cho, An còn 5 cái → Bình có 5 cái → ban đầu Bình có 5 - 2 = 3 cái' },
      { category: 'spatial', text: 'Hình nào lăn được dễ dàng trên mặt bàn?', answer: 'Quả bóng (hình cầu/tròn)', options: ['Khối hộp vuông', 'Quả bóng (hình cầu/tròn)', 'Cục tẩy vuông'], explanation: 'Hình tròn/cầu có mặt cong nên lăn được' },
      { category: 'reverse', text: 'Tìm số bé nhất có 1 chữ số lớn hơn 5:', answer: '6', options: ['5', '6', '7'], explanation: 'Các số > 5 là 6, 7, 8, 9 → bé nhất là 6' }
    ],
    advanced: [
      { id: 'w3a2-1', text: 'Có mấy số thỏa mãn: 3 < ? < 8?', answer: '4', options: ['3', '4', '5'] },
      { id: 'w3a2-2', text: 'Điền dấu: 10 - 3 ? 4 + 3', answer: '=', options: ['>', '<', '='] },
      { id: 'w3a2-3', text: 'Hùng có nhiều hơn Dũng 4 viên bi. Hùng cho Dũng 2 viên. Bây giờ ai nhiều hơn?', answer: 'Bằng nhau', options: ['Hùng nhiều hơn', 'Dũng nhiều hơn', 'Bằng nhau'] },
      { id: 'w3a2-4', text: 'Sắp xếp 8, 3, 10, 5 từ lớn đến bé:', answer: '10, 8, 5, 3', options: ['3, 5, 8, 10', '10, 8, 5, 3', '10, 5, 8, 3'] },
      { id: 'w3a2-5', text: 'Nếu A > B và B = 6 thì A có thể là số nào (trong PV10)?', answer: '7', options: ['5', '6', '7'] }
    ],
    extraExercises: {
      review: [
        { text: '6 ? 9. Điền dấu:', answer: '<', options: ['>', '<', '='] },
        { text: '10 ? 10. Điền dấu:', answer: '=', options: ['>', '<', '='] }
      ],
      practice: [
        { text: '5 + 4 ? 8. Điền dấu:', answer: '>', options: ['>', '<', '='] },
        { text: 'Số nào nhỏ nhất: 9, 4, 7, 2?', answer: '2', options: ['9', '4', '2'] }
      ],
      challenge: [
        { text: 'Điền số lớn nhất có thể: ? < 8', answer: '7', options: ['6', '7', '8'] },
        { text: '8 - 2 ? 3 + 4. Điền dấu:', answer: '<', options: ['>', '<', '='] }
      ]
    }
  },

  /* ===== TUẦN 3 - NGÀY 3 (Thứ Tư) ===== */
  {
    week: 3, day: 3,
    dayName: 'Thứ Tư',
    title: 'Chặng 3: Âm H, I & So sánh biểu thức',
    theme: 'Âm H, I & So sánh phép tính PV10 — Mức nâng cao',
    emoji: '🌊',
    difficulty: 2,
    curriculumRef: 'Toán: Luyện so sánh số & phép tính PV10. TV: Bài 12-13 Cánh Diều (h, i)',
    basicMath: {
      title: 'So sánh phép tính phạm vi 10',
      instruction: 'Tính hai vế rồi chọn dấu > , < hoặc = thật chính xác!',
      questions: [
        { id: 'w3m3-1', text: 'So sánh: 3 + 6 ? 10', answer: '<', options: ['>', '<', '='] },
        { id: 'w3m3-2', text: 'So sánh: 9 - 2 ? 6', answer: '>', options: ['>', '<', '='] },
        { id: 'w3m3-3', text: 'So sánh: 4 + 5 ? 10 - 1', answer: '=', options: ['>', '<', '='] },
        { id: 'w3m3-4', text: 'Số lớn nhất trong dãy 2, 7, 10, 5 là:', answer: 10, options: [7, 8, 9, 10] },
        { id: 'w3m3-5', text: 'Có mấy số chẵn từ 1 đến 10?', answer: 5, options: [4, 5, 6, 3] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Âm H và I',
      instruction: 'Đọc đoạn văn hồ nước mùa thu và trả lời nhé!',
      passage: {
        title: 'Hồ nước xanh',
        text: 'Bên sườn đồi có một hồ nước trong xanh. Mặt hồ phẳng lặng như gương soi. Chị Hằng và bé Bi hay ra bờ hồ đi dạo mỗi chiều mát. Hai chị em thích ngắm đàn cá bơi tung tăng.',
        wordCount: 40
      },
      questions: [
        { id: 'w3v3-1', text: 'Mặt hồ được ví giống như vật gì?', answer: 'Như gương soi', options: ['Như đám mây', 'Như gương soi', 'Như chiếc lá', 'Như quả bóng'] },
        { id: 'w3v3-2', text: 'Ai cùng bé Bi đi dạo bên bờ hồ?', answer: 'Chị Hằng', options: ['Mẹ', 'Chị Hằng', 'Bà ngoại', 'Anh Nam'] },
        { id: 'w3v3-3', text: 'Tiếng nào trong bài chứa âm h?', answer: 'hồ, Hằng', options: ['Bi, đi', 'hồ, Hằng', 'cá, bơi', 'mát, mỗi'] }
      ]
    },
    coding: {
      targetWord: 'hồ',
      maze: [['h', ' ', ' ', ' '], [' ', 'ồ', ' ', ' '], [' ', ' ', ' ', ' '], [' ', ' ', ' ', '🌀']],
      startPos: [0, 0], goalPos: [3, 3],
      instruction: 'Mê cung 4×4! Astro nhặt h → ồ → đến 🌀 ghép chữ "hồ"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🏞️', '🐟', '🦢'],
      initial: [[0, -1, -1], [-1, -1, 2], [-1, 1, -1]],
      solution: [[0, 2, 1], [1, 0, 2], [2, 1, 0]]
    },
    sudoku: {
      size: 4, symbols: ['🏞️', '🐟', '🦢', '🪷'],
      initial: [[3, -1, 1, -1], [-1, 0, -1, 2], [2, -1, -1, 1], [-1, 1, 2, -1]],
      solution: [[3, 2, 1, 0], [1, 0, 3, 2], [2, 3, 0, 1], [0, 1, 2, 3]]
    },
    memory: [
      { id: 1, type: 'text', val: '4+5', matchId: 2 },
      { id: 2, type: 'text', val: '10-1', matchId: 1 },
      { id: 3, type: 'text', val: '8-3', matchId: 4 },
      { id: 4, type: 'text', val: '5', matchId: 3 },
      { id: 5, type: 'text', val: 'hồ', matchId: 6 },
      { id: 6, type: 'emoji', val: '🏞️', matchId: 5 },
      { id: 7, type: 'text', val: 'hoa', matchId: 8 },
      { id: 8, type: 'emoji', val: '🪷', matchId: 7 }
    ],
    supermarket: {
      budget: 20,
      rule: { exactItems: 3, exactBudget: true },
      instruction: 'Em có 20 xu. Mua đúng 3 món đồ đi dạo sao cho hết tròn 20 xu!',
      items: [
        { id: 'w3s31', name: 'Mũ lưỡi trai', emoji: '🧢', price: 8 },
        { id: 'w3s32', name: 'Bình nước', emoji: '🥤', price: 5 },
        { id: 'w3s33', name: 'Bánh quy', emoji: '🍪', price: 7 },
        { id: 'w3s34', name: 'Vợt bắt bướm', emoji: '🥅', price: 9 },
        { id: 'w3s35', name: 'Kẹo bạc hà', emoji: '🍬', price: 3 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Tìm số tiếp theo:', sequence: [1, 2, 4, 5, 7, '?'], answer: '8', options: ['8', '9', '10'], hint: 'Cộng 1 rồi cộng 2 luân phiên' },
      { type: 'shape', text: 'Hình nào tiếp?', sequence: ['🪷', '🐟', '🦢', '🪷', '🐟', '?'], answer: '🦢', options: ['🪷', '🐟', '🦢'], hint: 'Sen - Cá - Thiên nga' },
      { type: 'number', text: 'Điền số: 9, 8, 6, 5, ?', sequence: [9, 8, 6, 5, '?'], answer: '3', options: ['3', '4', '2'], hint: 'Trừ 1 rồi trừ 2 luân phiên' },
      { type: 'shape', text: 'Tiếp theo?', sequence: ['🔴', '🔵', '🔵', '🔴', '🔵', '?'], answer: '🔵', options: ['🔴', '🔵', '🟢'], hint: '1 đỏ rồi 2 xanh' },
      { type: 'number', text: 'Dãy: 10, 8, 6, ?, 2', sequence: [10, 8, 6, '?', 2], answer: '4', options: ['3', '4', '5'], hint: 'Giảm 2' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'Ba anh em: Hùng lớn tuổi hơn Dũng, Dũng lớn tuổi hơn Minh. Ai nhỏ tuổi nhất?', answer: 'Minh', options: ['Hùng', 'Dũng', 'Minh'], explanation: 'Hùng > Dũng > Minh → Minh nhỏ nhất' },
      { category: 'spatial', text: 'Cắt 1 hình vuông theo đường chéo, ta thu được 2 hình gì?', answer: '2 hình tam giác', options: ['2 hình tròn', '2 hình tam giác', '2 hình chữ nhật'], explanation: 'Đường chéo chia hình vuông thành 2 tam giác bằng nhau' },
      { category: 'balance', text: '1 🍉 nặng bằng 4 🍎. 1 🍍 nặng bằng 2 🍎. 1 🍉 nặng bằng mấy 🍍?', answer: '2', options: ['1', '2', '3'], explanation: '4 táo = 2 quả dứa (mỗi dứa 2 táo)' },
      { category: 'word', text: 'Hồng có 10 bức ảnh, tặng Mai 3 bức, tặng Lan 2 bức. Hồng còn mấy bức?', answer: '5', options: ['4', '5', '6'], explanation: '10 - 3 - 2 = 5 bức ảnh' },
      { category: 'reverse', text: '5 + ? > 8. Số bé nhất có thể điền vào ? là:', answer: '4', options: ['3', '4', '5'], explanation: '5 + 3 = 8 (bằng), nên cần 5 + 4 = 9 > 8' }
    ],
    advanced: [
      { id: 'w3a3-1', text: 'Có 4 thẻ số: 2, 9, 5, 7. Ghép số lớn nhất với số bé nhất được tổng là:', answer: '11', options: ['9', '11', '12'] },
      { id: 'w3a3-2', text: 'Trong hàng ngang có 8 bạn. Tú đứng thứ 3 từ trái sang. Bên phải Tú có mấy bạn?', answer: '5', options: ['4', '5', '6'] },
      { id: 'w3a3-3', text: 'Từ 0 đến 9 có bao nhiêu số lớn hơn 5?', answer: '4', options: ['3', '4', '5'] },
      { id: 'w3a3-4', text: 'Hình nào KHÔNG thuộc nhóm hình phẳng?', answer: 'Khối lập phương', options: ['Hình vuông', 'Hình tròn', 'Khối lập phương'] },
      { id: 'w3a3-5', text: '8 - ? < 5. Số nhỏ nhất thay vào ? là:', answer: '4', options: ['3', '4', '5'] }
    ],
    extraExercises: {
      review: [
        { text: '4 + 5 ? 8', answer: '>', options: ['>', '<', '='] },
        { text: 'Chữ nào có chấm tròn ở trên?', answer: 'i', options: ['h', 'i', 'l'] }
      ],
      practice: [
        { text: '10 - 4 ? 3 + 3', answer: '=', options: ['>', '<', '='] },
        { text: 'Từ nào viết đúng?', answer: 'hồ nước', options: ['hố nước', 'hồ nước', 'hổ nước'] }
      ],
      challenge: [
        { text: 'An có 8 tem, Bình có 5 tem. An nhiều hơn Bình mấy tem?', answer: '3', options: ['2', '3', '4'] },
        { text: '3 + ? = 9 - 2. Tìm ?', answer: '4', options: ['3', '4', '5'] }
      ]
    }
  },

  /* ===== TUẦN 3 - NGÀY 4 (Thứ Năm) ===== */
  {
    week: 3, day: 4,
    dayName: 'Thứ Năm',
    title: 'Chặng 4: Vần IA, Dấu ngã & Thứ tự số',
    theme: 'Vần IA, dấu ngã (đĩa, gỗ) & Xếp thứ tự PV10 — Mức nâng cao',
    emoji: '🍽️',
    difficulty: 2,
    curriculumRef: 'Toán: So sánh & xếp thứ tự số 0–10. TV: Bài 13 Cánh Diều (i, ia, dấu ngã)',
    basicMath: {
      title: 'Xếp thứ tự & So sánh nâng cao',
      instruction: 'Sắp xếp các số và tìm giá trị đúng nhé!',
      questions: [
        { id: 'w3m4-1', text: 'Sắp xếp các số 9, 2, 7, 5 theo thứ tự từ bé đến lớn:', answer: '2, 5, 7, 9', options: ['9, 7, 5, 2', '2, 5, 7, 9', '2, 7, 5, 9'] },
        { id: 'w3m4-2', text: 'Số đứng ngay giữa số 6 và số 8 là:', answer: 7, options: [5, 6, 7, 9] },
        { id: 'w3m4-3', text: 'Trong các phép tính sau, phép tính nào có kết quả lớn nhất?', answer: '6 + 4', options: ['4 + 5', '10 - 2', '6 + 4', '3 + 6'] },
        { id: 'w3m4-4', text: 'Điền số: 10 > ? > 8', answer: 9, options: [7, 8, 9, 10] },
        { id: 'w3m4-5', text: 'Số bé nhất có một chữ số là số nào?', answer: 0, options: [0, 1, 2, 9] }
      ]
    },
    basicVietnamese: {
      title: 'Đọc hiểu: Vần IA & Dấu ngã',
      instruction: 'Đọc bài ngắn và tìm tiếng có vần ia, dấu ngã!',
      passage: {
        title: 'Chiếc đĩa gỗ của bà',
        text: 'Trên bàn gỗ có một chiếc đĩa sứ trắng đựng đầy quả mía cắt nhỏ. Chiều đi học về, bé chia đĩa mía mời ông bà và bố mẹ cùng ăn. Mía ngọt lịm làm cả nhà đều vui.',
        wordCount: 38
      },
      questions: [
        { id: 'w3v4-1', text: 'Chiếc đĩa trên bàn đựng quả gì?', answer: 'Quả mía', options: ['Quả cam', 'Quả mía', 'Quả lê', 'Quả táo'] },
        { id: 'w3v4-2', text: 'Tiếng nào trong bài có vần ia?', answer: 'đĩa, mía, chia', options: ['bàn, gỗ', 'đĩa, mía, chia', 'nhỏ, ngọt', 'nhà, vui'] },
        { id: 'w3v4-3', text: 'Tiếng nào trong bài có dấu ngã (~)?', answer: 'gỗ, đĩa', options: ['bà, mẹ', 'gỗ, đĩa', 'mía, nhỏ', 'ngọt, lịm'] }
      ]
    },
    coding: {
      targetWord: 'đĩa',
      maze: [['đ', ' ', ' '], [' ', 'ĩ', ' '], [' ', 'a', '🌀']],
      startPos: [0, 0], goalPos: [2, 2],
      instruction: 'Ghép 3 ký tự! Astro nhặt đ → ĩ → a → đến đích 🌀 ghép từ "đĩa"!'
    },
    sudoku3x3: {
      size: 3, symbols: ['🍽️', '🎋', '🪵'],
      initial: [[-1, 1, -1], [1, -1, 0], [-1, 0, -1]],
      solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]]
    },
    sudoku: {
      size: 4, symbols: ['🍽️', '🎋', '🪵', '🍊'],
      initial: [[1, -1, 3, -1], [-1, 0, -1, 2], [0, -1, 2, -1], [-1, 1, -1, 3]],
      solution: [[1, 2, 3, 0], [3, 0, 1, 2], [0, 3, 2, 1], [2, 1, 0, 3]]
    },
    memory: [
      { id: 1, type: 'text', val: '6+4', matchId: 2 },
      { id: 2, type: 'text', val: '10', matchId: 1 },
      { id: 3, type: 'text', val: '9-3', matchId: 4 },
      { id: 4, type: 'text', val: '6', matchId: 3 },
      { id: 5, type: 'text', val: 'đĩa', matchId: 6 },
      { id: 6, type: 'emoji', val: '🍽️', matchId: 5 },
      { id: 7, type: 'text', val: 'gỗ', matchId: 8 },
      { id: 8, type: 'emoji', val: '🪵', matchId: 7 }
    ],
    supermarket: {
      budget: 24,
      rule: { minItems: 3 },
      instruction: 'Em có 24 xu. Hãy mua ít nhất 3 món trái cây cho cả nhà nhé!',
      items: [
        { id: 'w3s41', name: 'Mía ngọt', emoji: '🎋', price: 5 },
        { id: 'w3s42', name: 'Dưa hấu', emoji: '🍉', price: 10 },
        { id: 'w3s43', name: 'Chùm nho', emoji: '🍇', price: 8 },
        { id: 'w3s44', name: 'Quả cam', emoji: '🍊', price: 4 },
        { id: 'w3s45', name: 'Quả xoài', emoji: '🥭', price: 6 }
      ]
    },
    patterns: [
      { type: 'number', text: 'Dãy số: 0, 3, 6, ?', sequence: [0, 3, 6, '?'], answer: '9', options: ['8', '9', '10'], hint: 'Mỗi số tăng thêm 3' },
      { type: 'shape', text: 'Hình tiếp theo?', sequence: ['🍽️', '🪵', '🎋', '🍽️', '🪵', '?'], answer: '🎋', options: ['🍽️', '🪵', '🎋'], hint: 'Đĩa - Gỗ - Mía' },
      { type: 'number', text: 'Điền số: 10, 9, 7, 4, ?', sequence: [10, 9, 7, 4, '?'], answer: '0', options: ['0', '1', '2'], hint: 'Trừ 1, trừ 2, trừ 3, trừ 4' },
      { type: 'shape', text: 'Tìm hình:', sequence: ['⭐', '⭐', '🌞', '⭐', '⭐', '?'], answer: '🌞', options: ['⭐', '🌞', '🌙'], hint: '2 sao rồi 1 mặt trời' },
      { type: 'number', text: 'Dãy: 2, 5, 4, 7, 6, ?', sequence: [2, 5, 4, 7, 6, '?'], answer: '9', options: ['8', '9', '10'], hint: 'Cộng 3 rồi trừ 1 luân phiên' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'Trên kệ sách: Sách Toán ở bên trái Sách Tiếng Việt. Sách Đạo Đức ở bên phải Sách Tiếng Việt. Quyển nào ở giữa?', answer: 'Sách Tiếng Việt', options: ['Sách Toán', 'Sách Tiếng Việt', 'Sách Đạo Đức'], explanation: 'Thứ tự trái → phải: Toán, Tiếng Việt, Đạo Đức' },
      { category: 'word', text: 'Mẹ chia đều 9 khúc mía cho 3 anh em. Mỗi người được mấy khúc?', answer: '3', options: ['2', '3', '4'], explanation: '3 + 3 + 3 = 9 khúc' },
      { category: 'spatial', text: 'Có một mảnh ghép hình vuông bị khuyết 1 góc tam giác nhỏ. Cần mảnh hình gì để lấp đầy?', answer: 'Hình tam giác nhỏ', options: ['Hình tròn', 'Hình tam giác nhỏ', 'Hình chữ nhật'], explanation: 'Khuyết góc tam giác thì cần mảnh tam giác vừa khít để bù vào' },
      { category: 'balance', text: '🍎 + 🍎 + 🍐 = 9, biết 🍐 = 3. Vậy 🍎 = ?', answer: '3', options: ['2', '3', '4'], explanation: '9 - 3 = 6 → 2 táo = 6 → 1 táo = 3' },
      { category: 'reverse', text: 'Số nào cộng 0 rồi trừ 2 thì được 6?', answer: '8', options: ['6', '7', '8'], explanation: '8 + 0 - 2 = 6' }
    ],
    advanced: [
      { id: 'w3a4-1', text: 'An chạy nhanh hơn Bình, Cường chạy chậm hơn Bình, Dũng chạy nhanh hơn An. Ai về nhất?', answer: 'Dũng', options: ['An', 'Bình', 'Dũng'] },
      { id: 'w3a4-2', text: 'Nếu cho trước các số 1, 9, 4, 6 thì hiệu giữa số lớn nhất và số bé nhất là:', answer: '8', options: ['7', '8', '9'] },
      { id: 'w3a4-3', text: 'Một sợi dây dài 10 cm, cắt đi 2 đoạn dài 3 cm. Sợi dây còn lại dài mấy cm?', answer: '4 cm', options: ['4 cm', '5 cm', '7 cm'] },
      { id: 'w3a4-4', text: 'Tiếng nào vừa có vần ia vừa có dấu ngã?', answer: 'đĩa', options: ['mía', 'đĩa', 'chia'] },
      { id: 'w3a4-5', text: 'Điền số: ? + 4 < 7 (chọn số lớn nhất có thể)', answer: '2', options: ['1', '2', '3'] }
    ],
    extraExercises: {
      review: [
        { text: 'Xếp tăng dần: 8, 3, 6', answer: '3, 6, 8', options: ['8, 6, 3', '3, 6, 8', '6, 3, 8'] },
        { text: 'Từ nào có vần ia?', answer: 'mía', options: ['mẹ', 'mía', 'mơ'] }
      ],
      practice: [
        { text: '5 + 3 ? 9 - 1', answer: '=', options: ['>', '<', '='] },
        { text: 'Từ nào có dấu ngã?', answer: 'gỗ', options: ['gà', 'gỗ', 'ghế'] }
      ],
      challenge: [
        { text: 'Có 10 bạn: 6 bạn mặc áo đỏ, số còn lại mặc áo xanh. Áo đỏ nhiều hơn áo xanh mấy bạn?', answer: '2', options: ['2', '4', '6'] },
        { text: '0 < ? < 3 có mấy số tự nhiên?', answer: '2', options: ['1', '2', '3'] }
      ]
    }
  },

  /* ===== TUẦN 3 - NGÀY 5 (Boss Fight) ===== */
  {
    week: 3, day: 5,
    dayName: 'Thứ Sáu',
    title: 'Chặng 5: Bạch tuộc Ngân Hà!',
    theme: '🛡️ Boss Fight - Tổng kết Tuần 3 (So sánh >, <, = & Âm ê, l, g, h, i, ia)',
    emoji: '🐙',
    difficulty: 3,
    curriculumRef: 'Ôn tập Tuần 3: So sánh PV10, bắc cầu logic, âm ê, l, g, h, i, ia, dấu ngã',
    isBossDay: true,
    bossEmoji: '🐙',
    bossName: 'Bạch tuộc Ngân Hà',
    bossFight: [
      { id: 'w3bf-1', text: 'Điền dấu: 9 ? 6', answer: '>', options: ['>', '<', '=', '+'] },
      { id: 'w3bf-2', text: 'Điền dấu: 3 + 5 ? 10 - 2', answer: '=', options: ['>', '<', '=', '+'] },
      { id: 'w3bf-3', text: 'Tiếng nào mang dấu ngã (~)?', answer: 'gỗ', options: ['gà', 'gỗ', 'hồ', 'lê'] },
      { id: 'w3bf-4', text: 'Tiếng nào có vần ia?', answer: 'đĩa', options: ['bế', 'hồ', 'đĩa', 'gà'] },
      { id: 'w3bf-5', text: 'An cao hơn Bình, Bình cao hơn Cường. Ai thấp nhất?', answer: 'Cường', options: ['An', 'Bình', 'Cường', 'Bằng nhau'] },
      { id: 'w3bf-6', text: 'Lan có 8 kẹo, Mai có 4 kẹo. Lan cho Mai mấy kẹo để hai bạn bằng nhau?', answer: '2', options: ['1', '2', '3', '4'] },
      { id: 'w3bf-7', text: 'Số liền giữa 7 và 9 là?', answer: '8', options: ['6', '7', '8', '10'] },
      { id: 'w3bf-8', text: 'Sắp xếp từ bé đến lớn: 10, 4, 7, 1', answer: '1, 4, 7, 10', options: ['10, 7, 4, 1', '1, 4, 7, 10', '1, 7, 4, 10', '4, 1, 7, 10'] },
      { id: 'w3bf-9', text: 'Hiệu của số lớn nhất và bé nhất trong 3, 9, 5 là:', answer: '6', options: ['4', '5', '6', '7'] },
      { id: 'w3bf-10', text: 'Có mấy số thỏa mãn 5 < ? < 9?', answer: '3', options: ['2', '3', '4', '5'] }
    ],
    basicMath: { title: 'Ôn tập so sánh PV10', instruction: 'So sánh thật nhanh!', questions: [
      { id: 'w3m5-1', text: '7 ? 9', answer: '<', options: ['>', '<', '='] },
      { id: 'w3m5-2', text: '4 + 6 ? 10', answer: '=', options: ['>', '<', '='] }
    ]},
    basicVietnamese: { title: 'Ôn tập Tuần 3', instruction: 'Đọc và trả lời!',
      passage: { title: 'Bàn gỗ bên hồ', text: 'Bên hồ có chiếc bàn gỗ nhỏ. Trên bàn đặt đĩa mía ngọt cho bé và chị.', wordCount: 18 },
      questions: [
        { id: 'w3v5-1', text: 'Chiếc bàn làm bằng gì?', answer: 'Bằng gỗ', options: ['Bằng gỗ', 'Bằng đá', 'Bằng nhựa'] },
        { id: 'w3v5-2', text: 'Trên bàn đặt gì?', answer: 'Đĩa mía', options: ['Đĩa lê', 'Đĩa mía', 'Đĩa cam'] }
      ]
    },
    coding: { targetWord: 'gỗ', maze: [['g', ' ', ' '], [' ', 'ỗ', ' '], [' ', ' ', '🌀']], startPos: [0, 0], goalPos: [2, 2], instruction: 'Ghép từ "gỗ"!' },
    sudoku3x3: { size: 3, symbols: ['🐙', '🌊', '🐚'], initial: [[0, -1, 2], [-1, 2, -1], [2, -1, 1]], solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]] },
    sudoku: { size: 4, symbols: ['🐙', '🌊', '🐚', '⭐'], initial: [[0, -1, 2, -1], [2, -1, -1, 1], [-1, 0, 3, -1], [3, -1, 1, -1]], solution: [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]] },
    memory: [
      { id: 1, type: 'text', val: '9>6', matchId: 2 }, { id: 2, type: 'text', val: 'Đúng', matchId: 1 },
      { id: 3, type: 'text', val: '3+7', matchId: 4 }, { id: 4, type: 'text', val: '10', matchId: 3 },
      { id: 5, type: 'text', val: 'gỗ', matchId: 6 }, { id: 6, type: 'emoji', val: '🪵', matchId: 5 },
      { id: 7, type: 'text', val: 'hồ', matchId: 8 }, { id: 8, type: 'emoji', val: '🏞️', matchId: 7 }
    ],
    supermarket: { budget: 25, instruction: 'Mua quà mừng chiến thắng Tuần 3!', items: [
      { id: 'w3s51', name: 'Vỏ ốc', emoji: '🐚', price: 7 },
      { id: 'w3s52', name: 'Kính lặn', emoji: '🥽', price: 11 },
      { id: 'w3s53', name: 'Sao biển', emoji: '⭐', price: 6 }
    ]},
    patterns: [
      { type: 'number', text: '1, 3, 5, 7, ?', sequence: [1, 3, 5, 7, '?'], answer: '9', options: ['8', '9', '10'], hint: 'Số lẻ tăng 2' }
    ],
    mathPuzzles: [
      { category: 'logic', text: 'Hoa nhiều kẹo hơn Mai, Mai nhiều hơn Lan. Ai ít nhất?', answer: 'Lan', options: ['Hoa', 'Mai', 'Lan'], explanation: 'Hoa > Mai > Lan' }
    ],
    advanced: [
      { id: 'w3a5-1', text: '5 + 3 ? 10 - 2', answer: '=', options: ['>', '<', '='] }
    ],
    extraExercises: {
      review: [{ text: '8 ? 5', answer: '>', options: ['>', '<', '='] }],
      practice: [{ text: '3 + 6 ? 10', answer: '<', options: ['>', '<', '='] }],
      challenge: [{ text: 'Hùng có 9 bi, cho Tuấn 2 bi thì 2 bạn bằng nhau. Ban đầu Tuấn có?', answer: '5', options: ['4', '5', '6'] }]
    }
  }
];
