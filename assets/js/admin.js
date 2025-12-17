/* =========================
   admin.js – Admin Dashboard
========================= */

requireAuth();

// Ensure only admin can access this page
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "admin") {
  alert("Access denied! Admins only.");
  window.location.href = "index.html";
}

const usersTableBody = document.getElementById("usersTableBody");
let users = JSON.parse(localStorage.getItem("users")) || [];

// Function to render users in table
function renderUsers() {
  usersTableBody.innerHTML = "";

  if (users.length === 0) {
    usersTableBody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-muted">No registered users found.</td>
      </tr>
    `;
    return;
  }

  users.forEach((user, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <button class="btn btn-danger btn-sm delete-btn" data-email="${user.email}">
          <i class="bi bi-trash"></i> Delete
        </button>
      </td>
    `;
    usersTableBody.appendChild(tr);
  });

  attachDeleteEvents();
}

// Attach delete events to buttons
function attachDeleteEvents() {
  const deleteButtons = document.querySelectorAll(".delete-btn");
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-email");
      deleteUser(email);
    });
  });
}

// Delete user function
function deleteUser(email) {
  if (confirm("Are you sure you want to delete this user?")) {
    users = users.filter((user) => user.email !== email);
    localStorage.setItem("users", JSON.stringify(users));
    showToast("User deleted successfully!", "warning");
    renderUsers();
  }
}

// Logout button
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", logout);
}

// Initial load
renderUsers();
