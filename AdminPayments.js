// Admin Payment Management Page JavaScript

// Sample payments data
let paymentsData = [
    {
        id: 'PAY001',
        vendor: 'Sarah Nakato',
        stall: 'A-12',
        amount: 450000,
        method: 'MTN Mobile Money',
        date: '2025-03-01',
        status: 'verified'
    },
    {
        id: 'PAY002',
        vendor: 'Moses Byamugisha',
        stall: 'C-83',
        amount: 750000,
        method: 'Airtel Money',
        date: '2025-03-05',
        status: 'verified'
    },
    {
        id: 'PAY003',
        vendor: 'Grace Asiimwe',
        stall: 'B-07',
        amount: 200000,
        method: 'Bank Transfer',
        date: '2025-03-10',
        status: 'pending'
    },
    {
        id: 'PAY004',
        vendor: 'Robert Tumwine',
        stall: 'A-05',
        amount: 75000,
        method: 'MTN Mobile Money',
        date: '2025-03-12',
        status: 'pending'
    },
    {
        id: 'PAY005',
        vendor: 'Patricia Lubega',
        stall: 'D-20',
        amount: 550000,
        method: 'Bank Transfer',
        date: '2025-03-15',
        status: 'verified'
    }
];

let currentFilter = 'all';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializePaymentsPage();
});

function initializePaymentsPage() {
    // Render initial payments
    renderPayments();

    // Setup filter tab listeners
    setupFilterTabs();

    // Setup search functionality
    setupSearch();

    // Setup action buttons
    setupActionButtons();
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
            
            // Render filtered payments
            renderPayments();
        });
    });
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        renderPayments();
    });
}

function setupActionButtons() {
    // Action buttons are set up dynamically in renderPayments
}

function getFilteredPayments() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    return paymentsData.filter(payment => {
        // Filter by status
        const statusMatch = currentFilter === 'all' || payment.status === currentFilter;
        
        // Filter by search term
        const searchMatch = !searchTerm || 
            payment.id.toLowerCase().includes(searchTerm) ||
            payment.vendor.toLowerCase().includes(searchTerm) ||
            payment.stall.toLowerCase().includes(searchTerm);
        
        return statusMatch && searchMatch;
    });
}

