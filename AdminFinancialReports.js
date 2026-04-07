// Admin Financial Reports Page JavaScript

// Sample financial data
let dailyRevenueData = {
    date: '6 Apr 2026',
    totalRevenue: 1500000,
    verifiedPayments: 3,
    pending: 2,
    totalBookings: 5,
    paymentMethods: [
        {
            name: 'MTN Mobile Money',
            amount: 450000
        },
        {
            name: 'Airtel Money',
            amount: 750000
        },
        {
            name: 'Cash',
            amount: 300000
        }
    ],
    payments: [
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
            date: '2025-04-06'
        },
        {
            id: 'PAY005',
            vendor: 'Patricia Lubega',
            stall: 'D-20',
            amount: 300000,
            method: 'Cash',
            date: '2025-04-06'
        }
    ]
};

let vendorPaymentsData = [
    {
        id: 'V001',
        name: 'Sarah Nakato',
        business: 'Nakato Fresh Produce',
        stall: 'A-12',
        totalAmount: 750000,
        payments: [
            {
                date: '1 Mar 2025',
                method: 'MTN Mobile Money',
                stall: 'A-12',
                status: 'verified',
                amount: 450000
            },
            {
                date: '1 Feb 2025',
                method: 'Cash',
                stall: 'A-12',
                status: 'verified',
                amount: 300000
            }
        ]
    },
    {
        id: 'V002',
        name: 'Grace Asiimwe',
        business: 'Grace Clothing',
        stall: 'B-07',
        totalAmount: 200000,
        payments: [
            {
                date: '10 Mar 2025',
                method: 'Bank Transfer',
                stall: 'B-07',
                status: 'pending',
                amount: 200000
            }
        ]
    }
];

let monthlySummaryData = {
    month: 'March 2025',
    totalMonthlyRevenue: 1500000,
    totalBookings: 5,
    activeVendors: 3,
    availableStalls: 4,
    avgDailyRevenue: 50000,
    nonCompliant: 1,
    topStalls: [
        {
            rank: 1,
            stallId: 'A-12',
            vendor: 'Sarah Nakato',
            dailyRevenue: 15000
        },
        {
            rank: 2,
            stallId: 'B-07',
            vendor: 'Grace Asiimwe',
            dailyRevenue: 20000
        }
    ]
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeFinancialReports();
});

function initializeFinancialReports() {
    // Render initial data
    renderDailyRevenue();

    // Setup tab navigation
    setupTabNavigation();
}

function setupTabNavigation() {
    const tabItems = document.querySelectorAll('.tab-item');
    const tabContents = document.querySelectorAll('.tab-content');

    tabItems.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabItems.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const tabContentElement = document.getElementById(tabName + '-tab');
            if (tabContentElement) {
                tabContentElement.classList.add('active');
                
                // Render content based on tab
                if (tabName === 'vendor-payments') {
                    renderVendorPayments();
                } else if (tabName === 'monthly-summary') {
                    renderMonthlySummary();
                }
            }
        });
    });
}

function renderDailyRevenue() {
    // Update date
    document.getElementById('reportDate').textContent = dailyRevenueData.date;

    // Update total revenue
    document.getElementById('totalRevenue').textContent = formatCurrency(dailyRevenueData.totalRevenue);

    // Render payment methods
    renderPaymentMethods();

    // Render payments table
    renderPaymentsTable();
}

function renderPaymentMethods() {
    const container = document.getElementById('paymentMethods');
    
    container.innerHTML = dailyRevenueData.paymentMethods.map(method => `
        <div class="payment-method-item">
            <div class="method-info">
                <span class="method-indicator"></span>
                <span class="method-name">${method.name}</span>
            </div>
            <span class="method-amount">${formatCurrency(method.amount)}</span>
        </div>
    `).join('');
}

function renderPaymentsTable() {
    const tbody = document.getElementById('paymentsTableBody');

    tbody.innerHTML = dailyRevenueData.payments.map(payment => `
        <tr>
            <td><strong>${payment.id}</strong></td>
            <td>${payment.vendor}</td>
            <td>${payment.stall}</td>
            <td class="amount">${formatCurrency(payment.amount)}</td>
            <td>${payment.method}</td>
            <td>${formatDate(payment.date)}</td>
        </tr>
    `).join('');
}

