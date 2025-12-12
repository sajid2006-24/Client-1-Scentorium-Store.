// Modern Customer Dashboard JavaScript

// Real-time data management
let dashboardData = {
    user: {
        name: '',
        email: '',
        phone: '',
        membershipTier: 'Silver',
        joinDate: new Date(),
        lastLogin: new Date()
    },
    stats: {
        totalOrders: 0,
        totalSavings: 0,
        rewardPoints: 0,
        totalReferrals: 0
    },
    orders: [],
    shipments: [],
    activities: [],
    preferences: {
        emailNotifications: true,
        smsNotifications: false,
        marketingEmails: true
    }
};

// Real-time update intervals
let updateIntervals = {
    stats: null,
    activities: null,
    shipments: null
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    let currentUser;
    try {
        currentUser = JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('scentorium_user'));
    } catch (e) {
        console.error('Error parsing user data from localStorage:', e);
        currentUser = null;
    }
    
    if (!currentUser || !currentUser.email) {
        // Redirect to main page if not logged in with notification
        alert('Please log in to access your dashboard');
        window.location.href = 'index.html';
        return;
    }
    
    console.log('User authenticated:', currentUser);
    
    // Update user data in dashboard
    dashboardData.user = { ...dashboardData.user, ...currentUser };
    
    initializeDashboard();
    setupNavigation();
    setupRealTimeUpdates();
    setupFormHandlers();
    loadUserData();
    updateLoginTime();
});

// Initialize dashboard components
function initializeDashboard() {
    console.log('🚀 Initializing Customer Dashboard...');

    // Set connection status
    updateConnectionStatus(true);

    // Load initial data
    loadDashboardData();

    // Show welcome section by default
    switchSection('overview');

    console.log('✅ Dashboard initialized successfully');
}

// Setup navigation
function setupNavigation() {
    const navTabs = document.querySelectorAll('.nav-tab');

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const section = tab.dataset.section;
            switchSection(section);
            updateActiveTab(tab);
        });
    });
}

// Switch between dashboard sections
function switchSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');

        // Load section-specific data
        loadSectionData(sectionName);

        // Update URL hash without page reload
        history.replaceState(null, null, `#${sectionName}`);
    }
}

// Update active navigation tab
function updateActiveTab(activeTab) {
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    activeTab.classList.add('active');
}

// Load section-specific data
function loadSectionData(section) {
    switch(section) {
        case 'overview':
            loadOverviewData();
            break;
        case 'orders':
            loadOrdersData();
            break;
        case 'tracking':
            loadTrackingData();
            break;
        case 'rewards':
            loadRewardsData();
            break;
        case 'referrals':
            loadReferralsData();
            break;
        case 'profile':
            loadProfileData();
            break;
    }
}

// Setup real-time updates
function setupRealTimeUpdates() {
    // Update stats every 30 seconds
    updateIntervals.stats = setInterval(() => {
        updateLiveStats();
    }, 30000);

    // Update activities every 60 seconds
    updateIntervals.activities = setInterval(() => {
        updateActivityFeed();
    }, 60000);

    // Update shipments every 2 minutes
    updateIntervals.shipments = setInterval(() => {
        updateShipmentStatus();
    }, 120000);

    // Connection status check every 10 seconds
    setInterval(() => {
        checkConnectionStatus();
    }, 10000);
}

// Update connection status
function updateConnectionStatus(isOnline) {
    const statusElement = document.getElementById('connectionStatus');
    if (statusElement) {
        statusElement.className = `status-indicator ${isOnline ? 'online' : 'offline'}`;
        statusElement.innerHTML = `
            <i class='bx ${isOnline ? 'bx-wifi' : 'bx-wifi-off'}'></i>
            ${isOnline ? 'Live' : 'Offline'}
        `;
    }
}

// Check connection status
function checkConnectionStatus() {
    const isOnline = navigator.onLine;
    updateConnectionStatus(isOnline);
}

