
// Privacy Preferences JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize privacy preferences
    initializePreferences();
    setupEventListeners();
});

function initializePreferences() {
    // Load saved preferences from localStorage
    const savedPreferences = JSON.parse(localStorage.getItem('privacyPreferences') || '{}');
    
    // Default preferences
    const defaultPreferences = {
        essential: true,
        analytics: true,
        marketing: false,
        personalization: true,
        orderEmails: true,
        promoEmails: true,
        tipsEmails: false,
        securityEmails: true,
        shippingSms: false,
        flashSms: false,
        partnerSharing: false,
        anonymousAnalytics: true,
        brandFeedback: false,
        googleServices: false,
        socialMedia: false,
        supportTools: true
    };

    // Merge with saved preferences
    const preferences = { ...defaultPreferences, ...savedPreferences };

    // Apply preferences to UI
    applyPreferencesToUI(preferences);
}

function applyPreferencesToUI(preferences) {
    // Cookie preferences
    document.getElementById('essential-cookies').checked = preferences.essential;
    document.getElementById('analytics-cookies').checked = preferences.analytics;
    document.getElementById('marketing-cookies').checked = preferences.marketing;
    document.getElementById('personalization-cookies').checked = preferences.personalization;

    // Email preferences
    document.getElementById('order-emails').checked = preferences.orderEmails;
    document.getElementById('promo-emails').checked = preferences.promoEmails;
    document.getElementById('tips-emails').checked = preferences.tipsEmails;
    document.getElementById('security-emails').checked = preferences.securityEmails;

    // SMS preferences
    document.getElementById('shipping-sms').checked = preferences.shippingSms;
    document.getElementById('flash-sms').checked = preferences.flashSms;

    // Data sharing preferences
    document.getElementById('partner-sharing').checked = preferences.partnerSharing;
    document.getElementById('anonymous-analytics').checked = preferences.anonymousAnalytics;
    document.getElementById('brand-feedback').checked = preferences.brandFeedback;

    // Third-party services
    document.getElementById('google-services').checked = preferences.googleServices;
    document.getElementById('social-media').checked = preferences.socialMedia;
    document.getElementById('support-tools').checked = preferences.supportTools;
}

function setupEventListeners() {
    // Get all toggle switches
    const toggles = document.querySelectorAll('.toggle-switch input[type="checkbox"]:not([disabled])');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            savePreferences();
            showSaveStatus('Preferences updated successfully');
        });
    });

    // Save preferences button
    const saveButton = document.getElementById('savePreferences');
    if (saveButton) {
        saveButton.addEventListener('click', function() {
            savePreferences();
            showSaveStatus('All preferences saved successfully');
        });
    }

    // Data management buttons
    setupDataManagementButtons();
}

function savePreferences() {
    const preferences = {
        essential: document.getElementById('essential-cookies').checked,
        analytics: document.getElementById('analytics-cookies').checked,
        marketing: document.getElementById('marketing-cookies').checked,
        personalization: document.getElementById('personalization-cookies').checked,
        orderEmails: document.getElementById('order-emails').checked,
        promoEmails: document.getElementById('promo-emails').checked,
        tipsEmails: document.getElementById('tips-emails').checked,
        securityEmails: document.getElementById('security-emails').checked,
        shippingSms: document.getElementById('shipping-sms').checked,
        flashSms: document.getElementById('flash-sms').checked,
        partnerSharing: document.getElementById('partner-sharing').checked,
        anonymousAnalytics: document.getElementById('anonymous-analytics').checked,
        brandFeedback: document.getElementById('brand-feedback').checked,
        googleServices: document.getElementById('google-services').checked,
        socialMedia: document.getElementById('social-media').checked,
        supportTools: document.getElementById('support-tools').checked,
        lastUpdated: new Date().toISOString()
    };

    // Save to localStorage
    localStorage.setItem('privacyPreferences', JSON.stringify(preferences));

    // Apply preferences to tracking scripts
    applyTrackingPreferences(preferences);
}

