/* =========================
   cart.js – Shopping Cart Logic (with Toast Notifications)
========================= */

const cartContainer = document.getElementById("cartContainer");
const cartTotal = document.getElementById("cartTotal");

// =========================
// Show Toast Helper
// =========================
function showToast(message, type = "success") {
  // Create toast dynamically
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-bg-${type} border-0 show position-fixed bottom-0 end-0 m-3`;
  toast.style.zIndex = "9999";
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  document.body.appendChild(toast);

  // Auto-remove toast after 3 seconds
  setTimeout(() => toast.remove(), 3000);
}

// =========================
// Load Cart Items
// =========================
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="text-center my-5">
        <h4>Your cart is empty</h4>
        <a href="shop.html" class="btn btn-primary mt-3">
          <i class="bi bi-shop"></i> Go to Shop
        </a>
      </div>
    `;
    cartTotal.innerText = "$0.00";
    return;
  }

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    let row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${item.image}" width="60" class="rounded"></td>
      <td>${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <input type="number" min="1" class="form-control quantity-input" data-id="${item.id}" value="${item.quantity}">
      </td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button class="btn btn-sm btn-danger remove-item" data-id="${item.id}">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;
    cartContainer.appendChild(row);
  });

  cartTotal.innerText = `$${total.toFixed(2)}`;
  attachCartEvents();
}

// =========================
// Update Cart Quantity
// =========================
function attachCartEvents() {
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", (e) => {
      let productId = parseInt(e.target.getAttribute("data-id"));
      updateQuantity(productId, parseInt(e.target.value));
    });
  });

  document.querySelectorAll(".remove-item").forEach(btn => {
    btn.addEventListener("click", () => {
      let productId = parseInt(btn.getAttribute("data-id"));
      removeFromCart(productId);
    });
  });
}

function updateQuantity(productId, quantity) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let product = cart.find(item => item.id === productId);
  if (product) {
    product.quantity = quantity;
    if (quantity <= 0) {
      cart = cart.filter(item => item.id !== productId);
      showToast("Item removed from cart", "danger");
    } else {
      showToast("Cart updated!", "info");
    }
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function removeFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  showToast("Item removed from cart", "danger");
}

// =========================
// Proceed to Checkout
// =========================
const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
      showToast("Your cart is empty!", "warning");
    } else {
      showToast("Redirecting to checkout...", "success");
      setTimeout(() => {
        window.location.href = "checkout.html";
      }, 1200);
    }
  });
}

// =========================
// On Page Load
// =========================
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
});