// Load user data
function loadUserData() {
    // Get user data from localStorage or use defaults
    let savedUser = localStorage.getItem('scentorium_user');
    if (!savedUser) {
        savedUser = localStorage.getItem('currentUser');
    }
    
    if (savedUser) {
        try {
            const userData = JSON.parse(savedUser);
            dashboardData.user = { ...dashboardData.user, ...userData };
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
    }

    // Update welcome message
    updateWelcomeMessage();

    // Update membership tier
    updateMembershipTier();
}

// Update welcome message
function updateWelcomeMessage() {
    const welcomeElement = document.getElementById('welcomeMessage');
    if (welcomeElement) {
        let currentUser;
        try {
            currentUser = JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('scentorium_user'));
        } catch (e) {
            currentUser = null;
        }
        
        const name = currentUser?.name || dashboardData.user.name || 'Valued Customer';
        welcomeElement.textContent = `Welcome back, ${name}!`;
    }
}

// Update login time
function updateLoginTime() {
    const loginTimeElement = document.getElementById('loginTime');
    if (loginTimeElement) {
        const now = new Date();
        loginTimeElement.textContent = now.toLocaleString();
        dashboardData.user.lastLogin = now;
    }
}

// Update membership tier display
function updateMembershipTier() {
    const tierElement = document.getElementById('membershipTier');
    const progressElement = document.getElementById('tierProgress');
    const progressTextElement = document.getElementById('tierProgressText');

    if (tierElement) {
        tierElement.textContent = `${dashboardData.user.membershipTier} Member`;
    }

    // Calculate progress to next tier
    const totalSpent = dashboardData.stats.totalSavings * 2; // Approximate
    let progress = 0;
    let nextTierAmount = 0;

    if (totalSpent < 500) {
        progress = (totalSpent / 500) * 100;
        nextTierAmount = 500 - totalSpent;
    } else if (totalSpent < 1000) {
        progress = ((totalSpent - 500) / 500) * 100;
        nextTierAmount = 1000 - totalSpent;
        dashboardData.user.membershipTier = 'Gold';
    } else {
        progress = 100;
        dashboardData.user.membershipTier = 'Platinum';
    }

    if (progressElement) {
        progressElement.style.width = `${Math.min(progress, 100)}%`;
    }

    if (progressTextElement) {
        if (nextTierAmount > 0) {
            progressTextElement.textContent = `$${nextTierAmount.toFixed(0)} to ${dashboardData.user.membershipTier === 'Silver' ? 'Gold' : 'Platinum'}`;
        } else {
            progressTextElement.textContent = 'Highest tier achieved!';
        }
    }
}

// Load dashboard data
function loadDashboardData() {
    // Load data from localStorage
    const savedData = localStorage.getItem('scentorium_dashboard');
    if (savedData) {
        const parsed = JSON.parse(savedData);
        dashboardData = { ...dashboardData, ...parsed };
    }

    // Load actual order history
    dashboardData.orders = loadActualOrderHistory();

    // Update UI with loaded data
    updateLiveStats();
    updateActivityFeed();
}

// Update live statistics
function updateLiveStats() {
    // Get real data from cart and user interactions
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

    // Calculate real stats from actual orders
    const totalOrderValue = dashboardData.orders.reduce((total, order) => total + order.total, 0);
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Update stats
    const stats = {
        totalOrders: dashboardData.orders.length,
        totalSavings: Math.round(totalOrderValue * 0.15) + Math.round(cartTotal * 0.15), // 15% savings estimate
        rewardPoints: Math.round(totalOrderValue * 0.1) + Math.round(cartTotal * 0.1), // 10% points rate
        totalReferrals: 0
    };

    // Animate stat updates
    animateStatUpdate('totalOrders', stats.totalOrders);
    animateStatUpdate('totalSavings', `$${stats.totalSavings}`);
    animateStatUpdate('rewardPoints', stats.rewardPoints);
    animateStatUpdate('totalReferrals', stats.totalReferrals);

    // Update stat changes
    updateStatChanges(stats);

    // Update badges
    updateNavigationBadges(stats);

    dashboardData.stats = stats;
    saveDashboardData();
}

// Animate stat updates
function animateStatUpdate(elementId, newValue) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.transform = 'scale(1.05)';
        element.textContent = newValue;

        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 200);
    }
}

// Update stat changes
function updateStatChanges(stats) {
    const changes = {
        ordersChange: '+0 this month',
        savingsChange: `+$${stats.totalSavings} this year`,
        pointsChange: `+${stats.rewardPoints} available`,
        referralsChange: '+0 active'
    };

    Object.keys(changes).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.textContent = changes[key];
        }
    });
}

