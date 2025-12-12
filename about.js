
// ====================================
// ABOUT PAGE JAVASCRIPT
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing Scentorium About Page...');

    // Initialize all components
    initializeScrollAnimations();
    initializeCounterAnimations();
    initializeTeamInteractions();
    initializeValueCardHovers();
    initializeSmoothScrolling();
    
    console.log('✅ Scentorium About Page initialized successfully');
});

// ====================================
// SCROLL ANIMATIONS
// ====================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger counter animation for stats
                if (entry.target.classList.contains('statistics-section')) {
                    animateCounters();
                }
                
                // Add staggered animation for child elements
                const childElements = entry.target.querySelectorAll('.story-content, .mission-card, .value-card, .team-member, .stat-card, .certification-card');
                childElements.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate-in');
                    }, index * 150);
                });
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('.brand-story, .mission-vision, .company-values, .team-section, .statistics-section, .certifications-section, .cta-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Enhanced initial animation setup
    const animatedElements = document.querySelectorAll('.story-content, .mission-card, .value-card, .team-member, .stat-card, .certification-card');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(40px) scale(0.95)';
        element.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1)`;
    });
}

// ====================================
// COUNTER ANIMATIONS
// ====================================

function initializeCounterAnimations() {
    // This will be called when the statistics section comes into view
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    });
}

// ====================================
// TEAM INTERACTIONS
// ====================================

function initializeTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        const memberImage = member.querySelector('.member-image');
        const memberOverlay = member.querySelector('.member-overlay');
        
        member.addEventListener('mouseenter', () => {
            memberOverlay.style.opacity = '1';
            memberImage.style.transform = 'scale(1.05)';
        });
        
        member.addEventListener('mouseleave', () => {
            memberOverlay.style.opacity = '0';
            memberImage.style.transform = 'scale(1)';
        });
    });
}

// ====================================
// VALUE CARD HOVERS
// ====================================

function initializeValueCardHovers() {
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add enhanced hover effects
            const icon = card.querySelector('.value-icon');
            const stat = card.querySelector('.value-stat');
            const title = card.querySelector('h3');
            
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(-8deg)';
                icon.style.boxShadow = '0 12px 30px rgba(10, 186, 181, 0.4)';
            }
            
            if (stat) {
                stat.style.transform = 'translateY(-4px) scale(1.02)';
                stat.style.boxShadow = '0 4px 15px rgba(10, 186, 181, 0.2)';
            }
            
            if (title) {
                title.style.color = '#0ABAB5';
                title.style.transform = 'translateY(-2px)';
            }
            
            // Add subtle glow effect
            card.style.boxShadow = `
                0 25px 50px rgba(0, 0, 0, 0.08),
                0 8px 25px rgba(10, 186, 181, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.6),
                0 0 40px rgba(10, 186, 181, 0.1)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.value-icon');
            const stat = card.querySelector('.value-stat');
            const title = card.querySelector('h3');
            
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.boxShadow = 'none';
            }
            
            if (stat) {
                stat.style.transform = 'translateY(0) scale(1)';
                stat.style.boxShadow = 'none';
            }
            
            if (title) {
                title.style.color = '#1e293b';
                title.style.transform = 'translateY(0)';
            }
            
            // Reset card styling
            card.style.boxShadow = '';
        });
    });
}

// ====================================
// SMOOTH SCROLLING
// ====================================

function initializeSmoothScrolling() {
    // Smooth scroll for internal links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ====================================
// NEWSLETTER FORM HANDLING
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('footerNewsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('footerNewsletterEmail').value;
            
            if (email) {
                // Show success message
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                
                // Reset form
                newsletterForm.reset();
            }
        });
    }
});

// ====================================
// UTILITY FUNCTIONS
// ====================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#0ABAB5'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
    
    @keyframes shimmer {
        0% {
            background-position: -1000px 0;
        }
        100% {
            background-position: 1000px 0;
        }
    }
    
    .animate-in .story-content,
    .animate-in .mission-card,
    .animate-in .value-card,
    .animate-in .team-member,
    .animate-in .stat-card,
    .animate-in .certification-card {
        opacity: 1 !important;
        transform: translateY(0) scale(1) !important;
        animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    
    /* Refined transitions for all interactive elements */
    .value-card h3,
    .team-member h3,
    .stat-card .stat-number {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    /* Enhanced focus states for accessibility */
    .value-card:focus,
    .team-member:focus,
    .cta-button:focus {
        outline: 3px solid rgba(10, 186, 181, 0.5);
        outline-offset: 4px;
    }
`;
document.head.appendChild(style);

// ====================================
// PARALLAX EFFECTS
// ====================================

function initializeParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.hero-background, .stats-container');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach((element, index) => {
            const rate = scrolled * -0.5;
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Initialize parallax on load
document.addEventListener('DOMContentLoaded', initializeParallaxEffects);

// ====================================
// PERFORMANCE OPTIMIZATIONS
// ====================================

// Debounce scroll events for better performance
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    // Handle scroll-based animations here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);
