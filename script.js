/* ===== Laylatul Qadr Ibadah Companion — script.js (v2) ===== */

// ---- Stars ----
(function createStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  for (let i = 0; i < 90; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.4 + 0.4;
    s.style.cssText = `
      width:${size}px;height:${size}px;
      top:${Math.random() * 100}%;left:${Math.random() * 100}%;
      --dur:${(Math.random() * 4 + 2).toFixed(1)}s;
      --delay:${(Math.random() * 6).toFixed(1)}s;
    `;
    container.appendChild(s);
  }
})();

// ---- Bangla Numerals ----
function toBanglaNum(n) {
  const d = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  return String(n).replace(/\d/g, x => d[x]);
}

// ---- Storage ----
function save(key, val) { try { localStorage.setItem('lk2_' + key, JSON.stringify(val)); } catch(e){} }
function load(key, def) {
  try { const v = localStorage.getItem('lk2_' + key); return v !== null ? JSON.parse(v) : def; } catch(e){ return def; }
}

// ---- Audio ----
let audioCtx = null;
function playBeep() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.frequency.value = 820; osc.type = 'sine';
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
    osc.start(); osc.stop(audioCtx.currentTime + 0.12);
  } catch(e){}
}
function vibrate(ms) { if (navigator.vibrate) navigator.vibrate(ms || 28); }

// ---- Zikr Data ----
const zikrData = {
  subhanallah: {
    arabic: 'سُبْحَانَ اللَّهِ',
    bangla: 'সুবহানাল্লাহ',
    meaning: '"আল্লাহ পবিত্র।" — মিজানে সবচেয়ে ভারী জিকির'
  },
  alhamdulillah: {
    arabic: 'الْحَمْدُ لِلَّهِ',
    bangla: 'আলহামদুলিল্লাহ',
    meaning: '"সমস্ত প্রশংসা আল্লাহর।" — মিজান পূর্ণ করে দেয়'
  },
  allahuakbar: {
    arabic: 'اللَّهُ أَكْبَرُ',
    bangla: 'আল্লাহু আকবার',
    meaning: '"আল্লাহ সবচেয়ে বড়।" — আকাশ ও পৃথিবীর মাঝ পূর্ণ করে'
  },
  lailaha: {
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    bangla: 'লা ইলাহা ইল্লাল্লাহ',
    meaning: '"আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই।" — সর্বোত্তম দুআ'
  },
  astaghfirullah: {
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    bangla: 'আস্তাগফিরুল্লাহ',
    meaning: '"আমি আল্লাহর কাছে ক্ষমা চাই।" — গুনাহ মাফের দুআ'
  },
  qadr_dua: {
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    bangla: "আল্লাহুম্মা ইন্নাকা আফুউন তুহিব্বুল আফওয়া ফা'ফু আন্নি",
    meaning: '"হে আল্লাহ! আপনি ক্ষমাশীল, ক্ষমা করতে ভালোবাসেন — আমাকে ক্ষমা করুন।" — তিরমিজি: ৩৫১৩'
  },
  salawat: {
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ',
    bangla: 'আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিন ওয়া আলি মুহাম্মাদ',
    meaning: '"হে আল্লাহ! মুহাম্মদ ﷺ ও তাঁর পরিবারের উপর দরুদ পাঠান।"'
  },
  hasbunallah: {
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    bangla: 'হাসবুনাল্লাহু ওয়া নিআমাল ওয়াকিল',
    meaning: '"আল্লাহই আমাদের জন্য যথেষ্ট এবং তিনি কতইনা উত্তম কর্মবিধায়ক।" — সূরা আলে ইমরান: ১৭৩'
  }
};

// ---- Main Tasbih ----
let tasbihCount = load('tasbih_count', 0);
let tasbihTarget = load('tasbih_target', 33);
let currentZikr = load('current_zikr', 'qadr_dua');
let soundOn = load('sound_on', false);
let vibrateOn = load('vibrate_on', true);

const tasbihBtn = document.getElementById('tasbihBtn');
const tasbihCountEl = document.getElementById('tasbihCount');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const zikrSelect = document.getElementById('zikrSelect');
const resetBtn = document.getElementById('resetBtn');
const soundToggle = document.getElementById('soundToggle');
const vibrateToggle = document.getElementById('vibrateToggle');

