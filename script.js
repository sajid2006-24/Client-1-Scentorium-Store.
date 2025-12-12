// Enhanced Cart functionality
var cart = JSON.parse(localStorage.getItem('cart')) || [];
var cartTotal = 0;

// Enhanced products data
const homeProducts = {
  'mens-watches': { name: "Men's Watches", price: 299.99, brand: 'Rolex', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'ladies-watches': { name: "Ladies Watches", price: 249.99, brand: 'Cartier', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'sunglasses': { name: "Sunglasses", price: 149.99, brand: 'Ray-Ban', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'fragrances': { name: "Fragrances", price: 89.99, brand: 'Various', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'handbags': { name: "Handbags", price: 199.99, brand: 'Coach', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'shoes': { name: "Shoes", price: 159.99, brand: 'Nike', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'apparel': { name: "Apparel", price: 79.99, brand: 'Hugo Boss', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'accessories': { name: "Accessories", price: 49.99, brand: 'Various', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'jewelry': { name: "Jewelry", price: 399.99, brand: 'Tiffany', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'luxury-pens': { name: "Luxury Pens", price: 129.99, brand: 'Montblanc', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg' },
  'chanel-no5-100': { name: "Chanel No. 5 Eau de Parfum 100ml", price: 97.50, originalPrice: 150.00, brand: 'Chanel', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg', size: '100ml' },
  'dior-sauvage-100': { name: "Dior Sauvage Eau de Toilette 100ml", price: 90.00, originalPrice: 120.00, brand: 'Dior', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg', size: '100ml' },
  'tomford-black-orchid': { name: "Tom Ford Black Orchid Eau de Parfum 50ml", price: 108.00, originalPrice: 180.00, brand: 'Tom Ford', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg', size: '50ml' },
  'versace-eros-flame': { name: "Versace Eros Flame Eau de Parfum 100ml", price: 77.00, originalPrice: 110.00, brand: 'Versace', image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg', size: '100ml' },
  'calvin-klein-eternity': { name: "Calvin Klein Eternity Eau de Parfum 100ml", price: 68.00, originalPrice: 85.00, brand: 'Calvin Klein', image: 'make photo of scentorium perfume bottles 16_9 tiffany__make single one (8).jpg', size: '100ml' },
  'gucci-guilty': { name: "Gucci Guilty Eau de Toilette 90ml", price: 54.00, originalPrice: 90.00, brand: 'Gucci', image: 'make photo of scentorium perfume bottles 16_9 tiffany baby pink flower__make single one (1).jpg', size: '90ml' },
  'hugo-boss-bottled': { name: "Hugo Boss Bottled Night Eau de Toilette 100ml", price: 57.60, originalPrice: 80.00, brand: 'Hugo Boss', image: 'make a armaf brand scent bottle (4).jpg', size: '100ml' },
  'ysl-black-opium': { name: "YSL Black Opium Eau de Parfum 90ml", price: 105.00, originalPrice: 140.00, brand: 'Yves Saint Laurent', image: 'noir.png', size: '90ml' },
  'noir-mystique': {
    id: 'noir-mystique',
    name: 'Noir Mystique Limited Edition',
    brand: 'SCENTORIUM',
    price: 199.99,
    originalPrice: 249.99,
    image: 'noir.png',
    category: 'fragrance',
    inStock: true,
    description: 'A dark and mysterious fragrance with notes of black vanilla and exotic spices.',
    size: '100ml'
  },
  'golden-amber': {
    id: 'golden-amber',
    name: 'Golden Amber Essence',
    brand: 'SCENTORIUM',
    price: 149.99,
    originalPrice: 189.99,
    image: 'make photo of scentorium perfume bottles 16_9 tiffany baby pink flower__make single one (2).jpg',
    category: 'fragrance',
    inStock: true,
    description: 'Warm and luxurious amber with golden honey accents.',
    size: '100ml'
  },
  'crystal-rose': {
    id: 'crystal-rose',
    name: 'Crystal Rose Garden',
    brand: 'SCENTORIUM',
    price: 112.99,
    originalPrice: 149.99,
    image: 'make photo of scentorium perfume bottles 16_9 tiffany baby pink flower__make single one (2).jpg',
    category: 'fragrance',
    inStock: true,
    description: 'Elegant rose petals with crystal clear freshness.',
    size: '100ml'
  },
  'velvet-musk': {
    id: 'velvet-musk',
    name: 'Velvet Musk Intensity',
    brand: 'SCENTORIUM',
    price: 134.99,
    originalPrice: 169.99,
    image: 'make a armaf brand scent bottle (3).jpg',
    category: 'fragrance',
    inStock: true,
    description: 'Sensual velvet musk with deep intensity.',
    size: '100ml'
  },
  'platinum-oud': {
    id: 'platinum-oud',
    name: 'Platinum Oud Supreme',
    brand: 'SCENTORIUM',
    price: 279.99,
    originalPrice: 349.99,
    image: 'make a armaf brand scent bottle (4).jpg',
    category: 'fragrance',
    inStock: true,
    description: 'Premium oud with platinum refinement.',
    size: '100ml'
  },
};

// Account functionality
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Enhanced Wishlist functionality
var wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// DOM elements
const cartTrigger = document.getElementById('cartTrigger');
const cartSidebar = document.getElementById('unifiedSidebar');
const cartOverlay = document.getElementById('sidebarOverlay');
const cartSidebarClose = document.getElementById('sidebarClose');
const cartItemsList = document.getElementById('cartItemsList');
const cartEmptyState = document.getElementById('cartEmptyState');

// Initialize cart functionality on page load
document.addEventListener('DOMContentLoaded', function() {
  // Load saved cart and wishlist first with proper error handling
  try {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
  } catch (e) {
    console.log('Error parsing localStorage data, resetting...');
    cart = [];
    wishlist = [];
    currentUser = null;
  }
  
  // If cart has invalid data, clear it
  if (!Array.isArray(cart)) {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
  }
  
  // If wishlist has invalid data, clear it
  if (!Array.isArray(wishlist)) {
    wishlist = [];
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }
  
  // Clean up any invalid cart items
  cart = cart.filter(item => item && typeof item === 'object' && item.id && !isNaN(parseFloat(item.price)) && !isNaN(parseInt(item.quantity)));
  localStorage.setItem('cart', JSON.stringify(cart));
  
  initializeCart();
  updateCartCount();
  updateWishlistCount();
  setupCartEventListeners();
  setupSidebarTabListeners();
  setupRealtimeCartSync();
  initializeScrollToTop();
  initializeMobileMenu();
  initializeAuth();
  updateAccountDisplay();
  
  // Update all counts
  updateTabCounts();
});

// Setup sidebar tab listeners
function setupSidebarTabListeners() {
  // Tab switching
  document.querySelectorAll('.sidebar-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      const tabName = this.getAttribute('data-tab');
      switchSidebarTab(tabName);
    });
  });
}

// Setup real-time cart synchronization
function setupRealtimeCartSync() {
  let isUpdating = false;

  // Listen for cart updates across the application
  window.addEventListener('cartUpdated', function(event) {
    if (isUpdating || window.cartIsRemoving) return;

    const { cart: updatedCart, totalItems, totalValue } = event.detail;

    // Only sync if the cart has actually changed
    if (JSON.stringify(updatedCart) !== JSON.stringify(cart)) {
      cart = updatedCart;

      // Update all UI elements with animation
      updateCartCountWithAnimation();
      updateCartTotalsWithAnimation();

      // Update cart badge with pulse effect
      const cartCountElement = document.getElementById('cartCount');
      if (cartCountElement && totalItems > 0) {
        cartCountElement.classList.add('updated');
        setTimeout(() => {
          cartCountElement.classList.remove('updated');
        }, 400);
      }
    }
  });

  // Listen for localStorage changes (cross-tab synchronization) - disabled during updates and removal
  window.addEventListener('storage', function(e) {
    if (e.key === 'cart' && !isUpdating && !window.cartIsRemoving) {
      const newCart = JSON.parse(e.newValue || '[]');
      if (JSON.stringify(newCart) !== JSON.stringify(cart)) {
        cart = newCart;
        updateCartDisplay();
        updateCartCount();
        updateCartTotals();
      }
    }
  });

  // Disable periodic sync to prevent conflicts
  // setInterval(() => {
  //   if (!isUpdating) {
  //     const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
  //     if (JSON.stringify(storedCart) !== JSON.stringify(cart)) {
  //       cart = storedCart;
  //       updateCartDisplay();
  //       updateCartCount();
  //       updateCartTotals();
  //     }
  //   }
  // }, 5000);

  // Set updating flag during cart operations
  window.setCartUpdating = function(updating) {
    isUpdating = updating;
    console.log('Cart updating flag set to:', updating);
  };

  // Force complete cart refresh function
  window.forceCartRefresh = function() {
    // Get fresh cart from localStorage
    cart = JSON.parse(localStorage.getItem('cart') || '[]');

    // Update all UI elements
    updateCartDisplay();
    updateCartCount();
    updateCartTotals();

    // Trigger global cart update event
    if (typeof window.dispatchEvent === 'function') {
      const cartUpdateEvent = new CustomEvent('cartUpdated', {
        detail: {
          cart: cart,
          timestamp: Date.now(),
          totalItems: cart.reduce((sum, item) => sum + item.quantity, 0),
          totalValue: cart.reduce((total, item) => total + (item.price * item.quantity), 0)
        }
      });
      window.dispatchEvent(cartUpdateEvent);
    }
  };
}

// Animated cart count update
function updateCartCountWithAnimation() {
  const cartCount = document.getElementById('cartCount');
  const cartCountMobile = document.getElementById('cartCountMobile');
  const cartCountHeader = document.getElementById('cartCountHeader');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Animate desktop cart count
  if (cartCount) {
    const currentCount = parseInt(cartCount.textContent) || 0;
    if (currentCount !== totalItems) {
      cartCount.style.transform = 'scale(1.2)';
      cartCount.style.background = '#10b981';

      setTimeout(() => {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        cartCount.style.transform = 'scale(1)';
        cartCount.style.background = '';
      }, 150);
    }
  }

  // Update mobile cart count
  if (cartCountMobile) {
    const currentCount = parseInt(cartCountMobile.textContent) || 0;
    if (currentCount !== totalItems) {
      cartCountMobile.style.transform = 'scale(1.2)';
      cartCountMobile.style.background = '#10b981';

      setTimeout(() => {
        cartCountMobile.textContent = totalItems;
        cartCountMobile.style.display = totalItems > 0 ? 'flex' : 'none';
        cartCountMobile.style.transform = 'scale(1)';
        cartCountMobile.style.background = '';
      }, 150);
    }
  }

  // Update mobile wishlist count
  const wishlistCountMobile = document.getElementById('wishlistCountMobile');
  if (wishlistCountMobile) {
    wishlistCountMobile.textContent = wishlist.length;
    wishlistCountMobile.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }

  if (cartCountHeader) {
    cartCountHeader.textContent = totalItems;
  }
}

// Animated cart totals update
function updateCartTotalsWithAnimation() {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const totalEl = document.getElementById('cartSidebarTotal');
  const subtotalEl = document.getElementById('cartSubtotal');

  if (subtotalEl) {
    subtotalEl.style.transition = 'color 0.3s ease';
    subtotalEl.style.color = '#0ABAB5';
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    setTimeout(() => {
      subtotalEl.style.color = '';
    }, 300);
  }

  if (totalEl) {
    totalEl.style.transition = 'all 0.3s ease';
    totalEl.style.transform = 'scale(1.05)';
    totalEl.style.color = '#0ABAB5';
    totalEl.textContent = `$${subtotal.toFixed(2)}`;

    setTimeout(() => {
      totalEl.style.transform = 'scale(1)';
      totalEl.style.color = '';
    }, 300);
  }
}

// Initialize cart system
function initializeCart() {
  updateCartDisplay();
  updateCartCount();
}

// Enhanced Add to Cart Function with Real-time Updates
function addToCart(productId, size = null, quantity = 1) {
  const product = homeProducts[productId];

  if (!product) {
    showNotification('Product not found', 'error');
    return false;
  }

  const cartItem = {
    id: productId,
    name: product.name,
    brand: product.brand || 'Unknown',
    price: product.price,
    originalPrice: product.originalPrice || product.price,
    size: size || product.size || 'Standard',
    quantity: quantity,
    image: product.image || 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg',
    inStock: true,
    addedAt: new Date().toISOString()
  };

  // Check if item already exists in cart
  const existingItemIndex = cart.findIndex(item =>
    item.id === cartItem.id && item.size === cartItem.size
  );

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
    showNotification(`Updated ${product.name} quantity in cart`, 'success');
  } else {
    cart.push(cartItem);
    showNotification(`${product.name} added to cart!`, 'success');
  }

  // Save to localStorage with real-time sync
  localStorage.setItem('cart', JSON.stringify(cart));

  // Trigger real-time updates across all components
  triggerRealtimeCartUpdate();

  // Animate cart icon
  animateCartIcon();

  return true;
}

// Real-time cart update system
function triggerRealtimeCartUpdate() {
  // Update all cart displays immediately
  updateCartDisplay();
  updateCartCount();
  updateCartTotals();
  updateTabCounts();

  // Broadcast cart update event for cross-component synchronization
  if (typeof window.dispatchEvent === 'function') {
    const cartUpdateEvent = new CustomEvent('cartUpdated', {
      detail: {
        cart: cart,
        timestamp: Date.now(),
        totalItems: cart.reduce((sum, item) => sum + item.quantity, 0),
        totalValue: cart.reduce((total, item) => total + (item.price * item.quantity), 0)
      }
    });
    window.dispatchEvent(cartUpdateEvent);
  }

  // Update sidebar if it's open
  if (cartSidebar && cartSidebar.classList.contains('open')) {
    updateCartSidebarRealtime();
  }
}

// Real-time cart sidebar updates
function updateCartSidebarRealtime() {
  // Immediate visual feedback
  const cartItems = document.querySelectorAll('.cart-item');
  cartItems.forEach(item => {
    item.style.transition = 'all 0.3s ease';
    item.style.transform = 'scale(0.98)';
    setTimeout(() => {
      item.style.transform = 'scale(1)';
    }, 150);
  });

  // Update content
  updateCartDisplay();

  // Pulse total amount
  const totalElement = document.getElementById('cartSidebarTotal');
  if (totalElement) {
    totalElement.style.animation = 'countPulse 0.4s ease-out';
    setTimeout(() => {
      totalElement.style.animation = '';
    }, 400);
  }
}

// Remove from cart
function removeFromCart(productId, size = null) {
  console.log('Removing from cart:', productId, size);

  // Disable all sync mechanisms during removal
  window.cartIsRemoving = true;

  const index = cart.findIndex(item =>
    item.id === productId && (size ? item.size === size : item.id === productId)
  );

  if (index > -1) {
    const removedItem = cart.splice(index, 1)[0];

    // Immediately update localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Remove the item from DOM with animation
    const cartItemElement = document.querySelector(`[data-product-id="${productId}"][data-size="${size || removedItem.size}"]`);
    if (cartItemElement) {
      cartItemElement.style.transition = 'all 0.3s ease';
      cartItemElement.style.opacity = '0';
      cartItemElement.style.transform = 'translateX(-100%)';
      cartItemElement.style.height = '0';
      cartItemElement.style.padding = '0';
      cartItemElement.style.margin = '0';

      setTimeout(() => {
        if (cartItemElement && cartItemElement.parentNode) {
          cartItemElement.parentNode.removeChild(cartItemElement);
        }

        // Force complete cart refresh
        forceCartRefresh();

        // Re-enable sync after removal is complete
        setTimeout(() => {
          window.cartIsRemoving = false;
        }, 100);
      }, 300);
    } else {
      // If no DOM element, force refresh immediately
      forceCartRefresh();

      // Re-enable sync
      setTimeout(() => {
        window.cartIsRemoving = false;
      }, 100);
    }

    showNotification(`${removedItem.name} removed from cart`, 'info');
  } else {
    console.log('Item not found in cart for removal');
    window.cartIsRemoving = false;
  }
}

// Update item quantity
function updateCartItemQuantity(productId, size, newQuantity) {
  const item = cart.find(item => item.id === productId && item.size === size);

  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId, size);
    } else if (newQuantity <= 10) {
      item.quantity = newQuantity;
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartDisplay();
      updateCartCount();
    }
  }
}

// Update cart display in sidebar
function updateCartDisplay() {
  const cartItemsList = document.getElementById('cartItemsList');
  const cartEmptyState = document.getElementById('cartEmptyState');
  const cartFooter = document.getElementById('cartFooter');
  const sidebarFooter = document.getElementById('sidebarFooter');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartSidebarTotal = document.getElementById('cartSidebarTotal');

  if (!cartItemsList) return;

  // Clear existing items except empty state
  const existingItems = cartItemsList.querySelectorAll('.cart-sidebar-item');
  existingItems.forEach(item => item.remove());

  // Get actual cart from localStorage to ensure sync
  let actualCart;
  try {
    actualCart = JSON.parse(localStorage.getItem('cart')) || [];
  } catch (e) {
    actualCart = [];
    localStorage.setItem('cart', JSON.stringify([]));
  }
  
  // Ensure cart is a valid array
  if (!Array.isArray(actualCart)) {
    actualCart = [];
    localStorage.setItem('cart', JSON.stringify([]));
  }
  
  cart = actualCart;

  if (cart.length === 0) {
    // Show empty state, hide footer completely
    if (cartEmptyState) cartEmptyState.style.display = 'block';
    if (cartFooter) cartFooter.style.display = 'none';
    if (sidebarFooter) sidebarFooter.style.display = 'none';
    
    // Clear totals to prevent NaN
    if (cartSubtotal) cartSubtotal.textContent = '$0.00';
    if (cartSidebarTotal) cartSidebarTotal.textContent = '$0.00';
  } else {
    // Hide empty state, show footer
    if (cartEmptyState) cartEmptyState.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';
    if (sidebarFooter) sidebarFooter.style.display = 'block';

    // Add cart items
    cart.forEach((item, index) => {
      const cartItem = createCartItemElement(item, index);
      cartItemsList.appendChild(cartItem);
    });

    // Calculate and update totals with proper validation
    const subtotal = cart.reduce((total, item) => {
      const price = parseFloat(item.price) || 0;
      const quantity = parseInt(item.quantity) || 0;
      return total + (price * quantity);
    }, 0);
    
    if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (cartSidebarTotal) cartSidebarTotal.textContent = `$${subtotal.toFixed(2)}`;
  }
}

// Update wishlist display
function updateWishlistDisplay() {
  const wishlistItems = document.getElementById('wishlistItems');
  const emptyWishlist = document.getElementById('emptyWishlist');

  if (!wishlistItems) return;

  // Clear existing items except empty state
  const existingItems = wishlistItems.querySelectorAll('.wishlist-item');
  existingItems.forEach(item => item.remove());

  if (wishlist.length === 0) {
    if (emptyWishlist) emptyWishlist.style.display = 'block';
  } else {
    if (emptyWishlist) emptyWishlist.style.display = 'none';

    // Add wishlist items
    wishlist.forEach((item, index) => {
      const wishlistItem = createWishlistItemElement(item, index);
      wishlistItems.appendChild(wishlistItem);
    });
  }
}

// Update account display
function updateAccountDisplay() {
  const authForms = document.getElementById('authForms');
  const userProfile = document.getElementById('userProfile');
  const userWelcome = document.getElementById('userWelcome');

  if (!authForms || !userProfile) return;

  if (currentUser) {
    authForms.style.display = 'none';
    userProfile.style.display = 'block';
    if (userWelcome) {
      userWelcome.textContent = `Welcome, ${currentUser.name}!`;
    }

    // Create account actions if they don't exist
    let accountActions = document.getElementById('accountActions');
    if (!accountActions) {
      accountActions = document.createElement('div');
      accountActions.id = 'accountActions';
      accountActions.className = 'account-actions';
      accountActions.innerHTML = `
        <button class="account-action-btn" onclick="viewDashboard()">
          <i class='bx bx-tachometer'></i>
          <span>Dashboard</span>
        </button>
        <button class="account-action-btn" onclick="redirectToOrderHistory()">
          <i class='bx bx-receipt'></i>
          <span>Order History</span>
        </button>
        <button class="account-action-btn" onclick="manageProfile()">
          <i class='bx bx-user-circle'></i>
          <span>Manage Profile</span>
        </button>
        <button class="account-action-btn logout-btn" onclick="logout()">
          <i class='bx bx-log-out'></i>
          <span>Sign Out</span>
        </button>
      `;
      userProfile.appendChild(accountActions);
    }
  } else {
    authForms.style.display = 'block';
    userProfile.style.display = 'none';
  }
}

// Update tab counts
function updateTabCounts() {
  const cartTabCount = document.getElementById('cartTabCount');
  const wishlistTabCount = document.getElementById('wishlistTabCount');
  
  // Ensure cart and wishlist are valid arrays
  if (!Array.isArray(cart)) {
    cart = [];
  }
  if (!Array.isArray(wishlist)) {
    wishlist = [];
  }
  
  const totalCartItems = cart.length > 0 ? cart.reduce((sum, item) => {
    const quantity = parseInt(item.quantity) || 0;
    return sum + quantity;
  }, 0) : 0;
  
  const totalWishlistItems = wishlist.length;
  
  if (cartTabCount) {
    cartTabCount.textContent = totalCartItems;
    cartTabCount.style.display = totalCartItems > 0 ? 'flex' : 'none';
  }
  
  if (wishlistTabCount) {
    wishlistTabCount.textContent = totalWishlistItems;
    wishlistTabCount.style.display = totalWishlistItems > 0 ? 'flex' : 'none';
  }
}

// Create cart item element
function createCartItemElement(item, index) {
  const cartItem = document.createElement('div');
  cartItem.className = 'cart-sidebar-item';
  cartItem.setAttribute('data-product-id', item.id);
  cartItem.setAttribute('data-size', item.size || 'Standard');
  
  cartItem.innerHTML = `
    <div class="cart-item-image">
      <i class='bx bx-package'></i>
    </div>
    <div class="cart-item-details">
      <h4 class="cart-item-name">${item.name}</h4>
      <p class="cart-item-brand">${item.brand || 'Unknown'}</p>
      <p class="cart-item-price">$${item.price.toFixed(2)}</p>
      <div class="cart-item-controls">
        <div class="quantity-controls">
          <button class="quantity-btn" onclick="updateCartItemQuantity('${item.id}', '${item.size || 'Standard'}', ${item.quantity - 1})">-</button>
          <span class="quantity-display">${item.quantity}</span>
          <button class="quantity-btn" onclick="updateCartItemQuantity('${item.id}', '${item.size || 'Standard'}', ${item.quantity + 1})">+</button>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart('${item.id}', '${item.size || 'Standard'}')">Remove</button>
      </div>
    </div>
  `;
  return cartItem;
}

// Create wishlist item element
function createWishlistItemElement(item, index) {
  const wishlistItem = document.createElement('div');
  wishlistItem.className = 'wishlist-item';
  wishlistItem.innerHTML = `
    <div class="wishlist-item-image">
      <i class='bx bx-package'></i>
    </div>
    <div class="wishlist-item-details">
      <h4>${item.name}</h4>
      <div class="wishlist-item-price">$${item.price.toFixed(2)}</div>
      <div class="wishlist-item-actions">
        <button class="add-to-cart-btn" onclick="addToCartFromWishlist(${index})">
          Add to Cart
        </button>
        <button class="remove-wishlist-btn" onclick="removeFromWishlist('${item.id}')">
          <i class='bx bx-trash'></i>
        </button>
      </div>
    </div>
  `;
  return wishlistItem;
}

// Authentication functions
function toggleAuthForm() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginForm && registerForm) {
    if (loginForm.style.display === 'none') {
      loginForm.style.display = 'block';
      registerForm.style.display = 'none';
    } else {
      loginForm.style.display = 'none';
      registerForm.style.display = 'block';
    }
  }
}

function login(event) {
  if (event) event.preventDefault();
  
  const emailField = document.getElementById('loginEmail');
  const passwordField = document.getElementById('loginPassword');
  
  if (!emailField || !passwordField) {
    showNotification('Login form fields not found', 'error');
    return;
  }
  
  const email = emailField.value;
  const password = passwordField.value;

  if (!email || !password) {
    showNotification('Please enter both email and password', 'error');
    return;
  }

  // Simple mock authentication
  currentUser = { 
    name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1), 
    email: email,
    phone: '',
    membershipTier: 'Silver',
    joinDate: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  };
  
  // Save user data to both currentUser and scentorium_user for compatibility
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  localStorage.setItem('scentorium_user', JSON.stringify(currentUser));
  
  updateAccountDisplay();
  showNotification('Successfully signed in!', 'success');
  
  // Close sidebar first
  closeSidebar();
  
  // Immediate redirect to admin panel
  setTimeout(() => {
    window.location.href = 'admin-panel.html';
  }, 800);
}

function register(event) {
  if (event) event.preventDefault();
  
  const nameField = document.getElementById('registerName');
  const emailField = document.getElementById('registerEmail');
  const passwordField = document.getElementById('registerPassword');
  
  if (!nameField || !emailField || !passwordField) {
    showNotification('Registration form fields not found', 'error');
    return;
  }
  
  const name = nameField.value;
  const email = emailField.value;
  const password = passwordField.value;

  if (!name || !email || !password) {
    showNotification('Please fill in all fields', 'error');
    return;
  }

  // Simple mock registration
  currentUser = { 
    name: name, 
    email: email,
    phone: '',
    membershipTier: 'Silver',
    joinDate: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  };
  
  // Save user data to both currentUser and scentorium_user for compatibility
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  localStorage.setItem('scentorium_user', JSON.stringify(currentUser));
  
  updateAccountDisplay();
  showNotification('Account created successfully! You are now logged in.', 'success');
  
  // Close sidebar first
  closeSidebar();
  
  // Immediate redirect to admin panel
  setTimeout(() => {
    window.location.href = 'admin-panel.html';
  }, 800);
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  localStorage.removeItem('scentorium_user');
  localStorage.removeItem('scentorium_dashboard');
  updateAccountDisplay();
  showNotification('Successfully signed out!', 'success');
  
  // Redirect to home page
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
}

// Wishlist functions
function addToCartFromWishlist(index) {
  if (index >= 0 && index < wishlist.length) {
    const item = wishlist[index];
    if (addToCart(item.id, item.size)) {
      removeFromWishlist(item.id);
    }
  }
}

function removeFromWishlist(index) {
  wishlist.splice(index, 1);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  updateWishlistDisplay();
  showMessage('Item removed from wishlist');
}

// Update cart totals
function updateCartTotals() {
  // Ensure cart is a valid array
  if (!Array.isArray(cart)) {
    cart = [];
  }

  const subtotal = cart.length > 0 ? cart.reduce((total, item) => {
    const price = parseFloat(item.price) || 0;
    const quantity = parseInt(item.quantity) || 0;
    return total + (price * quantity);
  }, 0) : 0;

  const shipping = subtotal > 50 ? 0 : (subtotal > 0 ? 9.99 : 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartSidebarTotal');

  if (subtotalEl) {
    subtotalEl.textContent = subtotal > 0 ? `$${subtotal.toFixed(2)}` : '$0.00';
  }
  if (totalEl) {
    totalEl.textContent = total > 0 ? `$${total.toFixed(2)}` : '$0.00';
  }
}

// Update cart count in header
function updateCartCount() {
  // Get fresh cart data from localStorage
  let actualCart;
  try {
    actualCart = JSON.parse(localStorage.getItem('cart')) || [];
  } catch (e) {
    actualCart = [];
    localStorage.setItem('cart', JSON.stringify([]));
  }
  
  // Ensure cart is a valid array
  if (!Array.isArray(actualCart)) {
    actualCart = [];
    localStorage.setItem('cart', JSON.stringify([]));
  }
  
  cart = actualCart;
  
  const cartCount = document.getElementById('cartCount');
  const cartCountMobile = document.getElementById('cartCountMobile');
  const cartCountHeader = document.getElementById('cartCountHeader');

  const totalItems = cart.length > 0 ? cart.reduce((sum, item) => {
    const quantity = parseInt(item.quantity) || 0;
    return sum + quantity;
  }, 0) : 0;

  // Update desktop cart count
  if (cartCount) {
    cartCount.textContent = totalItems;
    if (totalItems > 0) {
      cartCount.classList.add('show');
      cartCount.style.display = 'flex';
    } else {
      cartCount.classList.remove('show');
      cartCount.style.display = 'none';
    }
  }

  // Update mobile cart count
  if (cartCountMobile) {
    cartCountMobile.textContent = totalItems;
    cartCountMobile.style.display = totalItems > 0 ? 'flex' : 'none';
  }

  // Update mobile wishlist count
  const wishlistCountMobile = document.getElementById('wishlistCountMobile');
  if (wishlistCountMobile) {
    const wishlistLength = Array.isArray(wishlist) ? wishlist.length : 0;
    wishlistCountMobile.textContent = wishlistLength;
    wishlistCountMobile.style.display = wishlistLength > 0 ? 'flex' : 'none';
  }

  if (cartCountHeader) {
    cartCountHeader.textContent = totalItems;
  }

  // Update header links in sidebar
  const headerLinks = document.querySelector('.cart-header-links');
  if (headerLinks) {
    const bagLink = headerLinks.querySelector('span:last-child');
    if (bagLink) {
      bagLink.innerHTML = `Bag(${totalItems})`;
    }
  }
}

// Update wishlist count
function updateWishlistCount() {
  const wishlistCount = document.getElementById('wishlistCount');
  const wishlistCountMobile = document.getElementById('wishlistCountMobile');
  const wishlistCountHeader = document.getElementById('wishlistCountHeader');

  // Update desktop wishlist count
  if (wishlistCount) {
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }

  // Update mobile wishlist count
  if (wishlistCountMobile) {
    wishlistCountMobile.textContent = wishlist.length;
    wishlistCountMobile.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }

  if (wishlistCountHeader) {
    wishlistCountHeader.textContent = wishlist.length;
  }

  // Update tab count
  updateTabCounts();
}

// Setup cart event listeners
function setupCartEventListeners() {
  // Desktop cart trigger
  if (cartTrigger) {
    cartTrigger.addEventListener('click', function(e) {
      e.preventDefault();
      openSidebar('cart');
    });
  }

  // Mobile cart trigger with proper touch handling
  const cartTriggerMobile = document.getElementById('cartTriggerMobile');
  if (cartTriggerMobile) {
    let cartTouchStarted = false;

    cartTriggerMobile.addEventListener('touchstart', function(e) {
      cartTouchStarted = true;
      console.log('Cart touch start');
    }, { passive: true });

    cartTriggerMobile.addEventListener('touchend', function(e) {
      if (cartTouchStarted) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Cart touch end - opening sidebar');
        openSidebar('cart');
        cartTouchStarted = false;
      }
    }, { passive: false });

    cartTriggerMobile.addEventListener('click', function(e) {
      if (!cartTouchStarted) {
        e.preventDefault();
        console.log('Cart click - opening sidebar');
        openSidebar('cart');
      }
    });
  }

  // Mobile account trigger with proper touch handling
  const accountTriggerMobile = document.getElementById('accountTriggerMobile');
  if (accountTriggerMobile) {
    let accountTouchStarted = false;

    accountTriggerMobile.addEventListener('touchstart', function(e) {
      accountTouchStarted = true;
      console.log('Account touch start');
    }, { passive: true });

    accountTriggerMobile.addEventListener('touchend', function(e) {
      if (accountTouchStarted) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Account touch end - opening sidebar');
        openSidebar('account');
        accountTouchStarted = false;
      }
    }, { passive: false });

    accountTriggerMobile.addEventListener('click', function(e) {
      if (!accountTouchStarted) {
        e.preventDefault();
        console.log('Account click - opening sidebar');
        openSidebar('account');
      }
    });
  }

  // Mobile wishlist trigger with proper touch handling
  const wishlistTriggerMobile = document.getElementById('wishlistTriggerMobile');
  if (wishlistTriggerMobile) {
    let wishlistTouchStarted = false;

    wishlistTriggerMobile.addEventListener('touchstart', function(e) {
      wishlistTouchStarted = true;
      console.log('Wishlist touch start');
    }, { passive: true });

    wishlistTriggerMobile.addEventListener('touchend', function(e) {
      if (wishlistTouchStarted) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Wishlist touch end - opening sidebar');
        openSidebar('wishlist');
        wishlistTouchStarted = false;
      }
    }, { passive: false });

    wishlistTriggerMobile.addEventListener('click', function(e) {
      if (!wishlistTouchStarted) {
        e.preventDefault();
        console.log('Wishlist click - opening sidebar');
        openSidebar('wishlist');
      }
    });
  }

  // Sidebar close button
  const sidebarClose = document.getElementById('sidebarClose');
  if (sidebarClose) {
    sidebarClose.addEventListener('click', closeSidebar);
  }

  // Overlay click
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
  }

  // Checkout button
  const checkoutBtn = document.getElementById('cartSidebarCheckout');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function() {
      if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
      }
      window.location.href = 'checkout.html';
    });
  }

  // Continue shopping button
  const continueShoppingBtn = document.getElementById('continueShopping');
  if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener('click', closeSidebar);
  }
}

