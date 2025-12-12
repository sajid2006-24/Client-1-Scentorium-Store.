// Product data is loaded from catalog.js
let currentProduct = null;
let currentQuantity = 1;

// Initialize product page
document.addEventListener('DOMContentLoaded', function() {
    if (typeof catalogProducts !== 'undefined') {
        initializeProductPage();
    } else {
        setTimeout(initializeProductPage, 100);
    }
});

function initializeProductPage() {
    loadProductFromURL();
    setupEventListeners();
    setupTabFunctionality();
    updateCartCount();
}

function loadProductFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        showProductNotFound();
        return;
    }

    const catalogId = mapProductIdToCatalogId(productId);
    const product = catalogProducts.find(p => p.id === catalogId);

    if (product) {
        currentProduct = product;
        displayProduct(product);
        loadRelatedProducts(product);
        updatePageMetadata(product);
    } else {
        showProductNotFound();
    }
}

function mapProductIdToCatalogId(productId) {
    const idMapping = {
        'chanel-no5-100': 1,
        'dior-sauvage-100': 2,
        'tomford-black-orchid': 3,
        'versace-eros-flame': 4,
        'creed-aventus-100': 5,
        'ysl-black-opium': 6,
        'armani-acqua-gio': 7,
        'lancome-la-vie': 8,
        'paco-1million': 9,
        'marc-jacobs-daisy': 10,
        'burberry-brit-men': 11,
        'jimmy-choo-edp': 12,
        'dolce-gabbana-one': 13,
        'viktor-rolf-flowerbomb': 14,
        'hermes-terre': 15,
        'carolina-herrera-good-girl': 16,
        'montblanc-legend': 17,
        'kenzo-flower': 18,
        'jpgaultier-le-male': 19,
        'mugler-angel': 20,
        'azzaro-wanted-night': 21,
        'elizabeth-arden-green-tea': 22,
        'issey-miyake-leau': 23,
        'cacharel-amor': 24,
        'lacoste-blanc': 25,
        'clinique-happy': 26,
        'ralph-lauren-polo-blue': 27,
        'estee-lauder-beautiful': 28,
        'davidoff-cool-water': 29,
        'bvlgari-omnia': 30,
        // Trending section mappings
        'midnight-elegance': 31,  // Maps to Midnight Elegance
        'ocean-breeze': 32,       // Maps to Ocean Breeze
        'royal-oak': 33,          // Maps to Royal Oak
        'noir-mystique': 34,      // Maps to Noir Mystique
        'golden-amber': 35,       // Maps to Golden Amber
        // Today's Signature Selections mappings
        'elegant-essentials-gift-set': 36,
        'royal-oak-cologne': 37,
        'masculine-essence-collection': 38,
        'golden-amber-special-edition': 39
    };
    return idMapping[productId] || productId;
}

function displayProduct(product) {
    // Update basic info
    document.getElementById('productBrand').textContent = product.brand;
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productMainImage').src = product.image;
    document.getElementById('productMainImage').alt = product.name;
    document.getElementById('productBreadcrumb').textContent = product.name;

    // Update pricing
    document.getElementById('currentPrice').textContent = `$${product.price}`;
    document.getElementById('buttonPrice').textContent = product.price;
    document.getElementById('size100Price').textContent = product.price;

    // Handle sale pricing
    if (product.originalPrice && product.originalPrice > product.price) {
        const savings = product.originalPrice - product.price;
        const discountPercent = Math.round((savings / product.originalPrice) * 100);

        document.getElementById('originalPriceValue').textContent = product.originalPrice;
        document.getElementById('saveAmount').textContent = savings.toFixed(0);
        document.getElementById('discountPercent').textContent = discountPercent;
        document.getElementById('priceSavings').style.display = 'block';
        document.getElementById('saleBadge').style.display = 'block';
    }

    // Update descriptions
    document.getElementById('productDescription').textContent = getProductDescription(product);
    document.getElementById('fullDescription').textContent = getFullDescription(product);
    document.getElementById('fragranceStory').textContent = getFragranceStory(product);

    // Update fragrance notes
    const notes = getFragranceNotes(product);
    document.getElementById('topNotes').textContent = notes.top;
    document.getElementById('heartNotes').textContent = notes.heart;
    document.getElementById('baseNotes').textContent = notes.base;

    // Update details
    document.getElementById('detailBrand').textContent = product.brand;
    document.getElementById('detailType').textContent = getProductType(product);
    document.getElementById('detailSize').textContent = getProductSize(product);

    // Update rating
    if (product.rating) {
        updateProductRating(product.rating);
    }
}

