
// ======================================
// RED VELVET ICE CREAM - JAVASCRIPT
// ======================================

// ข้อมูลสินค้า
const products = [
    {
        id: 1,
        name: "Strawberry Dream",
        description: "ไอศกรีมสตรอว์เบอร์รี หอมหวาน สดชื่น พร้อมรสชาติผลไม้แท้",
        price: 89,
        image: "images/Strawberry Dream.jpg"
    },
    {
        id: 2,
        name: "Vanilla Heaven",
        description: "ไอศกรีมวานิลลา เนื้อเนียนนุ่ม หอมละมุนทุกคำ",
        price: 79,
        image: "images/Vanilla Heaven.jpg"
    },
    {
        id: 3,
        name: "Chocolate Love",
        description: "ไอศกรีมช็อกโกแลตเข้มข้น สำหรับคนรักช็อกโกแลต",
        price: 99,
        image: "images/Chocolate Love.jpg"
    },
    {
        id: 4,
        name: "Blueberry Magic",
        description: "ไอศกรีมบลูเบอร์รี หวานอมเปรี้ยว สดชื่น",
        price: 95,
        image: "images/Blueberry Magic.jpg"
    },
    {
        id: 5,
        name: "Mango Paradise",
        description: "ไอศกรีมมะม่วง หอมหวานสไตล์ทรอปิคอล",
        price: 85,
        image: "images/Mango Paradise.jpg"
    },
    {
        id: 6,
        name: "Cookies & Cream",
        description: "ไอศกรีมคุกกี้แอนด์ครีม เนื้อครีมเข้มข้น",
        price: 109,
        image: "images/Cookies & Cream.jpg"
    }
];

// ======================================
// NAVBAR
// ======================================

const navbar = document.getElementById("navbar");

if (navbar) {
    const currentPage = location.pathname.split("/").pop() || "index.html";

    navbar.className = "navbar";

    navbar.innerHTML = `
        <a href="index.html" class="logo">
            RED VELVET<span>.</span>
        </a>

        <nav class="nav-links">
            <a href="index.html" class="${currentPage === "index.html" ? "active" : ""}">หน้าแรก</a>
            <a href="products.html" class="${currentPage === "products.html" ? "active" : ""}">เมนูไอศกรีม</a>
            <a href="cart.html" class="cart-link">
                🛒 ตะกร้า (<span id="cart-count">0</span>)
            </a>
        </nav>
    `;
}

// ======================================
// FOOTER
// ======================================

const footer = document.getElementById("footer");

if (footer) {
    footer.innerHTML = `
        <h2>RED VELVET.</h2>
        <p>Made with love, served with happiness.</p>
        <p>© 2026 RED VELVET ICE CREAM</p>
    `;
}

// ======================================
// CART STORAGE
// ======================================

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("redVelvetCart")) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("redVelvetCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = document.getElementById("cart-count");

    if (count) {
        const total = getCart().reduce(
            (sum, item) => sum + Number(item.quantity || 0), 0
        );

        count.textContent = total;
    }
}

// ======================================
// ADD TO CART
// ======================================

function addToCart(id, quantity = 1) {
    const product = products.find(item => item.id === Number(id));

    if (!product) return;

    const amount = Math.max(1, Number(quantity) || 1);
    const cart = getCart();

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += amount;
    } else {
        cart.push({
            id: product.id,
            quantity: amount
        });
    }

    saveCart(cart);

    alert("เพิ่ม " + product.name + " ลงในตะกร้าแล้ว ♡");
}

// ======================================
// PRODUCT CARD
// ======================================

function productCard(product) {
    return `
        <div class="product-card">

            <a href="detail.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </a>

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="price">฿${product.price}</div>

            <div class="product-actions">

                <a href="detail.html?id=${product.id}" class="btn-outline">
                    DETAILS
                </a>

                <button class="btn" onclick="addToCart(${product.id})">
                    ADD +
                </button>

            </div>
        </div>
    `;
}

// ======================================
// HOME PAGE
// ======================================

const featured = document.getElementById("featured-products");

if (featured) {
    featured.innerHTML = products
        .slice(0, 3)
        .map(productCard)
        .join("");
}

// ======================================
// PRODUCT LIST PAGE
// ======================================

const allProducts = document.getElementById("all-products");
const sortSelect = document.getElementById("sort-products");

