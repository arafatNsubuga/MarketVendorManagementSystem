// Payment History Page JavaScript

// Sample payments data
const paymentsData = [
    {
        id: 1,
        receiptNo: 'RCT-2025-001',
        stall: 'A-12',
        amount: 450000,
        method: 'MTN Mobile Money',
        date: '2025-03-01',
        status: 'paid'
    },
    {
        id: 2,
        receiptNo: 'RCT-2025-005',
        stall: 'A-12',
        amount: 420000,
        method: 'MTN Mobile Money',
        date: '2025-02-01',
        status: 'paid'
    },
    {
        id: 3,
        receiptNo: 'RCT-2025-008',
        stall: 'A-12',
        amount: 35000,
        method: 'Bank Transfer',
        date: '2025-01-15',
        status: 'pending'
    },
    {
        id: 4,
        receiptNo: 'RCT-2024-052',
        stall: 'B-08',
        amount: 500000,
        method: 'MTN Mobile Money',
        date: '2024-12-10',
        status: 'paid'
    },
    {
        id: 5,
        receiptNo: 'RCT-2024-048',
        stall: 'A-12',
        amount: 450000,
        method: 'Airtel Money',
        date: '2024-11-05',
        status: 'paid'
    },
    {
        id: 6,
        receiptNo: 'RCT-2024-045',
        stall: 'A-12',
        amount: 35000,
        method: 'Bank Transfer',
        date: '2024-10-20',
        status: 'failed'
    }
];

let filteredPayments = [...paymentsData];

document.addEventListener('DOMContentLoaded', function() {
    initializePayments();
});

function initializePayments() {
    const filterStatus = document.getElementById('filterStatus');
    const filterMonth = document.getElementById('filterMonth');
    const resetFilters = document.getElementById('resetFilters');
    const paymentsBody = document.getElementById('paymentsBody');
    const closeModal = document.getElementById('closeModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const printBtn = document.getElementById('printBtn');
    const printReceiptBtn = document.getElementById('printReceiptBtn');
    const downloadReceiptBtn = document.getElementById('downloadReceiptBtn');

    // Initial render
    renderPayments();

    // Filter functionality
    filterStatus.addEventListener('change', filterAndRenderPayments);
    filterMonth.addEventListener('change', filterAndRenderPayments);

    // Reset filters
    resetFilters.addEventListener('click', function() {
        filterStatus.value = '';
        filterMonth.value = '';
        filterAndRenderPayments();
    });

    // Modal close
    closeModal.addEventListener('click', closePaymentModal);
    modalOverlay.addEventListener('click', closePaymentModal);

    // Print all history
    printBtn.addEventListener('click', function() {
        printPaymentHistory();
    });

    // Print receipt
    printReceiptBtn.addEventListener('click', printReceiptModal);

    // Download receipt as PDF
    downloadReceiptBtn.addEventListener('click', downloadReceiptPDF);

    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closePaymentModal();
        }
    });
}

function filterAndRenderPayments() {
    const statusFilter = document.getElementById('filterStatus').value;
    const monthFilter = document.getElementById('filterMonth').value;

    filteredPayments = paymentsData.filter(payment => {
        const matchStatus = !statusFilter || payment.status === statusFilter;
        const paymentMonth = payment.date.substring(5, 7);
        const matchMonth = !monthFilter || paymentMonth === monthFilter;
        return matchStatus && matchMonth;
    });

    renderPayments();
}

