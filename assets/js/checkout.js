// checkout.js
const checkoutForm = document.getElementById("checkoutForm");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const proceedPaymentBtn = document.getElementById("proceedPayment");

function loadOrderSummary() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  checkoutItems.innerHTML = "";

  if (cart.length === 0) {
    checkoutItems.innerHTML = `<li class="list-group-item text-center">Your cart is empty.</li>`;
    checkoutTotal.innerText = "$0.00";
    proceedPaymentBtn.disabled = true;
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    checkoutItems.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        ${item.name} x${item.quantity}
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
      </li>
    `;
  });

  checkoutTotal.innerText = `$${total.toFixed(2)}`;
}

proceedPaymentBtn.addEventListener("click", () => {
  const selectedMethod = document.querySelector("input[name='paymentMethod']:checked").value;

  // Save user shipping info
  const shippingInfo = {
    name: document.getElementById("fullName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    postalCode: document.getElementById("postalCode").value
  };
  localStorage.setItem("shippingInfo", JSON.stringify(shippingInfo));

  // Redirect to the right page
  if (selectedMethod === "card") {
    window.location.href = "payment.html";
  } else if (selectedMethod === "paypal") {
    window.location.href = "paypal.html";
  } else if (selectedMethod === "cod") {
    window.location.href = "cod.html";
  }
});

document.addEventListener("DOMContentLoaded", loadOrderSummary);
