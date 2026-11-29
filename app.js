document.addEventListener('DOMContentLoaded', () => {
    // Tab switching logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }

            // Run search filter on tab switch (in case a search query is active)
            filterContent();
        });
    });

    // Search and filter logic
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', filterContent);

    function filterContent() {
        const query = searchInput.value.toLowerCase().trim();
        const activeTabId = document.querySelector('.tab-btn.active').getAttribute('data-tab');

        if (activeTabId === 'tab-intro') {
            // Intro has cards, let's filter paragraphs or show/hide them
            const cards = document.querySelectorAll('#tab-intro .card');
            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        } else if (activeTabId === 'tab-news') {
            const newsCards = document.querySelectorAll('.news-card');
            newsCards.forEach(card => {
                const searchData = card.getAttribute('data-search').toLowerCase();
                const cardText = card.textContent.toLowerCase();
                if (searchData.includes(query) || cardText.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        } else if (activeTabId === 'tab-sectors') {
            const sectorCards = document.querySelectorAll('.sector-card');
            sectorCards.forEach(card => {
                const searchData = card.getAttribute('data-search').toLowerCase();
                const cardText = card.textContent.toLowerCase();
                if (searchData.includes(query) || cardText.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        } else if (activeTabId === 'tab-qa') {
            const qaCards = document.querySelectorAll('.qa-card');
            qaCards.forEach(card => {
                const searchData = card.getAttribute('data-search').toLowerCase();
                const cardText = card.textContent.toLowerCase();
                if (searchData.includes(query) || cardText.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }
    }
});

// Interactive stock sorting logic
let sortDirections = {};

function sortTable(header, columnIndex) {
    const table = header.closest('table');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    // Get unique ID for this table-column combo to track direction
    const tableId = table.closest('.sector-card').querySelector('h3').textContent;
    const directionKey = `${tableId}_col_${columnIndex}`;
    
    // Toggle direction
    const currentDirection = sortDirections[directionKey] || 'desc';
    const newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
    sortDirections[directionKey] = newDirection;

    // Helper to clean and parse values for sorting
    const getValue = (row) => {
        const cell = row.querySelectorAll('td')[columnIndex];
        if (!cell) return '';
        const text = cell.textContent.trim();
        
        // Handle empty/missing values
        if (text === '—' || text === '') return -999999;
        
        // Parse numbers/currencies/percentages
        if (text.startsWith('$')) {
            return parseFloat(text.replace('$', '').replace(',', ''));
        }
        if (text.endsWith('%')) {
            return parseFloat(text.replace('%', ''));
        }
        if (!isNaN(text)) {
            return parseFloat(text);
        }
        return text;
    };

    // Perform sort
    rows.sort((a, b) => {
        const valA = getValue(a);
        const valB = getValue(b);

        if (typeof valA === 'number' && typeof valB === 'number') {
            return newDirection === 'asc' ? valA - valB : valB - valA;
        } else {
            return newDirection === 'asc' 
                ? valA.toString().localeCompare(valB.toString()) 
                : valB.toString().localeCompare(valA.toString());
        }
    });

    // Re-append sorted rows
    rows.forEach(row => tbody.appendChild(row));

    // Update headers UI to show sorting indicators
    const headers = table.querySelectorAll('th');
    headers.forEach((h, idx) => {
        const baseText = h.textContent.replace(' ▲', '').replace(' ▼', '').replace(' ↕', '');
        if (idx === columnIndex) {
            h.textContent = `${baseText} ${newDirection === 'asc' ? '▲' : '▼'}`;
        } else {
            h.textContent = `${baseText} ↕`;
        }
    });
}

// Global Toast Notification for sidebar navigation
function showToast(episode) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    // Clear existing toasts
    container.innerHTML = '';
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    // Dynamically query the page title
    const titleEl = document.querySelector('.episode-title');
    const displayTitle = titleEl ? titleEl.textContent : `${episode} 完整投資報告`;
    
    toast.style.borderLeftColor = '#10b981'; // Green border for active
    toast.innerHTML = `<span>🔔</span> 正在瀏覽 ${displayTitle}`;
    
    container.appendChild(toast);
    
    // Auto-remove toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 350);
    }, 2650);
}
