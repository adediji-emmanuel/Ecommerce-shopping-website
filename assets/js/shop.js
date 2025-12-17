/* =========================
   shop.js – Product Listing & Cart
========================= */

// Sample products (you can add more easily)
let products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 49.99,
    image: "assets/images/product-11_f22be7da-a447-4aa4-90a2-1c6733653d63.webp",
    description: "High-quality wireless headphones with noise cancellation."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 89.99,
    image: "assets/images/product-12_a820006b-d59c-4290-bd50-66d4ce893136.webp",
    description: "Track your health and stay connected on the go."
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 29.99,
    image: "assets/images/product-10.webp",
    description: "Precision gaming mouse with RGB lighting."
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 69.99,
    image: "assets/images/product-10.webp",
    description: "Premium mechanical keyboard with customizable keys."
  }
];

const shopContainer = document.getElementById("shopContainer");
const searchInput = document.getElementById("productSearch");
const sortSelect = document.getElementById("sortProducts");

// State for filtered/sorted products
let filteredProducts = [...products];

function renderProducts() {
  shopContainer.innerHTML = "";

  if (filteredProducts.length === 0) {
    shopContainer.innerHTML = `<p class="text-center text-muted mt-5">No products found.</p>`;
    return;
  }

  filteredProducts.forEach(product => {
    shopContainer.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text text-muted small">${product.description}</p>
            <div class="mt-auto">
              <p class="fw-bold text-primary mb-2">$${product.price.toFixed(2)}</p>
              <button class="btn btn-sm btn-outline-primary w-100 mb-2 view-product" data-id="${product.id}">
                View Product
              </button>
              <button class="btn btn-sm btn-success w-100 add-to-cart" data-id="${product.id}">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>`;
  });

  attachProductEvents();
}

function attachProductEvents() {
  // View Product button
  document.querySelectorAll(".view-product").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const selected = products.find(p => p.id === id);
      if (selected) {
        localStorage.setItem("selectedProduct", JSON.stringify(selected));
        window.location.href = "product.html";
      }
    });
  });

  // Add to Cart button
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const selected = products.find(p => p.id === id);
      if (selected) addToCart(selected);
    });
  });
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

/* =========================
   Search + Sort Handlers
========================= */
function filterProducts() {
  const query = searchInput.value.toLowerCase();
  filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.description.toLowerCase().includes(query)
  );
  sortProducts();
}

function sortProducts() {
  const sortValue = sortSelect.value;

  filteredProducts.sort((a, b) => {
    switch (sortValue) {
      case "priceLowHigh": return a.price - b.price;
      case "priceHighLow": return b.price - a.price;
      case "nameAZ": return a.name.localeCompare(b.name);
      case "nameZA": return b.name.localeCompare(a.name);
      default: return 0;
    }
  });

  renderProducts();
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  // Attach event listeners
  searchInput.addEventListener("input", filterProducts);
  sortSelect.addEventListener("change", sortProducts);
});
