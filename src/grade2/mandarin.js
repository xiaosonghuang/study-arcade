// Interactive offline-safe Mandarin reading & writing studio (#mandarin).
const zhUI = {
  strokeStep: 0,
  strokeTimer: null,
  quizIndex: 0,
  quizKind: "listen", // "listen" | "radical"
  quizChoice: -1,
  quizHint: false,
  storyChoice: -1,
  voiceNote: "",
  inkPaths: [],
  drawing: false,
};

function freshMandarin() {
  return {
    unit: 0,
    mode: "meet",
    charIndex: 0,
    storyIndex: 0,
    pinyin: true,
    guideMode: "ghost",
    known: {},
    traced: {},
    matched: {},
    storiesDone: {},
  };
}

function cleanMandarin(raw) {
  const m = freshMandarin();
  if (!raw || typeof raw !== "object") return m;
  m.unit = clampInt(raw.unit, 0, MANDARIN_UNITS.length - 1);
  if (["meet", "write", "quiz", "story"].includes(raw.mode)) m.mode = raw.mode;
  m.charIndex = clampInt(
    raw.charIndex,
    0,
    MANDARIN_UNITS[m.unit].chars.length - 1,
  );
  m.storyIndex = clampInt(raw.storyIndex, 0, MANDARIN_STORIES.length - 1);
  if (typeof raw.pinyin === "boolean") m.pinyin = raw.pinyin;
  if (["ghost", "stroke", "blank"].includes(raw.guideMode))
    m.guideMode = raw.guideMode;
  for (const item of ALL_MANDARIN_CHARS) {
    const ch = item.char;
    if (raw.known?.[ch] === true) m.known[ch] = true;
    if (raw.matched?.[ch] === true) m.matched[ch] = true;
    const tr = raw.traced?.[ch];
    if (Number.isInteger(tr) && tr > 0 && tr < 500) m.traced[ch] = tr;
  }
  MANDARIN_STORIES.forEach((_, i) => {
    if (raw.storiesDone?.[i] === true) m.storiesDone[i] = true;
  });
  return m;
}

function stopMandarinMedia() {
  if (zhUI.strokeTimer) {
    clearInterval(zhUI.strokeTimer);
    zhUI.strokeTimer = null;
  }
  try {
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  } catch {}
}

