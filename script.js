// Product Data - Priscilla's Custom Squishy Collection
const products = [
    {
        id: 1,
        name: "Mozzarella Cheese Ball Bunny",
        category: "squishies",
        description: "A super squishy bunny made of the softest mozzarella cheese texture!",
        price: "$13.49",
        originalPrice: "$14.99",
        emoji: "🐰",
        texture: "Super soft and slow-rising, like fresh mozzarella cheese",
        feel: "Creamy smooth surface with a satisfying squish",
        size: "Medium (4 inches)",
        scent: "Sweet vanilla cream (Like the smell of the Sol de Janeiro 59)",
        features: ["Slow-rising", "Creamy texture", "Kawaii face", "Perfect for stress relief", "Slime inside to have extra squishyness!"]
    },
    {
        id: 2,
        name: "Goldy Cat",
        category: "squishies",
        description: "A shiny golden cat squishy that sparkles in the light!",
        price: "$11.69",
        originalPrice: "$12.99",
        emoji: "🐱",
        texture: "Metallic shimmer coating with glittery water inside",
        feel: "Smooth and slightly cool to touch with glitter finish",
        size: "Small (3 inches)",
        scent: "Salted caramel (Like the smell of the Sol de Janeiro 62)",
        features: ["Glitter finish", "Metallic sheen", "Lucky golden color", "Pocket-sized"]
    },
    {
        id: 3,
        name: "Alien Bob",
        category: "squishies",
        description: "Meet Bob, the friendliest alien squishy from outer space!",
        price: "$10.79",
        originalPrice: "$11.99",
        emoji: "👽",
        texture: "Galaxy-swirl pattern with ultra-soft memory foam",
        feel: "Cloud-like softness that molds to your hand",
        size: "Medium (4 inches)",
        scent: "Jasmine Vanilla (Like the smell of the Sol de Janeiro 76)",
        features: ["Glows in the dark", "Space-themed", "Extra squishy", "Unique design"]
    },
    {
        id: 4,
        name: "Sparkling Peach Cat",
        category: "squishies",
        description: "A peachy cat with glittery sparkles - the cutest combo!",
        price: "$12.59",
        originalPrice: "$13.99",
        emoji: "🍑",
        texture: "Velvety peach fuzz texture with embedded glitter",
        feel: "Soft and fuzzy like a real peach, with sparkle accents",
        size: "Medium (4 inches)",
        scent: "Fresh Peach (Like the smell of the Sol de Janeiro Beijos de Sol)",
        features: ["Fluffy and Fuzzy texture", "Peach scented", "Glitter accents", "Dual color design"]
    },
    {
        id: 5,
        name: "Peach Crunch Squishy",
        category: "crunch",
        description: "A crunchy peach squishy that makes the most satisfying sound when you squeeze it!",
        price: "$14.39",
        originalPrice: "$15.99",
        emoji: "🍬",
        texture: "Crunchy peach colored beads with a peachy pink colored coating",
        feel: "Satisfying crunch sensation with soft outer layer",
        size: "Medium (4 inches)",
        scent: "Fresh Peach (Like the smell of the Sol de Janeiro Beijos de Sol)",
        features: ["Crunchy sound", "Soft velvety coating", "Stress-relieving crunch", "Perfect sensory toy", "Vacuumed"]
    },
    {
        id: 6,
        name: "Alien Crunch Squishy",
        category: "crunch",
        description: "Bob's crunchy cousin - makes out-of-this-world crunch sounds!",
        price: "$13.49",
        originalPrice: "$14.99",
        emoji: "🌌",
        texture: "Crunchy galaxy themed beads with starry glitter inside",
        feel: "Crunchy and squishy with space-age texture",
        size: "Medium (4 inches)",
        scent: "Jasmine Vanilla (Like the smell of the Sol de Janeiro 76)",
        features: ["Galaxy crunch", "Glows in the dark", "Starry glitter", "Space-themed", "Unique crunch sensation", "Vacuumed"]
    },
    {
        id: 7,
        name: "Gold Mine Crunch Squishy",
        category: "crunch",
        description: "Strike gold with this sparkling crunchy squishy that shines and crunches!",
        price: "$15.29",
        originalPrice: "$16.99",
        emoji: "✨",
        texture: "Crunchy golden bingso beads with a special glow in the dark sparkle",
        feel: "Premium crunch with luxurious metallic coating",
        size: "Medium (4.5 inches)",
        scent: "Floral and Fruity (Like the smell of the Sol de Janeiro 68)",
        features: ["Golden crunch", "Golden glitter", "Luxurious feel", "Lucky charm", "Vacuumed"]
    },
    {
        id: 8,
        name: "Character Balloons",
        category: "balloons",
        description: "Adorable character-shaped balloons perfect for decorations and gifts!",
        price: "$5.39",
        originalPrice: "$5.99",
        emoji: "🎈",
        texture: "Smooth and shiny foil material",
        feel: "Light and airy",
        size: "Large (18 inches)",
        scent: "No scent",
        features: ["Long-lasting float time", "Character designs", "Perfect for gifts", "Decorative", "Helium-fillable"]
    },
    {
        id: 9,
        name: "Personalized Shell Keychains",
        category: "balloons",
        description: "Beautiful seashell keychains that can be personalized with your name or special message!",
        price: "$13.49",
        originalPrice: "$14.99",
        emoji: "🐚",
        texture: "Smooth and glossy shell finish with natural patterns",
        feel: "Smooth and polished to touch with slight natural ridges",
        size: "Small (2.5 inches)",
        scent: "Fresh coconut (Like the smell of the Sol de Janeiro 39)",
        features: ["Customizable with name/message", "Natural shell patterns", "Durable metal ring", "Perfect gift", "Beach vibes", "Personalized in shop, not online", "Will be sent straight to your door the next day!"],
    },
    {
        id: 10,
        name: "Bluey the Bear Taba Squishy",
        category: "taba",
        description: "A super squishy Taba Squishy inspired by the cartoon character Bluey, but as a bear!",
        price: "$16.19",
        originalPrice: "$17.99",
        emoji: "🐻💙",
        texture: "Extremely soft and velvety",
        feel: "Cuddly and comforting",
        size: "Large (6 inches) plus bag outside",
        scent: "Sweet Blueberry Scent",
        features: ["Limited edition", "Special Blueberry scent", "Crackly bag outside the squishy", "Collectible item"]
    },
    {
        id: 11,
        name: "Rachel the Green Bear Taba Squishy",
        category: "taba",
        description: "A friendly green bear taba squishy, soft and huggable!",
        price: "$16.19",
        originalPrice: "$17.99",
        emoji: "🐻💚",
        texture: "Soft and fluffy",
        feel: "Gentle and comforting",
        size: "Large (6 inches) plus bag outside",
        scent: "Green apple",
        features: ["Adorable design", "Vibrant green color", "Soft and furry texture", "Comes with a tiny bow on it's ear", "Collectible item", "Limited edition"]
    },
    {
        id: 12,
        name: "Amie the Green Armadillo Taba Squishy",
    category: "taba",
    description: "Amie the armadillo is a cute green taba squishy with a unique texture!",
    price: "$17.09",
    originalPrice: "$18.99",
        emoji: "🦔💚",
        texture: "Detailed textured shell design and soft and fuzzy body",
        feel: "Interesting and tactile",
        size: "Large (6 inches) plus bag outside",
        scent: "Fresh lime",
        features: ["Unique armadillo design", "Tactile texture", "Bright green color", "Durable and fun", "Collectible item", "Removable shell for when used in bag", "Limited edition"]
    },
    {
        id: 13,
        name: "Character Plushies",
        category: "balloons",
        description: "Soft and cuddly character plushies, perfect for hugging!",
        price: "$19.99",
        originalPrice: "$22.21",
        emoji: "🧸",
        texture: "Soft and fuzzy",
        feel: "Cuddly and comforting",
        size: "Large (12 inches)",
        scent: "Different scents based on different characters: Sweet vanilla cream, Salted Caramel, Jasmine Vanilla, and Fresh Peach",
        features: ["Adorable character design", "Extremely soft material", "Great for all ages", "Collectible", "Has a heart shaped hot/cold pack inside the zipper of the plush to make it warm or cold"]
    },
    {
        id: 14,
        name: "Monzarella Cheese Ball Bunny purse",
        category: "balloons",
        description: "A super soft and fluffy purse in the shape of a mozzarella cheese ball bunny.",
        price: "$22.50",
        originalPrice: "$25.00",
        emoji: "🐰👜",
        texture: "Fluffy and fuzzy fur",
        feel: "Extremely soft and plush",
        size: "Medium (10 inches)",
        scent: "No scent",
        features: ["Adorable design", "Spacious interior", "Perfect accessory", "Has bunny ears!", "Washable"]
    },
    {
        id: 15,
        name: "Butter Gloss Balm",
        category: "beauty",
        description: "A hydrating and glossy lip balm that gives a beautiful shine.",
        price: "$14.39",
        originalPrice: "$15.99",
        emoji: "💄",
        texture: "Smooth and buttery",
        feel: "Non-sticky and moisturizing",
        size: "0.35 oz",
        scent: "Different scents based on different shades: Rose All Day (Roses), Petal Pout (Carnations), Cocoa Bombshell (Hot cocoa), Cherry Kiss (Cherry), Cranberry Crown (Sweet berry mix), and Cashmere Cream (Vanilla cream)",
        features: ["Hydrating formula", "High-shine finish", "Comes in 6 different shades: Rose All Day (Pinky Red), Petal Pout (Sheer Pink), Cocoa Bombshell (Sheer Brown), Cherry Kiss (Sheer Red), Cranberry Crown (Red), and Cashmere Cream (Nude)", "Cruelty-free", "Vegan", "Free charm!"]
    },
    {
        id: 16,
        name: "Girl Talk Lip Liner",
        category: "beauty",
        description: "A creamy, long-lasting lip liner to define your lips.",
        price: "$15.29",
        originalPrice: "$16.99",
        emoji: "👄",
        texture: "Creamy and smooth",
        feel: "Glides on easily",
        size: "0.05 oz",
        scent: "Unscented",
        features: ["12 hrs Long-lasting formula", "Prevents lipstick from feathering", "Highly pigmented", "Cruelty-free", "Comes in 4 different shades: Rose Muave (Pinky Muave), Cherry Bomb (Dark Cherry Red), Choco Blast (Dark Red-ish Brown), and Fresh Berries (Pinky Berry)"]
    },
    {
        id: 17,
        name: "Tropical Blast Glowy Lip Oil",
        category: "beauty",
        description: "A nourishing lip oil for a glossy, glowy finish.",
        price: "$20.69",
        originalPrice: "$22.99",
        emoji: "🌺",
        texture: "Lightweight oil",
        feel: "Smooth and hydrating, not sticky",
        size: "0.27 fl oz",
        scent: "Different scents based on different shades: Mango Juice (Mango), Lemonade (Lemon lime), Strawberry Cocktail (Strawberry), and Raspberry Fiz (Raspberry)",
        features: ["Infused with fruit extracts", "Provides a healthy glow", "Nourishes and softens lips", "Vegan", "Comes in 4 different fruity shades: Mango Juice (Sheer shimmery gold), Lemonade (Clear glass yellow), Strawberry Cocktail (Pink-ish Red), and Raspberry Fiz (Sheer red)", "Could wear overnight for extra glow the next morning!"]
    },
    {
        id: 18,
        name: "Mini Bluey Taba Squishy",
        category: "taba",
        description: "A mini version of the super squishy Taba Squishy inspired by Bluey, but as a bear!",
        price: "$8.99",
        originalPrice: "$9.99",
        emoji: "🐻💙",
        texture: "Extremely soft and velvety",
        feel: "Cuddly and comforting",
        size: "Small (3 inches) plus bag outside",
        scent: "Sweet Blueberry Scent",
        features: ["Mini version", "Limited edition", "Special Blueberry scent", "Collectible item"]
    },
    {
        id: 19,
        name: "Mini Rachel Taba Squishy",
        category: "taba",
        description: "A mini version of the friendly green bear taba squishy, soft and huggable!",
        price: "$8.99",
        originalPrice: "$9.99",
        emoji: "🐻💚",
        texture: "Soft and fluffy",
        feel: "Gentle and comforting",
        size: "Small (3 inches) plus bag outside",
        scent: "Green apple",
        features: ["Mini version", "Adorable design", "Vibrant green color", "Soft and furry texture", "Collectible item", "Limited edition"]
    },
    {
        id: 20,
        name: "Mini Amie Taba Squishy",
        category: "taba",
        description: "A mini version of Amie the armadillo, a cute green taba squishy with a unique texture!",
        price: "$9.89",
        originalPrice: "$10.99",
        emoji: "🦔💚",
        texture: "Detailed textured shell design and soft and fuzzy body",
        feel: "Interesting and tactile",
        size: "Small (3 inches) plus bag outside",
        scent: "Fresh lime",
        features: ["Mini version", "Unique armadillo design", "Tactile texture", "Bright green color", "Durable and fun", "Collectible item", "Limited edition"]
    }
];