function getProductDescription(product) {
    const descriptions = {
        1: 'The world\'s most iconic fragrance. A timeless composition that epitomizes feminine elegance.',
        2: 'A fresh and noble fragrance that captures the spirit of wide-open spaces.',
        3: 'A luxurious and sensual unisex fragrance with rich dark accords.',
        4: 'A passionate fragrance that fuses Mediterranean freshness with sensual warmth.',
        5: 'The ultimate expression of masculine sophistication and luxury.',
        6: 'A seductive and mysterious women\'s fragrance with coffee and vanilla notes.',
        7: 'A fresh aquatic fragrance inspired by the Mediterranean sea.',
        8: 'A radiant and captivating women\'s fragrance celebrating happiness.',
        9: 'A golden, seductive fragrance that embodies luxury and confidence.',
        10: 'A fresh, youthful fragrance inspired by the innocence of daisies.',
        11: 'A classic British fragrance with green and spicy notes for the modern gentleman.',
        12: 'An elegant and sophisticated fragrance that embodies glamorous femininity.',
        13: 'A warm and spicy fragrance that captures Italian passion and seduction.',
        14: 'An explosive bouquet of sensual flowers in a grenade-shaped bottle.',
        15: 'A woody and mineral fragrance inspired by the relationship between earth and sky.',
        31: 'A sophisticated evening fragrance that captures the mystery and allure of midnight hours.',
        32: 'A refreshing aquatic fragrance that brings the invigorating essence of ocean waves.',
        33: 'A distinguished woody cologne that embodies strength and timeless masculinity.',
        34: 'An exclusive limited edition fragrance with dark, mysterious, and captivating notes.',
        35: 'A warm and luxurious fragrance with rich amber and golden spice accords.',
        36: 'A curated collection of elegant feminine fragrances perfect for any sophisticated woman.',
        37: 'A distinguished cologne with rich woody notes that embody classic masculine elegance.',
        38: 'A powerful collection celebrating the essence of modern masculinity and strength.',
        39: 'A special edition of our signature amber fragrance with enhanced golden accords.'
    };
    return descriptions[product.id] || 'Experience luxury fragrance crafted for sophistication.';
}

