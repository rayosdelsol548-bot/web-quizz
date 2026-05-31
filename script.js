/**
 * QuizLand — script.js
 * Quiz interaktif: HTML dasar, CSS dasar, PHP dasar
 * 20 soal, pilihan ganda A-E, timer 30 menit
 */

// ============================================================
// DATA: 20 SOAL PILIHAN GANDA
// ============================================================
const quizData = [
  // ---- HTML (5 soal) ----
  {
    category: "HTML",
    question: "Tag HTML yang digunakan untuk memberikan judul pada tab browser adalah...",
    options: ["<header>", "<meta>", "<title>", "<headtitle>", "<caption>"],
    answer: 2  // C
  },
  {
    category: "HTML",
    question: 'Perhatikan kode berikut:\n<a href="halaman2.html" target="_blank">Klik</a>\n\nFungsi atribut target="_blank" adalah...',
    options: [
      "Membuka link di tab baru",
      "Menutup halaman saat link diklik",
      "Mengganti nama link",
      "Menyembunyikan link",
      "Menghapus halaman lama"
    ],
    answer: 0  // A
  },
  {
    category: "HTML",
    question: "Tag yang paling tepat untuk menampilkan daftar bernomor adalah...",
    options: ["<ul>", "<li>", "<dl>", "<ol>", "<list>"],
    answer: 3  // D
  },
  {
    category: "HTML",
    question: "Apa fungsi atribut alt pada tag <img>?",
    options: [
      "Mengatur ukuran gambar",
      "Memberi teks alternatif jika gambar gagal dimuat",
      "Mengubah format gambar",
      "Menambahkan animasi gambar",
      "Menyimpan gambar"
    ],
    answer: 1  // B
  },
  {
    category: "HTML",
    question: 'Perhatikan potongan kode:\n<input type="password">\n\nFungsi utama kode tersebut adalah...',
    options: [
      "Menampilkan tombol",
      "Menampilkan kolom angka",
      "Menyembunyikan karakter input",
      "Mengunggah file",
      "Mengirim formulir"
    ],
    answer: 2  // C
  },

  // ---- CSS (6 soal) ----
  {
    category: "CSS",
    question: "Properti CSS yang digunakan untuk memberi jarak di dalam elemen adalah...",
    options: ["margin", "spacing", "border-gap", "padding", "distance"],
    answer: 3  // D
  },
  {
    category: "CSS",
    question: "Kode berikut:\np { color: rgb(255, 0, 0); }\n\nAkan menghasilkan teks berwarna...",
    options: ["Hijau", "Biru", "Merah", "Kuning", "Hitam"],
    answer: 2  // C
  },
  {
    category: "CSS",
    question: "Selector CSS untuk memilih elemen dengan id menuUtama adalah...",
    options: [".menuUtama", "#menuUtama", "*menuUtama", "menuUtama()", "@menuUtama"],
    answer: 1  // B
  },
  {
    category: "CSS",
    question: "Jika ingin semua teks rata tengah, properti yang tepat adalah...",
    options: ["font-align: center", "position: center", "text-align: center", "align-text: center", "center-text: yes"],
    answer: 2  // C
  },
  {
    category: "CSS",
    question: "Perintah CSS display: none; digunakan untuk...",
    options: [
      "Menampilkan elemen di tengah",
      "Menyembunyikan elemen",
      "Menghapus elemen permanen",
      "Memperbesar elemen",
      "Mengubah warna elemen"
    ],
    answer: 1  // B
  },
  {
    category: "CSS",
    question: "Properti yang digunakan untuk membuat sudut elemen menjadi melengkung adalah...",
    options: ["curve", "corner-radius", "round-edge", "border-radius", "shape"],
    answer: 3  // D
  },

  // ---- PHP (7 soal) ----
  {
    category: "PHP",
    question: "Kode awal yang benar untuk membuka script PHP adalah...",
    options: ["<php>", "<?php", "<script php>", "php{", "<?script>"],
    answer: 1  // B
  },
  {
    category: "PHP",
    question: "Perintah untuk menampilkan teks pada PHP adalah...",
    options: ["show()", "printline()", "echo", "write()", "display()"],
    answer: 2  // C
  },
  {
    category: "PHP",
    question: "Perhatikan kode berikut:\n$angka = 7;\n\nSimbol $ menunjukkan bahwa itu adalah...",
    options: ["Komentar", "Fungsi", "Variabel", "Konstanta", "Operator"],
    answer: 2  // C
  },
  {
    category: "PHP",
    question: "Operator yang digunakan untuk membandingkan apakah dua nilai sama adalah...",
    options: ["=", "==", ":=", "!=", "<>"],
    answer: 1  // B
  },
  {
    category: "PHP",
    question: 'Perintah berikut digunakan untuk:\nif ($nilai >= 75)\n\n...',
    options: [
      "Mengulang data",
      "Menyimpan data",
      "Mengecek kondisi",
      "Menghapus data",
      "Menghubungkan database"
    ],
    answer: 2  // C
  },
  {
    category: "HTML+CSS",
    question: "Jika ingin menghubungkan file CSS eksternal ke HTML, tag yang benar adalah...",
    options: [
      '<style src="style.css">',
      '<css href="style.css">',
      '<link rel="stylesheet" href="style.css">',
      '<script css="style.css">',
      '<connect file="style.css">'
    ],
    answer: 2  // C
  },
  {
    category: "HTML+PHP",
    question: "Metode form yang lebih aman untuk mengirim password adalah...",
    options: ["GET", "LINK", "POST", "SEND", "DATA"],
    answer: 2  // C
  },
  {
    category: "CSS",
    question: "Jika terdapat kode: width: 50%; — artinya lebar elemen adalah...",
    options: [
      "50 piksel",
      "Setengah dari elemen induknya",
      "Setengah layar penuh",
      "Tetap 50 cm",
      "Tidak memiliki ukuran"
    ],
    answer: 1  // B
  },
  {
    category: "PHP",
    question: 'Perhatikan kode:\necho "Halo " . "Dunia";\n\nTanda titik (.) pada PHP digunakan untuk...',
    options: [
      "Mengurangi nilai",
      "Menambah angka",
      "Menggabungkan string",
      "Mengakhiri program",
      "Membuat array"
    ],
    answer: 2  // C
  }
];

