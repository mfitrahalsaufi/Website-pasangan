
// ======================================
// WEBSITE KESEMPATAN KEDUA
// JavaScript - Fitrah & Nayara
// ======================================

const defaults = {
  sender: "Fitrah",
  partner: "Nayara",
  date: "14 Februari 2024",
  headline: "Bukan mengulang masa lalu, tapi menulis ulang masa depan bersama.",
  subtitle: "Jarak dan jeda kemarin mengajariku banyak hal. Aku tidak datang membawa janji kosong—aku datang dengan versi diriku yang lebih tenang, lebih mau mendengar, dan masih memilihmu.",
  letter: "Aku tahu perjalanan kita tidak selalu mudah.\n\nAda hal-hal yang mungkin pernah membuat kita kecewa, tetapi aku percaya setiap pengalaman bisa menjadi pelajaran.\n\nAku ingin belajar menjadi pribadi yang lebih baik, lebih sabar, dan lebih memahami.\n\nJika suatu hari kita memulai kembali, aku ingin kita menjalaninya dengan komunikasi, kejujuran, dan saling menghargai.",
  milestones: [
    { date: "14 Februari 2024", title: "Awal Cerita", description: "Hari ketika perjalanan kita dimulai." },
    { date: "Kenangan indah", title: "Senja dan Tawa", description: "Momen sederhana yang menjadi kenangan." },
    { date: "Masa pembelajaran", title: "Belajar Memahami", description: "Belajar menerima perbedaan dan memperbaiki diri." },
    { date: "Babak baru", title: "Tumbuh Lebih Dewasa", description: "Melangkah dengan komunikasi dan saling menghargai." }
  ]
};

let state = structuredClone(defaults);

// Elemen bantuan
const $ = id => document.getElementById(id);

function setText(selector, value) {
  document.querySelectorAll(`[data-bind="${selector}"]`)
    .forEach(el => el.textContent = value);
}

// ======================================
// PERSONALISASI
// ======================================

function renderPage() {
  setText("senderName", state.sender);
  setText("partnerName", state.partner);
  setText("startDate", state.date);
  setText("heroHeadline", state.headline);
  setText("heroSubtitle", state.subtitle);

  $("letter-date").textContent =
    new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  const letter = $("letter-body-content");
  letter.replaceChildren();

  state.letter.split(/\n\s*\n/).forEach(paragraph => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    letter.appendChild(p);
  });

  renderTimeline();
}

function renderTimeline() {
  const grid = $("timeline-grid");
  grid.replaceChildren();

  state.milestones.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "timeline-item";

    const number = document.createElement("span");
    number.className = "eyebrow";
    number.textContent = `MOMEN 0${index + 1}`;

    const date = document.createElement("small");
    date.textContent = item.date;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    card.append(number, date, title, description);
    grid.appendChild(card);
  });
}

function openEditor() {
  $("input-sender").value = state.sender;
  $("input-partner").value = state.partner;
  $("input-date").value = state.date;
  $("input-headline").value = state.headline;
  $("input-subtitle").value = state.subtitle;
  $("input-letter").value = state.letter;

  const container = $("milestones-inputs");
  container.replaceChildren();

  state.milestones.forEach((item, index) => {
    const group = document.createElement("div");
    group.className = "form-group";

    const label = document.createElement("label");
    label.textContent = `Momen ${index + 1}`;

    const date = document.createElement("input");
    date.className = "milestone-date";
    date.value = item.date;
    date.placeholder = "Tanggal atau waktu";

    const title = document.createElement("input");
    title.className = "milestone-title";
    title.value = item.title;
    title.placeholder = "Nama momen";

    const description = document.createElement("textarea");
    description.className = "milestone-description";
    description.value = item.description;
    description.placeholder = "Ceritakan momen ini";

    group.append(label, date, title, description);
    container.appendChild(group);
  });

  $("editor-modal").hidden = false;
}

function closeEditor() {
  $("editor-modal").hidden = true;
}

