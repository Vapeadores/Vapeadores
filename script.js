const products = {
  1: { name: "Vaper Bang king 85k", price: 17.00 },
  2: { name: "Cloud Beast Pro", price: 64.99 },
  3: { name: "Smok X-Priv", price: 79.99 }
};

let cart = JSON.parse(localStorage.getItem('cart')) || {};

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const total = document.getElementById('total');
  cartItems.innerHTML = '';
  let totalPrice = 0;

  for (const id in cart) {
    const item = products[id];
    const quantity = cart[id];
    const itemTotal = item.price * quantity;
    totalPrice += itemTotal;

    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} x${quantity} - $${itemTotal.toFixed(2)}
      <button onclick="eliminarItem(${id})">Eliminar</button>
    `;
    cartItems.appendChild(li);
  }

  total.textContent = `$${totalPrice.toFixed(2)}`;
  saveCart();
}

function agregarAlCarrito(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
}

function eliminarItem(id) {
  delete cart[id];
  updateCart();
}

function vaciarCarrito() {
  cart = {};
  updateCart();
}

function realizarCompra() {
  if (Object.keys(cart).length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  alert("Compra realizada correctamente (simulado)");
  vaciarCarrito();
}

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', function () {
    const id = this.parentElement.getAttribute('data-id');
    agregarAlCarrito(id);
  });
});

updateCart();