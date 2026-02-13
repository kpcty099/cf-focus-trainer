/**
 * @Focus Agent
 * Handles distraction blocking using chrome.declarativeNetRequest.
 */

const RULE_ID_BASE = 1000;

export async function enableFocusMode() {
    console.log("CF Focus Trainer: Engaging Focus Protocol...");

    // Fetch dynamic list
    const data = await chrome.storage.local.get(['blockedDomains']);
    let domains = data.blockedDomains;

    if (!domains || domains.length === 0) {
        // Fallback or empty
        domains = [
            "facebook.com", "twitter.com", "instagram.com", "tiktok.com",
            "youtube.com", "netflix.com", "reddit.com"
        ];
    }

    const rules = domains.map((domain, index) => ({
        id: RULE_ID_BASE + index,
        priority: 1,
        action: { type: "block" },
        condition: {
            urlFilter: `||${domain}`,
            resourceTypes: ["main_frame"]
        }
    }));

    // Clean up old rules first.
    // We remove a safe range to ensure we don't have stale rules.
    const removeRuleIds = Array.from({ length: 100 }, (_, i) => RULE_ID_BASE + i);

    await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: removeRuleIds,
        addRules: rules
    });

    console.log(`CF Focus Trainer: Blocked ${rules.length} distraction vectors.`);
    return true;
}

export async function disableFocusMode() {
    console.log("CF Focus Trainer: Disengaging Focus Protocol...");

    // Clean up
    const removeRuleIds = Array.from({ length: 100 }, (_, i) => RULE_ID_BASE + i);

    await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: removeRuleIds
    });

    console.log("CF Focus Trainer: Protocol disengaged.");
    return true;
}
