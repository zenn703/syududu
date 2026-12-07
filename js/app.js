/**
 * app.js — Logika utama: login, language switcher, auth guard
 * Yayaa Login Web | Vanilla JavaScript (no framework)
 */

"use strict";

/* =============================================
   1. Data Terjemahan (Multi-language)
   ============================================= */
const translations = {
  id: {
    pageTitle:           "Login - Yayaa",
    welcomeTitle:        "Welcome Yayaaa Kesayangannya Zenn 💕",
    welcomeSubtitle:     "Senang kamu hadir~ masuk dulu ya 🌸",
    usernameLabel:       "Username",
    usernamePlaceholder: "Masukkan username",
    passwordLabel:       "Password",
    passwordPlaceholder: "Masukkan password",
    loginBtn:            "Masuk",
    emptyFields:         "⚠️ Mohon isi username dan password dulu ya~",
    invalidCredentials:  "❌ Username atau password salah. Coba lagi!",
    footerText:          "Dibuat dengan",
    footerFor:           "untuk Yayaa",
    // Dashboard
    dashGreeting:        "Selamat Datangggg Yayaaaa 🩷❤️💕",
    dashSub:             "ulululu kesayangannya Zenn 🌸",
    dashCard1Title:      "Pesan Spesial",
    dashCard1Desc:       "Kamu adalah yang paling spesial buat Zenn 💖",
    dashCard2Title:      "Selamat Datang!",
    dashCard2Desc:       "Semoga harimu selalu seindah bunga sakura 🌸",
    dashCard3Title:      "Bonuss :p",
    dashCard3Desc:       "Terus bersinar ya, Yayaaa~ ✨💕",
    logoutBtn:           "Keluar",
  },
  en: {
    pageTitle:           "Login - Yayaa",
    welcomeTitle:        "Welcome Yayaaa Kesayangannya Zenn 💕",
    welcomeSubtitle:     "So glad you're here~ please log in 🌸",
    usernameLabel:       "Username",
    usernamePlaceholder: "Enter your username",
    passwordLabel:       "Password",
    passwordPlaceholder: "Enter your password",
    loginBtn:            "Login",
    emptyFields:         "⚠️ Please fill in your username and password~",
    invalidCredentials:  "❌ Incorrect username or password. Try again!",
    footerText:          "Made with",
    footerFor:           "for Yayaa",
    // Dashboard
    dashGreeting:        "Selamat Datangggg Yayaaaa 🩷❤️💕",
    dashSub:             "ulululu kesayangannya Zenn 🌸",
    dashCard1Title:      "Special Message",
    dashCard1Desc:       "You are the most special person for Zenn 💖",
    dashCard2Title:      "Welcome!",
    dashCard2Desc:       "May your day always be as beautiful as sakura 🌸",
    dashCard3Title:      "Bonuss :p",
    dashCard3Desc:       "Keep shining, Yayaaa~ ✨💕",
    logoutBtn:           "Logout",
  }
};

/* =============================================
   2. Kredensial Valid
   ============================================= */
const VALID_CREDENTIALS = {
  username: "yayaa",
  password: "yayaa imut321"
};

/* =============================================
   3. State Bahasa
   ============================================= */
let currentLang = "id";

function detectLanguage() {
  const saved = localStorage.getItem("lang");
  if (saved && translations[saved]) return saved;
  const browserLang = (navigator.language || "id").toLowerCase();
  if (browserLang.startsWith("id") || browserLang.startsWith("in")) return "id";
  return "en";
}

/* =============================================
   4. Language Switcher
   ============================================= */
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem("lang", lang);

  const dict = translations[lang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  if (dict.pageTitle) document.title = dict.pageTitle;
  document.documentElement.lang = lang;
  updateActiveLangBtn(lang);

  const errorEl = document.getElementById("errorMsg");
  if (errorEl && errorEl._errorKey) showError(errorEl._errorKey);
}

function updateActiveLangBtn(lang) {
  const btnID = document.getElementById("btnID");
  const btnEN = document.getElementById("btnEN");
  if (btnID) btnID.classList.toggle("active", lang === "id");
  if (btnEN) btnEN.classList.toggle("active", lang === "en");
}

/* =============================================
   5. Pesan Error
   ============================================= */
