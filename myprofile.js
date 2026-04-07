// My Profile Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeProfilePage();
});

// Initialize profile page
function initializeProfilePage() {
    const editProfileBtn = document.getElementById('editProfileBtn');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const businessTypeSelect = document.getElementById('businessType');
    const businessNameInput = document.getElementById('businessName');

    // Store original values
    const originalValues = {
        email: emailInput.value,
        phone: phoneInput.value,
        businessType: businessTypeSelect.value,
        businessName: businessNameInput.value
    };

    // Enable Edit Mode
    editProfileBtn.addEventListener('click', function() {
        enableEditMode();
    });

    // Cancel Changes
    cancelBtn.addEventListener('click', function() {
        disableEditMode();
        // Reset to original values
        emailInput.value = originalValues.email;
        phoneInput.value = originalValues.phone;
        businessTypeSelect.value = originalValues.businessType;
        businessNameInput.value = originalValues.businessName;
    });

    // Save Changes
    saveBtn.addEventListener('click', function() {
        if (validateForm()) {
            saveChanges();
        }
    });

    // Validation
    function validateForm() {
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const businessType = businessTypeSelect.value;
        const businessName = businessNameInput.value.trim();

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showAlert('Email address is required', 'error');
            emailInput.focus();
            return false;
        }
        if (!emailRegex.test(email)) {
            showAlert('Please enter a valid email address', 'error');
            emailInput.focus();
            return false;
        }

        // Phone validation
        const phoneRegex = /^\d{10,}$/;
        if (!phone) {
            showAlert('Phone number is required', 'error');
            phoneInput.focus();
            return false;
        }
        if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
            showAlert('Please enter a valid phone number (at least 10 digits)', 'error');
            phoneInput.focus();
            return false;
        }

        // Business Type validation
        if (!businessType) {
            showAlert('Please select a business type', 'error');
            businessTypeSelect.focus();
            return false;
        }

        // Business Name validation
        if (!businessName) {
            showAlert('Business name is required', 'error');
            businessNameInput.focus();
            return false;
        }
        if (businessName.length < 3) {
            showAlert('Business name must be at least 3 characters long', 'error');
            businessNameInput.focus();
            return false;
        }

        return true;
    }

    // Enable Edit Mode
    function enableEditMode() {
        emailInput.disabled = false;
        phoneInput.disabled = false;
        businessTypeSelect.disabled = false;
        businessNameInput.disabled = false;

        // Focus on first editable field
        emailInput.focus();

        // Update button state
        editProfileBtn.style.display = 'none';
        saveBtn.style.display = 'inline-block';
        cancelBtn.style.display = 'inline-block';

        // Add visual feedback
        document.querySelector('.account-information').classList.add('edit-mode');
    }

    // Disable Edit Mode
    function disableEditMode() {
        emailInput.disabled = true;
        phoneInput.disabled = true;
        businessTypeSelect.disabled = true;
        businessNameInput.disabled = true;

        // Update button state
        editProfileBtn.style.display = 'inline-flex';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';

        // Remove visual feedback
        document.querySelector('.account-information').classList.remove('edit-mode');
    }

    // Save Changes
    function saveChanges() {
        // Simulate API call
        saveBtn.disabled = true;
        saveBtn.textContent = 'Saving...';

        // Simulate network delay
        setTimeout(() => {
            // Update original values
            originalValues.email = emailInput.value;
            originalValues.phone = phoneInput.value;
            originalValues.businessType = businessTypeSelect.value;
            originalValues.businessName = businessNameInput.value;

            disableEditMode();
            showAlert('Profile updated successfully!', 'success');

            // Reset button
            saveBtn.disabled = false;
            saveBtn.textContent = 'Save Changes';

            // Log data (for testing)
            console.log('Updated Profile Data:', {
                email: emailInput.value,
                phone: phoneInput.value,
                businessType: businessTypeSelect.value,
                businessName: businessNameInput.value
            });
        }, 1000);
    }

    // Show Alert Messages
    function showAlert(message, type) {
        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.innerHTML = `
            <div class="alert-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles for alert
        const style = document.createElement('style');
        if (!document.querySelector('style[data-alert]')) {
            style.setAttribute('data-alert', 'true');
            style.textContent = `
                .alert {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 16px 20px;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    z-index: 1000;
                    animation: slideIn 0.3s ease;
                    max-width: 400px;
                }
                
                .alert-content {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-weight: 500;
                }
                
                .alert-success {
                    background-color: #d4edda;
                    color: #155724;
                    border-left: 4px solid #28a745;
                }
                
                .alert-error {
                    background-color: #f8d7da;
                    color: #721c24;
                    border-left: 4px solid #dc3545;
                }
                
                @keyframes slideIn {
                    from {
                        transform: translateX(400px);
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
                        transform: translateX(400px);
                        opacity: 0;
                    }
                }
                
                .alert.removing {
                    animation: slideOut 0.3s ease;
                }
                
                @media (max-width: 768px) {
                    .alert {
                        left: 20px;
                        right: 20px;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Add alert to page
        document.body.appendChild(alertDiv);

        // Auto remove alert
        setTimeout(() => {
            alertDiv.classList.add('removing');
            setTimeout(() => {
                alertDiv.remove();
            }, 300);
        }, 3000);
    }

    // Format phone number as user types
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                e.target.value = value;
            } else if (value.length <= 6) {
                e.target.value = value.slice(0, 3) + ' ' + value.slice(3);
            } else {
                e.target.value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
            }
        }
    });

    // Business name character counter
    businessNameInput.addEventListener('input', function() {
        const length = this.value.length;
        console.log(`Business name: ${length} characters`);
    });

    // Initially disable edit buttons
    document.querySelector('.form-actions').style.display = 'none';

    // Override initial display styles for buttons
    function setInitialButtonStates() {
        editProfileBtn.style.display = 'inline-flex';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
    }
    setInitialButtonStates();
}
