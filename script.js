// script.js
// Logika JavaScript untuk interaktivitas website Valentine

// ==========================================
// 1. KONFIGURASI TANGGAL & HARI JADIAN
// ==========================================
// Silakan sesuaikan tanggal di bawah ini! Format: TAHUN, BULAN (0-11, Februari = 1), HARI, JAM, MENIT
// Contoh: 14 Februari 2024 pukul 00:00
const TANGGAL_JADIAN = new Date(2025, 9, 1,); 

// Teks Surat Cinta Rahasia
const TEKS_SURAT_CINTA = `Sayang,\n\nHari ini adalah hari kasih sayang. kakaa ingin mengambil kesempatan ini untuk mengucapkan terima kasih karena telah hadir dan menjadi bagian terindah dalam hidup kakaa.\n\nkelaa adalah alasan kakaa tersenyum setiap pagi, dan kedamaian kakaa di setiap malam. Kehadiran kelaa membawa warna baru yang membuat segalanya menjadi lebih indah.\n\nSemoga kita terus melangkah bersama melewati hari-hari indah berikutnya dengan tawa, kasih, dan kesabaran.\n\nHAPPY VALENTINE❤️ `;

// ==========================================
// 2. MUSIK & TRANSISI LANDING PAGE
// ==========================================
const bgMusic = document.getElementById("bg-music");
const heroOverlay = document.getElementById("hero-overlay");
const btnOpenGift = document.getElementById("btn-open-gift");
const musicPlayer = document.getElementById("music-player");
const vinylDisc = document.getElementById("vinyl-disc");
const btnPlayPause = document.getElementById("btn-play-pause");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");
const mainContent = document.getElementById("main-content");

// Klik tombol Buka Kejutan
btnOpenGift.addEventListener("click", () => {
  // Transisi sembunyikan Landing Page (fade out)
  heroOverlay.classList.add("hide-overlay");
  
  // Tampilkan Halaman Utama
  mainContent.classList.remove("hide-main");
  
  // Tampilkan Floating Music Player
  musicPlayer.classList.remove("hidden-player");
  
  // Putar Musik (Bypass browser autoplay policy)
  playAudio();
  
  // Mulai Hitung Mundur
  startCountdown();
});

// Fungsi memutar musik
function playAudio() {
  bgMusic.play().then(() => {
    vinylDisc.classList.add("playing");
    iconPlay.classList.add("hidden");
    iconPause.classList.remove("hidden");
    document.querySelector(".music-status").innerText = "Memutar...";
  }).catch(err => {
    console.log("Autoplay dicegah browser, menunggu interaksi pengguna.", err);
  });
}

// Fungsi jeda musik
function pauseAudio() {
  bgMusic.pause();
  vinylDisc.classList.remove("playing");
  iconPlay.classList.remove("hidden");
  iconPause.classList.add("hidden");
  document.querySelector(".music-status").innerText = "Dijeda";
}

// Klik tombol Play/Pause di floating player
btnPlayPause.addEventListener("click", () => {
  if (bgMusic.paused) {
    playAudio();
  } else {
    pauseAudio();
  }
});

// ==========================================
// 3. LOGIKA HITUNG MUNDUR (LOVE COUNTDOWN)
// ==========================================
function startCountdown() {
  function updateTimer() {
    const sekarang = new Date();
    const selisihMilidetik = sekarang - TANGGAL_JADIAN;

    if (selisihMilidetik < 0) {
      // Jika tanggal jadian diset di masa depan
      document.querySelector(".countdown-container").innerHTML = "<p>Menghitung hari menuju pertemuan pertama kita... 💖</p>";
      return;
    }

    // Perhitungan matematika untuk tahun, hari, jam, menit, detik
    const milidetikPerDetik = 1000;
    const milidetikPerMenit = milidetikPerDetik * 60;
    const milidetikPerJam = milidetikPerMenit * 60;
    const milidetikPerHari = milidetikPerJam * 24;

    const totalHari = Math.floor(selisihMilidetik / milidetikPerHari);
    const sisaJam = Math.floor((selisihMilidetik % milidetikPerHari) / milidetikPerJam);
    const sisaMenit = Math.floor((selisihMilidetik % milidetikPerJam) / milidetikPerMenit);
    const sisaDetik = Math.floor((selisihMilidetik % milidetikPerMenit) / milidetikPerDetik);

    // Tampilkan nilai ke HTML
    document.getElementById("days").innerText = formatNumber(totalHari);
    document.getElementById("hours").innerText = formatNumber(sisaJam);
    document.getElementById("minutes").innerText = formatNumber(sisaMenit);
    document.getElementById("seconds").innerText = formatNumber(sisaDetik);

    // Hitung total tahun jadian secara kasar
    const totalTahun = (totalHari / 365).toFixed(1);
    document.getElementById("total-years").innerText = totalTahun;
  }

  // Helper agar angka selalu 2 digit (misal: 05)
  function formatNumber(number) {
    return number < 10 ? "0" + number : number;
  }

  // Jalankan fungsi setiap 1 detik
  updateTimer();
  setInterval(updateTimer, 1000);
}

