const express = require('express');
const http = require('http');
const path = require('path');
const socketio = require('socket.io');

const app = express();
const server = http.createServer(app);

// Socket.IO'yu CORS ayarlarıyla yapılandır
const io = socketio(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' 
      ? ["https://*.vercel.app", "https://your-domain.com"] // Buraya kendi domain'inizi ekleyin
      : ["http://localhost:3000", "http://localhost:3001"],
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

const PORT = process.env.PORT || 3001;

// Static dosyalar için middleware
app.use(express.static(path.join(__dirname, '..', 'client')));

// Mail quiz verisini CommonJS formatında import et
const mailQuizData = [
  {
    mailImage: "/img/abdulkerim-cay.png",
    question: "Bu mail kime aittir?",
    options: ["Affan","Abdulkerim Çay", "Burak", "Cabir Akpınar"],
    correctAnswer: "Abdulkerim Çay"
  },
  {
    mailImage: "/img/affan.png",
    question: "Bu mail kime aittir?",
    options: ["Affan", "Burak", "Cabir Akpınar", "Cansu"],
    correctAnswer: "Affan"
  },
  {
    mailImage: "/img/burak-2.png",
    question: "Bu mail kime aittir?",
    options: ["Cabir Akpınar", "Cansu", "Ebubekir Akgül","Burak"],
    correctAnswer: "Burak"
  },
  {
    mailImage: "/img/cabir-akpinar-2.png",
    question: "Bu mail kime aittir?",
    options: [ "Cansu", "Ebubekir Akgül","Cabir Akpınar", "Feyza İmal"],
    correctAnswer: "Cabir Akpınar"
  },
  {
    mailImage: "/img/cabir-akpinar.png",
    question: "Bu mail kime aittir?",
    options: ["Cansu", "Ebubekir Akgül", "Feyza İmal","Cabir Akpınar"],
    correctAnswer: "Cabir Akpınar"
  },
  {
    mailImage: "/img/cansu.png",
    question: "Bu mail kime aittir?",
    options: ["Cansu", "Ebubekir Akgül", "Feyza İmal", "Hilal"],
    correctAnswer: "Cansu"
  },
  {
    mailImage: "/img/ebubekir-akgul.png",
    question: "Bu mail kime aittir?",
    options: ["Feyza İmal","Ebubekir Akgül",  "Hilal", "Hünkar Çelikhâtiboğlu"],
    correctAnswer: "Ebubekir Akgül"
  },
  {
    mailImage: "/img/feyza-imal-2.png",
    question: "Bu mail kime aittir?",
    options: ["Hilal","Feyza İmal", "Hünkar Çelikhâtiboğlu", "Mali"],
    correctAnswer: "Feyza İmal"
  },
  {
    mailImage: "/img/mali.png",
    question: "Bu mail kime aittir?",
    options: ["Menes", "Nihal Açıkel", "Ömer","Mali"],
    correctAnswer: "Mali"
  },
  {
    mailImage: "/img/feyza-imal.png",
    question: "Bu mail kime aittir?",
    options: ["Feyza İmal", "Hilal", "Hünkar Çelikhâtiboğlu", "Mali"],
    correctAnswer: "Feyza İmal"
  },
  {
    mailImage: "/img/hilal.png",
    question: "Bu mail kime aittir?",
    options: ["Hünkar Çelikhâtiboğlu", "Mali","Hilal", "Menes"],
    correctAnswer: "Hilal"
  },
  {
    mailImage: "/img/hunkar-celikhatiboglu.png",
    question: "Bu mail kime aittir?",
    options: ["Hünkar Çelikhâtiboğlu", "Mali", "Menes", "Nihal Açıkel"],
    correctAnswer: "Hünkar Çelikhâtiboğlu"
  },
  {
    mailImage: "/img/mali-2.png",
    question: "Bu mail kime aittir?",
    options: ["Menes", "Nihal Açıkel","Mali", "Ömer"],
    correctAnswer: "Mali"
  },
  {
    mailImage: "/img/ozge.png",
    question: "Bu mail kime aittir?",
    options: ["Selman Şenkal", "Sena", "Ubeyd","Özge"],
    correctAnswer: "Özge"
  },
  {
    mailImage: "/img/menes.png",
    question: "Bu mail kime aittir?",
    options: ["Menes", "Nihal Açıkel", "Ömer", "Özge"],
    correctAnswer: "Menes"
  },
  {
    mailImage: "/img/nihal-acikel.png",
    question: "Bu mail kime aittir?",
    options: ["Nihal Açıkel", "Ömer", "Özge", "Selman Şenkal"],
    correctAnswer: "Nihal Açıkel"
  },
  {
    mailImage: "/img/burak.png",
    question: "Bu mail kime aittir?",
    options: ["Burak", "Cabir Akpınar", "Cansu", "Ebubekir Akgül"],
    correctAnswer: "Burak"
  },
  {
    mailImage: "/img/sena-2.png",
    question: "Bu mail kime aittir?",
    options: ["Sena", "Ubeyd", "Yavuz Selim", "Abdulkerim Çay"],
    correctAnswer: "Sena"
  },
  {
    mailImage: "/img/omer.png",
    question: "Bu mail kime aittir?",
    options: ["Ömer", "Özge", "Selman Şenkal", "Sena"],
    correctAnswer: "Ömer"
  },
  {
    mailImage: "/img/ozge-2.png",
    question: "Bu mail kime aittir?",
    options: ["Özge", "Selman Şenkal", "Sena", "Ubeyd"],
    correctAnswer: "Özge"
  },
  {
    mailImage: "/img/ubeyd.png",
    question: "Bu mail kime aittir?",
    options: ["Yavuz Selim", "Abdulkerim Çay","Ubeyd", "Affan"],
    correctAnswer: "Ubeyd"
  },
  {
    mailImage: "/img/selman-senkal.png",
    question: "Bu mail kime aittir?",
    options: ["Sena","Selman Şenkal", "Ubeyd", "Yavuz Selim"],
    correctAnswer: "Selman Şenkal"
  },
  {
    mailImage: "/img/sena.png",
    question: "Bu mail kime aittir?",
    options: ["Sena", "Ubeyd", "Yavuz Selim", "Abdulkerim Çay"],
    correctAnswer: "Sena"
  },
  {
    mailImage: "/img/ubeyd2.png",
    question: "Bu mail kime aittir?",
    options: ["Ubeyd", "Yavuz Selim", "Abdulkerim Çay", "Affan"],
    correctAnswer: "Ubeyd"
  },
  {
    mailImage: "/img/yavuz-selim-2.png",
    question: "Bu mail kime aittir?",
    options: ["Yavuz Selim", "Abdulkerim Çay", "Affan", "Burak"],
    correctAnswer: "Yavuz Selim"
  },
  {
    mailImage: "/img/yavuz-selim.png",
    question: "Bu mail kime aittir?",
    options: ["Yavuz Selim", "Abdulkerim Çay", "Affan", "Burak"],
    correctAnswer: "Yavuz Selim"
  }
];

// API endpoint
app.get('/api/questions', (req, res) => {
  res.json(mailQuizData);
});

// Oyun state değişkenleri
let players = [];       // { id, name, score, answeredCurrent }
let moderator = null;   // { id, name }
let gameStarted = false;
let currentQuestionIndex = -1;

// Lobi verisini döndür
function getLobbyData() {
  return {
    players: players.map(p => ({ id: p.id, name: p.name, score: p.score })),
    moderator: moderator ? { id: moderator.id, name: moderator.name } : null,
    gameStarted,
    totalQuestions: mailQuizData.length
  };
}

// Soru gönderme fonksiyonu
function sendQuestion(index) {
  if (index < 0 || index >= mailQuizData.length) {
    // Oyun bitti
    const results = players
      .slice()
      .sort((a, b) => b.score - a.score)
      .map(p => ({ name: p.name, score: p.score }));

    io.emit('show-results', { results });
    gameStarted = false;
    currentQuestionIndex = -1;
    io.emit('lobby-update', getLobbyData());
    return;
  }

  // Oyuncuların cevap hakkını sıfırla
  players.forEach(p => p.answeredCurrent = false);

  const q = mailQuizData[index];
  console.log(`📨 Soru gönderiliyor: ${index + 1}/${mailQuizData.length} - ${q.question}`);

  io.emit('new-question', {
    index,
    question: q.question,
    options: q.options,
    mailImage: q.mailImage,
    timestamp: Date.now()
  });
}

io.on('connection', socket => {
  console.log(`🔌 Yeni bağlantı: ${socket.id}`);

  // Oyuncu olarak katılma
  socket.on('join-as-player', ({ name }) => {
    if (!name?.trim()) {
      socket.emit('name-error', { message: 'Geçersiz isim.' });
      return;
    }
    name = name.trim();

    if (players.find(p => p.name === name) || (moderator && moderator.name === name)) {
      socket.emit('name-error', { message: 'Bu isim kullanılıyor.' });
      return;
    }

    players.push({ id: socket.id, name, score: 0, answeredCurrent: false });
    socket.role = 'player';
    socket.name = name;

    socket.emit('role-confirmed', { role: 'player' });
    io.emit('lobby-update', getLobbyData());
  });

  // Moderatör olarak katılma
  socket.on('join-as-moderator', ({ name }) => {
    if (!name?.trim()) {
      socket.emit('name-error', { message: 'Geçersiz isim.' });
      return;
    }
    name = name.trim();

    if (moderator) {
      socket.emit('name-error', { message: 'Moderasyon zaten atanmış.' });
      return;
    }
    if (players.find(p => p.name === name)) {
      socket.emit('name-error', { message: 'Bu isim kullanılıyor.' });
      return;
    }

    moderator = { id: socket.id, name };
    socket.role = 'moderator';
    socket.name = name;

    socket.emit('role-confirmed', { role: 'moderator' });
    io.emit('lobby-update', getLobbyData());
  });

  // Oyunu başlat
  socket.on('start-game', () => {
    if (socket.role !== 'moderator') return;
    if (players.length === 0) {
      socket.emit('name-error', { message: 'En az 1 oyuncu gerekli.' });
      return;
    }
    gameStarted = true;
    currentQuestionIndex = 0;
    players.forEach(p => { p.score = 0; p.answeredCurrent = false; });
    io.emit('lobby-update', getLobbyData());
    sendQuestion(currentQuestionIndex);
  });

  // Bir sonraki soruya geç
  socket.on('next-question', () => {
    if (socket.role !== 'moderator') return;
    if (!gameStarted) return;

    currentQuestionIndex++;
    if (currentQuestionIndex >= mailQuizData.length) {
      // Son sorudan sonra sonuç göster
      const results = players
        .slice()
        .sort((a, b) => b.score - a.score)
        .map(p => ({ name: p.name, score: p.score }));

      io.emit('show-results', { results });
      gameStarted = false;
      currentQuestionIndex = -1;
      io.emit('lobby-update', getLobbyData());
      return;
    }

    sendQuestion(currentQuestionIndex);
  });

  // Cevap gönderme
  socket.on('submit-answer', ({ answer, time }) => {
    if (socket.role !== 'player' || !gameStarted) return;
    if (currentQuestionIndex < 0 || currentQuestionIndex >= mailQuizData.length) return;

    const player = players.find(p => p.id === socket.id);
    if (!player || player.answeredCurrent) return;

    player.answeredCurrent = true;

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

    socket.emit('answer-result', { isCorrect, scoreChange, totalScore: player.score });
    io.emit('answer-received', {
      player: { name: player.name },
      answer,
      isCorrect,
      scoreChange,
      totalScore: player.score
    });

    io.emit('lobby-update', getLobbyData());
  });

  // Oyuncu çıkarma
  socket.on('remove-player', ({ playerId }) => {
    if (socket.role !== 'moderator') return;
    players = players.filter(p => p.id !== playerId);
    io.to(playerId).emit('kicked', { reason: 'Moderatör tarafından çıkarıldınız.' });
    io.emit('lobby-update', getLobbyData());
  });

  // Oyunu sıfırla
  socket.on('reset-game', () => {
    if (socket.role !== 'moderator') return;
    players.forEach(p => { p.score = 0; p.answeredCurrent = false; });
    gameStarted = false;
    currentQuestionIndex = -1;
    io.emit('game-reset');
    io.emit('lobby-update', getLobbyData());
  });

  // Bağlantı kopunca
  socket.on('disconnect', () => {
    console.log(`⌐ Bağlantı koptu: ${socket.id}`);
    if (moderator && moderator.id === socket.id) {
      moderator = null;
      gameStarted = false;
      currentQuestionIndex = -1;
      players.forEach(p => { p.score = 0; p.answeredCurrent = false; });
      io.emit('game-reset');
      io.emit('lobby-update', getLobbyData());
    } else {
      players = players.filter(p => p.id !== socket.id);
      io.emit('lobby-update', getLobbyData());
    }
  });
});

// Ana sayfa için index.html döndür
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'client', 'index.html'));
});

// Serverless deployment için export
if (process.env.NODE_ENV === 'production') {
  module.exports = app;
} else {
  server.listen(PORT, () => {
    console.log(`🚀 Server çalışıyor: http://localhost:${PORT}`);
  });
}