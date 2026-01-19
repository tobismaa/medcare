// DOM Elements
const loadingOverlay = document.getElementById('loadingOverlay');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const sidebar = document.querySelector('.sidebar');
const logoutBtn = document.querySelector('.logout-btn');
const currentDateTime = document.getElementById('currentDateTime');
const refreshBtn = document.querySelector('.action-btn');

// Initialize Dashboard
function initDashboard() {
    // Show loading
    showLoading();

    // Initialize date and time
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute

    // Setup navigation
    setupNavigation();

    // Setup mobile menu
    setupMobileMenu();

    // Setup logout button
    setupLogout();

    // Hide loading after 1.5 seconds
    setTimeout(() => {
        hideLoading();
    }, 1500);
}

// Show loading
function showLoading() {
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
    }
}

// Hide loading
function hideLoading() {
    if (loadingOverlay) {
        loadingOverlay.style.display = 'none';
    }
}

// Update date and time
function updateDateTime() {
    if (currentDateTime) {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        currentDateTime.textContent = now.toLocaleDateString('en-NG', options);
    }
}

// Setup navigation between sections
function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // Get target section
            const targetSection = this.getAttribute('data-section');

            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked nav item
            this.classList.add('active');

            // Hide all sections
            contentSections.forEach(section => {
                section.classList.remove('active');
            });

            // Show target section
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
            }

            // Close mobile menu if open
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
            }
        });
    });
}

// Setup mobile menu
function setupMobileMenu() {
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            sidebar.classList.toggle('active');

            // Update menu icon
            const icon = this.querySelector('i');
            if (sidebar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 992 &&
            !e.target.closest('.sidebar') &&
            !e.target.closest('.mobile-menu-btn') &&
            sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');

            // Update menu icon
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Setup logout functionality
function setupLogout() {
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            // Show confirmation
            if (confirm('Are you sure you want to logout?')) {
                showLoading();

                // Simulate logout process
                setTimeout(() => {
                    // In real app, this would clear session/token
                    // and redirect to login page
                    window.location.href = 'login.html';
                }, 1000);
            }
        });
    }
}

// Simulate system stats data (in real app, this would come from API)
function loadSystemStats() {
    // This would be populated from API calls
    console.log('Loading system stats...');
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    // Style notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        background: ${type === 'success' ? '#059669' : '#dc2626'};
        color: white;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        animation: slideIn 0.3s ease;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Setup refresh button
if (refreshBtn) {
    refreshBtn.addEventListener('click', function() {
        showLoading();

        // Simulate refresh
        setTimeout(() => {
            hideLoading();
            showNotification('Dashboard refreshed successfully', 'success');

            // In real app, this would reload data from API
            loadSystemStats();
        }, 1000);
    });
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', initDashboard);

// Add mobile menu button for responsive design
document.addEventListener('DOMContentLoaded', function() {
    const mobileBtn = document.createElement('button');
    mobileBtn.className = 'mobile-menu-btn';
    mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileBtn.title = 'Toggle Menu';
    document.body.appendChild(mobileBtn);

    // Setup mobile menu functionality
    mobileBtn.addEventListener('click', function() {
        sidebar.classList.toggle('active');

        // Update icon
        const icon = this.querySelector('i');
        if (sidebar.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});