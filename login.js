<<<<<<< HEAD
=======
// login.js - UPDATED WITH SUPABASE


>>>>>>> 484e640f4ff3b3d922b0bfe3e3e78d36d3f82b76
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
<<<<<<< HEAD
=======
    } else if (type === 'info') {
        icon = '<i class="fas fa-info-circle"></i>';
>>>>>>> 484e640f4ff3b3d922b0bfe3e3e78d36d3f82b76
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

<<<<<<< HEAD
=======
// Determine user role from email (fallback)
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
        return 'hospitaladmin'; // Default for demo
    }
}

// Redirect user based on role
function redirectToDashboard(role, email) {
    const dashboards = {
        'superadmin': 'superadmin.html',
        'hospitaladmin': 'hospitaladmin.html',
        'doctor': 'superadmin.html', // Redirect to superadmin for now
        'nurse': 'superadmin.html',
        'pharmacy': 'superadmin.html',
        'lab': 'superadmin.html',
        'reception': 'superadmin.html',
        'billing': 'superadmin.html'
    };

    const dashboardUrl = dashboards[role] || 'superadmin.html';

    // Store user info in localStorage
    localStorage.setItem('userRole', role);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('loginTime', new Date().toISOString());

    // Show success message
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
    }, 1500);
}

// SUPABASE AUTHENTICATION FUNCTION
async function loginWithSupabase(email, password) {
    try {
        // Try Supabase authentication
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (authError) throw authError;

        // Get user details from users table
        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('role, full_name, hospital_id, is_active')
            .eq('email', email)
            .single();

        if (userError) throw userError;

        // Check if user is active
        if (!userData.is_active) {
            throw new Error('Account is deactivated');
        }

        return {
            success: true,
            role: userData.role,
            fullName: userData.full_name,
            hospitalId: userData.hospital_id
        };

    } catch (error) {
        console.error('Supabase login error:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

// DEMO MODE LOGIN (Fallback if Supabase fails)
function loginWithDemoMode(email, password) {
    // Demo credentials
    const demoCredentials = {
        'superadmin@medcare.ng': { password: 'superadmin123', role: 'superadmin' },
        'admin@hospital.ng': { password: 'admin123', role: 'hospitaladmin' },
        'doctor@medcare.ng': { password: 'doctor123', role: 'doctor' },
        'nurse@medcare.ng': { password: 'nurse123', role: 'nurse' },
        'pharmacy@medcare.ng': { password: 'pharmacy123', role: 'pharmacy' },
        'lab@medcare.ng': { password: 'lab123', role: 'lab' },
        'reception@medcare.ng': { password: 'reception123', role: 'reception' },
        'billing@medcare.ng': { password: 'billing123', role: 'billing' }
    };

    if (demoCredentials[email] && demoCredentials[email].password === password) {
        return {
            success: true,
            role: demoCredentials[email].role,
            fullName: email.split('@')[0],
            hospitalId: email === 'superadmin@medcare.ng' ? null : 'e0a58733-5149-4bb0-b6f0-6a0b16184662'
        };
    }

    return {
        success: false,
        error: 'Invalid credentials'
    };
}

// MAIN LOGIN FUNCTION
async function handleLogin(email, password, rememberMe) {
    showLoginLoading();

    try {
        // First try Supabase authentication
        const supabaseResult = await loginWithSupabase(email, password);

        if (supabaseResult.success) {
            // Supabase login successful
            if (rememberMe) {
                localStorage.setItem('rememberLogin', 'true');
                localStorage.setItem('userEmail', email);
            } else {
                localStorage.removeItem('rememberLogin');
            }

            // Store user info
            localStorage.setItem('userRole', supabaseResult.role);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', supabaseResult.fullName);
            if (supabaseResult.hospitalId) {
                localStorage.setItem('hospitalId', supabaseResult.hospitalId);
            }

            redirectToDashboard(supabaseResult.role, email);
            return;
        }

        // If Supabase fails, try demo mode
        const demoResult = loginWithDemoMode(email, password);

        if (demoResult.success) {
            // Demo login successful
            if (rememberMe) {
                localStorage.setItem('rememberLogin', 'true');
                localStorage.setItem('userEmail', email);
            }

            showLoginNotification('Logged in with demo credentials. Database integration pending.', 'info');

            localStorage.setItem('userRole', demoResult.role);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', demoResult.fullName);
            if (demoResult.hospitalId) {
                localStorage.setItem('hospitalId', demoResult.hospitalId);
            }

            redirectToDashboard(demoResult.role, email);
            return;
        }

        // Both methods failed
        throw new Error('Invalid email or password');

    } catch (error) {
        hideLoginLoading();
        showLoginNotification(error.message, 'error');

        // For demo: offer to continue anyway
        setTimeout(() => {
            if (confirm('Invalid credentials. For demo, continue as Hospital Administrator?')) {
                const role = getUserRole(email);
                if (rememberMe) {
                    localStorage.setItem('rememberLogin', 'true');
                    localStorage.setItem('userEmail', email);
                }
                redirectToDashboard(role, email);
            }
        }, 500);
    }
}

>>>>>>> 484e640f4ff3b3d922b0bfe3e3e78d36d3f82b76
// Form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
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

<<<<<<< HEAD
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
=======
            // Handle login
            await handleLogin(email, password, remember);
        });
    }

    // Social login buttons (demo)
    const googleBtn = document.querySelector('.google-btn');
    const microsoftBtn = document.querySelector('.microsoft-btn');

    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            showLoginLoading();
            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification('Google authentication would open here. For demo, use email/password.', 'info');
            }, 1500);
        });
    }

    if (microsoftBtn) {
        microsoftBtn.addEventListener('click', function() {
            showLoginLoading();
            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification('Microsoft authentication would open here. For demo, use email/password.', 'info');
            }, 1500);
        });
    }

    // Check if remember me was previously checked
    if (localStorage.getItem('rememberLogin') === 'true') {
        document.getElementById('remember').checked = true;
>>>>>>> 484e640f4ff3b3d922b0bfe3e3e78d36d3f82b76
        const savedEmail = localStorage.getItem('userEmail');
        if (savedEmail) {
            const emailInput = document.getElementById('email');
            if (emailInput) {
                emailInput.value = savedEmail;
            }
        }
    }
<<<<<<< HEAD
});

// Forgot password link
document.addEventListener('DOMContentLoaded', function() {
    const forgotPasswordLink = document.querySelector('.forgot-password');

    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();

=======

    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
>>>>>>> 484e640f4ff3b3d922b0bfe3e3e78d36d3f82b76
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
<<<<<<< HEAD

            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification(`Password reset link sent to ${email}`, 'success');
            }, 1500);
=======
            setTimeout(() => {
                hideLoginLoading();
                showLoginNotification(`Password reset link sent to ${email}. Check your email.`, 'success');
            }, 1500);
        });
    }

    // Signup link
    const signupLink = document.querySelector('.signup-text');
    if (signupLink) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginNotification('Please contact sales: sales@medcare.ng or +234-800-MEDCARE', 'info');
>>>>>>> 484e640f4ff3b3d922b0bfe3e3e78d36d3f82b76
        });
    }
});

<<<<<<< HEAD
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
=======
// Add CSS for notifications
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
>>>>>>> 484e640f4ff3b3d922b0bfe3e3e78d36d3f82b76
