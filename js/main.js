/* ============================================================
   main.js — nav scroll state, scroll-spy, reveals,
   skill filter + bar fill, mobile menu, form validation
   ============================================================ */
(function () {
  "use strict";

  /* ---- Hero entrance (animation mode only) ---- */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add("hero-in");
    });
  });

  /* ---- Reveal on scroll (with non-IO fallback) ---- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal, .skill"));
  function reveal(el) { el.classList.add("is-in"); }
  function revealInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (el) {
      if (el.classList.contains("is-in")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) reveal(el);
    });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // belt-and-suspenders: also reveal anything already on screen, and on scroll
    revealInView();
    window.addEventListener("scroll", revealInView, { passive: true });
  } else {
    revealInView();
    window.addEventListener("scroll", revealInView, { passive: true });
  }
  // hard safety net: nothing stays hidden past 2.2s
  setTimeout(function () { revealEls.forEach(reveal); }, 2200);

  /* ---- Nav scrolled state ---- */
  var nav = document.querySelector(".nav");
  function onNavScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onNavScroll, { passive: true });
  onNavScroll();

  /* ---- Scroll spy (active nav link) ---- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var id = e.target.getAttribute("id");
          navLinks.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- Skills filter ---- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var skills = document.querySelectorAll(".skill");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      skills.forEach(function (s) {
        var cat = s.getAttribute("data-cat") || "";
        var show = f === "all" || cat.indexOf(f) !== -1;
        s.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---- Mobile menu ---- */
  var burger = document.querySelector(".nav__burger");
  var mobileMenu = document.querySelector(".mobile-menu");
  function toggleMenu(open) {
    if (!mobileMenu) return;
    var isOpen = open === undefined ? !mobileMenu.classList.contains("is-open") : open;
    mobileMenu.classList.toggle("is-open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (burger) burger.setAttribute("aria-expanded", String(isOpen));
  }
  if (burger) burger.addEventListener("click", function () { toggleMenu(); });
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { toggleMenu(false); });
    });
  }

  /* ---- Footer year ---- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- Form validation ---- */
  var form = document.querySelector(".form");
  if (form) {
    var note = form.querySelector(".form__note");
    function validateField(field) {
      var input = field.querySelector("input, textarea");
      if (!input) return true;
      var val = input.value.trim();
      var ok = true;
      if (input.type === "email") {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      } else {
        ok = val.length > 0;
      }
      field.classList.toggle("is-invalid", !ok);
      field.classList.toggle("is-valid", ok && val.length > 0);
      return ok;
    }
    form.querySelectorAll(".field").forEach(function (field) {
      var input = field.querySelector("input, textarea");
      if (input) {
        input.addEventListener("blur", function () { validateField(field); });
        input.addEventListener("input", function () {
          if (field.classList.contains("is-invalid")) validateField(field);
        });
      }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allOk = true;
      form.querySelectorAll(".field").forEach(function (field) {
        if (!validateField(field)) allOk = false;
      });
      if (allOk) {
        if (note) {
          note.textContent = (window.I18N && window.I18N.t)
            ? window.I18N.t("form.success")
            : "✓ Mensagem validada — pronta para envio.";
          note.classList.add("show");
        }
        form.reset();
        form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("is-valid"); });
        setTimeout(function () { if (note) note.classList.remove("show"); }, 4000);
      }
    });
  }
})();