// Open unified sidebar
function openSidebar(tab = 'cart') {
  const sidebar = document.getElementById('unifiedSidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (sidebar && overlay) {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    switchSidebarTab(tab);
  }
}

// Close unified sidebar
function closeSidebar() {
  const sidebar = document.getElementById('unifiedSidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (sidebar && overlay) {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Reset dynamically created forms when closing
  const dynamicLoginForm = document.getElementById('loginForm');
  const dynamicRegisterForm = document.getElementById('registerForm');
  const dynamicAuthToggle = document.getElementById('authToggle');

  if (dynamicLoginForm) {
    dynamicLoginForm.reset();
    dynamicLoginForm.style.display = 'block';
  }
  if (dynamicRegisterForm) {
    dynamicRegisterForm.reset();
    dynamicRegisterForm.style.display = 'none';
  }
  if (dynamicAuthToggle) {
    dynamicAuthToggle.textContent = 'Switch to Register';
  }
}

// Switch sidebar tabs
function switchSidebarTab(tab) {
  // Update tab buttons
  document.querySelectorAll('.sidebar-tab').forEach(tabBtn => {
    tabBtn.classList.remove('active');
  });
  const activeTab = document.querySelector(`[data-tab="${tab}"]`);
  if (activeTab) {
    activeTab.classList.add('active');
  }

  // Update content
  document.querySelectorAll('.sidebar-content').forEach(content => {
    content.style.display = 'none';
    content.classList.remove('active');
  });

  const activeContent = document.getElementById(`${tab}Content`);
  if (activeContent) {
    activeContent.style.display = 'block';
    activeContent.classList.add('active');
  }

  // Get fresh cart data
  const actualCart = JSON.parse(localStorage.getItem('cart')) || [];
  cart = actualCart;

  // Update footer based on active tab and cart content
  const sidebarFooter = document.getElementById('sidebarFooter');
  const cartFooter = document.getElementById('cartFooter');

  if (tab === 'cart' && cart.length > 0) {
    if (cartFooter) cartFooter.style.display = 'block';
    if (sidebarFooter) sidebarFooter.style.display = 'block';
  } else {
    if (cartFooter) cartFooter.style.display = 'none';
    if (sidebarFooter) sidebarFooter.style.display = 'none';
  }

  // Update tab counts
  updateTabCounts();

  // Update specific content
  if (tab === 'cart') {
    updateCartDisplay();
  } else if (tab === 'wishlist') {
    updateWishlistDisplay();
  } else if (tab === 'account') {
    updateAccountDisplay();
  }
}

// Animate cart icon when item added
function animateCartIcon() {
  const cartIcon = cartTrigger?.querySelector('i');
  if (cartIcon) {
    cartIcon.style.transform = 'scale(1.2)';
    cartIcon.style.color = '#0ABAB5';
    setTimeout(() => {
      cartIcon.style.transform = 'scale(1)';
      cartIcon.style.color = '#003825';
    }, 300);
  }
}

// Enhanced notification system with smooth animations
function showNotification(message, type = 'info') {
  console.log('Showing notification:', message, type); // Debug log

  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => {
    notification.remove();
  });

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;

  const colors = {
    success: '#10b981',
    error: '#ef4444',
    info: '#3b82f6',
    warning: '#f59e0b'
  };

  const icons = {
    success: 'bx-check-circle',
    error: 'bx-error-circle',
    info: 'bx-info-circle',
    warning: 'bx-error'
  };

  notification.innerHTML = `
    <div style="
      display: flex;
      align-items: center;
      gap: 12px;
      width: 28px;
      height: 28px;
      background: rgba(255, 255, 255, 0.25);
      border-radius: 50%;
      flex-shrink: 0;
      justify-content: center;
    ">
      <i class='bx ${icons[type]}' style="font-size: 18px; color: white;"></i>
    </div>
    <span style="flex: 1; line-height: 1.4; font-weight: 500; color: white;">${message}</span>
    <button onclick="this.parentElement.remove()" style="
      background: rgba(255, 255, 255, 0.15);
      border: none;
      color: white;
      cursor: pointer;
      font-size: 16px;
      padding: 4px;
      border-radius: 4px;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      ×
    </button>
  `;

  // Apply styles directly
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${colors[type]};
    color: white;
    padding: 16px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    z-index: 999999;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 12px;
    max-width: 350px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    transform: translateX(100%);
    opacity: 0;
    transition: all 0.3s ease;
  `;

  // Add to DOM
  document.body.appendChild(notification);

  // Force reflow and animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
    notification.style.opacity = '1';
  }, 10);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (document.contains(notification)) {
      notification.style.transform = 'translateX(100%)';
      notification.style.opacity = '0';
      setTimeout(() => {
        if (document.contains(notification)) {
          notification.remove();
        }
      }, 300);
    }
  }, 3000);
}

// Clear cart function
function clearCart() {
  cart = [];
  localStorage.setItem('cart', JSON.stringify([]));
  
  // Force update all cart displays
  updateCartDisplay();
  updateCartCount();
  updateTabCounts();
  
  // Hide footer when cart is empty
  const cartFooter = document.getElementById('cartFooter');
  const sidebarFooter = document.getElementById('sidebarFooter');
  if (cartFooter) cartFooter.style.display = 'none';
  if (sidebarFooter) sidebarFooter.style.display = 'none';
  
  showNotification('Cart cleared', 'info');
}

// Get cart total
function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Export functions for other scripts
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.updateCartDisplay = updateCartDisplay;
window.updateCartCount = updateCartCount;
window.showNotification = showNotification;
window.openSidebar = openSidebar;
window.closeSidebar = closeSidebar;
window.clearCart = clearCart;
window.getCartTotal = getCartTotal;
window.getCartItemCount = getCartItemCount;
const cartSidebarFooter = document.getElementById('cartSidebarFooter');
const cartSidebarTotal = document.getElementById('cartSidebarTotal');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartCount = document.getElementById('cartCount');
const cartSidebarCheckout = document.getElementById('cartSidebarCheckout');
const continueShopping = document.getElementById('continueShopping');

// Trigger elements for the unified sidebar
const accountTrigger = document.getElementById('accountTrigger');
const wishlistTrigger = document.getElementById('wishlistTrigger');

// Unified Sidebar elements
const unifiedSidebar = document.getElementById('unifiedSidebar') || cartSidebar; // Use cartSidebar if unifiedSidebar is not defined
const unifiedOverlay = document.getElementById('unifiedOverlay') || cartOverlay; // Use cartOverlay if unifiedOverlay is not defined

// Legacy wishlist elements (for compatibility) - removed to prevent errors

// Initialize cart
document.addEventListener('DOMContentLoaded', function() {
  updateCartDisplay();
  loadWishlist();
  updateWishlistDisplay();
  checkUserStatus();

  // Unified sidebar event listeners
  if (cartTrigger) {
    cartTrigger.addEventListener('click', function(e) {
      e.preventDefault();
      openSidebar('cart'); // Open with cart section
    });
  }

  if (accountTrigger) {
    accountTrigger.addEventListener('click', function(e) {
      e.preventDefault();
      openSidebar('account'); // Open with account section
    });
  }

  if (wishlistTrigger) {
    wishlistTrigger.addEventListener('click', function(e) {
      e.preventDefault();
      openSidebar('wishlist'); // Open with wishlist section
    });
  }

  // Mobile unified sidebar event listeners
  const cartTriggerMobile = document.getElementById('cartTriggerMobile');
  if (cartTriggerMobile) {
    cartTriggerMobile.addEventListener('click', function(e) {
      e.preventDefault();
      openSidebar('cart'); // Open with cart section
    });
  }

  const accountTriggerMobile = document.getElementById('accountTriggerMobile');
  if (accountTriggerMobile) {
    accountTriggerMobile.addEventListener('click', function(e) {
      e.preventDefault();
      openSidebar('account');
    });
    accountTriggerMobile.addEventListener('touchstart', function(e) {
      e.preventDefault();
      openSidebar('account');
    }, { passive: false });
  }

  const wishlistTriggerMobile = document.getElementById('wishlistTriggerMobile');
  if (wishlistTriggerMobile) {
    wishlistTriggerMobile.addEventListener('click', function(e) {
      e.preventDefault();
      openSidebar('wishlist');
    });
    wishlistTriggerMobile.addEventListener('touchstart', function(e) {
      e.preventDefault();
      openSidebar('wishlist');
    }, { passive: false });
  }

  // Close sidebar with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (unifiedSidebar.classList.contains('open')) {
        closeSidebar();
      }
    }
  });

  // Close sidebars by clicking overlay
  if (unifiedOverlay) {
    unifiedOverlay.addEventListener('click', closeSidebar);
  }

  // Close sidebar button
  if (cartSidebarClose) {
    cartSidebarClose.addEventListener('click', closeSidebar);
  }

  // Continue shopping button
  if (continueShopping) {
    continueShopping.addEventListener('click', closeSidebar);
  }

  // Add click listeners to category items
  const categories = document.querySelectorAll('.category:not(.sale)');
  categories.forEach(category => {
    category.addEventListener('click', function() {
      const categoryName = this.querySelector('h3').textContent.toLowerCase().replace(/'/g, '').replace(/\s+/g, '-');
      const categoryTitle = this.querySelector('h3').textContent;

      // Check if product exists in products object
      if (homeProducts[categoryName]) {
        addToCart(categoryName);
      } else {
        // Add basic product info if not exists
        if (!window.products) window.products = {};
        window.homeProducts[categoryName] = {
          name: categoryTitle,
          brand: 'Various',
          price: 99.99,
          image: 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg'
        };
        addToCart(categoryName);
      }
    });
  });

  // Add click listeners to deal cards
  const dealCards = document.querySelectorAll('.deal-card');
  dealCards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Check if the click was on an add to cart button
      if (e.target.closest('.add-to-cart-btn') || e.target.closest('.add-btn')) {
        e.stopPropagation();
        const productId = this.dataset.product;
        if (productId && homeProducts[productId]) {
          addToCart(productId);
        }
        return;
      }

      // Navigate to product page based on data-product-id
      const productId = this.getAttribute('data-product-id');
      const homeToProductMapping = {
        'chanel-no5': 'chanel-no5-100',
        'tom-ford-oud': 'tomford-black-orchid',
        'dior-sauvage': 'dior-sauvage-100',
        'versace-eros': 'versace-eros-flame'
      };

      const targetProductId = homeToProductMapping[productId] || 'chanel-no5-100';
      window.location.href = `product.html?id=${targetProductId}`;
    });
  });

  // Checkout button
  if (cartSidebarCheckout) {
    cartSidebarCheckout.addEventListener('click', function() {
      if (cart.length > 0) {
        // Store cart data in localStorage for checkout page
        localStorage.setItem('cart', JSON.stringify(cart));
        window.location.href = 'checkout.html';
      } else {
        alert('Your cart is empty!');
      }
    });
  }
});

// Cart sidebar functions (now managed by unified sidebar)
function openCartSidebar() {
  openSidebar('cart');
}

function closeCartSidebar() {
  closeSidebar();
}

// Add item to cart
function addToCart(productId) {
  const product = homeProducts[productId];
  if (product) {
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: productId,
        name: getProductName(productId),
        price: getProductPrice(productId),
        quantity: 1
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Show success message
    showNotification(`${product.name} added to cart!`, 'success');
  }
}

// Remove item from cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  updateCartDisplay();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = newQuantity;
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartDisplay();
      updateCartCount();
    }
  }
}

// Update cart display
function updateCartDisplay() {
  // Calculate total
  cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Update cart count
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElement = document.getElementById('cartCount');
  if (cartCountElement) {
    cartCountElement.textContent = totalItems;
    if (totalItems > 0) {
      cartCountElement.classList.add('show');
    } else {
      cartCountElement.classList.remove('show');
    }
  }

  // Update cart totals in sidebar
  const cartSidebarTotalElement = document.getElementById('cartSidebarTotal');
  const cartSubtotalElement = document.getElementById('cartSubtotal');

  if (cartSidebarTotalElement) {
    cartSidebarTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
  }
  if (cartSubtotalElement) {
    cartSubtotalElement.textContent = `$${cartTotal.toFixed(2)}`;
  }

  // Update cart items in sidebar - only if elements exist
  const currentCartItemsList = document.getElementById('cartItemsList');
  const currentCartEmptyState = document.getElementById('cartEmptyState');
  const currentCartSidebarFooter = document.getElementById('cartSidebarFooter');

  if (currentCartItemsList && currentCartEmptyState && currentCartSidebarFooter) {
    // Show/hide empty state and footer
    if (cart.length === 0) {
      currentCartEmptyState.style.display = 'block';
      currentCartSidebarFooter.style.display = 'none';
      // Clear any existing items
      const existingItems = currentCartItemsList.querySelectorAll('.cart-sidebar-item');
      existingItems.forEach(item => item.remove());
    } else {
      currentCartEmptyState.style.display = 'none';
      currentCartSidebarFooter.style.display = 'block';

      // Clear existing items except empty state
      const existingItems = currentCartItemsList.querySelectorAll('.cart-sidebar-item');
      existingItems.forEach(item => item.remove());

      // Add current cart items
      cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-sidebar-item';
        cartItem.innerHTML = `
          <div class="cart-item-image">
            <i class='bx bx-gift'></i>
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-name">${item.name}</h4>
            <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            <div class="cart-item-controls">
              <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
              <span class="quantity-display">${item.quantity}</span>
              <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
              <button class="remove-item-btn" onclick="removeFromCart('${item.id}')">Remove</button>
            </div>
          </div>
        `;
        currentCartItemsList.appendChild(cartItem);
      });
    }
  }
}

// Enhanced notification system handles cart messages

// Add CSS animations for the message
if (!document.querySelector('#cart-message-styles')) {
  const styles = document.createElement('style');
  styles.id = 'cart-message-styles';
  styles.textContent = `
    @keyframes slideInMessage {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @keyframes fadeOutMessage {
      from {
        opacity: 1;
        transform: translateX(0);
      }
      to {
        opacity: 0;
        transform: translateX(100%);
      }
    }
  `;
  document.head.appendChild(styles);
}

// Helper functions to get product details (assuming you have a way to access product data)
function getProductName(productId) {
  return homeProducts[productId]?.name || 'Unknown Product';
}

function getProductPrice(productId) {
  return homeProducts[productId]?.price || 0.00;
}

// Export cart data for checkout page
function getCartData() {
  return {
    items: cart,
    total: getCartTotal()
  };
}

// Unified Sidebar Functions
let currentActiveTab = 'cart'; // Default to cart

function openUnifiedSidebar(tab = 'cart') {
  currentActiveTab = tab;
  updateSidebarContent();
  updateActiveHeaderLink();

  const sidebar = document.getElementById('unifiedSidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (sidebar && overlay) {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function switchToSection(section) {
  currentActiveTab = section;

  // Update header links
  const headerLinks = document.querySelectorAll('.cart-sidebar-header .cart-header-links');
  if (headerLinks.length > 0) {
    const links = headerLinks[0].querySelectorAll('span');
    links.forEach(link => link.classList.remove('active'));

    if (section === 'cart') {
      links[2]?.classList.add('active');
      updateCartDisplay();
    } else if (section === 'wishlist') {
      links[0]?.classList.add('active');
      updateWishlistDisplay();
    } else if (section === 'account') {
      links[1]?.classList.add('active');
      updateAccountDisplay();
    }
  }
}

function updateWishlistDisplay() {
  const wishlistItemsList = document.getElementById('wishlistItems');
  const emptyWishlistState = document.getElementById('emptyWishlist');

  if (!wishlistItemsList) return;

  // Clear existing items
  wishlistItemsList.innerHTML = '';

  if (wishlist.length === 0) {
    if (emptyWishlistState) {
      emptyWishlistState.style.display = 'block';
    }
  } else {
    if (emptyWishlistState) {
      emptyWishlistState.style.display = 'none';
    }
    wishlist.forEach((item, index) => {
      const wishlistItemHTML = `
        <div class="wishlist-item">
          <div class="wishlist-item-image">
            <img src="${item.image || 'front-view-perfume-bottle-flowers-light-blue-background-free-space.jpg'}" alt="${item.name}">
          </div>
          <div class="wishlist-item-details">
            <div class="wishlist-item-info">
              <h4 class="wishlist-item-name">${item.name}</h4>
              <div class="wishlist-item-brand">${item.brand}</div>
              <div class="wishlist-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="wishlist-item-controls">
              <button class="add-to-cart-btn" onclick="addToCart('${item.id}'); removeFromWishlist('${item.id}')">
                <i class='bx bx-shopping-bag'></i> Add to Cart
              </button>
              <button class="remove-item-btn" onclick="removeFromWishlist('${item.id}')">
                <i class='bx bx-trash'></i>
              </button>
            </div>
          </div>
        </div>
      `;
      wishlistItemsList.insertAdjacentHTML('beforeend', wishlistItemHTML);
    });
  }
}

function updateAccountDisplay() {
  const authFormsContainer = document.getElementById('authFormsContainer');
  const userProfileContainer = document.getElementById('userProfileContainer');
  const userWelcomeMessage = document.getElementById('userWelcomeMessage');

  if (currentUser) {
    if (authFormsContainer) authFormsContainer.style.display = 'none';
    if (userProfileContainer) userProfileContainer.style.display = 'block';
    if (userWelcomeMessage) userWelcomeMessage.textContent = `Hello, ${currentUser.name}!`;
  } else {
    if (authFormsContainer) authFormsContainer.style.display = 'block';
    if (userProfileContainer) userProfileContainer.style.display = 'none';
  }
}

// Wishlist functions
function addToWishlist(productId) {
  const product = homeProducts[productId];
  if (!product) return;

  const wishlistItem = {
    id: productId,
    name: product.name,
    brand: product.brand,
    price: product.price,
    originalPrice: product.originalPrice,
    image: product.image,
    addedAt: new Date().toISOString()
  };

  const existingIndex = wishlist.findIndex(item => item.id === productId);
  if (existingIndex === -1) {
    wishlist.push(wishlistItem);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    showNotification(`${product.name} added to wishlist!`, 'success');
  }
}

function removeFromWishlist(productId) {
  const index = wishlist.findIndex(item => item.id === productId);
  if (index > -1) {
    const removedItem = wishlist.splice(index, 1)[0];
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistDisplay();
    showNotification(`${removedItem.name} removed from wishlist`, 'info');
  }
}

// Make functions global
window.switchToSection = switchToSection;
window.addToWishlist = addToWishlist;
window.removeFromWishlist = removeFromWishlist;

function closeUnifiedSidebar() {
  const sidebar = document.getElementById('unifiedSidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = 'auto';

  // Reset dynamically created forms when closing
  const dynamicLoginForm = document.getElementById('loginForm');
  const dynamicRegisterForm = document.getElementById('registerForm');
  const dynamicAuthToggle = document.getElementById('authToggle');

  if (dynamicLoginForm) {
    dynamicLoginForm.reset();
    dynamicLoginForm.style.display = 'block';
  }
  if (dynamicRegisterForm) {
    dynamicRegisterForm.reset();
    dynamicRegisterForm.style.display = 'none';
  }
  if (dynamicAuthToggle) {
    dynamicAuthToggle.textContent = 'Switch to Register';
  }
}

function updateActiveHeaderLink() {
  const headerLinksContainer = document.querySelector('.cart-sidebar-header .cart-header-links');
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  if (headerLinksContainer) {
    headerLinksContainer.innerHTML = `
      <span onclick="switchToSection('wishlist')" class="${currentActiveTab === 'wishlist' ? 'active' : ''}">Wishlist(${wishlist.length})</span>
      <span onclick="switchToSection('account')" class="${currentActiveTab === 'account' ? 'active' : ''}">My Account</span>
      <span onclick="switchToSection('cart')" class="${currentActiveTab === 'cart' ? 'active' : ''}">Bag(${totalItems})</span>
    `;
  }
}

function updateSidebarContent() {
  const sidebarBody = document.getElementById('sidebarBody'); // Assuming the main content area is within 'sidebarBody'

  // Hide all content initially
  const cartContent = document.getElementById('cartContent');
  const wishlistContent = document.getElementById('wishlistContent');
  const accountContent = document.getElementById('accountContent');

  if (cartContent) cartContent.style.display = 'none';
  if (wishlistContent) wishlistContent.style.display = 'none';
  if (accountContent) accountContent.style.display = 'none';

  if (currentActiveTab === 'cart') {
    if (cartContent) cartContent.style.display = 'block';
    updateCartDisplay();
    const cartFooter = document.getElementById('cartFooter');
    if (cartFooter) cartFooter.style.display = cart.length > 0 ? 'block' : 'none';
  } else if (currentActiveTab === 'wishlist') {
    if (wishlistContent) wishlistContent.style.display = 'block';
    updateWishlistDisplay();
    const wishlistFooter = document.getElementById('wishlistFooter');
    if (wishlistFooter) wishlistFooter.style.display = 'none'; // Wishlist typically doesn't have a footer like cart
  } else if (currentActiveTab === 'account') {
    if (accountContent) accountContent.style.display = 'block';
    updateAccountDisplay();
    const accountFooter = document.getElementById('accountFooter');
    if (accountFooter) accountFooter.style.display = 'none';
  }
}

// Account Sidebar Functions - Replaced by unified sidebar functions
// function openAccountSidebar() { ... }
// function closeAccountSidebar() { ... }

// Wishlist Sidebar Functions - Replaced by unified sidebar functions
// function openWishlistSidebar() { ... }
// function closeWishlistSidebar() { ... }


function handleLogin(e) {
  e.preventDefault();
  const email = e.target.elements.email.value;
  const password = e.target.elements.password.value;

  // Simulate login
  if (email === 'user@example.com' && password === 'password') {
    currentUser = { name: 'User', email: email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateAccountDisplay();
    closeSidebar(); // Changed from closeAccountModal
    showNotification('Login successful!', 'success');
  } else {
    showNotification('Invalid email or password.', 'error');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = e.target.elements.name.value;
  const email = e.target.elements.email.value;
  const password = e.target.elements.password.value;

  // Simulate registration
  currentUser = { name: name, email: email };
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  updateAccountDisplay();
  closeSidebar(); // Changed from closeAccountModal
  showNotification('Registration successful! Welcome, ' + name + '!', 'success');
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  updateAccountDisplay();
  showNotification('You have been logged out.', 'info');
}

function checkUserStatus() {
  // Since we're using dynamic content in the unified sidebar,
  // we don't need to update static elements here.
  // The user status will be reflected when the sidebar content is updated.

  // If the sidebar is currently open and showing account section, update it
  if (document.getElementById('unifiedSidebar').classList.contains('open') && currentActiveTab === 'account') {
    updateSidebarContent();
    updateActiveHeaderLink();
  }
}

// Wishlist Sidebar Functions - Replaced by unified sidebar functions
// function openWishlistSidebar() { ... }
// function closeWishlistSidebar() { ... }

function addToWishlist(productId) {
  const product = homeProducts[productId];
  if (product && !wishlist.some(item => item.id === productId)) {
    wishlist.push({ id: productId, name: product.name, price: product.price });
    updateWishlistDisplay();
    showNotification(`${product.name} added to wishlist!`, 'success');
    saveWishlist();
  } else if (wishlist.some(item => item.id === productId)) {
    showNotification(`${product.name} is already in your wishlist.`, 'warning');
  }
}

function removeFromWishlist(productId) {
  wishlist = wishlist.filter(item => item.id !== productId);
  updateWishlistDisplay();
  showNotification('Item removed from wishlist.', 'info');
  saveWishlist();
}

function updateWishlistDisplay() {
  // Since we're using unified sidebar, we don't need to update wishlistItemsList
  // The wishlist content is dynamically generated in updateSidebarContent()

  // Update wishlist count in main header
  const wishlistCount = document.getElementById('wishlistCount');
  if (wishlistCount) {
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.display = wishlist.length > 0 ? 'block' : 'none';
  }

  // Update wishlist count in cart sidebar header if it exists
  const cartWishlistCount = document.getElementById('cartWishlistCount');
  if (cartWishlistCount) {
    cartWishlistCount.textContent = wishlist.length;
  }

  // If the sidebar is currently open and showing wishlist section, update it
  const currentUnifiedSidebar = document.getElementById('unifiedSidebar');
  if (currentUnifiedSidebar && currentUnifiedSidebar.classList.contains('open') && currentActiveTab === 'wishlist') {
    updateSidebarContent();
    updateActiveHeaderLink();
  }
}

function saveWishlist() {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function loadWishlist() {
  const savedWishlist = localStorage.getItem('wishlist');
  if (savedWishlist) {
    wishlist = JSON.parse(savedWishlist);
  }
}

// Newsletter subscription functionality
document.addEventListener('DOMContentLoaded', function() {
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const emailInput = document.getElementById('newsletterEmail');
      const submitBtn = newsletterForm.querySelector('.newsletter-btn');
      const email = emailInput.value.trim();

      // Validate email
      if (!email || !email.includes('@') || email.length < 5) {
        showNotification('Please enter a valid email address', 'error');
        return;
      }

      // Store original button content
      const originalContent = submitBtn.innerHTML;

      // Show loading state
      submitBtn.innerHTML = '<span>Subscribing...</span><i class="bx bx-loader-alt bx-spin"></i>';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      // Simulate API call
      setTimeout(() => {
        // Success state
        submitBtn.innerHTML = '<span>Subscribed!</span><i class="bx bx-check"></i>';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        // Show success notification
        showNotification('Welcome to Scentorium! Check your email for exclusive offers.', 'success');

        // Clear form
        emailInput.value = '';

        // Reset button after 3 seconds
        setTimeout(() => {
          submitBtn.innerHTML = originalContent;
          submitBtn.style.background = 'linear-gradient(135deg, #3b82f6, #8b5cf6)';
          submitBtn.style.opacity = '1';
          submitBtn.disabled = false;
        }, 3000);

      }, 1500);
    });
  }

  // Handle footer newsletter form
  const footerNewsletterForm = document.getElementById('footerNewsletterForm');
  if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('footerNewsletterEmail').value;

      // Show success message
      showMessage(`Thank you! We've added ${email} to our exclusive newsletter.`, 'success');

      // Reset form
      this.reset();
    });
  }

  // Handle brands newsletter form (if exists)
  const brandsNewsletterForm = document.getElementById('brandsNewsletterForm');
  if (brandsNewsletterForm) {
    brandsNewsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('brandsNewsletterEmail').value;

      // Show success message
      showMessage(`Welcome to our fragrance community! ${email} has been subscribed.`, 'success');

      // Reset form
      this.reset();
    });
  }

  function showMessage(text, type) {
    const message = document.createElement('div');
    message.className = `newsletter-message ${type}`;
    message.textContent = text;
    message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;

    document.body.appendChild(message);

    setTimeout(() => {
      message.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(message);
      }, 300);
    }, 4000);
  }
});