// ============================================================
// STATE APLIKASI
// ============================================================
let currentQuestion = 0;        // indeks soal aktif
let userAnswers = new Array(quizData.length).fill(null); // jawaban user
let timerInterval = null;       // referensi setInterval timer
let timeLeft = 30 * 60;        // 30 menit dalam detik
let quizStarted = false;

// ============================================================
// REFERENSI ELEMEN DOM
// ============================================================
const screenLanding = document.getElementById('screen-landing');
const screenQuiz    = document.getElementById('screen-quiz');
const screenResult  = document.getElementById('screen-result');

const btnStart  = document.getElementById('btn-start');
const btnPrev   = document.getElementById('btn-prev');
const btnNext   = document.getElementById('btn-next');
const btnFinish = document.getElementById('btn-finish');
const btnRetry  = document.getElementById('btn-retry');
const btnHome   = document.getElementById('btn-home');

const timerDisplay  = document.getElementById('timer-display');
const timerWrap     = document.getElementById('timer-wrap');
const progressFill  = document.getElementById('progress-fill');
const progressText  = document.getElementById('progress-text');
const questionNav   = document.getElementById('question-nav');
const questionCard  = document.getElementById('question-card');

// ============================================================
// FUNGSI: GANTI SCREEN
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ============================================================
// FUNGSI: MULAI QUIZ
// ============================================================
function startQuiz() {
  // Reset state
  currentQuestion = 0;
  userAnswers = new Array(quizData.length).fill(null);
  timeLeft = 30 * 60;
  if (timerInterval) clearInterval(timerInterval);

  showScreen('screen-quiz');
  buildNavButtons();
  renderQuestion(0);
  startTimer();
}

