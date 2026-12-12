
/* =========================================================
   UNRIVALED GG — PARTNERSHIPS PAGE
   Mobile Menu | Scroll Reveal | Growth Bars | Enquiry Form
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* =====================================
     1. LUCIDE ICONS
  ===================================== */

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  refreshIcons();


  /* =====================================
     2. MOBILE MENU
  ===================================== */

  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuIcon = document.getElementById("menuIcon");

  if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", function () {

      const isOpen = !mobileMenu.classList.contains("hidden");

      mobileMenu.classList.toggle("hidden");

      menuBtn.setAttribute("aria-expanded", String(!isOpen));

      if (menuIcon) {
        menuIcon.setAttribute(
          "data-lucide",
          isOpen ? "menu" : "x"
        );

        refreshIcons();
      }

    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        mobileMenu.classList.add("hidden");

        menuBtn.setAttribute("aria-expanded", "false");

        if (menuIcon) {
          menuIcon.setAttribute("data-lucide", "menu");
          refreshIcons();
        }

      });

    });

  }


  /* =====================================
     3. HEADER SCROLL EFFECT
  ===================================== */

  const siteHeader = document.getElementById("siteHeader");

  function updateHeader() {

    if (!siteHeader) return;

    siteHeader.classList.toggle(
      "shadow-lg",
      window.scrollY > 20
    );

  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });


  /* =====================================
     4. SCROLL REVEAL
     FIXED: CSS uses .reveal.visible
  ===================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            // IMPORTANT: Correct CSS class
            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px"
      }

    );

    revealElements.forEach(function (element) {

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(function (element) {

      element.classList.add("visible");

    });

  }


  /* =====================================
     5. GROWTH BAR ANIMATION
  ===================================== */

  const growthBars = document.querySelectorAll(".bar-fill");

  if ("IntersectionObserver" in window) {

    const barObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            const bar = entry.target;

            const width = Number(
              bar.getAttribute("data-w")
            ) || 0;

            bar.style.width =
              Math.min(100, Math.max(0, width)) + "%";

            observer.unobserve(bar);

          }

        });

      },

      {
        threshold: 0.2
      }

    );

    growthBars.forEach(function (bar) {

      barObserver.observe(bar);

    });

  } else {

    growthBars.forEach(function (bar) {

      const width = Number(
        bar.getAttribute("data-w")
      ) || 0;

      bar.style.width =
        Math.min(100, Math.max(0, width)) + "%";

    });

  }


  /* =====================================
     6. PARTNERSHIP ENQUIRY FORM
  ===================================== */

  const partnerForm = document.getElementById(
    "partnerEnquiryForm"
  );

  if (partnerForm) {

    const fields = {

      name: document.getElementById("pf-name"),

      email: document.getElementById("pf-email"),

      company: document.getElementById("pf-company"),

      type: document.getElementById("pf-type"),

      subject: document.getElementById("pf-subject"),

      message: document.getElementById("pf-message")

    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    function showError(field, errorId, shouldShow) {

      if (!field) return;

      const error = document.getElementById(errorId);

      field.classList.toggle(
        "border-red-500",
        shouldShow
      );

      field.setAttribute(
        "aria-invalid",
        String(shouldShow)
      );

      if (error) {

        error.style.display = shouldShow
          ? "block"
          : "none";

      }

    }


    function validateForm() {

      let isValid = true;

      let firstInvalidField = null;

      const checks = [

        {
          field: fields.name,
          error: "pf-name-err",
          invalid: function (value) {
            return value.trim().length < 2;
          }
        },

        {
          field: fields.email,
          error: "pf-email-err",
          invalid: function (value) {
            return !emailPattern.test(value.trim());
          }
        },

        {
          field: fields.company,
          error: "pf-company-err",
          invalid: function (value) {
            return value.trim().length < 2;
          }
        },

        {
          field: fields.type,
          error: "pf-type-err",
          invalid: function (value) {
            return value.trim() === "";
          }
        },

        {
          field: fields.subject,
          error: "pf-subject-err",
          invalid: function (value) {
            return value.trim().length < 3;
          }
        },

        {
          field: fields.message,
          error: "pf-message-err",
          invalid: function (value) {
            return value.trim().length < 20;
          }
        }

      ];


      checks.forEach(function (check) {

        if (!check.field) {
          isValid = false;
          return;
        }

        const invalid = check.invalid(
          check.field.value
        );

        showError(
          check.field,
          check.error,
          invalid
        );

        if (invalid) {

          isValid = false;

          if (!firstInvalidField) {
            firstInvalidField = check.field;
          }

        }

      });


      if (firstInvalidField) {
        firstInvalidField.focus();
      }

      return isValid;

    }


    /* LIVE VALIDATION */

    Object.keys(fields).forEach(function (key) {

      const field = fields[key];

      if (!field) return;

      field.addEventListener("input", function () {

        if (field.getAttribute("aria-invalid") === "true") {
          validateForm();
        }

      });

      field.addEventListener("change", function () {

        if (field.getAttribute("aria-invalid") === "true") {
          validateForm();
        }

      });

    });


    /* FORM SUBMISSION */

    partnerForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!validateForm()) {
        return;
      }

      const name = fields.name.value.trim();

      const email = fields.email.value.trim();

      const company = fields.company.value.trim();

      const type = fields.type.value.trim();

      const subject = fields.subject.value.trim();

      const message = fields.message.value.trim();


      const emailSubject = encodeURIComponent(
        "Partnership Enquiry: " + subject
      );


      const emailBody = encodeURIComponent(

        "PARTNERSHIP ENQUIRY\n\n" +

        "Name: " + name + "\n" +

        "Work Email: " + email + "\n" +

        "Company: " + company + "\n" +

        "Enquiry Type: " + type + "\n" +

        "Subject: " + subject + "\n\n" +

        "Message:\n" + message

      );


      const mailtoLink =

        "mailto:partners@unrivaledgg.com" +

        "?subject=" + emailSubject +

        "&body=" + emailBody;


      // Opens visitor's email application
      window.location.href = mailtoLink;

    });

  }


  /* =====================================
     7. CURRENT YEAR
  ===================================== */

  const yearElement = document.getElementById("year");

  if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

  }


  /* =====================================
     8. BACK TO TOP
  ===================================== */

  const backTop = document.getElementById("backTop");

  if (backTop) {

    backTop.addEventListener("click", function () {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


  /* =====================================
     9. TOAST DEFAULT STATE
  ===================================== */

  const toast = document.getElementById("toast");

  if (toast) {
    toast.style.display = "none";
  }


  console.log("UNRIVALED GG Partnerships JS Loaded Successfully");

});
