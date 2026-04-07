// Compliance Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeCompliancePage();
});

function initializeCompliancePage() {
    const uploadBtns = document.querySelectorAll('.upload-btn');

    uploadBtns.forEach(button => {
        button.addEventListener('click', function() {
            const inputId = this.getAttribute('data-input');
            const fileInput = document.getElementById(inputId);
            if (fileInput) {
                fileInput.click();
            }
        });
    });

    const fileInputs = document.querySelectorAll('.file-input');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            handleFileChange(this);
        });
    });
}

function handleFileChange(input) {
    const file = input.files[0];
    if (!file) return;

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    const maxFileSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
        showAlert('Invalid file type. Please upload PDF, JPG, or PNG.', 'error');
        input.value = '';
        return;
    }

    if (file.size > maxFileSize) {
        showAlert('File size too large. Maximum allowed size is 5MB.', 'error');
        input.value = '';
        return;
    }

    const docName = input.id.replace('-', ' ');
    showAlert(`${file.name} uploaded successfully for ${capitalizeWords(docName)}.`, 'success');
    markDocumentUploaded(input.id);
}

function markDocumentUploaded(inputId) {
    const uploadCard = document.querySelector(`.upload-card[data-doc="${inputId}"]`);
    if (!uploadCard) return;

    if (!uploadCard.querySelector('.upload-success')) {
        const successTag = document.createElement('div');
        successTag.className = 'upload-success';
        successTag.innerHTML = '<i class="fas fa-check-circle"></i> Document uploaded';
        uploadCard.appendChild(successTag);
    }
}

function capitalizeWords(text) {
    return text.replace(/\b\w/g, char => char.toUpperCase());
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        <div class="alert-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    if (!document.querySelector('style[data-alert]')) {
        const style = document.createElement('style');
        style.setAttribute('data-alert', 'true');
        style.textContent = `
            .alert {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                z-index: 3000;
                animation: slideIn 0.3s ease;
                max-width: 400px;
            }
            .alert-content {
                display: flex;
                align-items: center;
                gap: 10px;
                font-weight: 500;
                font-size: 14px;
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
                from { transform: translateX(400px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(400px); opacity: 0; }
            }
            .alert.removing { animation: slideOut 0.3s ease; }
            @media (max-width: 768px) { .alert { left: 20px; right: 20px; } }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(alertDiv);
    setTimeout(() => {
        alertDiv.classList.add('removing');
        setTimeout(() => alertDiv.remove(), 300);
    }, 2800);
}