// Cart State
let cart = [];

// DOM Elements
const cartIcon = document.getElementById('cartIcon');
const cartDropdown = document.getElementById('cartDropdown');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const closeCart = document.getElementById('closeCart');
const clearCart = document.getElementById('clearCart');

// Initialize
function init() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
}

// Render Products by Category
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return; // Exit if productsGrid doesn't exist

    const categories = {
    squishies: { title: "🧸 Soft Squishies", products: [] },
    crunch: { title: "✨ Crunch Squishies", products: [] },
    balloons: { title: "🎈 Others", products: [] },
    taba: { title: "😊 Taba Squishies", products: [] },
    beauty: { title: "💄 Beauty", products: [] }
};

    // Group products by category
    products.forEach(product => {
        if (categories[product.category]) {
            categories[product.category].products.push(product);
        }
    });

    // Render categories
    let html = '';
    for (const [key, category] of Object.entries(categories)) {
        html += `
                <div class="category-section">
                    <h3 class="category-title">${category.title}</h3>
                    <div class="products-grid category-grid">
                        ${category.products.map(product => `
                            <div class="product-card" data-id="${product.id}" onclick="openProductModal(${product.id})">
                                <div class="product-image">${product.emoji}</div>
                                <div class="product-info">
                                    <h3 class="product-name">${product.name}</h3>
                                    <p class="product-description">${product.description}</p>
                                    <p class="product-price">
                                        ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                                        ${product.price}
                                    </p>
                                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                                        <span>🛍️</span> Add to Bag
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
    }

    productsGrid.innerHTML = html;
}

