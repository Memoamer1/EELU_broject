/* Navbar Scroll Effect */
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});

/* Product Filtering Logic */
function filterProducts(category) {
    const cards = document.querySelectorAll('.product-card');
    const btns = document.querySelectorAll('.filter-btn');
    
    // Update active button state
    btns.forEach(btn => {
        if(btn.innerText.toLowerCase().includes(category)) {
            btn.classList.add('active');
        } else if (category === 'all' && btn.innerText === 'All') {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Show/Hide products based on category
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            card.style.opacity = '1';
        } else {
            card.style.display = 'none';
        }
    });
}

/* ============================================
   SIZE SELECTION
   ============================================ */
function selectSize(btn) {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

/* ============================================
   PRODUCT DETAIL — GALLERY & QUANTITY
   ============================================ */
function changeImage(src, thumbEl) {
    const mainImg = document.getElementById('productMainImg');
    if (mainImg) {
        mainImg.src = src;
        mainImg.style.opacity = '0';
        setTimeout(() => { mainImg.style.opacity = '1'; }, 50);
    }
    // Update active thumb
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    if (thumbEl) thumbEl.classList.add('active');
}

function changeQty(delta) {
    const qtyEl = document.getElementById('qtyValue');
    if (qtyEl) {
        let val = parseInt(qtyEl.textContent) + delta;
        if (val < 1) val = 1;
        if (val > 10) val = 10;
        qtyEl.textContent = val;
    }
}

/* ============================================
   CART SYSTEM (localStorage)
   ============================================ */
function getCart() {
    return JSON.parse(localStorage.getItem('taherCart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('taherCart', JSON.stringify(cart));
}

function addToCart() {
    const title = document.getElementById('productTitle')?.textContent || 'Product';
    const priceText = document.getElementById('productPrice')?.textContent || 'EGP 0';
    const price = parseInt(priceText.replace(/[^0-9]/g, ''));
    const qty = parseInt(document.getElementById('qtyValue')?.textContent || '1');
    const sizeBtn = document.querySelector('.size-btn.active');
    const size = sizeBtn ? sizeBtn.textContent : 'M';
    const img = document.getElementById('productMainImg')?.src || '';

    const cart = getCart();
    
    // Check if same product + size exists
    const existing = cart.find(item => item.title === title && item.size === size);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ title, price, qty, size, img });
    }

    saveCart(cart);
    
    // Visual feedback
    const btn = document.querySelector('.add-to-cart-btn');
    if (btn) {
        const original = btn.textContent;
        btn.textContent = '✓ Added to Cart!';
        btn.style.background = '#27ae60';
        setTimeout(() => {
            btn.textContent = original;
            btn.style.background = '';
        }, 1500);
    }
}

/* ============================================
   PRODUCT CATALOG DATA
   ============================================ */
