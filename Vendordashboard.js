// Vendor Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const sidebar = document.getElementById('sidebar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuToggleNavbar = document.getElementById('menuToggleNavbar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    const contentFrame = document.getElementById('contentFrame');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const notificationBtn = document.getElementById('notificationBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    // Mobile menu toggle functionality (old button)
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            // Change icon based on menu state
            const icon = this.querySelector('i');
            if (sidebar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Mobile menu toggle functionality (navbar button)
    if (mobileMenuToggleNavbar) {
        mobileMenuToggleNavbar.addEventListener('click', function(e) {
            e.preventDefault();
            sidebar.classList.toggle('active');
            sidebarOverlay.classList.toggle('active');
        });
    }

    // Close sidebar when overlay is clicked
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', function() {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        });
    }

    // Close sidebar when window resizes to desktop size
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    // Navigation link functionality
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const page = this.getAttribute('data-page');
            
            // Update active state
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
            
            // Load page content
            loadPageContent(page);
            
            // Close mobile menu after selection
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
                if (mobileMenuToggle) {
                    mobileMenuToggle.classList.remove('active');
                    const icon = mobileMenuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // Load page content into iframe
    function loadPageContent(page) {
        // Update breadcrumb
        updateBreadcrumb(page);
        
        welcomeMessage.style.display = 'none';
        contentFrame.style.display = 'block';
        
        // Page URLs
        const pageUrls = {
            'dashboard': 'Mydashboard.html',
            'profile': 'myprofile.html',
            'book-stall': 'BookStall.html',
            'payment-history': 'Payments.html',
            'compliance': 'Compliance.html',
            'announcements': 'Announcements.html'
        };
        
        // For dashboard, profile, book-stall, payment-history, compliance, and announcements, load the actual HTML file
        if ((page === 'dashboard' || page === 'profile' || page === 'book-stall' || page === 'payment-history' || page === 'compliance' || page === 'announcements') && pageUrls[page]) {
            // Clear the iframe first and then set src with cache buster
            contentFrame.src = '';
            
            // Force reload by adding timestamp
            const timestamp = new Date().getTime();
            const iframeUrl = pageUrls[page] + '?v=' + timestamp;
            
            // Small delay to ensure clearing happened
            setTimeout(() => {
                contentFrame.src = iframeUrl;
                
                // Remove loading state after iframe loads
                const onLoadHandler = function() {
                    contentFrame.removeEventListener('load', onLoadHandler);
                };
                
                contentFrame.addEventListener('load', onLoadHandler);
            }, 50);
        } else if (pageUrls[page]) {
            // For other pages, create placeholder content
            // Clear srcdoc and src first
            contentFrame.removeAttribute('src');
            contentFrame.srcdoc = '';
            
            const placeholderContent = createPlaceholderPage(page);
            
            // Small delay to ensure clearing happened
            setTimeout(() => {
                contentFrame.srcdoc = placeholderContent;
            }, 50);
        }
    }

    // Create placeholder page content
    function createPlaceholderPage(page) {
        const pageTitles = {
            'dashboard': 'My Dashboard',
            'profile': 'My Profile',
            'book-stall': 'Book Stall',
            'payment-history': 'Payment History',
            'compliance': 'My Compliance',
            'announcements': 'Announcements'
        };

        const pageDescriptions = {
            'dashboard': 'View your market statistics, upcoming bookings, and quick actions.',
            'profile': 'Manage your personal information, business details, and preferences.',
            'book-stall': 'Browse available stalls and make new bookings for market events.',
            'payment-history': 'View your payment records, receipts, and transaction history.',
            'compliance': 'Check your compliance status, required documents, and certifications.',
            'announcements': 'Stay updated with market news, events, and important notices.'
        };

        const title = pageTitles[page] || 'Page';
        const description = pageDescriptions[page] || 'Page content will be displayed here.';

        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${title}</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        margin: 0;
                        padding: 40px;
                        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .placeholder-container {
                        text-align: center;
                        background: white;
                        padding: 60px 40px;
                        border-radius: 16px;
                        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
                        max-width: 600px;
                        width: 100%;
                    }
                    .placeholder-icon {
                        font-size: 64px;
                        color: #4b5320;
                        margin-bottom: 24px;
                    }
                    .placeholder-title {
                        font-size: 32px;
                        color: #2c3e50;
                        margin-bottom: 16px;
                        font-weight: 600;
                    }
                    .placeholder-description {
                        font-size: 16px;
                        color: #7f8c8d;
                        line-height: 1.6;
                        margin-bottom: 32px;
                    }
                    .placeholder-status {
                        background: #e8f5e8;
                        color: #27ae60;
                        padding: 12px 24px;
                        border-radius: 25px;
                        font-size: 14px;
                        font-weight: 500;
                        display: inline-block;
                    }
                </style>
            </head>
            <body>
                <div class="placeholder-container">
                    <div class="placeholder-icon">
                        <i class="fas fa-construction"></i>
                    </div>
                    <h1 class="placeholder-title">${title}</h1>
                    <p class="placeholder-description">${description}</p>
                    <div class="placeholder-status">
                        <i class="fas fa-tools"></i> Under Development
                    </div>
                </div>
            </body>
            </html>
        `;
    }

    // Notification functionality
    notificationBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        // Toggle notification dropdown (to be implemented)
        showNotificationDropdown();
    });

    function showNotificationDropdown() {
        // Create notification dropdown if it doesn't exist
        let dropdown = document.querySelector('.notification-dropdown');
        
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.className = 'notification-dropdown';
            dropdown.innerHTML = `
                <div class="notification-header">
                    <h3>Notifications</h3>
                    <button class="mark-all-read">Mark all as read</button>
                </div>
                <div class="notification-list">
                    <div class="notification-item unread">
                        <div class="notification-icon">
                            <i class="fas fa-calendar-check"></i>
                        </div>
                        <div class="notification-content">
                            <h4>Stall Booking Confirmed</h4>
                            <p>Your stall booking for Saturday market has been confirmed.</p>
                            <span class="notification-time">2 hours ago</span>
                        </div>
                    </div>
                    <div class="notification-item unread">
                        <div class="notification-icon">
                            <i class="fas fa-bell"></i>
                        </div>
                        <div class="notification-content">
                            <h4>Payment Reminder</h4>
                            <p>Your weekly stall rental payment is due tomorrow.</p>
                            <span class="notification-time">5 hours ago</span>
                        </div>
                    </div>
                    <div class="notification-item unread">
                        <div class="notification-icon">
                            <i class="fas fa-bullhorn"></i>
                        </div>
                        <div class="notification-content">
                            <h4>Market Announcement</h4>
                            <p>Special weekend market event this Sunday - extended hours!</p>
                            <span class="notification-time">1 day ago</span>
                        </div>
                    </div>
                </div>
            `;
            
            // Add styles for notification dropdown
            const style = document.createElement('style');
            style.textContent = `
                .notification-dropdown {
                    position: absolute;
                    top: 60px;
                    right: 20px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
                    width: 350px;
                    max-height: 450px;
                    overflow: hidden;
                    z-index: 1001;
                    animation: slideDown 0.3s ease;
                }
                
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .notification-header {
                    padding: 20px;
                    border-bottom: 1px solid #ecf0f1;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .notification-header h3 {
                    margin: 0;
                    color: #2c3e50;
                    font-size: 18px;
                }
                
                .mark-all-read {
                    background: none;
                    border: none;
                    color: #3498db;
                    cursor: pointer;
                    font-size: 12px;
                    padding: 5px 10px;
                    border-radius: 4px;
                    transition: background-color 0.3s ease;
                }
                
                .mark-all-read:hover {
                    background-color: #ecf0f1;
                }
                
                .notification-list {
                    max-height: 350px;
                    overflow-y: auto;
                }
                
                .notification-item {
                    padding: 16px 20px;
                    border-bottom: 1px solid #f8f9fa;
                    display: flex;
                    gap: 12px;
                    transition: background-color 0.3s ease;
                    cursor: pointer;
                }
                
                .notification-item:hover {
                    background-color: #f8f9fa;
                }
                
                .notification-item.unread {
                    background-color: #e8f4fd;
                }
                
                .notification-icon {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    flex-shrink: 0;
                }
                
                .notification-item:nth-child(1) .notification-icon {
                    background-color: #d4edda;
                    color: #155724;
                }
                
                .notification-item:nth-child(2) .notification-icon {
                    background-color: #fff3cd;
                    color: #856404;
                }
                
                .notification-item:nth-child(3) .notification-icon {
                    background-color: #d1ecf1;
                    color: #0c5460;
                }
                
                .notification-content h4 {
                    margin: 0 0 4px 0;
                    font-size: 14px;
                    color: #2c3e50;
                    font-weight: 600;
                }
                
                .notification-content p {
                    margin: 0 0 8px 0;
                    font-size: 13px;
                    color: #7f8c8d;
                    line-height: 1.4;
                }
                
                .notification-time {
                    font-size: 11px;
                    color: #bdc3c7;
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(dropdown);
        }
        
        dropdown.classList.toggle('show');
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function closeDropdown(e) {
            if (!notificationBtn.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.remove('show');
                document.removeEventListener('click', closeDropdown);
            }
        });
    }

    // Logout functionality
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (confirm('Are you sure you want to logout?')) {
            // Show logout message
            showLogoutMessage();
            
            // Simulate logout process
            setTimeout(() => {
                // In a real application, this would redirect to login page
                alert('Logged out successfully!');
                // window.location.href = 'login.html';
            }, 1500);
        }
    });

    function showLogoutMessage() {
        const logoutMessage = document.createElement('div');
        logoutMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            text-align: center;
        `;
        logoutMessage.innerHTML = `
            <div style="font-size: 48px; color: #27ae60; margin-bottom: 16px;">
                <i class="fas fa-sign-out-alt"></i>
            </div>
            <h3 style="color: #2c3e50; margin-bottom: 8px;">Logging out...</h3>
            <p style="color: #7f8c8d;">Thank you for using Market Vendor Management System</p>
        `;
        
        document.body.appendChild(logoutMessage);
        
        setTimeout(() => {
            logoutMessage.remove();
        }, 1500);
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Update breadcrumb based on current page
    function updateBreadcrumb(page) {
        const breadcrumb = document.getElementById('currentPageBreadcrumb');
        
        const pageNames = {
            'dashboard': 'My Dashboard',
            'profile': 'My Profile',
            'book-stall': 'Book Stall',
            'payment-history': 'Payment History',
            'compliance': 'My Compliance',
            'announcements': 'Announcements'
        };
        
        if (breadcrumb && pageNames[page]) {
            breadcrumb.textContent = pageNames[page];
        }
    }

    // Auto-load dashboard on page load
    loadPageContent('dashboard');

    // Initialize the dashboard
    console.log('Vendor Dashboard initialized successfully!');
});