// Enhanced notification system
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => notification.remove());

  // Create notification
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;

  // Set icon based on type
  let icon = 'bx-info-circle';
  let bgColor = '#3b82f6';

  switch(type) {
    case 'success':
      icon = 'bx-check-circle';
      bgColor = '#10b981';
      break;
    case 'error':
      icon = 'bx-error-circle';
      bgColor = '#ef4444';
      break;
    case 'warning':
      icon = 'bx-error';
      bgColor = '#f59e0b';
      break;
  }

  notification.innerHTML = `
    <div class="notification-content">
      <i class="bx ${icon}"></i>
      <span>${message}</span>
    </div>
    <button class="notification-close" onclick="this.parentElement.remove()">
      <i class="bx bx-x"></i>
    </button>
  `;

  // Apply styles
  Object.assign(notification.style, {
    position: 'fixed',
    top: '24px',
    right: '24px',
    background: bgColor,
    color: 'white',
    padding: '16px 20px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    zIndex: '10000',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontSize: '14px',
    fontWeight: '500',
    maxWidth: '400px',
    transform: 'translateX(100%)',
    transition: 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    backdropFilter: 'blur(10px)'
  });

  // Style close button
  const closeBtn = notification.querySelector('.notification-close');
  Object.assign(closeBtn.style, {
    background: 'rgba(255, 255, 255, 0.2)',
    border: 'none',
    borderRadius: '6px',
    color: 'white',
    cursor: 'pointer',
    padding: '4px',
    marginLeft: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    transition: 'background 0.2s ease'
  });

  closeBtn.addEventListener('mouseenter', () => {
    closeBtn.style.background = 'rgba(255, 255, 255, 0.3)';
  });

  closeBtn.addEventListener('mouseleave', () => {
    closeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
  });

  // Add to page
  document.body.appendChild(notification);

  // Animate in
  requestAnimationFrame(() => {
    notification.style.transform = 'translateX(0)';
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (document.contains(notification)) {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (document.contains(notification)) {
          notification.remove();
        }
      }, 300);
    }
  }, 5000);
}


