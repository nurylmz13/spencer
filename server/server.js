const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

// Statik dosyalar
app.use(express.static(path.join(__dirname, '..', 'client')));

// Basit id üretici
function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** ----------------------------
 * OYUN DURUMU (in-memory)
 * -------------------------- */
let players = [];       // { id, name, score, answeredCurrent }
let moderator = null;   // { id, name }
let gameStarted = false;
let currentQuestionIndex = -1;
let resultsCache = null;

// Quiz verisi (tüm görseller /client/img altında olmalı)
const mailQuizData = [
  { mailImage: "/img/abdulkerim-cay.png", question: "Bu mail kime aittir?", options: ["Affan","Abdulkerim Çay", "Burak", "Cabir Akpınar"], correctAnswer: "Abdulkerim Çay" },
  { mailImage: "/img/affan.png", question: "Bu mail kime aittir?", options: ["Affan", "Burak", "Cabir Akpınar", "Cansu"], correctAnswer: "Affan" },
  { mailImage: "/img/burak-2.png", question: "Bu mail kime aittir?", options: ["Cabir Akpınar", "Cansu", "Ebubekir Akgül","Burak"], correctAnswer: "Burak" },
  { mailImage: "/img/cabir-akpinar-2.png", question: "Bu mail kime aittir?", options: [ "Cansu", "Ebubekir Akgül","Cabir Akpınar", "Feyza İmal"], correctAnswer: "Cabir Akpınar" },
  { mailImage: "/img/cabir-akpinar.png", question: "Bu mail kime aittir?", options: ["Cansu", "Ebubekir Akgül", "Feyza İmal","Cabir Akpınar"], correctAnswer: "Cabir Akpınar" },
  { mailImage: "/img/cansu.png", question: "Bu mail kime aittir?", options: ["Cansu", "Ebubekir Akgül", "Feyza İmal", "Hilal"], correctAnswer: "Cansu" },
  { mailImage: "/img/ebubekir-akgul.png", question: "Bu mail kime aittir?", options: ["Feyza İmal","Ebubekir Akgül",  "Hilal", "Hünkar Çelikhâtiboğlu"], correctAnswer: "Ebubekir Akgül" },
  { mailImage: "/img/feyza-imal-2.png", question: "Bu mail kime aittir?", options: ["Hilal","Feyza İmal", "Hünkar Çelikhâtiboğlu", "Mali"], correctAnswer: "Feyza İmal" },
  { mailImage: "/img/mali.png", question: "Bu mail kime aittir?", options: ["Menes", "Nihal Açıkel", "Ömer","Mali"], correctAnswer: "Mali" },
  { mailImage: "/img/feyza-imal.png", question: "Bu mail kime aittir?", options: ["Feyza İmal", "Hilal", "Hünkar Çelikhâtiboğlu", "Mali"], correctAnswer: "Feyza İmal" },
  { mailImage: "/img/hilal.png", question: "Bu mail kime aittir?", options: ["Hünkar Çelikhâtiboğlu", "Mali","Hilal", "Menes"], correctAnswer: "Hilal" },
  { mailImage: "/img/hunkar-celikhatiboglu.png", question: "Bu mail kime aittir?", options: ["Hünkar Çelikhâtiboğlu", "Mali", "Menes", "Nihal Açıkel"], correctAnswer: "Hünkar Çelikhâtiboğlu" },
  { mailImage: "/img/mali-2.png", question: "Bu mail kime aittir?", options: ["Menes", "Nihal Açıkel","Mali", "Ömer"], correctAnswer: "Mali" },
  { mailImage: "/img/ozge.png", question: "Bu mail kime aittir?", options: ["Selman Şenkal", "Sena", "Ubeyd","Özge"], correctAnswer: "Özge" },
  { mailImage: "/img/menes.png", question: "Bu mail kime aittir?", options: ["Menes", "Nihal Açıkel", "Ömer", "Özge"], correctAnswer: "Menes" },
  { mailImage: "/img/nihal-acikel.png", question: "Bu mail kime aittir?", options: ["Nihal Açıkel", "Ömer", "Özge", "Selman Şenkal"], correctAnswer: "Nihal Açıkel" },
  { mailImage: "/img/burak.png", question: "Bu mail kime aittir?", options: ["Burak", "Cabir Akpınar", "Cansu", "Ebubekir Akgül"], correctAnswer: "Burak" },
  { mailImage: "/img/sena-2.png", question: "Bu mail kime aittir?", options: ["Sena", "Ubeyd", "Yavuz Selim", "Abdulkerim Çay"], correctAnswer: "Sena" },
  { mailImage: "/img/omer.png", question: "Bu mail kime aittir?", options: ["Ömer", "Özge", "Selman Şenkal", "Sena"], correctAnswer: "Ömer" },
  { mailImage: "/img/ozge-2.png", question: "Bu mail kime aittir?", options: ["Özge", "Selman Şenkal", "Sena", "Ubeyd"], correctAnswer: "Özge" },
  { mailImage: "/img/ubeyd.png", question: "Bu mail kime aittir?", options: ["Yavuz Selim", "Abdulkerim Çay","Ubeyd", "Affan"], correctAnswer: "Ubeyd" },
  { mailImage: "/img/selman-senkal.png", question: "Bu mail kime aittir?", options: ["Sena","Selman Şenkal", "Ubeyd", "Yavuz Selim"], correctAnswer: "Selman Şenkal" },
  { mailImage: "/img/sena.png", question: "Bu mail kime aittir?", options: ["Sena", "Ubeyd", "Yavuz Selim", "Abdulkerim Çay"], correctAnswer: "Sena" },
  { mailImage: "/img/ubeyd2.png", question: "Bu mail kime aittir?", options: ["Ubeyd", "Yavuz Selim", "Abdulkerim Çay", "Affan"], correctAnswer: "Ubeyd" },
  { mailImage: "/img/yavuz-selim-2.png", question: "Bu mail kime aittir?", options: ["Yavuz Selim", "Abdulkerim Çay", "Affan", "Burak"], correctAnswer: "Yavuz Selim" },
  { mailImage: "/img/yavuz-selim.png", question: "Bu mail kime aittir?", options: ["Yavuz Selim", "Abdulkerim Çay", "Affan", "Burak"], correctAnswer: "Yavuz Selim" }
];