$("open-editor-btn").addEventListener("click", openEditor);
$("hero-personalize-btn").addEventListener("click", openEditor);
$("footer-editor-btn").addEventListener("click", openEditor);
$("close-editor-btn").addEventListener("click", closeEditor);

$("editor-form").addEventListener("submit", function(event) {
  event.preventDefault();

  state.sender = $("input-sender").value.trim();
  state.partner = $("input-partner").value.trim();
  state.date = $("input-date").value.trim();
  state.headline = $("input-headline").value.trim();
  state.subtitle = $("input-subtitle").value.trim();
  state.letter = $("input-letter").value;

  state.milestones = [...document.querySelectorAll(".milestone-title")]
    .map((el, index) => ({
      title: el.value,
      date: document.querySelectorAll(".milestone-date")[index].value,
      description: document.querySelectorAll(".milestone-description")[index].value
    }));

  saveState();
  renderPage();

  $("editor-status").textContent = "Perubahan berhasil disimpan!";
  closeEditor();
});

$("reset-default-btn").addEventListener("click", function() {
  state = structuredClone(defaults);
  saveState();
  renderPage();
  openEditor();
  $("editor-status").textContent = "Data kembali ke pengaturan awal.";
});

// ======================================
// SURAT TERBUKA
// ======================================

$("open-letter-btn").addEventListener("click", function() {
  $("letter-paper").hidden = false;
  $("envelope-closed").hidden = true;
});

$("close-letter-btn").addEventListener("click", function() {
  $("letter-paper").hidden = true;
  $("envelope-closed").hidden = false;
});

// ======================================
// REFLEKSI KESIAPAN
// ======================================

function updateReadiness() {
  const checks = document.querySelectorAll(".readiness-check");
  const total = [...checks].filter(check => check.checked).length;

  $("readiness-score").textContent = `${total} / 5`;
  $("readiness-fill").style.width = `${total * 20}%`;

  $("readiness-progressbar").setAttribute("aria-valuenow", total);

  const feedback = [
    "Pilih poin refleksi untuk melihat kesiapan.",
    "Kita bisa mulai dengan belajar memahami diri.",
    "Ada beberapa hal yang perlu dibicarakan.",
    "Semakin baik, terus bangun komunikasi.",
    "Hampir siap, tetap saling menghargai.",
    "Semua poin sudah dipilih. Pastikan keputusan tetap berasal dari hati yang tenang."
  ];

  $("readiness-feedback").textContent = feedback[total];
}

document.querySelectorAll(".readiness-check").forEach(check => {
  check.addEventListener("change", updateReadiness);
});

// ======================================
// KOMITMEN BARU
// ======================================

document.querySelectorAll(".commitment-card").forEach(card => {
  card.addEventListener("click", function() {
    this.classList.toggle("active");

    const status = this.querySelector(".commitment-status");

    status.textContent = this.classList.contains("active")
      ? "✓ Komitmen disepakati"
      : "Ketuk untuk sepakat";
  });
});

// ======================================
// PILIHAN JAWABAN
// ======================================

let selectedChoice = "";
let selectedDate = "";

const messages = {
  yes: {
    heading: "Terima kasih atas jawabanmu!",
    message: "Mari jalani babak baru dengan saling menghargai, berkomunikasi, dan bertumbuh bersama."
  },
  talk: {
    heading: "Tidak apa-apa, mari berbicara.",
    message: "Kita bisa membicarakan semuanya dengan tenang tanpa harus terburu-buru mengambil keputusan."
  },
  time: {
    heading: "Aku menghargai waktumu.",
    message: "Ambillah waktu yang kamu perlukan. Keputusanmu harus datang dari hati yang nyaman, tanpa tekanan."
  }
};