function getFullDescription(product) {
    const fullDescriptions = {
        1: 'Chanel No. 5 is more than a fragrance—it\'s a timeless icon that has captivated hearts for over a century.',
        2: 'Dior Sauvage embodies the untamed spirit of adventure with fresh bergamot and spicy pepper notes.',
        3: 'Tom Ford Black Orchid is a luxurious unisex fragrance that pushes the boundaries of conventional perfumery.',
        4: 'Versace Eros captures the essence of passionate love with its bold and seductive blend of fresh mint and warm amber.',
        5: 'Creed Aventus is the pinnacle of luxury fragrance, worn by leaders and legends around the world.',
        6: 'YSL Black Opium is an addictive and mysterious fragrance that reveals the darkest secrets of femininity.',
        7: 'Armani Acqua di Gio brings the freshness of the Mediterranean breeze in an elegant and timeless composition.',
        8: 'Lancôme La Vie Est Belle celebrates the beauty of life with its radiant and joyful floral bouquet.',
        9: 'Paco Rabanne 1 Million is the golden fragrance of success, designed for the man who dares to shine.',
        10: 'Marc Jacobs Daisy captures the spirit of youth with its fresh and innocent floral composition.',
        11: 'Burberry Brit for Men embodies the essence of British elegance with its green and spicy character.',
        12: 'Jimmy Choo EDP is a modern chypre fragrance that captures the essence of the Jimmy Choo woman.',
        13: 'Dolce & Gabbana The One is a warm and spicy oriental fragrance that exudes masculine sophistication.',
        14: 'Viktor & Rolf Flowerbomb is an explosive bouquet that transforms negative into positive.',
        15: 'Hermès Terre d\'Hermès tells the story of man\'s relationship with the earth in a mineral and woody composition.',
        31: 'Scentorium Midnight Elegance is a sophisticated evening fragrance that captures the mystery and allure of midnight hours with deep, sensual notes.',
        32: 'Dior Ocean Breeze brings the invigorating essence of ocean waves with fresh aquatic notes and Mediterranean inspiration.',
        33: 'Tom Ford Royal Oak is a distinguished woody cologne that embodies strength and timeless masculinity with rich wood accords.',
        34: 'Chanel Noir Mystique Limited Edition is an exclusive fragrance with dark, mysterious, and captivating notes in limited production.',
        35: 'Versace Golden Amber Essence is a warm and luxurious fragrance with rich amber and golden spice accords that radiate warmth.',
        36: 'Scentorium Elegant Essentials Gift Set is a curated collection of the finest feminine fragrances for the sophisticated woman.',
        37: 'Scentorium Royal Oak Cologne is a distinguished fragrance with rich woody notes that embody classic masculine elegance.',
        38: 'Scentorium Masculine Essence Collection celebrates the modern man with a powerful blend of sophisticated masculine scents.',
        39: 'Scentorium Golden Amber Essence Special Edition features enhanced golden accords in this limited luxury presentation.'
    };
    return fullDescriptions[product.id] || 'Immerse yourself in luxury with this exceptional fragrance.';
}

function getFragranceStory(product) {
    const stories = {
        1: 'Created in 1921, this revolutionary fragrance broke all the rules with its abstract composition.',
        2: 'Inspired by the desert landscape at twilight when nature awakens with fresh energy.',
        3: 'A bold statement of luxury representing modern glamour and sophistication.',
        4: 'Named after the Greek god of love, this fragrance embodies passion and desire.',
        5: 'Inspired by the dramatic life of Emperor Napoleon, this fragrance celebrates strength and success.',
        6: 'A tribute to the addictive nature of coffee and the mystery of the night.',
        7: 'Born from the merger of earth and sea, capturing the essence of Mediterranean life.',
        8: 'A celebration of happiness and the simple pleasures that make life beautiful.',
        9: 'The golden fragrance of a man who knows his worth and isn\'t afraid to show it.',
        10: 'Inspired by the whimsical beauty of a field of daisies on a sunny day.',
        11: 'A tribute to British heritage and the modern gentleman\'s refined taste.',
        12: 'Captures the confidence and allure of the Jimmy Choo woman.',
        13: 'A fragrance that tells the story of Italian passion and Mediterranean warmth.',
        14: 'An explosive floral bouquet that transforms the ordinary into extraordinary.',
        15: 'A poetic interpretation of man\'s connection with nature and the earth.',
        31: 'Inspired by the elegant mystery of midnight gatherings and sophisticated evening soirées.',
        32: 'Born from the endless expanse of Mediterranean waters and coastal breezes.',
        33: 'Crafted to honor the timeless strength of ancient oak trees and noble woods.',
        34: 'A limited edition creation celebrating the darker mysteries of haute parfumerie.',
        35: 'Inspired by the golden hour when amber light transforms everything it touches.',
        36: 'A thoughtfully curated selection representing the pinnacle of feminine elegance and grace.',
        37: 'Inspired by the majestic oak trees that have stood for centuries as symbols of strength.',
        38: 'A celebration of modern masculinity with carefully selected scents that define contemporary elegance.',
        39: 'A special edition honoring the warm, golden moments that create lasting memories.'
    };
    return stories[product.id] || 'A masterpiece of perfumery art.';
}