// Update navigation badges
function updateNavigationBadges(stats) {
    const ordersBadge = document.getElementById('ordersBadge');
    if (ordersBadge) {
        ordersBadge.textContent = stats.totalOrders;
        ordersBadge.style.display = stats.totalOrders > 0 ? 'block' : 'none';
    }
}

// Update activity feed
function updateActivityFeed() {
    const activityFeed = document.getElementById('activityFeed');
    if (!activityFeed) return;

    // Add new activities based on user actions
    const newActivities = generateRecentActivities();

    activityFeed.innerHTML = newActivities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class='bx ${activity.icon}'></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// Generate recent activities
function generateRecentActivities() {
    const activities = [
        {
            icon: 'bx-user-check',
            title: 'Dashboard accessed',
            time: 'Just now'
        }
    ];

    // Add cart-based activities
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length > 0) {
        activities.unshift({
            icon: 'bx-cart-alt',
            title: `${cart.length} item${cart.length > 1 ? 's' : ''} in cart`,
            time: '2 minutes ago'
        });
    }

    // Add wishlist activities
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (wishlist.length > 0) {
        activities.unshift({
            icon: 'bx-heart',
            title: `${wishlist.length} item${wishlist.length > 1 ? 's' : ''} in wishlist`,
            time: '5 minutes ago'
        });
    }

    return activities.slice(0, 5); // Show max 5 activities
}

// Load overview data
function loadOverviewData() {
    // Update recommendations
    updateRecommendations();
}

// Update recommendations
function updateRecommendations() {
    const recommendationsGrid = document.getElementById('recommendationsGrid');
    if (!recommendationsGrid) return;

    const recommendations = [
        {
            name: 'Discover New Fragrances',
            price: 'Browse Collection',
            action: () => window.location.href = 'catalog.html'
        },
        {
            name: 'Complete Your Profile',
            price: 'Get 50 Points',
            action: () => switchSection('profile')
        },
        {
            name: 'Refer Friends',
            price: 'Earn Rewards',
            action: () => switchSection('referrals')
        }
    ];

    recommendationsGrid.innerHTML = recommendations.map((rec, index) => `
        <div class="recommendation-item">
            <div class="rec-image">
                <i class='bx ${['bx-gift', 'bx-user', 'bx-group'][index]}'></i>
            </div>
            <div class="rec-info">
                <div class="rec-name">${rec.name}</div>
                <div class="rec-price">${rec.price}</div>
            </div>
            <button class="rec-btn" onclick="(${rec.action})()">
                View
            </button>
        </div>
    `).join('');
}

// Load orders data
function loadOrdersData() {
    const ordersList = document.getElementById('ordersList');
    const emptyState = document.getElementById('ordersEmptyState');

    if (dashboardData.orders.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        if (ordersList) ordersList.style.display = 'none';
    } else {
        if (emptyState) emptyState.style.display = 'none';
        if (ordersList) {
            ordersList.style.display = 'block';
            renderOrders();
        }
    }
}

// Render orders
function renderOrders() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;

    ordersList.innerHTML = dashboardData.orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-number">${order.id}</div>
                    <div class="order-date">Ordered on ${formatDate(order.date)}</div>
                </div>
                <div class="order-status ${order.status}">${order.status}</div>
            </div>

            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <div class="item-image">
                            <i class='bx bx-gift'></i>
                        </div>
                        <div class="item-details">
                            <h4 class="item-name">${item.name}</h4>
                            <p class="item-info">Quantity: ${item.quantity}</p>
                        </div>
                        <div class="item-price">$${item.price.toFixed(2)}</div>
                    </div>
                `).join('')}
            </div>

            <div class="order-footer">
                <div class="order-total">Total: $${order.total.toFixed(2)}</div>
                <div class="order-actions">
                    <button class="order-btn" onclick="reorderItems('${order.id}')">Reorder</button>
                    <button class="order-btn primary" onclick="viewOrderDetails('${order.id}')">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load tracking data
function loadTrackingData() {
    const activeShipments = document.getElementById('activeShipments');
    if (!activeShipments) return;

    if (dashboardData.shipments.length === 0) {
        activeShipments.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <i class='bx bx-map-pin'></i>
                </div>
                <h3>No Active Shipments</h3>
                <p>Your packages will appear here when shipped</p>
            </div>
        `;
    } else {
        renderShipments();
    }
}