// Initialize authentication
function initializeAuth() {
  // Login form handler
  const loginFormEl = document.getElementById('loginFormEl');
  if (loginFormEl) {
    loginFormEl.addEventListener('submit', function(e) {
      e.preventDefault();
      login(e);
    });
  }

  // Register form handler
  const registerFormEl = document.getElementById('registerFormEl');
  if (registerFormEl) {
    registerFormEl.addEventListener('submit', function(e) {
      e.preventDefault();
      register(e);
    });
  }
  
  // Add click handlers for dynamic forms in sidebar
  document.addEventListener('click', function(e) {
    if (e.target && e.target.closest('.auth-submit-btn')) {
      e.preventDefault();
      const form = e.target.closest('form');
      if (form && form.id === 'loginFormEl') {
        login(e);
      } else if (form && form.id === 'registerFormEl') {
        register(e);
      }
    }
  });
}

// Make functions globally accessible
function redirectToOrderHistory() {
  // Check if user is logged in
  let currentUser;
  try {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
  } catch (e) {
    currentUser = null;
  }
  
  if (!currentUser || !currentUser.email) {
    showNotification('Please log in to view your order history', 'warning');
    return;
  }
  
  console.log('Redirecting to order history for user:', currentUser);
  
  // Close the sidebar first
  closeSidebar();

  // Add a small delay to ensure smooth transition
  setTimeout(() => {
    // Redirect to the customer panel
    window.location.href = 'admin-panel.html';
  }, 300);
}

