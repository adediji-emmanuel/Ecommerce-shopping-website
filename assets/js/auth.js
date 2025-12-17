/* =========================
   auth.js – Authentication Logic
========================= */

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

// =========================
// Helper: Fetch Users from localStorage
// =========================
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// =========================
// Register User
// =========================
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = registerForm.name.value.trim();
    const email = registerForm.email.value.trim();
    const password = registerForm.password.value.trim();
    const confirmPassword = registerForm.confirmPassword.value.trim();

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      showToast("All fields are required!", "danger");
      return;
    }
    if (password.length < 6) {
      showToast("Password must be at least 6 characters!", "danger");
      return;
    }
    if (password !== confirmPassword) {
      showToast("Passwords do not match!", "danger");
      return;
    }

    let users = getUsers();
    if (users.some((u) => u.email === email)) {
      showToast("Email already exists!", "danger");
      return;
    }

    users.push({ name, email, password });
    saveUsers(users);

    showToast("Registration successful! Redirecting to login...", "success");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  });
}

// =========================
// Login User
// =========================
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.email.value.trim();
    const password = loginForm.password.value.trim();

    if (!email || !password) {
      showToast("Please enter both email and password!", "danger");
      return;
    }

    let users = getUsers();
    let user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      showToast("Login successful! Redirecting...", "success");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);
    } else {
      showToast("Invalid email or password!", "danger");
      loginForm.email.classList.add("is-invalid");
      loginForm.password.classList.add("is-invalid");
    }
  });
}

// =========================
// Logout
// =========================
function logout() {
  localStorage.removeItem("currentUser");
  showToast("Logged out successfully!", "info");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
}

// =========================
// Password Toggle
// =========================
document.querySelectorAll(".password-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const input = toggle.previousElementSibling;
    if (input.type === "password") {
      input.type = "text";
      toggle.innerHTML = `<i class="bi bi-eye-slash"></i>`;
    } else {
      input.type = "password";
      toggle.innerHTML = `<i class="bi bi-eye"></i>`;
    }
  });
});

// =========================
// Auto Redirect if Not Logged In (for protected pages)
// =========================
function requireAuth() {
  if (!localStorage.getItem("currentUser")) {
    showToast("You must be logged in to access this page!", "warning");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  }
}