// ============================================================
// FUNGSI: TIMER
// ============================================================
function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    // Peringatan 5 menit terakhir
    if (timeLeft <= 300) {
      timerWrap.classList.add('timer-warning');
    }

    // Waktu habis → selesaikan quiz
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const s = (timeLeft % 60).toString().padStart(2, '0');
  timerDisplay.textContent = `${m}:${s}`;
}

// ============================================================
// FUNGSI: BANGUN TOMBOL NAVIGASI SOAL
// ============================================================
function buildNavButtons() {
  questionNav.innerHTML = '';
  quizData.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'nav-btn';
    btn.textContent = i + 1;
    btn.setAttribute('aria-label', `Soal ${i + 1}`);
    btn.addEventListener('click', () => goToQuestion(i));
    questionNav.appendChild(btn);
  });
}

function updateNavButtons() {
  const buttons = questionNav.querySelectorAll('.nav-btn');
  buttons.forEach((btn, i) => {
    btn.classList.remove('active', 'answered');
    if (i === currentQuestion) btn.classList.add('active');
    else if (userAnswers[i] !== null) btn.classList.add('answered');
  });
  // Scroll tombol aktif agar terlihat
  buttons[currentQuestion]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

// ============================================================
// FUNGSI: RENDER SOAL
// ============================================================
function renderQuestion(index) {
  const q = quizData[index];
  const letters = ['A', 'B', 'C', 'D', 'E'];

  // Meta info
  document.getElementById('question-tag').textContent = q.category;
  document.getElementById('question-number').textContent = `Soal ${index + 1} dari ${quizData.length}`;
  document.getElementById('question-text').textContent = q.question;

  // Pilihan jawaban
  const optionsList = document.getElementById('options-list');
  optionsList.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (userAnswers[index] === i) btn.classList.add('selected');

    // Gunakan createElement + textContent agar karakter seperti <, >, "
    // tidak diinterpretasikan sebagai tag HTML oleh browser
    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = letters[i];

    const textSpan = document.createElement('span');
    textSpan.className = 'option-text';
    textSpan.textContent = opt;

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);

    btn.addEventListener('click', () => selectAnswer(i));
    optionsList.appendChild(btn);
  });

  // Tampilkan/sembunyikan tombol navigasi
  btnPrev.style.visibility = index === 0 ? 'hidden' : 'visible';

  if (index === quizData.length - 1) {
    btnNext.classList.add('hidden');
    btnFinish.classList.remove('hidden');
  } else {
    btnNext.classList.remove('hidden');
    btnFinish.classList.add('hidden');
  }

  // Update progress
  updateProgress();
  updateNavButtons();

  // Animasi masuk kartu
  questionCard.style.animation = 'none';
  questionCard.offsetHeight; // reflow trick
  questionCard.style.animation = 'fade-in 0.35s ease';
}

// ============================================================
// FUNGSI: PILIH JAWABAN
// ============================================================
function selectAnswer(optionIndex) {
  userAnswers[currentQuestion] = optionIndex;

  // Update tampilan tombol opsi
  const optionBtns = document.querySelectorAll('.option-btn');
  optionBtns.forEach((btn, i) => {
    btn.classList.toggle('selected', i === optionIndex);
  });

  // Update nav button status
  updateNavButtons();
  updateProgress();
}

// ============================================================
// FUNGSI: NAVIGASI SOAL
// ============================================================
function goToQuestion(index) {
  currentQuestion = index;
  renderQuestion(index);
}

function nextQuestion() {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    renderQuestion(currentQuestion);
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion(currentQuestion);
  }
}

