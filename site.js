const products = [
  { id: "butter-croissant", name: "Butter Croissant", category: "pastry", price: 38, description: "Flaky, golden layers with cultured butter.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85" },
  { id: "almond-croissant", name: "Almond Croissant", category: "pastry", price: 48, description: "Twice-baked with almond cream and toasted flakes.", image: "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=800&q=85" },
  { id: "cinnamon-bun", name: "Cinnamon Bun", category: "pastry", price: 42, description: "Soft brioche spiral with cinnamon and vanilla glaze.", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=85" },
  { id: "berry-tart", name: "Berry Custard Tart", category: "pastry", price: 55, description: "Vanilla custard, seasonal berries and crisp pastry.", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85" },
  { id: "americano", name: "Americano", category: "drinks", price: 28, description: "Double espresso softened with hot water.", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85" },
  { id: "espresso", name: "Classic Espresso", category: "drinks", price: 22, description: "A rich, concentrated single shot of coffee.", image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=85" },
  { id: "double-espresso", name: "Double Espresso", category: "drinks", price: 28, description: "Two bold espresso shots for a deeper cup.", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=85" },
  { id: "cappuccino", name: "Classic Cappuccino", category: "drinks", price: 32, description: "Double espresso finished with silky milk foam.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=85" },
  { id: "cafe-latte", name: "Cafe Latte", category: "drinks", price: 36, description: "Espresso balanced with plenty of steamed milk.", image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&w=800&q=85" },
  { id: "vanilla-latte", name: "Vanilla Latte", category: "drinks", price: 40, description: "Espresso, steamed milk and vanilla syrup.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=85" },
  { id: "caramel-latte", name: "Caramel Latte", category: "drinks", price: 42, description: "Espresso and steamed milk with caramel sweetness.", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=85" },
  { id: "flat-white", name: "Flat White", category: "drinks", price: 34, description: "Ristretto-style espresso with smooth microfoam.", image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=85" },
  { id: "mocha", name: "Cafe Mocha", category: "drinks", price: 42, description: "Espresso, dark chocolate and steamed milk.", image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=85" },
  { id: "chai-latte", name: "Chai Latte", category: "drinks", price: 38, description: "Spiced chai and steamed milk, warm and aromatic.", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=85" },
  { id: "hot-chocolate", name: "Dark Hot Chocolate", category: "drinks", price: 38, description: "Rich dark chocolate and steamed milk.", image: "https://images.unsplash.com/photo-1542990253-a781e04c0082?auto=format&fit=crop&w=800&q=85" },
  { id: "vanilla-cake", name: "Vanilla Celebration Cake", category: "cakes", price: 450, description: "Soft vanilla sponge with vanilla buttercream.", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=85" },
  { id: "chocolate-cake", name: "Chocolate Fudge Cake", category: "cakes", price: 480, description: "Dark chocolate sponge with glossy fudge icing.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85" },
  { id: "red-velvet-cake", name: "Red Velvet Cake", category: "cakes", price: 500, description: "Cocoa-red sponge with smooth cream cheese frosting.", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=85" },
  { id: "lemon-cake", name: "Lemon Butter Cake", category: "cakes", price: 460, description: "Bright lemon sponge with citrus buttercream.", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=85" },
  { id: "carrot-cake", name: "Spiced Carrot Cake", category: "cakes", price: 490, description: "Warm-spiced carrot cake with cream cheese icing.", image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=85" }
];

const cartKey = "neosBakeryCart";
let cart = JSON.parse(localStorage.getItem(cartKey) || "[]");

function money(value) {
  return `R ${Number(value).toFixed(2)}`;
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function saveCart() {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = getCartCount());
  renderCart();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart();
  openCart();
  showToast(`${product.name} added to your order`);
}

function updateQuantity(id, change) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function renderCart() {
  const items = document.querySelector(".cart-items");
  const total = document.querySelector(".cart-total strong");
  if (!items) return;

  if (cart.length === 0) {
    items.innerHTML = `<div class="empty-cart"><strong>Your order is empty</strong><p>Add a pastry or drink to get started.</p></div>`;
  } else {
    items.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <small>${money(item.price)}</small>
          <div class="qty-controls">
            <button type="button" onclick="updateQuantity('${item.id}', -1)" aria-label="Decrease ${item.name}">−</button>
            <span>${item.quantity}</span>
            <button type="button" onclick="updateQuantity('${item.id}', 1)" aria-label="Increase ${item.name}">+</button>
          </div>
        </div>
        <button class="remove-button" type="button" onclick="removeFromCart('${item.id}')" aria-label="Remove ${item.name}">×</button>
      </div>`).join("");
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (total) total.textContent = money(cartTotal);

  const summaryItems = document.querySelector(".order-summary-items");
  if (summaryItems) {
    summaryItems.innerHTML = cart.length
      ? cart.map(item => `${item.quantity} × ${item.name} — ${money(item.price * item.quantity)}`).join("<br>")
      : "No items selected";
  }
}

function openCart() {
  document.querySelector(".cart-drawer")?.classList.add("open");
  document.querySelector(".cart-overlay")?.classList.add("open");
}

function closeCart() {
  document.querySelector(".cart-drawer")?.classList.remove("open");
  document.querySelector(".cart-overlay")?.classList.remove("open");
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function submitOrder(event) {
  event.preventDefault();
  if (cart.length === 0) {
    showToast("Please add items to your order first");
    openCart();
    return;
  }
  const form = new FormData(event.currentTarget);
  const items = cart.map(item => `${item.quantity} × ${item.name}`).join("\n");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = [
    "Hello Neo's Bakery! I'd like to place an order:", "",
    items, "",
    `Total: ${money(total)}`, "",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Collection: ${form.get("collection")}`,
    `Preferred time: ${form.get("time") || "As soon as possible"}`,
    `Notes: ${form.get("notes") || "None"}`
  ].join("\n");
  window.open(`https://wa.me/27700000000?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

function renderProducts(filter = "all") {
  const grid = document.querySelector("[data-product-grid]");
  if (!grid) return;
  const visible = filter === "all" ? products : products.filter(product => product.category === filter);
  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="product-add" type="button" onclick="addToCart('${product.id}')" aria-label="Add ${product.name} to order" title="Add to order">
          <span aria-hidden="true">+</span>
        </button>
      </div>
      <div class="product-info">
        <div class="product-meta"><h3>${product.name}</h3><span class="price">${money(product.price)}</span></div>
        <p>${product.description}</p>
      </div>
    </article>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = getCartCount());
  renderCart();
  renderProducts();

  document.querySelector(".menu-button")?.addEventListener("click", () => {
    document.querySelector(".nav-links")?.classList.toggle("open");
  });

  document.querySelectorAll(".cart-button").forEach(button => button.addEventListener("click", openCart));
  document.querySelector(".close-button")?.addEventListener("click", closeCart);
  document.querySelector(".cart-overlay")?.addEventListener("click", closeCart);
  document.querySelector("[data-order-form]")?.addEventListener("submit", submitOrder);

  document.querySelectorAll(".category-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".category-chip").forEach(item => item.classList.remove("active"));
      chip.classList.add("active");
      renderProducts(chip.dataset.filter);
    });
  });

  document.querySelector("[data-enquiry-form]")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${form.get("name")}`);
    const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\nPhone: ${form.get("phone") || "Not provided"}\n\n${form.get("message")}`);
    window.location.href = `mailto:Neo'sbakery@gmail.com?subject=${subject}&body=${body}`;
  });
});
