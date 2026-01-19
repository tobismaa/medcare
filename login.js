// Show/hide loading spinner
function showLoginLoading() {
    document.getElementById('loginLoading').style.display = 'flex';
}

function hideLoginLoading() {
    document.getElementById('loginLoading').style.display = 'none';
}

// Show/hide password
document.addEventListener('DOMContentLoaded', function() {
    const showPasswordBtn = document.getElementById('showPassword');
    const passwordInput = document.getElementById('password');

    if (showPasswordBtn && passwordInput) {
        showPasswordBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Toggle eye icon
            const icon = this.querySelector('i');
            if (type === 'text') {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    }

    // Simulate loading on page load
    showLoginLoading();
    setTimeout(() => {
        hideLoginLoading();
    }, 1000);
});

// Show notification
function showLoginNotification(message, type = 'success') {
    // Remove any existing notification
    const existingNotification = document.querySelector('.login-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create new notification
    const notification = document.createElement('div');
    notification.className = `login-notification ${type}`;

    // Create icon based on type
    let icon = '';
    if (type === 'success') {
        icon = '<i class="fas fa-check-circle"></i>';
    } else if (type === 'error') {
        icon = '<i class="fas fa-exclamation-circle"></i>';
    }

    notification.innerHTML = `
        ${icon}
        <div>${message}</div>
    `;

    document.body.appendChild(notification);

    // Show notification
    notification.style.display = 'flex';

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;

            // Basic validation
            if (!email || !password) {
                showLoginNotification('Please fill in all fields', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showLoginNotification('Please enter a valid email address', 'error');
                return;
            }

            // Show loading
            showLoginLoading();

            // Simulate API call
            setTimeout(() => {
                hideLoginLoading();

                // For demo purposes, check for test credentials
                const testCredentials = {
                    'superadmin@medcare.ng': 'superadmin123',
                    'admin@hospital.ng': 'admin123',
                    'doctor@medcare.ng': 'doctor123',
                    'nurse@medcare.ng': 'nurse123',
                    'pharmacy@medcare.ng': 'pharmacy123',
                    'lab@medcare.ng': 'lab123',
                    'reception@medcare.ng': 'reception123',
                    'billing@medcare.ng': 'billing123'
                };

                // Check if it's a test credential
                if (testCredentials[email] && password === testCredentials[email]) {
                    showLoginNotification('Login successful! Redirecting to dashboard...', 'success');

                    // Store login state if remember me is checked
                    if (remember) {
                        localStorage.setItem('rememberLogin', 'true');
                        localStorage.setItem('userEmail', email);
                    }

                    // Redirect based on user role (email)
                    setTimeout(() => {
                        const userType = email.split('@')[0].toLowerCase();

                        // Determine which dashboard to redirect to based on email
                        switch(userType) {
                            case 'superadmin':
                                window.location.href = 'superadmin.html';
                                break;
                            case 'admin':
                                // For demo, redirect to superadmin (replace with hospitaladmin.html when created)
                                window.location.href = 'superadmin.html';
                                break;
                            case 'doctor':
                                // For demo, redirect to superadmin (replace with doctor.html when created)
                                window.location.href = 'superadmin.html';
                                break;
                            default:
                                // Default to super admin for all other roles in demo
                                window.location.href = 'superadmin.html';
                        }
                    }, 2000);
                } else {
                    // For demo, treat all other logins as super admin
                    showLoginNotification('Login successful! Redirecting to Super Admin Dashboard...', 'success');

                    // Store login state if remember me is checked
                    if (remember) {
                        localStorage.setItem('rememberLogin', 'true');
                        localStorage.setItem('userEmail', email);
                    }

                    // Redirect to super admin dashboard
                    setTimeout(() => {
                        window.location.href = 'superadmin.html';
                    }, 2000);
                }
            }, 1500);
        });
    }

    // Social login buttons
    const googleBtn = document.querySelector('.google-btn');
    const microsoftBtn = document.querySelector('.microsoft-btn');

    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            showLoginLoading();
            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification('Google authentication would open here', 'success');
            }, 1500);
        });
    }

    if (microsoftBtn) {
        microsoftBtn.addEventListener('click', function() {
            showLoginLoading();
            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification('Microsoft authentication would open here', 'success');
            }, 1500);
        });
    }

    // Check if remember me was previously checked
    if (localStorage.getItem('rememberLogin') === 'true') {
        document.getElementById('remember').checked = true;

        // Auto-fill email if saved
        const savedEmail = localStorage.getItem('userEmail');
        if (savedEmail) {
            const emailInput = document.getElementById('email');
            if (emailInput) {
                emailInput.value = savedEmail;
            }
        }
    }
});

// Forgot password link
document.addEventListener('DOMContentLoaded', function() {
    const forgotPasswordLink = document.querySelector('.forgot-password');

    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;

            if (!email) {
                showLoginNotification('Please enter your email first', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showLoginNotification('Please enter a valid email address', 'error');
                return;
            }

            showLoginLoading();

            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification(`Password reset link sent to ${email}`, 'success');
            }, 1500);
        });
    }
});

// Signup link
document.addEventListener('DOMContentLoaded', function() {
    const signupLink = document.querySelector('.signup-text');

    if (signupLink) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginNotification('Contact sales team at sales@medcare.ng or call +234-XXX-XXX-XXXX', 'success');
        });
    }
});

// Add CSS animations for notifications if not already present
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('#loginNotificationStyles')) {
        const style = document.createElement('style');
        style.id = 'loginNotificationStyles';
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

            .login-notification {
                position: fixed;
                top: 24px;
                right: 24px;
                padding: 20px 24px;
                border-radius: 8px;
                box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
                display: none;
                align-items: center;
                gap: 12px;
                z-index: 9999;
                animation: slideIn 0.3s ease;
                max-width: 400px;
            }

            .login-notification.success {
                background: #059669;
                color: white;
                border-left: 4px solid #047857;
            }

            .login-notification.error {
                background: #dc2626;
                color: white;
                border-left: 4px solid #b91c1c;
            }
        `;
        document.head.appendChild(style);
    }
});

// Demo credentials info for testing
document.addEventListener('DOMContentLoaded', function() {
    // Add demo credentials info (only in development)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        const demoInfo = document.createElement('div');
        demoInfo.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: rgba(30, 64, 175, 0.1);
            border: 2px solid #1E40AF;
            border-radius: 10px;
            padding: 15px;
            font-size: 12px;
            color: #1E40AF;
            max-width: 300px;
            z-index: 1000;
            backdrop-filter: blur(10px);
        `;
        demoInfo.innerHTML = `
            <strong>Demo Credentials:</strong><br>
            • superadmin@medcare.ng / superadmin123<br>
            • admin@hospital.ng / admin123<br>
            • doctor@medcare.ng / doctor123<br>
            • nurse@medcare.ng / nurse123
        `;
        document.body.appendChild(demoInfo);
    }
});