function getFragranceNotes(product) {
    const notes = {
        1: {
            top: 'Aldehydes, Neroli, Bergamot',
            heart: 'Rose, Jasmine, Lily of the Valley',
            base: 'Sandalwood, Vanilla, Vetiver'
        },
        2: {
            top: 'Bergamot, Pink Pepper',
            heart: 'Lavender, Star Anise, Nutmeg',
            base: 'Ambroxan, Cedar, Labdanum'
        },
        3: {
            top: 'Black Truffle, Ylang-Ylang, Bergamot',
            heart: 'Black Orchid, Spices, Fruity Notes',
            base: 'Patchouli, Vanilla, Incense'
        },
        4: {
            top: 'Mint, Green Apple, Lemon',
            heart: 'Tonka Bean, Geranium, Ambroxan',
            base: 'Vanilla, Vetiver, Oakmoss'
        },
        5: {
            top: 'Blackcurrant, Bergamot, Apple, Pineapple',
            heart: 'Birch, Patchouli, Moroccan Jasmine, Rose',
            base: 'Musk, Oakmoss, Ambergris, Vanilla'
        },
        6: {
            top: 'Pink Pepper, Orange Blossom, Pear',
            heart: 'Coffee, Jasmine, Bitter Almond',
            base: 'Vanilla, Patchouli, Cashmere Wood'
        },
        7: {
            top: 'Lime, Lemon, Bergamot, Jasmine',
            heart: 'Coriander, Nutmeg, Violet, Persimmon',
            base: 'White Musk, Cedar, Patchouli'
        },
        8: {
            top: 'Black Currant, Pear',
            heart: 'Iris, Jasmine, Orange Blossom',
            base: 'Praline, Vanilla, Patchouli'
        },
        9: {
            top: 'Blood Orange, Mint, Apple',
            heart: 'Rose, Cinnamon, Tonka Bean',
            base: 'Amber, Leather, Patchouli'
        },
        10: {
            top: 'Violet Leaves, Blood Grapefruit, Strawberry',
            heart: 'Gardenia, Violet, Jasmine',
            base: 'Musk, Vanilla, White Woods'
        },
        11: {
            top: 'Green Mandarin, Bergamot, Cardamom',
            heart: 'Ginger, Wild Rose, Nutmeg',
            base: 'Grey Musk, Cedar, Tonka Bean'
        },
        12: {
            top: 'Pear, Pink Pepper, Orange Blossom',
            heart: 'Tiger Orchid, Indonesian Sambac Jasmine',
            base: 'Toffee, Caramel, Sweet Wood'
        },
        13: {
            top: 'Bergamot, Coriander, Basil',
            heart: 'Cardamom, Orange Blossom, Ginger',
            base: 'Amber, Tobacco, Cedar'
        },
        14: {
            top: 'Bergamot, Tea, Freesia',
            heart: 'Sambac Jasmine, Spices, Rose',
            base: 'Patchouli, Musk'
        },
        15: {
            top: 'Orange, Grapefruit',
            heart: 'Pepper, Pelargonium, Flint',
            base: 'Vetiver, Cedar, Benzoin'
        },
        31: {
            top: 'Blackberry, Dark Plum, Pink Pepper',
            heart: 'Midnight Jasmine, Black Rose, Violet',
            base: 'Dark Amber, Velvet Musk, Sandalwood'
        },
        32: {
            top: 'Sea Salt, Bergamot, Aquatic Accord',
            heart: 'Marine Breeze, Water Lily, Cyclamen',
            base: 'Driftwood, White Musk, Ambergris'
        },
        33: {
            top: 'Bergamot, Black Pepper, Cardamom',
            heart: 'Royal Oak, Cedar, Juniper',
            base: 'Leather, Amber, Vetiver'
        },
        34: {
            top: 'Black Currant, Dark Cherry, Bergamot',
            heart: 'Black Rose, Midnight Orchid, Spices',
            base: 'Dark Vanilla, Black Amber, Patchouli'
        },
        35: {
            top: 'Golden Mandarin, Saffron, Pink Pepper',
            heart: 'Golden Amber, Orange Blossom, Jasmine',
            base: 'Warm Amber, Vanilla, Golden Woods'
        },
        36: {
            top: 'Bergamot, Pink Rose, White Tea',
            heart: 'Peony, Magnolia, Soft Jasmine',
            base: 'White Musk, Cashmere, Powdery Notes'
        },
        37: {
            top: 'Fresh Bergamot, Black Pepper, Cardamom',
            heart: 'Royal Oak, Cedarwood, Juniper',
            base: 'Rich Leather, Amber, Smooth Vetiver'
        },
        38: {
            top: 'Spicy Black Pepper, Bergamot, Ginger',
            heart: 'Masculine Woods, Dark Spices, Tobacco',
            base: 'Leather, Amber, Woody Musk'
        },
        39: {
            top: 'Golden Citrus, Royal Saffron, Pink Pepper',
            heart: 'Precious Amber, Orange Blossom, Jasmine',
            base: 'Warm Golden Amber, Vanilla, Luxury Woods'
        }
    };
    return notes[product.id] || {
        top: 'Bergamot, Lemon, Pink Pepper',
        heart: 'Rose, Jasmine, Lavender',
        base: 'Vanilla, Musk, Sandalwood'
    };
}

