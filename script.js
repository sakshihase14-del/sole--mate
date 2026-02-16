/* --- JAVASCRIPT LOGIC --- */

// 1. Data Source (Prices converted to INR)
const products = [
    {
        id: 1,
        name: "Nike Air Zoom",
        category: "running",
        price: 9999, 
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "Adidas Ultraboost",
        category: "running",
        price: 11999, 
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "Vans Old Skool",
        category: "casual",
        price: 5499, 
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "Oxford Leather",
        category: "formal",
        price: 14999, 
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        name: "Converse All Star",
        category: "casual",
        price: 4599, 
        image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "Puma Nitro",
        category: "running",
        price: 8999, 
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
];

// 2. DOM Elements & State
let cartCount = 0;
const productGrid = document.getElementById('product-grid');
const countElement = document.getElementById('cart-count');

// 3. Function to render products
function renderProducts(filter = 'all') {
    productGrid.innerHTML = ''; // Clear existing content

    products.forEach(product => {
        // Check if product matches filter
        if (filter === 'all' || product.category === filter) {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            // Format price with commas (e.g., 9,999) using 'en-IN' locale
            const formattedPrice = product.price.toLocaleString('en-IN');

            // Create inner HTML for the card
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">₹${formattedPrice}</div>
                    <button class="add-btn" onclick="addToCart(this)">Add to Cart</button>
                </div>
            `;
            productGrid.appendChild(card);
        }
    });
}

// 4. Function to filter products
function filterProducts(category, event) {
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Add active class to clicked button if event is passed
    if(event){
        event.target.classList.add('active');
    }

    // Re-render grid
    renderProducts(category);
}

// 5. Add to Cart Logic
function addToCart(buttonElement) {
    cartCount++;
    countElement.textContent = cartCount;
    
    // Visual feedback on button
    const originalText = buttonElement.textContent;
    buttonElement.textContent = "Added!";
    buttonElement.style.background = "#27ae60"; // Green color
    
    setTimeout(() => {
        buttonElement.textContent = originalText;
        buttonElement.style.background = ""; // Reset to CSS default
    }, 1000);
}

// Initial Render on page load
renderProducts();