function renderPayments() {
    const paymentsBody = document.getElementById('paymentsBody');
    const emptyState = document.getElementById('emptyState');

    if (filteredPayments.length === 0) {
        paymentsBody.innerHTML = '';
        emptyState.style.display = 'block';
        document.querySelector('.table-container').style.minHeight = '200px';
        return;
    }

    emptyState.style.display = 'none';

    paymentsBody.innerHTML = filteredPayments.map(payment => `
        <tr>
            <td class="receipt-number" onclick="openReceiptModal(${payment.id})">
                ${payment.receiptNo}
            </td>
            <td class="stall-number">${payment.stall}</td>
            <td class="amount">UGX ${Number(payment.amount).toLocaleString()}</td>
            <td class="method">${payment.method}</td>
            <td class="date">${formatDate(payment.date)}</td>
            <td>
                <span class="status-badge ${payment.status}">
                    ${payment.status}
                </span>
            </td>
            <td class="actions">
                <button class="action-btn" onclick="openReceiptModal(${payment.id})" title="View Receipt">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn" onclick="printReceipt(${payment.id})" title="Print">
                    <i class="fas fa-print"></i>
                </button>
                <button class="action-btn" onclick="downloadReceipt(${payment.id})" title="Download">
                    <i class="fas fa-download"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
}

function openReceiptModal(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;

    const receiptContent = document.getElementById('receiptContent');
    receiptContent.innerHTML = `
        <div class="receipt-item">
            <div class="receipt-label">Receipt Number</div>
            <div class="receipt-value">${payment.receiptNo}</div>
        </div>
        <div class="receipt-item">
            <div class="receipt-label">Stall Number</div>
            <div class="receipt-value">${payment.stall}</div>
        </div>
        <div class="receipt-item">
            <div class="receipt-label">Amount</div>
            <div class="receipt-value receipt-amount">UGX ${Number(payment.amount).toLocaleString()}</div>
        </div>
        <div class="receipt-item">
            <div class="receipt-label">Payment Method</div>
            <div class="receipt-value">${payment.method}</div>
        </div>
        <div class="receipt-item">
            <div class="receipt-label">Date</div>
            <div class="receipt-value">${formatDate(payment.date)}</div>
        </div>
        <div class="receipt-item">
            <div class="receipt-label">Status</div>
            <span class="receipt-status ${payment.status}">${payment.status.toUpperCase()}</span>
        </div>
    `;

    // Store current payment for print/download actions
    window.currentPayment = payment;

    const modal = document.getElementById('receiptModal');
    const modalOverlay = document.getElementById('modalOverlay');
    modal.classList.add('active');
    modalOverlay.classList.add('active');
}

function closePaymentModal() {
    const modal = document.getElementById('receiptModal');
    const modalOverlay = document.getElementById('modalOverlay');
    modal.classList.remove('active');
    modalOverlay.classList.remove('active');
    window.currentPayment = null;
}

function printReceipt(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;

    const printWindow = window.open('', '', 'height=500,width=800');
    printWindow.document.write(`
        <html>
        <head>
            <title>Receipt - ${payment.receiptNo}</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 20px;
                    background: white;
                }
                .receipt-header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 1px solid #ccc;
                    padding-bottom: 20px;
                }
                .receipt-header h1 {
                    margin: 0 0 5px 0;
                    font-size: 24px;
                }
                .receipt-header p {
                    margin: 0;
                    color: #666;
                }
                .receipt-item {
                    margin-bottom: 15px;
                    display: flex;
                    justify-content: space-between;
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
                    color: #2d7a4a;
                }
                .receipt-footer {
                    margin-top: 30px;
                    padding-top: 20px;
                    border-top: 1px solid #ccc;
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
                <span class="receipt-label">Receipt No:</span>
                <span class="receipt-value">${payment.receiptNo}</span>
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
                <span class="receipt-value">${payment.status.toUpperCase()}</span>
            </div>
            
            <div class="receipt-footer">
                <p>Thank you for your payment</p>
                <p>For inquiries, contact: payments@mbararamarket.ug</p>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function printReceiptModal() {
    if (window.currentPayment) {
        printReceipt(window.currentPayment.id);
    }
}

function downloadReceipt(paymentId) {
    const payment = paymentsData.find(p => p.id === paymentId);
    if (!payment) return;

    const receiptText = `
PAYMENT RECEIPT
Market Vendor Management System - Mbarara City

Receipt No: ${payment.receiptNo}
Stall: ${payment.stall}
Amount: UGX ${Number(payment.amount).toLocaleString()}
Payment Method: ${payment.method}
Date: ${formatDate(payment.date)}
Status: ${payment.status.toUpperCase()}

Thank you for your payment
For inquiries, contact: payments@mbararamarket.ug
    `.trim();

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(receiptText));
    element.setAttribute('download', `Receipt_${payment.receiptNo}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    showAlert('Receipt downloaded successfully', 'success');
}

function downloadReceiptPDF() {
    if (window.currentPayment) {
        downloadReceipt(window.currentPayment.id);
    }
}

function printPaymentHistory() {
    const printWindow = window.open('', '', 'height=600,width=1000');
    
    let tableHtml = `
        <table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr style="background-color: #f8f9fa;">
                    <th>Receipt No</th>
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
                <td>${payment.receiptNo}</td>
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

    printWindow.document.write(`
        <html>
        <head>
            <title>Payment History Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 20px;
                    background: white;
                }
                h1 {
                    text-align: center;
                    margin-bottom: 20px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                }
                th {
                    background-color: #f8f9fa;
                    padding: 10px;
                    text-align: left;
                    font-weight: bold;
                    border: 1px solid #dee2e6;
                }
                td {
                    padding: 10px;
                    border: 1px solid #dee2e6;
                }
                tr:nth-child(even) {
                    background-color: #f8f9fa;
                }
            </style>
        </head>
        <body>
            <h1>Payment History Report</h1>
            <p>Market Vendor Management System - Mbarara City</p>
            ${tableHtml}
            <p style="margin-top: 20px; text-align: center; color: #666;">
                Printed on: ${new Date().toLocaleDateString()}
            </p>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Show Alert Messages
function showAlert(message, type) {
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

    document.body.appendChild(alertDiv);

    // Auto remove alert
    setTimeout(() => {
        alertDiv.classList.add('removing');
        setTimeout(() => {
            alertDiv.remove();
        }, 300);
    }, 3000);
}