function showError(key) {
  const el = document.getElementById("errorMsg");
  if (!el) return;
  el.textContent = translations[currentLang][key] || "";
  el._errorKey = key;
  el.classList.add("visible");
}

function clearError() {
  const el = document.getElementById("errorMsg");
  if (!el) return;
  el.textContent = "";
  el._errorKey = null;
  el.classList.remove("visible");
}

/* =============================================
   6. Login Handler
   ============================================= */
function handleLogin(e) {
  e.preventDefault();
  clearError();

  const usernameEl = document.getElementById("username");
  const passwordEl = document.getElementById("password");
  const username = usernameEl ? usernameEl.value.trim() : "";
  const password = passwordEl ? passwordEl.value : "";

  if (usernameEl) usernameEl.classList.remove("error-input");
  if (passwordEl) passwordEl.classList.remove("error-input");

  if (!username || !password) {
    if (!username && usernameEl) usernameEl.classList.add("error-input");
    if (!password && passwordEl) passwordEl.classList.add("error-input");
    showError("emptyFields");
    return;
  }

  if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
    sessionStorage.setItem("authenticated", "true");
    const isInHtmlFolder = window.location.pathname.includes("/html/");
    window.location.href = isInHtmlFolder ? "dashboard.html" : "html/dashboard.html";
  } else {
    if (usernameEl) usernameEl.classList.add("error-input");
    if (passwordEl) passwordEl.classList.add("error-input");
    showError("invalidCredentials");
  }
}

/* =============================================
   7. Toggle Show/Hide Password
   ============================================= */
function initTogglePassword() {
  const toggleBtn = document.getElementById("togglePw");
  const passwordInput = document.getElementById("password");
  if (!toggleBtn || !passwordInput) return;

  toggleBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleBtn.textContent = isHidden ? "🙈" : "👁️";
  });
}

/* =============================================
   8. Logout
   ============================================= */
function initLogout() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;
  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("authenticated");
    window.location.href = "login.html";
  });
}

/* =============================================
   9. Inisialisasi Halaman Login
   ============================================= */
document.addEventListener("DOMContentLoaded", () => {
  const lang = detectLanguage();
  setLanguage(lang);

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
    loginForm.querySelectorAll(".input-field").forEach(input => {
      input.addEventListener("input", () => {
        input.classList.remove("error-input");
        clearError();
      });
    });
    initTogglePassword();
  }

  initLogout();
});

/* =============================================
   10. Modal Pesan Spesial
   ============================================= */
function initSpecialMessageModal() {
  const card    = document.getElementById("specialMsgCard");
  const modal   = document.getElementById("specialMsgModal");
  const btnX    = document.getElementById("modalClose");
  const btnDone = document.getElementById("modalBtnClose");

  if (!card || !modal) return;

  function openModal() {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => { if (btnX) btnX.focus(); }, 100);
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    card.focus();
  }

  card.addEventListener("click", openModal);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(); }
  });

  if (btnX)    btnX.addEventListener("click", closeModal);
  if (btnDone) btnDone.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

document.addEventListener("DOMContentLoaded", initSpecialMessageModal);

/* =============================================
   11. Modal Bonus Galeri Foto + Lightbox (Dinamis)
   ============================================= */

let photoList = [];
let currentPhotoIndex = 0;

/** Bangun gallery-grid dari array photoList */
function buildGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const total = photoList.length;
  photoList.forEach((photo, i) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.innerHTML =
      '<img src="' + photo.src + '" alt="Yayaa foto ' + (i+1) + '" loading="lazy" />' +
      '<div class="gallery-overlay"><span>🔍</span></div>';
    item.addEventListener("click", () => openLightbox(i));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
    });
    grid.appendChild(item);
  });
}

/** Muat foto dari photos.json */
function loadPhotos() {
  fetch("../assets/photos/photos.json")
    .then(r => r.json())
    .then(files => {
      const total = files.length;
      photoList = files.map((name, i) => ({
        src: "../assets/photos/" + name,
        caption: "Yayaaa 💕 (" + (i + 1) + "/" + total + ")"
      }));
      buildGallery();
    })
    .catch(() => {
      // Fallback: coba foto1, foto2, dst sampai tidak ada
      tryLoadSequential(1);
    });
}

