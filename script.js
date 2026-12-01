document.addEventListener("DOMContentLoaded", () => {
  // 1. Inisialisasi Lucide Icons & AOS
  lucide.createIcons();
  AOS.init({
    duration: 550,
    easing: "ease-out-cubic",
    once: true,
    offset: 40,
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Canvas Starfield (Bintang Galaksi Berkelip Halus)
  initStarfield();

  // 3. Scroll Progress Bar, Shadow Header, & Back-to-Top
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("main-header");
  const backToTop = document.getElementById("back-to-top");

  function handleScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) progressBar.style.width = `${progress}%`;

    if (header) {
      header.classList.toggle("shadow-lg", scrollTop > 20);
      header.classList.toggle("shadow-black/30", scrollTop > 20);
    }

    if (backToTop) {
      const showBtn = scrollTop > 420;
      backToTop.classList.toggle("opacity-0", !showBtn);
      backToTop.classList.toggle("pointer-events-none", !showBtn);
      backToTop.classList.toggle("translate-y-3", !showBtn);
    }
  }

  window.addEventListener("scroll", handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. Menu Hamburger Mobile (Transisi Halus)
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.classList.toggle("is-open");
    });

    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 5. Penanda Menu Aktif Saat Scroll (IntersectionObserver)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${id}`,
            );
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );

  sections.forEach(section => observer.observe(section));

  // 6. Efek Spotlight Mengikuti Kursor pada Kartu
  document.querySelectorAll(".spotlight-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 7. Simulasi Ping API di Kartu Terminal Hero
  const pingBtn = document.getElementById("ping-api-btn");
  const pingText = document.getElementById("ping-api-text");
  if (pingBtn && pingText) {
    pingBtn.addEventListener("click", () => {
      pingText.textContent = "pinging...";
      setTimeout(() => {
        const ms = Math.floor(Math.random() * 14) + 9;
        pingText.textContent = `200 OK · ${ms}ms`;
      }, 220);
    });
  }

  // 8. Filter Kategori Proyek
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => {
        b.classList.remove("active");
        b.classList.add("bg-white/5", "text-muted");
      });
      btn.classList.add("active");
      btn.classList.remove("bg-white/5", "text-muted");

      projectCards.forEach(card => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
        if (match) card.classList.add("aos-animate");
      });
    });
  });

  // 9. Modal Studi Kasus Proyek
  const PROJECTS_DATA = {
    kasir: {
      role: "Full-Stack Developer",
      title: "Sistem Kasir & Stok UMKM",
      challenge:
        "Pencatatan penjualan dan stok barang masih manual sehingga pemilik toko sering terlambat menyadari stok menipis dan selisih kas.",
      solution:
        "Membangun REST API dengan FastAPI & PostgreSQL dengan transaksi atomik untuk pemotongan stok otomatis serta antarmuka kasir responsif.",
      impact:
        "Mempercepat proses rekap harian hingga 70% dan menghilangkan selisih stok.",
      stack: [
        { label: "Python", cls: "tag-blue" },
        { label: "FastAPI", cls: "tag-green" },
        { label: "PostgreSQL", cls: "tag-purple" },
        { label: "Tailwind CSS", cls: "tag-blue" },
      ],
    },
    monitor: {
      role: "Backend Engineer",
      title: "Price Monitor & Notifikasi API",
      challenge:
        "Memantau perubahan harga ratusan produk kompetitor secara berkala tanpa membebani server atau mengirim notifikasi duplikat.",
      solution:
        "Merancang worker terjadwal dengan caching Redis untuk membandingkan selisih harga sebelum mendorong alert via Webhook Telegram & Discord.",
      impact:
        "Notifikasi perubahan harga terkirim dalam hitungan detik dengan duplikasi 0%.",
      stack: [
        { label: "FastAPI", cls: "tag-green" },
        { label: "Redis", cls: "tag-purple" },
        { label: "Docker", cls: "tag-blue" },
        { label: "Webhook", cls: "tag-green" },
      ],
    },
    studio: {
      role: "Frontend Developer",
      title: "Landing Page Studio Kreatif",
      challenge:
        "Menampilkan banyak aset visual agensi tanpa mengorbankan kecepatan muat halaman di perangkat mobile.",
      solution:
        "Mengoptimasi lazy-loading gambar, meminimalkan bundle CSS/JS, dan menerapkan struktur heading serta metadata SEO yang bersih.",
      impact:
        "Meraih skor Lighthouse 99+ untuk Performance, Accessibility, dan SEO.",
      stack: [
        { label: "HTML5", cls: "tag-blue" },
        { label: "Tailwind CSS", cls: "tag-purple" },
        { label: "JavaScript", cls: "tag-green" },
      ],
    },
    keuangan: {
      role: "UI/UX & Frontend",
      title: "Dasbor Ringkasan Keuangan",
      challenge:
        "Pengguna kesulitan membaca pola pengeluaran bulanan dari tabel transaksi mentah yang panjang.",
      solution:
        "Menyajikan visualisasi grafik kategori pengeluaran yang interaktif lengkap dengan filter tanggal dan ekspor langsung ke CSV.",
      impact:
        "Meningkatkan keterbacaan laporan bulanan dan efisiensi pencatatan pribadi.",
      stack: [
        { label: "JavaScript", cls: "tag-blue" },
        { label: "Chart.js", cls: "tag-purple" },
        { label: "REST API", cls: "tag-green" },
      ],
    },
  };

  const modal = document.getElementById("project-modal");
  const modalPanel = document.getElementById("modal-panel");
  const closeModalBtn = document.getElementById("close-modal-btn");

  function openModal(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modal || !modalPanel) return;

    document.getElementById("modal-role").textContent = data.role;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-challenge").textContent = data.challenge;
    document.getElementById("modal-solution").textContent = data.solution;
    document.getElementById("modal-impact").textContent = data.impact;

    const stackContainer = document.getElementById("modal-stack");
    stackContainer.innerHTML = "";
    data.stack.forEach(item => {
      const span = document.createElement("span");
      span.className = `tech-tag ${item.cls}`;
      span.textContent = item.label;
      stackContainer.appendChild(span);
    });

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    requestAnimationFrame(() => {
      modalPanel.classList.remove("scale-95", "opacity-0");
    });
  }

  function closeModal() {
    if (!modal || !modalPanel) return;
    modalPanel.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }, 180);
  }

  document.querySelectorAll(".open-modal-btn").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.projectId));
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  // 10. Salin Email ke Clipboard
  const copyBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text");
  if (copyBtn && emailText && navigator.clipboard) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        const original = copyBtn.textContent;
        copyBtn.textContent = "Tersalin!";
        copyBtn.classList.add("text-emerald-300", "border-aurora/50");
        setTimeout(() => {
          copyBtn.textContent = original;
          copyBtn.classList.remove("text-emerald-300", "border-aurora/50");
        }, 1800);
      } catch {
        copyBtn.textContent = "Gagal menyalin";
      }
    });
  }

  // 11. Validasi & Pengiriman Formulir Kontak (Formspree)
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  function showStatus(message, isError = false) {
    formStatus.textContent = message;
    formStatus.classList.remove(
      "hidden",
      "bg-red-500/15",
      "text-red-300",
      "border",
      "border-red-500/30",
      "bg-emerald-500/15",
      "text-emerald-300",
      "border-emerald-500/30",
    );
    if (isError) {
      formStatus.classList.add(
        "bg-red-500/15",
        "text-red-300",
        "border",
        "border-red-500/30",
      );
    } else {
      formStatus.classList.add(
        "bg-emerald-500/15",
        "text-emerald-300",
        "border",
        "border-emerald-500/30",
      );
    }
  }

  if (form) {
    form.addEventListener("submit", async e => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        showStatus("Harap lengkapi semua kolom sebelum mengirim.", true);
        return;
      }
      if (!emailPattern.test(email)) {
        showStatus("Format alamat email tidak valid.", true);
        return;
      }

      submitBtn.disabled = true;
      submitBtn.classList.add("opacity-70", "cursor-not-allowed");

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          showStatus("Terima kasih! Pesan Anda berhasil dikirim.");
          form.reset();
        } else {
          showStatus("Gagal mengirim pesan. Silakan coba lagi nanti.", true);
        }
      } catch {
        showStatus("Terjadi gangguan jaringan. Periksa koneksi Anda.", true);
      } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove("opacity-70", "cursor-not-allowed");
      }
    });
  }
});

// Fungsi Latar Belakang Bintang Galaksi (Ringan & Responsif)
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const colors = ["#F8FAFC", "#38BDF8", "#A78BFA", "#34D399"];
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(
      110,
      Math.floor((canvas.width * canvas.height) / 14000),
    );
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.6 + 0.2,
      speed: (Math.random() * 0.015 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      if (!reduceMotion) {
        s.alpha += s.speed;
        if (s.alpha >= 0.85 || s.alpha <= 0.15) s.speed *= -1;
      }
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}