function speakMandarin(text) {
  zhUI.voiceNote = "";
  try {
    if (
      typeof speechSynthesis === "undefined" ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      zhUI.voiceNote =
        "This browser has no built-in voice. Use Pinyin or have a grown-up read the Mandarin aloud.";
      return false;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.84;
    const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
    const zhVoice =
      voices.find((v) => /^zh[-_]CN/i.test(v.lang)) ||
      voices.find((v) => /^zh/i.test(v.lang));
    if (zhVoice) u.voice = zhVoice;
    speechSynthesis.speak(u);
    return true;
  } catch {
    zhUI.voiceNote =
      "Voice playback is unavailable offline here. Read the Pinyin or ask a grown-up to say it aloud.";
    return false;
  }
}

function currentZhUnit() {
  return MANDARIN_UNITS[state.mandarin.unit] || MANDARIN_UNITS[0];
}

function currentZhChar() {
  const unit = currentZhUnit();
  const idx = clampInt(state.mandarin.charIndex, 0, unit.chars.length - 1);
  return unit.chars[idx];
}

function zhUnitProgress(unit) {
  const m = state.mandarin;
  return unit.chars.filter(
    (c) => m.known[c.char] || m.traced[c.char] || m.matched[c.char],
  ).length;
}

function zhMasterySummary() {
  const m = state.mandarin;
  return {
    known: Object.keys(m.known).length,
    traced: Object.keys(m.traced).length,
    matched: Object.keys(m.matched).length,
    stories: Object.keys(m.storiesDone).length,
  };
}

function strokeStartPoint(d) {
  const m = /^M\s*([0-9.]+)[,\s]+([0-9.]+)/.exec(d);
  return m ? [Number(m[1]), Number(m[2])] : [50, 50];
}

function strokeSvgMarkup(item, upto, animateLast) {
  const total = item.strokes.length;
  const shown = upto === 0 ? total : Math.min(upto, total);
  const ghosts = item.strokes
    .map(
      (d) =>
        '<path d="' +
        d +
        '" fill="none" stroke="#d5ddd0" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>',
    )
    .join("");
  const active = item.strokes
    .slice(0, shown)
    .map((d, i) => {
      const isLatest = i === shown - 1;
      const cls = isLatest && animateLast ? "zhStrokeAnim" : "";
      const color = isLatest ? "#24594a" : "#1e3531";
      return (
        '<path d="' +
        d +
        '" class="' +
        cls +
        '" fill="none" stroke="' +
        color +
        '" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>'
      );
    })
    .join("");
  const dots = item.strokes
    .slice(0, shown)
    .map((d, i) => {
      const [x, y] = strokeStartPoint(d);
      const isLatest = i === shown - 1;
      return (
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        (isLatest ? 5.6 : 4.3) +
        '" fill="' +
        (isLatest ? "#b95816" : "#50645d") +
        '"/>' +
        '<text x="' +
        x +
        '" y="' +
        (y + 2.4) +
        '" text-anchor="middle" font-size="6.4" font-weight="800" fill="#ffffff">' +
        (i + 1) +
        "</text>"
      );
    })
    .join("");
  return (
    '<svg viewBox="0 0 100 100" class="zhSvg" role="img" aria-label="Stroke order for ' +
    esc(item.char) +
    ', showing ' +
    shown +
    " of " +
    total +
    ' strokes">' +
    '<rect x="2" y="2" width="96" height="96" rx="4" fill="#fffdf7" stroke="#b9c6b2" stroke-width="1.5"/>' +
    '<line x1="50" y1="2" x2="50" y2="98" stroke="#d9e0d3" stroke-width="1" stroke-dasharray="3,3"/>' +
    '<line x1="2" y1="50" x2="98" y2="50" stroke="#d9e0d3" stroke-width="1" stroke-dasharray="3,3"/>' +
    '<line x1="2" y1="2" x2="98" y2="98" stroke="#e8ede3" stroke-width="0.9" stroke-dasharray="3,3"/>' +
    '<line x1="98" y1="2" x2="2" y2="98" stroke="#e8ede3" stroke-width="0.9" stroke-dasharray="3,3"/>' +
    ghosts +
    active +
    dots +
    "</svg>"
  );
}

function zhCharStrip(unit) {
  const m = state.mandarin;
  return (
    '<div class="zhCharGrid" role="group" aria-label="Characters in this unit">' +
    unit.chars
      .map((c, i) => {
        const done = m.known[c.char] || m.traced[c.char] || m.matched[c.char];
        const on = i === m.charIndex;
        return (
          '<button class="zhCharTile' +
          (on ? " on" : "") +
          (done ? " done" : "") +
          '" data-act="zhChar" data-val="' +
          i +
          '" aria-pressed="' +
          on +
          '"><span class="hanzi">' +
          esc(c.char) +
          "</span>" +
          (m.pinyin ? "<small>" + esc(c.pinyin) + "</small>" : "") +
          (done ? '<i class="zhTick" aria-label="practiced">✓</i>' : "") +
          "</button>"
        );
      })
      .join("") +
    "</div>"
  );
}

function zhMeetView(unit, item) {
  const m = state.mandarin;
  const known = Boolean(m.known[item.char]);
  const wordsHtml = item.words
    .map(
      ([w, py, en]) =>
        '<button class="zhWordChip" data-act="zhSpeak" data-val="' +
        esc(w) +
        '"><span class="hanzi">' +
        esc(w) +
        "</span>" +
        (m.pinyin ? " <small>" + esc(py) + "</small>" : "") +
        " <small>· " +
        esc(en) +
        "</small></button>",
    )
    .join("");
  return (
    zhCharStrip(unit) +
    '<section class="panel"><div class="zhMeetGrid">' +
    '<div class="zhBigCard"><div class="mizige"><span class="hanzi zhHeroChar" lang="zh-Hans">' +
    esc(item.char) +
    "</span></div>" +
    (m.pinyin ? '<p class="pinyin">' + esc(item.pinyin) + "</p>" : "") +
    '<p class="zhGloss">' +
    esc(item.gloss) +
    "</p>" +
    '<div class="btnrow">' +
    button("Listen to word", "zhSpeak", item.char, "primary") +
    button("Try writing it", "zhMode", "write") +
    "</div></div>" +
    '<div class="zhMeetBody">' +
    '<p class="eyebrow">Picture &amp; radical clue</p>' +
    "<h3>" +
    esc(item.radical) +
    "</h3><p>" +
    esc(item.story) +
    "</p>" +
    '<div class="inset zhPhraseBox"><p class="zhSentence" lang="zh-Hans">' +
    esc(item.phrase) +
    "</p>" +
    (m.pinyin ? '<p class="small">' + esc(item.phrasePinyin) + "</p>" : "") +
    '<p class="caption">' +
    esc(item.phraseEn) +
    "</p>" +
    button("Hear this sentence", "zhSpeak", item.phrase) +
    "</div>" +
    '<p class="eyebrow mt">Everyday words you know</p><div class="chips">' +
    wordsHtml +
    "</div>" +
    (zhUI.voiceNote ? '<p class="hint" role="status">' + esc(zhUI.voiceNote) + "</p>" : "") +
    '<div class="btnrow mt">' +
    button(
      known ? "I can read " + item.char + " ✓" : "Mark " + item.char + " as I can read it",
      "zhToggleKnown",
      item.char,
      known ? "on" : "primary",
      'aria-pressed="' + known + '"',
    ) +
    button(
      "Next character",
      "zhChar",
      (m.charIndex + 1) % unit.chars.length,
    ) +
    "</div></div></div></section>"
  );
}

function zhWriteView(unit, item) {
  const m = state.mandarin;
  const total = item.strokes.length;
  const stepLabel =
    zhUI.strokeStep === 0
      ? "All " + total + " strokes"
      : "Stroke " + zhUI.strokeStep + " of " + total;
  const tracedCount = m.traced[item.char] || 0;
  const guides = [
    ["ghost", "Trace ghost"],
    ["stroke", "One stroke at a time"],
    ["blank", "From memory"],
  ]
    .map(([k, l]) =>
      button(
        l,
        "zhGuide",
        k,
        m.guideMode === k ? "on" : "",
        'aria-pressed="' + (m.guideMode === k) + '"',
      ),
    )
    .join("");
  return (
    zhCharStrip(unit) +
    '<section class="panel"><div class="zhWriteHead"><div><h2>Write <span class="hanzi" lang="zh-Hans">' +
    esc(item.char) +
    "</span>" +
    (m.pinyin ? " (" + esc(item.pinyin) + ")" : "") +
    " · " +
    esc(item.gloss) +
    '</h2><p class="small">Follow the orange dot and numbers 1 to ' +
    total +
    ". Top to bottom, left to right.</p></div>" +
    button("Listen", "zhSpeak", item.char) +
    '</div><div class="zhWriteGrid">' +
    '<div class="zhDemoCol"><p class="eyebrow">1. Watch stroke order</p>' +
    '<div id="zhStrokeDemo">' +
    strokeSvgMarkup(item, zhUI.strokeStep, Boolean(zhUI.strokeTimer || zhUI.strokeStep > 0)) +
    '</div><div class="btnrow">' +
    button(zhUI.strokeTimer ? "Pause" : "Play strokes", "zhStrokePlay", "", "primary") +
    button("Next stroke", "zhStrokeNext", "") +
    button("Show all", "zhStrokeAll", "") +
    '</div><p class="caption">' +
    esc(stepLabel) +
    "</p></div>" +
    '<div class="zhPadCol"><p class="eyebrow">2. Trace with your finger or stylus</p>' +
    '<div class="zhPadWrap"><canvas id="zhCanvas" width="320" height="320" aria-label="Writing practice grid for ' +
    esc(item.char) +
    '"></canvas></div>' +
    '<div class="chips" role="group" aria-label="Tracing guide mode">' +
    guides +
    '</div><div class="btnrow">' +
    button("Undo stroke", "zhUndo", "") +
    button("Clear pad", "zhClear", "") +
    button(
      tracedCount ? "Practiced " + tracedCount + "× ✓ (+1)" : "I practiced writing " + item.char + "!",
      "zhMarkTraced",
      item.char,
      "primary",
    ) +
    "</div></div></div></section>"
  );
}

function zhQuizChoices(item, unit) {
  const pool = [item.char];
  for (const d of item.distractors || []) {
    if (!pool.includes(d)) pool.push(d);
  }
  for (const c of unit.chars) {
    if (pool.length >= 3) break;
    if (!pool.includes(c.char)) pool.push(c.char);
  }
  // Deterministic rotation per character index so answer isn't always first
  const shift = (item.charIndex + state.mandarin.unit) % pool.length;
  return pool.slice(shift).concat(pool.slice(0, shift));
}

function zhQuizView(unit) {
  const m = state.mandarin;
  const kindTabs =
    '<div class="tabs">' +
    button(
      "Hear & spot the character",
      "zhQuizKind",
      "listen",
      zhUI.quizKind === "listen" ? "on" : "",
      'aria-pressed="' + (zhUI.quizKind === "listen") + '"',
    ) +
    button(
      "Radical detective",
      "zhQuizKind",
      "radical",
      zhUI.quizKind === "radical" ? "on" : "",
      'aria-pressed="' + (zhUI.quizKind === "radical") + '"',
    ) +
    "</div>";
  if (zhUI.quizKind === "radical") {
    const idx = clampInt(zhUI.quizIndex, 0, MANDARIN_RADICAL_QUIZ.length - 1);
    const q = MANDARIN_RADICAL_QUIZ[idx];
    const ok = zhUI.quizChoice === q.correct;
    return (
      kindTabs +
      '<section class="panel"><p class="eyebrow">Radical detective · ' +
      (idx + 1) +
      " of " +
      MANDARIN_RADICAL_QUIZ.length +
      '</p><p class="stem">' +
      esc(q.prompt) +
      "</p>" +
      button("Hear the Mandarin words", "zhSpeak", q.speak) +
      '<div class="mt">' +
      q.choices
        .map((c, i) =>
          button(
            c,
            "zhRadicalPick",
            i,
            "choice" + (zhUI.quizChoice === i ? " on" : ""),
            'aria-pressed="' + (zhUI.quizChoice === i) + '"',
          ),
        )
        .join("") +
      "</div>" +
      (zhUI.quizChoice >= 0
        ? feed(
            ok
              ? "Yes! " + q.why
              : "Look closely at the shared side or top part of those characters and try again.",
            ok,
          )
        : "") +
      '<div class="btnrow">' +
      button(
        "Next detective clue",
        "zhQuizNext",
        "",
        ok ? "primary" : "",
      ) +
      "</div></section>"
    );
  }
  const idx = clampInt(zhUI.quizIndex, 0, unit.chars.length - 1);
  const item = unit.chars[idx];
  const opts = zhQuizChoices(item, unit);
  const chosenChar = zhUI.quizChoice >= 0 ? opts[zhUI.quizChoice] : "";
  const ok = chosenChar === item.char;
  return (
    kindTabs +
    '<section class="panel"><p class="eyebrow">Sound-to-character match · ' +
    (idx + 1) +
    " of " +
    unit.chars.length +
    "</p><h2>Which character matches what you hear?</h2>" +
    '<p>Tap <b>Listen</b> to hear an everyday Mandarin word and sentence you already know, then spot the character!</p>' +
    '<div class="btnrow">' +
    button("Listen to the word", "zhSpeak", item.char + "。" + item.phrase, "primary") +
    button(zhUI.quizHint ? "Hide clue" : "Show clue", "zhQuizHint", "") +
    "</div>" +
    (zhUI.quizHint || m.pinyin
      ? '<p class="inset"><b>Clue:</b> ' +
        (m.pinyin ? esc(item.pinyin) + " · " : "") +
        esc(item.gloss) +
        (zhUI.quizHint ? " — " + esc(item.story) : "") +
        "</p>"
      : "") +
    (zhUI.voiceNote ? '<p class="hint">' + esc(zhUI.voiceNote) + "</p>" : "") +
    '<div class="zhQuizChoices">' +
    opts
      .map(
        (ch, i) =>
          '<button class="zhChoiceCard' +
          (zhUI.quizChoice === i ? " on" : "") +
          '" data-act="zhListenPick" data-val="' +
          i +
          '" aria-pressed="' +
          (zhUI.quizChoice === i) +
          '"><span class="hanzi" lang="zh-Hans">' +
          esc(ch) +
          "</span></button>",
      )
      .join("") +
    "</div>" +
    (zhUI.quizChoice >= 0
      ? feed(
          ok
            ? "Spot on! " +
                item.char +
                " (" +
                item.pinyin +
                ", " +
                item.gloss +
                ") — " +
                item.story
            : "Good try! Look closely at the shape clue: " + item.story,
          ok,
        )
      : "") +
    '<div class="btnrow">' +
    button("Next word", "zhQuizNext", "", ok ? "primary" : "") +
    "</div></section>"
  );
}

function zhStoryView() {
  const m = state.mandarin;
  const idx = clampInt(m.storyIndex, 0, MANDARIN_STORIES.length - 1);
  const st = MANDARIN_STORIES[idx];
  const ok = zhUI.storyChoice === st.correct;
  const done = Boolean(m.storiesDone[idx]);
  const fullText = st.title + "。" + st.lines.map((l) => l.zh).join("");
  const storyTabs =
    '<div class="tabs">' +
    MANDARIN_STORIES.map((s, i) =>
      button(
        (m.storiesDone[i] ? "✓ " : "") + s.title,
        "zhStory",
        i,
        i === idx ? "on" : "",
        'aria-pressed="' + (i === idx) + '"',
      ),
    ).join("") +
    "</div>";
  const linesHtml = st.lines
    .map(
      (line) =>
        '<div class="zhStoryLine"><div class="zhStoryText"><p class="zhSentence" lang="zh-Hans">' +
        esc(line.zh) +
        "</p>" +
        (m.pinyin ? '<p class="small">' + esc(line.py) + "</p>" : "") +
        '<p class="caption">' +
        esc(line.en) +
        "</p></div>" +
        button("Hear line", "zhSpeak", line.zh) +
        "</div>",
    )
    .join("");
  return (
    storyTabs +
    '<section class="panel plum"><div class="studioTop"><div><p class="eyebrow">Mini-story · Tap any line to hear it</p><h2 lang="zh-Hans">' +
    esc(st.title) +
    "</h2>" +
    (m.pinyin ? '<p class="small">' + esc(st.titlePinyin) + " · " + esc(st.titleEn) + "</p>" : '<p class="small">' + esc(st.titleEn) + "</p>") +
    "</div>" +
    button("Read whole story aloud", "zhSpeak", fullText, "primary") +
    '</div><p class="hint mt">' +
    esc(st.helper) +
    "</p>" +
    linesHtml +
    '</section><section class="panel"><h3>Reading Detective check</h3><p class="stem">' +
    esc(st.q) +
    "</p>" +
    st.choices
      .map((c, i) =>
        button(
          c,
          "zhStoryPick",
          i,
          "choice" + (zhUI.storyChoice === i ? " on" : ""),
          'aria-pressed="' + (zhUI.storyChoice === i) + '"',
        ),
      )
      .join("") +
    (zhUI.storyChoice >= 0
      ? feed(
          ok
            ? "Great reading detective work! " + st.why
            : "Re-read or tap a line above to find the clue in the story.",
          ok,
        )
      : "") +
    '<div class="btnrow mt">' +
    button(
      done ? "I read this story aloud ✓" : "Mark story read aloud",
      "zhStoryDone",
      idx,
      done ? "on" : "primary",
      'aria-pressed="' + done + '"',
    ) +
    "</div></section>"
  );
}

function mandarinRoom() {
  const m = state.mandarin;
  const unit = currentZhUnit();
  const item = currentZhChar();
  const sum = zhMasterySummary();
  const unitTabs =
    '<div class="chips" role="group" aria-label="Mandarin units">' +
    MANDARIN_UNITS.map((u, i) =>
      button(
        u.title + " (" + zhUnitProgress(u) + "/" + u.chars.length + ")",
        "zhUnit",
        i,
        i === m.unit ? "on" : "",
        'aria-pressed="' + (i === m.unit) + '"',
      ),
    ).join("") +
    "</div>";
  const modeTabs =
    '<div class="tabs" role="group" aria-label="Mandarin practice modes">' +
    [
      ["meet", "1. Meet & Listen 认一认"],
      ["write", "2. Trace & Write 写一写"],
      ["quiz", "3. Listen & Spot 找字"],
      ["story", "4. Mini-Stories 读一读"],
    ]
      .map(([k, l]) =>
        button(l, "zhMode", k, m.mode === k ? "on" : "", 'aria-pressed="' + (m.mode === k) + '"'),
      )
      .join("") +
    "</div>";
  const body =
    m.mode === "meet"
      ? zhMeetView(unit, item)
      : m.mode === "write"
        ? zhWriteView(unit, item)
        : m.mode === "quiz"
          ? zhQuizView(unit)
          : zhStoryView();
  return (
    head(
      "Mandarin reading & writing · 中文",
      "Read & write everyday Mandarin",
      "You already speak Mandarin every day! Connect the words in your ear to the characters on the page — listen, trace, spot radicals, and read mini-stories.",
    ) +
    '<section class="panel green"><div class="studioTop"><div><p class="eyebrow">My Mandarin progress</p><p><b>' +
    sum.known +
    "</b> characters read · <b>" +
    sum.traced +
    "</b> traced · <b>" +
    sum.matched +
    "</b> matched by ear · <b>" +
    sum.stories +
    " / " +
    MANDARIN_STORIES.length +
    "</b> mini-stories</p></div>" +
    button(
      m.pinyin ? "Pinyin: ON (hide to test reading)" : "Pinyin: OFF (show Pinyin)",
      "zhPinyin",
      "",
      m.pinyin ? "on" : "",
      'aria-pressed="' + m.pinyin + '"',
    ) +
    "</div>" +
    unitTabs +
    "</section>" +
    modeTabs +
    body +
    '<div class="btnrow">' +
    button("Try the Mandarin adaptive trail", "path", "mandarin", "primary") +
    goButton("Back to home", "home") +
    "</div>"
  );
}

function drawZhPad() {
  const canvas = $("#zhCanvas");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const size = 320;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== size * dpr) {
    canvas.width = size * dpr;
    canvas.height = size * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);

  // 米字格 grid background
  ctx.fillStyle = "#fffdf7";
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "#b9c6b2";
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, size - 4, size - 4);
  ctx.save();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = "#d5dfd0";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(size / 2, 2);
  ctx.lineTo(size / 2, size - 2);
  ctx.moveTo(2, size / 2);
  ctx.lineTo(size - 2, size / 2);
  ctx.stroke();
  ctx.strokeStyle = "#e6ece1";
  ctx.beginPath();
  ctx.moveTo(2, 2);
  ctx.lineTo(size - 2, size - 2);
  ctx.moveTo(size - 2, 2);
  ctx.lineTo(2, size - 2);
  ctx.stroke();
  ctx.restore();

  const item = currentZhChar();
  const mode = state.mandarin.guideMode;
  const scale = size / 100;
  if (mode !== "blank") {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (mode === "ghost") {
      // Faint character underlay + subtle guide strokes
      ctx.fillStyle = "rgba(36, 89, 74, 0.13)";
      ctx.font =
        '600 215px "PingFang SC", "Noto Sans CJK SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.char, size / 2, size / 2 + 8);
    } else if (mode === "stroke") {
      const targetIdx = Math.min(zhUI.inkPaths.length, item.strokes.length - 1);
      item.strokes.forEach((d, idx) => {
        if (typeof Path2D === "undefined") return;
        const p = new Path2D(d);
        ctx.save();
        ctx.scale(scale, scale);
        ctx.strokeStyle =
          idx === targetIdx
            ? "rgba(36, 89, 74, 0.55)"
            : idx < targetIdx
              ? "rgba(30, 53, 49, 0.22)"
              : "rgba(180, 192, 174, 0.25)";
        ctx.lineWidth = idx === targetIdx ? 8 : 6;
        ctx.stroke(p);
        ctx.restore();
        if (idx === targetIdx) {
          const [sx, sy] = strokeStartPoint(d);
          ctx.fillStyle = "#b95816";
          ctx.beginPath();
          ctx.arc(sx * scale, sy * scale, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
    ctx.restore();
  }

  // User's drawn ink strokes
  ctx.save();
  ctx.strokeStyle = "#163e37";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const stroke of zhUI.inkPaths) {
    if (!stroke.length) continue;
    ctx.beginPath();
    ctx.moveTo(stroke[0][0], stroke[0][1]);
    for (let i = 1; i < stroke.length; i++) ctx.lineTo(stroke[i][0], stroke[i][1]);
    if (stroke.length === 1) ctx.lineTo(stroke[0][0] + 0.5, stroke[0][1] + 0.5);
    ctx.stroke();
  }
  ctx.restore();
}

function initMandarinCanvas() {
  const canvas = $("#zhCanvas");
  if (!canvas) return;
  drawZhPad();
  if (canvas.dataset.bound === "1") return;
  canvas.dataset.bound = "1";
  const pt = (e) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 320, ((e.clientY - r.top) / r.height) * 320];
  };
  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    zhUI.drawing = true;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {}
    zhUI.inkPaths.push([pt(e)]);
    drawZhPad();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!zhUI.drawing) return;
    e.preventDefault();
    const cur = zhUI.inkPaths[zhUI.inkPaths.length - 1];
    if (cur) cur.push(pt(e));
    drawZhPad();
  });
  const finish = () => {
    if (!zhUI.drawing) return;
    zhUI.drawing = false;
    drawZhPad();
  };
  canvas.addEventListener("pointerup", finish);
  canvas.addEventListener("pointercancel", finish);
}

