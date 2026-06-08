// Initialize cart from localStorage, or empty array if none exists
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to update nav bar counts across all pages
function updateCartCount() {
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = cart.length;
    }
}

// Product Page Logic: Add item to cart
const addToCartBtn = document.getElementById('add-to-cart-btn');
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
        const item = {
            name: "Minimalist Desk Mat",
            price: "$49.00 NZD"
        };
        cart.push(item);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert('Item added to cart!');
    });
}

// Cart Page Logic: Render items
const cartContent = document.getElementById('cart-content');
if (cartContent) {
    if (cart.length === 0) {
        cartContent.innerHTML = "<p>Your cart is currently empty.</p>";
    } else {
        cartContent.innerHTML = ""; // Clear placeholder
        cart.forEach((item, index) => {
            cartContent.innerHTML += `
                <div class="cart-item">
                    <div>
                        <h3>${item.name}</h3>
                        <p>${item.price}</p>
                    </div>
                    <button class="btn" style="padding: 5px 10px;" onclick="removeItem(${index})">Remove</button>
                </div>
            `;
        });
    }
}

// Function to remove item from cart
window.removeItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    location.reload(); // Refresh page to re-render changes
}

// Run count update on page load
updateCartCount();