// Open Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.id = 'productModal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeProductModal()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeProductModal()">×</button>
            <div class="modal-body">
                <div class="modal-image">${product.emoji}</div>
                <div class="modal-details">
                    <h2 class="modal-title">${product.name}</h2>
                    <p class="modal-price">
                        ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                        ${product.price}
                    </p>
                    <p class="modal-description">${product.description}</p>
                    
                    <div class="detail-section">
                        <h4>✨ Texture</h4>
                        <p>${product.texture}</p>
                    </div>
                    
                    <div class="detail-section">
                        <h4>🤲 How It Feels</h4>
                        <p>${product.feel}</p>
                    </div>
                    
                    <div class="detail-row">
                        <div class="detail-section">
                            <h4>📏 Size</h4>
                            <p>${product.size}</p>
                        </div>
                        <div class="detail-section">
                            <h4>🌸 Scent</h4>
                            <p>${product.scent}</p>
                        </div>
                    </div>
                    
                    <div class="detail-section">
                        <h4>⭐ Special Features</h4>
                        <ul class="feature-list">
                            ${product.features.map(f => `<li>${f}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <button class="modal-add-btn" onclick="addToCart(${product.id}); closeProductModal();">
                        <span>🛍️</span> Add to My Tote Bag
                    </button>

                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Close Product Modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}



// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            quantity: 1
        });
    }
    
    updateCartUI();
    showCartNotification();
    
    // Animate cart icon
    cartIcon.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your tote bag is empty! 🛍️</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-info">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-qty">Qty: ${item.quantity}</p>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
            </div>
        `).join('');
    }
}

