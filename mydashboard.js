// My Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    
    // Add event listeners
    setupEventListeners();
    
    // Load mock data
    loadMockData();
});

// Initialize dashboard
function initializeDashboard() {
    console.log('Dashboard initialized');
    // Add any initialization logic here
}

// Setup event listeners
function setupEventListeners() {
    // Book New Stall button
    const bookNewStallBtn = document.querySelector('.bookings-section .link-button');
    if (bookNewStallBtn) {
        bookNewStallBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Book New Stall clicked');
            alert('Redirecting to Book Stall page...');
        });
    }

    // View All Announcements button
    const viewAllAnnouncementsBtn = document.querySelector('.announcements-section .link-button');
    if (viewAllAnnouncementsBtn) {
        viewAllAnnouncementsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('View All Announcements clicked');
            alert('Redirecting to Announcements page...');
        });
    }

    // Add click handlers to announcement items
    const announcementItems = document.querySelectorAll('.announcement-item');
    announcementItems.forEach(item => {
        item.addEventListener('click', function() {
            // Mark as read
            this.classList.remove('announcement-unread');
            const unreadDot = this.querySelector('.unread-dot');
            if (unreadDot) {
                unreadDot.remove();
            }
        });

        // Add hover effect
        item.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });

    // Add click handlers to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('click', function() {
            const statLabel = this.querySelector('.stat-label').textContent;
            console.log('Clicked on:', statLabel);
        });

        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });

    // Add click handlers to booking items
    const bookingItems = document.querySelectorAll('.booking-item');
    bookingItems.forEach(item => {
        item.addEventListener('click', function() {
            const stallId = this.querySelector('.booking-stall-id').textContent;
            console.log('Clicked on booking:', stallId);
        });

        item.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
}

// Load mock data
function loadMockData() {
    // This function demonstrates how real data would be loaded
    // In a real application, this would fetch data from an API
    
    const mockData = {
        vendor: {
            name: 'Sarah Nakato',
            location: 'Nakato Fresh Produce · Stall A-12',
            stallId: 'A-12',
            marketLocation: 'Mbarara City Market',
            accountStatus: 'Active'
        },
        stats: {
            stallSize: 'Block A · 3x4m',
            activeBookings: 2,
            totalPaid: 'UGX 870K',
            unreadNotices: 2
        },
        recentBookings: [
            {
                stallId: 'A-12',
                location: 'Main Block, Row A',
                startDate: '1 Mar 2025',
                endDate: '31 Mar 2025',
                duration: '30 days',
                paymentMethod: 'MTN Mobile Money',
                amount: 'UGX 450,000',
                status: 'confirmed'
            },
            {
                stallId: 'A-12',
                location: 'Main Block, Row A',
                startDate: '1 Feb 2025',
                endDate: '28 Feb 2025',
                duration: '28 days',
                paymentMethod: 'MTN Mobile Money',
                amount: 'UGX 420,000',
                status: 'confirmed'
            },
            {
                stallId: 'A-12',
                location: 'Main Block, Row A',
                startDate: '15 Jan 2025',
                endDate: '31 Jan 2025',
                duration: '17 days',
                paymentMethod: 'MTN Mobile Money',
                amount: 'UGX 240,000',
                status: 'confirmed'
            }
        ],
        announcements: [
            {
                title: 'Market Maintenance Notice',
                message: 'The market will undergo routine maintenance on April 10-12, 2025. Please plan accordingly.',
                icon: 'fa-info-circle',
                timeAgo: '2 hours ago',
                unread: true
            },
            {
                title: 'Payment Due Reminder',
                message: 'Your May stall booking payment is due by May 1st, 2025. Pay now to avoid suspension.',
                icon: 'fa-exclamation-triangle',
                timeAgo: '1 day ago',
                unread: true
            },
            {
                title: 'New Premium Features Available',
                message: 'Upgrade your account to unlock priority booking and advanced analytics for your stall.',
                icon: 'fa-star',
                timeAgo: '3 days ago',
                unread: false
            },
            {
                title: 'Market Event - Spring Festival',
                message: 'Join us for the annual Spring Festival on May 15-17. Special discounts for all vendors!',
                icon: 'fa-calendar-alt',
                timeAgo: '1 week ago',
                unread: false
            }
        ]
    };

    // Log mock data to console for debugging
    console.log('Mock Data Loaded:', mockData);
    
    // Update dashboard with real data (when API is ready)
    updateDashboardData(mockData);
}

// Update dashboard with data
function updateDashboardData(data) {
    // Update vendor info
    const welcomeName = document.querySelector('.welcome-name');
    const welcomeLocation = document.querySelector('.welcome-location');
    
    if (welcomeName) welcomeName.textContent = data.vendor.name;
    if (welcomeLocation) welcomeLocation.textContent = data.vendor.location;

    // Update stats
    const statValues = document.querySelectorAll('.stat-value');
    if (statValues[1]) statValues[1].textContent = data.stats.activeBookings;
    if (statValues[2]) statValues[2].textContent = data.stats.totalPaid;
    if (statValues[3]) statValues[3].textContent = data.stats.unreadNotices;

    // Count unread announcements
    const unreadAnnouncements = data.announcements.filter(a => a.unread).length;
    console.log('Unread announcements:', unreadAnnouncements);
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-UG', {
        style: 'currency',
        currency: 'UGX',
        minimumFractionDigits: 0
    }).format(amount);
}

// Utility function to format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-UG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Export functions for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadMockData,
        formatCurrency,
        formatDate,
        updateDashboardData
    };
}
