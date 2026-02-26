let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  document.getElementById("cart-count").innerText = cart.length;
}

function checkout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  let message = "Hola Blame Boxing! Quiero ordenar:%0A";

  cart.forEach(item => {
    message += `- ${item.name} ($${item.price})%0A`;
  });

  let total = cart.reduce((sum, item) => sum + item.price, 0);
  message += `%0ATotal: $${total}`;

  window.open(`https://wa.me/593999999999?text=${message}`);
}