// Yardımcılar
function getLobbyData() {
  return {
    players: players.map(p => ({ id: p.id, name: p.name, score: p.score })),
    moderator: moderator ? { id: moderator.id, name: moderator.name } : null,
    gameStarted,
    currentQuestionIndex,
    totalQuestions: mailQuizData.length
  };
}
function getPublicQuestion(i) {
  if (i < 0 || i >= mailQuizData.length) return null;
  const { correctAnswer, ...rest } = mailQuizData[i];
  return rest; // doğru cevap client'a gönderilmiyor
}
function recomputeResults() {
  return players
    .slice()
    .sort((a, b) => b.score - a.score)
    .map(p => ({ name: p.name, score: p.score }));
}

// ---- API: State (polling) ----
app.get('/api/state', (req, res) => {
  const phase = (!gameStarted && currentQuestionIndex < 0)
    ? 'lobby'
    : (gameStarted && currentQuestionIndex >= 0 && currentQuestionIndex < mailQuizData.length)
      ? 'question'
      : 'results';

  res.json({
    phase,
    lobby: getLobbyData(),
    question: phase === 'question' ? {
      index: currentQuestionIndex,
      ...getPublicQuestion(currentQuestionIndex)
    } : null,
    results: phase === 'results' ? (resultsCache || recomputeResults()) : null
  });
});

