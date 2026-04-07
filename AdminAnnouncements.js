// Admin Announcements Page JavaScript

// Sample announcements data
let announcementsData = [
    {
        id: 1,
        title: 'Market Closure — Good Friday',
        content: 'The market will be closed on 18th April 2025 in observance of Good Friday. All vendors are advised to plan accordingly. The market will resume normal operations on Saturday 19th April.',
        category: 'closure',
        priority: 'high',
        date: '2025-03-15',
        author: 'Market Administrator'
    },
    {
        id: 2,
        title: 'New Sanitation Rules Effective April 2025',
        content: 'All vendors must maintain clean stalls at all times. Garbage must be disposed in the designated collection points. Failure to comply will attract a fine of UGX 10,000 per day.',
        category: 'rule',
        priority: 'high',
        date: '2025-03-10',
        author: 'Market Administrator'
    },
    {
        id: 3,
        title: 'Annual Market Day — April 30th 2025',
        content: 'We are pleased to announce our Annual Market Day on April 30th. Special activities, entertainment, and discounts for customers. All vendors are encouraged to participate.',
        category: 'event',
        priority: 'normal',
        date: '2025-03-08',
        author: 'Market Administrator'
    }
];

let nextId = 4;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeAnnouncementsPage();
});

function initializeAnnouncementsPage() {
    renderAnnouncements();
    
    // Close modal when clicking overlay
    document.getElementById('announcementModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeCreateDialog();
        }
    });
}

function renderAnnouncements() {
    const container = document.getElementById('announcementsList');
    
    if (announcementsData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bullhorn"></i>
                <p>No announcements yet</p>
                <p style="font-size: 12px;">Click "New Announcement" to create one</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = announcementsData.map(announcement => `
        <div class="announcement-card ${announcement.category}">
            <div class="announcement-icon">
                <i class="fas fa-speaker"></i>
            </div>
            <div class="card-wrapper">
                <div class="card-header">
                    <div class="card-title-section">
                        <div class="announcement-title">${announcement.title}</div>
                        <div class="card-meta">
                            <i class="fas fa-calendar"></i>
                            ${formatDate(announcement.date)} · ${announcement.author}
                        </div>
                    </div>
                    <div class="card-actions">
                        <span class="category-badge ${announcement.category}">
                            ${announcement.category}
                        </span>
                        <button class="delete-btn" onclick="deleteAnnouncement(${announcement.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="announcement-content">
                    ${announcement.content}
                </div>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
}

function getTodayDate() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

function openCreateDialog() {
    const modal = document.getElementById('announcementModal');
    const dialog = document.getElementById('announcementDialog');
    
    // Reset form
    document.querySelector('.announcement-form').reset();
    document.querySelector('.modal-header h2').textContent = 'New Announcement';
    
    // Clear any edit ID
    window.editingAnnouncementId = null;
    
    modal.classList.add('active');
    dialog.classList.add('active');
}

function closeCreateDialog(event) {
    // If called from overlay click, only close if clicking the overlay itself
    if (event && event.target !== event.currentTarget) {
        return;
    }
    
    const modal = document.getElementById('announcementModal');
    const dialog = document.getElementById('announcementDialog');
    
    modal.classList.remove('active');
    dialog.classList.remove('active');
    
    document.querySelector('.announcement-form').reset();
    window.editingAnnouncementId = null;
}

function saveAnnouncement(event) {
    event.preventDefault();
    
    const title = document.getElementById('titleInput').value.trim();
    const content = document.getElementById('contentInput').value.trim();
    const category = document.getElementById('categorySelect').value;
    const priority = document.getElementById('prioritySelect').value;
    
    if (!title || !content || !category || !priority) {
        showNotification('Please fill all fields', 'error');
        return;
    }
    
    if (window.editingAnnouncementId) {
        // Update existing announcement
        const announcement = announcementsData.find(a => a.id === window.editingAnnouncementId);
        if (announcement) {
            announcement.title = title;
            announcement.content = content;
            announcement.category = category;
            announcement.priority = priority;
            showNotification('Announcement updated successfully', 'success');
        }
    } else {
        // Create new announcement
        const newAnnouncement = {
            id: nextId++,
            title: title,
            content: content,
            category: category,
            priority: priority,
            date: getTodayDate(),
            author: 'Market Administrator'
        };
        
        announcementsData.unshift(newAnnouncement);
        showNotification('Announcement created successfully', 'success');
    }
    
    renderAnnouncements();
    closeCreateDialog();
}

function deleteAnnouncement(announcementId) {
    if (confirm('Are you sure you want to delete this announcement?')) {
        announcementsData = announcementsData.filter(a => a.id !== announcementId);
        renderAnnouncements();
        showNotification('Announcement deleted successfully', 'success');
    }
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let iconClass = 'check-circle';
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
