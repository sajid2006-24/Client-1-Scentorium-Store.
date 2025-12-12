// Product data (enhanced with more details)
let catalogProducts = [
    {
        id: 1,
        name: "Chanel No. 5 EDP For Women 100ML",
        price: 335,
        originalPrice: 450,
        category: "women",
        onSale: true,
        discount: 25,
        brand: "Chanel",
        size: "100ML",
        type: "EDP",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (6).jpg"
    },
    {
        id: 2,
        name: "Dior Sauvage EDT For Men 100ML",
        price: 285,
        category: "men",
        onSale: false,
        brand: "Dior",
        size: "100ML",
        type: "EDT",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (7).jpg"
    },
    {
        id: 3,
        name: "Tom Ford Black Orchid EDP 100ML",
        price: 245,
        originalPrice: 350,
        category: "unisex",
        onSale: true,
        discount: 30,
        brand: "Tom Ford",
        size: "100ML",
        type: "EDP",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (8).jpg"
    },
    {
        id: 4,
        name: "Versace Eros EDT For Men 100ML",
        price: 195,
        category: "men",
        onSale: false,
        brand: "Versace",
        size: "100ML",
        type: "EDT",
        image: "make a armaf brand scent bottle (5).jpg"
    },
    {
        id: 5,
        name: "Creed Aventus EDP For Men 100ML",
        price: 320,
        originalPrice: 400,
        category: "men",
        onSale: true,
        discount: 20,
        brand: "Creed",
        size: "100ML",
        type: "EDP",
        image: "creed-aventus-creed-edp-spray-33-oz-100-ml-m-3508441001114.jpg"
    },
    {
        id: 6,
        name: "Yves Saint Laurent Black Opium 90ML",
        price: 225,
        category: "women",
        onSale: false,
        brand: "YSL",
        size: "90ML",
        type: "EDP",
        image: "yves-saint-laurent-black-opium-extreme-edp-spray-17-oz-fragrances-3614272050808.jpg"
    },
    {
        id: 7,
        name: "Giorgio Armani Acqua di Gio 100ML",
        price: 170,
        originalPrice: 200,
        category: "men",
        onSale: true,
        discount: 15,
        brand: "Armani",
        size: "100ML",
        type: "EDT",
        image: "emporio-stronger-with-you-giorgio-armani-edt-spray-34-oz-100-ml-m-3605522040588.jpg"
    },
    {
        id: 8,
        name: "Lancôme La Vie Est Belle EDP 100ML",
        price: 280,
        category: "women",
        onSale: false,
        brand: "Lancôme",
        size: "100ML",
        type: "EDP",
        image: "la-vie-est-belle-lancome-edp-spray-33-oz-100-ml-w-3605532612751.jpg"
    },
    {
        id: 9,
        name: "Paco Rabanne 1 Million EDT 100ML",
        price: 165,
        originalPrice: 200,
        category: "men",
        onSale: true,
        discount: 18,
        brand: "Paco Rabanne",
        size: "100ML",
        type: "EDT",
        image: "paco-rabanne-1-million-edt-spray-68-oz-200-ml-m-3349668514502.jpg"
    },
    {
        id: 10,
        name: "Marc Jacobs Daisy EDT 100ML",
        price: 210,
        category: "women",
        onSale: false,
        brand: "Marc Jacobs",
        size: "100ML",
        type: "EDT",
        image: "marc-jacobs-ladies-daisy-edt-spray-17-oz-tester-fragrances-3386460065931.jpg"
    },
    {
        id: 11,
        name: "Burberry Brit For Men EDT 100ML",
        price: 145,
        originalPrice: 180,
        category: "men",
        onSale: true,
        discount: 19,
        brand: "Burberry",
        size: "100ML",
        type: "EDT",
        image: "make a armaf brand scent bottle (4).jpg"
    },
    {
        id: 12,
        name: "Jimmy Choo Eau de Parfum 100ML",
        price: 195,
        category: "women",
        onSale: false,
        brand: "Jimmy Choo",
        size: "100ML",
        type: "EDP",
        image: "make photo of scentorium perfume bottles 16_9 tiffany baby pink flower__make single one (2).jpg"
    },
    {
        id: 13,
        name: "Dolce & Gabbana The One EDP 100ML",
        price: 175,
        originalPrice: 220,
        category: "men",
        onSale: true,
        discount: 20,
        brand: "Dolce & Gabbana",
        size: "100ML",
        type: "EDP",
        image: "make real armaf brand scent bottle (3).jpg"
    },
    {
        id: 14,
        name: "Viktor & Rolf Flowerbomb EDP 100ML",
        price: 295,
        category: "women",
        onSale: false,
        brand: "Viktor & Rolf",
        size: "100ML",
        type: "EDP",
        image: "viktor-rolf-ladies-flowerbomb-edp-spray-17-oz-fragrances-8411061956830.jpg"
    },
    {
        id: 15,
        name: "Hermès Terre d'Hermès EDT 100ML",
        price: 385,
        originalPrice: 450,
        category: "men",
        onSale: true,
        discount: 14,
        brand: "Hermès",
        size: "100ML",
        type: "EDT",
        image: "terre-dhermes-hermes-edt-spray-33-oz-100-ml-m-3346131403398.jpg"
    },
    {
        id: 16,
        name: "Carolina Herrera Good Girl EDP 80ML",
        price: 275,
        category: "women",
        onSale: false,
        brand: "Carolina Herrera",
        size: "80ML",
        type: "EDP",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (7).jpg"
    },
    {
        id: 17,
        name: "Montblanc Legend EDT 100ML",
        price: 125,
        originalPrice: 160,
        category: "men",
        onSale: true,
        discount: 22,
        brand: "Montblanc",
        size: "100ML",
        type: "EDT",
        image: "afnan-mens-supremacy-not-only-intense-exdp-50-oz-fragrances-6290171072775.jpg"
    },
    {
        id: 18,
        name: "Kenzo Flower By Kenzo EDP 100ML",
        price: 155,
        category: "women",
        onSale: false,
        brand: "Kenzo",
        size: "100ML",
        type: "EDP",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (8).jpg"
    },
    {
        id: 19,
        name: "Jean Paul Gaultier Le Male EDT 125ML",
        price: 185,
        originalPrice: 225,
        category: "men",
        onSale: true,
        discount: 18,
        brand: "Jean Paul Gaultier",
        size: "125ML",
        type: "EDT",
        image: "jean-paul-gaultier-le-male-le-parfum-edp-spray-4-2-oz-m-fragrances-8435415039505.jpg"
    },
    {
        id: 20,
        name: "Thierry Mugler Angel EDP 50ML",
        price: 235,
        category: "women",
        onSale: false,
        brand: "Thierry Mugler",
        size: "50ML",
        type: "EDP",
        image: "thierry-mugler-ladies-alien-edp-spray-17-oz-tester-fragrances-3439602802243.jpg"
    },
    {
        id: 21,
        name: "Azzaro Wanted By Night EDP 100ML",
        price: 155,
        originalPrice: 190,
        category: "men",
        onSale: true,
        discount: 18,
        brand: "Azzaro",
        size: "100ML",
        type: "EDP",
        image: "afnan-mens-supremacy-silver-edp-spray-34-oz100ml-6290171000976.jpg"
    },
    {
        id: 22,
        name: "Elizabeth Arden Green Tea EDT 100ML",
        price: 85,
        category: "women",
        onSale: false,
        brand: "Elizabeth Arden",
        size: "100ML",
        type: "EDT",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (6).jpg"
    },
    {
        id: 23,
        name: "Issey Miyake L'Eau d'Issey EDT 125ML",
        price: 165,
        originalPrice: 200,
        category: "men",
        onSale: true,
        discount: 17,
        brand: "Issey Miyake",
        size: "125ML",
        type: "EDT",
        image: "afnan-mens-supremacy-in-heaven-edp-spray-34-oz100ml-fragrances-6290171002253.jpg"
    },
    {
        id: 24,
        name: "Cacharel Amor Amor EDT 100ML",
        price: 125,
        category: "women",
        onSale: false,
        brand: "Cacharel",
        size: "100ML",
        type: "EDT",
        image: "afnan-ladies-9am-femme-edp-spray-34-oz-fragrances-6290171072591.jpg"
    },
    {
        id: 25,
        name: "Lacoste Eau de Lacoste L.12.12 Blanc 100ML",
        price: 115,
        originalPrice: 145,
        category: "men",
        onSale: true,
        discount: 21,
        brand: "Lacoste",
        size: "100ML",
        type: "EDT",
        image: "make a armaf brand scent bottle (5).jpg"
    },
    {
        id: 26,
        name: "Clinique Happy EDP 100ML",
        price: 145,
        category: "women",
        onSale: false,
        brand: "Clinique",
        size: "100ML",
        type: "EDP",
        image: "giorgio-armani-ladies-my-way-edp-spray-05-oz-fragrances-3614272907744_1.jpg"
    },
    {
        id: 27,
        name: "Ralph Lauren Polo Blue EDT 125ML",
        price: 175,
        originalPrice: 210,
        category: "men",
        onSale: true,
        discount: 17,
        brand: "Ralph Lauren",
        size: "125ML",
        type: "EDT",
        image: "afnan-mens-supremacy-noir-edp-34-oz-fragrances-6290171001614.jpg"
    },
    {
        id: 28,
        name: "Estée Lauder Beautiful EDP 75ML",
        price: 195,
        category: "women",
        onSale: false,
        brand: "Estée Lauder",
        size: "75ML",
        type: "EDP",
        image: "christian-dior-ladies-dior-hypnotic-poison-edt-spray-34-oz-tester-100-ml-3348900005778.jpg"
    },
    {
        id: 29,
        name: "Davidoff Cool Water EDT 125ML",
        price: 95,
        originalPrice: 120,
        category: "men",
        onSale: true,
        discount: 21,
        brand: "Davidoff",
        size: "125ML",
        type: "EDT",
        image: "afnan-unisex-supermacy-gold-edp-spray-34-oz100ml-fragrances-6290171000983.jpg"
    },
    {
        id: 30,
        name: "Bvlgari Omnia Crystalline EDT 100ML",
        price: 165,
        category: "women",
        onSale: false,
        brand: "Bvlgari",
        size: "100ML",
        type: "EDT",
        image: "afnan-ladies-supremacy-edp-34-oz-fragrances-6290171002055.jpg"
    },
    // Trending section products
    {
        id: 31,
        name: "Midnight Elegance Eau de Parfum",
        price: 89.99,
        originalPrice: 129.99,
        category: "unisex",
        onSale: true,
        discount: 31,
        brand: "SCENTORIUM",
        size: "100ML",
        type: "EDP",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (6).jpg"
    },
    {
        id: 32,
        name: "Ocean Breeze Eau de Toilette",
        price: 67.99,
        originalPrice: 89.99,
        category: "unisex",
        onSale: true,
        discount: 24,
        brand: "DIOR",
        size: "100ML",
        type: "EDT",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (7).jpg"
    },
    {
        id: 33,
        name: "Royal Oak Cologne",
        price: 124.99,
        originalPrice: 159.99,
        category: "men",
        onSale: true,
        discount: 22,
        brand: "TOM FORD",
        size: "100ML",
        type: "EDC",
        image: "make photo of scentorium perfume bottles 16_9 tiffany__make single one (8).jpg"
    },
    {
        id: 34,
        name: "Noir Mystique Limited Edition",
        price: 199.99,
        originalPrice: 249.99,
        category: "women",
        onSale: true,
        discount: 20,
        brand: "CHANEL",
        size: "100ML",
        type: "EDP",
        image: "noir.png"
    },
    {
        id: 35,
        name: "Golden Amber Essence",
        price: 149.99,
        originalPrice: 189.99,
        category: "unisex",
        onSale: true,
        discount: 21,
        brand: "VERSACE",
        size: "100ML",
        type: "EDP",
        image: "make a armaf brand scent bottle (5).jpg"
    },
    // Today's Signature Selections products
    {
        id: 36,
        name: "Elegant Essentials Gift Set",
        price: 249.99,
        originalPrice: 340.00,
        category: "women",
        onSale: true,
        discount: 26,
        brand: "SCENTORIUM",
        size: "Gift Set",
        type: "Collection",
        image: "make photo of scentorium perfume bottles 16_9 tiffany baby pink flower__make single one (1).jpg"
    },
    {
        id: 37,
        name: "Royal Oak Cologne",
        price: 95.99,
        originalPrice: 159.99,
        category: "men",
        onSale: true,
        discount: 40,
        brand: "SCENTORIUM",
        size: "100ML",
        type: "EDC",
        image: "make a armaf brand scent bottle (4).jpg"
    },
    {
        id: 38,
        name: "Masculine Essence Collection",
        price: 294.99,
        originalPrice: 420.00,
        category: "men",
        onSale: true,
        discount: 30,
        brand: "SCENTORIUM",
        size: "Collection",
        type: "Gift Set",
        image: "noir.png"
    },
    {
        id: 39,
        name: "Golden Amber Essence Special Edition",
        price: 142.49,
        originalPrice: 189.99,
        category: "unisex",
        onSale: true,
        discount: 25,
        brand: "SCENTORIUM",
        size: "100ML",
        type: "EDP",
        image: "make a armaf brand scent bottle (5).jpg"
    }
];

