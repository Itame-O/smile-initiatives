// ==========================================
// 1. Mobile Navigation Hamburger Menu
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navItems = document.querySelectorAll(".nav-item");

  // Temporary Event Pop-up control (Remove after 30/11/2026)
  const eventPopup = document.getElementById("tempEventPopup");
  const closeEventPopupBtn = document.getElementById("closeEventPopup");
  const isEventPage = window.location.pathname.endsWith("event.html");

  if (eventPopup) {
    if (isEventPage) {
      sessionStorage.removeItem("smileEventPopupDismissed");
      eventPopup.classList.remove("hidden");
    } else if (sessionStorage.getItem("smileEventPopupDismissed") === "true") {
      eventPopup.classList.add("hidden");
    }

    if (closeEventPopupBtn) {
      closeEventPopupBtn.addEventListener("click", function () {
        eventPopup.classList.add("hidden");
        sessionStorage.setItem("smileEventPopupDismissed", "true");
      });
    }

    eventPopup.addEventListener("click", function (e) {
      if (e.target === eventPopup) {
        eventPopup.classList.add("hidden");
        sessionStorage.setItem("smileEventPopupDismissed", "true");
      }
    });

    document.querySelectorAll("[data-open-event-popup]").forEach(function (el) {
      el.addEventListener("click", function () {
        sessionStorage.removeItem("smileEventPopupDismissed");
        eventPopup.classList.remove("hidden");
      });
    });
  }

  // Toggle mobile menu pop-up open/close
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      menuToggle.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
    });
  }

  // Close popup menu automatically when any link is clicked
  navItems.forEach((item) => {
    item.addEventListener("click", function () {
      if (navMenu && navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        if (menuToggle) menuToggle.textContent = "☰";
      }
    });
  });
});


// ==========================================
// Handle Partner Registration & Agreement Form Submission (Remove after 30/11/2026)
const PARTNER_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzfY_eaYuPWbhzzizMTs2c8Y-snZwZ8CP-EwHpAIl7ztIcENnh_gr4C_W6QOP5zoKoYOA/exec";
const partnerForm = document.getElementById("partner-registration-form");

if (partnerForm) {
  partnerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn ? btn.innerText : "Submit Partnership Registration";
    if (btn) {
      btn.innerText = "Submitting...";
      btn.disabled = true;
    }

    const selectedTypes = Array.from(
      this.querySelectorAll('input[name="business_type"]:checked')
    ).map((cb) => cb.value);

    const agreedRadio = this.querySelector('input[name="agreement_status"]:checked');

    const formData = new URLSearchParams();
    formData.append("business_name", this.querySelector('[name="business_name"]').value.trim());
    formData.append("rep_contact", this.querySelector('[name="rep_contact"]').value.trim());
    formData.append("location", this.querySelector('[name="location"]').value.trim());
    formData.append("business_type", selectedTypes.join(", "));
    formData.append("business_type_other", this.querySelector('[name="business_type_other"]').value.trim());
    formData.append("staffing_requirements", this.querySelector('[name="staffing_requirements"]').value.trim());
    formData.append("proposed_salary", this.querySelector('[name="proposed_salary"]').value.trim());
    formData.append("duties_and_hours", this.querySelector('[name="duties_and_hours"]').value.trim());
    formData.append("agreement_status", agreedRadio ? agreedRadio.value : "");
    formData.append("confirmation_name", this.querySelector('[name="confirmation_name"]').value.trim());

    fetch(PARTNER_SCRIPT_URL, {
    method: "POST",
    body: formData
    })
      .then((res) => res.text())
      .then((text) => {
        let data = {};
        try {
          data = JSON.parse(text);
        } catch (_) {
          if (!text) throw new Error("Empty response");
        }
        if (data.ok === false) {
          throw new Error(data.error || "Submission failed");
        }
        this.innerHTML = `
          <div style="text-align: center; padding: 2rem 1rem;">
            <div style="font-size: 3rem; margin-bottom: 0.8rem;">✅</div>
            <h3 style="color: #0052cc; font-size: 1.4rem; margin-bottom: 0.5rem;">Partnership Registration Received!</h3>
            <p style="color: #4a5568; line-height: 1.5; font-size: 0.95rem;">
              Thank you for registering your interest with Smile Cleaning Solutions. We have recorded your staffing details and agreement confirmation and will reach out shortly.
            </p>
          </div>
        `;
      })
      .catch((err) => {
        console.error(err);
        alert("Error submitting form. Please try again.");
        if (btn) {
          btn.innerText = originalText;
          btn.disabled = false;
        }
      });
  });
}