document.querySelectorAll("[data-choice]").forEach(button => {
  button.addEventListener("click", function() {
    selectedChoice = this.dataset.choice;

    $("response-panel").hidden = false;
    $("response-heading").textContent = messages[selectedChoice].heading;
    $("response-message").textContent = messages[selectedChoice].message;

    $("date-planner").hidden = selectedChoice !== "yes";

    $("response-panel").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
});

// Pilihan agenda
document.querySelectorAll("[data-date]").forEach(button => {
  button.addEventListener("click", function() {
    selectedDate = this.dataset.date;

    document.querySelectorAll("[data-date]").forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");
  });
});

function makeReply() {
  const choice = messages[selectedChoice]?.heading || "";
  const note = $("partner-reply-note").value.trim();

  return [
    `Jawaban untuk ${state.sender} dari ${state.partner}`,
    choice,
    selectedDate ? `Agenda: ${selectedDate}` : "",
    note ? `Pesan: ${note}` : ""
  ].filter(Boolean).join("\n");
}

$("copy-reply-btn").addEventListener("click", async function() {
  try {
    await navigator.clipboard.writeText(makeReply());
    $("copy-toast").textContent = "Pesan berhasil disalin!";
  } catch {
    $("copy-toast").textContent = "Tidak dapat menyalin otomatis. Silakan salin pesan secara manual.";
  }
});

$("wa-reply-btn").addEventListener("click", function(event) {
  event.preventDefault();

  const url = "https://wa.me/?text=" + encodeURIComponent(makeReply());
  window.open(url, "_blank", "noopener,noreferrer");
});

// ======================================
// MENU MOBILE
// ======================================

$("nav-toggle").addEventListener("click", function() {
  const menu = $("nav-menu");
  const opened = menu.classList.toggle("open");

  this.setAttribute("aria-expanded", opened);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", function() {
    $("nav-menu").classList.remove("open");
    $("nav-toggle").setAttribute("aria-expanded", "false");
  });
});

// ======================================
// MUSIK LEMBUT SEDERHANA
// ======================================

let audioContext = null;
let musicTimer = null;
let musicIndex = 0;

const melody = [261.63, 329.63, 392.00, 329.63, 293.66, 349.23];

function playNote() {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = melody[musicIndex % melody.length];

  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.045, audioContext.currentTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.65);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.7);

  musicIndex++;
}

$("music-toggle").addEventListener("click", async function() {
  if (!audioContext) {
    const AudioClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioClass) {
      alert("Browser kamu belum mendukung fitur musik.");
      return;
    }

    audioContext = new AudioClass();
  }

  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }

  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
    this.setAttribute("aria-pressed", "false");
    this.querySelector(".music-label").textContent = "Musik";
  } else {
    playNote();
    musicTimer = setInterval(playNote, 750);
    this.setAttribute("aria-pressed", "true");
    this.querySelector(".music-label").textContent = "Matikan Musik";
  }
});

// ======================================
// SIMPAN DAN BAGIKAN PERSONALISASI
// ======================================

function saveState() {
  try {
    localStorage.setItem("kesempatanKedua", JSON.stringify(state));
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
  }
}

function loadState() {
  try {
    const saved = localStorage.getItem("kesempatanKedua");

    if (saved) {
      state = {
        ...defaults,
        ...JSON.parse(saved)
      };
    }

    const params = new URLSearchParams(window.location.search);
    const sharedData = params.get("data");

    if (sharedData) {
      const shared = JSON.parse(sharedData);
      state = { ...defaults, ...shared };
    }
  } catch (error) {
    console.error("Data personalisasi tidak dapat dibaca:", error);
  }
}

async function copyPersonalLink() {
  const url = new URL(window.location.href);
  url.searchParams.set("data", JSON.stringify(state));

  try {
    await navigator.clipboard.writeText(url.toString());
    alert("Link personal berhasil disalin!");
  } catch {
    prompt("Salin link personal berikut:", url.toString());
  }
}

$("share-link-btn").addEventListener("click", copyPersonalLink);
$("copy-share-url-btn").addEventListener("click", copyPersonalLink);

// ======================================
// MULAI WEBSITE
// ======================================

loadState();
renderPage();
updateReadiness();
