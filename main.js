// --- Cart Logic ---

let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
let total = 0;
let itemCount = 0;

// Add item to cart
function addToCart(productCard) {
  const name = productCard.querySelector(".product-name").textContent;
  const priceText = productCard.querySelector(".product-price").textContent;
  const price = parseFloat(priceText.replace("$", ""));
  const imgSrc = productCard.querySelector(".product-image").src;

  const existingItem = cartItems.find((item) => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({
      name,
      price,
      quantity: 1,
      image: imgSrc,
    });
  }

  updateLocalStorage();
  updateCartDisplay();
}

//remove From cart
function removeItem(name){
  cartItems = cartItems.filter((item) => item.name !== name)
  updateCartDisplay();
  updateLocalStorage();
}

// Update the cart display
function updateCartDisplay() {
  const cartList = document.getElementById("cart-items");
  const totalElement = document.getElementById("total-price");
  const countElement = document.getElementById("cart-count");

  cartList.innerHTML = "";

  total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  // Update total and count
  totalElement.textContent = `$${total.toFixed(2)}`;
  countElement.textContent = itemCount;

  cartItems.forEach((item, index) => {
    const li = document.createElement("li");
    li.classList = "cart-item";
    li.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price}</div>
      </div>
      <div class="quantity-controls">
        <button onclick="changeQuantity(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index}, 1)">+</button>
      </div>
      <button class="remove-item" onclick="removeItem(${index})">X</button>
    `;
    cartList.appendChild(li);
  });
  totalElement.textContent = total.toFixed();
  countElement.textContent = itemCount;
}

// Change quantity
function changeQuantity(index, change) {
  cartItems[index].quantity += change;
  if (cartItems[index].quantity <= 0) {
    cartItems.splice(index, 1);
  }
  updateLocalStorage();
  updateCartDisplay();
}



// Remove item
function removeItem(index) {
  cartItems.splice(index, 1);
  updateLocalStorage();
  updateCartDisplay();
}

// Save to local storage
function updateLocalStorage() {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
}

//Load card on page refresh
window.onload = function ()
{
  updateCartDisplay();
}
// Cart open and close
let cartIcon = document.querySelector(".cart-icon");
let cartModel = document.querySelector(".cart-model");
let cartClose = document.querySelector(".close-btn");

cartIcon.onclick = () => {
  cartModel.classList.add("open-cart");
  updateCartDisplay();
};

cartClose.onclick = () => {
  cartModel.classList.remove("open-cart");
};

// Initialize on load
updateCartDisplay();
