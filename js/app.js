// NeuroSense browser demo logic (concept prototype only, not medical diagnosis)

const MEMORY_WORDS = ['تفاحة', 'نهر', 'كرسي', 'موسيقى', 'حديقة'];
const ARABIC_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

let memoryDone = false;
let memoryScore = 0;
let memoryInterval = null;

let reactionMs = null;
let reactionStart = 0;
let reactionTimer = null;
let waitingForGreen = false;

// Normalize Arabic variants so hamza/taa marbuta/diacritics don't mark right answers wrong
function normalizeArabic(text) {
  return text
    .trim()
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip harakat
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[،,.;:!?]/g, ' ')
    .trim();
}

function startMemory() {
  const wordsBox = document.getElementById('words');
  const timer = document.getElementById('timer');
  const startBtn = document.getElementById('startMemory');
  const inputWrap = document.getElementById('memoryInput');
  const status = document.getElementById('memoryStatus');

  if (memoryInterval) {
    clearInterval(memoryInterval);
    memoryInterval = null;
  }

  // Shuffle the display order each try so a second attempt is not just
  // remembering where each word sat. Checking still uses the full word set.
  const shuffled = [...MEMORY_WORDS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Render words as spans (no letter-spacing break in Arabic)
  wordsBox.replaceChildren();
  shuffled.forEach(word => {
    const span = document.createElement('span');
    span.textContent = word;
    wordsBox.appendChild(span);
  });

  startBtn.classList.add('hidden');
  inputWrap.classList.add('hidden');
  status.textContent = '';

  let seconds = 10;
  timer.textContent = seconds;

  memoryInterval = setInterval(() => {
    seconds--;
    timer.textContent = seconds > 0 ? seconds : '';
    if (seconds <= 0) {
      clearInterval(memoryInterval);
      memoryInterval = null;
      wordsBox.textContent = '؟   ؟   ؟   ؟   ؟';
      inputWrap.classList.remove('hidden');
      document.getElementById('memoryAnswer').focus();
    }
  }, 1000);
}

function checkMemory() {
  const raw = document.getElementById('memoryAnswer').value;
  const typedSet = new Set(
    normalizeArabic(raw)
      .split(/\s+/)
      .filter(Boolean)
  );

  memoryScore = MEMORY_WORDS.filter(word => typedSet.has(normalizeArabic(word))).length;
  memoryDone = true;

  const missed = MEMORY_WORDS.filter(word => !typedSet.has(normalizeArabic(word)));
  const status = document.getElementById('memoryStatus');
  status.textContent = 'تم حفظ نتيجة الذاكرة (' + memoryScore + ' من ' +
    MEMORY_WORDS.length + ').' +
    (missed.length ? ' الكلمات اللي ما انكتبت: ' + missed.join('، ') + '.'
                   : ' تذكرت كل الكلمات.') +
    ' يمكنك الانتقال لسرعة رد الفعل.';
}

function clickReaction() {
  const box = document.getElementById('reactionBox');
  const resultText = document.getElementById('reactionResult');

  if (reactionMs !== null) {
    return;
  }

  if (!waitingForGreen) {
    waitingForGreen = true;
    reactionStart = 0;
    box.classList.remove('ready', 'done');
    box.textContent = 'انتظر الأخضر...';
    resultText.textContent = '';

    const delay = 1500 + Math.random() * 2500;
    reactionTimer = setTimeout(() => {
      reactionTimer = null;
      box.classList.add('ready');
      box.textContent = 'اضغط الآن!';
      reactionStart = performance.now();
    }, delay);
    return;
  }

  // Clicked too early: cancel pending timeout so it can't turn green later
  if (reactionStart === 0) {
    if (reactionTimer) {
      clearTimeout(reactionTimer);
      reactionTimer = null;
    }
    waitingForGreen = false;
    box.classList.remove('ready');
    box.textContent = 'ضغطت بدري، اضغط للبدء من جديد';
    return;
  }

  reactionMs = Math.round(performance.now() - reactionStart);
  waitingForGreen = false;
  box.classList.remove('ready');
  box.classList.add('done');
  box.textContent = reactionMs + ' مللي ثانية';
  resultText.textContent = 'سرعة رد فعلك: ' + reactionMs + ' مللي ثانية. يمكنك الانتقال لأسئلة الإدراك.';
}

function retryReaction() {
  if (reactionTimer) {
    clearTimeout(reactionTimer);
    reactionTimer = null;
  }
  reactionMs = null;
  reactionStart = 0;
  waitingForGreen = false;

  const box = document.getElementById('reactionBox');
  box.classList.remove('ready', 'done');
  box.textContent = 'اضغط للبدء';
  document.getElementById('reactionResult').textContent = '';
}

function renderLines(container, scoreLabel, levelText, adviceText, details) {
  container.replaceChildren();

  if (scoreLabel) {
    const big = document.createElement('div');
    big.className = 'big';
    big.textContent = scoreLabel;
    container.appendChild(big);
  }

  if (levelText) {
    const level = document.createElement('div');
    level.className = 'level';
    level.textContent = levelText;
    container.appendChild(level);
  }

  if (adviceText) {
    const advice = document.createElement('p');
    advice.textContent = adviceText;
    container.appendChild(advice);
  }

  if (details && details.length > 0) {
    const grid = document.createElement('div');
    grid.className = 'stat-grid';
    details.forEach(item => {
      const card = document.createElement('div');
      card.className = 'stat ' + item.color;
      const title = document.createElement('strong');
      title.textContent = item.title;
      const value = document.createElement('span');
      value.textContent = item.value;
      card.appendChild(title);
      card.appendChild(value);
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }
}

function showResult() {
  const yearVal = document.getElementById('yearAnswer').value.trim();
  const dayVal = document.getElementById('dayAnswer').value.trim();
  const cityVal = document.getElementById('cityAnswer').value.trim();

  const missing = [];
  if (!memoryDone) missing.push('اختبار الذاكرة');
  if (reactionMs === null) missing.push('اختبار سرعة رد الفعل');
  if (!yearVal || !dayVal || !cityVal) missing.push('أسئلة الإدراك (السنة، اليوم، المدينة)');

  const resultBox = document.getElementById('resultBox');

  if (missing.length > 0) {
    renderLines(
      resultBox,
      null,
      'باقي خطوات لم تكتمل بعد',
      'أكمل التالي أولاً حتى تظهر نتيجة التجربة: ' + missing.join('، ') + '.',
      []
    );
    showScreen('result');
    return;
  }

  // Memory: up to 40 points
  const memoryPoints = memoryScore * 8;

  // Reaction: up to 30 points
  let reactionPoints = 0;
  if (reactionMs < 350) reactionPoints = 30;
  else if (reactionMs < 550) reactionPoints = 20;
  else if (reactionMs < 800) reactionPoints = 10;

  // Orientation: up to 30 points (year 15 + day 15; city checked for completion above)
  const now = new Date();
  let orientationPoints = 0;
  if (parseInt(yearVal, 10) === now.getFullYear()) orientationPoints += 15;
  if (normalizeArabic(dayVal) === normalizeArabic(ARABIC_DAYS[now.getDay()])) orientationPoints += 15;

  const points = memoryPoints + reactionPoints + orientationPoints;

  let level, advice;
  if (points >= 75) {
    level = 'مؤشر انتباه: منخفض (نتيجة تجربة جيدة)';
    advice = 'في هذا العرض الأولي كانت إجاباتك جيدة. تذكّر أن النوم الكافي والنشاط البدني والذهني تساعد على صحة الذاكرة.';
  } else if (points >= 50) {
    level = 'مؤشر انتباه: متوسط';
    advice = 'بعض الإجابات كانت أقل من المتوقع في هذه المحاولة. هذه مجرد تجربة تعليمية؛ يمكنك الإعادة، وإذا كان هناك قلق حقيقي يُفضّل سؤال طبيب.';
  } else {
    level = 'مؤشر انتباه: مرتفع';
    advice = 'عدة إجابات كانت منخفضة في هذه التجربة. لا تُعد هذه النتيجة تشخيصاً طبياً؛ إذا تكرر القلق بشأن الذاكرة يُنصح باستشارة طبيب مختص.';
  }

  renderLines(
    resultBox,
    points + ' / 100',
    level,
    advice,
    [
      { color: 'blue', title: 'الذاكرة', value: memoryScore + ' / ' + MEMORY_WORDS.length + ' كلمات' },
      { color: 'green', title: 'سرعة رد الفعل', value: reactionMs + ' مللي ثانية' },
      { color: 'peach', title: 'الإدراك', value: orientationPoints + ' / 30 نقطة' }
    ]
  );

  showScreen('result');
}

function resetAll() {
  if (memoryInterval) {
    clearInterval(memoryInterval);
    memoryInterval = null;
  }
  memoryDone = false;
  memoryScore = 0;

  document.getElementById('words').textContent = 'اضغط «ابدأ» لإظهار الكلمات لمدة ١٠ ثوانٍ';
  document.getElementById('timer').textContent = '';
  document.getElementById('startMemory').classList.remove('hidden');
  document.getElementById('memoryInput').classList.add('hidden');
  document.getElementById('memoryAnswer').value = '';
  document.getElementById('memoryStatus').textContent = '';

  retryReaction();

  document.getElementById('yearAnswer').value = '';
  document.getElementById('dayAnswer').value = '';
  document.getElementById('cityAnswer').value = '';

  renderLines(
    document.getElementById('resultBox'),
    null,
    null,
    'أكمل الاختبارات الثلاثة أولاً حتى تظهر نتيجة التجربة هنا.',
    []
  );

  showScreen('home');
}

// Wire controls without inline HTML handlers
document.getElementById('startMemory').addEventListener('click', startMemory);
document.getElementById('checkMemoryBtn').addEventListener('click', checkMemory);
document.getElementById('memoryAnswer').addEventListener('keydown', event => {
  if (event.key === 'Enter') checkMemory();
});
document.getElementById('reactionBox').addEventListener('click', clickReaction);
document.getElementById('retryReactionBtn').addEventListener('click', retryReaction);
document.getElementById('showResultBtn').addEventListener('click', showResult);
document.getElementById('resetAllBtn').addEventListener('click', resetAll);
document.getElementById('goMemoryBtn').addEventListener('click', () => showScreen('memory'));