function refreshStrokeDemo() {
  const demo = $("#zhStrokeDemo");
  if (!demo) return;
  const item = currentZhChar();
  demo.innerHTML = strokeSvgMarkup(
    item,
    zhUI.strokeStep,
    Boolean(zhUI.strokeTimer || zhUI.strokeStep > 0),
  );
  const cap = demo.parentElement?.querySelector(".caption");
  if (cap) {
    cap.textContent =
      zhUI.strokeStep === 0
        ? "All " + item.strokes.length + " strokes"
        : "Stroke " + zhUI.strokeStep + " of " + item.strokes.length;
  }
}

function mandarinAction(action, v, target) {
  const m = state.mandarin;
  switch (action) {
    case "zhUnit": {
      stopMandarinMedia();
      m.unit = clampInt(Number(v), 0, MANDARIN_UNITS.length - 1);
      m.charIndex = 0;
      zhUI.strokeStep = 0;
      zhUI.inkPaths = [];
      zhUI.quizIndex = 0;
      zhUI.quizChoice = -1;
      zhUI.quizHint = false;
      break;
    }
    case "zhMode": {
      stopMandarinMedia();
      if (["meet", "write", "quiz", "story"].includes(v)) m.mode = v;
      zhUI.strokeStep = 0;
      zhUI.inkPaths = [];
      zhUI.quizChoice = -1;
      zhUI.quizHint = false;
      zhUI.storyChoice = -1;
      break;
    }
    case "zhChar": {
      stopMandarinMedia();
      const unit = currentZhUnit();
      m.charIndex = clampInt(Number(v), 0, unit.chars.length - 1);
      zhUI.strokeStep = 0;
      zhUI.inkPaths = [];
      break;
    }
    case "zhPinyin":
      m.pinyin = !m.pinyin;
      break;
    case "zhSpeak":
      speakMandarin(v);
      if (zhUI.voiceNote) redraw(target);
      return true;
    case "zhToggleKnown":
      if (MANDARIN_BY_CHAR[v]) {
        if (m.known[v]) delete m.known[v];
        else m.known[v] = true;
      }
      break;
    case "zhGuide":
      if (["ghost", "stroke", "blank"].includes(v)) m.guideMode = v;
      break;
    case "zhUndo":
      zhUI.inkPaths.pop();
      drawZhPad();
      return true;
    case "zhClear":
      zhUI.inkPaths = [];
      drawZhPad();
      return true;
    case "zhMarkTraced":
      if (MANDARIN_BY_CHAR[v]) {
        m.traced[v] = Math.min(499, (m.traced[v] || 0) + 1);
      }
      break;
    case "zhStrokeNext": {
      stopMandarinMedia();
      const total = currentZhChar().strokes.length;
      zhUI.strokeStep = zhUI.strokeStep >= total ? 1 : zhUI.strokeStep + 1;
      refreshStrokeDemo();
      return true;
    }
    case "zhStrokeAll":
      stopMandarinMedia();
      zhUI.strokeStep = 0;
      refreshStrokeDemo();
      return true;
    case "zhStrokePlay": {
      if (zhUI.strokeTimer) {
        stopMandarinMedia();
        redraw(target);
        return true;
      }
      const total = currentZhChar().strokes.length;
      zhUI.strokeStep = 1;
      zhUI.strokeTimer = setInterval(() => {
        if (state.route !== "mandarin" || state.mandarin.mode !== "write") {
          stopMandarinMedia();
          return;
        }
        if (zhUI.strokeStep < total) {
          zhUI.strokeStep += 1;
          refreshStrokeDemo();
        } else {
          stopMandarinMedia();
          redraw();
        }
      }, 950);
      redraw(target);
      return true;
    }
    case "zhQuizKind":
      stopMandarinMedia();
      zhUI.quizKind = v === "radical" ? "radical" : "listen";
      zhUI.quizIndex = 0;
      zhUI.quizChoice = -1;
      zhUI.quizHint = false;
      break;
    case "zhQuizHint":
      zhUI.quizHint = !zhUI.quizHint;
      break;
    case "zhListenPick": {
      const unit = currentZhUnit();
      const idx = clampInt(zhUI.quizIndex, 0, unit.chars.length - 1);
      const item = unit.chars[idx];
      const opts = zhQuizChoices(item, unit);
      zhUI.quizChoice = clampInt(Number(v), 0, opts.length - 1);
      if (opts[zhUI.quizChoice] === item.char) {
        m.matched[item.char] = true;
      }
      break;
    }
    case "zhRadicalPick":
      zhUI.quizChoice = clampInt(Number(v), 0, 2);
      break;
    case "zhQuizNext": {
      stopMandarinMedia();
      const len =
        zhUI.quizKind === "radical"
          ? MANDARIN_RADICAL_QUIZ.length
          : currentZhUnit().chars.length;
      zhUI.quizIndex = (zhUI.quizIndex + 1) % len;
      zhUI.quizChoice = -1;
      zhUI.quizHint = false;
      break;
    }
    case "zhStory":
      stopMandarinMedia();
      m.storyIndex = clampInt(Number(v), 0, MANDARIN_STORIES.length - 1);
      zhUI.storyChoice = -1;
      break;
    case "zhStoryPick":
      zhUI.storyChoice = clampInt(Number(v), 0, 2);
      break;
    case "zhStoryDone": {
      const idx = clampInt(Number(v), 0, MANDARIN_STORIES.length - 1);
      if (m.storiesDone[idx]) delete m.storiesDone[idx];
      else m.storiesDone[idx] = true;
      break;
    }
    default:
      return false;
  }
  redraw(target);
  return true;
}
