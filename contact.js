
// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }

    // Initialize form enhancements
    initializeFormEnhancements();
});

// Handle contact form submission
function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnIcon = submitBtn.querySelector('i:not(.btn-loading i)');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    // Get form data
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!validateContactForm(data)) {
        return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnIcon.style.display = 'none';
    btnLoading.style.display = 'block';
    
    // Simulate form submission
    setTimeout(() => {
        // Show success state
        btnLoading.style.display = 'none';
        btnText.textContent = 'Message Sent!';
        btnText.style.display = 'block';
        
        const checkIcon = document.createElement('i');
        checkIcon.className = 'bx bx-check';
        submitBtn.appendChild(checkIcon);
        
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        // Show success notification
        showNotification('Thank you for your message! Our team will respond within 2-4 hours.', 'success');
        
        // Reset form
        e.target.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            btnText.textContent = 'Send Message';
            submitBtn.removeChild(checkIcon);
            btnIcon.style.display = 'block';
            submitBtn.style.background = 'linear-gradient(135deg, #0ABAB5, #1a4d4d)';
            submitBtn.disabled = false;
        }, 3000);
        
    }, 2000);
}

// Validate contact form
function validateContactForm(data) {
    const errors = [];
    
    // Required field validation
    if (!data.firstName || data.firstName.trim().length < 2) {
        errors.push('First name must be at least 2 characters long');
    }
    
    if (!data.lastName || data.lastName.trim().length < 2) {
        errors.push('Last name must be at least 2 characters long');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject) {
        errors.push('Please select a subject');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    // Phone validation (if provided)
    if (data.phone && !isValidPhone(data.phone)) {
        errors.push('Please enter a valid phone number');
    }
    
    // Show errors if any
    if (errors.length > 0) {
        showNotification(errors.join('\n'), 'error');
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return phoneRegex.test(cleanPhone) && cleanPhone.length >= 10;
}

// Initialize form enhancements
function initializeFormEnhancements() {
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{3})(\d{3})/, '($1) $2');
            }
            e.target.value = value;
        });
    }
    
    // Order number formatting
    const orderNumberInput = document.getElementById('orderNumber');
    if (orderNumberInput) {
        orderNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.toUpperCase();
            if (value && !value.startsWith('SC-')) {
                value = 'SC-' + value.replace(/[^A-Z0-9]/g, '');
            }
            e.target.value = value;
        });
    }
    
    // Character counter for message
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        const maxLength = 1000;
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.cssText = `
            font-size: 12px;
            color: #64748b;
            text-align: right;
            margin-top: 4px;
        `;
        
        messageTextarea.parentNode.appendChild(counter);
        
        function updateCounter() {
            const remaining = maxLength - messageTextarea.value.length;
            counter.textContent = `${remaining} characters remaining`;
            counter.style.color = remaining < 50 ? '#ef4444' : '#64748b';
        }
        
        messageTextarea.addEventListener('input', updateCounter);
        messageTextarea.setAttribute('maxlength', maxLength);
        updateCounter();
    }
    
    // Form field animations
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
        });
        
        // Check if field has value on load
        if (input.value) {
            input.parentNode.classList.add('focused');
        }
    });
}

// FAQ Toggle functionality
function toggleFAQ(button) {
    const faqItem = button.parentNode;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = button.querySelector('i');
    
    // Close other open FAQs
    const allFAQs = document.querySelectorAll('.faq-item');
    allFAQs.forEach(item => {
        if (item !== faqItem) {
            const otherAnswer = item.querySelector('.faq-answer');
            const otherButton = item.querySelector('.faq-question');
            const otherIcon = otherButton.querySelector('i');
            
            otherAnswer.classList.remove('active');
            otherButton.classList.remove('active');
            otherIcon.style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle current FAQ
    const isActive = answer.classList.contains('active');
    
    if (isActive) {
        answer.classList.remove('active');
        button.classList.remove('active');
        icon.style.transform = 'rotate(0deg)';
    } else {
        answer.classList.add('active');
        button.classList.add('active');
        icon.style.transform = 'rotate(180deg)';
    }
}

// Enhanced notification system for contact page
function showContactNotification(message, type = 'info', duration = 5000) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.contact-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `contact-notification notification-${type}`;
    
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
            <span>${message.replace(/\n/g, '<br>')}</span>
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
        alignItems: 'flex-start',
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
        transition: 'background 0.2s ease',
        flexShrink: '0'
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
    
    // Auto remove
    setTimeout(() => {
        if (document.contains(notification)) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.contains(notification)) {
                    notification.remove();
                }
            }, 300);
        }
    }, duration);
}

// Override the global showNotification function for contact page
if (typeof showNotification === 'undefined') {
    window.showNotification = showContactNotification;
} else {
    // Use contact-specific notification for this page
    const originalShowNotification = window.showNotification;
    window.showNotification = function(message, type, duration) {
        if (document.getElementById('contactForm')) {
            showContactNotification(message, type, duration);
        } else {
            originalShowNotification(message, type, duration);
        }
    };
}

// Make functions globally accessible
window.toggleFAQ = toggleFAQ;

// Add smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add form field focus effects
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .form-group.focused label {
            color: #0ABAB5;
            transform: translateY(-2px);
        }
        
        .character-counter {
            transition: color 0.3s ease;
        }
        
        .contact-notification .notification-content {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            flex: 1;
        }
        
        .contact-notification .notification-content i {
            font-size: 18px;
            margin-top: 2px;
            flex-shrink: 0;
        }
        
        .contact-notification .notification-content span {
            line-height: 1.4;
        }
    `;
    document.head.appendChild(style);
});
