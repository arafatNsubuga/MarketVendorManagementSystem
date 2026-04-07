// Book a Stall Page JavaScript

// Sample stalls data
const stallsData = [
    {
        id: 1,
        number: 'A-01',
        block: 'Block A',
        location: 'Main Block, Row A',
        size: '3x4m',
        dailyRate: 15000,
        status: 'available'
    },
    {
        id: 2,
        number: 'B-15',
        block: 'Block B',
        location: 'East Wing, Row B',
        size: '4x5m',
        dailyRate: 20000,
        status: 'available'
    },
    {
        id: 3,
        number: 'D-01',
        block: 'Block D',
        location: 'North Block, Row D',
        size: '6x8m',
        dailyRate: 35000,
        status: 'available'
    },
    {
        id: 4,
        number: 'D-09',
        block: 'Block D',
        location: 'North Block, Row D',
        size: '4x5m',
        dailyRate: 25000,
        status: 'available'
    },
    {
        id: 5,
        number: 'A-05',
        block: 'Block A',
        location: 'Main Block, Row C',
        size: '3x4m',
        dailyRate: 15000,
        status: 'available'
    },
    {
        id: 6,
        number: 'B-12',
        block: 'Block B',
        location: 'East Wing, Row A',
        size: '4x5m',
        dailyRate: 20000,
        status: 'available'
    },
    {
        id: 7,
        number: 'A-08',
        block: 'Block A',
        location: 'Main Block, Row D',
        size: '3x4m',
        dailyRate: 15000,
        status: 'available'
    },
    {
        id: 8,
        number: 'B-22',
        block: 'Block B',
        location: 'East Wing, Row C',
        size: '4x5m',
        dailyRate: 20000,
        status: 'available'
    },
    {
        id: 9,
        number: 'D-15',
        block: 'Block D',
        location: 'North Block, Row E',
        size: '6x8m',
        dailyRate: 35000,
        status: 'available'
    }
];

let filteredStalls = [...stallsData];
let selectedStall = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeBookStall();
});

function initializeBookStall() {
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const closeModal = document.getElementById('closeModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const cancelBooking = document.getElementById('cancelBooking');
    const bookingForm = document.getElementById('bookingForm');

    // Set today's date as minimum date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingStartDate').setAttribute('min', today);
    document.getElementById('bookingStartDate').value = today;

    // Initial render
    renderStalls();

    // Search functionality
    searchInput.addEventListener('input', function() {
        filterAndRenderStalls();
    });

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterAndRenderStalls();
        });
    });

    // Modal close functionality
    closeModal.addEventListener('click', closeBookingModal);
    modalOverlay.addEventListener('click', closeBookingModal);
    cancelBooking.addEventListener('click', closeBookingModal);

    // Duration and date change - update cost
    document.getElementById('bookingDuration').addEventListener('change', updateCostSummary);
    document.getElementById('bookingStartDate').addEventListener('change', updateCostSummary);

    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitBooking();
    });

    // Close modal when clicking outside
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeBookingModal();
        }
    });
}

function filterAndRenderStalls() {
    const searchValue = document.getElementById('searchInput').value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');

    filteredStalls = stallsData.filter(stall => {
        const matchesSearch = stall.number.toLowerCase().includes(searchValue) || 
                             stall.block.toLowerCase().includes(searchValue);
        
        const matchesFilter = activeFilter === 'all' || stall.block.toLowerCase().replace(' ', '-') === activeFilter;
        
        return matchesSearch && matchesFilter;
    });

    renderStalls();
}

function renderStalls() {
    const stallsGrid = document.getElementById('stallsGrid');
    const emptyState = document.getElementById('emptyState');

    if (filteredStalls.length === 0) {
        stallsGrid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    stallsGrid.innerHTML = filteredStalls.map(stall => `
        <div class="stall-card">
            <div class="stall-card-header">
                <div>
                    <div class="stall-number">${stall.number}</div>
                    <div class="stall-block">${stall.block}</div>
                </div>
                <span class="stall-badge">${stall.status.charAt(0).toUpperCase() + stall.status.slice(1)}</span>
            </div>

            <div class="stall-card-body">
                <div class="stall-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <div class="detail-text">
                        <span class="detail-label">Location</span>
                        <span class="detail-value">${stall.location}</span>
                    </div>
                </div>

                <div class="stall-detail">
                    <i class="fas fa-expand"></i>
                    <div class="detail-text">
                        <span class="detail-label">Size</span>
                        <span class="detail-value">${stall.size}</span>
                    </div>
                </div>
            </div>

            <div class="stall-card-footer">
                <div class="daily-rate">Daily Rate</div>
                <div class="rate-amount">UGX ${Number(stall.dailyRate).toLocaleString()}</div>
                <button class="book-btn" onclick="openBookingModal(${stall.id})">Book This Stall</button>
            </div>
        </div>
    `).join('');
}

function openBookingModal(stallId) {
    selectedStall = stallsData.find(s => s.id === stallId);
    if (!selectedStall) return;

    // Update stall summary
    const stallSummary = document.getElementById('stallSummary');
    stallSummary.innerHTML = `
        <div class="stall-summary-row">
            <span class="stall-summary-label">Stall Number:</span>
            <span class="stall-summary-value">${selectedStall.number}</span>
        </div>
        <div class="stall-summary-row">
            <span class="stall-summary-label">Location:</span>
            <span class="stall-summary-value">${selectedStall.location}</span>
        </div>
        <div class="stall-summary-row">
            <span class="stall-summary-label">Size:</span>
            <span class="stall-summary-value">${selectedStall.size}</span>
        </div>
    `;

    // Reset form
    document.getElementById('bookingForm').reset();
    
    // Set default values
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingStartDate').value = today;
    document.getElementById('bookingDuration').value = 30;

    // Update cost summary
    updateCostSummary();

    // Show modal
    const modal = document.getElementById('bookingModal');
    const modalOverlay = document.getElementById('modalOverlay');
    modal.classList.add('active');
    modalOverlay.classList.add('active');
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    const modalOverlay = document.getElementById('modalOverlay');
    modal.classList.remove('active');
    modalOverlay.classList.remove('active');
    selectedStall = null;
}

function updateCostSummary() {
    if (!selectedStall) return;

    const duration = parseInt(document.getElementById('bookingDuration').value) || 0;
    const totalCost = selectedStall.dailyRate * duration;

    document.getElementById('costDailyRate').textContent = `UGX ${Number(selectedStall.dailyRate).toLocaleString()}`;
    document.getElementById('costDuration').textContent = `${duration} day${duration !== 1 ? 's' : ''}`;
    document.getElementById('costTotal').textContent = `UGX ${Number(totalCost).toLocaleString()}`;
}

function submitBooking() {
    const duration = parseInt(document.getElementById('bookingDuration').value);
    const startDate = document.getElementById('bookingStartDate').value;
    const purpose = document.getElementById('bookingPurpose').value;
    const notes = document.getElementById('bookingNotes').value;

    if (!duration || !startDate || !purpose) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }

    // Simulate API call
    const submitBtn = document.querySelector('#bookingForm button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    setTimeout(() => {
        // Success
        closeBookingModal();
        showAlert(`Successfully booked stall ${selectedStall.number} for ${duration} day(s)!`, 'success');

        // Log booking data
        console.log('Booking submitted:', {
            stallId: selectedStall.id,
            stallNumber: selectedStall.number,
            duration: duration,
            startDate: startDate,
            purpose: purpose,
            notes: notes,
            totalCost: selectedStall.dailyRate * duration
        });

        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Confirm Booking';
    }, 1200);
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