function getProductType(product) {
    if (product.name.includes('EDP')) return 'Eau de Parfum';
    if (product.name.includes('EDT')) return 'Eau de Toilette';
    return 'Eau de Parfum';
}

function getProductSize(product) {
    if (product.name.includes('100ML')) return '100ML';
    if (product.name.includes('50ML')) return '50ML';
    return '100ML';
}

function updateProductRating(rating) {
    const starsContainer = document.getElementById('productStars');
    const ratingText = document.getElementById('ratingText');

    if (starsContainer) {
        starsContainer.innerHTML = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            starsContainer.innerHTML += '<i class="bx bxs-star"></i>';
        }

        if (hasHalfStar) {
            starsContainer.innerHTML += '<i class="bx bxs-star-half"></i>';
        }

        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            starsContainer.innerHTML += '<i class="bx bx-star"></i>';
        }
    }

    if (ratingText) {
        const reviewCount = Math.floor(Math.random() * 200) + 50;
        ratingText.textContent = `(${rating}) ${reviewCount} Reviews`;
    }
}

function updatePageMetadata(product) {
    document.title = `${product.name} - ${product.brand} | Scentorium`;
    document.getElementById('pageTitle').textContent = `${product.name} - ${product.brand} | Scentorium`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', `${product.name} by ${product.brand}. Authentic luxury fragrance with free shipping.`);
    }
}

function setupEventListeners() {
    document.getElementById('decreaseQty').addEventListener('click', decreaseQuantity);
    document.getElementById('increaseQty').addEventListener('click', increaseQuantity);
    document.getElementById('addToCartBtn').addEventListener('click', addProductToCart);
    document.getElementById('buyNowBtn').addEventListener('click', buyNowAction);
    document.getElementById('addToWishlistBtn').addEventListener('click', toggleProductWishlist);
}

function decreaseQuantity() {
    if (currentQuantity > 1) {
        currentQuantity--;
        updateQuantityDisplay();
    }
}

function increaseQuantity() {
    if (currentQuantity < 10) {
        currentQuantity++;
        updateQuantityDisplay();
    }
}

function updateQuantityDisplay() {
    document.getElementById('quantity').value = currentQuantity;
    if (currentProduct) {
        const totalPrice = (currentProduct.price * currentQuantity).toFixed(2);
        document.getElementById('buttonPrice').textContent = totalPrice;
    }
}

function addProductToCart() {
    if (!currentProduct) return;

    const cartItem = {
        id: currentProduct.id,
        name: currentProduct.name,
        brand: currentProduct.brand,
        price: currentProduct.price,
        image: currentProduct.image,
        quantity: currentQuantity,
        size: '100ML'
    };

    if (typeof window.addToCart === 'function') {
        window.addToCart(cartItem.id, cartItem);
        showNotification(`${cartItem.name} added to cart`, 'success');
    }
}

