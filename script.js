// ====== CART SYSTEM ======
let cart = JSON.parse(localStorage.getItem('cart')) || [];

updateCartCount();

// ===== ADD TO CART =====
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to your cart!`);
}

// ===== UPDATE CART COUNT ON NAVBAR =====
function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

// ===== SHOW CART (cart.html) =====
if (window.location.pathname.includes('cart.html')) {
  const cartContainer = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  function renderCart() {
    cartContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
      cartContainer.innerHTML = '<p>Your cart is empty 🛍️</p>';
      totalEl.textContent = '';
      checkoutBtn.style.display = 'none';
      return;
    }

    cart.forEach((item, index) => {
      const subtotal = item.price * item.qty;
      total += subtotal;

      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `
        <h4>${item.name}</h4>
        <p>Rp${item.price.toLocaleString()} x ${item.qty}</p>
        <p><strong>Subtotal:</strong> Rp${subtotal.toLocaleString()}</p>
        <button onclick="removeItem(${index})">Remove</button>
      `;
      cartContainer.appendChild(div);
    });

    totalEl.textContent = `Total: Rp${total.toLocaleString()}`;
  }

  window.removeItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
  };

  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert('Your cart is empty!');
    alert('Thank you for shopping at Nayra Bloom 💖 Your order is being processed!');
    localStorage.removeItem('cart');
    cart = [];
    renderCart();
    updateCartCount();
  });

  renderCart();
}
