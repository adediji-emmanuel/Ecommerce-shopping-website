/* =========================
   profile.js – Profile Management
========================= */

// Make sure user is logged in
requireAuth();

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileForm = document.getElementById("profileForm");

// Load current user data
let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let users = JSON.parse(localStorage.getItem("users")) || [];

if (currentUser) {
  profileName.value = currentUser.name;
  profileEmail.value = currentUser.email;
}

// Handle profile update
profileForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newName = profileName.value.trim();
  const newEmail = profileEmail.value.trim();

  if (!newName || !newEmail) {
    showToast("All fields are required!", "danger");
    return;
  }

  // Prevent duplicate email for other users
  if (users.some((u) => u.email === newEmail && u.email !== currentUser.email)) {
    showToast("This email is already used by another account!", "danger");
    return;
  }

  // Update user in users array
  users = users.map((u) => {
    if (u.email === currentUser.email) {
      return { ...u, name: newName, email: newEmail };
    }
    return u;
  });

  // Save updated user list
  localStorage.setItem("users", JSON.stringify(users));

  // Update current user session
  currentUser.name = newName;
  currentUser.email = newEmail;
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  showToast("Profile updated successfully!", "success");
});

// Logout button
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", logout);
}
