/* =========================
   product.js – Load Product & Add to Cart
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));
  if (!product) {
    window.location.href = "shop.html";
    return;
  }

  document.getElementById("productImage").src = product.image;
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productDescription").textContent = product.description || "No description available.";
  document.getElementById("productPrice").textContent = `$${product.price.toFixed(2)}`;

  document.getElementById("addToCartBtn").addEventListener("click", () => {
    let qty = parseInt(document.getElementById("productQty").value);
    if (qty < 1) qty = 1;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ ...product, quantity: qty });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("✅ Product added to cart!");
  });
});
