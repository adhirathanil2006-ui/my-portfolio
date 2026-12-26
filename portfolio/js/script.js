/**
 * Portfolio Interactive Script — Adhirath C. Anil
 * Pure Vanilla JavaScript (no external dependencies)
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. Theme Toggle (Dark Default + Light Mode)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const THEME_KEY = "portfolio-theme";

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  /* ========================================================================
     2. Mobile Hamburger Navigation
     ======================================================================== */
  const menuToggleBtn = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    if (!menuToggleBtn || !mainNav) return;
    mainNav.classList.toggle("open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    menuToggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (menuToggleBtn && mainNav) {
    menuToggleBtn.addEventListener("click", () => {
      const isOpen = menuToggleBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mainNav.classList.contains("open")) {
        setMenuOpen(false);
        menuToggleBtn.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        mainNav.classList.contains("open") &&
        !mainNav.contains(event.target) &&
        !menuToggleBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ========================================================================
     3. Typing Animation for Professional Titles
     ======================================================================== */
  const typedEl = document.getElementById("typed-title");
  const titles = ["IT Student", "Frontend Developer", "Tech Enthusiast"];

  if (typedEl && !prefersReducedMotion) {
    let titleIndex = 0;
    let charIndex = titles[0].length;
    let isDeleting = true;

    function tickTyping() {
      const currentTitle = titles[titleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedEl.textContent = currentTitle.slice(0, charIndex);
      } else {
        charIndex += 1;
        typedEl.textContent = currentTitle.slice(0, charIndex);
      }

      let delay = isDeleting ? 55 : 95;

      if (!isDeleting && charIndex === currentTitle.length) {
        isDeleting = true;
        delay = 1800;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        delay = 350;
      }

      window.setTimeout(tickTyping, delay);
    }

    window.setTimeout(tickTyping, 1600);
  }

  /* ========================================================================
     4. Scroll Reveal Animations (IntersectionObserver)
     ======================================================================== */
  const revealElements = document.querySelectorAll(".reveal");

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = entry.target.getAttribute("data-reveal-delay");
          if (delay) {
            entry.target.style.transitionDelay = `${delay}ms`;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ========================================================================
     5. Active Section Highlighting & Scroll UI (Header Shadow + Back-to-Top)
     ======================================================================== */
  const siteHeader = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavLink(activeId) {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === activeId);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateActiveNavLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 16);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }

  /* ========================================================================
     6. Contact Form (Static mailto: Solution) & Copy Email
     ======================================================================== */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const displayEmailEl = document.getElementById("display-email");

  if (copyEmailBtn && displayEmailEl) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = displayEmailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(emailText);
        copyEmailBtn.textContent = "Copied!";
      } catch {
        copyEmailBtn.textContent = "Copy failed";
      }

      window.setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const subject = contactForm.elements.subject.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please fill in all fields before composing your email.";
        formStatus.className = "form-status error";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
      }

      const recipient = displayEmailEl
        ? displayEmailEl.textContent.trim()
        : "adhirathanil2006@gmail.com";

      const formattedBody = [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        message
      ].join("\n");

      const mailtoUrl =
        `mailto:${encodeURIComponent(recipient)}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(formattedBody)}`;

      formStatus.textContent =
        "Opening your email client with your pre-filled message...";
      formStatus.className = "form-status success";

      window.location.href = mailtoUrl;
    });
  }

  /* ========================================================================
     7. Dynamic Footer Year
     ======================================================================== */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