// Initialize cart and wishlist from localStorage or script.js
let catalogCart = [];
let catalogWishlist = [];

// Try to get cart and wishlist from global variables or localStorage
if (typeof window.cart !== 'undefined') {
    catalogCart = [...window.cart];
} else if (localStorage.getItem('cart')) {
    catalogCart = JSON.parse(localStorage.getItem('cart'));
}

if (typeof window.wishlist !== 'undefined') {
    catalogWishlist = [...window.wishlist];
} else if (localStorage.getItem('wishlist')) {
    catalogWishlist = JSON.parse(localStorage.getItem('wishlist'));
}

// Pagination variables
let currentPage = 1;
let itemsPerPage = 12;
let filteredProducts = [...catalogProducts];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateCartCounter();
    initializeFilters();
    initializeExpandableFilters();
    initializeBrandSearch();
    initializeSearch();
    initializeGridToggle();
    initializeMobileFilters();
    renderProducts();
    renderPagination();

    // Set up event delegation for dynamically created product cards
    document.addEventListener('click', handleProductCardClicks);
});

// Handle clicks on product cards
function handleProductCardClicks(e) {
    // Add to cart buttons
    if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
        const productId = parseInt(e.target.getAttribute('data-id') || e.target.closest('.add-to-cart').getAttribute('data-id'));
        const product = catalogProducts.find(p => p.id === productId);
        if (product) {
            addToCart(product);
        }
    }

    // Wishlist buttons
    if (e.target.classList.contains('wishlist-btn') || e.target.closest('.wishlist-btn')) {
        e.stopPropagation();
        const productId = parseInt(e.target.getAttribute('data-id') || e.target.closest('.wishlist-btn').getAttribute('data-id'));
        const product = catalogProducts.find(p => p.id === productId);
        if (product) {
            toggleWishlist(product);
        }
    }

    // View buttons
    if (e.target.classList.contains('view-btn') || e.target.closest('.view-btn')) {
        e.stopPropagation();
        const productId = parseInt(e.target.getAttribute('data-id') || e.target.closest('.view-btn').getAttribute('data-id'));
        const product = catalogProducts.find(p => p.id === productId);
        if (product) {
            showQuickView(product);
        }
    }
}

