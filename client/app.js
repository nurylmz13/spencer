// Basit depolama
const store = {
  get id() { return localStorage.getItem('id'); },
  set id(v) { localStorage.setItem('id', v); },
  get role() { return localStorage.getItem('role'); },
  set role(v) { localStorage.setItem('role', v); },
  get name() { return localStorage.getItem('name'); },
  set name(v) { localStorage.setItem('name', v); }
};

const $ = (id) => document.getElementById(id);
const el = {
  joinSection: $('join-section'),
  lobbySection: $('lobby-section'),
  questionSection: $('question-section'),
  resultsSection: $('results-section'),

  nameInput: $('nameInput'),
  joinBtn: $('joinBtn'),
  joinError: $('joinError'),

  playersList: $('playersList'),
  moderatorName: $('moderatorName'),
  lobbyInfo: $('lobbyInfo'),
  startBtn: $('startBtn'),
  resetBtn: $('resetBtn'),
  moderatorControls: $('moderatorControls'),

  qTitle: $('qTitle'),
  scoreView: $('scoreView'),
  mailImage: $('mailImage'),
  questionText: $('questionText'),
  options: $('options'),
  nextBtn: $('nextBtn'),
  moderatorQuestionControls: $('moderatorQuestionControls'),
  postAnswerInfo: $('postAnswerInfo'),

  resultsList: $('resultsList'),
  resetFromResultsBtn: $('resetFromResultsBtn'),
  moderatorResultsControls: $('moderatorResultsControls')
};

let score = 0;
let answeredCurrent = false; // client tarafı, sadece UI kilidi için
let phase = 'lobby';
let pollingTimer = null;
let questionStartTime = 0;

// ---- Yardımcılar ----
function show(section) {
  [el.joinSection, el.lobbySection, el.questionSection, el.resultsSection].forEach(s => s.classList.add('hidden'));
  section.classList.remove('hidden');
}
function roleIsModerator() { return store.role === 'moderator'; }
function msSince(ts) { return Math.max(0, Date.now() - ts); }

// ---- API ----
async function api(path, opts) {
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...opts });
  if (!res.ok) {
    let msg = 'Hata';
    try { const j = await res.json(); msg = j.error || JSON.stringify(j); } catch {}
    throw new Error(msg);
  }
  return res.json();
}

async function fetchState() {
  const s = await api('/api/state');
  renderState(s);
}

function startPolling() {
  if (pollingTimer) return;
  pollingTimer = setInterval(fetchState, 1000);
}
function stopPolling() {
  clearInterval(pollingTimer); pollingTimer = null;
}

// ---- Render ----
function renderLobby(lobby) {
  el.playersList.innerHTML = '';
  lobby.players.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.name} — ${p.score} puan`;
    el.playersList.appendChild(li);
  });
  el.moderatorName.textContent = lobby.moderator ? lobby.moderator.name : '—';
  el.lobbyInfo.textContent = `Oyuncu sayısı: ${lobby.players.length} | Sorular: ${lobby.totalQuestions}`;

  if (roleIsModerator()) {
    el.moderatorControls.classList.remove('hidden');
  } else {
    el.moderatorControls.classList.add('hidden');
  }
}

function renderQuestion(q) {
  if (!q) return;
  el.qTitle.textContent = `Soru ${q.index + 1}`;
  el.mailImage.src = q.mailImage;
  el.questionText.textContent = q.question;
  el.options.innerHTML = '';
  answeredCurrent = false;
  questionStartTime = Date.now();

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.onclick = async () => {
      if (answeredCurrent) return;
      try {
        const time = msSince(questionStartTime);
        const r = await api('/api/answer', {
          method: 'POST',
          body: JSON.stringify({ playerId: store.id, answer: opt, time })
        });
        answeredCurrent = true;
        score = r.totalScore;
        el.scoreView.textContent = `Skor: ${score}`;
        el.postAnswerInfo.textContent = r.isCorrect
          ? `Doğru! +${r.scoreChange} puan`
          : `Yanlış. ${r.scoreChange} puan`;
      } catch (e) {
        el.postAnswerInfo.textContent = `Cevap gönderilemedi: ${e.message}`;
      }
    };
    el.options.appendChild(btn);
  });

  if (roleIsModerator()) {
    el.moderatorQuestionControls.classList.remove('hidden');
  } else {
    el.moderatorQuestionControls.classList.add('hidden');
  }
}

function renderResults(results) {
  el.resultsList.innerHTML = '';
  (results || []).forEach(r => {
    const li = document.createElement('li');
    li.textContent = `${r.name} — ${r.score} puan`;
    el.resultsList.appendChild(li);
  });
  if (roleIsModerator()) {
    el.moderatorResultsControls.classList.remove('hidden');
  } else {
    el.moderatorResultsControls.classList.add('hidden');
  }
}

function renderState(state) {
  phase = state.phase;

  if (phase === 'lobby') {
    show(el.lobbySection);
    renderLobby(state.lobby);
  } else if (phase === 'question') {
    show(el.questionSection);
    renderLobby(state.lobby); // üstteki oyuncu/moderatör bilgisi için kullanıyoruz
    renderQuestion(state.question);
  } else {
    // results
    show(el.resultsSection);
    renderResults(state.results);
  }
}

// ---- Events ----
el.joinBtn.onclick = async () => {
  const name = el.nameInput.value.trim();
  const role = [...document.querySelectorAll('input[name="role"]')].find(r => r.checked)?.value || 'player';
  el.joinError.textContent = '';
  if (!name) { el.joinError.textContent = 'İsim gerekli'; return; }

  try {
    const data = await api('/api/join', { method: 'POST', body: JSON.stringify({ name, role }) });
    store.id = data.id;
    store.role = data.role;
    store.name = data.name;
    score = 0;
    el.scoreView.textContent = 'Skor: 0';
    show(el.lobbySection);
    fetchState();
    startPolling();
  } catch (e) {
    el.joinError.textContent = e.message;
  }
};

el.startBtn.onclick = async () => {
  try {
    await api('/api/start', { method: 'POST', body: JSON.stringify({ moderatorId: store.id }) });
    // state polling zaten soruyu çekecek
  } catch (e) {
    alert('Başlatılamadı: ' + e.message);
  }
};

el.nextBtn.onclick = async () => {
  try {
    await api('/api/next', { method: 'POST', body: JSON.stringify({ moderatorId: store.id }) });
  } catch (e) {
    alert('Sonraki soruya geçilemedi: ' + e.message);
  }
};

el.resetBtn.onclick = async () => {
  try {
    await api('/api/reset', { method: 'POST', body: JSON.stringify({ moderatorId: store.id }) });
  } catch (e) {
    alert('Sıfırlanamadı: ' + e.message);
  }
};
$('resetFromResultsBtn').onclick = el.resetBtn.onclick;

// ---- Otomatik oturum devamı ----
window.addEventListener('load', () => {
  if (store.id && store.role && store.name) {
    show(el.lobbySection);
    startPolling();
    fetchState();
  } else {
    show(el.joinSection);
  }
});