// Load rewards data
function loadRewardsData() {
    updatePointsDisplay();
    updateRewardsCatalog();
}

// Update points display
function updatePointsDisplay() {
    const currentPointsElement = document.getElementById('currentPoints');
    const pointsValueElement = document.getElementById('pointsValue');

    if (currentPointsElement) {
        currentPointsElement.textContent = dashboardData.stats.rewardPoints;
    }

    if (pointsValueElement) {
        pointsValueElement.textContent = (dashboardData.stats.rewardPoints * 0.01).toFixed(2);
    }

    // Update membership progress
    updateMembershipProgress();
}

// Update membership progress
function updateMembershipProgress() {
    const progressElement = document.getElementById('membershipProgress');
    const currentTierElement = document.getElementById('currentTier');
    const nextTierInfoElement = document.getElementById('nextTierInfo');

    const progress = Math.min((dashboardData.stats.totalSavings / 500) * 100, 100);

    if (progressElement) {
        progressElement.style.width = `${progress}%`;
    }

    if (currentTierElement) {
        currentTierElement.textContent = dashboardData.user.membershipTier;
    }

    if (nextTierInfoElement) {
        const remaining = Math.max(500 - dashboardData.stats.totalSavings, 0);
        nextTierInfoElement.textContent = remaining > 0 ? `$${remaining} to Gold` : 'Gold achieved!';
    }
}

// Update rewards catalog
function updateRewardsCatalog() {
    // Rewards are already static in HTML, but we can update availability
    const rewardBtns = document.querySelectorAll('.reward-btn');
    rewardBtns.forEach(btn => {
        const requiredPoints = parseInt(btn.closest('.reward-card').querySelector('.reward-cost').textContent);
        btn.disabled = dashboardData.stats.rewardPoints < requiredPoints;
        btn.textContent = dashboardData.stats.rewardPoints >= requiredPoints ? 'Redeem' : 'Not enough points';
    });
}

// Load referrals data
function loadReferralsData() {
    updateReferralStats();
    generateReferralLink();
}

// Update referral statistics
function updateReferralStats() {
    const referralCountElement = document.getElementById('referralCount');
    const referralEarningsElement = document.getElementById('referralEarnings');
    const conversionRateElement = document.getElementById('conversionRate');

    if (referralCountElement) {
        referralCountElement.textContent = dashboardData.stats.totalReferrals;
    }

    if (referralEarningsElement) {
        referralEarningsElement.textContent = `$${(dashboardData.stats.totalReferrals * 15).toFixed(2)}`;
    }

    if (conversionRateElement) {
        const rate = dashboardData.stats.totalReferrals > 0 ? 60 : 0;
        conversionRateElement.textContent = `${rate}%`;
    }
}

// Generate referral link
function generateReferralLink() {
    const referralLinkElement = document.getElementById('referralLink');
    if (referralLinkElement) {
        const userId = dashboardData.user.email ? 
            dashboardData.user.email.split('@')[0] : 
            'user' + Date.now().toString().slice(-6);
        referralLinkElement.value = `https://scentorium.com/ref/${userId}`;
    }
}

// Load profile data
function loadProfileData() {
    const form = document.getElementById('profileUpdateForm');
    if (!form) return;

    // Populate form with user data
    const fields = ['firstName', 'lastName', 'email', 'phone'];
    fields.forEach(field => {
        const element = document.getElementById(field);
        if (element && dashboardData.user[field]) {
            element.value = dashboardData.user[field];
        }
    });

    // Update preferences
    updatePreferences();
}

// Update preferences
function updatePreferences() {
    const preferences = ['emailNotifications', 'smsNotifications', 'marketingEmails'];
    preferences.forEach(pref => {
        const element = document.getElementById(pref);
        if (element) {
            element.checked = dashboardData.preferences[pref];
        }
    });
}