// Function to view customer dashboard
function viewDashboard() {
  let currentUser;
  try {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
  } catch (e) {
    currentUser = null;
  }
  
  if (!currentUser || !currentUser.email) {
    showNotification('Please log in to access your dashboard', 'warning');
    return;
  }
  
  console.log('Redirecting to dashboard for user:', currentUser);
  
  closeSidebar();
  setTimeout(() => {
    window.location.href = 'admin-panel.html';
  }, 300);
}

// Function to manage profile
function manageProfile() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!currentUser) {
    showNotification('Please log in to manage your profile', 'warning');
    return;
  }
  
  closeSidebar();
  setTimeout(() => {
    window.location.href = 'admin-panel.html#profile';
  }, 300);
}

// Global function assignments
window.addToWishlist = addToWishlist;
window.removeFromWishlist = removeFromWishlist;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.updateQuantity = updateQuantity;
window.login = login;
window.logout = logout;
window.register = register;
window.toggleAuthForm = toggleAuthForm;
window.closeSidebar = closeSidebar;
window.openSidebar = openSidebar;
window.switchSidebarTab = switchSidebarTab;
window.redirectToOrderHistory = redirectToOrderHistory;
window.addToCartFromWishlist = addToCartFromWishlist;
window.viewDashboard = viewDashboard;
window.manageProfile = manageProfile;