// ==========================================
// 4. DIGITAL ENVELOPE (WAX SEAL & TYPING EFFECT)
// ==========================================
const waxSeal = document.getElementById("wax-seal");
const envelope = document.getElementById("envelope");
const typingTextElement = document.getElementById("typing-text");
let typingStarted = false;

waxSeal.addEventListener("click", (e) => {
  // Cegah double klik
  if (envelope.classList.contains("open")) return;
  
  e.stopPropagation(); // Agar tidak men-trigger event klik envelope lain
  
  // 1. Mainkan animasi segel pecah
  waxSeal.classList.add("broken");
  
  // 2. Buka amplop setelah animasi pecah selesai
  setTimeout(() => {
    waxSeal.style.display = "none";
    envelope.classList.add("open");
    
    // 3. Mulai efek mengetik setelah surat terangkat (menunggu transisi CSS)
    setTimeout(() => {
      startTypingEffect();
    }, 800);
  }, 600);
});

// Efek Mengetik Otomatis
function startTypingEffect() {
  if (typingStarted) return;
  typingStarted = true;
  
  let index = 0;
  typingTextElement.innerHTML = ""; // Bersihkan teks awal
  
  function type() {
    if (index < TEKS_SURAT_CINTA.length) {
      const char = TEKS_SURAT_CINTA.charAt(index);
      
      // Mengubah newline \n menjadi <br> di HTML
      if (char === "\n") {
        typingTextElement.innerHTML += "<br>";
      } else {
        typingTextElement.innerHTML += char;
      }
      
      index++;
      
      // Scroll otomatis surat ke bawah jika teksnya panjang
      typingTextElement.scrollTop = typingTextElement.scrollHeight;
      
      // Kecepatan mengetik acak (40ms - 80ms) agar terasa natural
      const delay = Math.random() * (80 - 40) + 40;
      setTimeout(type, delay);
    }
  }
  
  type();
}

// ==========================================
// 5. LOVE REASONS DECK
// ==========================================
function revealReason(cardElement) {
  // Balikkan kartu (toggle class flipped)
  cardElement.classList.toggle("flipped");
}

// ==========================================
// 6. MINI GAME & TOMBOL "TIDAK" MENGHINDAR (EVASIVE BUTTON)
// ==========================================
const btnNo = document.getElementById("btn-no");
const btnYes = document.getElementById("btn-yes");
const rsvpModal = document.getElementById("rsvp-modal");
const btnCloseModal = document.getElementById("btn-close-modal");
const rsvpMessage = document.getElementById("rsvp-response-message");

// Fungsi memindahkan tombol Tidak secara acak
function moveNoButton() {
  // Tambahkan kelas evasive agar positioning berubah menjadi absolute / fixed
  if (!btnNo.classList.contains("evasive")) {
    btnNo.classList.add("evasive");
  }

  // Batasan layar agar tombol tidak lari keluar dari tampilan layar yang terlihat
  const padding = 20;
  const buttonWidth = btnNo.offsetWidth;
  const buttonHeight = btnNo.offsetHeight;
  
  // Dapatkan ukuran viewport
  const viewWidth = window.innerWidth;
  const viewHeight = window.innerHeight;
  
  // Hitung posisi acak di dalam layar
  const randomX = Math.random() * (viewWidth - buttonWidth - (padding * 2)) + padding;
  const randomY = Math.random() * (viewHeight - buttonHeight - (padding * 2)) + padding;
  
  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;
}

// Hover di desktop (Laptop)
btnNo.addEventListener("mouseenter", moveNoButton);

// Sentuhan di mobile (HP)
btnNo.addEventListener("touchstart", (e) => {
  e.preventDefault(); // Mencegah klik default
  moveNoButton();
});

