// منطق اختبارات NeuroSense
let memoryScore = 0;
let reactionMs = null;
let reactionStart = 0;
let waiting = false;

function startMemory() {
  document.getElementById('startMemory').style.display = 'none';
  let seconds = 10;
  const timer = document.getElementById('timer');
  timer.textContent = seconds;
  const interval = setInterval(() => {
    seconds--;
    timer.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(interval);
      document.getElementById('words').textContent = '؟ ؟ ؟ ؟ ؟';
      timer.textContent = '';
      document.getElementById('memoryInput').style.display = 'block';
    }
  }, 1000);
}

function checkMemory() {
  const correct = ['تفاحة', 'نهر', 'كرسي', 'موسيقى', 'حديقة'];
  const typed = document.getElementById('memoryAnswer').value.split(/\s+/);
  memoryScore = correct.filter(w => typed.includes(w)).length;
  alert('تذكرت ' + memoryScore + ' من ٥ كلمات. كمل اختبار سرعة رد الفعل من القائمة.');
}

function clickReaction() {
  const box = document.getElementById('reactionBox');
  if (reactionMs !== null) return;
  if (!waiting) {
    waiting = true;
    box.style.background = '#c0392b';
    box.textContent = 'انتظر الأخضر...';
    setTimeout(() => {
      box.style.background = '#27ae60';
      box.textContent = 'اضغط الآن!';
      reactionStart = Date.now();
    }, 1500 + Math.random() * 2500);
    return;
  }
  if (reactionStart === 0) {
    box.textContent = 'ضغطت بدري، اضغط للبدء من جديد';
    waiting = false;
    return;
  }
  reactionMs = Date.now() - reactionStart;
  box.textContent = reactionMs + ' مللي ثانية';
  document.getElementById('reactionResult').textContent =
    'سرعة رد فعلك: ' + reactionMs + ' مللي ثانية. كمل أسئلة الإدراك من القائمة.';
}

function showResult() {
  let points = memoryScore * 8;
  if (reactionMs !== null) {
    if (reactionMs < 350) points += 30;
    else if (reactionMs < 550) points += 20;
    else if (reactionMs < 800) points += 10;
  }
  const now = new Date();
  const days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  if (parseInt(document.getElementById('yearAnswer').value) === now.getFullYear()) points += 15;
  if (document.getElementById('dayAnswer').value.trim() === days[now.getDay()]) points += 15;

  let level, advice;
  if (points >= 75) {
    level = 'مستوى انتباه منخفض';
    advice = 'نتائجك طيبة اليوم. حافظ على نشاط عقلك بالقراءة والنوم والرياضة.';
  } else if (points >= 50) {
    level = 'مستوى انتباه متوسط';
    advice = 'بعض النتائج أقل من المتوقع. أعد الاختبار في يوم ثاني، وراجع الطبيب إذا استمرت مشاكل الذاكرة.';
  } else {
    level = 'مستوى انتباه عالي';
    advice = 'عدة نتائج كانت منخفضة. ننصحك تراجع الطبيب لفحص ذاكرة كامل في أقرب وقت.';
  }

  document.getElementById('resultBox').innerHTML =
    '<div class="big">' + points + ' / 100</div>' + level + '<br>' + advice;
  document.querySelectorAll('.nav')[4].click();
}
