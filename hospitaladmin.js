// Hospital Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initDashboard();

    // Update current date
    updateCurrentDate();

    // Setup navigation
    setupNavigation();

    // Setup logout button
    setupLogout();

    // Setup emergency button
    setupEmergencyButton();
});

function initDashboard() {
    console.log('Hospital Admin Dashboard initialized');

    // Hide loading overlay
    setTimeout(() => {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = 'none';
        }
    }, 1000);
}

function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        dateElement.textContent = now.toLocaleDateString('en-NG', options);
    }
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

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
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 992 && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    });
}

function setupLogout() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                const loadingOverlay = document.getElementById('loadingOverlay');
                if (loadingOverlay) {
                    loadingOverlay.style.display = 'flex';
                }

                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1000);
            }
        });
    }
}

function setupEmergencyButton() {
    const emergencyBtn = document.querySelector('.emergency-btn');
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', function() {
            // Show emergency alert modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(220, 38, 38, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
            `;

            modal.innerHTML = `
                <div style="
                    background: white;
                    padding: 40px;
                    border-radius: 20px;
                    text-align: center;
                    max-width: 500px;
                    width: 90%;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                ">
                    <div style="
                        font-size: 48px;
                        color: #dc2626;
                        margin-bottom: 20px;
                    ">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                    <h2 style="
                        color: #dc2626;
                        margin-bottom: 15px;
                    ">EMERGENCY ALERT</h2>
                    <p style="
                        color: #4b5563;
                        margin-bottom: 30px;
                        line-height: 1.6;
                    ">
                        Activating emergency protocol. All available staff will be notified immediately.
                    </p>
                    <div style="display: flex; gap: 15px; justify-content: center;">
                        <button id="confirmEmergency" style="
                            background: #dc2626;
                            color: white;
                            border: none;
                            padding: 15px 30px;
                            border-radius: 10px;
                            font-weight: 600;
                            cursor: pointer;
                        ">
                            <i class="fas fa-bell"></i> Activate Emergency
                        </button>
                        <button id="cancelEmergency" style="
                            background: #e5e7eb;
                            color: #4b5563;
                            border: none;
                            padding: 15px 30px;
                            border-radius: 10px;
                            font-weight: 600;
                            cursor: pointer;
                        ">
                            Cancel
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            // Handle emergency confirmation
            document.getElementById('confirmEmergency').addEventListener('click', function() {
                alert('EMERGENCY ALERT ACTIVATED! All staff notified.');
                document.body.removeChild(modal);
            });

            // Handle cancel
            document.getElementById('cancelEmergency').addEventListener('click', function() {
                document.body.removeChild(modal);
            });
        });
    }
}

// Add mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileBtn = document.createElement('button');
    mobileBtn.className = 'mobile-menu-btn';
    mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileBtn.title = 'Toggle Menu';
    document.body.appendChild(mobileBtn);

    const sidebar = document.querySelector('.sidebar');

    mobileBtn.addEventListener('click', function() {
        sidebar.classList.toggle('active');

        const icon = this.querySelector('i');
        if (sidebar.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 992 &&
            !e.target.closest('.sidebar') &&
            !e.target.closest('.mobile-menu-btn') &&
            sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');

            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});