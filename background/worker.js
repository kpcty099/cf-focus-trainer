import { enableFocusMode, disableFocusMode } from '../modules/focus_mode.js';
import { calculateFocusScore, getRecommendation } from '../modules/recommendation_engine.js';

chrome.runtime.onInstalled.addListener(() => {
    console.log('CF Focus Trainer: Installed');
    chrome.storage.local.set({
        focusScore: 0,
        isFocusMode: false,
        stats: { minutesFocused: 0, distractionAttempts: 0, streakDays: 0 }
    });
});

// Message handling for UI interaction
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "toggleFocus") {
        const mode = request.value; // true = on, false = off
        if (mode) {
            enableFocusMode().then(() => sendResponse({ status: "active" }));
        } else {
            disableFocusMode().then(() => sendResponse({ status: "inactive" }));
        }
        return true; // async response
    }
});
