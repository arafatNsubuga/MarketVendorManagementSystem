// Announcements Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeAnnouncements();
});

const announcementsData = [
    {
        id: 1,
        title: 'Market Closure — Good Friday',
        summary: 'The market will be closed on 18th April 2025 in observance of Good Friday. All vendors are advised to plan accordingly.',
        details: 'The market will resume normal operations on Saturday 19th April. Please ensure all stall payments are up to date before the closure date.',
        type: 'closure',
        tags: ['new'],
        date: '15 Mar 2025',
        author: 'Market Administrator',
        unread: true
    },
    {
        id: 2,
        title: 'New Sanitation Rules Effective April 2025',
        summary: 'All vendors must maintain clean stalls at all times. Garbage must be disposed in designated collection points.',
        details: 'Failure to comply will attract a fine of UGX 10,000 per day. Please use the new recycling points located near Block B and Block D.',
        type: 'rule',
        tags: ['new'],
        date: '10 Mar 2025',
        author: 'Market Administrator',
        unread: true
    },
    {
        id: 3,
        title: 'Annual Market Day — April 30th 2025',
        summary: 'We are pleased to announce Annual Market Day on April 30th. Special activities and discounts will be available for customers.',
        details: 'Vendors are encouraged to participate in promotions and coordinate with the event team for display spaces. Please register by April 20th.',
        type: 'event',
        tags: [],
        date: '8 Mar 2025',
        author: 'Market Administrator',
        unread: false
    }
];

function initializeAnnouncements() {
    document.getElementById('markAllReadBtn').addEventListener('click', markAllRead);
    renderAnnouncements();
}

function renderAnnouncements() {
    const announcementList = document.getElementById('announcementList');
    const unreadCount = announcementsData.filter(item => item.unread).length;
    document.getElementById('unreadCount').textContent = unreadCount;

    announcementList.innerHTML = announcementsData.map(item => `
        <article class="announcement-card ${item.unread ? 'unread' : 'read'}" data-id="${item.id}">
            <div class="card-top">
                <div>
                    <h2 class="card-title">${item.title}</h2>
                    <div class="card-meta">
                        <span><i class="fas fa-calendar-day"></i> ${item.date}</span>
                        <span><i class="fas fa-user"></i> ${item.author}</span>
                    </div>
                </div>
                <div class="badges">
                    ${item.tags.map(tag => `<span class="tag ${tag}">${tag}</span>`).join('')}
                    <span class="tag ${item.type}">${item.type}</span>
                </div>
            </div>
            <p class="card-description">${item.summary}</p>
            <div class="card-footer">
                <a href="#" class="open-details" data-id="${item.id}">
                    <span>${item.unread ? 'View announcement' : 'View details'}</span>
                    <i class="fas fa-chevron-right"></i>
                </a>
            </div>
            <div class="details-panel">${item.details}</div>
        </article>
    `).join('');

    document.querySelectorAll('.open-details').forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const id = Number(this.getAttribute('data-id'));
            toggleAnnouncement(id);
        });
    });
}

function toggleAnnouncement(id) {
    const announcement = announcementsData.find(item => item.id === id);
    if (!announcement) return;

    announcement.unread = false;
    renderAnnouncements();

    const card = document.querySelector(`.announcement-card[data-id="${id}"]`);
    if (card) {
        card.classList.toggle('expanded');
    }
}

function markAllRead() {
    announcementsData.forEach(item => item.unread = false);
    renderAnnouncements();
    showAlert('All announcements have been marked as read.', 'success');
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        <div class="alert-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    if (!document.querySelector('style[data-alert]')) {
        const style = document.createElement('style');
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
                from { transform: translateX(400px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(400px); opacity: 0; }
            }
            .alert.removing { animation: slideOut 0.3s ease; }
            @media (max-width: 768px) { .alert { left: 20px; right: 20px; } }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(alertDiv);
    setTimeout(() => {
        alertDiv.classList.add('removing');
        setTimeout(() => alertDiv.remove(), 300);
    }, 2800);
}