function renderVendorPayments() {
    const container = document.getElementById('vendorPaymentsList');
    
    container.innerHTML = vendorPaymentsData.map(vendor => `
        <div class="vendor-card">
            <div class="vendor-header">
                <div class="vendor-info-section">
                    <div class="vendor-avatar" style="background: linear-gradient(135deg, #2d5016 0%, #427d2f 100%);">
                        ${vendor.name.charAt(0).toUpperCase()}
                    </div>
                    <div class="vendor-details">
                        <h3 class="vendor-name">${vendor.name}</h3>
                        <p class="vendor-business">${vendor.business}</p>
                        <p class="vendor-stall">Stall: ${vendor.stall}</p>
                    </div>
                </div>
                <div class="vendor-totals">
                    <div class="vendor-total-amount">${formatCurrency(vendor.totalAmount)}</div>
                    <div class="vendor-payment-count">${vendor.payments.length} Payment${vendor.payments.length > 1 ? 's' : ''}</div>
                </div>
            </div>
            
            <div class="vendor-payments">
                ${vendor.payments.map(payment => `
                    <div class="payment-item">
                        <div class="payment-details">
                            <div class="payment-date">${formatDate(payment.date)}</div>
                            <div class="payment-method">${payment.method}</div>
                            <div class="payment-stall">Stall: ${payment.stall}</div>
                        </div>
                        <div class="payment-status-section">
                            <span class="payment-status-badge ${payment.status}">${payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}</span>
                            <div class="payment-amount">${formatCurrency(payment.amount)}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function renderMonthlySummary() {
    const container = document.getElementById('monthlySummaryContainer');
    
    container.innerHTML = `
        <div class="report-header">
            <h2 class="report-title">Monthly Summary — ${monthlySummaryData.month}</h2>
        </div>
        
        <div class="summary-cards-grid">
            <div class="summary-card revenue-card">
                <span class="summary-label">Total Monthly Revenue</span>
                <p class="summary-value revenue-value">${formatCurrency(monthlySummaryData.totalMonthlyRevenue)}</p>
            </div>
            <div class="summary-card bookings-card">
                <span class="summary-label">Total Bookings</span>
                <p class="summary-value bookings-value">${monthlySummaryData.totalBookings}</p>
            </div>
            <div class="summary-card vendors-card">
                <span class="summary-label">Active Vendors</span>
                <p class="summary-value vendors-value">${monthlySummaryData.activeVendors}</p>
            </div>
            <div class="summary-card stalls-card">
                <span class="summary-label">Available Stalls</span>
                <p class="summary-value stalls-value">${monthlySummaryData.availableStalls}</p>
            </div>
            <div class="summary-card avg-revenue-card">
                <span class="summary-label">Avg. Daily Revenue</span>
                <p class="summary-value avg-revenue-value">${formatCurrency(monthlySummaryData.avgDailyRevenue)}</p>
            </div>
            <div class="summary-card compliance-card">
                <span class="summary-label">Non-Compliant</span>
                <p class="summary-value compliance-value">${monthlySummaryData.nonCompliant}</p>
            </div>
        </div>
        
        <div class="top-stalls-section">
            <h3 class="section-title">Top Stalls by Bookings</h3>
            <div class="top-stalls-list">
                <div class="top-stalls-header">
                    <span class="rank-col">#</span>
                    <span class="stall-col">Stall ID</span>
                    <span class="vendor-col">Vendor</span>
                    <span class="revenue-col">Daily Revenue</span>
                </div>
                ${monthlySummaryData.topStalls.map(stall => `
                    <div class="top-stalls-item">
                        <span class="rank-col rank-badge">${stall.rank}</span>
                        <span class="stall-col stall-id">${stall.stallId}</span>
                        <span class="vendor-col vendor-name">${stall.vendor}</span>
                        <span class="revenue-col daily-revenue">${formatCurrency(stall.dailyRevenue)}/day</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function formatCurrency(amount) {
    return 'UGX ' + new Intl.NumberFormat('en-US').format(amount);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
}

function printReport() {
    const printWindow = window.open('', '', 'height=600,width=1000');
    
    let reportHtml = `
        <html>
        <head>
            <title>Financial Report - ${dailyRevenueData.date}</title>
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
                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 10px;
                    margin-bottom: 30px;
                }
                .summary-item {
                    padding: 10px;
                    background: #f0f5ed;
                    border-radius: 4px;
                    text-align: center;
                }
                .summary-label {
                    font-size: 12px;
                    color: #666;
                }
                .summary-value {
                    font-size: 18px;
                    font-weight: bold;
                    color: #2d5016;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 20px;
                }
                th {
                    background-color: #2d5016;
                    color: white;
                    padding: 12px;
                    text-align: left;
                    font-weight: bold;
                }
                td {
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }
                tr:nth-child(even) {
                    background-color: #f9f9f9;
                }
            </style>
        </head>
        <body>
            <h1>Financial Report</h1>
            <div class="report-info">
                <p>Daily Revenue Report — ${dailyRevenueData.date}</p>
                <p>Generated on: ${new Date().toLocaleString()}</p>
            </div>

            <div class="summary">
                <div class="summary-item">
                    <div class="summary-label">Total Revenue</div>
                    <div class="summary-value">${formatCurrency(dailyRevenueData.totalRevenue)}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">Verified Payments</div>
                    <div class="summary-value">${dailyRevenueData.verifiedPayments}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">Pending</div>
                    <div class="summary-value">${dailyRevenueData.pending}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">Total Bookings</div>
                    <div class="summary-value">${dailyRevenueData.totalBookings}</div>
                </div>
            </div>

            <h2 style="color: #2d5016; font-size: 16px;">Revenue by Payment Method</h2>
            <table>
                <thead>
                    <tr>
                        <th>Payment Method</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
    `;

    dailyRevenueData.paymentMethods.forEach(method => {
        reportHtml += `
                    <tr>
                        <td>${method.name}</td>
                        <td>${formatCurrency(method.amount)}</td>
                    </tr>
        `;
    });

    reportHtml += `
                </tbody>
            </table>

            <h2 style="color: #2d5016; font-size: 16px;">All Verified Payments</h2>
            <table>
                <thead>
                    <tr>
                        <th>Payment ID</th>
                        <th>Vendor</th>
                        <th>Stall</th>
                        <th>Amount</th>
                        <th>Method</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
    `;

    dailyRevenueData.payments.forEach(payment => {
        reportHtml += `
                    <tr>
                        <td>${payment.id}</td>
                        <td>${payment.vendor}</td>
                        <td>${payment.stall}</td>
                        <td>${formatCurrency(payment.amount)}</td>
                        <td>${payment.method}</td>
                        <td>${formatDate(payment.date)}</td>
                    </tr>
        `;
    });

    reportHtml += `
                </tbody>
            </table>
        </body>
        </html>
    `;

    printWindow.document.write(reportHtml);
    printWindow.document.close();
    printWindow.print();
}
