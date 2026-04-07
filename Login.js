/* ========================================
   LOGIN PAGE JAVASCRIPT
   ======================================== */

// Demo Credentials (Hidden from UI)
const DEMO_CREDENTIALS = {
    admin: {
        email: 'admin@mbararamarket.ug',
        password: 'Admin@123',
        role: 'admin',
        dashboard: 'AdminDashboard.html'
    },
    vendor: {
        email: 'vendor@mbararamarket.ug',
        password: 'Vendor@123',
        role: 'vendor',
        dashboard: 'Vendordashboard.html'
    }
};

// DOM Elements
let selectedRole = 'vendor'; // Default role
const roleOptions = document.querySelectorAll('.role-option');
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const messageContainer = document.getElementById('messageContainer');

/* ========================================
   EVENT LISTENERS - ROLE SELECTION
   ======================================== */

roleOptions.forEach(option => {
    option.addEventListener('click', function() {
        // Remove active class from all options
        roleOptions.forEach(opt => opt.classList.remove('active'));
        
        // Add active class to clicked option
        this.classList.add('active');
        
        // Update selected role
        selectedRole = this.getAttribute('data-role');
        
        // Clear form
        emailInput.value = '';
        passwordInput.value = '';
        
        // Update placeholder based on role
        updateFormPlaceholders();
        
        console.log('Selected Role:', selectedRole);
    });
});

/* ========================================
   UPDATE FORM PLACEHOLDERS
   ======================================== */

function updateFormPlaceholders() {
    if (selectedRole === 'admin') {
        emailInput.placeholder = 'Enter admin email';
    } else {
        emailInput.placeholder = 'Enter vendor email';
    }
}

/* ========================================
   PASSWORD VISIBILITY TOGGLE
   ======================================== */

passwordToggle.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        passwordToggle.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        passwordInput.type = 'password';
        passwordToggle.innerHTML = '<i class="fas fa-eye"></i>';
    }
});

/* ========================================
   LOGIN FORM SUBMISSION
   ======================================== */

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Authenticate
    authenticate(email, password);
});

/* ========================================
   AUTHENTICATION LOGIC
   ======================================== */

function authenticate(email, password) {
    // Disable submit button
    const submitBtn = loginForm.querySelector('.btn-signin');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    
    // Simulate server request delay
    setTimeout(() => {
        let authenticated = false;
        let targetDashboard = '';
        let userRole = '';
        
        // Check against demo credentials
        if (selectedRole === 'admin' && 
            email === DEMO_CREDENTIALS.admin.email && 
            password === DEMO_CREDENTIALS.admin.password) {
            authenticated = true;
            targetDashboard = DEMO_CREDENTIALS.admin.dashboard;
            userRole = 'admin';
        } else if (selectedRole === 'vendor' && 
                   email === DEMO_CREDENTIALS.vendor.email && 
                   password === DEMO_CREDENTIALS.vendor.password) {
            authenticated = true;
            targetDashboard = DEMO_CREDENTIALS.vendor.dashboard;
            userRole = 'vendor';
        }
        
        // Handle authentication result
        if (authenticated) {
            showMessage('Login successful! Redirecting...', 'success');
            
            // Store user data in sessionStorage
            sessionStorage.setItem('userRole', userRole);
            sessionStorage.setItem('userEmail', email);
            sessionStorage.setItem('loginTime', new Date().toLocaleString());
            
            // Redirect after short delay
            setTimeout(() => {
                window.location.href = targetDashboard;
            }, 1000);
        } else {
            showMessage('Invalid email or password for the selected role', 'error');
            
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Sign In';
            
            // Clear password
            passwordInput.value = '';
            passwordInput.type = 'password';
            passwordToggle.innerHTML = '<i class="fas fa-eye"></i>';
        }
    }, 1500);
}

/* ========================================
   VALIDATION HELPERS
   ======================================== */

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* ========================================
   SHOW MESSAGE
   ======================================== */

function showMessage(message, type = 'info') {
    const messageBox = document.createElement('div');
    messageBox.className = `message-box ${type}`;
    
    let icon = '';
    if (type === 'success') {
        icon = '<i class="fas fa-check-circle"></i>';
    } else if (type === 'error') {
        icon = '<i class="fas fa-exclamation-circle"></i>';
    } else {
        icon = '<i class="fas fa-info-circle"></i>';
    }
    
    messageBox.innerHTML = `${icon} ${message}`;
    messageContainer.appendChild(messageBox);
    
    // Remove message after 5 seconds (or 1.5 seconds for success)
    const duration = type === 'success' ? 1500 : 5000;
    setTimeout(() => {
        messageBox.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            messageBox.remove();
        }, 300);
    }, duration);
}

/* ========================================
   INITIALIZATION
   ======================================== */

function init() {
    console.log('Login page initialized');
    
    // Set initial placeholder
    updateFormPlaceholders();
    
    // Focus on email input on load
    emailInput.focus();
    
    // Log available credentials for testing (only in console)
    console.log('%c=== LOGIN PAGE - TESTING INFO ===', 'color: green; font-weight: bold; font-size: 14px;');
    console.log('%cADMIN LOGIN:', 'color: blue; font-weight: bold;');
    console.log('Email: admin@mbararamarket.ug');
    console.log('Password: Admin@123');
    console.log('%cVENDOR LOGIN:', 'color: blue; font-weight: bold;');
    console.log('Email: vendor@mbararamarket.ug');
    console.log('Password: Vendor@123');
    console.log('%c====================================', 'color: green; font-weight: bold; font-size: 14px;');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to submit
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        loginForm.dispatchEvent(new Event('submit'));
    }
    
    // Tab between role options
    if (e.key === 'Tab' && (e.target === emailInput || e.target === passwordInput)) {
        // Allow normal tab behavior
    }
});