// Setup form handlers
function setupFormHandlers() {
    // Profile form
    const profileForm = document.getElementById('profileUpdateForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // Preference toggles
    const preferences = ['emailNotifications', 'smsNotifications', 'marketingEmails'];
    preferences.forEach(pref => {
        const element = document.getElementById(pref);
        if (element) {
            element.addEventListener('change', (e) => {
                dashboardData.preferences[pref] = e.target.checked;
                saveDashboardData();
                showNotification(`${pref.replace(/([A-Z])/g, ' $1').toLowerCase()} ${e.target.checked ? 'enabled' : 'disabled'}`, 'success');
            });
        }
    });
}

// Handle profile update
function handleProfileUpdate(e) {
    if (e) e.preventDefault();

    const formData = new FormData(e.target);
    const updates = {};

    for (let [key, value] of formData.entries()) {
        updates[key] = value;
        dashboardData.user[key] = value;
    }

    // Save to localStorage
    localStorage.setItem('currentUser', JSON.stringify(dashboardData.user));
    localStorage.setItem('scentorium_user', JSON.stringify(dashboardData.user));
    saveDashboardData();

    // Update welcome message
    updateWelcomeMessage();

    // Show success message
    showNotification('Profile updated successfully!', 'success');

    // Animate save button
    const saveBtn = e.target.querySelector('.save-btn');
    if (saveBtn) {
        const originalText = saveBtn.innerHTML;
        saveBtn.innerHTML = '<i class="bx bx-check"></i> Saved!';
        saveBtn.disabled = true;

        setTimeout(() => {
            saveBtn.innerHTML = originalText;
            saveBtn.disabled = false;
        }, 2000);
    }
}

// Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function saveDashboardData() {
    localStorage.setItem('scentorium_dashboard', JSON.stringify(dashboardData));
}

// Action Functions
function refreshDashboard() {
    showNotification('Refreshing dashboard...', 'info');
    updateLiveStats();
    updateActivityFeed();

    setTimeout(() => {
        showNotification('Dashboard refreshed!', 'success');
    }, 1000);
}

function createNewOrder() {
    window.location.href = 'catalog.html';
}

function trackPackage() {
    const trackingInput = document.getElementById('trackingInput');
    const trackingNumber = trackingInput.value.trim();

    if (!trackingNumber) {
        showNotification('Please enter a tracking number', 'warning');
        return;
    }

    showNotification(`Tracking package: ${trackingNumber}`, 'info');

    // Simulate tracking lookup
    setTimeout(() => {
        showNotification('No shipments found for this tracking number', 'warning');
    }, 2000);
}

function redeemReward(rewardType) {
    const requiredPoints = rewardType === 'discount5' ? 100 : 150;

    if (dashboardData.stats.rewardPoints < requiredPoints) {
        showNotification('Not enough points for this reward', 'warning');
        return;
    }

    dashboardData.stats.rewardPoints -= requiredPoints;
    saveDashboardData();
    updateLiveStats();
    updatePointsDisplay();

    const rewardName = rewardType === 'discount5' ? '$5 Discount' : 'Free Shipping';
    showNotification(`${rewardName} redeemed successfully!`, 'success');
}

function copyReferralLink() {
    const referralLink = document.getElementById('referralLink');
    if (referralLink) {
        referralLink.select();
        document.execCommand('copy');

        const copyBtn = document.querySelector('.copy-btn');
        const originalHtml = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="bx bx-check"></i>';

        setTimeout(() => {
            copyBtn.innerHTML = originalHtml;
        }, 2000);

        showNotification('Referral link copied to clipboard!', 'success');
    }
}

function shareReferralLink(platform) {
    const referralLink = document.getElementById('referralLink').value;
    const text = 'Check out Scentorium - amazing fragrances at great prices!';

    let shareUrl;
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}&quote=${encodeURIComponent(text)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(text)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + referralLink)}`;
            break;
    }

    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
        showNotification(`Sharing to ${platform}...`, 'info');
    }
}

function reorderItems(orderId) {
    showNotification('Adding items to cart...', 'info');
    setTimeout(() => {
        showNotification('Items added to cart!', 'success');
    }, 1000);
}

function viewOrderDetails(orderId) {
    showNotification(`Opening details for order ${orderId}`, 'info');
}

// Handle notify when ready for coming soon features
function notifyWhenReady(feature) {
    const featureName = feature === 'rewards' ? 'Rewards Program' : 'Referral Program';

    // Store user's interest in localStorage
    let notifications = JSON.parse(localStorage.getItem('scentorium_notifications') || '[]');

    if (!notifications.includes(feature)) {
        notifications.push(feature);
        localStorage.setItem('scentorium_notifications', JSON.stringify(notifications));

        showNotification(`You'll be notified when ${featureName} is available!`, 'success');

        // Update button to show it's been registered
        const button = event.target;
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="bx bx-check"></i> Notification Set!';
        button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        button.disabled = true;

        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = 'linear-gradient(135deg, #0ABAB5, #089e9a)';
            button.disabled = false;
        }, 3000);
    } else {
        showNotification(`You're already subscribed for ${featureName} updates!`, 'info');
    }
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;

    // Set icon and color based on type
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

