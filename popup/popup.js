document.addEventListener('DOMContentLoaded', () => {
    const statusText = document.getElementById('status-text');
    const toggleBtn = document.getElementById('toggle-btn');
    const scoreValue = document.querySelector('.value');

    // Initialize UI from storage
    chrome.storage.local.get(['isFocusMode', 'focusScore'], (data) => {
        updateUI(data.isFocusMode);
        if (data.focusScore !== undefined) {
            scoreValue.textContent = data.focusScore.toString().padStart(3, '0');
        }
    });

    toggleBtn.addEventListener('click', () => {
        chrome.storage.local.get(['isFocusMode'], (data) => {
            const newMode = !data.isFocusMode;

            // Optimistic UI update
            updateUI(newMode);

            // Send to background
            chrome.runtime.sendMessage({ action: "toggleFocus", value: newMode }, (response) => {
                // Determine actual state from response if needed, 
                // but we also rely on storage updates for persistence
                if (response && response.status) {
                    console.log(`Focus Mode: ${response.status}`);
                    chrome.storage.local.set({ isFocusMode: newMode });
                }
            });
        });
    });

    function updateUI(isFocus) {
        if (isFocus) {
            statusText.textContent = "FOCUS ACTIVE";
            statusText.style.color = "#00ff9d";
            toggleBtn.textContent = "DISENGAGE";
            toggleBtn.classList.add('active');
        } else {
            statusText.textContent = "Ready to Grind.";
            statusText.style.color = "#ededed";
            toggleBtn.textContent = "INITIATE FOCUS";
            toggleBtn.classList.remove('active');
        }
    }
});