// Scroll to Top Functionality
function initializeScrollToTop() {
  const scrollToTopBtn = document.getElementById('scrollToTop');

  if (!scrollToTopBtn) return;

  // Show/hide button based on scroll position
  function toggleScrollButton() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = (scrollTop / documentHeight) * 360; // Convert to degrees for conic-gradient

    if (scrollTop > 300) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }

    // Update progress ring
    scrollToTopBtn.style.setProperty('--scroll-progress', `${scrollProgress}deg`);
  }

  // Smooth scroll to top
  function scrollToTop() {
    const startPosition = window.pageYOffset;
    const startTime = performance.now();
    const duration = 800; // Duration in milliseconds

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }

    function animateScroll(currentTime) {
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startPosition * (1 - ease));

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    }

    requestAnimationFrame(animateScroll);

    // Add click animation
    scrollToTopBtn.style.transform = 'translateY(-1px) scale(1.05)';
    setTimeout(() => {
      if (scrollToTopBtn.classList.contains('visible')) {
        scrollToTopBtn.style.transform = 'translateY(0) scale(1)';
      }
    }, 150);
  }

  // Event listeners
  window.addEventListener('scroll', toggleScrollButton, { passive: true });
  scrollToTopBtn.addEventListener('click', scrollToTop);

  // Initial check
  toggleScrollButton();
}

window.redirectToOrderHistory = redirectToOrderHistory;

// Removed redundant functions
// window.openAccountFromCart = openAccountFromCart;
// window.openWishlistFromCart = openWishlistFromCart;
// window.openWishlistFromAccount = openWishlistFromAccount;

// Update initial cart display to include wishlist count and update header links
// This function is now called within openUnifiedSidebar and updateActiveHeaderLink
// function updateCartDisplay() { ... }

// Hero Slideshow functionality - Auto-sliding only with fast loading
let slideIndex = 1;
let slideTimer;

// Initialize slideshow and carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  if (document.querySelector('.hero-slideshow')) {
    initializeSlideshow();
  }
  if (document.querySelector('#dealsCarousel')) {
    initializeDealsCarousel();
  }
  if (document.querySelector('.countdown-timer')) {
    initializeCountdownTimers();
  }
});

