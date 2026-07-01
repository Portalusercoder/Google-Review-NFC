(function () {
  const params = new URLSearchParams(window.location.search);
  const config = { ...window.REVIEW_CONFIG };

  if (params.get("name")) config.businessName = params.get("name");
  if (params.get("image")) config.heroImage = params.get("image");
  if (params.get("google")) config.googleReviewUrl = params.get("google");
  if (params.get("threshold")) {
    config.googleRedirectThreshold = parseInt(params.get("threshold"), 10);
  }
  if (params.get("logo")) config.splash = { ...config.splash, logo: params.get("logo") };
  if (params.get("instagram")) config.instagramUrl = params.get("instagram");

  const theme = config.theme || {};
  const splash = config.splash || {};
  const root = document.documentElement;
  if (theme.headerBg) root.style.setProperty("--header-bg", theme.headerBg);
  if (theme.accent) root.style.setProperty("--accent", theme.accent);
  if (theme.accentHover) root.style.setProperty("--accent-hover", theme.accentHover);
  if (theme.buttonBg) root.style.setProperty("--button-bg", theme.buttonBg);
  if (theme.buttonHover) root.style.setProperty("--button-hover", theme.buttonHover);
  if (theme.starActive) root.style.setProperty("--star-active", theme.starActive);
  if (theme.starInactive) root.style.setProperty("--star-inactive", theme.starInactive);
  if (theme.infoCardBg) root.style.setProperty("--info-card-bg", theme.infoCardBg);
  if (theme.headerBg) root.style.setProperty("--page-bg", theme.headerBg);
  if (splash.brandColor) root.style.setProperty("--splash-color", splash.brandColor);

  initSplash(splash);

  const businessName = config.businessName;
  document.title = `Review ${businessName}`;
  document.getElementById("businessName").textContent = businessName;
  document.getElementById("businessSubtitle").textContent =
    `Tell us how was your experience at ${businessName}`;

  const heroImg = document.getElementById("heroImage");
  heroImg.src = config.heroImage;
  heroImg.alt = businessName;

  const instagramLink = document.getElementById("instagramLink");
  const instagramHandle = document.getElementById("instagramHandle");
  if (config.instagramUrl && instagramLink) {
    instagramLink.href = config.instagramUrl;
    if (instagramHandle) {
      instagramHandle.textContent = config.instagramHandle || config.instagramUrl.replace(/\/$/, "").split("/").pop();
    }
  } else if (instagramLink) {
    instagramLink.hidden = true;
  }

  let selectedRating = 0;

  const stars = document.querySelectorAll(".star");
  const submitBtn = document.getElementById("submitBtn");
  const commentInput = document.getElementById("comment");
  const charCount = document.getElementById("charCount");
  const form = document.getElementById("feedbackForm");
  const overlay = document.getElementById("overlay");
  const overlayTitle = document.getElementById("overlayTitle");
  const overlayText = document.getElementById("overlayText");
  const overlayBtn = document.getElementById("overlayBtn");
  const overlayEmoji = document.getElementById("overlayEmoji");

  function updateStars(rating, isHover) {
    stars.forEach((star) => {
      const value = parseInt(star.dataset.value, 10);
      star.classList.toggle("active", !isHover && value <= selectedRating);
      star.classList.toggle("hovered", isHover && value <= rating);
    });
  }

  stars.forEach((star) => {
    star.addEventListener("click", () => {
      selectedRating = parseInt(star.dataset.value, 10);
      updateStars(selectedRating, false);
      submitBtn.disabled = false;
    });

    star.addEventListener("mouseenter", () => {
      updateStars(parseInt(star.dataset.value, 10), true);
    });
  });

  document.getElementById("stars").addEventListener("mouseleave", () => {
    updateStars(selectedRating, false);
  });

  commentInput.addEventListener("input", () => {
    charCount.textContent = `${commentInput.value.length}/1000`;
  });

  function showOverlay({ emoji, title, text, showGoogleBtn }) {
    overlayEmoji.textContent = emoji;
    overlayTitle.textContent = title;
    overlayText.textContent = text;
    overlayBtn.hidden = !showGoogleBtn;
    overlay.hidden = false;
  }

  overlayBtn.addEventListener("click", () => {
    window.location.href = config.googleReviewUrl;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!selectedRating) return;

    const comment = commentInput.value.trim();
    const threshold = config.googleRedirectThreshold || 4;

    if (selectedRating >= threshold) {
      showOverlay({
        emoji: "⭐",
        title: "We're so glad you enjoyed it!",
        text: "Would you mind sharing your experience on Google? It really helps us!",
        showGoogleBtn: true,
      });

      setTimeout(() => {
        window.location.href = config.googleReviewUrl;
      }, 2500);
    } else {
      showOverlay({
        emoji: "☕",
        title: "Thank you for your feedback",
        text: "We're sorry we didn't meet your expectations. Your comments help us improve.",
        showGoogleBtn: false,
      });
    }

    console.log("Feedback submitted:", { rating: selectedRating, comment, business: businessName });
  });

  function initSplash(splashConfig) {
    const splashEl = document.getElementById("splash");
    if (!splashEl) return;

    const enabled = splashConfig.enabled !== false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!enabled || reducedMotion) {
      splashEl.remove();
      document.body.classList.remove("splash-active");
      document.body.classList.add("splash-done");
      return;
    }

    const splashLogo = document.getElementById("splashLogo");
    if (splashConfig.logo && splashLogo) {
      splashLogo.src = splashConfig.logo;
      splashLogo.alt = splashConfig.brandName || "Logo";
    }

    const splashBrand = document.getElementById("splashBrandName");
    if (splashConfig.brandName && splashBrand) {
      splashBrand.textContent = splashConfig.brandName;
      splashBrand.hidden = false;
    } else if (splashBrand) {
      splashBrand.hidden = true;
    }

    const holdMs = 1100;
    const exitMs = splashConfig.duration || 3200;

    setTimeout(() => {
      splashEl.classList.add("is-exiting");
      document.body.classList.add("splash-done");
    }, holdMs);

    setTimeout(() => {
      splashEl.classList.add("is-done");
      document.body.classList.remove("splash-active");
      splashEl.setAttribute("aria-hidden", "true");
    }, exitMs);

    setTimeout(() => splashEl.remove(), exitMs + 400);
  }
})();
