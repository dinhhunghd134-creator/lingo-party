/* Lingo Party — giao diện & điều khiển trò chơi.
   Mọi thay đổi luật đi qua LingoRules (rules.js) để trạng thái luôn nhất quán.
   Chế độ: 'race' (số vòng theo DATA.MAX_LEVEL) và 'practice' (phòng luyện tập theo DATA.BANK.length). */
(function () {
  'use strict';

  var DATA = window.LINGO_DATA;
  var R = window.LingoRules;
  var S = R.create();   // ván đua chính
  var PS = null;        // câu đang luyện trong phòng luyện tập

  var KEYS = ['A', 'B', 'C', 'D'];
  var OPT_COLORS = ['#ff5d7a', '#f59e0b', '#12b8a0', '#4f8dff'];
  var BUCKET_COLORS = ['#4f8dff', '#ff8a3d', '#16b8a0', '#b07cff'];
  var KIND_ICON = { mc: '🔘', builder: '🧩', cloze: '✏️', sort: '🗂️', match: '🔗', type: '⌨️' };
  var PRAISE = R.PRAISE;
  var WRONG_HOST = ['Ối, chưa đúng rồi!', 'Tiếc quá, chưa đúng!', 'Suýt đúng rồi!'];
  var reducedMotion = false;
  try { reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var els = {
    hudRound: $('#hud-round'), track: $('#track'),
    hudStars: $('#hud-stars'), hudHearts: $('#hud-hearts'), hudScore: $('#hud-score'), hudEnergyText: $('#hud-energy-text'),
    resStars: $('#res-stars'), resEnergy: $('#res-energy'), resScore: $('#res-score'),
    stage: $('#stage'), qPanel: $('#q-panel'), controls: $('#controls'),
    toastLayer: $('#toast-layer'), fxLayer: $('#fx-layer'), overlay: $('#overlay'),
    hostSay: $('#host-say'), hostSub: $('#host-sub'), soundBtn: $('#sound-btn'), resetBtn: $('#reset-btn'),
    practiceBtn: $('#practice-btn')
  };

  var INTRO = {
    say: 'Chào mừng tới Lingo Party! Vượt qua ' + DATA.MAX_LEVEL + ' vòng (' + DATA.CHAPTERS.length + ' chặng) để thành nhà vô địch nhé!',
    sub: 'Mỗi vòng là một thử thách Nghe, Đọc, Viết, Nói với 6 dạng bài tập. Bấm “Phòng luyện tập” để luyện thêm ' + DATA.BANK.length + ' câu!'
  };

  var PRACTICE_KEY = 'lingo-party-practice-v1';
  function loadPracticeDone() {
    try {
      var raw = window.localStorage.getItem(PRACTICE_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) { return {}; }
  }
  function savePracticeDone() {
    try { window.localStorage.setItem(PRACTICE_KEY, JSON.stringify(ui.practice.done)); } catch (e) {}
  }

  /* Bài thi tốt nghiệp A1/A2 dùng khóa lưu riêng, hoàn toàn tách khỏi ván đua và phòng luyện tập. */
  var GRAD_KEY = 'lingo-party-graduation-v1';
  var GRAD = DATA.GRAD_EXAM || { size: 20, perSkill: 5, passPercent: 80 };
  function gradNeed() { return Math.ceil((GRAD.size * GRAD.passPercent) / 100); }
  function loadGradRecords() {
    var out = {};
    try {
      var raw = window.localStorage.getItem(GRAD_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      if (obj && typeof obj === 'object') {
        ['A1', 'A2'].forEach(function (lv) {
          var r = obj[lv];
          if (!r || typeof r !== 'object') return;
          out[lv] = {
            passed: !!r.passed,
            best: (typeof r.best === 'number' && isFinite(r.best)) ? Math.max(0, Math.min(GRAD.size, Math.round(r.best))) : 0,
            attempts: (typeof r.attempts === 'number' && isFinite(r.attempts)) ? Math.max(0, Math.round(r.attempts)) : 0
          };
        });
      }
    } catch (e) { out = {}; }
    return out;
  }
  function saveGradRecords() {
    try { window.localStorage.setItem(GRAD_KEY, JSON.stringify(ui.grad.records)); } catch (e) {}
  }
  function gradRecord(level) {
    return ui.grad.records[level] || { passed: false, best: 0, attempts: 0 };
  }

  var ui = {
    soundOn: true,
    hostText: INTRO.say,
    hostSub: INTRO.sub,
    mic: { keyShown: '', status: '', cls: '', showSelf: false, listening: false },
    fallbackId: '',
    shakeOnce: false,
    lastOutcome: 'playing',
    confettiSeed: 20261227,
    eqTimer: null,
    mode: 'race',
    typeDraft: '',
    raceHost: null,
    practice: {
      filterSkill: 'all', filterKind: 'all', filterCefr: 'all', id: null, q: null, hub: true,
      done: loadPracticeDone(), doneNow: false, feedback: null
    },
    grad: { records: loadGradRecords() },
    exam: { state: null }
  };

  /* Trạng thái đang thao tác: ván đua, câu luyện tập hay bài thi tốt nghiệp. */
  function A() {
    if (ui.mode === 'exam' && ui.exam.state) return ui.exam.state;
    return (ui.mode === 'practice' && PS) ? PS : S;
  }
  function isPractice() { return ui.mode === 'practice'; }
  function isExam() { return ui.mode === 'exam' && !!ui.exam.state; }
  var origLevel0 = DATA.LEVELS[0];
  /* Câu hiện tại của chế độ đang chơi (ván đua lấy từ LEVELS, luyện tập / thi lấy từ BANK). */
  function qOf(st) {
    if (isExam()) return R.examCurrent(ui.exam.state);
    return isPractice() ? ui.practice.q : R.currentQuestion(st);
  }
  function bankItem(id) {
    for (var i = 0; i < DATA.BANK.length; i++) if (DATA.BANK[i].id === id) return DATA.BANK[i];
    return null;
  }
  function practiceDoneCount() {
    var n = 0;
    for (var id in ui.practice.done) { if (ui.practice.done[id] && bankItem(id)) n++; }
    return n;
  }
  function filteredBank() {
    var fs = ui.practice.filterSkill, fk = ui.practice.filterKind, fc = ui.practice.filterCefr;
    return DATA.BANK.filter(function (q) {
      return (fs === 'all' || q.skill === fs) && (fk === 'all' || q.kind === fk) && (fc === 'all' || q.cefr === fc);
    });
  }

  /* =========================================================
     Hiệu ứng âm thanh ngắn (WebAudio, không cần tệp ngoài)
     ========================================================= */
  var audioCtx = null;
  function ctx() {
    if (!ui.soundOn) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === 'suspended') { try { audioCtx.resume(); } catch (e) {} }
      return audioCtx;
    } catch (e) { return null; }
  }
  function tone(freq, delay, dur, type, vol) {
    var c = ctx();
    if (!c) return;
    try {
      var t0 = c.currentTime + delay;
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.07, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  var SFX = {
    click: function () { tone(520, 0, 0.06, 'triangle', 0.045); },
    pop: function () { tone(660, 0, 0.07, 'sine', 0.05); tone(920, 0.05, 0.09, 'sine', 0.045); },
    correct: function () { tone(659.25, 0, 0.13, 'triangle', 0.075); tone(783.99, 0.09, 0.13, 'triangle', 0.075); tone(1046.5, 0.18, 0.22, 'triangle', 0.085); },
    wrong: function () { tone(233, 0, 0.15, 'sawtooth', 0.04); tone(174.6, 0.13, 0.22, 'sawtooth', 0.04); },
    hint: function () { tone(880, 0, 0.1, 'sine', 0.055); tone(1174.7, 0.08, 0.16, 'sine', 0.055); },
    win: function () { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) { tone(f, i * 0.11, 0.28, 'triangle', 0.08); }); },
    lose: function () { [392, 329.6, 261.6, 196].forEach(function (f, i) { tone(f, i * 0.14, 0.3, 'sine', 0.065); }); }
  };

  /* =========================================================
     Giọng đọc tiếng Anh (Web Speech API — TTS)
     ========================================================= */
  var synth = (typeof window !== 'undefined' && 'speechSynthesis' in window) ? window.speechSynthesis : null;
  var ttsBroken = !synth || typeof window.SpeechSynthesisUtterance === 'undefined';
  var voices = [];
  var speakToken = 0;
  function loadVoices() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) {
    loadVoices();
    try { synth.addEventListener('voiceschanged', loadVoices); } catch (e) {}
  }
  function pickVoice() {
    if (!voices.length) loadVoices();
    var en = [];
    for (var i = 0; i < voices.length; i++) { if (/^en([-_]|$)/i.test(voices[i].lang || '')) en.push(voices[i]); }
    var best = null;
    for (var j = 0; j < en.length; j++) { if (/en[-_]US/i.test(en[j].lang) && /google|natural|samantha|zira|aria|jenny/i.test(en[j].name)) { best = en[j]; break; } }
    if (!best) for (var k = 0; k < en.length; k++) { if (/en[-_]US/i.test(en[k].lang)) { best = en[k]; break; } }
    if (!best) for (var m = 0; m < en.length; m++) { if (/en[-_]GB/i.test(en[m].lang)) { best = en[m]; break; } }
    return best || en[0] || null;
  }
  function stopSpeaking() {
    speakToken++;
    try { if (synth) synth.cancel(); } catch (e) {}
  }
  function speak(text, rate, opts) {
    opts = opts || {};
    if (!ui.soundOn) { toast('🔇 Âm thanh đang tắt — bật ở nút “Âm thanh” nhé!', 'info'); return false; }
    if (ttsBroken) { if (opts.onFail) opts.onFail(); return false; }
    var token = ++speakToken;
    try {
      synth.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = rate || 0.95; u.pitch = 1.02; u.volume = 1;
      var v = pickVoice(); if (v) u.voice = v;
      var finished = false;
      function finish(ok) {
        if (finished || token !== speakToken) return;
        finished = true;
        if (!ok && opts.onFail) opts.onFail();
        if (opts.onEnd) opts.onEnd();
      }
      u.onend = function () { finish(true); };
      u.onerror = function (ev) {
        var err = ev && ev.error;
        if (token !== speakToken || err === 'interrupted' || err === 'canceled') return;
        finish(false);
      };
      synth.speak(u);
      if (opts.onStart) opts.onStart();
      setTimeout(function () { if (!finished && token === speakToken) { finished = true; if (opts.onEnd) opts.onEnd(); } }, Math.min(12000, 1100 + (text.length * 95) / Math.max(0.5, rate)));
      return true;
    } catch (e) {
      ttsBroken = true;
      if (opts.onFail) opts.onFail();
      return false;
    }
  }

  /* =========================================================
     Nhận diện giọng nói (Web Speech API — STT, có dự phòng)
     ========================================================= */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var recog = null;
  function normalizeWords(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function matchSpeech(transcript, say) {
    var words = normalizeWords(transcript).split(' ').filter(Boolean);
    var hits = [];
    for (var i = 0; i < say.keywords.length; i++) {
      var k = normalizeWords(say.keywords[i]);
      var hit = false;
      for (var j = 0; j < words.length; j++) {
        var w = words[j].replace(/'/g, '');
        if (w === k) { hit = true; break; }
        if (k.length >= 4 && w.length >= 3 && (w.indexOf(k) === 0 || k.indexOf(w) === 0)) { hit = true; break; }
      }
      if (hit) hits.push(say.keywords[i]);
    }
    return { score: say.keywords.length ? hits.length / say.keywords.length : 0, hits: hits };
  }
  function micDone(st, q) {
    if (isExam()) return !!st.spoken;
    return !!(st.spoken && st.spoken[(isPractice() ? 0 : st.level) - 1]);
  }
  function defaultMicStatus(q, done) {
    if (isExam()) {
      if (done) return '✅ Đã luyện nói câu này!';
      if (!q || q.skill !== 'speak') return '';
      return 'Luyện nói tự do: bấm “Nói theo” rồi đọc to câu tiếng Anh (không tính điểm thi).';
    }
    if (done) return '✅ Bạn đã nhận +5 điểm luyện nói của câu này!';
    if (!q || q.skill !== 'speak') return '';
    return 'Bấm “Nói theo” rồi đọc to câu tiếng Anh để nhận +5 điểm luyện nói.';
  }
  function resetMic() {
    ui.mic = { keyShown: '', status: '', cls: '', showSelf: false, listening: false };
  }
  function setMic(cls, text, showSelf) {
    ui.mic.cls = cls || '';
    ui.mic.status = text || '';
    if (showSelf) ui.mic.showSelf = true;
    syncMic();
  }
  function syncMic() {
    var statusEl = document.getElementById('mic-status');
    var btn = document.getElementById('mic-btn');
    var self = document.getElementById('mic-self');
    var st = A();
    var q = qOf(st);
    if (!q) return;
    var done = micDone(st, q);
    if (statusEl) {
      statusEl.textContent = ui.mic.status || defaultMicStatus(q, done);
      statusEl.className = 'mic-status' + (ui.mic.cls ? ' ' + ui.mic.cls : '');
    }
    if (btn) {
      btn.classList.toggle('is-listening', !!ui.mic.listening);
      btn.textContent = ui.mic.listening ? '⏹️ Đang nghe…' : '🎤 Nói theo';
      btn.disabled = done || st.outcome !== 'playing' || questionLocked();
    }
    if (self) {
      self.hidden = !(ui.mic.showSelf && !done && st.outcome === 'playing' && !questionLocked());
      self.disabled = done;
    }
  }
  function awardSpeakBonus(transcript) {
    var st = A();
    var q = qOf(st);
    if (isExam()) {
      var gev = R.examAction(st, { type: 'speak' });
      if (gev.kind !== 'speak') return;
      SFX.pop();
      var gsay = q.say || { text: '', keywords: [] }, gm = matchSpeech(transcript || '', gsay);
      var gmsg = transcript ? ('✅ Nghe được: “' + transcript + '” (' + gm.hits.length + '/' + gsay.keywords.length + ' từ khoá)') : '✅ Đã ghi nhận phần luyện nói!';
      ui.mic.listening = false;
      setMic('ok', gmsg);
      toast('🎤 Đã luyện nói câu này!', 'ok');
      setHost('Luyện nói tốt lắm!', 'Phần luyện nói tự do không tính điểm — hãy chọn đáp án đúng cho câu hỏi nhé.');
      render();
      return;
    }
    var ev = R.applySpeakBonus(st);
    if (ev.kind !== 'speak') return;
    SFX.correct(); bump('score'); burstConfetti(16);
    toast('🎤 +' + ev.gain + ' điểm luyện nói!', 'ok');
    var say = q.say;
    var m = matchSpeech(transcript || '', say);
    var msg = transcript ? ('✅ Nghe được: “' + transcript + '” (' + m.hits.length + '/' + say.keywords.length + ' từ khoá)') : '✅ Đã ghi nhận phần luyện nói!';
    ui.mic.listening = false;
    setMic('ok', msg);
    setHost('Phát âm tốt lắm! +' + ev.gain + ' điểm cho phần luyện nói.', 'Bạn có thể bấm “Nghe mẫu” để so sánh ngữ điệu.');
    render();
  }
  function onMic() {
    var st = A();
    var q = qOf(st);
    if (!q || q.skill !== 'speak' || st.outcome !== 'playing') return;
    if (questionLocked()) return;
    if (micDone(st, q)) { setMic('ok', defaultMicStatus(q, true)); return; }
    if (!SR) {
      setMic('err', 'Trình duyệt này không hỗ trợ nhận diện giọng nói. Hãy nói to theo mẫu rồi bấm “Tôi đã nói đúng” nhé!', true);
      return;
    }
    if (ui.mic.listening) { try { if (recog) recog.stop(); } catch (e) {} return; }
    var ref = st, refKey = st.level + ':' + q.id;
    try {
      recog = new SR();
      recog.lang = 'en-US'; recog.interimResults = false; recog.maxAlternatives = 4; recog.continuous = false;
      var handled = false;
      var timer = null;
      var stillHere = function () { return A() === ref && qOf(ref) && qOf(ref).id === q.id; };
      recog.onstart = function () {
        if (!stillHere() || ref.outcome !== 'playing') return;
        ui.mic.listening = true;
        setMic('', '🎙️ Đang nghe… Hãy nói to câu tiếng Anh trên màn hình!', true);
      };
      recog.onresult = function (ev) {
        if (handled || !stillHere() || ref.outcome !== 'playing') return;
        handled = true;
        var say = q.say, best = null;
        try {
          var res = ev.results[0];
          for (var i = 0; i < res.length; i++) {
            var cand = res[i].transcript || '';
            var m = matchSpeech(cand, say);
            if (!best || m.score > best.score) best = { text: cand.trim(), score: m.score, hits: m.hits };
          }
        } catch (e) { best = null; }
        ui.mic.listening = false;
        if (best && best.score >= say.need) awardSpeakBonus(best.text);
        else setMic('err', '🔁 Nghe được: “' + (best ? best.text : '') + '” — chưa đủ từ khoá. Nghe mẫu rồi thử lại nhé!');
      };
      recog.onerror = function (ev) {
        if (!stillHere()) return;
        ui.mic.listening = false;
        var code = (ev && ev.error) || '';
        if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'language-not-supported') {
          setMic('err', 'Micro chưa được cấp quyền hoặc không khả dụng. Hãy nói to theo mẫu rồi bấm “Tôi đã nói đúng” nhé!', true);
        } else if (code === 'network') {
          setMic('err', 'Không kết nối được dịch vụ nhận diện giọng nói. Hãy nói to theo mẫu rồi bấm “Tôi đã nói đúng” nhé!', true);
        } else if (code === 'no-speech' || code === 'audio-capture' || code === 'aborted') {
          setMic('', 'Mình chưa nghe rõ. Bạn thử bấm “Nói theo” và nói to hơn nhé!');
        } else {
          setMic('err', 'Chưa nhận diện được giọng nói. Bạn thử lại hoặc bấm “Tôi đã nói đúng” nhé!', true);
        }
      };
      recog.onend = function () {
        if (timer) { clearTimeout(timer); timer = null; }
        if (!stillHere()) { ui.mic.listening = false; return; }
        if (ui.mic.listening) {
          ui.mic.listening = false;
          if (handled) syncMic();
          else setMic('err', 'Mình chưa nghe rõ. Bạn thử lại hoặc bấm “Tôi đã nói đúng” nhé!', true);
        }
      };
      recog.start();
      timer = setTimeout(function () { if (ui.mic.listening) { try { recog.stop(); } catch (e) {} } }, 7000);
      ui.mic.listening = true;
      setMic('', '🎙️ Đang nghe… Hãy nói to câu tiếng Anh trên màn hình!', true);
    } catch (e) {
      ui.mic.listening = false;
      setMic('err', 'Không bật được micro. Hãy nói to theo mẫu rồi bấm “Tôi đã nói đúng” nhé!', true);
    }
  }
  function onSelfCheck() {
    var st = A();
    var q = qOf(st);
    if (!q || q.skill !== 'speak' || st.outcome !== 'playing') return;
    if (questionLocked()) return;
    if (micDone(st, q)) return;
    var ref = st;
    if (recog) { try { recog.abort(); } catch (e) {} }
    if (A() !== ref) return;
    awardSpeakBonus('');
  }

  /* =========================================================
     Toast, hiệu ứng, cập nhật HUD
     ========================================================= */
  function toast(text, kind, ms) {
    while (els.toastLayer.firstChild) els.toastLayer.removeChild(els.toastLayer.firstChild);
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || 'info') + (ms && ms > 1600 ? ' long' : '');
    el.textContent = text;
    els.toastLayer.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ms || 1450);
  }
  function bump(kind) {
    var el = kind === 'score' ? els.resScore : kind === 'stars' ? els.resStars : els.resEnergy;
    if (!el) return;
    el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
    setTimeout(function () { el.classList.remove('pulse'); }, 420);
  }
  function rand() {
    ui.confettiSeed = (ui.confettiSeed * 1664525 + 1013904223) >>> 0;
    return ui.confettiSeed / 4294967296;
  }
  function burstConfetti(n) {
    if (reducedMotion) return;
    var colors = ['#ff5d7a', '#ffc63f', '#16c7aa', '#4f8dff', '#b07cff', '#ff9f43', '#ffffff'];
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      p.className = 'confetti';
      var x = 50 + (rand() - 0.5) * 16, y = 46 + (rand() - 0.5) * 8;
      var ang = rand() * Math.PI * 2, dist = 90 + rand() * 250;
      p.style.left = x + '%'; p.style.top = y + '%';
      p.style.width = (5 + Math.floor(rand() * 6)) + 'px';
      p.style.height = (8 + Math.floor(rand() * 8)) + 'px';
      p.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      p.style.setProperty('--dy', (Math.sin(ang) * dist - 70 - rand() * 120).toFixed(1) + 'px');
      p.style.setProperty('--rot', (rand() * 720 - 360).toFixed(0) + 'deg');
      p.style.setProperty('--col', colors[Math.floor(rand() * colors.length)]);
      p.style.setProperty('--dur', (700 + rand() * 600).toFixed(0) + 'ms');
      els.fxLayer.appendChild(p);
      (function (node) { setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 1450); })(p);
    }
  }
  function setHost(text, sub) {
    ui.hostText = text;
    ui.hostSub = sub || '';
    els.hostSay.textContent = text;
    els.hostSub.textContent = ui.hostSub;
    els.hostSub.hidden = !ui.hostSub;
    els.hostSay.classList.remove('bump'); void els.hostSay.offsetWidth; els.hostSay.classList.add('bump');
  }
  function heartsHtml(n) {
    var s = '';
    for (var i = 0; i < DATA.START_ENERGY; i++) s += '<span class="heart' + (i < n ? '' : ' off') + '">♥</span>';
    return s;
  }
  function renderTrack() {
    var html = '';
    for (var i = 0; i < DATA.LEVELS.length; i++) {
      var q = DATA.LEVELS[i], sk = DATA.SKILLS[q.skill], lvl = i + 1, cls = 'node';
      if (S.outcome === 'won' || lvl < S.level) cls += ' done';
      else if (lvl === S.level) cls += (S.outcome === 'lost' ? ' failed' : ' current');
      if (i % DATA.ROUNDS_PER_CHAPTER === DATA.ROUNDS_PER_CHAPTER - 1 && i < DATA.LEVELS.length - 1) cls += ' chap-end';
      html += '<li class="' + cls + '" style="--sk:' + sk.color + '" title="Vòng ' + lvl + ' · Chặng ' + R.chapterOf(lvl) + ' · ' + sk.vi + ' · ' + q.cefr + ' · ' + DATA.KINDS[q.kind].vi + '">' + sk.icon + '</li>';
    }
    els.track.innerHTML = html;
    var cur = els.track.querySelector('.node.current, .node.failed');
    if (cur && window.matchMedia('(max-width:960px)').matches) cur.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  /* =========================================================
     Dựng HTML câu hỏi (6 dạng bài tập: mc, builder, cloze, sort, match, type)
     ========================================================= */
  var BUCKET_SOFT = ['#e8f0ff', '#fff0e3', '#e3f8f4', '#f3ebff'];

  function curQ() {
    if (isExam()) return R.examCurrent(ui.exam.state);
    return isPractice() ? ui.practice.q : R.currentQuestion(S);
  }
  function practiceDoneNow() { return isPractice() && ui.practice.doneNow; }
  function questionLocked() {
    if (isExam()) return !!(ui.exam.state && ui.exam.state.locked);
    return practiceDoneNow();
  }

  /* Trạng thái hiển thị của câu hiện tại (ván đua, câu luyện tập hoặc bài thi). */
  function viewState() {
    var st = A(), q = curQ(), done = questionLocked();
    var builder = done ? (q.order || []) : (st.builder || []);
    var fills = done ? (q.answers || []) : (st.fills || []);
    var placed = [];
    if (q.kind === 'sort') {
      placed = done ? q.items.map(function (it) { return it.bucket; })
        : (st.placed.length === q.items.length ? st.placed : q.items.map(function () { return -1; }));
    }
    var links = [];
    if (q.kind === 'match') {
      links = done ? q.answer : (st.links.length === q.left.length ? st.links : q.left.map(function () { return -1; }));
    }
    return { st: st, q: q, done: done, builder: builder, fills: fills, placed: placed, links: links, sel: done ? -1 : st.sel };
  }

  function rewardBlock() {
    var rw = R.nextReward(S);
    if (!rw || S.outcome !== 'playing') return '<span class="q-reward">🏆 <b>' + S.score + ' điểm</b></span>';
    var parts = [];
    parts.push('Nếu trả lời đúng: ' + rw.base + ' điểm');
    if (rw.bonus) parts.push('+' + rw.bonus + ' thưởng giữ chuỗi');
    if (rw.doubled) parts.push('nhân đôi vì đã cược 1 ⭐');
    return '<span class="q-reward" title="' + esc(parts.join(', ')) + '">🏆 <b>' + (rw.doubled ? '×2 → +' : '+') + rw.total + ' điểm</b>' + (S.streak >= 1 ? '<em>🔥 streak ' + S.streak + '</em>' : '') + '</span>';
  }
  function hintBoxHtml(q) {
    var st = A();
    if (isPractice() || isExam() || !st.hintUsed) return '';
    return '<div class="hint-box" role="note"><span class="hicon" aria-hidden="true">💡</span><span><b>Gợi ý:</b> ' + esc(q.hint) + '</span></div>';
  }
  function lifelineHtml(q) {
    var playing = S.outcome === 'playing';
    var canHint = playing && !S.hintUsed && S.stars >= 1;
    var h = '<button id="hint-btn" class="lifeline-btn hint" type="button"' + (canHint ? '' : ' disabled') + '>💡 Phao trợ giúp <span class="cost">−1 ⭐</span></button>';
    if (q.finale) {
      var canBet = playing && !S.betPlaced && S.stars >= 1;
      h += '<button id="bet-btn" class="lifeline-btn bet" type="button"' + (canBet ? '' : ' disabled') + '>⭐ Cược sao ×2 <span class="cost">−1 ⭐</span></button>';
    }
    var note = '';
    if (playing) {
      if (q.finale && S.betPlaced) note = 'Đã cược 1 ⭐: câu này nhân đôi điểm!';
      else if (S.hintUsed) note = 'Đã dùng phao ở vòng này.';
      else if (S.hintElim >= 0) note = 'Một đáp án sai đã bị loại.';
      else if (S.stars < 1) note = 'Hết ⭐ rồi — giữ vững phong độ nhé!';
      else note = q.kind === 'mc' ? 'Phao mở gợi ý và loại 1 đáp án sai.' : 'Phao mở gợi ý cho câu này.';
    }
    h += '<span class="lifeline-note">' + esc(note) + '</span>';
    return h;
  }

  /* ---------- Thân câu hỏi theo kỹ năng & dạng ---------- */
  function listenStageHtml(q) {
    var fb = '';
    if (ui.fallbackId === q.id) {
      fb = '<div class="fallback" id="tts-fallback">🔈 Trình duyệt chưa phát được giọng đọc. Lời thoại: “' + esc(q.audio.text) + '”</div>';
    }
    return '<div class="listen-stage">' +
        '<button class="disc-btn" id="audio-play" type="button" aria-label="Nghe câu tiếng Anh">' +
          '<span class="disc-ico" aria-hidden="true">🔊</span><span class="disc-lbl">Nghe</span>' +
        '</button>' +
        '<div class="eq" id="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
        '<button class="ghost-btn" id="audio-slow" type="button">🐢 Nghe chậm</button>' +
      '</div>' + fb;
  }
  function passageHtml(q) {
    var p = q.passage || {};
    var html = '<article class="passage" aria-label="Bài đọc">';
    if (p.tag || p.to) {
      html += '<div class="passage-top"><span>' + esc(p.tag || '') + '</span>' + (p.to ? '<span>' + esc(p.to) + '</span>' : '') + '</div>';
    }
    if (p.title) html += '<p class="passage-title">' + esc(p.title) + '</p>';
    if (p.greet) html += '<p class="passage-greet">' + esc(p.greet) + '</p>';
    html += '<div class="passage-lines">' + (p.lines || []).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>';
    if (p.sign) html += '<p class="passage-sign">' + esc(p.sign) + '</p>';
    return html + '</article>';
  }
  function speakSceneHtml(q) {
    var s = q.scene, say = q.say;
    return '<div class="scene-row"><div class="scene-avatar" aria-hidden="true">' + s.avatar + '</div>' +
        '<div class="scene-bubble"><span class="scene-name">' + esc(s.name) + ' nói</span><p class="scene-line">“' + esc(s.line) + '”</p></div></div>' +
      '<div class="say-card">' +
        '<div class="say-main">' +
          '<div><div class="say-label">🎤 Luyện nói theo mẫu</div><p class="say-en">' + esc(say.text) + '</p><p class="say-vi">' + esc(say.vi) + '</p></div>' +
          '<div class="say-actions"><button id="model-play" class="ghost-btn" type="button">🔊 Nghe mẫu</button><button id="mic-btn" class="mic-btn" type="button">🎤 Nói theo</button></div>' +
        '</div>' +
        '<div class="mic-row"><span id="mic-status" class="mic-status"></span><button id="mic-self" class="ghost-btn small" type="button" hidden>✅ Tôi đã nói đúng</button></div>' +
      '</div>';
  }
  function cueHtml(q) {
    var letters = q.kind === 'builder' && q.unit === 'letters';
    return '<div class="cue-card"><div class="cue-icon" aria-hidden="true">' + (letters ? '🔤' : '✍️') + '</div><div><div class="say-label cue-label">' + (letters ? 'Xếp chữ cái thành từ tiếng Anh' : 'Diễn đạt ý sau bằng tiếng Anh') + '</div><p class="cue-vi">“' + esc(q.cueVi) + '”</p></div></div>';
  }
  function askHtml(q) {
    var ask = q.ask || q.task || '';
    return '<p class="q-ask"><b>' + esc(ask) + '</b>' + (q.askVi ? '<span class="ask-vi">' + esc(q.askVi) + '</span>' : '') + '</p>';
  }
  function clozeCardHtml(q, v) {
    var parts = String(q.text).split(/\[(\d+)\]/);
    var html = '';
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 0) { html += esc(parts[i]); continue; }
      var k = Number(parts[i]);
      if (k < v.fills.length) {
        var word = q.bank[v.fills[k]];
        html += v.done
          ? '<span class="blank filled is-ok">' + esc(word) + '</span>'
          : '<button class="blank filled" data-blank="' + k + '" type="button" title="Chạm để xoá và điền lại">' + esc(word) + '</button>';
      } else {
        html += '<span class="blank empty" aria-label="Chỗ trống ' + (k + 1) + '"><i>' + (k + 1) + '</i></span>';
      }
    }
    return '<div class="cloze-card"><p class="cloze-text">' + html + '</p></div>';
  }
  function practiceFeedbackHtml() {
    if (!isPractice()) return '';
    var fb = ui.practice.feedback;
    if (!fb) return '';
    var q = ui.practice.q;
    if (fb.ok) {
      return '<div class="pf-box ok" role="status"><b>🎉 Chính xác!</b> ' + esc(q.explain) + '<span class="pf-vi">' + esc(q.vi) + '</span></div>';
    }
    return '<div class="pf-box bad" role="status"><b>🔁 ' + esc(fb.msg || 'Chưa đúng rồi!') + '</b> Cứ thử lại nhé — phòng luyện tập không trừ điểm hay sao.</div>';
  }
  function examAnswerText(q) {
    if (q.kind === 'mc') return q.options[q.answer].text;
    if (q.kind === 'builder') return q.sentence;
    if (q.kind === 'cloze') {
      return String(q.text).replace(/\[(\d+)\]/g, function (_, n) {
        var idx = q.answers[Number(n)];
        return idx === undefined ? '___' : q.bank[idx];
      });
    }
    if (q.kind === 'sort') return q.items.map(function (it) { return it.text + ' → ' + q.buckets[it.bucket].label; }).join('; ');
    if (q.kind === 'match') return q.left.map(function (l, i) { return l + ' → ' + q.right[q.answer[i]]; }).join('; ');
    if (q.kind === 'type') return q.accept.join(' / ');
    return '';
  }
  function examFeedbackHtml() {
    if (!isExam()) return '';
    var E = ui.exam.state;
    if (!E || !E.locked) return '';
    var q = R.examCurrent(E);
    var ok = !!E.lastCorrect;
    return '<div class="pf-box exam-fb ' + (ok ? 'ok' : 'bad') + '" id="exam-feedback" role="status">' +
        '<b>' + (ok ? '🎉 Chính xác! +1 câu đúng' : '❌ Chưa đúng!') + '</b> ' + esc(q.explain) +
        '<span class="pf-vi">' + esc(q.vi) + '</span>' +
        (ok ? '' : '<span class="pf-vi exam-answer">✅ Đáp án đúng: <b>' + esc(examAnswerText(q)) + '</b></span>') +
        '<button id="exam-next-btn" class="primary-btn exam-next-btn" type="button">' + (E.index >= E.total - 1 ? '🏁 Xem kết quả' : 'Câu tiếp theo ›') + '</button>' +
      '</div>';
  }
  function bodyHtml(q, v) {
    var h = '';
    if (q.skill === 'listen') h += listenStageHtml(q);
    if (q.skill === 'speak') h += speakSceneHtml(q);
    if (q.skill === 'read' && q.passage) {
      h += passageHtml(q) + '<p class="q-ask"><b>' + esc(q.ask) + '</b>' + (q.askVi ? '<span class="ask-vi">' + esc(q.askVi) + '</span>' : '') + '</p>';
      return h;
    }
    if (q.cueVi) h += cueHtml(q);
    h += askHtml(q);
    if (q.kind === 'cloze') h += clozeCardHtml(q, v);
    if (q.kind === 'type') {
      h += '<div class="type-prompt" aria-label="Câu cần điền">' + esc(q.prompt).replace(/___/g, '<span class="type-gap">___</span>') + '</div>';
    }
    return h;
  }
  function qHeadHtml(q) {
    var sk = DATA.SKILLS[q.skill], kd = DATA.KINDS[q.kind];
    return '<div class="q-head">' +
        '<span class="skill-pill">' + sk.icon + ' ' + sk.vi + ' <i>' + q.cefr + '</i></span>' +
        '<span class="kind-pill">' + kd.icon + ' ' + kd.vi + '</span>' +
        '<span class="q-topic">' + (q.finale ? '👑 Chung kết · ' : '') + esc(q.title) + '</span>' +
        (isPractice() ? '<span class="q-reward practice-tag">🎯 Luyện tập</span>' : isExam() ? '<span class="q-reward exam-tag">🎓 Thi tốt nghiệp ' + esc(ui.exam.state.level) + '</span>' : rewardBlock()) +
      '</div>';
  }
  function questionHtml(q) {
    var v = viewState();
    var note = isPractice() ? '🎯 Phòng luyện tập: không tốn sao, không giới hạn lượt sai — làm chậm mà chắc nhé!'
      : isExam() ? ('🎓 Thi tốt nghiệp ' + esc(ui.exam.state.level) + ': ' + GRAD.size + ' câu · mỗi câu chỉ làm một lượt · đạt từ ' + gradNeed() + '/' + GRAD.size + ' (' + GRAD.passPercent + '%) để nhận huy hiệu.')
      : '';
    return qHeadHtml(q) +
      '<div class="q-body ' + q.skill + '-body kind-' + q.kind + '">' + (isExam() ? examFeedbackHtml() : practiceFeedbackHtml()) + bodyHtml(q, v) + hintBoxHtml(q) + '</div>' +
      '<div class="lifeline-row">' + ((isPractice() || isExam()) ? '<span class="lifeline-note practice-note">' + note + '</span>' : lifelineHtml(q)) + '</div>';
  }

  /* ---------- Khu vực điều khiển theo dạng bài ---------- */
  function optionsHtml(q, v) {
    var html = '<div class="options" role="group" aria-label="Các đáp án">';
    for (var i = 0; i < q.options.length; i++) {
      var out = !v.done && R.isOut(v.st, i);
      var right = v.done && i === q.answer;
      var wrongPick = v.done && isExam() && v.st.picked === i && i !== q.answer;
      html += '<button class="option' + (out ? ' is-out' : '') + (wrongPick ? ' is-wrong' : '') + (right ? ' is-right' : '') + '" id="opt-' + i + '" data-opt="' + i + '" type="button" style="--k:' + OPT_COLORS[i % OPT_COLORS.length] + '"' + ((out || v.done) ? ' disabled' : '') + '>' +
          '<span class="opt-key" aria-hidden="true">' + (right ? '✓' : KEYS[i]) + '</span>' +
          '<span class="opt-text">' + esc(q.options[i].text) + '</span>' +
          (out ? '<span class="opt-out">đã loại</span>' : '') + '</button>';
    }
    return html + '</div>';
  }
  function builderHtml(q, v) {
    var placed = v.builder, total = q.chips.length, letters = q.unit === 'letters';
    var slots = '';
    for (var i = 0; i < total; i++) {
      if (i < placed.length) slots += '<span class="placed">' + esc(q.chips[placed[i]]) + '</span>';
      else slots += '<span class="slot-blank" aria-hidden="true"></span>';
    }
    var chips = '';
    for (var c = 0; c < total; c++) {
      var used = placed.indexOf(c) !== -1;
      chips += '<button class="chip' + (used ? ' is-used' : '') + '" id="chip-' + c + '" data-chip="' + c + '" type="button"' + ((used || v.done) ? ' disabled' : '') + '>' + esc(q.chips[c]) + '</button>';
    }
    var end = '';
    if (!letters) {
      var m = String(q.sentence || '').trim().match(/[.?!]$/);
      end = '<span class="answer-end" aria-hidden="true">' + (m ? m[0] : '.') + '</span>';
    }
    return '<div class="builder' + (letters ? ' letters' : '') + '">' +
        '<div class="answer-row shake-target" id="answer-row"><span class="answer-label">' + (letters ? 'Từ của bạn' : 'Câu của bạn') + '</span><div class="answer-slots" id="answer-slots">' + slots + '</div>' + end + '</div>' +
        '<div class="builder-meta"><span id="builder-count">Đã xếp ' + placed.length + '/' + total + (letters ? ' chữ cái' : ' từ') + '</span><button id="builder-clear" class="ghost-btn small clear-btn" type="button"' + ((placed.length && !v.done) ? '' : ' disabled') + '>🧹 Xoá hết</button></div>' +
        '<div class="chips' + (letters ? ' letter-chips' : '') + '" role="group" aria-label="Các thẻ">' + chips + '</div>' +
      '</div>';
  }
  function clozeControlsHtml(q, v) {
    var chips = '';
    for (var i = 0; i < q.bank.length; i++) {
      var used = v.fills.indexOf(i) !== -1;
      chips += '<button class="bank-chip' + (used ? ' is-used' : '') + '" id="bank-' + i + '" data-bank="' + i + '" type="button"' + ((used || v.done) ? ' disabled' : '') + '>' + esc(q.bank[i]) + '</button>';
    }
    return '<div class="cloze-ctrl">' +
        '<div class="cloze-bar"><span class="cloze-lab">📚 Ngân từ — chạm từ để điền lần lượt vào chỗ trống</span><span class="cloze-count" id="cloze-count">Đã điền ' + v.fills.length + '/' + q.answers.length + ' ô</span><button id="cloze-clear" class="ghost-btn small clear-btn" type="button"' + ((v.fills.length && !v.done) ? '' : ' disabled') + '>🧹 Xoá hết</button></div>' +
        '<div class="bank-row shake-target">' + chips + '</div>' +
      '</div>';
  }
  function countPlaced(arr) { var n = 0; for (var i = 0; i < arr.length; i++) if (arr[i] !== -1 && arr[i] !== undefined) n++; return n; }
  function sortHtml(q, v) {
    var legend = '<span class="sort-legend">' + q.buckets.map(function (bk, k) {
      return '<span class="lg" style="--b:' + BUCKET_COLORS[k % BUCKET_COLORS.length] + ';--bs:' + BUCKET_SOFT[k % BUCKET_SOFT.length] + '">' + (bk.emoji || '') + ' ' + esc(bk.label) + '</span>';
    }).join('') + '</span>';
    var rows = '';
    for (var i = 0; i < q.items.length; i++) {
      var it = q.items[i], pick = v.placed[i];
      var done = pick !== -1 && pick !== undefined;
      var btns = '';
      if (done) {
        var b = q.buckets[pick];
        btns = '<span class="sort-pick" style="--b:' + BUCKET_COLORS[pick % BUCKET_COLORS.length] + '">' + (b.emoji || '✓') + ' ' + esc(b.label) + '</span>';
      } else {
        for (var k = 0; k < q.buckets.length; k++) {
          var bk = q.buckets[k];
          btns += '<button class="bucket-btn" id="sort-' + i + '-' + k + '" data-item="' + i + '" data-bucket="' + k + '" type="button" style="--b:' + BUCKET_COLORS[k % BUCKET_COLORS.length] + ';--bs:' + BUCKET_SOFT[k % BUCKET_SOFT.length] + '"' + (v.done ? ' disabled' : '') + '><span aria-hidden="true">' + (bk.emoji || '') + '</span>' + esc(bk.label) + '</button>';
        }
      }
      rows += '<div class="sort-row' + (done ? ' is-done' : '') + '" id="sort-row-' + i + '"><span class="sort-word">' + esc(it.text) + '</span><div class="sort-opts">' + btns + '</div></div>';
    }
    return '<div class="sort-ctrl">' +
        '<div class="sort-head"><span class="sort-hint">Chọn nhóm đúng cho từng từ:</span>' + legend + '<span class="sort-count" id="sort-count">Đã xếp ' + countPlaced(v.placed) + '/' + q.items.length + '</span></div>' +
        '<div class="sort-rows shake-target">' + rows + '</div>' +
      '</div>';
  }
  function countLinks(arr) { var n = 0; for (var i = 0; i < arr.length; i++) if (arr[i] !== -1 && arr[i] !== undefined) n++; return n; }
  function matchHtml(q, v) {
    var left = '', right = '';
    for (var i = 0; i < q.left.length; i++) {
      var lk = v.links[i], linked = lk >= 0, active = !linked && !v.done && v.sel === i;
      var col = BUCKET_COLORS[i % BUCKET_COLORS.length], soft = BUCKET_SOFT[i % BUCKET_SOFT.length];
      left += '<button class="match-left' + (linked ? ' is-linked' : '') + (active ? ' is-active' : '') + '" id="ml-' + i + '" data-left="' + i + '" type="button" style="--c:' + col + ';--bs:' + soft + '"' + ((linked || v.done) ? ' disabled' : '') + '>' +
          '<span class="m-key" aria-hidden="true">' + KEYS[i] + '</span><span class="m-text">' + esc(q.left[i]) + '</span>' +
          '<span class="m-state" aria-hidden="true">' + (linked ? '🔗' : active ? '👉' : '') + '</span></button>';
    }
    for (var j = 0; j < q.right.length; j++) {
      var who = v.links.indexOf(j), used = who !== -1;
      var rc = BUCKET_COLORS[(who === -1 ? 0 : who) % BUCKET_COLORS.length], rsoft = BUCKET_SOFT[(who === -1 ? 0 : who) % BUCKET_SOFT.length];
      right += '<button class="match-right' + (used ? ' is-used' : '') + '" id="mr-' + j + '" data-right="' + j + '" type="button" style="--c:' + rc + ';--bs:' + rsoft + '"' + ((used || v.done) ? ' disabled' : '') + '>' +
          '<span class="m-badge" aria-hidden="true">' + (used ? KEYS[who] : '•') + '</span><span class="m-text">' + esc(q.right[j]) + '</span></button>';
    }
    return '<div class="match-ctrl">' +
        '<div class="match-head"><span class="match-count" id="match-count">Đã nối ' + countLinks(v.links) + '/' + q.left.length + ' cặp</span><span class="match-hint">👉 Ô bên trái đang sáng: chạm đáp án đúng ở cột phải để nối.</span><button id="match-clear" class="ghost-btn small clear-btn" type="button"' + ((countLinks(v.links) && !v.done) ? '' : ' disabled') + '>🧹 Xoá hết</button></div>' +
        '<div class="match-cols shake-target"><div class="match-col" role="group" aria-label="Cột câu">' + left + '</div><div class="match-col" role="group" aria-label="Cột đáp án">' + right + '</div></div>' +
      '</div>';
  }
  function typeHtml(q, v) {
    return '<div class="type-ctrl">' +
        '<label class="type-lab" for="type-input">⌨️ Gõ đáp án tiếng Anh của bạn:</label>' +
        '<div class="type-row"><input id="type-input" class="type-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ đáp án rồi bấm Kiểm tra…" aria-label="Đáp án" value="' + esc(ui.typeDraft) + '"' + (v.done ? ' disabled' : '') + '><button id="type-submit" class="type-submit primary-btn" type="button"' + (v.done ? ' disabled' : '') + '>Kiểm tra</button></div>' +
        '<p class="type-note">Không phân biệt chữ hoa / chữ thường. Nhấn Enter để kiểm tra nhanh.</p>' +
      '</div>';
  }
  function controlsHtml(q, v) {
    if (q.kind === 'mc') return optionsHtml(q, v);
    if (q.kind === 'builder') return builderHtml(q, v);
    if (q.kind === 'cloze') return clozeControlsHtml(q, v);
    if (q.kind === 'sort') return sortHtml(q, v);
    if (q.kind === 'match') return matchHtml(q, v);
    if (q.kind === 'type') return typeHtml(q, v);
    return '';
  }

  /* =========================================================
     Overlay kết thúc (ván đua)
     ========================================================= */
  function statHtml(icon, value, label) {
    return '<div class="stat"><span class="stat-ico" aria-hidden="true">' + icon + '</span><b class="stat-val">' + esc(value) + '</b><span class="stat-lab">' + esc(label) + '</span></div>';
  }
  function renderOverlay() {
    if (S.outcome === 'playing') { els.overlay.hidden = true; els.overlay.innerHTML = ''; return; }
    els.overlay.hidden = false;
    if (S.outcome === 'won') {
      els.overlay.innerHTML = '<div class="result-card win" role="dialog" aria-modal="true" aria-label="Chiến thắng">' +
        '<div class="result-ribbon">LINGO PARTY · NHÀ VÔ ĐỊCH</div>' +
        '<div class="result-emoji" aria-hidden="true">🏆</div>' +
        '<h2 class="result-title">CHIẾN THẮNG!</h2>' +
        '<p class="result-sub">Bạn đã chinh phục cả ' + DATA.MAX_LEVEL + ' vòng (' + DATA.CHAPTERS.length + ' chặng) của Lingo Party: Nghe, Đọc, Viết và Nói!</p>' +
        '<div class="result-stats">' +
          statHtml('🏆', S.score, 'Điểm') + statHtml('⭐', S.stars, 'Sao còn lại') + statHtml('❤️', S.energy, 'Năng lượng') + statHtml('🎯', S.firstTry + '/' + DATA.MAX_LEVEL, 'Đúng ngay lần đầu') +
        '</div>' +
        '<p class="result-note">' + (S.betUsed ? 'Bạn đã cược sao ở Chung kết: điểm cao hơn, sao còn lại ít hơn.' : S.stars >= 1 ? 'Bạn giữ trọn ' + S.stars + ' ⭐ — sao còn lại được tính vào thành tích!' : 'Bạn đã dùng hết ⭐ cho phao trợ giúp nhưng vẫn chinh phục thành công!') + ' Còn ' + DATA.BANK.length + ' câu luyện thêm đang chờ bạn ở Phòng luyện tập.</p>' +
        '<button id="play-again" class="primary-btn" type="button">🎉 Chơi lại</button>' +
      '</div>';
    } else {
      var canRevive = S.stars >= 1;
      els.overlay.innerHTML = '<div class="result-card lose" role="dialog" aria-modal="true" aria-label="Hết năng lượng">' +
        '<div class="result-emoji" aria-hidden="true">💔</div>' +
        '<h2 class="result-title lose-title">Hết năng lượng rồi!</h2>' +
        '<p class="result-sub">Bạn dừng chân ở <b>Vòng ' + S.level + '/' + DATA.MAX_LEVEL + '</b> với <b>' + S.score + ' điểm</b>.</p>' +
        '<div class="result-stats">' + statHtml('🏆', S.score, 'Điểm') + statHtml('⭐', S.stars, 'Sao còn lại') + statHtml('❤️', '0/' + DATA.START_ENERGY, 'Năng lượng') + statHtml('🎯', S.firstTry, 'Câu đúng lần đầu') + '</div>' +
        '<p class="result-note">' + (canRevive ? 'Hồi sinh tốn 1 ⭐, hồi 2 ❤️ và giữ nguyên điểm số, số vòng đã qua.' : 'Bạn đã dùng hết ⭐ nên không thể hồi sinh. Thử lại từ đầu nhé!') + '</p>' +
        '<div class="result-actions">' +
          (canRevive ? '<button id="revive-btn" class="primary-btn gold" type="button">💫 Hồi sinh · −1 ⭐ (+2 ❤️)</button>' : '') +
          '<button id="restart-btn" class="secondary-btn" type="button">↺ Chơi lại từ đầu</button>' +
        '</div>' +
      '</div>';
    }
  }

  /* =========================================================
     Phòng luyện tập (72 câu trong BANK)
     ========================================================= */
  function practiceBarHtml() {
    var list = filteredBank();
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === ui.practice.id) idx = i;
    var pos = idx === -1 ? '—' : (idx + 1) + '/' + list.length;
    var doneNow = practiceDoneNow();
    return '<div class="practice-bar">' +
        '<button id="practice-hub-btn" class="ghost-btn" type="button">📚 Danh sách</button>' +
        '<span class="practice-pos" id="practice-count">Câu ' + pos + ' · ' + (doneNow ? '✅ đã xong' : 'đang luyện') + '</span>' +
        '<span class="practice-pos">· Đúng ' + practiceDoneCount() + '/' + DATA.BANK.length + '</span>' +
        '<span class="practice-spacer"></span>' +
        '<button id="practice-prev-btn" class="ghost-btn" type="button"' + (list.length < 2 ? ' disabled' : '') + '>‹ Câu trước</button>' +
        '<button id="practice-next-btn" class="ghost-btn' + (doneNow ? ' strong' : '') + '" type="button"' + (list.length < 2 ? ' disabled' : '') + '>' + (doneNow ? 'Câu tiếp theo ›' : 'Câu sau ›') + '</button>' +
        '<button id="practice-rand-btn" class="ghost-btn" type="button">🎲 Ngẫu nhiên</button>' +
      '</div>';
  }
  function hubItemHtml(q, done) {
    var sk = DATA.SKILLS[q.skill], kd = DATA.KINDS[q.kind], isDone = !!done[q.id];
    return '<button class="hub-item' + (isDone ? ' is-done' : '') + '" id="hub-' + q.id + '" data-bank-id="' + q.id + '" type="button" title="' + esc(q.title + ' · ' + kd.vi + ' · ' + q.cefr) + '" style="--sk:' + sk.color + '">' +
        '<span class="hub-ico" aria-hidden="true">' + sk.icon + '</span>' +
        '<span class="hub-txt"><b>' + esc(q.title) + '</b><i>' + kd.icon + ' ' + kd.vi + ' · ' + q.cefr + '</i></span>' +
        '<span class="hub-tick" aria-hidden="true">' + (isDone ? '✓' : '') + '</span></button>';
  }
  function gradCardHtml() {
    var need = gradNeed();
    function card(level) {
      var r = gradRecord(level);
      var badge = r.passed
        ? '<span class="grad-badge is-pass" id="grad-badge-' + level.toLowerCase() + '">🎓 Đã tốt nghiệp ' + level + '</span>'
        : '<span class="grad-badge" id="grad-badge-' + level.toLowerCase() + '">Chưa có huy hiệu ' + level + '</span>';
      var detail = r.passed
        ? 'Tốt nghiệp rồi! Cao nhất ' + r.best + '/' + GRAD.size + ' câu đúng.'
        : (r.attempts > 0 ? 'Cao nhất ' + r.best + '/' + GRAD.size + ' · cần ' + need + '/' + GRAD.size + ' để đạt.' : GRAD.size + ' câu · ' + GRAD.perSkill + ' câu mỗi kỹ năng · đạt từ ' + need + '/' + GRAD.size + ' (' + GRAD.passPercent + '%).');
      return '<div class="grad-option' + (r.passed ? ' is-passed' : '') + '" data-grad-level="' + level + '">' +
          '<div class="grad-option-top"><span class="grad-lv">' + level + '</span>' + badge + '</div>' +
          '<p class="grad-detail">' + esc(detail) + '</p>' +
          '<button class="grad-btn' + (r.passed ? ' is-passed' : '') + '" id="grad-start-' + level.toLowerCase() + '" data-grad-start="' + level + '" type="button">' + (r.passed ? '🔄 Thi lại ' + level : '🎓 Thi tốt nghiệp ' + level) + '</button>' +
        '</div>';
    }
    var passedCount = (gradRecord('A1').passed ? 1 : 0) + (gradRecord('A2').passed ? 1 : 0);
    return '<section class="grad-card" id="grad-card" aria-label="Thi tốt nghiệp A1/A2">' +
        '<div class="grad-head"><span class="grad-ico" aria-hidden="true">🎓</span><div class="grad-title"><h3>Thi tốt nghiệp A1 / A2</h3><p>' + GRAD.size + ' câu ngẫu nhiên mỗi trình độ · đủ 4 kỹ năng (' + GRAD.perSkill + ' câu/kỹ năng) · đạt ≥ ' + GRAD.passPercent + '% để nhận huy hiệu.</p></div><span class="grad-count" id="grad-count">' + passedCount + '/2 huy hiệu</span></div>' +
        '<div class="grad-options">' + card('A1') + card('A2') + '</div>' +
      '</section>';
  }
  function renderPracticeHub() {
    var list = filteredBank();
    var done = ui.practice.done;
    var fSkill = [['all', 'Tất cả']].concat(Object.keys(DATA.SKILLS).map(function (k) { return [k, DATA.SKILLS[k].icon + ' ' + DATA.SKILLS[k].vi]; }));
    var fKind = [['all', 'Tất cả']].concat(Object.keys(DATA.KINDS).map(function (k) { return [k, DATA.KINDS[k].icon + ' ' + DATA.KINDS[k].vi]; }));
    var cefrs = [];
    DATA.BANK.forEach(function (q) { if (cefrs.indexOf(q.cefr) === -1) cefrs.push(q.cefr); });
    cefrs.sort();
    var fCefr = [['all', 'Tất cả']].concat(cefrs.map(function (c) { return [c, c]; }));
    var f = '<div class="filter-row" role="group" aria-label="Lọc theo kỹ năng"><span class="filter-lab">Kỹ năng</span>' + fSkill.map(function (p) {
      return '<button class="filter-chip' + (ui.practice.filterSkill === p[0] ? ' is-on' : '') + '" data-fskill="' + p[0] + '" type="button">' + p[1] + '</button>';
    }).join('') + '</div>' +
      '<div class="filter-row" role="group" aria-label="Lọc theo dạng bài"><span class="filter-lab">Dạng bài</span>' + fKind.map(function (p) {
        return '<button class="filter-chip' + (ui.practice.filterKind === p[0] ? ' is-on' : '') + '" data-fkind="' + p[0] + '" type="button">' + p[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="filter-row" role="group" aria-label="Lọc theo trình độ"><span class="filter-lab">Trình độ</span>' + fCefr.map(function (p) {
        return '<button class="filter-chip' + (ui.practice.filterCefr === p[0] ? ' is-on' : '') + '" data-fcefr="' + p[0] + '" type="button">' + p[1] + '</button>';
      }).join('') + '</div>';

    var cefrOrder = ['A1', 'A2', 'B1'];
    var groupsHtml = '';
    cefrOrder.forEach(function (c) {
      var cList = list.filter(function (q) { return q.cefr === c; });
      if (!cList.length) return;
      var units = (DATA.UNITS && DATA.UNITS[c]) || [];
      var cDone = 0;
      cList.forEach(function (q) { if (done[q.id]) cDone++; });
      var inner = '';
      var known = {};
      var shownUnits = 0;
      units.forEach(function (u) {
        known[u.id] = true;
        var uList = cList.filter(function (q) { return q.topic === u.id; });
        if (!uList.length) return;
        shownUnits += 1;
        var uDone = 0;
        uList.forEach(function (q) { if (done[q.id]) uDone++; });
        inner += '<div class="hub-unit" data-unit="' + u.id + '">' +
            '<div class="hub-unit-head"><span class="hub-unit-name">' + esc(u.label) + '</span><span class="hub-unit-count">' + uList.length + ' câu · đã đúng ' + uDone + '/' + uList.length + '</span></div>' +
            '<div class="hub-grid">' + uList.map(function (q) { return hubItemHtml(q, done); }).join('') + '</div>' +
          '</div>';
      });
      var loose = cList.filter(function (q) { return !known[q.topic]; });
      if (loose.length) {
        inner += '<div class="hub-unit" data-unit="other">' +
            '<div class="hub-unit-head"><span class="hub-unit-name">Khác</span><span class="hub-unit-count">' + loose.length + ' câu</span></div>' +
            '<div class="hub-grid">' + loose.map(function (q) { return hubItemHtml(q, done); }).join('') + '</div>' +
          '</div>';
      }
      groupsHtml += '<section class="hub-tier" data-tier="' + c + '">' +
          '<div class="hub-tier-head"><span class="hub-cefr cefr-' + c.toLowerCase() + '">' + c + '</span><b>' + cList.length + ' câu</b><span class="hub-tier-sub">' + shownUnits + ' chủ đề · đã đúng ' + cDone + '/' + cList.length + '</span></div>' +
          inner +
        '</section>';
    });
    if (!groupsHtml) groupsHtml = '<div class="hub-empty">Không có câu nào khớp bộ lọc — thử bỏ bớt bộ lọc nhé!</div>';

    els.qPanel.innerHTML = '<div class="practice-hub">' +
        '<div class="hub-head"><span class="hub-badge" aria-hidden="true">🎯</span><div class="hub-title"><h2>Phòng luyện tập</h2><p>' + DATA.BANK.length + ' câu luyện thêm (A1 150 · A2 150 · B1 42) · 4 kỹ năng · 6 dạng bài tập. Luyện tự do không tốn sao, hoặc thi tốt nghiệp A1/A2 để nhận huy hiệu — không ảnh hưởng chặng đua ' + DATA.MAX_LEVEL + ' vòng.</p></div>' +
        '<span class="hub-progress" id="hub-progress">Đã làm đúng <b>' + practiceDoneCount() + '</b>/' + DATA.BANK.length + '</span></div>' +
        gradCardHtml() +
        '<div class="hub-filters">' + f + '</div>' +
        '<div class="hub-count" id="hub-count">Hiển thị <b>' + list.length + '</b>/' + DATA.BANK.length + ' câu' + (list.length ? '' : ' — thử bỏ bớt bộ lọc nhé!') + '</div>' +
        '<div class="hub-groups" id="hub-groups">' + groupsHtml + '</div>' +
      '</div>';
  }
  function focusType() {
    var inp = document.getElementById('type-input');
    if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) {} }
  }
  function startPracticeQuestion(id) {
    var q = bankItem(id);
    if (!q) return;
    stopSpeaking(); try { if (recog) recog.abort(); } catch (e) {}
    DATA.LEVELS[0] = origLevel0;
    ui.exam.state = null;
    ui.mode = 'practice';
    ui.practice.id = id;
    ui.practice.q = q;
    ui.practice.hub = false;
    ui.practice.doneNow = false;
    ui.practice.feedback = null;
    ui.typeDraft = '';
    PS = R.create(); PS.level = 1;
    resetMic();
    setHost('Luyện tập: ' + q.title, 'Câu ' + q.cefr + ' · ' + DATA.KINDS[q.kind].vi + ' — cứ thử thoải mái, sai không bị trừ gì nhé!');
    render();
    if (q.skill === 'listen') {
      var qid = q.id;
      setTimeout(function () {
        if (isPractice() && ui.practice.q && ui.practice.q.id === qid && !ui.practice.doneNow) playCurrentAudio(1);
      }, 340);
    }
  }
  function nextPractice(delta) {
    var list = filteredBank();
    if (!list.length) { ui.practice.hub = true; render(); return; }
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === ui.practice.id) idx = i;
    var n = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
    startPracticeQuestion(list[n].id);
  }
  function randomPractice() {
    var list = filteredBank();
    if (!list.length) return;
    if (list.length === 1) { startPracticeQuestion(list[0].id); return; }
    var cur = ui.practice.id, pick = list[0];
    for (var tries = 0; tries < 14; tries++) {
      pick = list[Math.floor(Math.random() * list.length)];
      if (pick.id !== cur) break;
    }
    startPracticeQuestion(pick.id);
  }
  function onPracticeToggle() {
    if (isPractice() || isExam()) { exitPractice(); return; }
    stopSpeaking(); try { if (recog) recog.abort(); } catch (e) {}
    ui.raceHost = { say: ui.hostText, sub: ui.hostSub };
    ui.mode = 'practice';
    ui.practice.hub = true;
    ui.practice.q = null;
    ui.practice.doneNow = false;
    ui.practice.feedback = null;
    DATA.LEVELS[0] = origLevel0;
    setHost('Chào mừng tới Phòng luyện tập!', DATA.BANK.length + ' câu luyện thêm đủ 4 kỹ năng và 6 dạng bài. Chọn một câu trong danh sách để bắt đầu nhé!');
    render();
  }
  function exitPractice() {
    stopSpeaking(); try { if (recog) recog.abort(); } catch (e) {}
    DATA.LEVELS[0] = origLevel0;
    ui.mode = 'race';
    ui.exam.state = null;
    ui.practice.hub = true;
    var h = ui.raceHost;
    setHost(h ? h.say : INTRO.say, h ? h.sub : INTRO.sub);
    render();
    toast('🏁 Quay lại chặng đua — vòng ' + S.level + '/' + DATA.MAX_LEVEL + ' đang chờ bạn!', 'info');
  }

  function renderPractice() {
    DATA.LEVELS[0] = origLevel0;
    els.stage.classList.remove('is-exam');
    els.stage.dataset.outcome = 'playing';
    els.soundBtn.textContent = ui.soundOn ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
    els.soundBtn.setAttribute('aria-pressed', String(ui.soundOn));
    if (els.practiceBtn) { els.practiceBtn.textContent = '🏁 Quay lại chặng đua'; els.practiceBtn.classList.add('is-on'); }
    els.hudStars.textContent = S.stars;
    els.hudHearts.innerHTML = heartsHtml(S.energy);
    els.hudEnergyText.textContent = S.energy + ' năng lượng';
    els.hudScore.textContent = S.score;
    renderTrack();
    var inHub = ui.practice.hub || !ui.practice.q;
    if (inHub) {
      els.stage.classList.add('is-practice-hub');
      els.stage.dataset.skill = 'read';
      els.stage.dataset.kind = 'mc';
      els.hudRound.textContent = 'Phòng luyện tập · ' + practiceDoneCount() + '/' + DATA.BANK.length;
      renderPracticeHub();
      els.controls.innerHTML = '';
      els.controls.style.display = 'none';
      els.overlay.hidden = true; els.overlay.innerHTML = '';
      window.gameState = {
        game: 'lingo-party', mode: 'practice', action: 'hub', outcome: 'playing',
        level: 1, maxLevel: DATA.MAX_LEVEL, score: 0, stars: S.stars, energy: S.energy,
        done: practiceDoneCount(), total: DATA.BANK.length,
        graduation: { A1: gradRecord('A1'), A2: gradRecord('A2') }
      };
    } else {
      els.stage.classList.remove('is-practice-hub');
      var q = ui.practice.q;
      els.stage.dataset.skill = q.skill;
      els.stage.dataset.kind = q.kind;
      els.hudRound.textContent = 'Luyện tập · ' + DATA.KINDS[q.kind].vi;
      els.controls.style.display = '';
      var orig = DATA.LEVELS[0];
      DATA.LEVELS[0] = q;
      var htmlQ, htmlC;
      try {
        var v = viewState();
        htmlQ = practiceBarHtml() + questionHtml(q);
        htmlC = controlsHtml(q, v);
      } finally { DATA.LEVELS[0] = orig; }
      var key = 'p:' + q.id;
      if (ui.mic.keyShown !== key) { resetMic(); ui.mic.keyShown = key; }
      els.qPanel.innerHTML = htmlQ;
      els.controls.innerHTML = htmlC;
      els.overlay.hidden = true; els.overlay.innerHTML = '';
      syncMic();
      if (q.kind === 'type' && !ui.practice.doneNow) focusType();
    }
    els.hostSay.textContent = ui.hostText;
    els.hostSub.textContent = ui.hostSub;
    els.hostSub.hidden = !ui.hostSub;
  }

  /* =========================================================
     Thi tốt nghiệp A1/A2: 20 câu ngẫu nhiên (5 câu / kỹ năng)
     — dùng bản sao logic thuần trong rules.js, không đụng tới S.
     ========================================================= */
  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function sampleExamQuestions(level) {
    var picked = [];
    Object.keys(DATA.SKILLS).forEach(function (sk) {
      var pool = DATA.BANK.filter(function (q) { return q.cefr === level && q.skill === sk; });
      var need = Math.min(GRAD.perSkill, pool.length);
      picked = picked.concat(shuffled(pool).slice(0, need));
    });
    return shuffled(picked);
  }
  function startExam(level) {
    if (level !== 'A1' && level !== 'A2') return;
    stopSpeaking(); try { if (recog) recog.abort(); } catch (e) {}
    DATA.LEVELS[0] = origLevel0;
    ui.mode = 'exam';
    ui.practice.hub = true; ui.practice.q = null; ui.practice.doneNow = false; ui.practice.feedback = null;
    ui.typeDraft = '';
    ui.exam.state = R.examCreate(level, sampleExamQuestions(level), GRAD);
    resetMic();
    setHost('Thi tốt nghiệp ' + level + ' bắt đầu!', GRAD.size + ' câu · mỗi kỹ năng ' + GRAD.perSkill + ' câu · mỗi câu một lượt · đúng từ ' + gradNeed() + '/' + GRAD.size + ' (' + GRAD.passPercent + '%) để nhận huy hiệu 🎓 ' + level + '.');
    SFX.pop();
    render();
    scheduleExamAudio();
  }
  function scheduleExamAudio() {
    var E = ui.exam.state;
    if (!E || E.status !== 'playing') return;
    var q = R.examCurrent(E);
    if (!q || q.skill !== 'listen') return;
    var idx = E.index, qid = q.id;
    setTimeout(function () {
      if (!isExam() || ui.exam.state !== E || E.index !== idx || E.locked) return;
      var cur = R.examCurrent(E);
      if (cur && cur.id === qid) playCurrentAudio(1);
    }, 380);
  }
  function exitExamToHub() {
    stopSpeaking(); try { if (recog) recog.abort(); } catch (e) {}
    ui.exam.state = null;
    ui.mode = 'practice';
    ui.practice.hub = true; ui.practice.q = null; ui.practice.doneNow = false; ui.practice.feedback = null;
    ui.typeDraft = '';
    resetMic();
    DATA.LEVELS[0] = origLevel0;
    setHost('Phòng luyện tập', 'Chọn một câu để luyện tự do, hoặc thi tốt nghiệp A1/A2 để nhận huy hiệu 🎓 nhé!');
    render();
  }
  function examDotsHtml(E) {
    var dots = '';
    for (var i = 0; i < E.total; i++) {
      var cls = 'exam-dot';
      var a = E.answered[i];
      if (a) cls += a.correct ? ' ok' : ' bad';
      else if (i === E.index) cls += ' now';
      dots += '<i class="' + cls + '" aria-hidden="true"></i>';
    }
    return dots;
  }
  function examBarHtml(E) {
    return '<div class="exam-bar">' +
        '<span class="exam-pill">🎓 Thi tốt nghiệp ' + esc(E.level) + '</span>' +
        '<span class="exam-pos" id="exam-pos">Câu ' + (E.index + 1) + '/' + E.total + '</span>' +
        '<span class="exam-dots" id="exam-dots" aria-label="Tiến độ ' + (E.index + 1) + ' trên ' + E.total + '">' + examDotsHtml(E) + '</span>' +
        '<span class="exam-pos exam-score-now">Đúng <b>' + E.correct + '</b> · cần ' + gradNeed() + '</span>' +
        '<span class="exam-spacer"></span>' +
        '<button id="exam-quit-btn" class="ghost-btn" type="button">Thoát bài thi</button>' +
      '</div>';
  }
  function examBreakdownHtml(E) {
    var out = '';
    Object.keys(DATA.SKILLS).forEach(function (sk) {
      var total = 0, ok = 0;
      E.questions.forEach(function (q, i) {
        if (q.skill !== sk) return;
        total++;
        var a = E.answered[i];
        if (a && a.correct) ok++;
      });
      if (!total) return;
      var info = DATA.SKILLS[sk];
      var cls = ok === total ? ' is-full' : (ok * 2 < total ? ' is-low' : '');
      out += '<div class="exam-skill' + cls + '" data-exam-skill="' + sk + '">' +
          '<span class="exam-skill-ico" aria-hidden="true">' + info.icon + '</span>' +
          '<b>' + esc(info.vi) + '</b><span>' + ok + '/' + total + '</span></div>';
    });
    return out;
  }
  function renderExamResult(E) {
    var passed = !!E.passed;
    var pct = R.examPercent(E);
    var rec = gradRecord(E.level);
    return '<div class="exam-result ' + (passed ? 'is-pass' : 'is-fail') + '" id="exam-result" role="status">' +
        '<div class="exam-result-emoji" aria-hidden="true">' + (passed ? '🎓' : '📘') + '</div>' +
        '<h2 class="exam-result-title">' + (passed ? 'ĐẠT TỐT NGHIỆP ' + esc(E.level) + '!' : 'CHƯA ĐẠT TỐT NGHIỆP ' + esc(E.level)) + '</h2>' +
        '<p class="exam-result-sub">' + (passed
          ? 'Xuất sắc! Bạn đã vượt qua bài thi tốt nghiệp ' + esc(E.level) + ' và nhận huy hiệu 🎓 ' + esc(E.level) + ' trong Phòng luyện tập.'
          : 'Cần đạt từ ' + gradNeed() + '/' + E.total + ' câu (' + E.passPercent + '%) để tốt nghiệp ' + esc(E.level) + '. Ôn thêm rồi thi lại nhé — không giới hạn số lần thi!') + '</p>' +
        '<div class="exam-score"><b id="exam-score">' + E.correct + '/' + E.total + '</b><span>' + pct + '% · cần ' + gradNeed() + '/' + E.total + '</span></div>' +
        '<div class="exam-skills">' + examBreakdownHtml(E) + '</div>' +
        '<p class="exam-rec" id="exam-rec">' + (rec.passed
          ? '🎓 Huy hiệu ' + esc(E.level) + ' đã lưu · cao nhất ' + rec.best + '/' + E.total + ' · ' + rec.attempts + ' lượt thi'
          : 'Chưa có huy hiệu ' + esc(E.level) + ' · cao nhất ' + rec.best + '/' + E.total + ' · ' + rec.attempts + ' lượt thi') + '</p>' +
        '<div class="exam-result-actions">' +
          (passed
            ? '<button id="exam-hub-btn" class="primary-btn" type="button">📚 Về phòng luyện tập</button><button id="exam-retry-btn" class="secondary-btn" data-grad-start="' + E.level + '" type="button">🔄 Thi lại ' + esc(E.level) + '</button>'
            : '<button id="exam-retry-btn" class="primary-btn" data-grad-start="' + E.level + '" type="button">🔄 Thi lại ' + esc(E.level) + '</button><button id="exam-hub-btn" class="secondary-btn" type="button">📚 Về phòng luyện tập</button>') +
        '</div>' +
      '</div>';
  }
  function examQuestionHtml(E, q) {
    return examBarHtml(E) + questionHtml(q);
  }
  function renderExam() {
    var E = ui.exam && ui.exam.state;
    if (!E) { ui.mode = 'race'; render(); return; }
    DATA.LEVELS[0] = origLevel0;
    if (els.practiceBtn) { els.practiceBtn.textContent = '🏁 Quay lại chặng đua'; els.practiceBtn.classList.add('is-on'); }
    els.soundBtn.textContent = ui.soundOn ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
    els.soundBtn.setAttribute('aria-pressed', String(ui.soundOn));
    /* Không đụng tới sao / năng lượng của ván đua — HUD chỉ hiển thị tiến độ bài thi. */
    els.hudStars.textContent = '—';
    els.hudHearts.innerHTML = '';
    els.hudEnergyText.textContent = 'Thi tốt nghiệp không dùng năng lượng';
    els.hudScore.textContent = E.correct + '/' + E.total;
    renderTrack();
    els.stage.classList.remove('is-practice-hub');
    els.stage.classList.add('is-exam');
    if (E.status === 'finished') {
      els.stage.dataset.skill = 'read';
      els.stage.dataset.kind = 'mc';
      els.stage.dataset.outcome = 'playing';
      els.hudRound.textContent = (E.passed ? 'Đạt tốt nghiệp ' : 'Chưa đạt tốt nghiệp ') + E.level + ' · ' + E.correct + '/' + E.total;
      els.controls.style.display = 'none';
      els.controls.innerHTML = '';
      els.overlay.hidden = true; els.overlay.innerHTML = '';
      els.qPanel.innerHTML = renderExamResult(E);
      els.hostSay.textContent = ui.hostText;
      els.hostSub.textContent = ui.hostSub;
      els.hostSub.hidden = !ui.hostSub;
      window.gameState = R.examPublish(E);
      var primary = els.qPanel.querySelector('.exam-result-actions button');
      if (primary) { try { primary.focus({ preventScroll: true }); } catch (e) { try { primary.focus(); } catch (e2) {} } }
      return;
    }
    var q = R.examCurrent(E);
    if (!q) {
      els.stage.dataset.outcome = 'playing';
      els.qPanel.innerHTML = '';
      els.controls.style.display = 'none';
      els.controls.innerHTML = '';
      window.gameState = R.examPublish(E);
      return;
    }
    els.stage.dataset.skill = q.skill;
    els.stage.dataset.kind = q.kind;
    els.stage.dataset.outcome = 'playing';
    els.hudRound.textContent = 'Thi ' + E.level + ' · Câu ' + (E.index + 1) + '/' + E.total + ' · ' + DATA.SKILLS[q.skill].vi;
    var key = 'x:' + E.level + ':' + E.index + ':' + q.id;
    if (ui.mic.keyShown !== key) { resetMic(); ui.mic.keyShown = key; }
    var v = viewState();
    els.qPanel.innerHTML = examQuestionHtml(E, q);
    els.controls.style.display = '';
    els.controls.innerHTML = controlsHtml(q, v);
    els.overlay.hidden = true; els.overlay.innerHTML = '';
    syncMic();
    if (q.kind === 'type' && !E.locked) focusType();
    els.hostSay.textContent = ui.hostText;
    els.hostSub.textContent = ui.hostSub;
    els.hostSub.hidden = !ui.hostSub;
    window.gameState = R.examPublish(E);
  }

  /* =========================================================
     Render tổng + công bố trạng thái
     ========================================================= */
  function render() {
    if (ui.mode === 'practice') { renderPractice(); return; }
    if (ui.mode === 'exam' && ui.exam.state) { renderExam(); return; }
    DATA.LEVELS[0] = origLevel0;
    var q = R.currentQuestion(S);
    var shown = (S.outcome === 'won' || S.outcome === 'lost') ? DATA.LEVELS[S.level - 1] : q;
    els.stage.dataset.skill = shown.skill;
    els.stage.dataset.kind = shown.kind;
    els.stage.dataset.outcome = S.outcome;
    els.stage.classList.remove('is-practice-hub');
    els.controls.style.display = '';
    if (S.outcome === 'won') els.hudRound.textContent = 'Vô địch · ' + DATA.MAX_LEVEL + '/' + DATA.MAX_LEVEL;
    else if (S.outcome === 'lost') els.hudRound.textContent = 'Dừng ở vòng ' + S.level + '/' + DATA.MAX_LEVEL;
    else els.hudRound.textContent = 'Vòng ' + S.level + '/' + DATA.MAX_LEVEL + ' · ' + DATA.SKILLS[q.skill].vi;
    renderTrack();
    els.hudStars.textContent = S.stars;
    els.hudHearts.innerHTML = heartsHtml(S.energy);
    els.hudEnergyText.textContent = S.energy + ' năng lượng';
    els.hudScore.textContent = S.score;
    var key = 'r:' + S.level + ':' + q.id;
    if (ui.mic.keyShown !== key) { resetMic(); ui.mic.keyShown = key; }
    var v = viewState();
    els.qPanel.innerHTML = questionHtml(q);
    els.controls.innerHTML = controlsHtml(q, v);
    if (ui.shakeOnce) {
      ui.shakeOnce = false;
      var target = els.controls.querySelector('.shake-target');
      if (target) target.classList.add('shake');
    }
    els.hostSay.textContent = ui.hostText;
    els.hostSub.textContent = ui.hostSub;
    els.hostSub.hidden = !ui.hostSub;
    els.soundBtn.textContent = ui.soundOn ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
    els.soundBtn.setAttribute('aria-pressed', String(ui.soundOn));
    if (els.practiceBtn) { els.practiceBtn.textContent = '🎯 Phòng luyện tập · ' + DATA.BANK.length + ' câu'; els.practiceBtn.classList.remove('is-on'); }
    renderOverlay();
    syncMic();
    if (S.outcome !== 'playing' && ui.lastOutcome === 'playing') {
      var btn = els.overlay.querySelector('button');
      if (btn) { try { btn.focus({ preventScroll: true }); } catch (e) { try { btn.focus(); } catch (e2) {} } }
    }
    ui.lastOutcome = S.outcome;
    window.gameState = R.publish(S);
  }

  /* =========================================================
     Hành động của người chơi
     ========================================================= */
  function afterCorrect(ev) {
    SFX.correct(); bump('score');
    burstConfetti(ev.kind === 'won' ? 46 : 16);
    toast('+' + ev.gain + ' điểm' + (ev.doubled ? ' ×2 ⭐' : '') + (ev.bonus ? ' · 🔥 thưởng chuỗi +' + ev.bonus : ''), 'ok');
    if (ev.kind === 'won') {
      SFX.win();
      setHost('CHIẾN THẮNG! Bạn đã chinh phục cả ' + DATA.MAX_LEVEL + ' vòng (' + DATA.CHAPTERS.length + ' chặng) Lingo Party!', 'Cùng ngắm bảng thành tích và thử lại với chiến lược khác nhé!');
      setTimeout(function () { burstConfetti(64); }, 380);
    } else {
      var n = (S.firstTry + S.level + S.energy) % PRAISE.length;
      setHost(PRAISE[n] + ' +' + ev.gain + ' điểm!', ev.q.explain + ' → ' + ev.q.vi);
    }
  }
  function scheduleAutoAudio() {
    var nextLevel = S.level;
    setTimeout(function () {
      if (ui.mode !== 'race' || S.outcome !== 'playing' || S.level !== nextLevel) return;
      var nq = R.currentQuestion(S);
      if (nq.skill === 'listen') playCurrentAudio(1);
    }, 560);
  }
  function runRules(fn) {
    if (!isPractice()) return fn(S);
    if (practiceDoneNow()) return { kind: 'ignored' };
    var orig = DATA.LEVELS[0];
    DATA.LEVELS[0] = ui.practice.q;
    try { return fn(PS); } finally { DATA.LEVELS[0] = orig; }
  }
  function runExam(act) {
    if (!isExam()) return { kind: 'ignored' };
    return R.examAction(ui.exam.state, act);
  }
  function handleExamEvent(ev) {
    var E = ui.exam.state;
    if (!E) return;
    var q = R.examCurrent(E);
    if (ev.kind === 'exam-judged') {
      ui.typeDraft = '';
      if (ev.correct) {
        SFX.correct(); bump('score'); burstConfetti(16);
        toast('🎉 Chính xác! ' + E.correct + '/' + E.total + ' câu đúng', 'ok');
        setHost('Chính xác! +1 câu đúng', q.explain + ' → ' + q.vi);
      } else {
        SFX.wrong(); bump('energy');
        toast('❌ Chưa đúng! Xem đáp án đúng bên dưới nhé.', 'bad', 1900);
        setHost('Chưa đúng câu này rồi!', 'Đáp án đúng: ' + examAnswerText(q) + '. Còn ' + (E.total - E.index - 1) + ' câu phía trước — cố lên nhé!');
      }
      render();
      var nb = document.getElementById('exam-next-btn');
      if (nb) { try { nb.focus({ preventScroll: true }); } catch (e) { try { nb.focus(); } catch (e2) {} } }
      return;
    }
    /* Bước làm dở: chip, fill, place, link, select, clear, speak */
    if (ev.kind === 'clear' || ev.kind === 'select') SFX.click(); else SFX.pop();
    render();
    if (q.kind === 'type' && !E.locked) focusType();
  }
  function onExamNext() {
    if (!isExam()) return;
    var E = ui.exam.state;
    var ev = R.examNext(E);
    if (ev.kind === 'ignored') return;
    if (ev.kind === 'exam-finished') {
      var rec = gradRecord(E.level);
      rec.attempts += 1;
      if (E.correct > rec.best) rec.best = E.correct;
      if (E.passed) rec.passed = true;
      ui.grad.records[E.level] = rec;
      saveGradRecords();
      ui.typeDraft = '';
      resetMic();
      if (E.passed) {
        SFX.win(); burstConfetti(52);
        toast('🎓 Đạt tốt nghiệp ' + E.level + '! ' + E.correct + '/' + E.total + ' câu đúng', 'ok', 2800);
        setHost('CHÚC MỪNG TỐT NGHIỆP ' + E.level + '! Bạn đúng ' + E.correct + '/' + E.total + ' câu (' + R.examPercent(E) + '%).', 'Huy hiệu 🎓 ' + E.level + ' đã được lưu vào Phòng luyện tập — hãy thử thi tốt nghiệp trình độ tiếp theo nhé!');
        setTimeout(function () { burstConfetti(56); }, 380);
      } else {
        SFX.lose();
        toast('📘 Chưa đạt ' + E.level + ' (' + E.correct + '/' + E.total + ') — thi lại nhé!', 'info', 2600);
        setHost('Chưa đạt tốt nghiệp ' + E.level + ' lần này!', 'Bạn đúng ' + E.correct + '/' + E.total + ' câu (' + R.examPercent(E) + '%). Cần từ ' + gradNeed() + '/' + E.total + ' câu — ôn thêm rồi thi lại nhé, không giới hạn lượt!');
      }
      render();
      return;
    }
    if (ev.kind === 'next') {
      ui.typeDraft = '';
      resetMic();
      var nq = ev.q;
      setHost('Câu ' + (E.index + 1) + '/' + E.total + ' · ' + DATA.SKILLS[nq.skill].vi + ' · ' + nq.title, 'Mỗi câu chỉ làm một lượt — đọc kỹ rồi chọn đáp án nhé!');
      render();
      scheduleExamAudio();
    }
  }
  function handleEvent(ev, source) {
    if (!ev || ev.kind === 'ignored') return;
    if (isExam()) { handleExamEvent(ev); return; }
    var practice = isPractice(), q = curQ();
    if (ev.kind === 'correct' || ev.kind === 'won') {
      if (practice) {
        ui.practice.doneNow = true;
        ui.practice.done[q.id] = true;
        ui.practice.feedback = { ok: true };
        savePracticeDone();
        PS = R.create(); PS.level = 1;
        SFX.correct(); bump('score'); burstConfetti(26);
        toast('🎉 Chính xác! Đã đánh dấu hoàn thành câu này.', 'ok');
        render();
        return;
      }
      afterCorrect(ev);
      render();
      if (ev.kind === 'correct') scheduleAutoAudio();
      return;
    }
    if (ev.kind === 'wrong' || ev.kind === 'lost') {
      if (practice) {
        SFX.wrong();
        PS = R.create(); PS.level = 1;
        ui.typeDraft = '';
        ui.practice.feedback = { ok: false, msg: source === 'type' ? 'Chưa đúng đáp án!' : source === 'mc' ? 'Chưa đúng đáp án!' : 'Chưa đúng rồi!' };
        render();
        if (q.kind === 'type') focusType();
        return;
      }
      var lost = ev.kind === 'lost';
      if (lost) SFX.lose(); else SFX.wrong();
      bump('energy');
      ui.shakeOnce = true;
      if (source === 'type') ui.typeDraft = '';
      if (lost) {
        toast('💔 Hết năng lượng!', 'bad');
        setHost('Hết năng lượng rồi! Bạn dừng ở vòng ' + S.level + '.', S.stars >= 1 ? 'Bạn còn ' + S.stars + ' ⭐ — có thể hồi sinh để đi tiếp!' : 'Bạn đã dùng hết ⭐. Chơi lại từ đầu để phục thù nhé!');
      } else {
        toast((source === 'mc' ? 'Ối! ' : 'Chưa đúng! ') + '−1 ❤️ · còn ' + S.energy + ' ❤️', 'bad');
        var sub = source === 'mc' ? 'Đáp án vừa chọn đã bị loại — thử lại nhé!'
          : q.kind === 'type' ? 'Kiểm tra chính tả và thì của động từ rồi thử lại nhé!'
          : q.kind === 'builder' ? 'Các thẻ đã trở về chỗ cũ — chú ý trật tự từ nhé!'
          : q.kind === 'cloze' ? 'Các ô trống đã được xoá — đọc kỹ câu và thử lại nhé!'
          : 'Lựa chọn đã được xoá — thử lại nhé!';
        setHost(WRONG_HOST[(S.level + S.wrongTries) % WRONG_HOST.length], 'Mất 1 ❤️, còn ' + S.energy + ' ❤️. ' + sub);
      }
      render();
      if (q.kind === 'type' && !lost) focusType();
      return;
    }
    /* Bước làm dở: chip, fill, place, link, select, clear */
    if (ev.kind === 'clear' || ev.kind === 'select') SFX.click(); else SFX.pop();
    if (practice) ui.practice.feedback = null;
    render();
  }
  function onAnswer(i) { handleEvent(isExam() ? runExam({ type: 'answer', value: i }) : runRules(function (st) { return R.applyAnswer(st, i); }), 'mc'); }
  function onChip(i) { handleEvent(isExam() ? runExam({ type: 'chip', value: i }) : runRules(function (st) { return R.applyChip(st, i); }), 'builder'); }
  function onBlank(i) { handleEvent(isExam() ? runExam({ type: 'blank', value: i }) : runRules(function (st) { return R.applyBlank(st, i); }), 'cloze'); }
  function onSort(i, b) { handleEvent(isExam() ? runExam({ type: 'sort', item: i, bucket: b }) : runRules(function (st) { return R.applySort(st, i, b); }), 'sort'); }
  function onMatchLeft(i) { handleEvent(isExam() ? runExam({ type: 'matchLeft', left: i }) : runRules(function (st) { return R.applyMatchLeft(st, i); }), 'match'); }
  function onMatchRight(j) { handleEvent(isExam() ? runExam({ type: 'matchRight', right: j }) : runRules(function (st) { return R.applyMatchRight(st, j); }), 'match'); }
  function onClear() { handleEvent(isExam() ? runExam({ type: 'clear' }) : runRules(function (st) { return R.applyClear(st); }), 'clear'); }
  function onTypeSubmit() {
    var inp = document.getElementById('type-input');
    var val = inp ? inp.value : ui.typeDraft;
    if (!String(val || '').trim()) { if (inp) inp.focus(); return; }
    handleEvent(isExam() ? runExam({ type: 'type', text: val }) : runRules(function (st) { return R.applyType(st, val); }), 'type');
  }
  function onHint() {
    if (isPractice() || isExam() || S.outcome !== 'playing') return;
    var ev = R.applyHint(S);
    if (ev.kind === 'ignored') return;
    SFX.hint(); bump('stars');
    toast('💡 Đã dùng 1 ⭐ — đọc gợi ý nhé!', 'gold');
    if (ev.q.kind === 'mc' && ev.eliminated >= 0) setHost('Phao trợ giúp đã mở! Một đáp án sai đã bị gạch bỏ.', 'Gợi ý nằm trong khung câu hỏi. Điểm thưởng của câu này không đổi.');
    else if (ev.q.kind === 'mc') setHost('Phao trợ giúp đã mở!', 'Các đáp án sai đã bị loại trước đó — giờ chỉ còn đáp án đúng.');
    else setHost('Phao trợ giúp đã mở!', 'Gợi ý nằm trong khung câu hỏi. Điểm thưởng của câu này không đổi.');
    render();
  }
  function onBet() {
    if (isPractice() || isExam() || S.outcome !== 'playing') return;
    var ev = R.applyBet(S);
    if (ev.kind === 'ignored') return;
    SFX.hint(); bump('stars');
    toast('⭐ Đã cược 1 sao — câu Chung kết ×2 điểm!', 'gold');
    setHost('Đã đặt cược 1 ⭐! Nếu câu Chung kết chính xác, bạn nhận gấp đôi điểm.', 'Cược sao không làm thay đổi điểm của các vòng trước. Chúc may mắn!');
    render();
  }
  function onRevive() {
    if (isPractice() || isExam()) return;
    var ev = R.applyRevive(S);
    if (ev.kind === 'ignored') return;
    SFX.hint(); bump('stars'); bump('energy');
    toast('💫 Hồi sinh! +2 ❤️ · còn ' + S.stars + ' ⭐', 'info');
    setHost('Hồi sinh thành công! Bạn có ' + S.energy + ' ❤️, tiếp tục chinh phục vòng ' + S.level + ' nào!', 'Điểm số và các câu đã qua được giữ nguyên.');
    render();
  }
  function onReset() {
    stopSpeaking();
    try { if (recog) recog.abort(); } catch (e) {}
    DATA.LEVELS[0] = origLevel0;
    var wasPractice = isPractice() || isExam();
    ui.mode = 'race';
    ui.exam.state = null;
    ui.practice.hub = true; ui.practice.doneNow = false; ui.practice.feedback = null; ui.practice.q = null;
    R.reset(S);
    ui.fallbackId = ''; ui.shakeOnce = false; ui.lastOutcome = 'playing'; ui.typeDraft = '';
    resetMic();
    setHost(INTRO.say, INTRO.sub);
    setEq(false);
    SFX.pop();
    render();
    toast(wasPractice ? '🏁 Đã quay lại chặng đua với ván mới — cố lên nhé!' : '🎬 Ván mới bắt đầu — cố lên nhé!', 'info');
  }
  function toggleSound() {
    ui.soundOn = !ui.soundOn;
    if (!ui.soundOn) { stopSpeaking(); setEq(false); }
    render();
    toast(ui.soundOn ? '🔊 Đã bật âm thanh' : '🔇 Đã tắt âm thanh', 'info');
  }

  /* =========================================================
     Âm thanh câu hỏi Nghe / câu mẫu Nói
     ========================================================= */
  function setEq(on, ms) {
    var eq = document.getElementById('eq'), disc = document.getElementById('audio-play');
    if (ui.eqTimer) { clearTimeout(ui.eqTimer); ui.eqTimer = null; }
    if (eq) eq.classList.toggle('is-on', !!on);
    if (disc) disc.classList.toggle('is-speaking', !!on);
    if (on && ms) ui.eqTimer = setTimeout(function () { setEq(false); }, ms);
  }
  function playCurrentAudio(mult) {
    var st = A(), q = curQ();
    if (!q || q.skill !== 'listen' || st.outcome !== 'playing' || questionLocked()) return;
    if (!ui.soundOn) { toast('🔇 Âm thanh đang tắt — bật ở nút “Âm thanh” nhé!', 'info'); return; }
    if (ttsBroken) { revealFallback(q); return; }
    var rate = Math.max(0.5, (q.audio.rate || 0.95) * (mult || 1));
    var dur = Math.min(9000, 900 + (q.audio.text.length * 95) / rate);
    setEq(true, dur);
    speak(q.audio.text, rate, {
      onEnd: function () { setEq(false); },
      onFail: function () { setEq(false); revealFallback(q); }
    });
  }
  function revealFallback(q) {
    ui.fallbackId = q.id;
    var fb = document.getElementById('tts-fallback');
    if (!fb) {
      var body = els.qPanel.querySelector('.listen-body');
      if (body) {
        fb = document.createElement('div');
        fb.className = 'fallback'; fb.id = 'tts-fallback';
        fb.textContent = '🔈 Trình duyệt chưa phát được giọng đọc. Lời thoại: “' + q.audio.text + '”';
        body.appendChild(fb);
      }
    }
    setEq(false);
  }
  function playModelAudio() {
    var st = A(), q = curQ();
    if (!q || q.skill !== 'speak') return;
    if (!ui.soundOn) { toast('🔇 Âm thanh đang tắt — bật ở nút “Âm thanh” nhé!', 'info'); return; }
    if (ttsBroken) { toast('🔈 Trình duyệt chưa hỗ trợ đọc to. Bạn đọc to theo câu mẫu trên màn hình nhé!', 'info'); return; }
    speak(q.say.text, 0.86, {
      onStart: function () { setMic('', '🔊 Đang đọc câu mẫu…'); },
      onEnd: function () {
        if (curQ() === q && A().outcome === 'playing' && !micDone(A(), q)) setMic('', defaultMicStatus(q, false));
      },
      onFail: function () { toast('🔈 Chưa phát được giọng mẫu. Bạn đọc to theo câu trên màn hình nhé!', 'info'); }
    });
  }

  /* =========================================================
     PWA: cài lên màn hình chính & chơi offline
     ========================================================= */
  var installEvt = null;
  var installBtn = document.getElementById('install-btn');
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function onInstall() {
    if (installEvt) {
      var evt = installEvt;
      installEvt = null;
      try { evt.prompt(); } catch (e) {}
      if (evt.userChoice && evt.userChoice.then) evt.userChoice.then(function () {});
      return;
    }
    if (isIOS) toast('Trên Safari: bấm nút Chia sẻ (□↑) rồi chọn “Thêm vào MH chính” để cài nhé!', 'info', 4600);
    else toast('Mở menu trình duyệt → “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính” để cài nhé!', 'info', 4600);
  }
  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault();
    installEvt = ev;
    if (installBtn && !isStandalone()) installBtn.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    installEvt = null;
    if (installBtn) installBtn.hidden = true;
  });
  if (installBtn && isIOS && !isStandalone()) installBtn.hidden = false;

  /* =========================================================
     Sự kiện
     ========================================================= */
  document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!t || t.disabled) return;
    var id = t.id || '';
    if (t.classList.contains('option')) { onAnswer(Number(t.getAttribute('data-opt'))); return; }
    if (t.classList.contains('chip')) { onChip(Number(t.getAttribute('data-chip'))); return; }
    if (t.classList.contains('bank-chip')) { onBlank(Number(t.getAttribute('data-bank'))); return; }
    if (t.classList.contains('blank') && t.classList.contains('filled')) { onClear(); return; }
    if (t.classList.contains('bucket-btn')) { onSort(Number(t.getAttribute('data-item')), Number(t.getAttribute('data-bucket'))); return; }
    if (t.classList.contains('match-left')) { onMatchLeft(Number(t.getAttribute('data-left'))); return; }
    if (t.classList.contains('match-right')) { onMatchRight(Number(t.getAttribute('data-right'))); return; }
    if (t.classList.contains('clear-btn')) { onClear(); return; }
    if (id === 'type-submit') { onTypeSubmit(); return; }
    if (id === 'hint-btn') { onHint(); return; }
    if (id === 'bet-btn') { onBet(); return; }
    if (id === 'audio-play') { playCurrentAudio(1); return; }
    if (id === 'audio-slow') { playCurrentAudio(0.68); return; }
    if (id === 'model-play') { playModelAudio(); return; }
    if (id === 'mic-btn') { onMic(); return; }
    if (id === 'mic-self') { onSelfCheck(); return; }
    if (id === 'reset-btn' || id === 'play-again' || id === 'restart-btn') { onReset(); return; }
    if (id === 'revive-btn') { onRevive(); return; }
    if (id === 'sound-btn') { toggleSound(); return; }
    if (id === 'install-btn') { onInstall(); return; }
    if (id === 'practice-btn') { onPracticeToggle(); return; }
    if (id === 'exam-next-btn') { onExamNext(); return; }
    if (id === 'exam-quit-btn' || id === 'exam-hub-btn') { exitExamToHub(); return; }
    if (t.hasAttribute('data-grad-start')) { startExam(t.getAttribute('data-grad-start')); return; }
    if (id === 'practice-hub-btn') { ui.practice.hub = true; ui.practice.feedback = null; render(); return; }
    if (id === 'practice-next-btn') { nextPractice(1); return; }
    if (id === 'practice-prev-btn') { nextPractice(-1); return; }
    if (id === 'practice-rand-btn') { randomPractice(); return; }
    if (t.classList.contains('hub-item')) { startPracticeQuestion(t.getAttribute('data-bank-id')); return; }
    if (t.hasAttribute('data-fskill')) { ui.practice.filterSkill = t.getAttribute('data-fskill'); render(); return; }
    if (t.hasAttribute('data-fkind')) { ui.practice.filterKind = t.getAttribute('data-fkind'); render(); return; }
    if (t.hasAttribute('data-fcefr')) { ui.practice.filterCefr = t.getAttribute('data-fcefr'); render(); return; }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'type-input') ui.typeDraft = ev.target.value;
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var tag = (ev.target && ev.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      if (ev.key === 'Enter' && ev.target && ev.target.id === 'type-input') { ev.preventDefault(); onTypeSubmit(); }
      return;
    }
    if (ev.repeat) return;
    if (isExam() && ui.exam.state && ui.exam.state.status === 'playing' && ui.exam.state.locked) {
      if (ev.key === 'Enter') {
        if (ev.target && ev.target.id === 'exam-next-btn') return;
        ev.preventDefault(); onExamNext();
      }
      return;
    }
    var st = A(), q = curQ();
    if (!q || st.outcome !== 'playing' || questionLocked()) return;
    if (ev.key >= '1' && ev.key <= '9') {
      var n = Number(ev.key) - 1;
      if (q.kind === 'mc' && n < q.options.length) { ev.preventDefault(); onAnswer(n); }
      else if (q.kind === 'builder' && n < q.chips.length) { ev.preventDefault(); onChip(n); }
      else if (q.kind === 'cloze' && n < q.bank.length) { ev.preventDefault(); onBlank(n); }
    }
  });

  /* Đăng ký service worker (chỉ khi mở qua http/https) để chơi offline sau lần tải đầu.
     - sw.js luôn được kiểm tra bản mới, không lấy từ bộ nhớ đệm HTTP.
     - Khi bản mới tiếp quản trang (controllerchange): nếu người chơi chưa bắt đầu
       thì tải lại ngay để dùng bản mới; nếu đang chơi dở thì chỉ báo nhẹ, ván chơi
       không bị gián đoạn và lần mở sau sẽ tự dùng bản mới. */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    var hadSwController = !!navigator.serviceWorker.controller;
    var swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadSwController || swReloading) return;
      swReloading = true;
      var swState = window.gameState;
      var swUntouched = !swState || (swState.level === 1 && swState.score === 0 && swState.outcome === 'playing');
      if (swUntouched) { location.reload(); return; }
      swReloading = false;
      hadSwController = false;
      toast('🔄 Đã có bản mới — mở lại trang sau khi chơi xong để cập nhật', 'info', 4200);
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (reg && typeof reg.update === 'function') { try { reg.update(); } catch (e) {} }
      }).catch(function () {});
    });
  }

  /* Khởi động: hiển thị câu 1 ngay lập tức, không có màn hình chặn. */
  render();
})();

/* v7: 342 câu luyện tập (A1 150 · A2 150 · B1 42) + Thi tốt nghiệp A1/A2 — tự cập nhật qua service worker (xem cap-nhat-web.ps1 ở thư mục dự án). */
