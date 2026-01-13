let order = [];

function addToCart(item) {
  order.push(item);
  const cart = document.getElementById("cartItems");
  const li = document.createElement("li");
  li.textContent = item;
  cart.appendChild(li);
}

function sendOrder() {
  if (order.length === 0) {
    alert("Your order is empty!");
    return;
  }

  const message =
    "Hello Al Nasri Store,%0A" +
    "I would like to order:%0A- " +
    order.join("%0A- ");

  window.open("https://wa.me/252633626649?text=" + message, "_blank");
}