// Render products based on current page and filters
function renderProducts() {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;

    // Clear existing products
    productsGrid.innerHTML = '';

    // Calculate start and end indices for current page
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageProducts = filteredProducts.slice(startIndex, endIndex);

    // Render each product
    pageProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    // Update pagination info
    updatePaginationInfo();
}

// Create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = `product-card ${product.onSale ? 'sale' : ''}`;
    card.style.cursor = 'pointer';

    // Map catalog product to product page ID
    const productPageId = mapCatalogToProductId(product.id);

    const discountBadge = product.onSale ? `<div class="sale-badge">-${product.discount}%</div>` : '';

    card.innerHTML = `
        <div class="product-image">
            ${discountBadge}
            ${product.image ? 
                `<img src="${product.image}" alt="${product.name}">` : 
                `<div class="product-img-placeholder">
                    <i class='bx bx-package'></i>
                </div>`
            }
            <div class="product-actions">
                <button class="action-btn wishlist-btn" data-id="${product.id}" title="Add to Wishlist"><i class='bx bx-heart'></i></button>
                <button class="action-btn view-btn" data-id="${product.id}" title="Quick View"><i class='bx bx-show'></i></button>
            </div>
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <div class="price">
                <span class="current-price">$${product.price}</span>
                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
            </div>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;

    // Add click handler for product page redirection
    card.addEventListener('click', (e) => {
        // Don't redirect if clicking on action buttons or their children
        if (e.target.closest('.product-actions') || 
            e.target.closest('.add-to-cart') ||
            e.target.classList.contains('action-btn') ||
            e.target.classList.contains('wishlist-btn') ||
            e.target.classList.contains('view-btn')) {
            return;
        }
        
        // Add visual feedback before redirect
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            window.location.href = `product.html?id=${productPageId}`;
        }, 150);
    });

    // Prevent event propagation for action buttons
    const actionButtons = card.querySelectorAll('.product-actions button, .add-to-cart');
    actionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
        });
    });

    return card;
}

// Helper function to map catalog product ID to product page ID
function mapCatalogToProductId(catalogId) {
    // Map catalog IDs to product page IDs based on the product data
    const idMapping = {
        1: 'chanel-no5-100',
        2: 'dior-sauvage-100', 
        3: 'tomford-black-orchid',
        4: 'versace-eros-flame',
        5: 'creed-aventus-100',
        6: 'ysl-black-opium',
        7: 'armani-acqua-gio',
        8: 'lancome-la-vie',
        9: 'paco-1million',
        10: 'marc-jacobs-daisy',
        11: 'burberry-brit-men',
        12: 'jimmy-choo-edp',
        13: 'dolce-gabbana-one',
        14: 'viktor-rolf-flowerbomb',
        15: 'hermes-terre',
        16: 'carolina-herrera-good-girl',
        17: 'montblanc-legend',
        18: 'kenzo-flower',
        19: 'jpgaultier-le-male',
        20: 'mugler-angel',
        21: 'azzaro-wanted-night',
        22: 'elizabeth-arden-green-tea',
        23: 'issey-miyake-leau',
        24: 'cacharel-amor',
        25: 'lacoste-blanc',
        26: 'clinique-happy',
        27: 'ralph-lauren-polo-blue',
        28: 'estee-lauder-beautiful',
        29: 'davidoff-cool-water',
        30: 'bvlgari-omnia'
    };
    
    return idMapping[catalogId] || `product-${catalogId}`;
}


// Render pagination buttons
function renderPagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    pagination.innerHTML = '';

    if (totalPages <= 1) return;

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.className = `pagination-btn ${currentPage === 1 ? 'disabled' : ''}`;
    prevBtn.innerHTML = '<i class="bx bx-chevron-left"></i>';
    prevBtn.onclick = () => goToPage(currentPage - 1);
    pagination.appendChild(prevBtn);

    // Page numbers
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
        const firstBtn = createPageButton(1);
        pagination.appendChild(firstBtn);
        if (startPage > 2) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            pagination.appendChild(dots);
        }
    }

    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = createPageButton(i);
        pagination.appendChild(pageBtn);
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            pagination.appendChild(dots);
        }
        const lastBtn = createPageButton(totalPages);
        pagination.appendChild(lastBtn);
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = `pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`;
    nextBtn.innerHTML = '<i class="bx bx-chevron-right"></i>';
    nextBtn.onclick = () => goToPage(currentPage + 1);
    pagination.appendChild(nextBtn);
}

// Create a page button
function createPageButton(pageNum) {
    const btn = document.createElement('button');
    btn.className = `pagination-btn ${currentPage === pageNum ? 'active' : ''}`;
    btn.textContent = pageNum;
    btn.onclick = () => goToPage(pageNum);
    return btn;
}

// Go to specific page
function goToPage(page) {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;

    currentPage = page;
    renderProducts();
    renderPagination();

    // Scroll to top of products grid
    const productsGrid = document.querySelector('.products-grid');
    if (productsGrid) {
        productsGrid.scrollIntoView({ behavior: 'smooth' });
    }
}

// Update pagination info text
function updatePaginationInfo() {
    const paginationInfo = document.getElementById('pagination-info');
    if (!paginationInfo) return;

    const startIndex = (currentPage - 1) * itemsPerPage + 1;
    const endIndex = Math.min(currentPage * itemsPerPage, filteredProducts.length);
    const total = filteredProducts.length;

    if (total === 0) {
        paginationInfo.textContent = 'No products found';
    } else {
        paginationInfo.textContent = `Showing ${startIndex}-${endIndex} of ${total} results`;
    }
}

// Update cart counter
function updateCartCounter() {
    const cartCount = catalogCart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount, #cartCountMobile');
    cartCountElements.forEach(element => {
        if (element) {
            element.textContent = cartCount;
            element.style.display = cartCount > 0 ? 'inline' : 'none';
        }
    });
}

// Filter functionality
function initializeFilters() {
    const sortSelect = document.querySelector('.sort-filter select');
    const filterCheckboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
    const priceInputs = document.querySelectorAll('.price-inputs input');
    const priceRange = document.querySelector('#price-range');
    const clearFilters = document.querySelector('.clear-filters');

    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }

    // Filter checkboxes
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    // Price range inputs
    priceInputs.forEach(input => {
        input.addEventListener('input', applyFilters);
    });

    if (priceRange) {
        priceRange.addEventListener('input', function() {
            document.querySelector('#price-max').value = this.value;
            applyFilters();
        });
    }

    // Clear filters
    if (clearFilters) {
        clearFilters.addEventListener('click', function() {
            // Reset all checkboxes except "All Products"
            filterCheckboxes.forEach(checkbox => {
                if (checkbox.value === 'all') {
                    checkbox.checked = true;
                } else {
                    checkbox.checked = false;
                }
            });

            // Reset price inputs
            priceInputs.forEach(input => input.value = '');
            if (priceRange) priceRange.value = 500;

            applyFilters();
        });
    }
}

// Apply all filters
function applyFilters() {
    const checkedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const checkedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value);
    const checkedTypes = Array.from(document.querySelectorAll('input[name="type"]:checked')).map(cb => cb.value);
    const checkedSizes = Array.from(document.querySelectorAll('input[name="size"]:checked')).map(cb => cb.value);
    const checkedOffers = Array.from(document.querySelectorAll('input[name="offers"]:checked')).map(cb => cb.value);

    const minPrice = parseFloat(document.querySelector('#price-min')?.value) || 0;
    const maxPrice = parseFloat(document.querySelector('#price-max')?.value) || Infinity;

    // Filter products array
    filteredProducts = catalogProducts.filter(product => {
        let show = true;

        // Category filter
        if (checkedCategories.length > 0 && !checkedCategories.includes('all')) {
            show = show && checkedCategories.includes(product.category);
        }

        // Brand filter
        if (checkedBrands.length > 0) {
            const productBrand = product.brand.toLowerCase().replace(/\s+/g, '-');
            show = show && checkedBrands.includes(productBrand);
        }

        // Type filter
        if (checkedTypes.length > 0) {
            show = show && checkedTypes.includes(product.type.toLowerCase());
        }

        // Size filter
        if (checkedSizes.length > 0) {
            const productSize = product.size.toLowerCase();
            show = show && checkedSizes.includes(productSize);
        }

        // Price filter
        show = show && (product.price >= minPrice && product.price <= maxPrice);

        // Special offers filter
        if (checkedOffers.length > 0) {
            if (checkedOffers.includes('sale')) {
                show = show && product.onSale;
            }
        }

        return show;
    });

    // Reset to first page after filtering
    currentPage = 1;

    // Re-render products and pagination
    renderProducts();
    renderPagination();

    // Update results count
    const resultsCount = document.querySelector('.results-count');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filteredProducts.length} of ${catalogProducts.length} products`;
    }
}

