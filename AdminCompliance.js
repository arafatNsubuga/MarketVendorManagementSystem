// Admin Compliance Tracking Page JavaScript

// Sample vendors data with compliance info
let vendorsData = [
    {
        id: 'CM9002000124A',
        name: 'Sarah Nakato',
        business: 'Nakato Fresh Produce',
        status: 'compliant',
        lastUpdated: '2025-03-15',
        expiryDate: '2025-12-31',
        documents: ['License', 'Health Certificate', 'Tax Clearance']
    },
    {
        id: 'CM9002000112C',
        name: 'Grace Asiimwe',
        business: 'Grace Clothing',
        status: 'compliant',
        lastUpdated: '2025-03-10',
        expiryDate: '2025-09-30',
        documents: ['License', 'Health Certificate']
    },
    {
        id: 'CM9002000345D',
        name: 'Moses Byamugisha',
        business: 'Moses Hardware',
        status: 'compliant',
        lastUpdated: '2025-03-05',
        expiryDate: '2025-11-15',
        documents: ['License', 'Tax Clearance']
    },
    {
        id: 'CM9002000456E',
        name: 'Patricia Lubega',
        business: 'Patricia Electronics',
        status: 'compliant',
        lastUpdated: '2025-03-12',
        expiryDate: '2025-10-20',
        documents: ['License', 'Health Certificate', 'Tax Clearance']
    },
    {
        id: 'CM9002000567F',
        name: 'Robert Tumwine',
        business: 'Robert Beverages',
        status: 'expiring',
        lastUpdated: '2025-02-20',
        expiryDate: '2025-04-30',
        documents: ['License', 'Health Certificate']
    },
    {
        id: 'CM9002000678G',
        name: 'Christine Mutesi',
        business: 'Christine Fish Supplies',
        status: 'non-compliant',
        lastUpdated: '2024-12-01',
        expiryDate: '2025-02-28',
        documents: ['License']
    }
];

let currentFilter = 'all';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCompliancePage();
});

function initializeCompliancePage() {
    // Render initial vendors
    renderVendors();

    // Setup filter tab listeners
    setupFilterTabs();

    // Setup search functionality
    setupSearch();

    // Update summary counts
    updateSummaryCounts();
}

function setupFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get filter value
            currentFilter = this.dataset.filter;
            
            // Render filtered vendors
            renderVendors();
        });
    });
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        renderVendors();
    });
}

function getFilteredVendors() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    return vendorsData.filter(vendor => {
        // Filter by status
        const statusMatch = currentFilter === 'all' || vendor.status === currentFilter;
        
        // Filter by search term
        const searchMatch = !searchTerm || 
            vendor.id.toLowerCase().includes(searchTerm) ||
            vendor.name.toLowerCase().includes(searchTerm) ||
            vendor.business.toLowerCase().includes(searchTerm);
        
        return statusMatch && searchMatch;
    });
}

function renderVendors() {
    const vendorsList = document.getElementById('vendorsList');
    const filteredVendors = getFilteredVendors();
    
    if (filteredVendors.length === 0) {
        vendorsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>No vendors found</p>
            </div>
        `;
        return;
    }
    
    vendorsList.innerHTML = filteredVendors.map(vendor => {
        const daysUntilExpiry = getDaysUntilExpiry(vendor.expiryDate);
        const initials = vendor.name.split(' ').map(n => n[0]).join('');
        
        return `
            <div class="vendor-card">
                <div style="display: flex; align-items: center; flex: 1; min-width: 0;">
                    <div class="vendor-avatar">${initials}</div>
                    <div class="vendor-info">
                        <div class="vendor-name">${vendor.name}</div>
                        <div class="vendor-details">${vendor.business} · ${vendor.id}</div>
                    </div>
                </div>
                <div class="vendor-actions">
                    <span class="compliance-badge ${vendor.status}">
                        ${vendor.status === 'expiring' ? 'expiring soon' : vendor.status}
                    </span>
                    <button class="update-status-btn" onclick="updateStatus('${vendor.id}')">
                        <i class="fas fa-pencil"></i>
                        Update Status
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function getDaysUntilExpiry(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
}

function updateStatus(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    if (!vendor) return;

    // Show status update options
    showStatusUpdateDialog(vendor);
}

function showStatusUpdateDialog(vendor) {
    const statusOptions = ['compliant', 'expiring', 'non-compliant'];
    
    // Create a simple dialog (in real app, would use modal component)
    let options = statusOptions.map(status => 
        `<button style="padding: 8px 12px; margin: 4px; border: 1px solid #ccc; border-radius: 4px; cursor: pointer;" onclick="changeVendorStatus('${vendor.id}', '${status}')">
            ${status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
        </button>`
    ).join('');

    showNotification(`Updating status for ${vendor.name}`, 'warning');

    // In a real application, you would show a proper modal here
    // For now, we'll just allow direct status change via other interactions
}

function changeVendorStatus(vendorId, newStatus) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    if (!vendor) return;

    const oldStatus = vendor.status;
    vendor.status = newStatus;
    vendor.lastUpdated = new Date().toISOString().split('T')[0];

    // Update summary counts
    updateSummaryCounts();

    // Re-render
    renderVendors();

    showNotification(`${vendor.name} status updated to ${newStatus}`, 'success');
}

function updateSummaryCounts() {
    const compliantCount = vendorsData.filter(v => v.status === 'compliant').length;
    const expiringCount = vendorsData.filter(v => v.status === 'expiring').length;
    const nonCompliantCount = vendorsData.filter(v => v.status === 'non-compliant').length;
    const totalCount = vendorsData.length;

    document.getElementById('compliantCount').textContent = compliantCount;
    document.getElementById('expiringCount').textContent = expiringCount;
    document.getElementById('nonCompliantCount').textContent = nonCompliantCount;

    document.getElementById('allCount').textContent = `(${totalCount})`;
    document.getElementById('compliantTabCount').textContent = `(${compliantCount})`;
    document.getElementById('expiringTabCount').textContent = `(${expiringCount})`;
    document.getElementById('nonCompliantTabCount').textContent = `(${nonCompliantCount})`;
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let iconClass = 'check-circle';
    if (type === 'warning') iconClass = 'exclamation-circle';
    if (type === 'error') iconClass = 'times-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${iconClass}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Quick status change helpers for testing
window.setCompliant = function(vendorId) { changeVendorStatus(vendorId, 'compliant'); }
window.setExpiring = function(vendorId) { changeVendorStatus(vendorId, 'expiring'); }
window.setNonCompliant = function(vendorId) { changeVendorStatus(vendorId, 'non-compliant'); }