function buyNowAction() {
    if (!currentProduct) return;
    addProductToCart();
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

function toggleProductWishlist() {
    if (!currentProduct) return;

    const wishlistBtn = document.getElementById('addToWishlistBtn');

    if (typeof window.toggleWishlist === 'function') {
        window.toggleWishlist(currentProduct.id);
        wishlistBtn.classList.toggle('active');

        const isInWishlist = wishlistBtn.classList.contains('active');
        showNotification(
            isInWishlist ? `${currentProduct.name} added to wishlist` : `${currentProduct.name} removed from wishlist`,
            'info'
        );
    }
}

function setupTabFunctionality() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
    
    // Initialize reviews functionality
    initializeReviews();
    setupReviewFunctionality();
}

function loadRelatedProducts(currentProduct) {
    if (typeof catalogProducts === 'undefined') return;

    let relatedProducts = catalogProducts.filter(product => 
        product.id !== currentProduct.id && (
            product.brand === currentProduct.brand ||
            product.category === currentProduct.category
        )
    ).slice(0, 4);

    if (relatedProducts.length < 4) {
        const remainingProducts = catalogProducts.filter(product => 
            product.id !== currentProduct.id && 
            !relatedProducts.some(rp => rp.id === product.id)
        );
        relatedProducts = relatedProducts.concat(remainingProducts.slice(0, 4 - relatedProducts.length));
    }

    displayRelatedProducts(relatedProducts);
}

function displayRelatedProducts(products) {
    const grid = document.getElementById('relatedProductsGrid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="related-product-card" onclick="window.location.href='product.html?id=${getProductPageId(product)}'">
            <div class="related-product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="related-product-info">
                <div class="related-brand">${product.brand}</div>
                <div class="related-title">${product.name}</div>
                <div class="related-price">$${product.price}</div>
            </div>
        </div>
    `).join('');
}

function getProductPageId(product) {
    const pageIdMapping = {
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
    return pageIdMapping[product.id] || product.id;
}

function showProductNotFound() {
    document.getElementById('productTitle').textContent = 'Product Not Found';
    document.getElementById('productBrand').textContent = 'Scentorium';
    document.getElementById('productDescription').textContent = 'Sorry, the product you\'re looking for is not available.';
}

function showNotification(message, type = 'info') {
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
    } else {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#0ABAB5'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 10000;
            font-weight: 500;
        `;

        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
}

function updateCartCount() {
    if (typeof window.updateCartDisplay === 'function') {
        window.updateCartDisplay();
    }
}

// Review system variables
let productReviews = [];
let selectedRating = 0;

// Sample reviews data for demonstration
function initializeReviews() {
    const sampleReviews = [
        {
            id: 1,
            productId: currentProduct?.id || 1,
            name: "Sarah Johnson",
            rating: 5,
            title: "Absolutely gorgeous fragrance!",
            comment: "This perfume is absolutely divine! The scent is long-lasting and receives compliments everywhere I go. The packaging is also beautiful. Highly recommend!",
            date: "2024-01-15",
            helpful: 12,
            unhelpful: 0
        },
        {
            id: 2,
            productId: currentProduct?.id || 1,
            name: "Michael Chen",
            rating: 4,
            title: "Great quality, fast shipping",
            comment: "Love the scent profile - it's exactly as described. The longevity is impressive, lasting throughout the day. Only minor complaint is the price point, but quality justifies it.",
            date: "2024-01-10",
            helpful: 8,
            unhelpful: 1
        },
        {
            id: 3,
            productId: currentProduct?.id || 1,
            name: "Emma Rodriguez",
            rating: 5,
            title: "My new signature scent",
            comment: "I've been searching for the perfect fragrance for months, and this is it! It's sophisticated yet playful, perfect for both day and evening wear.",
            date: "2024-01-05",
            helpful: 15,
            unhelpful: 0
        }
    ];

    // Load reviews from localStorage or use sample data
    const savedReviews = localStorage.getItem(`reviews_${currentProduct?.id || 1}`);
    productReviews = savedReviews ? JSON.parse(savedReviews) : sampleReviews;
    
    updateReviewsDisplay();
}

// Setup review functionality
function setupReviewFunctionality() {
    const starRating = document.getElementById('starRating');
    const reviewForm = document.getElementById('reviewForm');
    const reviewSort = document.getElementById('reviewSort');
    const ratingFilter = document.getElementById('ratingFilter');

    // Star rating interaction
    if (starRating) {
        const stars = starRating.querySelectorAll('i');
        
        stars.forEach((star, index) => {
            star.addEventListener('mouseenter', () => {
                highlightStars(index + 1);
            });
            
            star.addEventListener('click', () => {
                selectedRating = index + 1;
                document.getElementById('selectedRating').value = selectedRating;
                highlightStars(selectedRating);
            });
        });

        starRating.addEventListener('mouseleave', () => {
            highlightStars(selectedRating);
        });
    }

    // Review form submission
    if (reviewForm) {
        reviewForm.addEventListener('submit', handleReviewSubmission);
    }

    // Sorting and filtering
    if (reviewSort) {
        reviewSort.addEventListener('change', () => {
            sortReviews(reviewSort.value);
        });
    }

    if (ratingFilter) {
        ratingFilter.addEventListener('change', () => {
            filterReviews(ratingFilter.value);
        });
    }
}

// Highlight stars for rating
function highlightStars(rating) {
    const stars = document.querySelectorAll('#starRating i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('bx-star');
            star.classList.add('bxs-star');
            star.style.color = '#f39c12';
        } else {
            star.classList.remove('bxs-star');
            star.classList.add('bx-star');
            star.style.color = '#ddd';
        }
    });
}