function applyTrackingPreferences(preferences) {
    // This would integrate with actual tracking scripts
    // For demo purposes, we'll just log the preferences
    
    if (preferences.analytics) {
        console.log('Analytics tracking enabled');
        // Enable Google Analytics or similar
    } else {
        console.log('Analytics tracking disabled');
        // Disable analytics tracking
    }

    if (preferences.marketing) {
        console.log('Marketing tracking enabled');
        // Enable marketing pixels, retargeting, etc.
    } else {
        console.log('Marketing tracking disabled');
        // Disable marketing tracking
    }

    if (preferences.googleServices) {
        console.log('Google services enabled');
        // Enable Google services integration
    } else {
        console.log('Google services disabled');
        // Disable Google services
    }

    if (preferences.socialMedia) {
        console.log('Social media integration enabled');
        // Enable social media widgets
    } else {
        console.log('Social media integration disabled');
        // Disable social media widgets
    }
}

function showSaveStatus(message) {
    const statusElement = document.getElementById('saveStatus');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.style.color = '#22c55e';
        
        // Reset after 3 seconds
        setTimeout(() => {
            statusElement.textContent = 'Changes are saved automatically';
            statusElement.style.color = '#22c55e';
        }, 3000);
    }
}

function setupDataManagementButtons() {
    // Request data export
    const exportButton = document.querySelector('.management-option .preference-btn.secondary');
    if (exportButton && exportButton.textContent.includes('Request Data Export')) {
        exportButton.addEventListener('click', function() {
            requestDataExport();
        });
    }

    // Manage account
    const manageButton = document.querySelector('.management-option .preference-btn.secondary');
    if (manageButton && manageButton.textContent.includes('Manage Account')) {
        manageButton.addEventListener('click', function() {
            // Redirect to account management page
            window.location.href = '#account';
        });
    }

    // Delete account
    const deleteButton = document.querySelector('.management-option .preference-btn.danger');
    if (deleteButton) {
        deleteButton.addEventListener('click', function() {
            confirmAccountDeletion();
        });
    }
}

function requestDataExport() {
    // Show confirmation dialog
    const confirmed = confirm('We will send a copy of your data to your registered email address within 7 business days. Continue?');
    
    if (confirmed) {
        // Simulate data export request
        showMessage('Data export request submitted. You will receive an email with download instructions within 7 business days.', 'success');
        
        // In a real application, this would make an API call
        console.log('Data export requested at:', new Date().toISOString());
    }
}

function confirmAccountDeletion() {
    const confirmed = confirm('Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data, order history, and preferences.');
    
    if (confirmed) {
        const doubleConfirm = confirm('This is your final warning. Deleting your account will permanently remove all data and cannot be reversed. Type DELETE in the next prompt to confirm.');
        
        if (doubleConfirm) {
            const deleteConfirmation = prompt('Type DELETE in capital letters to confirm account deletion:');
            
            if (deleteConfirmation === 'DELETE') {
                // In a real application, this would make an API call to delete the account
                alert('Account deletion request submitted. You will receive a confirmation email within 24 hours.');
                console.log('Account deletion requested at:', new Date().toISOString());
            } else {
                alert('Account deletion cancelled. The confirmation text did not match.');
            }
        }
    }
}

function showMessage(message, type = 'info') {
    // Create or update message element
    let messageEl = document.getElementById('preference-message');
    
    if (!messageEl) {
        messageEl = document.createElement('div');
        messageEl.id = 'preference-message';
        messageEl.style.position = 'fixed';
        messageEl.style.top = '20px';
        messageEl.style.right = '20px';
        messageEl.style.padding = '16px 24px';
        messageEl.style.borderRadius = '8px';
        messageEl.style.color = 'white';
        messageEl.style.fontWeight = '600';
        messageEl.style.zIndex = '1000';
        messageEl.style.maxWidth = '400px';
        messageEl.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        document.body.appendChild(messageEl);
    }

    // Set message content and style
    messageEl.textContent = message;
    
    switch (type) {
        case 'success':
            messageEl.style.background = '#22c55e';
            break;
        case 'error':
            messageEl.style.background = '#ef4444';
            break;
        case 'warning':
            messageEl.style.background = '#f59e0b';
            break;
        default:
            messageEl.style.background = '#3b82f6';
    }

    // Show message
    messageEl.style.display = 'block';

    // Hide after 5 seconds
    setTimeout(() => {
        if (messageEl) {
            messageEl.style.display = 'none';
        }
    }, 5000);
}

// Export functions for potential external use
window.privacyPreferences = {
    save: savePreferences,
    load: initializePreferences,
    showMessage: showMessage
};
