document.addEventListener("DOMContentLoaded", () => {
  initGuestName();
  applyConfig();
  initEnvelopeOpening();
  initCountdown();
  initCopyButtons();
  initRSVP();
  initGalleryLightbox();
  initScrollReveal();
});

// 1. Baca nama tamu dari URL ?to=Nama+Tamu
function initGuestName() {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("kepada");
  if (guest) {
    const cleanName = guest.replace(/\+/g, " ");
    document.getElementById("guest-name").textContent = cleanName;
    const rsvpInput = document.getElementById("rsvp-name");
    if (rsvpInput) rsvpInput.value = cleanName;
  }
}

// 2. Terapkan data dari js/config.js
function applyConfig() {
  if (typeof WEDDING_CONFIG === "undefined") return;
  const c = WEDDING_CONFIG;

  document.getElementById("cover-couple-names").textContent = c.coupleShort;
  document.getElementById("hero-couple-names").textContent = c.coupleShort;
  document.getElementById("footer-names").textContent = c.coupleShort;
  document.getElementById("wax-monogram").textContent = c.monogram;
  document.getElementById("cover-date").textContent = c.displayDate;
  document.getElementById("hero-day").textContent = c.dayLabel;
  document.getElementById("hero-date-num").textContent = c.dateNum;
  document.getElementById("hero-month-year").textContent = c.monthYear;

  // Google Calendar Link
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(c.calendar.title)}&dates=${c.calendar.startUTC}/${c.calendar.endUTC}&details=${encodeURIComponent(c.calendar.details)}&location=${encodeURIComponent(c.calendar.location)}`;
  document.getElementById("save-calendar-btn").href = calUrl;

  // Foto opsional
  if (c.photos.hero) applyBgPhoto("hero-photo", c.photos.hero);
  if (c.photos.bride) applyBgPhoto("bride-photo", c.photos.bride);
  if (c.photos.groom) applyBgPhoto("groom-photo", c.photos.groom);

  // Audio opsional
  if (c.musicUrl) {
    const audio = document.getElementById("bg-music");
    audio.src = c.musicUrl;
  }
}

function applyBgPhoto(elementId, url) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.style.backgroundImage = `url('${url}')`;
  el.innerHTML = "";
}

// 3. Animasi Buka Segel Lilin & Amplop
function initEnvelopeOpening() {
  const cover = document.getElementById("envelope-cover");
  const btn = document.getElementById("open-invitation-btn");
  const main = document.getElementById("main-content");
  const bottomNav = document.getElementById("bottom-nav");
  const musicBtn = document.getElementById("music-toggle");
  const audio = document.getElementById("bg-music");

  btn.addEventListener("click", () => {
    cover.classList.add("opening");

    setTimeout(() => {
      cover.classList.add("opened");
      document.body.classList.remove("locked");
      main.setAttribute("aria-hidden", "false");
      bottomNav.classList.remove("hidden");
      musicBtn.classList.remove("hidden");

      if (audio && audio.src) {
        audio.play().then(() => {
          musicBtn.classList.add("playing");
        }).catch(() => {});
      }
    }, 420);
  });

  musicBtn.addEventListener("click", () => {
    if (!audio || !audio.src) {
      showToast("Tambahkan file MP3 di js/config.js untuk memutar musik.");
      return;
    }
    if (audio.paused) {
      audio.play();
      musicBtn.classList.add("playing");
    } else {
      audio.pause();
      musicBtn.classList.remove("playing");
    }
  });
}

// 4. Countdown Real-time
function initCountdown() {
  const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();

  function update() {
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cd-minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("cd-seconds").textContent = String(seconds).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

// 5. Salin Rekening & Alamat
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.dataset.copy;
      navigator.clipboard.writeText(text).then(() => {
        showToast("Berhasil disalin ke clipboard!");
      }).catch(() => {
        showToast("Salin manual: " + text);
      });
    });
  });
}

// 6. RSVP & Buku Tamu (tersimpan di localStorage browser)
function initRSVP() {
  const STORAGE_KEY = "silk_seal_wishes_v1";
  const defaultWishes = [
    {
      name: "Nadia & Raka",
      status: "Hadir",
      message: "Selamat menempuh hidup baru Alya & Dimas! Semoga menjadi keluarga sakinah, mawaddah, warahmah."
    },
    {
      name: "Budi Santoso",
      status: "Hadir",
      message: "Turut berbahagia atas pernikahan kalian berdua. Lancar sampai hari H!"
    }
  ];

  const listEl = document.getElementById("wishes-list");
  const form = document.getElementById("rsvp-form");

  function getWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) && saved.length ? saved : defaultWishes;
    } catch {
      return defaultWishes;
    }
  }

  function renderWishes() {
    const wishes = getWishes();
    listEl.innerHTML = wishes.map((w) => `
      <div class="wish-item">
        <div class="wish-header">
          <span class="wish-name">${escapeHtml(w.name)}</span>
          <span class="wish-badge">${escapeHtml(w.status)}</span>
        </div>
        <p class="wish-text">${escapeHtml(w.message)}</p>
      </div>
    `).join("");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvp-name").value.trim();
    const status = document.getElementById("rsvp-status").value;
    const message = document.getElementById("rsvp-message").value.trim();

    if (!name || !message) return;

    const wishes = getWishes();
    wishes.unshift({ name, status, message });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    renderWishes();
    form.reset();
    showToast("Terima kasih atas ucapan & konfirmasinya!");
  });

  renderWishes();
}

// 7. Galeri Lightbox
function initGalleryLightbox() {
  const lightbox = document.getElementById("lightbox");
  const body = document.getElementById("lightbox-body");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      body.innerHTML = item.innerHTML;
      caption.textContent = item.dataset.caption || "";
      lightbox.classList.remove("hidden");
    });
  });

  closeBtn.addEventListener("click", () => lightbox.classList.add("hidden"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });
}

// 8. Animasi Scroll Reveal
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}