function renderPayments() {
    const tbody = document.getElementById('paymentsTableBody');
    const filteredPayments = getFilteredPayments();
    
    if (filteredPayments.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 40px; color: #999;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 16px;"></i>
                    <p>No payments found</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filteredPayments.map(payment => `
        <tr>
            <td><strong>${payment.id}</strong></td>
            <td>${payment.vendor}</td>
            <td>${payment.stall}</td>
            <td class="amount">UGX ${Number(payment.amount).toLocaleString()}</td>
            <td>${payment.method}</td>
            <td>${formatDate(payment.date)}</td>
            <td>
                <span class="status-badge ${payment.status}">
                    ${payment.status}
                </span>
            </td>
            <td>
                <div class="action-icons">
                    <button class="action-btn" title="View Details" onclick="viewPaymentDetails('${payment.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    ${payment.status === 'pending' ? `
                        <button class="action-btn" data-action="verify" title="Verify" onclick="verifyPayment('${payment.id}')">
                            <i class="fas fa-check"></i>
                        </button>
                        <button class="action-btn" data-action="reject" title="Reject" onclick="rejectPayment('${payment.id}')">
                            <i class="fas fa-times"></i>
                        </button>
                    ` : ''}
                    <button class="action-btn" title="Print" onclick="printPayment('${payment.id}')">
                        <i class="fas fa-print"></i>
                    </button>
                    <button class="action-btn" title="Download" onclick="downloadPayment('${payment.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
}

function viewPaymentDetails(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;
    
    showNotification(`Viewing payment ${paymentId} details`, 'success');
    console.log('Payment Details:', payment);
}

function verifyPayment(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;
    
    // Update status
    payment.status = 'verified';
    
    // Update counts in filter tabs
    updateFilterCounts();
    
    // Re-render
    renderPayments();
    
    showNotification(`Payment ${paymentId} verified successfully`, 'success');
}

function rejectPayment(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;
    
    // Update status
    payment.status = 'failed';
    
    // Update counts in filter tabs
    updateFilterCounts();
    
    // Re-render
    renderPayments();
    
    showNotification(`Payment ${paymentId} rejected`, 'success');
}

function printPayment(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;

    const printWindow = window.open('', '', 'height=500,width=800');
    printWindow.document.write(`
        <html>
        <head>
            <title>Payment Receipt - ${payment.id}</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    background: white;
                }
                .receipt-header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 2px solid #2d5016;
                    padding-bottom: 20px;
                }
                .receipt-header h1 {
                    margin: 0 0 5px 0;
                    font-size: 24px;
                    color: #2d5016;
                }
                .receipt-header p {
                    margin: 0;
                    color: #666;
                }
                .receipt-item {
                    margin-bottom: 15px;
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid #eee;
                }
                .receipt-label {
                    font-weight: bold;
                    color: #333;
                }
                .receipt-value {
                    color: #555;
                }
                .receipt-amount {
                    font-size: 18px;
                    font-weight: bold;
                    color: #27ae60;
                }
                .receipt-footer {
                    margin-top: 30px;
                    padding-top: 20px;
                    border-top: 2px solid #2d5016;
                    text-align: center;
                    color: #666;
                }
            </style>
        </head>
        <body>
            <div class="receipt-header">
                <h1>PAYMENT RECEIPT</h1>
                <p>Market Vendor Management System - Mbarara City</p>
            </div>
            
            <div class="receipt-item">
                <span class="receipt-label">Payment ID:</span>
                <span class="receipt-value">${payment.id}</span>
            </div>
            
            <div class="receipt-item">
                <span class="receipt-label">Vendor:</span>
                <span class="receipt-value">${payment.vendor}</span>
            </div>
            
            <div class="receipt-item">
                <span class="receipt-label">Stall:</span>
                <span class="receipt-value">${payment.stall}</span>
            </div>
            
            <div class="receipt-item">
                <span class="receipt-label">Amount:</span>
                <span class="receipt-value receipt-amount">UGX ${Number(payment.amount).toLocaleString()}</span>
            </div>
            
            <div class="receipt-item">
                <span class="receipt-label">Payment Method:</span>
                <span class="receipt-value">${payment.method}</span>
            </div>
            
            <div class="receipt-item">
                <span class="receipt-label">Date:</span>
                <span class="receipt-value">${formatDate(payment.date)}</span>
            </div>
            
            <div class="receipt-item">
                <span class="receipt-label">Status:</span>
                <span class="receipt-value" style="font-weight: bold; color: #2e7d32;">${payment.status.toUpperCase()}</span>
            </div>
            
            <div class="receipt-footer">
                <p>Thank you for your payment</p>
                <p>For inquiries, contact: payments@mbararamarket.ug</p>
                <p style="font-size: 12px; margin-top: 10px;">Printed on: ${new Date().toLocaleString()}</p>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function downloadPayment(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;

    const receiptText = `
PAYMENT RECEIPT
Market Vendor Management System - Mbarara City
=====================================

Payment ID: ${payment.id}
Vendor: ${payment.vendor}
Stall: ${payment.stall}
Amount: UGX ${Number(payment.amount).toLocaleString()}
Payment Method: ${payment.method}
Date: ${formatDate(payment.date)}
Status: ${payment.status.toUpperCase()}

=====================================
Thank you for your payment
For inquiries, contact: payments@mbararamarket.ug
Downloaded on: ${new Date().toLocaleString()}
    `.trim();

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(receiptText));
    element.setAttribute('download', `Receipt_${payment.id}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    showNotification(`Payment ${paymentId} downloaded`, 'success');
}

function printReport() {
    const filteredPayments = getFilteredPayments();
    
    let tableHtml = `
        <table border="1" cellpadding="10" cellspacing="0" style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr style="background-color: #2d5016; color: white;">
                    <th>Payment ID</th>
                    <th>Vendor</th>
                    <th>Stall</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Date</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
    `;

    filteredPayments.forEach(payment => {
        tableHtml += `
            <tr>
                <td>${payment.id}</td>
                <td>${payment.vendor}</td>
                <td>${payment.stall}</td>
                <td>UGX ${Number(payment.amount).toLocaleString()}</td>
                <td>${payment.method}</td>
                <td>${formatDate(payment.date)}</td>
                <td>${payment.status}</td>
            </tr>
        `;
    });

    tableHtml += `
            </tbody>
        </table>
    `;

    const printWindow = window.open('', '', 'height=600,width=1000');
    printWindow.document.write(`
        <html>
        <head>
            <title>Payment Management Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 20px;
                    background: white;
                }
                h1 {
                    text-align: center;
                    color: #2d5016;
                    margin-bottom: 10px;
                }
                .report-info {
                    text-align: center;
                    color: #666;
                    margin-bottom: 20px;
                    font-size: 14px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                }
                th {
                    background-color: #2d5016;
                    color: white;
                    padding: 12px;
                    text-align: left;
                    font-weight: bold;
                    border: 1px solid #ddd;
                }
                td {
                    padding: 10px;
                    border: 1px solid #ddd;
                }
                tr:nth-child(even) {
                    background-color: #f9f9f9;
                }
            </style>
        </head>
        <body>
            <h1>Payment Management Report</h1>
            <div class="report-info">
                <p>Market Vendor Management System - Mbarara City</p>
                <p>Generated on: ${new Date().toLocaleString()}</p>
            </div>
            ${tableHtml}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function updateFilterCounts() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        const filter = tab.dataset.filter;
        const count = paymentsData.filter(p => filter === 'all' || p.status === filter).length;
        const countSpan = tab.querySelector('.count');
        if (countSpan) {
            countSpan.textContent = `(${count})`;
        }
    });
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