// Grid toggle functionality
function initializeGridToggle() {
    const gridButtons = document.querySelectorAll('.grid-btn');
    const productsGrid = document.querySelector('.products-grid');

    gridButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            gridButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            // Get grid size
            const gridSize = this.getAttribute('data-grid');

            // Remove existing grid classes
            productsGrid.classList.remove('grid-3', 'grid-4', 'grid-5');
            // Add new grid class
            productsGrid.classList.add(`grid-${gridSize}`);
        });
    });
}

// Mobile filters functionality
function initializeMobileFilters() {
    const mobileToggle = document.querySelector('.mobile-filter-toggle');
    const filtersSidebar = document.querySelector('.filters-sidebar');

    if (mobileToggle && filtersSidebar) {
        mobileToggle.addEventListener('click', function() {
            filtersSidebar.classList.add('active');
        });

        // Close on backdrop click
        filtersSidebar.addEventListener('click', function(e) {
            if (e.target === filtersSidebar) {
                filtersSidebar.classList.remove('active');
            }
        });

        // Add close button for mobile
        if (!filtersSidebar.querySelector('.mobile-filter-close')) {
            const closeButton = document.createElement('button');
            closeButton.innerHTML = '&times;';
            closeButton.className = 'mobile-filter-close';
            closeButton.style.cssText = `
                position: absolute;
                top: 20px;
                right: 20px;
                background: none;
                border: none;
                font-size: 30px;
                cursor: pointer;
                z-index: 10001;
                color: #333;
            `;

            closeButton.addEventListener('click', function() {
                filtersSidebar.classList.remove('active');
            });

            filtersSidebar.appendChild(closeButton);
        }
    }
}

