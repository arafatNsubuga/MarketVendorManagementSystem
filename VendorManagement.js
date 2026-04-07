// Vendor Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeVendorManagement();
});

function initializeVendorManagement() {
    console.log('Vendor Management page initialized');
    
    // Initialize search functionality
    setupSearchFilter();
    
    // Initialize action buttons
    setupActionButtons();
    
    // Initialize add vendor button
    setupAddVendorButton();
}

// SEARCH FUNCTIONALITY
function setupSearchFilter() {
    const searchInput = document.getElementById('searchInput');
    const tableBody = document.getElementById('vendorsTableBody');
    const tableRows = tableBody.querySelectorAll('tr');

    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            let visibleCount = 0;

            tableRows.forEach(row => {
                const vendorName = row.querySelector('.vendor-details strong')?.textContent.toLowerCase() || '';
                const vendorEmail = row.querySelector('.vendor-details small')?.textContent.toLowerCase() || '';
                const businessName = row.cells[1]?.textContent.toLowerCase() || '';
                const stallId = row.cells[2]?.textContent.toLowerCase() || '';

                const isVisible = 
                    vendorName.includes(searchTerm) ||
                    vendorEmail.includes(searchTerm) ||
                    businessName.includes(searchTerm) ||
                    stallId.includes(searchTerm);

                row.style.display = isVisible ? '' : 'none';
                if (isVisible) visibleCount++;
            });

            // Show or hide "no results" message
            if (visibleCount === 0) {
                showNoResultsMessage();
            } else {
                removeNoResultsMessage();
            }
        });
    }
}

// ACTION BUTTONS
function setupActionButtons() {
    const actionButtons = document.querySelectorAll('.action-btn');

    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.getAttribute('data-action');
            const row = this.closest('tr');
            const vendorName = row.querySelector('.vendor-details strong').textContent;
            const vendorEmail = row.querySelector('.vendor-details small').textContent;

            handleVendorAction(action, vendorName, vendorEmail);
        });
    });
}

function handleVendorAction(action, vendorName, vendorEmail) {
    const vendorInfo = `${vendorName} (${vendorEmail})`;

    switch(action) {
        case 'view':
            handleViewVendor(vendorName, vendorEmail);
            break;
        case 'edit':
            handleEditVendor(vendorName, vendorEmail);
            break;
        case 'delete':
            handleDeleteVendor(vendorName, vendorEmail);
            break;
        case 'share':
            handleShareVendor(vendorName, vendorEmail);
            break;
        case 'more':
            handleMoreOptions(vendorName, vendorEmail);
            break;
        default:
            console.log('Action:', action, 'for:', vendorInfo);
    }
}

function handleViewVendor(vendorName, vendorEmail) {
    console.log('Viewing vendor:', vendorName);
    showNotification(`View details for ${vendorName}`, 'info');
    // In a real app, this would open a detailed view
}

function handleEditVendor(vendorName, vendorEmail) {
    console.log('Editing vendor:', vendorName);
    showNotification(`Edit vendor: ${vendorName}`, 'info');
    // In a real app, this would open an edit form in a modal
}

function handleDeleteVendor(vendorName, vendorEmail) {
    if (confirm(`Are you sure you want to delete ${vendorName}?`)) {
        console.log('Deleting vendor:', vendorName);
        // Find and remove the row
        const rows = document.querySelectorAll('#vendorsTableBody tr');
        rows.forEach(row => {
            if (row.querySelector('.vendor-details strong').textContent === vendorName) {
                row.remove();
                showNotification(`${vendorName} has been deleted`, 'success');
                updateSummaryCards();
            }
        });
    }
}

function handleShareVendor(vendorName, vendorEmail) {
    console.log('Sharing vendor info:', vendorName);
    showNotification(`Sharing details for ${vendorName}`, 'info');
    // In a real app, this would show share options
}

function handleMoreOptions(vendorName, vendorEmail) {
    console.log('More options for:', vendorName);
    showNotification(`More options for ${vendorName}`, 'info');
    // In a real app, this would open a context menu
}

// ADD VENDOR BUTTON
function setupAddVendorButton() {
    const addBtn = document.getElementById('addVendorBtn');
    if (addBtn) {
        addBtn.addEventListener('click', function() {
            handleAddVendor();
        });
    }
}

function handleAddVendor() {
    console.log('Add Vendor clicked');
    showNotification('Opening Add Vendor form...', 'info');
    // In a real app, this would open a modal form to add a new vendor
}

// SUMMARY CARDS UPDATE
function updateSummaryCards() {
    const totalRows = document.querySelectorAll('#vendorsTableBody tr').length;
    const approvedRows = document.querySelectorAll('#vendorsTableBody tr').length;
    
    console.log('Summary cards updated. Total vendors:', totalRows);
    // In a real app, this would recalculate all summary stats
}

// UTILITIES
function showNoResultsMessage() {
    let noResultsRow = document.getElementById('noResultsRow');
    if (!noResultsRow) {
        noResultsRow = document.createElement('tr');
        noResultsRow.id = 'noResultsRow';
        noResultsRow.innerHTML = `
            <td colspan="6" style="text-align: center; padding: 40px; color: #999;">
                <i class="fas fa-search" style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                <p>No vendors found matching your search.</p>
            </td>
        `;
        document.getElementById('vendorsTableBody').appendChild(noResultsRow);
    }
}

function removeNoResultsMessage() {
    const noResultsRow = document.getElementById('noResultsRow');
    if (noResultsRow) {
        noResultsRow.remove();
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 8px;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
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
    `;
    
    if (!document.querySelector('style[data-notification-styles]')) {
        style.setAttribute('data-notification-styles', 'true');
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// EXPORT FOR TESTING
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeVendorManagement,
        handleVendorAction,
        showNotification,
        updateSummaryCards
    };
}