// Countdown Timer Functionality
function initializeCountdownTimers() {
  const timers = document.querySelectorAll('.countdown-timer');
  
  timers.forEach((timer, index) => {
    // Set different end times for each timer
    const endTimes = [
      new Date().getTime() + (2 * 24 * 60 * 60 * 1000) + (15 * 60 * 60 * 1000) + (30 * 60 * 1000) + (45 * 1000), // 2d 15h 30m 45s
      new Date().getTime() + (1 * 24 * 60 * 60 * 1000) + (8 * 60 * 60 * 1000) + (22 * 60 * 1000) + (18 * 1000),   // 1d 8h 22m 18s
      new Date().getTime() + (3 * 24 * 60 * 60 * 1000) + (12 * 60 * 60 * 1000) + (45 * 60 * 1000) + (20 * 1000),  // 3d 12h 45m 20s
      new Date().getTime() + (23 * 60 * 60 * 1000) + (59 * 60 * 1000) + (30 * 1000)  // 23h 59m 30s
    ];
    
    const endTime = endTimes[index] || endTimes[0];
    
    function updateTimer() {
      const now = new Date().getTime();
      const distance = endTime - now;
      
      if (distance < 0) {
        // Timer expired
        timer.innerHTML = '<div class="timer-expired">Offer Expired</div>';
        return;
      }
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      const daysEl = timer.querySelector('[data-days]');
      const hoursEl = timer.querySelector('[data-hours]');
      const minutesEl = timer.querySelector('[data-minutes]');
      const secondsEl = timer.querySelector('[data-seconds]');
      
      if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
      if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
      if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
      if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
    }
    
    // Update immediately
    updateTimer();
    
    // Update every second
    setInterval(updateTimer, 1000);
  });
}

// Deals Carousel Functionality
let currentSlide = 0;
let itemsPerView = 4;
let totalItems = 0;
let maxSlides = 0;

function initializeDealsCarousel() {
  const carousel = document.getElementById('dealsCarousel');
  const deals = carousel.querySelectorAll('.deal-card');
  totalItems = deals.length;

  // Set initial items per view based on screen size
  updateItemsPerView();
  calculateMaxSlides();
  setupCarouselDots();
  updateCarouselView();

  // Add resize listener
  window.addEventListener('resize', function() {
    updateItemsPerView();
    calculateMaxSlides();
    setupCarouselDots();
    updateCarouselView();
  });

  // Auto-play carousel disabled
  // setInterval(() => {
  //   if (currentSlide < maxSlides - 1) {
  //     moveCarousel(1);
  //   } else {
  //     currentSlide = -1;
  //     moveCarousel(1);
  //   }
  // }, 5000);
}

function updateItemsPerView() {
  const width = window.innerWidth;
  if (width <= 480) {
    itemsPerView = 1;
  } else if (width <= 768) {
    itemsPerView = 2;
  } else if (width <= 1024) {
    itemsPerView = 3;
  } else {
    itemsPerView = 4;
  }
}

function calculateMaxSlides() {
  maxSlides = Math.ceil(totalItems / itemsPerView);
  if (currentSlide >= maxSlides) {
    currentSlide = maxSlides - 1;
  }
}

function setupCarouselDots() {
  const dotsContainer = document.getElementById('carouselDots');
  if (!dotsContainer) return;

  dotsContainer.innerHTML = '';

  for (let i = 0; i < maxSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot';
    if (i === currentSlide) {
      dot.classList.add('active');
    }
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
}

function moveCarousel(direction) {
  const carousel = document.getElementById('dealsCarousel');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  currentSlide += direction;

  if (currentSlide < 0) {
    currentSlide = maxSlides - 1;
  } else if (currentSlide >= maxSlides) {
    currentSlide = 0;
  }

  updateCarouselView();
}

function goToSlide(slideIndex) {
  currentSlide = slideIndex;
  updateCarouselView();
}

function updateCarouselView() {
  const carousel = document.getElementById('dealsCarousel');
  const dealCards = carousel.querySelectorAll('.deal-card');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dots = document.querySelectorAll('.carousel-dot');

  // Hide all cards first
  dealCards.forEach(card => {
    card.style.display = 'none';
  });

  // Show cards for current slide
  const startIndex = currentSlide * itemsPerView;
  const endIndex = Math.min(startIndex + itemsPerView, totalItems);

  for (let i = startIndex; i < endIndex; i++) {
    if (dealCards[i]) {
      dealCards[i].style.display = 'block';
    }
  }

  // Update button states
  if (prevBtn) {
    prevBtn.disabled = currentSlide === 0;
  }
  if (nextBtn) {
    nextBtn.disabled = currentSlide >= maxSlides - 1;
  }

  // Update dots
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

// Make functions global
window.moveCarousel = moveCarousel;
window.goToSlide = goToSlide;

function initializeSlideshow() {
  showSlide(slideIndex);
  startAutoSlide();
}

function showSlide(n) {
  const slides = document.querySelectorAll('.slide');

  if (!slides.length) return;

  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }

  // Hide all slides
  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  // Show current slide
  if (slides[slideIndex - 1]) {
    slides[slideIndex - 1].classList.add('active');
  }
}

function nextSlide() {
  slideIndex++;
  const slides = document.querySelectorAll('.slide');
  if (slideIndex > slides.length) { slideIndex = 1; }
  showSlide(slideIndex);
}

function startAutoSlide() {
  slideTimer = setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

// Pause slideshow on hover, resume on mouse leave
document.addEventListener('DOMContentLoaded', function() {
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mouseenter', function() {
      clearInterval(slideTimer);
    });

    hero.addEventListener('mouseleave', function() {
      startAutoSlide();
    });
  }
});

