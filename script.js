let cartCount = 0;

function addToCart() {
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
  alert("Item added to cart!");
}

function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const msg = document.getElementById("message").value;

  if (!name || !email || !msg) {
    alert("Please fill all fields!");
    return false;
  }
  alert("Thank you, your message has been sent!");
  return true;
}