// Sort products
function sortProducts(sortBy) {
    switch(sortBy) {
        case 'Price: Low to High':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'Price: High to Low':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'Newest First':
            filteredProducts.reverse();
            break;
        default:
            // Keep original order for 'Featured'
            filteredProducts = [...catalogProducts].filter(product => {
                // Reapply current filters
                const checkedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
                const checkedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value);
                const checkedTypes = Array.from(document.querySelectorAll('input[name="type"]:checked')).map(cb => cb.value);
                const checkedSizes = Array.from(document.querySelectorAll('input[name="size"]:checked')).map(cb => cb.value);
                const checkedOffers = Array.from(document.querySelectorAll('input[name="offers"]:checked')).map(cb => cb.value);

                const minPrice = parseFloat(document.querySelector('#price-min')?.value) || 0;
                const maxPrice = parseFloat(document.querySelector('#price-max')?.value) || Infinity;

                let show = true;

                if (checkedCategories.length > 0 && !checkedCategories.includes('all')) {
                    show = show && checkedCategories.includes(product.category);
                }

                if (checkedBrands.length > 0) {
                    const productBrand = product.brand.toLowerCase().replace(/\s+/g, '-');
                    show = show && checkedBrands.includes(productBrand);
                }

                if (checkedTypes.length > 0) {
                    show = show && checkedTypes.includes(product.type.toLowerCase());
                }

                if (checkedSizes.length > 0) {
                    const productSize = product.size.toLowerCase();
                    show = show && checkedSizes.includes(productSize);
                }

                show = show && (product.price >= minPrice && product.price <= maxPrice);

                if (checkedOffers.length > 0) {
                    if (checkedOffers.includes('sale')) {
                        show = show && product.onSale;
                    }
                }

                return show;
            });
            break;
    }

    // Reset to first page after sorting
    currentPage = 1;

    // Re-render products and pagination
    renderProducts();
    renderPagination();
}

