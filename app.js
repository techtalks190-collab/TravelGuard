/**
 * ============================================================================
 * YOUR INDIAN AGENT - Configuration & Interactive Logic
 * ============================================================================
 * IMPORTANT CONFIGURATION:
 * Replace "91YOURWHATSAPPNUMBER" below with the consultant's actual WhatsApp
 * number using the international country code without "+" or spaces.
 * Example for India (+91 98765 43210): "919876543210"
 */
const CONFIG = {
  WHATSAPP_NUMBER: "918143435678",
};

document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link, .nav-cta");

  const enquiryForm = document.getElementById("enquiryForm");
  const illnessRadios = document.querySelectorAll('input[name="illness"]');
  const medicalDetailsGroup = document.getElementById("medicalDetailsGroup");
  const medicalDetailsInput = document.getElementById("medicalDetails");
  const formFeedback = document.getElementById("formFeedback");

  const directWhatsappBtn = document.getElementById("directWhatsappBtn");
  const footerWhatsappLink = document.getElementById("footerWhatsappLink");
  const currentYearEl = document.getElementById("currentYear");

  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Configure direct WhatsApp contact links
  const baseWhatsappURL = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello, I would like to enquire about international travel medical insurance."
  )}`;
  if (directWhatsappBtn) directWhatsappBtn.href = baseWhatsappURL;
  if (footerWhatsappLink) footerWhatsappLink.href = baseWhatsappURL;

  // Sticky header scroll state
  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });

  // Mobile navigation toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Conditional medical details field
  illnessRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      if (e.target.value === "Yes") {
        medicalDetailsGroup.classList.remove("hidden");
        medicalDetailsInput.setAttribute("required", "required");
      } else {
        medicalDetailsGroup.classList.add("hidden");
        medicalDetailsInput.removeAttribute("required");
        medicalDetailsInput.value = "";
        clearError("medicalDetails", "medicalDetailsError");
      }
      clearError(null, "illnessError");
    });
  });

  // Helper functions for validation
  function setError(inputId, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (inputId) {
      const inputEl = document.getElementById(inputId);
      if (inputEl) inputEl.classList.add("invalid");
    }
  }

  function clearError(inputId, errorId) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = "";
    if (inputId) {
      const inputEl = document.getElementById(inputId);
      if (inputEl) inputEl.classList.remove("invalid");
    }
  }

  function showFeedback(message, type) {
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.classList.remove("hidden");
  }

  // Form submission & WhatsApp redirection
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formFeedback.classList.add("hidden");

      let isValid = true;
      let firstInvalidEl = null;

      const markInvalid = (el) => {
        isValid = false;
        if (!firstInvalidEl && el) firstInvalidEl = el;
      };

      // Section A: Personal Information
      const fullName = document.getElementById("fullName").value.trim();
      if (!fullName) {
        setError("fullName", "fullNameError", "Please enter your full name.");
        markInvalid(document.getElementById("fullName"));
      } else {
        clearError("fullName", "fullNameError");
      }

      const ageVal = document.getElementById("age").value.trim();
      const ageNum = Number(ageVal);
      if (!ageVal || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
        setError("age", "ageError", "Please enter a valid age between 1 and 120.");
        markInvalid(document.getElementById("age"));
      } else {
        clearError("age", "ageError");
      }

      const gender = document.getElementById("gender").value || "Not specified";

      const mobile = document.getElementById("mobile").value.trim();
      const mobileDigits = mobile.replace(/\D/g, "");
      if (!mobile || mobileDigits.length < 8) {
        setError("mobile", "mobileError", "Please enter a valid mobile number.");
        markInvalid(document.getElementById("mobile"));
      } else {
        clearError("mobile", "mobileError");
      }

      const emailInput = document.getElementById("email");
      const email = emailInput.value.trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("email", "emailError", "Please enter a valid email address.");
        markInvalid(emailInput);
      } else {
        clearError("email", "emailError");
      }

      const passportNumber = document.getElementById("passportNumber").value.trim();

      // Section B: Medical Information
      const selectedIllness = document.querySelector('input[name="illness"]:checked');
      const illness = selectedIllness ? selectedIllness.value : "";
      if (!illness) {
        setError(null, "illnessError", "Please select Yes or No.");
        markInvalid(document.querySelector('input[name="illness"]'));
      } else {
        clearError(null, "illnessError");
      }

      let medicalDetails = "None";
      if (illness === "Yes") {
        const detailsVal = medicalDetailsInput.value.trim();
        if (!detailsVal) {
          setError(
            "medicalDetails",
            "medicalDetailsError",
            "Please specify the pre-existing medical condition."
          );
          markInvalid(medicalDetailsInput);
        } else {
          clearError("medicalDetails", "medicalDetailsError");
          medicalDetails = detailsVal;
        }
      }

      const additionalMedical = document.getElementById("additionalMedical").value.trim();
      if (additionalMedical) {
        medicalDetails =
          medicalDetails === "None"
            ? additionalMedical
            : `${medicalDetails} | Additional: ${additionalMedical}`;
      }

      // Section C: Travel Information
      const purpose = document.getElementById("purpose").value;
      if (!purpose) {
        setError("purpose", "purposeError", "Please select your travel purpose.");
        markInvalid(document.getElementById("purpose"));
      } else {
        clearError("purpose", "purposeError");
      }

      const fromCountry = document.getElementById("fromCountry").value.trim();
      if (!fromCountry) {
        setError("fromCountry", "fromCountryError", "Please enter your departure country.");
        markInvalid(document.getElementById("fromCountry"));
      } else {
        clearError("fromCountry", "fromCountryError");
      }

      const destination = document.getElementById("destination").value.trim();
      if (!destination) {
        setError("destination", "destinationError", "Please enter your destination country.");
        markInvalid(document.getElementById("destination"));
      } else {
        clearError("destination", "destinationError");
      }

      const departureDate = document.getElementById("departureDate").value;
      if (!departureDate) {
        setError("departureDate", "departureDateError", "Please select your departure date.");
        markInvalid(document.getElementById("departureDate"));
      } else {
        clearError("departureDate", "departureDateError");
      }

      const returnDate = document.getElementById("returnDate").value;
      if (returnDate && departureDate && returnDate < departureDate) {
        setError(
          "returnDate",
          "returnDateError",
          "Return date cannot be earlier than departure date."
        );
        markInvalid(document.getElementById("returnDate"));
      } else {
        clearError("returnDate", "returnDateError");
      }

      const duration = document.getElementById("duration").value.trim();
      if (!duration) {
        setError("duration", "durationError", "Please enter expected duration of stay.");
        markInvalid(document.getElementById("duration"));
      } else {
        clearError("duration", "durationError");
      }

      const travellersVal = document.getElementById("travellers").value.trim();
      const travellersNum = Number(travellersVal);
      if (!travellersVal || Number.isNaN(travellersNum) || travellersNum < 1) {
        setError("travellers", "travellersError", "Please enter at least 1 traveller.");
        markInvalid(document.getElementById("travellers"));
      } else {
        clearError("travellers", "travellersError");
      }

      // Section D: Insurance Requirements
      const coverage = document.getElementById("coverage").value.trim();
      if (!coverage) {
        setError("coverage", "coverageError", "Please specify the insurance coverage required.");
        markInvalid(document.getElementById("coverage"));
      } else {
        clearError("coverage", "coverageError");
      }

      const requirements = document.getElementById("requirements").value.trim() || "None";

      const consentCheckbox = document.getElementById("consent");
      if (!consentCheckbox.checked) {
        setError(
          null,
          "consentError",
          "Please confirm accuracy and consent to proceed to WhatsApp."
        );
        markInvalid(consentCheckbox);
      } else {
        clearError(null, "consentError");
      }

      if (!isValid) {
        showFeedback("Please review and complete the highlighted fields above.", "error");
        if (firstInvalidEl) firstInvalidEl.focus();
        return;
      }

      // Build formatted WhatsApp message
      const message = `
