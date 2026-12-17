(function () {
  const WHATSAPP_NUMBER = "5555996801136";

  const topHeader = document.getElementById("top-header");
  if (topHeader) {
    window.addEventListener("scroll", function () {
      topHeader.classList.toggle("is-scrolled", window.scrollY > 40);
    }, { passive: true });
  }

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = mainNav ? mainNav.querySelectorAll("a") : [];

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Grain quick-quote buttons
  const quoteButtons = document.querySelectorAll(".quote-grain-btn");
  const grainSelect = document.getElementById("grain-select");
  const quoteSection = document.getElementById("cotacao");
  const nameInput = document.getElementById("client-name");

  quoteButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedGrain = button.getAttribute("data-grain");
      if (grainSelect && selectedGrain) {
        grainSelect.value = selectedGrain;
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: "smooth" });
      }
      if (nameInput) {
        setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 400);
      }
    });
  });

  // Video cards: single active playback
  const videoCards = document.querySelectorAll(".video-card");
  videoCards.forEach(function (card) {
    const video = card.querySelector(".load-video");
    const playBtn = card.querySelector(".video-play-btn");
    if (!video || !playBtn) return;

    playBtn.addEventListener("click", function () {
      videoCards.forEach(function (otherCard) {
        if (otherCard !== card) {
          const otherVideo = otherCard.querySelector(".load-video");
          if (otherVideo && !otherVideo.paused) {
            otherVideo.pause();
          }
        }
      });

      video.controls = true;
      video.play();
    });

    video.addEventListener("play", function () {
      card.classList.add("is-playing");
      video.controls = true;
    });

    video.addEventListener("pause", function () {
      card.classList.remove("is-playing");
    });

    video.addEventListener("ended", function () {
      card.classList.remove("is-playing");
      video.controls = false;
    });
  });

  // WhatsApp Quote Form
  const form = document.getElementById("agro-quote-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const grain = document.getElementById("grain-select").value.trim().slice(0, 80);
      const format = document.getElementById("format-select").value.trim().slice(0, 60);
      const name = document.getElementById("client-name").value.trim().slice(0, 100);
      const destination = document.getElementById("destination").value.trim().slice(0, 80);
      const notes = document.getElementById("notes").value.trim().slice(0, 500);

      const lines = [
        "Olá Fabio! Vim pelo site e gostaria de solicitar uma *cotação de grãos*.",
        "",
        "*Grão:* " + grain,
        "*Modalidade:* " + format,
        "*Cliente/Granja:* " + name,
        "*Destino:* " + destination
      ];

      if (notes) {
        lines.push("*Observações:* " + notes);
      }

      const encodedText = encodeURIComponent(lines.join("\n"));
      const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodedText;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
