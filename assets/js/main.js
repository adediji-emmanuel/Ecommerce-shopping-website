/* =========================
   main.js – Global Scripts
========================= */

// =========================
// THEME TOGGLE (Light / Dark)
// =========================
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // Apply saved theme on load
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
}

// =========================
// PASSWORD TOGGLE
// =========================
document.querySelectorAll(".password-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const passwordInput = toggle.previousElementSibling;
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggle.innerHTML = `<i class="bi bi-eye-slash"></i>`;
    } else {
      passwordInput.type = "password";
      toggle.innerHTML = `<i class="bi bi-eye"></i>`;
    }
  });
});

// =========================
// FORM VALIDATION (Login & Register)
// =========================
function validateForm(form) {
  let isValid = true;
  const inputs = form.querySelectorAll("input[required]");

  inputs.forEach((input) => {
    if (input.value.trim() === "") {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      isValid = false;
    } else {
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
    }
  });

  return isValid;
}

document.querySelectorAll("form.needs-validation").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateForm(form)) {
      showToast("Form submitted successfully!", "success");
      form.submit();
    } else {
      showToast("Please fill out all required fields!", "danger");
    }
  });
});

// =========================
// TOAST NOTIFICATIONS
// =========================
function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-bg-${type} border-0 show`;
  toast.setAttribute("role", "alert");
  toast.setAttribute("aria-live", "assertive");
  toast.setAttribute("aria-atomic", "true");
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// =========================
// PAGE TRANSITIONS
// =========================
document.addEventListener("DOMContentLoaded", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.6s ease";
    document.body.style.opacity = "1";
  }, 50);
});

// =========================
// SMOOTH SCROLL FOR ANCHORS
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