function updateZikrDisplay(key) {
  const data = zikrData[key] || zikrData.qadr_dua;
  const arabic = document.getElementById('zikrArabic');
  const bangla = document.getElementById('zikrBangla');
  const meaning = document.getElementById('zikrMeaning');
  if (arabic) arabic.textContent = data.arabic;
  if (bangla) bangla.textContent = data.bangla;
  if (meaning) meaning.textContent = data.meaning;
}

function updateTasbih() {
  if (tasbihCountEl) tasbihCountEl.textContent = toBanglaNum(tasbihCount);
  const pct = Math.min((tasbihCount / tasbihTarget) * 100, 100);
  if (progressFill) progressFill.style.width = pct + '%';
  if (progressLabel) progressLabel.textContent = toBanglaNum(tasbihCount) + ' / ' + toBanglaNum(tasbihTarget);
  save('tasbih_count', tasbihCount);
}

function initTasbih() {
  if (zikrSelect) zikrSelect.value = currentZikr;
  updateZikrDisplay(currentZikr);
  document.querySelectorAll('.target-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.target) === tasbihTarget);
  });
  if (soundToggle) soundToggle.checked = soundOn;
  if (vibrateToggle) vibrateToggle.checked = vibrateOn;
  updateTasbih();
}

tasbihBtn?.addEventListener('click', () => {
  tasbihCount++;
  updateTasbih();
  if (soundOn) playBeep();
  if (vibrateOn) vibrate();
  tasbihBtn.classList.remove('pulse');
  void tasbihBtn.offsetWidth;
  tasbihBtn.classList.add('pulse');
  if (tasbihCount === tasbihTarget) {
    setTimeout(() => alert('মাশাআল্লাহ! 🌟\n' + toBanglaNum(tasbihTarget) + ' বার সম্পন্ন! আল্লাহ কবুল করুন!'), 100);
  }
});

resetBtn?.addEventListener('click', () => {
  if (confirm('রিসেট করবেন?')) { tasbihCount = 0; updateTasbih(); }
});

zikrSelect?.addEventListener('change', () => {
  currentZikr = zikrSelect.value;
  updateZikrDisplay(currentZikr);
  tasbihCount = 0;
  save('current_zikr', currentZikr);
  updateTasbih();
});

soundToggle?.addEventListener('change', () => {
  soundOn = soundToggle.checked;
  save('sound_on', soundOn);
  if (soundOn) playBeep();
});

vibrateToggle?.addEventListener('change', () => {
  vibrateOn = vibrateToggle.checked;
  save('vibrate_on', vibrateOn);
  if (vibrateOn) vibrate();
});

document.querySelectorAll('.target-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.target-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    tasbihTarget = parseInt(btn.dataset.target);
    save('tasbih_target', tasbihTarget);
    updateTasbih();
  });
});

// ---- Dua Counter ----
let duaCount = load('dua_count', 0);
const duaBtn = document.getElementById('duaBtn');
const duaCountEl = document.getElementById('duaCount');
const duaReset = document.getElementById('duaReset');

function updateDua() {
  if (duaCountEl) duaCountEl.textContent = toBanglaNum(duaCount);
  save('dua_count', duaCount);
}
duaBtn?.addEventListener('click', () => {
  duaCount++;
  updateDua();
  if (soundOn) playBeep();
  if (vibrateOn) vibrate();
  duaBtn.classList.remove('pulse');
  void duaBtn.offsetWidth;
  duaBtn.classList.add('pulse');
});
duaReset?.addEventListener('click', () => {
  if (confirm('রিসেট করবেন?')) { duaCount = 0; updateDua(); }
});

// ---- Dua Tabs ----
document.querySelectorAll('.dua-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.dua-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.dua-tab-content').forEach(c => { c.classList.add('hidden'); c.classList.remove('active'); });
    tab.classList.add('active');
    const target = document.getElementById('tab-' + tab.dataset.tab);
    if (target) { target.classList.remove('hidden'); target.classList.add('active'); }
  });
});