// Search functionality
function initializeSearch() {
    const searchInputs = document.querySelectorAll('.search-form input');
    const searchButtons = document.querySelectorAll('.search-form button');

    searchInputs.forEach(searchInput => {
        if (searchInput) {
            searchInput.addEventListener('input', debounce(performSearch, 300));
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    performSearch();
                }
            });
        }
    });

    searchButtons.forEach(searchButton => {
        if (searchButton) {
            searchButton.addEventListener('click', function(e) {
                e.preventDefault();
                performSearch();
            });
        }
    });
}

// Search products
function performSearch() {
    const searchInputs = document.querySelectorAll('.search-form input');
    let searchTerm = '';

    searchInputs.forEach(input => {
        if (input.value.trim()) {
            searchTerm = input.value.toLowerCase();
        }
    });

    if (!searchTerm.trim()) {
        // If search is empty, reapply current filters
        applyFilters();
        return;
    }

    // Filter products based on search term
    filteredProducts = catalogProducts.filter(product => {
        const productName = product.name.toLowerCase();
        const brand = product.brand.toLowerCase();

        return productName.includes(searchTerm) ||
               brand.includes(searchTerm) ||
               product.type.toLowerCase().includes(searchTerm);
    });

    // Reset to first page after search
    currentPage = 1;

    // Re-render products and pagination
    renderProducts();
    renderPagination();

    // Update results count
    const resultsCount = document.querySelector('.results-count');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filteredProducts.length} of ${catalogProducts.length} products`;
    }
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add to cart functionality
function addToCart(product) {
    const existingItem = catalogCart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        catalogCart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(catalogCart));

    // Update global cart if it exists
    if (typeof window.cart !== 'undefined') {
        window.cart = [...catalogCart];
    }

    updateCartCounter();
    showNotification(`${product.name} added to cart!`);
}

// Wishlist functionality
function toggleWishlist(product) {
    const existingIndex = catalogWishlist.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
        catalogWishlist.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist`);
    } else {
        catalogWishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    }

    localStorage.setItem('wishlist', JSON.stringify(catalogWishlist));

    // Update global wishlist if it exists
    if (typeof window.wishlist !== 'undefined') {
        window.wishlist = [...catalogWishlist];
    }
}

