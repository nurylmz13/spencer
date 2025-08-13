// mailQuizData'yı direkt burada tanımlayalım (ES modules yerine)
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

const socket = io();

const ekranGiris = document.getElementById('giris-ekrani');
const ekranLobby = document.getElementById('lobby-ekrani');
const ekranQuiz = document.getElementById('quiz-ekrani');
const ekranSonuc = document.getElementById('sonuc-ekrani');

const inputIsim = document.getElementById('input-isim');
const btnOyuncu = document.getElementById('btn-oyuncu');
const btnModerator = document.getElementById('btn-moderator');
const girisHata = document.getElementById('giris-hata');

const oyuncuListesi = document.getElementById('oyuncu-listesi');
const puanTablosu = document.getElementById('puan-tablosu');

const btnStartGame = document.getElementById('btn-start-game');
const btnNextQuestion = document.getElementById('btn-next-question');
const btnResetGame = document.getElementById('btn-reset-game');

const mailImg = document.getElementById('mail-img');
const soruMetni = document.getElementById('soru-metni');
const seceneklerDiv = document.getElementById('secenekler');
const soruIndexSpan = document.getElementById('soru-index');
const canliPuanlar = document.getElementById('canli-puanlar');
const cevapHaber = document.getElementById('cevap-haber');

const sonucListesi = document.getElementById('sonuc-listesi');
const btnGeriLobby = document.getElementById('btn-geri-lobby');

let benimRole = null;
let benimIsim = '';
let suankiSoruIndex = -1;
let totalQuestions = mailQuizData.length;
let cevapBaslangic = null;

const cevapGecmisi = {};

// Görünür ekranı değiştir
function ekranGoster(hedef) {
  [ekranGiris, ekranLobby, ekranQuiz, ekranSonuc].forEach(el => el.classList.remove('aktif'));
  [ekranGiris, ekranLobby, ekranQuiz, ekranSonuc].forEach(el => el.classList.add('pasif'));
  hedef.classList.remove('pasif');
  hedef.classList.add('aktif');
}

// Giriş işlemleri
btnOyuncu.addEventListener('click', () => {
  const isim = inputIsim.value.trim();
  if (!isim) { girisHata.textContent = 'Lütfen isim girin.'; return; }
  benimIsim = isim;
  socket.emit('join-as-player', { name: isim });
});

btnModerator.addEventListener('click', () => {
  const isim = inputIsim.value.trim();
  if (!isim) { girisHata.textContent = 'Lütfen isim girin.'; return; }
  benimIsim = isim;
  socket.emit('join-as-moderator', { name: isim });
});

// Moderatör kontrolleri
btnStartGame.addEventListener('click', () => {
  socket.emit('start-game');
  btnStartGame.classList.add('gizle');
  btnNextQuestion.classList.remove('gizle');
});

btnNextQuestion.addEventListener('click', () => {
  socket.emit('next-question');
});

btnResetGame.addEventListener('click', () => {
  if (!confirm('Oyunu sıfırlamak istediğine emin misin?')) return;
  socket.emit('reset-game');
});

btnGeriLobby.addEventListener('click', () => {
  ekranGoster(ekranLobby);
});

// Role göre ekran ve buton kontrolü
socket.on('role-confirmed', data => {
  benimRole = data.role;

  // Giriş ekranını gizle, lobi ekranını göster
  ekranGoster(ekranLobby);
  girisHata.textContent = '';

  if (benimRole === 'moderator') {
    // Moderatör butonları görünür
    btnStartGame.classList.remove('gizle');
    btnNextQuestion.classList.add('gizle'); // Başlangıçta sadece start görünür
    btnResetGame.classList.remove('gizle');
    // Quiz ekranı moderatör için gizli
    ekranQuiz.classList.add('pasif');
  } else if (benimRole === 'player') {
    // Oyuncu butonları gizli
    btnStartGame.classList.add('gizle');
    btnNextQuestion.classList.add('gizle');
    btnResetGame.classList.add('gizle');
  }
});

