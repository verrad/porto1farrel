document.addEventListener("DOMContentLoaded", () => {
  // 1. [LIBRARY] Inisialisasi Lucide Icons
  lucide.createIcons();

  // 2. [LIBRARY] Inisialisasi AOS (durasi pendek & animasi hanya sekali)
  AOS.init({
    duration: 550,
    easing: "ease-out-cubic",
    once: true,
    offset: 40,
  });

  // Set tahun otomatis di footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 3. [KODE BUATAN SENDIRI] Menu Hamburger Mobile
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.classList.toggle("hidden");
    });

    // Tutup menu mobile otomatis saat tautan diklik
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. [KODE BUATAN SENDIRI] Penanda Menu Aktif Saat Scroll (IntersectionObserver)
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
    { rootMargin: "-40% 0px -55% 0px" },
  );

  sections.forEach(section => observer.observe(section));

  // 5. [KODE BUATAN SENDIRI + FORMSPREE] Validasi & Pengiriman Formulir
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  function showStatus(message, isError = false) {
    formStatus.textContent = message;
    formStatus.classList.remove(
      "hidden",
      "bg-red-50",
      "text-red-700",
      "bg-emerald-50",
      "text-emerald-700",
    );
    if (isError) {
      formStatus.classList.add("bg-red-50", "text-red-700");
    } else {
      formStatus.classList.add("bg-emerald-50", "text-emerald-700");
    }
  }

  if (form) {
    form.addEventListener("submit", async e => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Validasi sisi klien
      if (!name || !email || !message) {
        showStatus("Harap lengkapi semua kolom sebelum mengirim.", true);
        return;
      }
      if (!emailPattern.test(email)) {
        showStatus("Format alamat email tidak valid.", true);
        return;
      }

      // Kirim ke Formspree via Fetch API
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