// Handle review form submission
function handleReviewSubmission(e) {
    e.preventDefault();
    
    const name = document.getElementById('reviewerName').value.trim();
    const title = document.getElementById('reviewTitle').value.trim();
    const comment = document.getElementById('reviewComment').value.trim();
    const rating = parseInt(document.getElementById('selectedRating').value);

    // Validation
    if (!name || !title || !comment || rating === 0) {
        showNotification('Please fill in all fields and select a rating', 'error');
        return;
    }

    // Create new review
    const newReview = {
        id: Date.now(),
        productId: currentProduct?.id || 1,
        name: name,
        rating: rating,
        title: title,
        comment: comment,
        date: new Date().toISOString().split('T')[0],
        helpful: 0,
        unhelpful: 0
    };

    // Add to reviews array
    productReviews.unshift(newReview);
    
    // Save to localStorage
    localStorage.setItem(`reviews_${currentProduct?.id || 1}`, JSON.stringify(productReviews));

    // Reset form
    document.getElementById('reviewForm').reset();
    selectedRating = 0;
    highlightStars(0);

    // Update display
    updateReviewsDisplay();
    showNotification('Review submitted successfully!', 'success');
}

// Update reviews display
function updateReviewsDisplay() {
    updateReviewsSummary();
    displayReviews();
}

// Update reviews summary section
function updateReviewsSummary() {
    if (productReviews.length === 0) return;

    const avgRating = calculateAverageRating();
    const ratingBreakdown = calculateRatingBreakdown();

    // Update overall rating
    document.getElementById('overallRating').textContent = avgRating.toFixed(1);
    document.getElementById('reviewCount').textContent = `Based on ${productReviews.length} reviews`;

    // Update overall stars
    updateStarsDisplay('overallStars', avgRating);

    // Update rating breakdown bars
    const ratingBars = document.querySelectorAll('.rating-bar-item');
    ratingBars.forEach((bar, index) => {
        const starLevel = 5 - index;
        const percentage = ratingBreakdown[starLevel] || 0;
        const fill = bar.querySelector('.rating-fill');
        const percent = bar.querySelector('.rating-percent');
        
        if (fill) fill.style.width = `${percentage}%`;
        if (percent) percent.textContent = `${Math.round(percentage)}%`;
    });
}

// Calculate average rating
function calculateAverageRating() {
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((total, review) => total + review.rating, 0);
    return sum / productReviews.length;
}

// Calculate rating breakdown
function calculateRatingBreakdown() {
    const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    
    productReviews.forEach(review => {
        breakdown[review.rating]++;
    });

    // Convert to percentages
    const total = productReviews.length;
    Object.keys(breakdown).forEach(rating => {
        breakdown[rating] = total > 0 ? (breakdown[rating] / total) * 100 : 0;
    });

    return breakdown;
}

