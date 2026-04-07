// Stall Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeStallManagement();
});

function initializeStallManagement() {
    console.log('Stall Management page initialized');
    
    // Initialize filter tabs
    setupFilterTabs();
    
    // Initialize action buttons
    setupActionButtons();
    
    // Initialize add stall button
    setupAddStallButton();
}

// FILTER TABS
function setupFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const stallCards = document.querySelectorAll('.stall-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Update active state
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter stalls
            stallCards.forEach(card => {
                const stallStatus = card.getAttribute('data-status');
                
                if (filterValue === 'all') {
                    card.style.display = '';
                } else if (stallStatus === filterValue) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ACTION BUTTONS
function setupActionButtons() {
    const actionButtons = document.querySelectorAll('.action-btn');

    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.className.split('-')[0].replace('action-btn', '').trim() || this.getAttribute('data-action');
            const stallCard = this.closest('.stall-card');
            const stallId = stallCard.getAttribute('data-stall');
            const stallStatus = stallCard.getAttribute('data-status');

            if (this.classList.contains('edit-btn')) {
                handleEditStall(stallId, stallStatus);
            } else if (this.classList.contains('maintain-btn')) {
                handleMaintainStall(stallId);
            } else if (this.classList.contains('delete-btn')) {
                handleDeleteStall(stallId);
            }
        });
    });
}

function handleEditStall(stallId, status) {
    console.log('Editing stall:', stallId, 'Status:', status);
    showNotification(`Editing stall ${stallId}...`, 'info');
    // In a real app, this would open an edit form in a modal
}

function handleMaintainStall(stallId) {
    console.log('Marking stall for maintenance:', stallId);
    
    // Find the stall card
    const card = document.querySelector(`[data-stall="${stallId}"]`);
    if (card && !card.classList.contains('stall-maintenance')) {
        // Update status
        const oldStatus = card.getAttribute('data-status');
        card.setAttribute('data-status', 'maintenance');
        
        // Update visual classes
        card.classList.remove(`stall-${oldStatus}`);
        card.classList.add('stall-maintenance');
        
        // Update badge
        const badge = card.querySelector('.status-badge');
        badge.textContent = 'maintenance';
        badge.className = 'status-badge maintenance';
        
        showNotification(`Stall ${stallId} marked for maintenance`, 'success');
        updateFilterCounts();
    }
}

function handleDeleteStall(stallId) {
    if (confirm(`Are you sure you want to delete stall ${stallId}?`)) {
        console.log('Deleting stall:', stallId);
        
        const card = document.querySelector(`[data-stall="${stallId}"]`);
        if (card) {
            card.style.transition = 'opacity 0.3s ease';
            card.style.opacity = '0';
            
            setTimeout(() => {
                card.remove();
                showNotification(`Stall ${stallId} has been deleted`, 'success');
                updateFilterCounts();
            }, 300);
        }
    }
}

// ADD STALL BUTTON
function setupAddStallButton() {
    const addBtn = document.getElementById('addStallBtn');
    if (addBtn) {
        addBtn.addEventListener('click', function() {
            handleAddStall();
        });
    }
}

function handleAddStall() {
    console.log('Add Stall clicked');
    showNotification('Opening Add Stall form...', 'info');
    // In a real app, this would open a modal form to add a new stall
}

// UPDATE FILTER COUNTS
function updateFilterCounts() {
    const stallCards = document.querySelectorAll('.stall-card');
    
    const counts = {
        all: stallCards.length,
        available: document.querySelectorAll('.stall-card[data-status="available"]').length,
        occupied: document.querySelectorAll('.stall-card[data-status="occupied"]').length,
        maintenance: document.querySelectorAll('.stall-card[data-status="maintenance"]').length
    };

    // Update filter tab counts
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        const filter = tab.getAttribute('data-filter');
        const countSpan = tab.querySelector('.count');
        if (countSpan) {
            countSpan.textContent = `(${counts[filter]})`;
        }
    });
}

// NOTIFICATION SYSTEM
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const bgColor = type === 'success' ? '#4caf50' : 
                    type === 'error' ? '#f44336' : 
                    type === 'warning' ? '#ff9800' : '#2196f3';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${bgColor};
        color: white;
        border-radius: 8px;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 12px;
    `;

    // Add icon
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fas fa-check-circle' :
                     type === 'error' ? 'fas fa-exclamation-circle' :
                     type === 'warning' ? 'fas fa-warning' : 'fas fa-info-circle';
    
    notification.appendChild(icon);
    
    // Add message
    const messageSpan = document.createElement('span');
    messageSpan.textContent = message;
    notification.appendChild(messageSpan);

    // Add animation styles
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
        initializeStallManagement,
        handleMaintainStall,
        handleDeleteStall,
        handleAddStall,
        showNotification,
        updateFilterCounts
    };
}
