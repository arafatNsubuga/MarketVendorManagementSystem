// Admin Dashboard JavaScript - Handles iframe loading and menu navigation

document.addEventListener('DOMContentLoaded', function() {
    initializeAdminDashboard();
});

function initializeAdminDashboard() {
    console.log('Admin Dashboard initialized');
    
    // Setup menu navigation
    setupMenuNavigation();

    // Setup responsive sidebar toggle
    setupResponsiveSidebar();
    
    // Set initial active page to overview
    loadPageInIframe('overview');
}

function setupMenuNavigation() {
    const menuItems = document.querySelectorAll('.menu-item[data-page]');

    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const page = this.getAttribute('data-page');
            
            // Remove active class from all menu items
            menuItems.forEach(m => m.classList.remove('active'));
            
            // Add active class to clicked menu item
            this.classList.add('active');
            
            // Load the page in iframe
            loadPageInIframe(page);

            // Close sidebar on small screens after clicking menu item
            closeSidebar();
        });
    });
}

function setupResponsiveSidebar() {
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    // Toggle sidebar when menu button is clicked
    if (menuToggleBtn) {
        menuToggleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sidebar.classList.toggle('active');
            sidebarOverlay.classList.toggle('active');
        });
    }

    // Close sidebar when overlay is clicked
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', function() {
            closeSidebar();
        });
    }

    // Close sidebar on window resize (when reaching desktop size)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    if (sidebar) {
        sidebar.classList.remove('active');
    }
    if (sidebarOverlay) {
        sidebarOverlay.classList.remove('active');
    }
}

function loadPageInIframe(page) {
    const iframe = document.getElementById('contentFrame');
    
    // Map page names to file names and display names
    const pageMap = {
        'overview': { file: 'Overview.html', name: 'Overview' },
        'vendor-management': { file: 'VendorManagement.html', name: 'Vendor Management' },
        'stall-management': { file: 'StallManagement.html', name: 'Stall Management' },
        'payments': { file: 'AdminPayments.html', name: 'Payments' },
        'compliance': { file: 'AdminCompliance.html', name: 'Compliance' },
        'financial-reports': { file: 'AdminFinancialReports.html', name: 'Financial Reports' },
        'announcements': { file: 'AdminAnnouncements.html', name: 'Announcements' }
    };

    const pageData = pageMap[page];
    
    if (pageData) {
        iframe.src = pageData.file;
        // Update breadcrumb
        document.getElementById('currentPageBreadcrumb').textContent = pageData.name;
        console.log('Loading page:', pageData.file);
    } else {
        console.warn('Unknown page:', page);
    }
}

// Set the first menu item as active on load
window.addEventListener('load', function() {
    const firstMenuItem = document.querySelector('.menu-item[data-page]');
    if (firstMenuItem) {
        firstMenuItem.classList.add('active');
    }
});
