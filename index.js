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

// Determine user role from email
function getUserRole(email) {
    const domain = email.toLowerCase();

    if (domain.includes('superadmin') || domain === 'superadmin@medcare.ng') {
        return 'superadmin';
    } else if (domain.includes('admin') || domain.includes('hospital')) {
        return 'hospitaladmin';
    } else if (domain.includes('doctor') || domain.includes('dr.')) {
        return 'doctor';
    } else if (domain.includes('nurse')) {
        return 'nurse';
    } else if (domain.includes('pharmacy')) {
        return 'pharmacy';
    } else if (domain.includes('lab') || domain.includes('technician')) {
        return 'lab';
    } else if (domain.includes('reception') || domain.includes('frontdesk')) {
        return 'reception';
    } else if (domain.includes('billing') || domain.includes('account')) {
        return 'billing';
    } else {
        // Default role for other emails
        return 'hospitaladmin'; // Default to hospital admin for demo
    }
}

// Redirect user based on role
function redirectToDashboard(role, email) {
    const dashboards = {
        'superadmin': 'superadmin.html',
        'hospitaladmin': 'hospitaladmin.html',
        'doctor': 'superadmin.html', // Doctor dashboard not created yet
        'nurse': 'superadmin.html',  // Nurse dashboard not created yet
        'pharmacy': 'superadmin.html',
        'lab': 'superadmin.html',
        'reception': 'superadmin.html',
        'billing': 'superadmin.html'
    };

    const dashboardUrl = dashboards[role] || 'superadmin.html';

    // Store user info in localStorage for dashboard to use
    localStorage.setItem('userRole', role);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('loginTime', new Date().toISOString());

    // Show appropriate message based on role
    const roleNames = {
        'superadmin': 'Super Admin',
        'hospitaladmin': 'Hospital Administrator',
        'doctor': 'Doctor',
        'nurse': 'Nurse',
        'pharmacy': 'Pharmacy Staff',
        'lab': 'Lab Technician',
        'reception': 'Receptionist',
        'billing': 'Billing Staff'
    };

    showLoginNotification(`Login successful! Welcome ${roleNames[role] || 'User'}`, 'success');

    // Redirect after delay
    setTimeout(() => {
        window.location.href = dashboardUrl;
    }, 2000);
}

// Form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value.trim();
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

            // Simulate API call with delay
            setTimeout(() => {
                hideLoginLoading();

                // TEST CREDENTIALS - For demo purposes only
                const testCredentials = {
                    // Super Admin
                    'superadmin@medcare.ng': 'superadmin123',
                    'super.admin@hospital.com': 'password123',

                    // Hospital Admin
                    'admin@hospital.ng': 'admin123',
                    'hospital.admin@medcare.com': 'admin123',
                    'administrator@lagoshospital.com': 'admin123',

                    // Doctor
                    'doctor@medcare.ng': 'doctor123',
                    'dr.adebayo@hospital.com': 'doctor123',
                    'physician@medcare.com': 'doctor123',

                    // Nurse
                    'nurse@medcare.ng': 'nurse123',
                    'nurse.mary@hospital.com': 'nurse123',
                    'nursing.staff@medcare.com': 'nurse123',

                    // Other staff (for demo, use same password as their role)
                    'pharmacy@medcare.ng': 'pharmacy123',
                    'lab@medcare.ng': 'lab123',
                    'reception@medcare.ng': 'reception123',
                    'billing@medcare.ng': 'billing123'
                };

                // Check if it's a test credential
                const isValidCredential = testCredentials[email] && password === testCredentials[email];

                // For demo, also accept any password that matches the role pattern
                const userRole = getUserRole(email);
                const rolePasswords = {
                    'superadmin': 'superadmin123',
                    'hospitaladmin': 'admin123',
                    'doctor': 'doctor123',
                    'nurse': 'nurse123',
                    'pharmacy': 'pharmacy123',
                    'lab': 'lab123',
                    'reception': 'reception123',
                    'billing': 'billing123'
                };

                const isRolePassword = rolePasswords[userRole] === password;

                if (isValidCredential || isRolePassword) {
                    // Store login state if remember me is checked
                    if (remember) {
                        localStorage.setItem('rememberLogin', 'true');
                        localStorage.setItem('userEmail', email);
                    } else {
                        localStorage.removeItem('rememberLogin');
                    }

                    // Determine user role and redirect
                    const role = getUserRole(email);
                    redirectToDashboard(role, email);

                } else {
                    // Invalid credentials
                    showLoginNotification('Invalid email or password. Please try again.', 'error');

                    // For demo: Still allow login with any credentials but show warning
                    setTimeout(() => {
                        if (confirm('Invalid credentials. For demo purposes, continue as Hospital Administrator?')) {
                            // Store login state if remember me is checked
                            if (remember) {
                                localStorage.setItem('rememberLogin', 'true');
                                localStorage.setItem('userEmail', email);
                            }

                            // Redirect as hospital admin for demo
                            redirectToDashboard('hospitaladmin', email);
                        }
                    }, 500);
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
                showLoginNotification('Google authentication would open here. For demo, use email/password.', 'success');
            }, 1500);
        });
    }

    if (microsoftBtn) {
        microsoftBtn.addEventListener('click', function() {
            showLoginLoading();
            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification('Microsoft authentication would open here. For demo, use email/password.', 'success');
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
                showLoginNotification(`Password reset link sent to ${email}. Check your email.`, 'success');

                // For demo: Show what would happen
                setTimeout(() => {
                    showLoginNotification('Demo: Password would be reset to "password123" for testing', 'success');
                }, 1000);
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

            // Show contact information in a nice modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                backdrop-filter: blur(5px);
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
                        color: #1E40AF;
                        margin-bottom: 20px;
                    ">
                        <i class="fas fa-headset"></i>
                    </div>
                    <h2 style="
                        color: #1E40AF;
                        margin-bottom: 15px;
                    ">Contact Sales Team</h2>
                    <p style="
                        color: #4b5563;
                        margin-bottom: 10px;
                        line-height: 1.6;
                    ">
                        <strong>Email:</strong> sales@medcare.ng
                    </p>
                    <p style="
                        color: #4b5563;
                        margin-bottom: 10px;
                        line-height: 1.6;
                    ">
                        <strong>Phone:</strong> +234-800-MEDCARE (633-2273)
                    </p>
                    <p style="
                        color: #4b5563;
                        margin-bottom: 30px;
                        line-height: 1.6;
                    ">
                        <strong>Hours:</strong> Monday - Friday, 8AM - 6PM WAT
                    </p>
                    <button onclick="this.parentElement.parentElement.remove()" style="
                        background: #1E40AF;
                        color: white;
                        border: none;
                        padding: 12px 30px;
                        border-radius: 10px;
                        font-weight: 600;
                        cursor: pointer;
                    ">
                        Close
                    </button>
                </div>
            `;

            document.body.appendChild(modal);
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

            .login-notification.info {
                background: #3b82f6;
                color: white;
                border-left: 4px solid #1d4ed8;
            }
        `;
        document.head.appendChild(style);
    }
});