NEW TRAVEL INSURANCE ENQUIRY

Name: ${fullName}
Age: ${ageNum}
Mobile: ${mobile}

Pre-existing Illness: ${illness}
Medical Details: ${medicalDetails}

Travel Purpose: ${purpose}
From: ${fromCountry}
Destination: ${destination}
Departure Date: ${departureDate}
Return Date: ${returnDate || "Not specified"}
Duration: ${duration}
Number of Travellers: ${travellersNum}

Insurance Coverage: ${coverage}
Additional Requirements: ${requirements}
`;

      const whatsappURL = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`;

      showFeedback(
        "Redirecting to WhatsApp with your pre-filled enquiry. Please press Send in WhatsApp to complete your enquiry.",
        "info"
      );

      window.location.href = whatsappURL;
    });
  }

  // Modals (Privacy Policy & Disclaimer)
  const modalTriggers = document.querySelectorAll("[data-modal]");
  const modalBackdrops = document.querySelectorAll(".modal-backdrop");

  modalTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-modal");
      const modal = document.getElementById(targetId);
      if (modal) modal.classList.remove("hidden");
    });
  });

  modalBackdrops.forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.classList.contains("modal-close")) {
        backdrop.classList.add("hidden");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modalBackdrops.forEach((backdrop) => backdrop.classList.add("hidden"));
    }
  });

  // Smooth Scroll Reveal Animation
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }
});