// Show Cart Notification
function showCartNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #FFB6C1 0%, #FF69B4 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: 600;
        box-shadow: 0 8px 24px rgba(255, 182, 193, 0.5);
        z-index: 10000;
        animation: slideUp 0.3s ease;
    `;
    notification.textContent = 'Added to your tote bag! 🎀';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Toggle Cart Dropdown
function toggleCart() {
    cartDropdown.classList.toggle('active');
}

// Close Cart
function closeCartDropdown() {
    cartDropdown.classList.remove('active');
}

// Clear Cart
function clearCartItems() {
    cart = [];
    updateCartUI();
}

// Setup Event Listeners
function setupEventListeners() {
    cartIcon.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', closeCartDropdown);
    clearCart.addEventListener('click', clearCartItems);

    // Settings dropdown
    settingsIcon.addEventListener('click', toggleSettings);
    closeSettings.addEventListener('click', closeSettingsDropdown);

    // Theme buttons
    const themeButtons = document.querySelectorAll('.theme-btn');
    themeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const theme = e.target.dataset.theme || e.target.classList[1];
            applyTheme(theme);
        });
    });

    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartIcon.contains(e.target) && !cartDropdown.contains(e.target)) {
            closeCartDropdown();
        }
        if (!settingsIcon.contains(e.target) && !settingsDropdown.contains(e.target)) {
            closeSettingsDropdown();
        }
    });
}

// Toggle Settings Dropdown
function toggleSettings() {
    settingsDropdown.classList.toggle('active');
}

// Close Settings Dropdown
function closeSettingsDropdown() {
    settingsDropdown.classList.remove('active');
}

// Apply Theme
function applyTheme(theme) {
    const root = document.documentElement;

    switch(theme) {
        case 'light-blue':
            root.style.setProperty('--baby-pink', '#E3F2FD');
            root.style.setProperty('--light-pink', '#BBDEFB');
            root.style.setProperty('--medium-pink', '#90CAF9');
            root.style.setProperty('--hot-pink', '#42A5F5');
            root.style.setProperty('--deep-pink', '#1E88E5');
            root.style.setProperty('--cream', '#F5F9FF');
            root.style.setProperty('--shadow', 'rgba(66, 165, 245, 0.3)');
            document.body.style.background = 'linear-gradient(135deg, #E3F2FD 0%, #F5F9FF 50%, #BBDEFB 100%)';
            break;
        case 'light-purple':
            root.style.setProperty('--baby-pink', '#F3E5F5');
            root.style.setProperty('--light-pink', '#E1BEE7');
            root.style.setProperty('--medium-pink', '#CE93D8');
            root.style.setProperty('--hot-pink', '#AB47BC');
            root.style.setProperty('--deep-pink', '#8E24AA');
            root.style.setProperty('--cream', '#F8F4FA');
            root.style.setProperty('--shadow', 'rgba(171, 71, 188, 0.3)');
            document.body.style.background = 'linear-gradient(135deg, #F3E5F5 0%, #F8F4FA 50%, #E1BEE7 100%)';
            break;
        case 'light-mint':
            root.style.setProperty('--baby-pink', '#E8F5E9');
            root.style.setProperty('--light-pink', '#C8E6C9');
            root.style.setProperty('--medium-pink', '#A5D6A7');
            root.style.setProperty('--hot-pink', '#66BB6A');
            root.style.setProperty('--deep-pink', '#43A047');
            root.style.setProperty('--cream', '#F1F8F3');
            root.style.setProperty('--shadow', 'rgba(102, 182, 106, 0.3)');
            document.body.style.background = 'linear-gradient(135deg, #E8F5E9 0%, #F1F8F3 50%, #C8E6C9 100%)';
            break;
        case 'iridescent':
            root.style.setProperty('--baby-pink', '#E0F7FA');
            root.style.setProperty('--light-pink', '#F3E5F5');
            root.style.setProperty('--medium-pink', '#FFF9C4');
            root.style.setProperty('--hot-pink', '#FFEBEE');
            root.style.setProperty('--deep-pink', '#9FA8DA');
            root.style.setProperty('--cream', '#F8F9FF');
            root.style.setProperty('--shadow', 'rgba(159, 168, 218, 0.3)');
            document.body.style.background = 'linear-gradient(135deg, #E0F7FA 0%, #F3E5F5 25%, #FFF9C4 50%, #FFEBEE 75%, #E8EAF6 100%)';
            document.body.style.backgroundSize = '400% 400%';
            document.body.style.animation = 'iridescent-gradient 15s ease infinite';
            break;
        case 'cream-yellow':
            root.style.setProperty('--baby-pink', '#FFFCEC');
            root.style.setProperty('--light-pink', '#FFF9D6');
            root.style.setProperty('--medium-pink', '#FFF5C2');
            root.style.setProperty('--hot-pink', '#FFEDB0');
            root.style.setProperty('--deep-pink', '#F7DDA0');
            root.style.setProperty('--cream', '#FFFDF5');
            root.style.setProperty('--shadow', 'rgba(255, 245, 214, 0.3)');
            document.body.style.background = 'linear-gradient(135deg, #FFFCEC 0%, #FFFDF5 50%, #FFF9D6 100%)';
            break;
        default:
            // Reset to default pink theme
            root.style.setProperty('--baby-pink', '#FFE4E9');
            root.style.setProperty('--light-pink', '#FFD1DC');
            root.style.setProperty('--medium-pink', '#FFB6C1');
            root.style.setProperty('--hot-pink', '#FF69B4');
            root.style.setProperty('--deep-pink', '#FF1493');
            root.style.setProperty('--cream', '#FFF5F7');
            root.style.setProperty('--shadow', 'rgba(255, 182, 193, 0.3)');
            document.body.style.background = 'linear-gradient(135deg, var(--baby-pink) 0%, var(--cream) 50%, var(--light-pink) 100%)';
            document.body.style.backgroundSize = '';
            document.body.style.animation = '';
    }

    closeSettingsDropdown();
}

// Add iridescent animation
const iridescentStyle = document.createElement('style');
iridescentStyle.textContent = `
    @keyframes iridescent-gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
`;
document.head.appendChild(iridescentStyle);

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
    }
`;
document.head.appendChild(style);



// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    init();

    // Get settings elements
    window.settingsIcon = document.getElementById('settingsIcon');
    window.settingsDropdown = document.getElementById('settingsDropdown');
    window.closeSettings = document.getElementById('closeSettings');
});