// Lobby güncelle
socket.on('lobby-update', data => {
  oyuncuListesi.innerHTML = '';
  (data.players || []).forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.name} (${p.score || 0})`;

    if (benimRole === 'moderator') {
      const btnCikar = document.createElement('button');
      btnCikar.textContent = 'Çıkar';
      btnCikar.addEventListener('click', () => socket.emit('remove-player', { playerId: p.id }));
      li.appendChild(btnCikar);
    }

    oyuncuListesi.appendChild(li);
  });

  puanTablosu.innerHTML = '';
  (data.players || []).slice().sort((a,b) => b.score - a.score).forEach(p => {
    const li = document.createElement('li');
    li.textContent = p.name;
    const span = document.createElement('span');
    span.textContent = p.score || 0;
    li.appendChild(span);
    puanTablosu.appendChild(li);
  });

  if (typeof data.totalQuestions === 'number') {
    totalQuestions = data.totalQuestions;
  }
});

// Yeni soru geldiğinde – sadece oyuncular görür ve cevaplar
socket.on('new-question', data => {
  if (benimRole !== 'player') return;

  ekranGoster(ekranQuiz);

  suankiSoruIndex = data.index;
  soruIndexSpan.textContent = `${suankiSoruIndex + 1} / ${totalQuestions}`;

  mailImg.onerror = () => { mailImg.src = '/img/placeholder.png'; };
  mailImg.src = data.mailImage || '/img/placeholder.png';

  soruMetni.textContent = data.question || '';
  seceneklerDiv.innerHTML = '';
  cevapHaber.textContent = '';
  cevapBaslangic = Date.now();

  (data.options || []).forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.disabled = false;
    btn.addEventListener('click', () => {
      Array.from(seceneklerDiv.children).forEach(b => b.disabled = true);
      btn.style.opacity = '0.9';
      const gecikme = Date.now() - cevapBaslangic;
      socket.emit('submit-answer', { answer: opt, time: gecikme });
    });
    seceneklerDiv.appendChild(btn);
  });
});

// Cevap sonucu (kendine)
socket.on('answer-result', d => {
  if (!d) return;
  cevapHaber.style.color = d.isCorrect ? '#9ef01a' : '#ff9b9b';
  cevapHaber.textContent = d.isCorrect
    ? `Doğru! Puan değişimi: ${d.scoreChange} – Toplam: ${d.totalScore}`
    : `Yanlış. Puan değişimi: ${d.scoreChange} – Toplam: ${d.totalScore}`;

  if (!cevapGecmisi[benimIsim]) cevapGecmisi[benimIsim] = [];
  cevapGecmisi[benimIsim].push({
    question: soruMetni.textContent,
    correct: d.isCorrect,
    selectedAnswer: d.isCorrect ? null : 'Yanlış cevap',
    scoreChange: d.scoreChange,
    totalScore: d.totalScore
  });
});

// Canlı puan güncellemesi
socket.on('answer-received', d => {
  let mevcut = Array.from(canliPuanlar.children).find(li => li.dataset.name === d.player.name);
  if (mevcut) {
    mevcut.querySelector('.skor').textContent = d.totalScore;
  } else {
    const li = document.createElement('li');
    li.dataset.name = d.player.name;
    li.innerHTML = `${d.player.name} <span class="skor">${d.totalScore}</span>`;
    canliPuanlar.appendChild(li);
  }
});

// Sonuçları gösterirken cevap geçmişi de göster
socket.on('show-results', data => {
  ekranGoster(ekranSonuc);
  sonucListesi.innerHTML = '';

  (data.results || []).forEach(r => {
    const cevapler = cevapGecmisi[r.name] || [];
    let detaylar = '';
    cevapler.forEach((c,i) => {
      detaylar += `${i+1}. ${c.question} - ${c.correct ? '✔️ Doğru' : '❌ Yanlış'} (Puan: ${c.totalScore})\n`;
    });

    const li = document.createElement('li');
    li.textContent = `${r.name} – ${r.score}\n${detaylar}`;
    sonucListesi.appendChild(li);
  });
});

// Oyun sıfırlandığında
socket.on('game-reset', () => {
  ekranGoster(ekranLobby);
  canliPuanlar.innerHTML = '';
  puanTablosu.innerHTML = '';
  oyuncuListesi.innerHTML = '';
  cevapHaber.textContent = '';
  suankiSoruIndex = -1;
  for (const key in cevapGecmisi) delete cevapGecmisi[key];
});

// Kick yeme durumu
socket.on('kicked', data => {
  alert('Sistemden çıkarıldınız: ' + (data.reason || 'Sebep yok'));
  ekranGoster(ekranGiris);
});

// Hata mesajları
socket.on('name-error', data => {
  girisHata.textContent = data.message || 'Bir hata oluştu';
});

// Başlangıçta giriş ekranı göster
ekranGoster(ekranGiris);