// ---- API: Join as player/moderator ----
app.post('/api/join', (req, res) => {
  const { name, role } = req.body || {};
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Geçersiz isim' });
  }
  const safeName = name.trim();

  if (role === 'moderator') {
    if (moderator) return res.status(409).json({ error: 'Moderasyon zaten atanmış' });
    if (players.find(p => p.name === safeName)) return res.status(409).json({ error: 'Bu isim kullanılıyor' });
    const id = uid();
    moderator = { id, name: safeName };
    return res.json({ id, role: 'moderator', name: safeName });
  }

  // player
  if (players.find(p => p.name === safeName) || (moderator && moderator.name === safeName)) {
    return res.status(409).json({ error: 'Bu isim kullanılıyor' });
  }
  const id = uid();
  players.push({ id, name: safeName, score: 0, answeredCurrent: false });
  res.json({ id, role: 'player', name: safeName });
});

// ---- API: Start game (moderator) ----
app.post('/api/start', (req, res) => {
  const { moderatorId } = req.body || {};
  if (!moderator || moderator.id !== moderatorId) return res.status(403).json({ error: 'Yetkisiz' });
  if (players.length === 0) return res.status(400).json({ error: 'En az 1 oyuncu gerekli' });

  gameStarted = true;
  currentQuestionIndex = 0;
  resultsCache = null;
  players.forEach(p => { p.score = 0; p.answeredCurrent = false; });
  return res.json({ ok: true, question: { index: currentQuestionIndex, ...getPublicQuestion(currentQuestionIndex) } });
});

// ---- API: Next question (moderator) ----
app.post('/api/next', (req, res) => {
  const { moderatorId } = req.body || {};
  if (!moderator || moderator.id !== moderatorId) return res.status(403).json({ error: 'Yetkisiz' });
  if (!gameStarted) return res.status(400).json({ error: 'Oyun başlamadı' });

  currentQuestionIndex++;
  if (currentQuestionIndex >= mailQuizData.length) {
    // results
    gameStarted = false;
    resultsCache = recomputeResults();
    currentQuestionIndex = mailQuizData.length; // sonuç fazı
    return res.json({ phase: 'results', results: resultsCache });
  } else {
    players.forEach(p => p.answeredCurrent = false);
    return res.json({ phase: 'question', question: { index: currentQuestionIndex, ...getPublicQuestion(currentQuestionIndex) } });
  }
});

// ---- API: Submit answer (player) ----
app.post('/api/answer', (req, res) => {
  const { playerId, answer, time } = req.body || {};
  if (!gameStarted || currentQuestionIndex < 0 || currentQuestionIndex >= mailQuizData.length) {
    return res.status(400).json({ error: 'Soru yok' });
  }
  const player = players.find(p => p.id === playerId);
  if (!player) return res.status(404).json({ error: 'Oyuncu yok' });
  if (player.answeredCurrent) return res.status(409).json({ error: 'Bu soruya zaten cevap verildi' });

  const currentQ = mailQuizData[currentQuestionIndex];
  const isCorrect = answer === currentQ.correctAnswer;

  const basePoints = 10;
  let scoreChange = 0;
  if (isCorrect) {
    const timeSec = Math.max(0, Math.floor((time || 0) / 1000));
    const timeBonus = Math.max(0, 10 - timeSec);
    scoreChange = basePoints + timeBonus;
  } else {
    scoreChange = -Math.floor(basePoints / 2);
  }
  player.score = Math.max(0, player.score + scoreChange);
  player.answeredCurrent = true;

  return res.json({ isCorrect, scoreChange, totalScore: player.score });
});

// ---- API: Reset game (moderator) ----
app.post('/api/reset', (req, res) => {
  const { moderatorId } = req.body || {};
  if (!moderator || moderator.id !== moderatorId) return res.status(403).json({ error: 'Yetkisiz' });

  players.forEach(p => { p.score = 0; p.answeredCurrent = false; });
  gameStarted = false;
  currentQuestionIndex = -1;
  resultsCache = null;
  return res.json({ ok: true });
});

// ---- API: Kick player (moderator) ----
app.post('/api/kick', (req, res) => {
  const { moderatorId, playerId } = req.body || {};
  if (!moderator || moderator.id !== moderatorId) return res.status(403).json({ error: 'Yetkisiz' });
  players = players.filter(p => p.id !== playerId);
  return res.json({ ok: true });
});

// Ana sayfa
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'client', 'index.html'));
});

// Serverless export
module.exports = app;