const productCatalog = {
    tshirt: {
        id: 'tshirt',
        title: 'Classic T-Shirt',
        price: 450,
        badge: 'NEW ARRIVAL',
        description: 'Elevate your everyday look with our Classic T-Shirt. Made from 100% premium Egyptian cotton for unmatched softness and durability. Features a relaxed fit with reinforced stitching for long-lasting wear.',
        images: ['tshirt.png', 'tshirt.png', 'tshirt.png'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        category: 'T-Shirts',
        material: '100% Egyptian Cotton',
        sku: 'THR-TS-001'
    },
    hoodie: {
        id: 'hoodie',
        title: 'Premium Hoodie',
        price: 850,
        badge: 'BEST SELLER',
        description: 'Stay warm in style with our Premium Hoodie. Crafted from a heavyweight cotton-blend fleece for ultimate comfort. Features a brushed interior, kangaroo pocket, and an adjustable drawstring hood for the perfect fit.',
        images: ['hoodie.png', 'hoodie.png', 'hoodie.png'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        category: 'Hoodies',
        material: 'Cotton-Blend Fleece',
        sku: 'THR-HD-002'
    },
    cap: {
        id: 'cap',
        title: 'Signature Cap',
        price: 250,
        badge: 'LIMITED EDITION',
        description: 'Complete your look with our Signature Cap. Made from durable twill cotton with an embroidered Taher logo. Features an adjustable strap for a comfortable, one-size-fits-all design.',
        images: ['cap.png', 'cap.png', 'cap.png'],
        sizes: ['One Size'],
        category: 'Caps',
        material: 'Twill Cotton',
        sku: 'THR-CP-003'
    }
};

/* ============================================
   LOAD PRODUCT PAGE DYNAMICALLY
   ============================================ */
function loadProductPage() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    
    // Only run on product page
    if (!document.getElementById('productTitle')) return;
    
    const product = productCatalog[productId];
    if (!product) {
        // Default to tshirt if no valid id
        loadProductData(productCatalog['tshirt']);
        return;
    }
    loadProductData(product);
}

function loadProductData(product) {
    // Title & price
    document.title = `Taher | ${product.title}`;
    document.getElementById('productTitle').textContent = product.title;
    document.getElementById('productPrice').textContent = `EGP ${product.price}`;
    document.getElementById('productBadge').textContent = product.badge;
    document.getElementById('productDesc').textContent = product.description;

    // Main image
    const mainImg = document.getElementById('productMainImg');
    mainImg.src = product.images[0];
    mainImg.alt = product.title;

    // Thumbnails
    const thumbsContainer = document.getElementById('productThumbs');
    thumbsContainer.innerHTML = '';
    product.images.forEach((img, i) => {
        const thumb = document.createElement('div');
        thumb.className = 'thumb' + (i === 0 ? ' active' : '');
        thumb.onclick = function() { changeImage(img, this); };
        thumb.innerHTML = `<img src="${img}" alt="View ${i + 1}">`;
        thumbsContainer.appendChild(thumb);
    });

    // Size buttons
    const sizeContainer = document.getElementById('sizeSelector');
    sizeContainer.innerHTML = '';
    product.sizes.forEach((size, i) => {
        const btn = document.createElement('button');
        btn.className = 'size-btn' + (i === (product.sizes.length > 1 ? 1 : 0) ? ' active' : '');
        btn.textContent = size;
        btn.onclick = function() { selectSize(this); };
        sizeContainer.appendChild(btn);
    });

    // Meta info
    const metaContainer = document.getElementById('productMeta');
    metaContainer.innerHTML = `
        <div class="meta-item">
            <span class="meta-label">Category:</span>
            <span>${product.category}</span>
        </div>
        <div class="meta-item">
            <span class="meta-label">Material:</span>
            <span>${product.material}</span>
        </div>
        <div class="meta-item">
            <span class="meta-label">SKU:</span>
            <span>${product.sku}</span>
        </div>
    `;

    // Related products (all products except current)
    const relatedContainer = document.getElementById('relatedProducts');
    if (relatedContainer) {
        relatedContainer.innerHTML = '';
        Object.values(productCatalog).forEach(p => {
            if (p.id === product.id) return;
            relatedContainer.innerHTML += `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${p.images[0]}" alt="${p.title}">
                    </div>
                    <div class="product-info">
                        <h3>${p.title}</h3>
                        <p class="product-price">EGP ${p.price}</p>
                        <a href="product.html?id=${p.id}" class="btn btn-sm">View Details</a>
                    </div>
                </div>
            `;
        });
    }
}

/* ============================================
   CART PAGE RENDERING
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    loadProductPage();
    renderCart();
});

function renderCart() {
    const cartItemsEl = document.getElementById('cartItems');
    const cartEmptyEl = document.getElementById('cartEmpty');
    const cartContentEl = document.getElementById('cartContent');
    
    if (!cartItemsEl) return; // Not on cart page

    const cart = getCart();

    if (cart.length === 0) {
        cartEmptyEl.style.display = 'block';
        cartContentEl.style.display = 'none';
        return;
    }

    cartEmptyEl.style.display = 'none';
    cartContentEl.style.display = 'grid';

    cartItemsEl.innerHTML = '';
    let subtotal = 0;

    cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        cartItemsEl.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.img}" alt="${item.title}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.title}</h3>
                    <p class="item-size">Size: ${item.size}</p>
                    <p class="item-price">EGP ${item.price}</p>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-item-qty">
                        <button onclick="updateCartQty(${index}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="updateCartQty(${index}, 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
    });

    const shipping = 50;
    document.getElementById('cartSubtotal').textContent = `EGP ${subtotal}`;
    document.getElementById('cartShipping').textContent = `EGP ${shipping}`;
    document.getElementById('cartTotal').textContent = `EGP ${subtotal + shipping}`;
}

function updateCartQty(index, delta) {
    const cart = getCart();
    cart[index].qty += delta;
    if (cart[index].qty < 1) cart[index].qty = 1;
    if (cart[index].qty > 10) cart[index].qty = 10;
    saveCart(cart);
    renderCart();
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

/* ============================================
   CONTACT FORM HANDLER
   ============================================ */
function handleContactSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    if (form && success) {
        form.style.display = 'none';
        success.style.display = 'block';
    }
}