// Quick view functionality
function showQuickView(product) {
    // Create modal for quick view
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="quick-view-product">
                <div class="quick-view-image">
                    ${product.image ? 
                        `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">` : 
                        `<div class="product-img-placeholder">
                            <i class='bx bx-package'></i>
                        </div>`
                    }
                </div>
                <div class="quick-view-info">
                    <h2>${product.name}</h2>
                    <div class="quick-view-price">
                        <span class="current-price">$${product.price}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                    </div>
                    <p class="product-details">
                        Brand: ${product.brand}<br>
                        Size: ${product.size}<br>
                        Type: ${product.type}<br>
                        Category: ${product.category}
                    </p>
                    <button class="quick-add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Add styles for modal
    const style = document.createElement('style');
    style.textContent = `
        .quick-view-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .modal-backdrop {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
        }
        .modal-content {
            position: relative;
            background: white;
            border-radius: 15px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
        }
        .modal-close {
            position: absolute;
            top: 15px;
            right: 20px;
            background: none;
            border: none;
            font-size: 30px;
            cursor: pointer;
            z-index: 10001;
        }
        .quick-view-product {
            display: flex;
            padding: 30px;
            gap: 30px;
        }
        .quick-view-image {
            flex: 1;
            height: 300px;
            background: #f8f9fa;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .quick-view-image .product-img-placeholder {
            font-size: 80px;
            color: #dee2e6;
        }
        .quick-view-info {
            flex: 1;
        }
        .quick-view-info h2 {
            margin-bottom: 15px;
            font-size: 24px;
        }
        .quick-view-price {
            margin-bottom: 20px;
        }
        .quick-view-price .current-price {
            font-size: 28px;
            font-weight: bold;
            color: #0ABAB5;
        }
        .quick-view-price .original-price {
            font-size: 20px;
            color: #999;
            text-decoration: line-through;
            margin-left: 10px;
        }
        .product-details {
            margin-bottom: 25px;
            line-height: 1.8;
        }
        .quick-add-to-cart {
            background: #0ABAB5;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.3s;
        }
        .quick-add-to-cart:hover {
            background: #089993;
        }
        @media (max-width: 768px) {
            .quick-view-product {
                flex-direction: column;
                padding: 20px;
            }
        }
    `;
    document.head.appendChild(style);

    // Close modal functionality
    const closeModal = () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    modal.querySelector('.quick-add-to-cart').addEventListener('click', () => {
        addToCart(product);
        closeModal();
    });
}