/** Fallback: detect foto secara urut */
function tryLoadSequential(index) {
  const extensions = ["jpeg", "jpg", "png", "webp"];

  function tryExt(extIdx) {
    if (extIdx >= extensions.length) return; // semua ext gagal = stop
    const src = "../assets/photos/foto" + index + "." + extensions[extIdx];
    const img = new Image();
    img.onload = () => {
      photoList.push({ src, caption: "Yayaaa 💕 (" + index + ")" });
      buildGallery();
      tryLoadSequential(index + 1);
    };
    img.onerror = () => tryExt(extIdx + 1);
    img.src = src;
  }
  tryExt(0);
}

/* --- Modal Bonus --- */
function initBonusModal() {
  const card    = document.getElementById("bonusCard");
  const modal   = document.getElementById("bonusModal");
  const btnX    = document.getElementById("bonusModalClose");
  const btnDone = document.getElementById("bonusModalBtnClose");

  if (!card || !modal) return;

  function openBonusModal() {
    if (photoList.length === 0) loadPhotos();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => { if (btnX) btnX.focus(); }, 100);
  }

  function closeBonusModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    card.focus();
  }

  card.addEventListener("click", openBonusModal);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBonusModal(); }
  });

  if (btnX)    btnX.addEventListener("click", closeBonusModal);
  if (btnDone) btnDone.addEventListener("click", closeBonusModal);

  modal.addEventListener("click", (e) => { if (e.target === modal) closeBonusModal(); });

  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("lightbox");
    if (e.key === "Escape"
      && modal.classList.contains("open")
      && lightbox && !lightbox.classList.contains("open")) {
      closeBonusModal();
    }
  });
}

/* --- Lightbox --- */
function openLightbox(index) {
  const lightbox = document.getElementById("lightbox");
  const img      = document.getElementById("lightboxImg");
  const caption  = document.getElementById("lightboxCaption");
  if (!lightbox || !img || !photoList.length) return;

  currentPhotoIndex = index;
  img.src = photoList[index].src;
  img.alt = photoList[index].caption;
  if (caption) caption.textContent = photoList[index].caption;

  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

function showPhoto(direction) {
  if (!photoList.length) return;
  currentPhotoIndex = (currentPhotoIndex + direction + photoList.length) % photoList.length;
  const img     = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  if (!img) return;
  img.style.opacity = "0";
  img.style.transform = "scale(0.92)";
  setTimeout(() => {
    img.src = photoList[currentPhotoIndex].src;
    img.alt = photoList[currentPhotoIndex].caption;
    if (caption) caption.textContent = photoList[currentPhotoIndex].caption;
    img.style.opacity = "1";
    img.style.transform = "scale(1)";
  }, 180);
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const btnClose = document.getElementById("lightboxClose");
  const btnPrev  = document.getElementById("lightboxPrev");
  const btnNext  = document.getElementById("lightboxNext");
  const img      = document.getElementById("lightboxImg");

  if (!lightbox) return;
  if (img) img.style.transition = "opacity 0.18s ease, transform 0.18s ease";

  if (btnClose) btnClose.addEventListener("click", closeLightbox);
  if (btnPrev)  btnPrev.addEventListener("click", () => showPhoto(-1));
  if (btnNext)  btnNext.addEventListener("click", () => showPhoto(1));

  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape")     closeLightbox();
    if (e.key === "ArrowLeft")  showPhoto(-1);
    if (e.key === "ArrowRight") showPhoto(1);
  });

  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) showPhoto(diff > 0 ? 1 : -1);
  });
}

// Init galeri + lightbox saat DOM siap
document.addEventListener("DOMContentLoaded", () => {
  loadPhotos();
  initBonusModal();
  initLightbox();
});

/* =============================================
   12. Modal Pesan dari Zenn (card ke-2)
   ============================================= */
function initZenMessageModal() {
  const card    = document.getElementById("zenMsgCard");
  const modal   = document.getElementById("zenMsgModal");
  const btnX    = document.getElementById("zenModalClose");
  const btnDone = document.getElementById("zenModalBtnClose");

  if (!card || !modal) return;

  function openModal() {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => { if (btnX) btnX.focus(); }, 100);
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    card.focus();
  }

  card.addEventListener("click", openModal);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(); }
  });

  if (btnX)    btnX.addEventListener("click", closeModal);
  if (btnDone) btnDone.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

document.addEventListener("DOMContentLoaded", initZenMessageModal);