// ---- Accordion ----
function toggleAccordion(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('hidden');
  const trigger = el.previousElementSibling;
  if (trigger) {
    trigger.textContent = el.classList.contains('hidden')
      ? 'ধাপে ধাপে পড়ার নিয়ম দেখুন ▾'
      : 'লুকান ▴';
  }
}
window.toggleAccordion = toggleAccordion;

// ---- Surah Qadr Counter ----
let qadrCount = load('qadr_count', 0);
const qadrBtn = document.getElementById('qadr-btn');
const qadrDisplay = document.getElementById('qadr-display');
function updateQadr() {
  if (qadrDisplay) qadrDisplay.textContent = toBanglaNum(qadrCount) + ' বার';
  save('qadr_count', qadrCount);
}
qadrBtn?.addEventListener('click', () => {
  qadrCount++;
  updateQadr();
  if (vibrateOn) vibrate();
  qadrBtn.textContent = 'আবার ✓ ' + toBanglaNum(qadrCount);
});

// ---- Surah Ikhlas ----
let ikhlasCount = load('ikhlas_count', 0);
const ikhlasTarget = 3;
const ikhlasBtn = document.getElementById('ikhlas-btn');
const ikhlasDisplay = document.getElementById('ikhlas-display');
const ikhlasProg = document.getElementById('ikhlas-progress');
const ikhlasDone = document.getElementById('ikhlas-done');

function updateIkhlas() {
  if (!ikhlasDisplay) return;
  ikhlasCount = Math.min(ikhlasCount, ikhlasTarget);
  ikhlasDisplay.textContent = toBanglaNum(ikhlasCount) + ' / ' + toBanglaNum(ikhlasTarget);
  if (ikhlasProg) ikhlasProg.style.width = (ikhlasCount / ikhlasTarget * 100) + '%';
  save('ikhlas_count', ikhlasCount);
  if (ikhlasCount >= ikhlasTarget && ikhlasDone) {
    ikhlasDone.classList.remove('hidden');
    if (ikhlasBtn) { ikhlasBtn.disabled = true; ikhlasBtn.textContent = '✅ সম্পন্ন'; }
  }
}
ikhlasBtn?.addEventListener('click', () => {
  if (ikhlasCount < ikhlasTarget) { ikhlasCount++; updateIkhlas(); if (vibrateOn) vibrate(); }
});

// ---- Complete buttons ----
function setupCompleteBtn(btnId, doneId, saveKey, doneText) {
  let isDone = load(saveKey, false);
  const btn = document.getElementById(btnId);
  const doneEl = document.getElementById(doneId);
  if (!btn) return;
  if (isDone) {
    btn.disabled = true; btn.textContent = '✅ সম্পন্ন হয়েছে';
    if (doneEl) doneEl.classList.remove('hidden');
  }
  btn.addEventListener('click', () => {
    save(saveKey, true);
    btn.disabled = true; btn.textContent = '✅ সম্পন্ন হয়েছে';
    if (doneEl) doneEl.classList.remove('hidden');
    if (vibrateOn) vibrate(40);
  });
}
setupCompleteBtn('baqarah-btn', 'baqarah-done', 'baqarah_done');
setupCompleteBtn('falaq-btn', 'falaq-done', 'falaq_done');
setupCompleteBtn('kursi-btn', 'kursi-done', 'kursi_done');

// ---- Checklist ----
const checkInputs = document.querySelectorAll('.check-card input[type="checkbox"]');
const checklistStatus = document.getElementById('checklistStatus');
function updateChecklist() {
  let done = 0;
  checkInputs.forEach((inp, i) => {
    if (inp.checked) done++;
    save('check_' + i, inp.checked);
  });
  if (checklistStatus)
    checklistStatus.textContent = toBanglaNum(done) + ' / ' + toBanglaNum(checkInputs.length) + ' সম্পন্ন';
}
checkInputs.forEach((inp, i) => {
  inp.checked = load('check_' + i, false);
  inp.addEventListener('change', () => { updateChecklist(); if (vibrateOn) vibrate(); });
});

// ---- Init ----
initTasbih();
updateDua();
updateIkhlas();
updateQadr();
updateChecklist();
