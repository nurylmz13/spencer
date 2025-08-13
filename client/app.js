async function startQuiz() {
  const res = await fetch('/api/questions');
  const questions = await res.json();

  let currentIndex = 0;
  let score = 0;

  const questionEl = document.getElementById('question');
  const imgEl = document.getElementById('mailImage');
  const optionsEl = document.getElementById('options');
  const scoreEl = document.getElementById('score');

  function showQuestion() {
    const q = questions[currentIndex];
    questionEl.textContent = q.question;
    imgEl.src = q.mailImage;
    optionsEl.innerHTML = '';
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.onclick = () => {
        if (opt === q.correctAnswer) {
          score += 10;
          alert('Doğru!');
        } else {
          alert('Yanlış!');
        }
        scoreEl.textContent = `Skor: ${score}`;
        currentIndex++;
        if (currentIndex < questions.length) {
          showQuestion();
        } else {
          alert(`Oyun bitti! Toplam skor: ${score}`);
        }
      };
      optionsEl.appendChild(btn);
    });
  }

  showQuestion();
}

window.onload = startQuiz;