// Initialize search functionality
function initializeSearch() {
  // Initialize desktop search
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  // Initialize mobile search
  const mobileSearchInputs = document.querySelectorAll('.mobile-search input[name="q"]');

  function setupSearchFunctionality(input, results) {
    if (input && results) {
      input.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        results.innerHTML = ''; // Clear previous results

        if (query.length < 2) {
          results.style.display = 'none';
          return;
        }

        results.style.display = 'block';

        let found = false;
        for (const productId in products) {
          const product = homeProducts[productId];
          if (product.name.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.category && product.category.toLowerCase().includes(query)) {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
              <img src="${product.image || 'placeholder.jpg'}" alt="${product.name}" loading="lazy">
              <div class="result-info">
                <h4>${product.name}</h4>
                <p>${product.brand}</p>
                <span>$${product.price.toFixed(2)}</span>
              </div>
              <button class="add-to-cart-btn-search" onclick="addToCart('${productId}'); closeSearch()"><i class='bx bx-shopping-bag'></i></button>
            `;
            resultItem.addEventListener('click', function(e) {
              if (!e.target.closest('.add-to-cart-btn-search')) {
                window.location.href = `product.html?id=${productId}`;
              }
            });
            results.appendChild(resultItem);
            found = true;
          }
        }

        if (!found) {
          results.innerHTML = '<p>No products found.</p>';
        }
      });
    }
  }

  // Setup desktop search
  if (searchInput && searchResults) {
    setupSearchFunctionality(searchInput, searchResults);
  }

  // Setup mobile search for each mobile search input
  mobileSearchInputs.forEach(mobileInput => {
    // Create results container for mobile if it doesn't exist
    let mobileResults = mobileInput.parentElement.nextElementSibling;
    if (!mobileResults || !mobileResults.classList.contains('search-results')) {
      mobileResults = document.createElement('div');
      mobileResults.className = 'search-results mobile-search-results';
      mobileResults.style.display = 'none';
      mobileInput.parentElement.parentElement.appendChild(mobileResults);
    }
    setupSearchFunctionality(mobileInput, mobileResults);
  });

  // Close search results when clicking outside
  document.addEventListener('click', function(e) {
    const allSearchContainers = document.querySelectorAll('.search-container, .mobile-search');
    const allSearchResults = document.querySelectorAll('.search-results');

    let clickedInsideSearch = false;
    allSearchContainers.forEach(container => {
      if (e.target.closest('.search-container') || e.target.closest('.mobile-search')) {
        clickedInsideSearch = true;
      }
    });

    if (!clickedInsideSearch) {
      allSearchResults.forEach(results => {
        if (results.style.display === 'block') {
          results.style.display = 'none';
        }
      });
    }
  });
}

function closeSearch() {
  // Close desktop search
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  if (searchInput) searchInput.value = '';
  if (searchResults) searchResults.style.display = 'none';

  // Close mobile search
  const mobileSearchInputs = document.querySelectorAll('.mobile-search input[name="q"]');
  const mobileSearchResults = document.querySelectorAll('.mobile-search-results');

  mobileSearchInputs.forEach(input => {
    if (input) input.value = '';
  });

  mobileSearchResults.forEach(results => {
    if (results) results.style.display = 'none';
  });
}

// Initialize mobile menu
function initializeMobileMenu() {
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const mobileMenuClose = document.getElementById('mobileMenuClose');

  // Check if we're on a mobile device
  function isMobileDevice() {
    return window.innerWidth <= 767.98;
  }

  if (menuToggle && mobileMenu) {
    let touchStarted = false;

    // Function to handle menu toggle
    function toggleMobileMenu(e) {
      e.preventDefault();
      e.stopPropagation();

      console.log('Mobile menu toggle clicked'); // Debug log

      mobileMenu.classList.toggle('open');
      mobileMenuOverlay.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';

      // Change icon
      const icon = menuToggle.querySelector('i');
      if (mobileMenu.classList.contains('open')) {
        icon.className = 'bx bx-x';
      } else {
        icon.className = 'bx bx-menu';
      }
    }

    // Handle touch events properly
    menuToggle.addEventListener('touchstart', function(e) {
      touchStarted = true;
      e.preventDefault();
      console.log('Touch start detected on menu toggle');
    }, { passive: false });

    menuToggle.addEventListener('touchend', function(e) {
      if (touchStarted) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Touch end detected on menu toggle');
        toggleMobileMenu(e);
        touchStarted = false;
      }
    }, { passive: false });

    // Fallback click event for devices that don't support touch properly
    menuToggle.addEventListener('click', function(e) {
      if (!touchStarted) {
        console.log('Click event detected on menu toggle');
        toggleMobileMenu(e);
      }
    });

    // Close menu
    function closeMenu() {
      mobileMenu.classList.remove('open');
      mobileMenuOverlay.classList.remove('active');
      document.body.style.overflow = '';
      if (menuToggle.querySelector('i')) {
        menuToggle.querySelector('i').className = 'bx bx-menu';
      }
    }

    // Close button
    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', closeMenu);
    }

    // Overlay click
    if (mobileMenuOverlay) {
      mobileMenuOverlay.addEventListener('click', closeMenu);
    }

    // Dropdown functionality
    const dropdownToggles = mobileMenu.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
      toggle.addEventListener('click', function(e) {
        e.preventDefault();
        const dropdownId = this.getAttribute('data-dropdown') + '-dropdown';
        const dropdown = document.getElementById(dropdownId);
        const icon = this.querySelector('i');

        if (dropdown) {
          dropdown.classList.toggle('open');
          dropdown.classList.toggle('show');
          if (icon) {
            icon.style.transform = dropdown.classList.contains('open') ? 'rotate(180deg)' : 'rotate(0deg)';
          }
        }
      });
    });

    // Close menu when a non-dropdown link is clicked
    mobileMenu.querySelectorAll('a:not(.dropdown-toggle)').forEach(link => {
      link.addEventListener('click', function() {
        closeMenu();
      });
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        closeMenu();
      }
    });

    // Close menu when resizing to desktop
    window.addEventListener('resize', function() {
      if (!isMobileDevice() && mobileMenu.classList.contains('open')) {
        closeMenu();
      }
    });

    // Prevent mobile menu interaction on desktop
    window.addEventListener('resize', function() {
      if (!isMobileDevice()) {
        closeMenu();
      }
    });
  }
}

// Initialize mobile responsive functions
function initializeMobileResponsive() {
  // Handle mobile viewport
  const viewport = document.querySelector('meta[name="viewport"]');
  if (!viewport) {
    const meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
    document.getElementsByTagName('head')[0].appendChild(meta);
  }

  // Handle mobile touch events for dropdowns
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(dropdown => {
    const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');

    if (dropdownToggle && dropdownMenu) {
      dropdownToggle.addEventListener('touchstart', function(e) {
        e.preventDefault();
        e.stopPropagation(); // Prevent triggering document touch event
        const isOpen = dropdownMenu.style.display === 'block';

        // Close all other dropdowns
        dropdowns.forEach(other => {
          if (other !== dropdown) {
            const otherMenu = other.querySelector('.dropdown-menu');
            if (otherMenu) {
              otherMenu.style.display = 'none';
            }
          }
        });

        // Toggle current dropdown
        dropdownMenu.style.display = isOpen ? 'none' : 'block';
      });
    }
  });

  // Close dropdowns when clicking outside
  document.addEventListener('touchstart', function(e) {
    if (!e.target.closest('.dropdown')) {
      dropdowns.forEach(dropdown => {
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');
        if (dropdownMenu) {
          dropdownMenu.style.display = 'none';
        }
      });
    }
  });

  // Handle mobile search form behavior
  const searchForm = document.querySelector('.search-form');
  const searchInput = searchForm ? searchForm.querySelector('input[type="text"]') : null;
  const searchContainer = document.querySelector('.search-container');

  if (searchForm && searchInput && searchContainer) {
    searchInput.addEventListener('focus', () => {
      if (window.innerWidth <= 768) {
        searchContainer.style.position = 'fixed';
        searchContainer.style.top = '0';
        searchContainer.style.left = '0';
        searchContainer.style.width = '100%';
        searchContainer.style.zIndex = '1000';
        searchContainer.style.backgroundColor = 'white';
        searchContainer.style.padding = '10px 15px';
        searchContainer.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        searchForm.style.width = '100%'; // Ensure search form takes full width
      }
    });

    searchInput.addEventListener('blur', () => {
      // Only reset styles if the input is empty or if we are leaving the search context
      // A small delay is used to allow click events on search results to register
      setTimeout(() => {
        if (!searchInput.value && window.innerWidth <= 768) {
          searchContainer.style.position = '';
          searchContainer.style.top = '';
          searchContainer.style.left = '';
          searchContainer.style.width = '';
          searchContainer.style.zIndex = '';
          searchContainer.style.backgroundColor = '';
          searchContainer.style.padding = '';
          searchContainer.style.boxShadow = '';
          searchForm.style.width = ''; // Reset search form width
          if (document.getElementById('search-results')) {
            document.getElementById('search-results').style.display = 'none'; // Hide results
          }
        } else if (window.innerWidth > 768) {
          // On larger screens, reset styles if focus is lost
          searchContainer.style.position = '';
          searchContainer.style.top = '';
          searchContainer.style.left = '';
          searchContainer.style.width = '';
          searchContainer.style.zIndex = '';
          searchContainer.style.backgroundColor = '';
          searchContainer.style.padding = '';
          searchContainer.style.boxShadow = '';
          searchForm.style.width = '';
        }
      }, 100);
    });

    // Prevent form submission on Enter key if search results are visible
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && window.innerWidth <= 768) {
        e.preventDefault(); // Prevent default form submission
        // Optionally trigger search or keep focus
      }
    });
  }


  // Handle mobile category interactions
  const categories = document.querySelectorAll('.category');
  categories.forEach(category => {
    category.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.97)';
      this.style.transition = 'transform 0.2s ease';
    });

    category.addEventListener('touchend', function() {
      this.style.transform = '';
    });
  });

  // Handle window resize to reset search styles if needed
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      const searchContainer = document.querySelector('.search-container');
      if (searchContainer) {
        searchContainer.style.position = '';
        searchContainer.style.top = '';
        searchContainer.style.left = '';
        searchContainer.style.width = '';
        searchContainer.style.zIndex = '';
        searchContainer.style.backgroundColor = '';
        searchContainer.style.padding = '';
        searchContainer.style.boxShadow = '';
      }
      const searchForm = document.querySelector('.search-form');
      if (searchForm) {
        searchForm.style.width = '';
      }
      // Hide search results on resize if they are visible
      const searchResults = document.getElementById('search-results');
      if (searchResults) {
        searchResults.style.display = 'none';
      }
    }
  });

  // Handle mobile cart improvements
  const cartSidebar = document.querySelector('.cart-sidebar');
  if (cartSidebar && window.innerWidth <= 768) {
    cartSidebar.style.width = '100vw'; // Make sidebar full width on mobile
    cartSidebar.style.height = '100vh'; // Make sidebar full height on mobile
    cartSidebar.style.right = '0'; // Align to the right
    cartSidebar.style.left = '0'; // Align to the left
    cartSidebar.style.top = '0'; // Align to the top
  } else if (cartSidebar) {
    cartSidebar.style.width = ''; // Reset to default for larger screens
    cartSidebar.style.height = '';
    cartSidebar.style.right = '';
    cartSidebar.style.left = '';
    cartSidebar.style.top = '';
  }

  // Prevent horizontal scroll on mobile body
  document.body.style.overflowX = 'hidden';
}

// Initialize hero slideshow
function initializeHeroSlideshow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const slides = hero.querySelectorAll('.slide');
  if (slides.length === 0) return;

  let currentSlideIndex = 0;
  let heroTimer;

  function showHeroSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }

  function nextHeroSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    showHeroSlide(currentSlideIndex);
  }

  function startHeroAutoSlide() {
    heroTimer = setInterval(nextHeroSlide, 5000);
  }

  function stopHeroAutoSlide() {
    clearInterval(heroTimer);
  }

  // Initial slide display
  showHeroSlide(currentSlideIndex);
  startHeroAutoSlide();

  // Pause on hover
  hero.addEventListener('mouseenter', stopHeroAutoSlide);
  hero.addEventListener('mouseleave', startHeroAutoSlide);

  // Add navigation dots/arrows if needed
  const slideNav = document.createElement('div');
  slideNav.className = 'hero-slide-nav';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero-nav-dot';
    if (i === currentSlideIndex) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentSlideIndex = i;
      showHeroSlide(currentSlideIndex);
      stopHeroAutoSlide(); // Reset timer on manual navigation
      startHeroAutoSlide();
    });
    slideNav.appendChild(dot);
  });
  hero.appendChild(slideNav);

  // Update active dot on slide change
  const updateActiveDot = () => {
    const dots = slideNav.querySelectorAll('.hero-nav-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlideIndex);
    });
  };

  // Override nextHeroSlide to update dots
  const originalNextHeroSlide = nextHeroSlide;
  nextHeroSlide = () => {
    originalNextHeroSlide();
    updateActiveDot();
  };
}

// Placeholder for Cart Functionality Initialization
function initializeCartFunctionality() {
  // This function is now integrated into the main DOMContentLoaded listener and uses unified sidebar logic.
  // Existing setupCartEventListeners() and related functions handle cart interactions.
}

// Placeholder for Wishlist Functionality Initialization
function initializeWishlistFunctionality() {
  // This function is now integrated into the main DOMContentLoaded listener and uses unified sidebar logic.
  // Existing loadWishlist(), updateWishlistDisplay(), and related functions handle wishlist interactions.
}

// Enhanced interactions for Today's Signature Selections cards
document.addEventListener('DOMContentLoaded', function() {
    initializeEnhancedCardInteractions();
});

function initializeEnhancedCardInteractions() {
    addButtonEnhancements();
    addAnimationStyles();
    enhanceCarouselButtons();
}

// Enhanced button interactions
function addButtonEnhancements() {
    const addBtns = document.querySelectorAll('.add-btn');
    const floatingBtns = document.querySelectorAll('.floating-action-btn');

    // Enhanced add to cart functionality
    addBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            handleAddToCart(this);
        });
    });

    // Enhanced floating action buttons
    floatingBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            addRippleEffect(this, e);

            if (this.classList.contains('wishlist')) {
                handleWishlistToggle(this);
            } else if (this.classList.contains('cart')) {
                handleAddToCart(this);
            }
        });
    });
}

// Add ripple effect to buttons
function addRippleEffect(button, event) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;

    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Handle add to cart with loading state
function handleAddToCart(button) {
    if (button.classList.contains('loading')) return;

    const originalText = button.textContent;

    // Add loading state
    button.classList.add('loading');
    button.textContent = '';

    // Simulate API call
    setTimeout(() => {
        button.classList.remove('loading');
        button.classList.add('success');
        button.textContent = 'Added!';

        // Reset after 2 seconds
        setTimeout(() => {
            button.classList.remove('success');
            button.textContent = originalText;
        }, 2000);
    }, 1500);
}

// Handle wishlist toggle
function handleWishlistToggle(button) {
    const icon = button.querySelector('i');
    const isActive = button.classList.contains('active');

    if (isActive) {
        button.classList.remove('active');
        icon.className = 'bx bx-heart';
    } else {
        button.classList.add('active');
        icon.className = 'bx bxs-heart';

        // Add heart animation
        button.style.animation = 'heartBeat 0.6s ease-in-out';
        setTimeout(() => {
            button.style.animation = '';
        }, 600);
    }
}

// Enhance carousel buttons
function enhanceCarouselButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            addButtonPressEffect(this);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            addButtonPressEffect(this);
        });
    }
}

// Add button press effect
function addButtonPressEffect(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}

// Add CSS for enhanced animations
function addAnimationStyles() {
    if (document.getElementById('enhanced-animations')) return;

    const style = document.createElement('style');
    style.id = 'enhanced-animations';
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }

        @keyframes heartBeat {
            0%, 100% { transform: scale(1); }
            25% { transform: scale(1.2); }
            50% { transform: scale(1.1); }
            75% { transform: scale(1.15); }
        }

        .floating-action-btn.active {
            background: linear-gradient(135deg, #dc3545, #c82333) !important;
            color: white !important;
            transform: scale(1.1);
        }

        /* Enhanced card entrance animations */
        .deal-card {
            animation: fadeInUp 0.6s ease-out forwards;
            opacity: 0;
            transform: translateY(30px);
        }

        .deal-card:nth-child(1) { animation-delay: 0.1s; }
        .deal-card:nth-child(2) { animation-delay: 0.2s; }
        .deal-card:nth-child(3) { animation-delay: 0.3s; }
        .deal-card:nth-child(4) { animation-delay: 0.4s; }
        .deal-card:nth-child(5) { animation-delay: 0.5s; }
        .deal-card:nth-child(6) { animation-delay: 0.6s; }

        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Reduce motion for accessibility */
        @media (prefers-reduced-motion: reduce) {
            .deal-card {
                animation: none !important;
                opacity: 1 !important;
                transform: none !important;
            }

            .deal-card:hover {
                transform: none !important;
            }

            .floating-actions {
                opacity: 1 !important;
                transform: none !important;
            }

            .carousel-btn {
                animation: none !important;
            }
        }
    `;
    document.head.appendChild(style);
}

// Brand Filter Functionality
function initializeBrandFilter() {
  const filterTabs = document.querySelectorAll('.filter-tab');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      filterTabs.forEach(t => t.classList.remove('active'));

      // Add active class to clicked tab
      tab.classList.add('active');

      // Get filter value
      const filterValue = tab.getAttribute('data-filter');

      // Filter products
      filterProducts(filterValue);
    });
  });
}

function filterProducts(brand) {
  const products = document.querySelectorAll('.trending-item');

  products.forEach(product => {
    if (brand === 'all') {
      product.style.display = 'block';
    } else {
      const productBrand = product.getAttribute('data-brand');
      if (productBrand === brand) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    }
  });
}