// ============================================================
// FUNGSI: UPDATE PROGRESS BAR
// ============================================================
function updateProgress() {
  const answered = userAnswers.filter(a => a !== null).length;
  const percent   = (answered / quizData.length) * 100;
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${answered} / ${quizData.length}`;
}

// ============================================================
// FUNGSI: SELESAIKAN QUIZ
// ============================================================
function finishQuiz() {
  clearInterval(timerInterval);
  calculateAndShowResult();
  showScreen('screen-result');
  // Scroll ke atas
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// FUNGSI: HITUNG DAN TAMPILKAN HASIL
// ============================================================
function calculateAndShowResult() {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  let correct = 0;
  let wrong   = 0;
  let empty   = 0;

  userAnswers.forEach((ans, i) => {
    if (ans === null)             empty++;
    else if (ans === quizData[i].answer) correct++;
    else                          wrong++;
  });

  const total   = quizData.length;
  const score   = correct * 5;   // setiap benar = 5 poin (max 100)
  const percent = Math.round((correct / total) * 100);

  // Tampilkan skor
  document.getElementById('result-score-big').textContent = score;
  document.getElementById('result-percent').textContent   = `${percent}%`;
  document.getElementById('stat-correct').textContent     = correct;
  document.getElementById('stat-wrong').textContent       = wrong;
  document.getElementById('stat-unanswered').textContent  = empty;

  // Tentukan trophy dan pesan motivasi
  let trophy, title, message;
  if (percent >= 90) {
    trophy  = '🏆';
    title   = 'Luar Biasa!';
    message = 'Nilai kamu sangat sempurna! Kamu benar-benar menguasai materi HTML, CSS, dan PHP. Terus pertahankan semangatmu dalam belajar!';
  } else if (percent >= 75) {
    trophy  = '🥇';
    title   = 'Hebat Sekali!';
    message = 'Nilai kamu sangat bagus! Hampir sempurna. Sedikit lagi kamu akan menguasai semua materi ini. Tetap semangat belajar!';
  } else if (percent >= 60) {
    trophy  = '🥈';
    title   = 'Cukup Baik!';
    message = 'Kamu sudah memahami sebagian besar materi. Pelajari kembali soal-soal yang masih kurang dan kamu pasti bisa lebih baik!';
  } else if (percent >= 40) {
    trophy  = '🥉';
    title   = 'Terus Berjuang!';
    message = 'Kamu sudah berani mencoba! Masih banyak ruang untuk berkembang. Ulangi materi HTML, CSS, dan PHP lagi ya — kamu pasti bisa!';
  } else {
    trophy  = '💪';
    title   = 'Jangan Menyerah!';
    message = 'Setiap ahli pernah menjadi pemula. Pelajari kembali materi dasarnya dari awal, dan coba lagi. Semangat pantang menyerah!';
  }

  document.getElementById('result-trophy').textContent  = trophy;
  document.getElementById('result-title').textContent   = title;
  document.getElementById('result-message').textContent = message;

}


// ============================================================
// EVENT LISTENERS
// ============================================================

// Tombol Mulai
btnStart.addEventListener('click', startQuiz);

// Navigasi quiz
btnNext.addEventListener('click', nextQuestion);
btnPrev.addEventListener('click', prevQuestion);

// Selesai quiz
btnFinish.addEventListener('click', () => {
  const unansweredNums = userAnswers
    .map((a, i) => a === null ? i + 1 : null)
    .filter(n => n !== null);

  if (unansweredNums.length > 0) {
    // Tampilkan animasi warning (didefinisikan di index.html)
    showQuizWarning(unansweredNums, quizData.length, finishQuiz);
  } else {
    finishQuiz();
  }
});

// Ulangi quiz
btnRetry.addEventListener('click', () => {
  startQuiz();
});

// Kembali ke awal
btnHome.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerWrap.classList.remove('timer-warning');
  showScreen('screen-landing');
});

// ============================================================
// INIT
// ============================================================
// Tampilkan landing screen saat halaman dimuat
showScreen('screen-landing');
console.log('QuizLand loaded ✅ — 20 soal, 30 menit, siap digunakan!');
