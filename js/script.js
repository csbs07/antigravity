/* ==========================================================================
   PERSONAL PORTFOLIO & RESUME INTERACTIONS
   Vanilla JavaScript (ES6+) — Zero external dependencies
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initMobileNav();
  initSmoothScroll();
  initScrollHeaderAndTopBtn();
  initActiveNavHighlight();
  initScrollReveal();
  initResumeDownloadFeedback();
  initCertificateModal();
  initContactFormValidation();
});

/**
 * Keep the copyright year current automatically.
 */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Toggle the mobile navigation drawer and keep ARIA attributes in sync.
 */
function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!navToggle || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when a navigation link is selected
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu on Escape key or clicking outside the navbar
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

/**
 * Smooth scrolling for in-page navigation links and Back-to-Top buttons.
 */
function initSmoothScroll() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: scrollBehavior, block: "start" });
    });
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior });
  };

  const footerTopBtn = document.getElementById("footer-back-to-top");
  const floatingTopBtn = document.getElementById("floating-top-btn");

  if (footerTopBtn) footerTopBtn.addEventListener("click", scrollToTop);
  if (floatingTopBtn) floatingTopBtn.addEventListener("click", scrollToTop);
}

/**
 * Update sticky header styling and floating Back-to-Top button visibility on scroll.
 */
function initScrollHeaderAndTopBtn() {
  const header = document.querySelector(".site-header");
  const floatingTopBtn = document.getElementById("floating-top-btn");

  const updateOnScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > 20);
    }
    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle("visible", y > 360);
    }
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();
}

/**
 * Highlight the navigation link matching the section currently in view.
 */
function initActiveNavHighlight() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if (!navLinks.length || !sections.length) return;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", matches);
    });
  };

  const updateActiveSection = () => {
    const scrollMarker = window.scrollY + 140;
    let currentId = sections[0].id;

    for (const section of sections) {
      if (scrollMarker >= section.offsetTop) {
        // Achievements sits right after Certifications; keep Certifications or Contact accurate
        currentId =
          section.id === "achievements" ? "certifications" : section.id;
      }
    }

    // Highlight Contact when scrolled to the very bottom of the page
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24;
    if (atBottom) {
      currentId = "contact";
    }

    setActiveLink(currentId);
  };

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  updateActiveSection();
}

/**
 * Reveal cards and section headers gently as they enter the viewport.
 */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/**
 * Show a brief confirmation toast when the user downloads the resume PDF.
 */
function initResumeDownloadFeedback() {
  const downloadBtn = document.getElementById("download-resume-btn");
  if (!downloadBtn) return;

  downloadBtn.addEventListener("click", () => {
    showToast("Downloading Alex_Morgan_Resume.pdf...");
  });
}

/**
 * Display a temporary status toast near the bottom of the screen.
 * @param {string} message
 */
let toastTimeoutId = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }
  toastTimeoutId = window.setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

/**
 * Open and close the Certificate Preview Modal from certification cards.
 */
function initCertificateModal() {
  const modal = document.getElementById("cert-modal");
  const modalImg = document.getElementById("cert-modal-image");
  const modalTitle = document.getElementById("cert-modal-title");
  const modalMeta = document.getElementById("cert-modal-meta");
  const modalOpenTab = document.getElementById("cert-modal-open-tab");
  const closeBtn = document.getElementById("cert-modal-close");
  const doneBtn = document.getElementById("cert-modal-done");
  const viewButtons = document.querySelectorAll(".view-cert-btn");

  if (!modal || !modalImg || !viewButtons.length) return;

  let lastFocusedTrigger = null;

  const openModal = (button) => {
    const src = button.dataset.certSrc || "";
    const title = button.dataset.certTitle || "Certificate";
    const issuer = button.dataset.certIssuer || "";
    const date = button.dataset.certDate || "";

    lastFocusedTrigger = button;
    modalTitle.textContent = title;
    modalMeta.textContent = `${issuer} • Completed ${date}`;
    modalImg.src = src;
    modalImg.alt = `${title} certificate issued by ${issuer}`;
    modalOpenTab.href = src;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  };

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (doneBtn) doneBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/**
 * Client-side validation for the Contact form with accessible error feedback.
 */
function initContactFormValidation() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (val) => {
        if (!val) return "Please enter your name.";
        if (val.length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (val) => {
        if (!val) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val)) return "Please enter a valid email address.";
        return "";
      },
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subject-error"),
      validate: (val) => {
        if (!val) return "Please enter a subject.";
        if (val.length < 3) return "Subject must be at least 3 characters.";
        return "";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (val) => {
        if (!val) return "Please enter a message.";
        if (val.length < 10) {
          return "Message must be at least 10 characters long.";
        }
        return "";
      },
    },
  };

  const validateSingleField = (fieldKey) => {
    const field = fields[fieldKey];
    if (!field || !field.input || !field.error) return true;

    const value = field.input.value.trim();
    const errorMessage = field.validate(value);

    field.error.textContent = errorMessage;
    field.input.classList.toggle("input-error", Boolean(errorMessage));
    field.input.setAttribute("aria-invalid", String(Boolean(errorMessage)));

    return !errorMessage;
  };

  // Clear or update error feedback dynamically as the user types
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;

    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("input-error")) {
        validateSingleField(key);
      }
      if (!statusEl.hidden) {
        statusEl.hidden = true;
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusEl.hidden = true;

    let firstInvalidInput = null;
    let isFormValid = true;

    Object.keys(fields).forEach((key) => {
      const valid = validateSingleField(key);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = fields[key].input;
        }
      }
    });

    if (!isFormValid) {
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    const senderName = fields.name.input.value.trim();
    statusEl.textContent =
      `Thank you, ${senderName}! Your message passed validation. ` +
      "Note: This static demo form is not connected to a backend server, so no email was sent — please reach out directly via alex.morgan@example.com for real inquiries.";
    statusEl.hidden = false;

    form.reset();
    Object.keys(fields).forEach((key) => {
      if (fields[key].input) {
        fields[key].input.classList.remove("input-error");
        fields[key].input.removeAttribute("aria-invalid");
      }
      if (fields[key].error) {
        fields[key].error.textContent = "";
      }
    });
  });
}
