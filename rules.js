/* Lingo Party — bộ luật thuần (một nguồn sự thật duy nhất).
   Trình duyệt dùng window.LingoRules; script kiểm thử Node dùng require('./rules.js').
   Hỗ trợ 6 dạng bài tập: mc (trắc nghiệm), builder (xếp thẻ từ / chữ cái),
   cloze (điền khuyết theo ngân từ), sort (phân loại), match (nối cặp), type (gõ đáp án). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./data.js'));
  else root.LingoRules = factory(root.LINGO_DATA);
})(typeof self !== 'undefined' ? self : this, function (DATA) {
  'use strict';

  const PRAISE = ['Tuyệt vời!', 'Chính xác!', 'Quá đỉnh!', 'Xuất sắc!', 'Chuẩn luôn!'];

  function levelPoints(level) {
    const q = DATA.LEVELS[level - 1];
    if (q.cefr === 'A1') return DATA.A1_POINTS;
    if (q.cefr === 'A2') return DATA.A2_POINTS;
    if (q.cefr === 'B1') return DATA.B1_POINTS;
    return DATA.A2_POINTS;
  }

  function chapterOf(level) {
    return Math.floor((Math.max(1, level) - 1) / DATA.ROUNDS_PER_CHAPTER) + 1;
  }

  /* Trạng thái mới cho một ván chơi. */
  function create() {
    return {
      level: 1,                 // 1..MAX_LEVEL (mỗi vòng là một câu hỏi)
      outcome: 'playing',       // playing | won | lost
      stars: DATA.START_STARS,  // ⭐ sao trợ giúp (dùng cho phao / cược / hồi sinh)
      energy: DATA.START_ENERGY,// ❤️ năng lượng (sai một câu mất 1)
      score: 0,
      streak: 0,                // chuỗi trả lời đúng liên tiếp
      firstTry: 0,              // số câu đúng ngay lần đầu
      hintUsed: false,          // đã dùng phao ở vòng hiện tại
      hintElim: -1,             // đáp án bị phao loại ở vòng hiện tại (chỉ mc)
      wrongOpts: [],            // đáp án đã chọn sai ở vòng hiện tại (chỉ mc)
      wrongTries: 0,            // số lần sai ở vòng hiện tại
      betPlaced: false,         // đã cược sao ở câu Chung kết
      betUsed: false,           // đã từng cược sao trong ván (cho solutionKey)
      builder: [],              // thứ tự thẻ đã xếp (builder)
      fills: [],                // các từ trong ngân từ đã điền (cloze)
      placed: [],               // nhóm đã chọn cho từng mục (sort): -1 = chưa xếp
      links: [],                // cặp đã nối (match): -1 = chưa nối
      sel: 0,                   // mục bên trái đang được chọn (match)
      answers: [],              // cấu hình đáp án đã chọn của từng vòng
      spoken: [],               // đã nhận thưởng luyện nói ở vòng nào
      spokenBonus: 0,
      action: 'start'
    };
  }

  function reset(S) {
    const fresh = create();
    for (const k of Object.keys(S)) delete S[k];
    Object.assign(S, fresh);
    S.action = 'reset';
    return S;
  }

  function currentQuestion(S) {
    return DATA.LEVELS[S.level - 1];
  }

  function clearLevelFlags(S) {
    S.hintUsed = false;
    S.hintElim = -1;
    S.wrongOpts = [];
    S.wrongTries = 0;
    S.betPlaced = false;
    S.builder = [];
    S.fills = [];
    S.placed = [];
    S.links = [];
    S.sel = 0;
  }

  /* Khởi tạo mảng tiến trình riêng của từng dạng bài (sort / match). */
  function ensureProgress(S, q) {
    if (q.kind === 'sort' && S.placed.length !== q.items.length) {
      S.placed = q.items.map(function () { return -1; });
    }
    if (q.kind === 'match' && S.links.length !== q.left.length) {
      S.links = q.left.map(function () { return -1; });
      S.sel = 0;
    }
  }

  /* Điểm dự kiến của câu hiện tại nếu trả lời đúng (hiển thị công khai trên HUD). */
  function nextReward(S) {
    if (S.outcome !== 'playing') return 0;
    const q = currentQuestion(S);
    const base = levelPoints(S.level);
    const bonus = S.streak >= 1 ? DATA.STREAK_BONUS : 0;
    const doubled = q.finale === true && S.betPlaced === true;
    return { base: base, bonus: bonus, total: (base + bonus) * (doubled ? DATA.BET_MULT : 1), doubled: doubled };
  }

  function isOut(S, idx) {
    return S.hintElim === idx || S.wrongOpts.indexOf(idx) !== -1;
  }

  /* Chung: cộng điểm, tăng chuỗi, ghi đáp án, chuyển vòng hoặc thắng. */
  function awardAndAdvance(S, q, answerStr, doubled) {
    const base = levelPoints(S.level);
    const nextStreak = S.streak + 1;
    const bonus = nextStreak >= 2 ? DATA.STREAK_BONUS : 0;
    const gain = (base + bonus) * (doubled ? DATA.BET_MULT : 1);
    S.score += gain;
    S.streak = nextStreak;
    if (S.wrongTries === 0) S.firstTry += 1;
    S.answers[S.level - 1] = answerStr;
    const finished = S.level;
    clearLevelFlags(S);
    if (finished >= DATA.MAX_LEVEL) {
      S.outcome = 'won';
      S.action = 'win';
      return { kind: 'won', gain: gain, base: base, bonus: bonus, doubled: doubled, q: q, level: finished };
    }
    S.level = finished + 1;
    S.action = 'correct';
    return { kind: 'correct', gain: gain, base: base, bonus: bonus, doubled: doubled, q: q, level: finished };
  }

  /* Chung: trả lời sai — mất 1 ❤️, đứt chuỗi; hết ❤️ thì thua. */
  function fail(S, q, picked) {
    S.energy = Math.max(0, S.energy - 1);
    S.streak = 0;
    S.wrongTries += 1;
    S.action = 'miss';
    if (picked !== undefined) S.wrongOpts.push(picked);
    if (S.energy <= 0) {
      S.outcome = 'lost';
      S.action = 'lose';
      return { kind: 'lost', q: q, picked: picked };
    }
    return { kind: 'wrong', q: q, picked: picked };
  }

  /* ── mc: chọn đáp án trắc nghiệm ── */
  function applyAnswer(S, idx) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q || q.kind !== 'mc') return { kind: 'ignored' };
    if (!Number.isInteger(idx) || idx < 0 || idx >= q.options.length) return { kind: 'ignored' };
    if (isOut(S, idx)) return { kind: 'ignored' };

    if (idx === q.answer) {
      return awardAndAdvance(S, q, String(idx), q.finale === true && S.betPlaced === true);
    }
    return fail(S, q, idx);
  }

  /* ── builder: đặt thẻ từ / chữ cái; tự chấm khi đủ thẻ ── */
  function applyChip(S, chipIdx) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q || q.kind !== 'builder') return { kind: 'ignored' };
    if (!Number.isInteger(chipIdx) || chipIdx < 0 || chipIdx >= q.chips.length) return { kind: 'ignored' };
    if (S.builder.indexOf(chipIdx) !== -1) return { kind: 'ignored' };
    if (S.builder.length >= q.chips.length) return { kind: 'ignored' };

    S.builder.push(chipIdx);
    if (S.builder.length < q.chips.length) {
      S.action = 'chip';
      return { kind: 'chip', q: q, placed: S.builder.length, total: q.chips.length };
    }

    const picked = S.builder.slice();
    let correct;
    if (q.unit === 'letters') {
      /* Chữ cái trùng nhau (a, n, a…) nên chấm theo từ ghép được, không theo vị trí thẻ. */
      const word = picked.map(function (c) { return q.chips[c]; }).join('');
      correct = word.toLowerCase() === String(q.sentence).trim().toLowerCase();
    } else {
      correct = picked.every(function (c, i) { return c === q.order[i]; });
    }
    if (correct) {
      return awardAndAdvance(S, q, picked.join('.'), q.finale === true && S.betPlaced === true);
    }
    const res = fail(S, q);
    S.builder = [];
    return res;
  }

  /* ── cloze: điền từ trong ngân từ vào chỗ trống theo thứ tự ── */
  function applyBlank(S, bankIdx) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q || q.kind !== 'cloze') return { kind: 'ignored' };
    if (!Number.isInteger(bankIdx) || bankIdx < 0 || bankIdx >= q.bank.length) return { kind: 'ignored' };
    if (S.fills.length >= q.answers.length) return { kind: 'ignored' };

    S.fills.push(bankIdx);
    if (S.fills.length < q.answers.length) {
      S.action = 'fill';
      return { kind: 'fill', q: q, placed: S.fills.length, total: q.answers.length };
    }

    const picked = S.fills.slice();
    const correct = picked.every(function (b, i) { return b === q.answers[i]; });
    if (correct) {
      return awardAndAdvance(S, q, picked.join('.'), q.finale === true && S.betPlaced === true);
    }
    const res = fail(S, q);
    S.fills = [];
    return res;
  }

  /* ── sort: chọn nhóm cho từng mục; tự chấm khi mọi mục đã có nhóm ── */
  function applySort(S, itemIdx, bucketIdx) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q || q.kind !== 'sort') return { kind: 'ignored' };
    ensureProgress(S, q);
    if (!Number.isInteger(itemIdx) || itemIdx < 0 || itemIdx >= q.items.length) return { kind: 'ignored' };
    if (!Number.isInteger(bucketIdx) || bucketIdx < 0 || bucketIdx >= q.buckets.length) return { kind: 'ignored' };
    if (S.placed[itemIdx] !== -1) return { kind: 'ignored' };

    S.placed[itemIdx] = bucketIdx;
    const count = S.placed.filter(function (b) { return b !== -1; }).length;
    if (count < q.items.length) {
      S.action = 'place';
      return { kind: 'place', q: q, placed: count, total: q.items.length };
    }

    const picked = S.placed.slice();
    const correct = picked.every(function (b, i) { return b === q.items[i].bucket; });
    if (correct) {
      return awardAndAdvance(S, q, picked.join('.'), q.finale === true && S.betPlaced === true);
    }
    const res = fail(S, q);
    S.placed = q.items.map(function () { return -1; });
    return res;
  }

  /* ── match: chọn mục bên trái (tùy chọn) rồi chọn mục bên phải để nối ── */
  function applyMatchLeft(S, leftIdx) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q || q.kind !== 'match') return { kind: 'ignored' };
    ensureProgress(S, q);
    if (!Number.isInteger(leftIdx) || leftIdx < 0 || leftIdx >= q.left.length) return { kind: 'ignored' };
    if (S.links[leftIdx] !== -1) return { kind: 'ignored' };
    S.sel = leftIdx;
    S.action = 'select';
    return { kind: 'select', q: q, sel: leftIdx };
  }

  function applyMatchRight(S, rightIdx) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q || q.kind !== 'match') return { kind: 'ignored' };
    ensureProgress(S, q);
    if (!Number.isInteger(rightIdx) || rightIdx < 0 || rightIdx >= q.right.length) return { kind: 'ignored' };
    if (S.links.indexOf(rightIdx) !== -1) return { kind: 'ignored' };
    let active = S.sel;
    if (!Number.isInteger(active) || active < 0 || active >= q.left.length || S.links[active] !== -1) {
      active = S.links.indexOf(-1);
      if (active === -1) return { kind: 'ignored' };
      S.sel = active;
    }

    S.links[active] = rightIdx;
    const count = S.links.filter(function (v) { return v !== -1; }).length;
    if (count < q.left.length) {
      let next = -1;
      for (let k = 1; k <= q.left.length; k++) {
        const j = (active + k) % q.left.length;
        if (S.links[j] === -1) { next = j; break; }
      }
      S.sel = next === -1 ? 0 : next;
      S.action = 'link';
      return { kind: 'link', q: q, sel: S.sel, placed: count, total: q.left.length };
    }

    const picked = S.links.slice();
    const correct = picked.every(function (r, i) { return r === q.answer[i]; });
    if (correct) {
      return awardAndAdvance(S, q, picked.join('.'), q.finale === true && S.betPlaced === true);
    }
    const res = fail(S, q);
    S.links = q.left.map(function () { return -1; });
    S.sel = 0;
    return res;
  }

  /* ── type: gõ đáp án (không phân biệt hoa thường, bỏ khoảng trắng thừa) ── */
  function normalizeText(text) {
    return String(text == null ? '' : text).trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function applyType(S, text) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q || q.kind !== 'type') return { kind: 'ignored' };
    const norm = normalizeText(text);
    if (!norm) return { kind: 'ignored' };
    const ok = q.accept.some(function (a) { return normalizeText(a) === norm; });
    if (ok) return awardAndAdvance(S, q, norm, false);
    S.typed = true;
    return fail(S, q);
  }

  /* Xoá phần đang làm dở (không tốn gì). */
  function applyClear(S) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q) return { kind: 'ignored' };
    ensureProgress(S, q);
    if (q.kind === 'builder' && S.builder.length) {
      S.builder = [];
    } else if (q.kind === 'cloze' && S.fills.length) {
      S.fills = [];
    } else if (q.kind === 'sort' && S.placed.some(function (b) { return b !== -1; })) {
      S.placed = q.items.map(function () { return -1; });
    } else if (q.kind === 'match' && S.links.some(function (v) { return v !== -1; })) {
      S.links = q.left.map(function () { return -1; });
      S.sel = 0;
    } else {
      return { kind: 'ignored' };
    }
    S.action = 'clear';
    return { kind: 'clear', q: q };
  }

  /* 💡 Phao trợ giúp: tốn 1 ⭐, hiện gợi ý và loại 1 đáp án sai (vòng trắc nghiệm). */
  function applyHint(S) {
    if (S.outcome !== 'playing' || S.hintUsed || S.stars < 1) return { kind: 'ignored' };
    const q = currentQuestion(S);
    S.stars -= 1;
    S.hintUsed = true;
    if (q.kind === 'mc') {
      let pick = -1;
      if (Number.isInteger(q.eliminate) && q.eliminate !== q.answer && !isOut(S, q.eliminate)) pick = q.eliminate;
      else {
        for (let j = 0; j < q.options.length; j++) {
          if (j !== q.answer && !isOut(S, j)) { pick = j; break; }
        }
      }
      S.hintElim = pick;
    }
    S.action = 'hint';
    return { kind: 'hint', q: q, eliminated: S.hintElim, stars: S.stars };
  }

  /* ⭐ Cược sao ở câu Chung kết: tốn 1 ⭐, nhân đôi điểm thưởng của vòng cuối. */
  function applyBet(S) {
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    const q = currentQuestion(S);
    if (!q.finale || S.betPlaced || S.stars < 1) return { kind: 'ignored' };
    S.stars -= 1;
    S.betPlaced = true;
    S.betUsed = true;
    S.action = 'bet';
    return { kind: 'bet', q: q, stars: S.stars };
  }

  /* Thưởng luyện nói thành công (mỗi vòng tối đa một lần). */
  function applySpeakBonus(S) {
    const i = S.level - 1;
    if (S.outcome !== 'playing') return { kind: 'ignored' };
    if (S.spoken[i]) return { kind: 'ignored' };
    S.spoken[i] = true;
    S.spokenBonus += DATA.SPEAK_BONUS;
    S.score += DATA.SPEAK_BONUS;
    S.action = 'speak';
    return { kind: 'speak', gain: DATA.SPEAK_BONUS };
  }

  /* 💫 Hồi sinh sau khi hết năng lượng: tốn 1 ⭐, hồi 2 ❤️, chơi tiếp tại chỗ. */
  function applyRevive(S) {
    if (S.outcome !== 'lost' || S.stars < 1) return { kind: 'ignored' };
    S.stars -= 1;
    S.energy = DATA.REVIVE_ENERGY;
    S.outcome = 'playing';
    S.action = 'revive';
    return { kind: 'revive', energy: S.energy, stars: S.stars };
  }

  function payoffOf(S) {
    return { score: S.score, stars: S.stars, energy: S.energy, firstTry: S.firstTry };
  }

  /* Khoá lời giải suy ra từ cấu hình đã chọn khi thắng (không chứa số vòng/level ID). */
  function solutionKey(S) {
    const picks = [];
    for (let i = 0; i < DATA.MAX_LEVEL; i++) picks.push(S.answers[i] == null ? '-' : String(S.answers[i]));
    return picks.join('|') + (S.betUsed ? '|bet' : '');
  }

  /* Dữ liệu công khai cho window.gameState (nhỏ, JSON-compatible). */
  function publish(S) {
    const q = S.outcome === 'won' ? DATA.LEVELS[DATA.MAX_LEVEL - 1] : currentQuestion(S);
    const st = {
      game: 'lingo-party',
      level: S.level,
      maxLevel: DATA.MAX_LEVEL,
      chapter: chapterOf(S.level),
      outcome: S.outcome,
      skill: q.skill,
      cefr: q.cefr,
      kind: q.kind,
      stars: S.stars,
      energy: S.energy,
      score: S.score,
      streak: S.streak,
      firstTry: S.firstTry,
      hintUsed: S.hintUsed,
      betPlaced: S.betPlaced,
      builder: S.builder.slice(),
      fills: S.fills.slice(),
      placed: S.placed.slice(),
      links: S.links.slice(),
      action: S.action,
      payoff: payoffOf(S)
    };
    if (S.outcome === 'won') {
      st.settlement = payoffOf(S);
      st.solutionKey = solutionKey(S);
    }
    return st;
  }

  return {
    PRAISE: PRAISE,
    create: create,
    reset: reset,
    currentQuestion: currentQuestion,
    chapterOf: chapterOf,
    levelPoints: levelPoints,
    nextReward: nextReward,
    isOut: isOut,
    applyAnswer: applyAnswer,
    applyChip: applyChip,
    applyBlank: applyBlank,
    applySort: applySort,
    applyMatchLeft: applyMatchLeft,
    applyMatchRight: applyMatchRight,
    applyType: applyType,
    applyClear: applyClear,
    applyHint: applyHint,
    applyBet: applyBet,
    applySpeakBonus: applySpeakBonus,
    applyRevive: applyRevive,
    payoffOf: payoffOf,
    solutionKey: solutionKey,
    publish: publish
  };
});