// Display reviews list
function displayReviews(reviewsToShow = productReviews) {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;

    if (reviewsToShow.length === 0) {
        reviewsList.innerHTML = `
            <div class="no-reviews">
                <p>No reviews yet. Be the first to review this product!</p>
            </div>
        `;
        return;
    }

    reviewsList.innerHTML = reviewsToShow.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-name">${review.name}</div>
                    <div class="review-date">${formatDate(review.date)}</div>
                </div>
                <div class="review-rating-display">
                    ${generateStarsHTML(review.rating)}
                </div>
            </div>
            <div class="review-title">${review.title}</div>
            <div class="review-text">${review.comment}</div>
            <div class="review-actions">
                <button class="review-action-btn ${review.userLiked ? 'liked' : ''}" onclick="toggleReviewHelpful(${review.id}, true)">
                    <i class='bx bx-like'></i>
                    Helpful (${review.helpful})
                </button>
                <button class="review-action-btn ${review.userDisliked ? 'disliked' : ''}" onclick="toggleReviewHelpful(${review.id}, false)">
                    <i class='bx bx-dislike'></i>
                    Not helpful (${review.unhelpful})
                </button>
            </div>
        </div>
    `).join('');
}

// Generate stars HTML for rating display
function generateStarsHTML(rating) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHTML += '<i class="bx bxs-star"></i>';
        } else {
            starsHTML += '<i class="bx bx-star"></i>';
        }
    }
    return starsHTML;
}

// Update stars display in any element
function updateStarsDisplay(elementId, rating) {
    const starsContainer = document.getElementById(elementId);
    if (!starsContainer) return;

    starsContainer.innerHTML = generateStarsHTML(Math.round(rating));
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Sort reviews
function sortReviews(sortBy) {
    let sortedReviews = [...productReviews];

    switch(sortBy) {
        case 'newest':
            sortedReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'oldest':
            sortedReviews.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        case 'highest':
            sortedReviews.sort((a, b) => b.rating - a.rating);
            break;
        case 'lowest':
            sortedReviews.sort((a, b) => a.rating - b.rating);
            break;
    }

    displayReviews(sortedReviews);
}

// Filter reviews by rating
function filterReviews(rating) {
    if (rating === 'all') {
        displayReviews(productReviews);
    } else {
        const filteredReviews = productReviews.filter(review => review.rating === parseInt(rating));
        displayReviews(filteredReviews);
    }
}

// Toggle review helpful/unhelpful
function toggleReviewHelpful(reviewId, isHelpful) {
    const review = productReviews.find(r => r.id === reviewId);
    if (!review) return;

    const userKey = isHelpful ? 'userLiked' : 'userDisliked';
    const countKey = isHelpful ? 'helpful' : 'unhelpful';
    const oppositeUserKey = isHelpful ? 'userDisliked' : 'userLiked';
    const oppositeCountKey = isHelpful ? 'unhelpful' : 'helpful';

    // Toggle current action
    if (review[userKey]) {
        review[countKey]--;
        review[userKey] = false;
    } else {
        review[countKey]++;
        review[userKey] = true;
        
        // Remove opposite action if it exists
        if (review[oppositeUserKey]) {
            review[oppositeCountKey]--;
            review[oppositeUserKey] = false;
        }
    }

    // Save to localStorage
    localStorage.setItem(`reviews_${currentProduct?.id || 1}`, JSON.stringify(productReviews));
    
    // Update display
    displayReviews();
}

// Update initialization to include reviews
function initializeProductPage() {
    loadProductFromURL();
    setupEventListeners();
    setupTabFunctionality();
    setupReviewFunctionality();
    updateCartCount();
    
    // Initialize reviews after product is loaded
    setTimeout(() => {
        if (currentProduct) {
            initializeReviews();
        }
    }, 100);
}

// Make functions available globally
window.currentProduct = currentProduct;
window.addProductToCart = addProductToCart;
window.toggleProductWishlist = toggleProductWishlist;
window.toggleReviewHelpful = toggleReviewHelpful;