// Initialize expandable filter sections
function initializeExpandableFilters() {
    const filterTitles = document.querySelectorAll('.filter-title');
    
    filterTitles.forEach(title => {
        title.addEventListener('click', function() {
            const filterSection = this.closest('.filter-section');
            const isExpanded = filterSection.classList.contains('expanded');
            
            if (isExpanded) {
                filterSection.classList.remove('expanded');
            } else {
                filterSection.classList.add('expanded');
            }
        });
    });
}

// Initialize brand search functionality
function initializeBrandSearch() {
    const brandSearchInput = document.querySelector('.brand-search-input');
    const letterBtns = document.querySelectorAll('.letter-btn');
    const brandOptions = document.querySelectorAll('.brand-options .filter-option');
    
    // Brand search functionality
    if (brandSearchInput) {
        brandSearchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            brandOptions.forEach(option => {
                const brandName = option.querySelector('span').textContent.toLowerCase();
                if (brandName.includes(searchTerm)) {
                    option.style.display = 'flex';
                } else {
                    option.style.display = 'none';
                }
            });
        });
    }
    
    // Letter filter functionality
    letterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            letterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const selectedLetter = this.textContent.toLowerCase();
            
            brandOptions.forEach(option => {
                const brandName = option.querySelector('span').textContent.toLowerCase();
                if (brandName.startsWith(selectedLetter)) {
                    option.style.display = 'flex';
                } else {
                    option.style.display = 'none';
                }
            });
            
            // Clear search input
            if (brandSearchInput) {
                brandSearchInput.value = '';
            }
        });
    });
    
    // See more functionality
    const seeMoreBtn = document.querySelector('.see-more-btn');
    if (seeMoreBtn) {
        seeMoreBtn.addEventListener('click', function() {
            const brandOptionsContainer = document.querySelector('.brand-options');
            if (brandOptionsContainer.style.maxHeight === 'none') {
                brandOptionsContainer.style.maxHeight = '200px';
                this.textContent = 'See More';
            } else {
                brandOptionsContainer.style.maxHeight = 'none';
                this.textContent = 'See Less';
            }
        });
    }
}

// Show notification
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #0ABAB5;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 500;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Cart and Wishlist functionality (check if already defined)
if (typeof catalogCart === 'undefined') { // Changed from window.cart to catalogCart to match variable name
    catalogCart = JSON.parse(localStorage.getItem('cart')) || [];
}
if (typeof catalogWishlist === 'undefined') { // Changed from window.wishlist to catalogWishlist to match variable name
    catalogWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
}