// Klik tombol YA
btnYes.addEventListener("click", () => {
  // 1. Picu konfeti hati
  startConfetti();
  
  // 2. Buka Modal Status RSVP
  rsvpModal.classList.remove("hidden-modal");
  rsvpMessage.innerText = "Mengirim jawaban romantismu ke Server Cinta...";

  // 3. Kirim data ke Netlify Serverless Function
  // Jalankan fetch secara aman
  fetch("/.netlify/functions/rsvp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: "Sayangku" })
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("Gagal terhubung ke Netlify Function");
    }
    return response.json();
  })
  .then(data => {
    // Tampilkan pesan manis dari Netlify Function
    rsvpMessage.innerHTML = `${data.message}<br><br><small style="color: var(--text-light)">Diterima pada: ${data.receivedAt}</small>`;
  })
  .catch(error => {
    console.log("Koneksi Serverless Function gagal (kemungkinan berjalan lokal tanpa Netlify CLI). Fallback ke mode offline.", error);
    // Fallback lokal jika dijalankan tanpa server Netlify
    setTimeout(() => {
      rsvpMessage.innerHTML = "Yeay! Terima kasih banyak! Kamu telah memilih YA! 💖 Ini adalah momen terbaik dalam hidupku! Aku mencintaimu selamanya! 🥰";
    }, 1000);
  });
});

// Tutup Modal Pop-up
btnCloseModal.addEventListener("click", () => {
  rsvpModal.classList.add("hidden-modal");
});

// ==========================================
// 7. SISTEM PARTIKEL KONFETI HATI (HTML5 CANVAS)
// ==========================================
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let animationFrameId;
let particles = [];

// Menyesuaikan ukuran canvas ke layar penuh
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Kelas Partikel Hati
class HeartParticle {
  constructor() {
    this.x = canvas.width / 2; // Mulai dari tengah bawah (lokasi tombol jadian)
    this.y = canvas.height - 100;
    this.size = Math.random() * 15 + 10; // Ukuran hati
    this.speedX = Math.random() * 10 - 5; // Kecepatan horizontal (-5 s/d 5)
    this.speedY = Math.random() * -12 - 5; // Kecepatan vertikal ke atas (-5 s/d -17)
    this.gravity = 0.2; // Gaya gravitasi ke bawah
    this.rotation = Math.random() * Math.PI * 2; // Sudut rotasi awal
    this.rotationSpeed = Math.random() * 0.05 - 0.025; // Kecepatan rotasi
    
    // Warna gradasi pink dan merah romantis
    const colors = [
      "#ff6b8b", // Pink terang
      "#ff4757", // Merah cerah
      "#ff7f50", // Coral manis
      "#ff007f", // Deep pink
      "#e84118"  // Crimson
    ];
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.opacity = 1;
    this.decay = Math.random() * 0.015 + 0.01; // Pengurangan transparansi
  }

  // Menggambar bentuk hati pada Canvas
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    
    // Menggambar bentuk hati matematika di koordinat (0, 0)
    ctx.beginPath();
    ctx.moveTo(0, this.size / 4);
    // Lengkungan kiri atas
    ctx.quadraticCurveTo(-this.size / 2, -this.size / 2, -this.size, 0);
    // Garis tajam ke bawah
    ctx.quadraticCurveTo(-this.size, this.size / 2, 0, this.size * 1.2);
    // Garis tajam dari kanan bawah ke atas
    ctx.quadraticCurveTo(this.size, this.size / 2, this.size, 0);
    // Lengkungan kanan atas
    ctx.quadraticCurveTo(this.size / 2, -this.size / 2, 0, this.size / 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Memperbarui posisi partikel
  update() {
    this.speedY += this.gravity; // Terapkan gravitasi
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
    this.opacity -= this.decay; // Pudar secara berkala
  }
}

// Fungsi utama pemicu ledakan konfeti
function startConfetti() {
  // Hentikan animasi sebelumnya jika ada
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    particles = [];
  }
  
  // Buat 100 partikel hati
  for (let i = 0; i < 100; i++) {
    particles.push(new HeartParticle());
  }

  // Mulai loop animasi
  animateConfetti();
}

// Loop Animasi Canvas
function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Perbarui dan gambar semua partikel
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw();
    
    // Hapus partikel jika sudah transparan atau jatuh ke bawah layar
    if (p.opacity <= 0 || p.y > canvas.height + 50) {
      particles.splice(i, 1);
    }
  }

  // Lanjutkan loop jika masih ada partikel aktif
  if (particles.length > 0) {
    animationFrameId = requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Bersihkan sisa akhir
  }
}