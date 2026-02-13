const DEFAULT_BLOCKLIST = [
    "facebook.com",
    "twitter.com",
    "instagram.com",
    "tiktok.com",
    "youtube.com",
    "netflix.com",
    "reddit.com"
];

document.addEventListener('DOMContentLoaded', () => {
    const listEl = document.getElementById('blocklist');
    const inputEl = document.getElementById('domain-input');
    const addBtn = document.getElementById('add-btn');
    const saveBtn = document.getElementById('save-btn');
    const statusMsg = document.getElementById('status-msg');

    let blockedDomains = [];

    // Load
    chrome.storage.local.get(['blockedDomains'], (data) => {
        if (data.blockedDomains) {
            blockedDomains = data.blockedDomains;
        } else {
            blockedDomains = [...DEFAULT_BLOCKLIST];
        }
        renderList();
    });

    // Add
    addBtn.addEventListener('click', () => {
        const domain = inputEl.value.trim().toLowerCase();
        if (domain && !blockedDomains.includes(domain)) {
            blockedDomains.push(domain);
            inputEl.value = '';
            renderList();
            showStatus('Target acquired. Save to commit.');
        }
    });

    // Save
    saveBtn.addEventListener('click', () => {
        chrome.storage.local.set({ blockedDomains }, () => {
            showStatus('Protocol Updated. Targets Confirmed.');
            // Optionally notify background to reload rules if active?
            // For now, next toggle will pick it up, or we can broadcast.
            chrome.runtime.sendMessage({ action: "rulesUpdated" });
        });
    });

    // Delete delegation
    listEl.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const domain = e.target.dataset.domain;
            blockedDomains = blockedDomains.filter(d => d !== domain);
            renderList();
            showStatus('Target eliminated from list.');
        }
    });

    function renderList() {
        listEl.innerHTML = '';
        blockedDomains.forEach(domain => {
            const li = document.createElement('li');
            li.className = 'blocklist-item';
            li.innerHTML = `
                <span class="domain-name">${domain}</span>
                <button class="delete-btn" data-domain="${domain}">×</button>
            `;
            listEl.appendChild(li);
        });
    }

    function showStatus(msg) {
        statusMsg.textContent = msg;
        setTimeout(() => {
            statusMsg.textContent = '';
        }, 2000);
    }
});