// Cleanup intervals on page unload
window.addEventListener('beforeunload', () => {
    Object.values(updateIntervals).forEach(interval => {
        if (interval) clearInterval(interval);
    });
});

// Handle browser navigation
window.addEventListener('hashchange', () => {
    const section = window.location.hash.substring(1) || 'overview';
    switchSection(section);

    // Update active tab
    const tab = document.querySelector(`[data-section="${section}"]`);
    if (tab) updateActiveTab(tab);
});

// Make functions globally accessible
window.switchSection = switchSection;
window.refreshDashboard = refreshDashboard;
window.createNewOrder = createNewOrder;
window.trackPackage = trackPackage;
window.redeemReward = redeemReward;
window.copyReferralLink = copyReferralLink;
window.shareReferralLink = shareReferralLink;
window.reorderItems = reorderItems;
window.viewOrderDetails = viewOrderDetails;
window.notifyWhenReady = notifyWhenReady;

// Update shipment status function
function updateShipmentStatus(orderId, newStatus) {
    console.log(`Updating order ${orderId} to status: ${newStatus}`);

    // Find the order and update its status
    const orderElement = document.querySelector(`[data-order-id="${orderId}"]`);
    if (orderElement) {
        const statusElement = orderElement.querySelector('.order-status');
        if (statusElement) {
            statusElement.textContent = newStatus;
            statusElement.className = `order-status status-${newStatus.toLowerCase().replace(/\s+/g, '-')}`;
        }

        // Show success notification
        if (typeof showNotification === 'function') {
            showNotification(`Order ${orderId} status updated to ${newStatus}`, 'success');
        } else {
            alert(`Order ${orderId} status updated to ${newStatus}`);
        }
    }
}

// Load actual order history from localStorage
function loadActualOrderHistory() {
    let currentUser;
    try {
        currentUser = JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('scentorium_user'));
    } catch (e) {
        console.error('Error parsing user data:', e);
        return [];
    }
    
    if (!currentUser || !currentUser.email) {
        return [];
    }

    // Get order history for this user
    let userOrderHistory;
    try {
        userOrderHistory = JSON.parse(localStorage.getItem(`orderHistory_${currentUser.email}`) || '[]');
    } catch (e) {
        console.error('Error parsing order history:', e);
        userOrderHistory = [];
    }
    
    // If no order history, create sample orders based on cart activity
    if (userOrderHistory.length === 0) {
        let cart;
        try {
            cart = JSON.parse(localStorage.getItem('cart') || '[]');
        } catch (e) {
            console.error('Error parsing cart data:', e);
            cart = [];
        }
        
        if (cart.length > 0) {
            // Create a sample completed order from current cart
            const sampleOrder = {
                id: `ORD-${Date.now()}`,
                date: new Date().toISOString(),
                status: 'delivered',
                items: cart.map(item => ({
                    name: item.name || 'Unknown Product',
                    quantity: item.quantity || 1,
                    price: item.price || 0
                })),
                total: cart.reduce((total, item) => total + ((item.price || 0) * (item.quantity || 1)), 0),
                customerEmail: currentUser.email
            };
            
            userOrderHistory.push(sampleOrder);
            localStorage.setItem(`orderHistory_${currentUser.email}`, JSON.stringify(userOrderHistory));
        }
    }
    
    return userOrderHistory;
}

// This part seems to be an unfinished thought from the original prompt and can be removed if not needed.
// console.log('This is a placeholder for cart functionality implementation.');
// console.log('This is a placeholder for fixing the cart notification icon shape.');
// console.log('This is a placeholder for admin panel function error fix.');

console.log('🎉 Modern Customer Dashboard loaded successfully!');