function renderProducts() {

    if (!allProducts) return;

    let list = [...products];

    if (sortSelect && sortSelect.value === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sortSelect && sortSelect.value === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    allProducts.innerHTML = list.map(productCard).join("");
}

if (allProducts) {

    renderProducts();

    if (sortSelect) {
        sortSelect.addEventListener("change", renderProducts);
    }
}

// ======================================
// PRODUCT DETAIL PAGE
// ======================================

const detailContainer = document.getElementById("product-detail");

if (detailContainer) {

    const params = new URLSearchParams(location.search);
    const productId = Number(params.get("id")) || 1;

    const product = products.find(item => item.id === productId);

    if (product) {

        detailContainer.innerHTML = `
            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="detail-info">

                <span class="eyebrow">RED VELVET COLLECTION</span>

                <h1>${product.name}</h1>

                <p>${product.description}</p>

                <div class="detail-price">฿${product.price}</div>

                <p>♡ Freshly made with love</p>

                <div class="quantity-control">
                    <button id="minus" type="button">−</button>
                    <span id="quantity">1</span>
                    <button id="plus" type="button">+</button>
                </div>

                <button class="btn" id="detail-add" type="button">
                    ADD TO CART →
                </button>

                <a href="products.html" class="btn-outline">
                    BACK TO MENU
                </a>

            </div>
        `;

        let quantity = 1;

        const quantityDisplay = document.getElementById("quantity");

        document.getElementById("minus").onclick = () => {

            if (quantity > 1) {
                quantity--;
                quantityDisplay.textContent = quantity;
            }

        };

        document.getElementById("plus").onclick = () => {

            quantity++;
            quantityDisplay.textContent = quantity;

        };

        document.getElementById("detail-add").onclick = () => {

            addToCart(product.id, quantity);

        };

    } else {

        detailContainer.innerHTML = `
            <div class="empty-cart">
                <h2>ไม่พบสินค้า</h2>
                <a href="products.html" class="btn">กลับไปเลือกสินค้า</a>
            </div>
        `;

    }
}

// ======================================
// SHOPPING CART PAGE
// ======================================

const cartContainer = document.getElementById("cart-container");

function renderCart() {

    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>YOUR CART IS EMPTY ♡</h2>
                <p>ยังไม่มีสินค้าในตะกร้าของคุณ</p>

                <a href="products.html" class="btn">
                    START SHOPPING →
                </a>
            </div>
        `;

        return;
    }

    let subtotal = 0;

    const cartItems = cart.map(item => {

        const product = products.find(p => p.id === Number(item.id));

        if (!product) return "";

        const quantity = Number(item.quantity) || 1;
        const total = product.price * quantity;

        subtotal += total;

        return `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p>฿${product.price}</p>

                    <div class="cart-quantity">

                        <button onclick="changeQuantity(${product.id}, -1)">−</button>

                        <span>${quantity}</span>

                        <button onclick="changeQuantity(${product.id}, 1)">+</button>

                    </div>

                </div>

                <div>
                    <strong>฿${total}</strong>

                    <button class="remove-btn" onclick="removeFromCart(${product.id})">
                        ลบสินค้า
                    </button>
                </div>

            </div>
        `;

    }).join("");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0), 0
    );

    cartContainer.innerHTML = `
        <div class="cart-layout">

            <div class="cart-list">
                ${cartItems}
            </div>

            <div class="summary">

                <h3>ORDER SUMMARY</h3>

                <div class="summary-row">
                    <span>จำนวนสินค้า</span>
                    <span>${totalQuantity} ชิ้น</span>
                </div>

                <div class="summary-row">
                    <span>ยอดรวมสินค้า</span>
                    <span>฿${subtotal}</span>
                </div>

                <div class="summary-row">
                    <span>ค่าจัดส่ง</span>
                    <span>ฟรี</span>
                </div>

                <div class="summary-row summary-total">
                    <span>TOTAL</span>
                    <span>฿${subtotal}</span>
                </div>

                <button class="btn" onclick="checkout()">
                    CONFIRM ORDER →
                </button>

                <a href="products.html" class="btn-outline"
                   style="display:block;text-align:center;margin-top:12px;">
                    CONTINUE SHOPPING
                </a>

            </div>

        </div>
    `;
}

// ======================================
// CHANGE QUANTITY
// ======================================

function changeQuantity(id, amount) {

    let cart = getCart();

    const item = cart.find(p => p.id === Number(id));

    if (item) {

        item.quantity += Number(amount);

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== Number(id));
        }

    }

    saveCart(cart);
    renderCart();
}

// ======================================
// REMOVE PRODUCT
// ======================================

function removeFromCart(id) {

    const cart = getCart().filter(
        item => item.id !== Number(id)
    );

    saveCart(cart);
    renderCart();
}

// ======================================
// CHECKOUT
// ======================================

function checkout() {

    const cart = getCart();

    if (cart.length === 0) {
        alert("กรุณาเลือกสินค้าก่อนค่ะ");
        return;
    }

    const confirmOrder = confirm("ยืนยันคำสั่งซื้อหรือไม่?");

    if (confirmOrder) {

        alert(
            "ขอบคุณที่เลือก RED VELVET ICE CREAM ♡\nคำสั่งซื้อของคุณสำเร็จแล้ว (ตัวอย่าง)"
        );

        localStorage.removeItem("redVelvetCart");

        updateCartCount();
        renderCart();

    }
}

// ======================================
// INITIALIZE
// ======================================

updateCartCount();
renderCart();
