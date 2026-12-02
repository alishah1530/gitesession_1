/* =========================================================
   Alberto Clock Luxury - script.js
   Features:
   1. Sticky header shadow + active nav link on scroll
   2. Smooth scrolling (with header offset)
   3. Mobile menu toggle
   4. Hero slider (autoplay, arrows, indicators, swipe, keyboard)
   5. Scroll reveal animations
   6. Collection cards: price button -> prefill contact form
   7. Contact form validation + success message
   8. Toast notifications
   9. Back-to-top button
   10. Auto footer year
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const header = $("header") || $(".header") || $("#header");
  const headerHeight = () => (header ? header.offsetHeight : 0);

  /* ---------- Toast ---------- */
  const toast = document.createElement("div");
  toast.id = "toast";
  Object.assign(toast.style, {
    position: "fixed",
    left: "50%",
    bottom: "30px",
    transform: "translateX(-50%) translateY(20px)",
    background: "#5c3a21",
    color: "#fff",
    padding: "12px 24px",
    borderRadius: "6px",
    fontSize: "15px",
    boxShadow: "0 6px 20px rgba(0,0,0,.35)",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity .3s ease, transform .3s ease",
    zIndex: "10000",
  });
  document.body.appendChild(toast);

  let toastTimer;
  function showToast(message, type = "success") {
    toast.textContent = message;
    toast.style.background = type === "error" ? "#a12828" : "#5c3a21";
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
    }, 3000);
  }

  /* =========================================================
     1 + 2. NAVIGATION: smooth scroll, active link, header shadow
     ========================================================= */
  const navLinks = $$('a[href^="#"]').filter((a) => a.getAttribute("href").length > 1);

  function scrollToTarget(id) {
    const target = $(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight();
    window.scrollTo({ top, behavior: "smooth" });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!$(id)) return;
      e.preventDefault();
      scrollToTarget(id);
      closeMobileMenu();
    });
  });

  // Active link highlight
  const sectionIds = [...new Set(navLinks.map((a) => a.getAttribute("href")))].filter((id) => $(id));

  function updateActiveLink() {
    const scrollPos = window.pageYOffset + headerHeight() + 80;
    let current = null;
    sectionIds.forEach((id) => {
      const sec = $(id);
      if (sec && sec.offsetTop <= scrollPos) current = id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === current);
    });
  }

  // Header shadow on scroll
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.pageYOffset > 20);
    header.style.boxShadow = window.pageYOffset > 20 ? "0 4px 18px rgba(0,0,0,.25)" : "none";
  }

  /* =========================================================
     3. MOBILE MENU
     ========================================================= */
  const menuBtn = $(".menu-toggle, .hamburger, .nav-toggle, #menu-toggle, #menuBtn, .menu-btn");
  const navMenu = $("nav ul, .nav-links, .nav-menu, #nav-menu, nav");

  function closeMobileMenu() {
    if (!menuBtn || !navMenu) return;
    navMenu.classList.remove("open", "active", "show");
    menuBtn.classList.remove("open", "active");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn && navMenu) {
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navMenu.classList.toggle("active", isOpen);
      navMenu.classList.toggle("show", isOpen);
      menuBtn.classList.toggle("open", isOpen);
      menuBtn.classList.toggle("active", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) closeMobileMenu();
    });
  }

  /* =========================================================
     4. HERO SLIDER
     ========================================================= */
  const sliderBox = $(".hero-slider, .slider, .slideshow, .carousel, .hero-carousel, #slider, .hero");

  if (sliderBox) {
    let slides = $$(".slide, .carousel-item, .slider-item, .slides > *", sliderBox);
    if (!slides.length) slides = $$(":scope > img", sliderBox);

    const prevBtn = $(".prev, .slider-prev, .arrow-left, .left-arrow, .slider-btn.prev, #prev", sliderBox);
    const nextBtn = $(".next, .slider-next, .arrow-right, .right-arrow, .slider-btn.next, #next", sliderBox);
    let dots = $$(".dot, .indicator, .slider-dots > *, .indicators > *, .dots > *", sliderBox);

    if (slides.length > 1) {
      let index = Math.max(0, slides.findIndex((s) => s.classList.contains("active")));
      let timer = null;
      const DELAY = 4000;

      // Create indicators automatically if none exist
      if (!dots.length) {
        const wrap = document.createElement("div");
        wrap.className = "slider-dots";
        Object.assign(wrap.style, {
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
          zIndex: "5",
        });
        slides.forEach(() => {
          const d = document.createElement("span");
          d.className = "dot";
          Object.assign(d.style, {
            width: "30px",
            height: "3px",
            background: "rgba(255,255,255,.4)",
            cursor: "pointer",
          });
          wrap.appendChild(d);
        });
        if (getComputedStyle(sliderBox).position === "static") sliderBox.style.position = "relative";
        sliderBox.appendChild(wrap);
        dots = $$(".dot", wrap);
      }

      function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach((s, n) => {
          const active = n === index;
          s.classList.toggle("active", active);
          s.setAttribute("aria-hidden", String(!active));
          // Fallback so the slider works even without CSS for .active
          s.style.opacity = active ? "1" : "0";
          s.style.visibility = active ? "visible" : "hidden";
          s.style.transition = "opacity .8s ease";
          if (!s.style.position || s.style.position === "static") {
            if (getComputedStyle(s).position === "static") {
              s.style.position = "absolute";
              s.style.inset = "0";
              s.style.width = "100%";
              s.style.height = "100%";
            }
          }
        });
        dots.forEach((d, n) => {
          d.classList.toggle("active", n === index);
          d.style.background = n === index ? "#fff" : "rgba(255,255,255,.4)";
        });
      }

      const next = () => show(index + 1);
      const prev = () => show(index - 1);

      function start() {
        stop();
        timer = setInterval(next, DELAY);
      }
      function stop() {
        if (timer) clearInterval(timer);
        timer = null;
      }

      if (nextBtn) nextBtn.addEventListener("click", () => { next(); start(); });
      if (prevBtn) prevBtn.addEventListener("click", () => { prev(); start(); });
      dots.forEach((d, n) => d.addEventListener("click", () => { show(n); start(); }));

      // Pause on hover
      sliderBox.addEventListener("mouseenter", stop);
      sliderBox.addEventListener("mouseleave", start);

      // Swipe support
      let startX = 0;
      sliderBox.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; stop(); }, { passive: true });
      sliderBox.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 50) (diff < 0 ? next : prev)();
        start();
      });

      // Keyboard arrows
      document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { next(); start(); }
        if (e.key === "ArrowLeft") { prev(); start(); }
      });

      // Pause when tab is hidden
      document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

      show(index);
      start();
    }
  }

  /* =========================================================
     5. SCROLL REVEAL ANIMATION
     ========================================================= */
  const revealEls = $$(".card, .product, .collection-card, .watch-card, .section-title, .about p, #about p, .contact-form, form, .map");

  if ("IntersectionObserver" in window && revealEls.length) {
    revealEls.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity .7s ease, transform .7s ease";
    });
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* =========================================================
     6. COLLECTION CARDS -> prefill contact message
     ========================================================= */
  const cards = $$(".card, .product, .collection-card, .watch-card");
  const form = $("form");
  const messageField = form ? $("textarea", form) : null;

  cards.forEach((card) => {
    const btn = $("button, .price, .btn", card);
    const title = $("h3, h2, h4", card);
    if (!btn || !title) return;

    btn.style.cursor = "pointer";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const name = title.textContent.trim();
      const price = btn.textContent.trim();
      if (messageField) {
        messageField.value = `Hello, I am interested in the "${name}" (Rs. ${price}). Please share more details.`;
      }
      showToast(`${name} selected`);
      if ($("#contact")) scrollToTarget("#contact");
      else if (form) form.scrollIntoView({ behavior: "smooth", block: "center" });
      if (messageField) setTimeout(() => messageField.focus({ preventScroll: true }), 700);
    });
  });

  /* =========================================================
     7. CONTACT FORM VALIDATION
     ========================================================= */
  if (form) {
    const nameInput = $('input[type="text"], input[name="name"], #name', form);
    const emailInput = $('input[type="email"], input[name="email"], #email', form);
    const msgInput = $("textarea", form);

    const setError = (input, msg) => {
      if (!input) return;
      input.style.borderColor = "#c0392b";
      let err = input.nextElementSibling;
      if (!err || !err.classList.contains("field-error")) {
        err = document.createElement("small");
        err.className = "field-error";
        Object.assign(err.style, { color: "#c0392b", display: "block", marginTop: "4px" });
        input.insertAdjacentElement("afterend", err);
      }
      err.textContent = msg;
    };

    const clearError = (input) => {
      if (!input) return;
      input.style.borderColor = "";
      const err = input.nextElementSibling;
      if (err && err.classList.contains("field-error")) err.remove();
    };

    [nameInput, emailInput, msgInput].forEach((inp) => {
      if (inp) inp.addEventListener("input", () => clearError(inp));
    });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (nameInput) {
        const v = nameInput.value.trim();
        if (v.length < 3) { setError(nameInput, "Please enter your full name (min 3 characters)."); valid = false; }
        else clearError(nameInput);
      }
      if (emailInput) {
        if (!emailRegex.test(emailInput.value.trim())) { setError(emailInput, "Please enter a valid email address."); valid = false; }
        else clearError(emailInput);
      }
      if (msgInput) {
        if (msgInput.value.trim().length < 10) { setError(msgInput, "Message must be at least 10 characters."); valid = false; }
        else clearError(msgInput);
      }

      if (!valid) {
        showToast("Please fix the errors in the form.", "error");
        return;
      }

      // Save locally (demo). Replace with fetch() to your backend if needed.
      try {
        const saved = JSON.parse(localStorage.getItem("albertoMessages") || "[]");
        saved.push({
          name: nameInput ? nameInput.value.trim() : "",
          email: emailInput ? emailInput.value.trim() : "",
          message: msgInput ? msgInput.value.trim() : "",
          date: new Date().toISOString(),
        });
        localStorage.setItem("albertoMessages", JSON.stringify(saved));
      } catch (err) { /* ignore storage errors */ }

      const submitBtn = $('button[type="submit"], button', form);
      const oldText = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }

      setTimeout(() => {
        form.reset();
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = oldText; }
        showToast("Thank you! Your message has been sent.");
      }, 900);
    });
  }

  /* =========================================================
     9. BACK TO TOP BUTTON
     ========================================================= */
  const topBtn = document.createElement("button");
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.innerHTML = "&#8593;";
  Object.assign(topBtn.style, {
    position: "fixed",
    right: "24px",
    bottom: "24px",
    width: "44px",
    height: "44px",
    border: "none",
    borderRadius: "50%",
    background: "#5c3a21",
    color: "#e3bb8d",
    fontSize: "20px",
    cursor: "pointer",
    opacity: "0",
    visibility: "hidden",
    transition: "opacity .3s ease",
    zIndex: "9999",
    boxShadow: "0 4px 12px rgba(0,0,0,.3)",
  });
  document.body.appendChild(topBtn);
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  function updateTopBtn() {
    const show = window.pageYOffset > 500;
    topBtn.style.opacity = show ? "1" : "0";
    topBtn.style.visibility = show ? "visible" : "hidden";
  }

  /* =========================================================
     10. FOOTER YEAR
     ========================================================= */
  const yearEl = $("#year, .year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Scroll listener (throttled) ---------- */
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateHeader();
      updateActiveLink();
      updateTopBtn();
      ticking = false;
    });
  });
  updateHeader();
  updateActiveLink();
  updateTopBtn();
});