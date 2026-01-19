// login.js - SIMPLE WORKING VERSION

console.log('✅ Login script loaded');

// Loading functions
function showLoading() {
    const loader = document.getElementById('loginLoading');
    if (loader) loader.style.display = 'flex';
}

function hideLoading() {
    const loader = document.getElementById('loginLoading');
    if (loader) loader.style.display = 'none';
}

// Page setup
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM ready');

    // Hide loading immediately
    hideLoading();

    // Password toggle
    const showPasswordBtn = document.getElementById('showPassword');
    if (showPasswordBtn) {
        showPasswordBtn.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            if (passwordInput) {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    this.innerHTML = '<i class="fas fa-eye-slash"></i>';
                } else {
                    passwordInput.type = 'password';
                    this.innerHTML = '<i class="fas fa-eye"></i>';
                }
            }
        });
    }

    // Form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            if (!email || !password) {
                alert('Please enter email and password');
                return;
            }

            console.log('Logging in:', email);

            // Show loading
            showLoading();

            // Simulate delay
            setTimeout(function() {
                // Determine role
                let role = 'hospitaladmin';
                if (email.includes('superadmin')) role = 'superadmin';
                if (email.includes('doctor')) role = 'doctor';
                if (email.includes('nurse')) role = 'nurse';

                // Save to localStorage
                localStorage.setItem('userRole', role);
                localStorage.setItem('userEmail', email);

                // Hide loading
                hideLoading();

                // Redirect
                if (role === 'superadmin') {
                    window.location.href = 'superadmin.html';
                } else {
                    window.location.href = 'hospitaladmin.html';
                }
            }, 1000);
        });
    }
});

// Emergency: hide loading after 2 seconds
setTimeout(function() {
    hideLoading();
}, 2000);