// Enhanced demo credentials info for testing
document.addEventListener('DOMContentLoaded', function() {
    // Add demo credentials info (only in development)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        const demoInfo = document.createElement('div');
        demoInfo.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: rgba(30, 64, 175, 0.95);
            border: 2px solid #1E40AF;
            border-radius: 10px;
            padding: 15px;
            font-size: 12px;
            color: white;
            max-width: 350px;
            z-index: 1000;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        `;
        demoInfo.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <strong style="font-size: 14px;">DEMO CREDENTIALS</strong>
                <button onclick="this.parentElement.parentElement.style.display='none'" style="
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                    font-size: 16px;
                ">×</button>
            </div>
            <div style="line-height: 1.8;">
                <div><strong>Super Admin:</strong><br>superadmin@medcare.ng / superadmin123</div>
                <div><strong>Hospital Admin:</strong><br>admin@hospital.ng / admin123</div>
                <div><strong>Doctor:</strong><br>doctor@medcare.ng / doctor123</div>
                <div><strong>Nurse:</strong><br>nurse@medcare.ng / nurse123</div>
                <div style="margin-top: 10px; font-size: 11px; opacity: 0.8;">
                    <i class="fas fa-info-circle"></i> Other roles use similar pattern
                </div>
            </div>
        `;
        document.body.appendChild(demoInfo);

        // Add Font Awesome icons for the info button
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(link);
    }

    // Add quick login buttons for testing (optional)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        const quickLogin = document.createElement('div');
        quickLogin.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(5, 150, 105, 0.95);
            border-radius: 10px;
            padding: 15px;
            font-size: 12px;
            color: white;
            max-width: 200px;
            z-index: 1000;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        `;
        quickLogin.innerHTML = `
            <strong style="display: block; margin-bottom: 10px; font-size: 14px;">QUICK LOGIN</strong>
            <div style="display: flex; flex-direction: column; gap: 8px;">
                <button onclick="quickLoginAs('superadmin@medcare.ng', 'superadmin123')" style="
                    background: #3b82f6;
                    color: white;
                    border: none;
                    padding: 8px 12px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 11px;
                    text-align: left;
                ">
                    <i class="fas fa-user-shield"></i> Super Admin
                </button>
                <button onclick="quickLoginAs('admin@hospital.ng', 'admin123')" style="
                    background: #059669;
                    color: white;
                    border: none;
                    padding: 8px 12px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 11px;
                    text-align: left;
                ">
                    <i class="fas fa-hospital"></i> Hospital Admin
                </button>
            </div>
        `;
        document.body.appendChild(quickLogin);

        // Add quick login function
        window.quickLoginAs = function(email, password) {
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const rememberCheckbox = document.getElementById('remember');

            if (emailInput && passwordInput) {
                emailInput.value = email;
                passwordInput.value = password;
                if (rememberCheckbox) rememberCheckbox.checked = true;

                // Trigger form submission
                const loginForm = document.getElementById('loginForm');
                if (loginForm) {
                    const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
                    loginForm.dispatchEvent(submitEvent);
                }
            }
        };
    }
});
