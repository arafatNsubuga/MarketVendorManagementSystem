// Overview Page JavaScript

// Sample dashboard data
const overviewData = {
    activeVendors: 3,
    stallsOccupied: '3/8',
    totalRevenue: 'UGX 1.5M',
    nonCompliant: 1,
    pendingApprovals: [
        {
            id: 1,
            name: 'Robert Tumwine',
            business: 'Tumwine Electronics',
            category: 'Electronics',
            appliedDate: '1 Mar 2025'
        },
        {
            id: 2,
            name: 'Emmanuel Turyamureeba',
            business: 'Turyamureeba Crafts',
            category: 'Crafts & Artwork',
            appliedDate: '10 Mar 2025'
        }
    ],
    recentPayments: [
        {
            id: 'PAY001',
            vendor: 'Sarah Nakato',
            stall: 'A-12',
            amount: 450000,
            method: 'MTN Mobile Money',
            date: '2025-04-06'
        },
        {
            id: 'PAY002',
            vendor: 'Moses Byamugisha',
            stall: 'C-83',
            amount: 750000,
            method: 'Airtel Money',
            date: '2025-04-05'
        },
        {
            id: 'PAY003',
            vendor: 'Patricia Lubega',
            stall: 'D-20',
            amount: 300000,
            method: 'Cash',
            date: '2025-04-04'
        },
        {
            id: 'PAY004',
            vendor: 'Grace Asiimwe',
            stall: 'B-07',
            amount: 200000,
            method: 'Bank Transfer',
            date: '2025-04-03'
        },
        {
            id: 'PAY005',
            vendor: 'John Katongole',
            stall: 'A-05',
            amount: 600000,
            method: 'MTN Mobile Money',
            date: '2025-04-02'
        }
    ]
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeOverview();
});

function initializeOverview() {
    // Set current date
    setCurrentDate();

    // Render pending vendors
    renderPendingVendors();

    // Render recent payments
    renderRecentPayments();
}

function setCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    document.getElementById('currentDate').textContent = today;
}

function renderPendingVendors() {
    const container = document.getElementById('pendingVendorsList');

    container.innerHTML = overviewData.pendingApprovals.map(vendor => `
        <div class="vendor-approval-card">
            <div class="vendor-info">
                <h3>${vendor.name}</h3>
                <p>${vendor.business} · ${vendor.category}</p>
                <p style="margin-top: 4px; font-size: 11px;">Applied: ${vendor.appliedDate}</p>
            </div>
            <div class="vendor-actions">
                <button class="btn-approve" onclick="approveVendor(${vendor.id})">
                    <i class="fas fa-check"></i>
                    Approve
                </button>
                <button class="btn-reject" onclick="rejectVendor(${vendor.id})">
                    <i class="fas fa-times"></i>
                    Reject
                </button>
            </div>
        </div>
    `).join('');
}

function renderRecentPayments() {
    const container = document.getElementById('recentPaymentsList');

    container.innerHTML = overviewData.recentPayments.map(payment => `
        <div class="payment-row">
            <div class="payment-info">
                <p class="payment-vendor">${payment.vendor}</p>
                <p class="payment-stall">Stall: ${payment.stall}</p>
            </div>
            <div class="payment-details">
                <span class="payment-date">${formatDate(payment.date)}</span>
                <span class="payment-method">${payment.method}</span>
                <span class="payment-amount">${formatCurrency(payment.amount)}</span>
            </div>
        </div>
    `).join('');
}

function approveVendor(vendorId) {
    const vendor = overviewData.pendingApprovals.find(v => v.id === vendorId);
    
    if (vendor) {
        alert(`Vendor "${vendor.name}" has been approved!`);
        // In a real application, this would send an API request
        // For now, we can remove it from the list
        overviewData.pendingApprovals = overviewData.pendingApprovals.filter(v => v.id !== vendorId);
        renderPendingVendors();
        console.log('Approved vendor:', vendor.name);
    }
}

function rejectVendor(vendorId) {
    const vendor = overviewData.pendingApprovals.find(v => v.id === vendorId);
    
    if (vendor) {
        alert(`Vendor "${vendor.name}" has been rejected!`);
        // In a real application, this would send an API request
        // For now, we can remove it from the list
        overviewData.pendingApprovals = overviewData.pendingApprovals.filter(v => v.id !== vendorId);
        renderPendingVendors();
        console.log('Rejected vendor:', vendor.name);
    }
}

function formatCurrency(amount) {
    return 'UGX ' + new Intl.NumberFormat('en-US').format(amount);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
}
