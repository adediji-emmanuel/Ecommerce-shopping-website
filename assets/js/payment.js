// payment.js

document.addEventListener("DOMContentLoaded", () => {
  const payBtn = document.getElementById("payNowBtn");

  // Load shipping info
  const shippingInfo = JSON.parse(localStorage.getItem("shippingInfo")) || {};
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Calculate total amount
  let totalAmount = 0;
  cart.forEach(item => totalAmount += item.price * item.quantity);

  // Display order summary on payment page
  const orderSummary = document.getElementById("orderSummary");
  if (orderSummary) {
    if (cart.length === 0) {
      orderSummary.innerHTML = `<p>Your cart is empty.</p>`;
    } else {
      orderSummary.innerHTML = `
        <h4>Order Summary</h4>
        <ul class="list-group mb-3">
          ${cart.map(item => `
            <li class="list-group-item d-flex justify-content-between">
              ${item.name} x${item.quantity}
              <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          `).join("")}
        </ul>
        <p class="fw-bold">Total: $${totalAmount.toFixed(2)}</p>
      `;
    }
  }

  // Paystack Integration
  if (payBtn) {
    payBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      const handler = PaystackPop.setup({
        key: "pk_test_96f88bfa1e0b75911c031bfa0558c828722ac402", // Replace with your real Paystack public key
        email: shippingInfo.email || "godswillbagworld@gmail.com",
        amount: totalAmount * 100, // Paystack uses kobo (multiply by 100)
        currency: "NGN",
        ref: "ORDER-" + Date.now(),
        metadata: {
          custom_fields: [
            {
              display_name: "Customer Name",
              variable_name: "customer_name",
              value: shippingInfo.name || "Guest"
            },
            {
              display_name: "Phone",
              variable_name: "customer_phone",
              value: shippingInfo.phone || "Not provided"
            },
            {
              display_name: "Address",
              variable_name: "customer_address",
              value: `${shippingInfo.address || ""}, ${shippingInfo.city || ""}`
            }
          ]
        },
        callback: function(response) {
          alert("Payment successful! Reference: " + response.reference);
          localStorage.removeItem("cart");
          localStorage.removeItem("shippingInfo");
          window.location.href = "order-confirmation.html"; // You can create this page
        },
        onClose: function() {
          alert("Payment cancelled.");
        }
      });

      handler.openIframe();
    });
  }
});
