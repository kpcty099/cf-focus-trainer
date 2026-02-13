import { calculateFocusScore, getRecommendation } from '../modules/recommendation_engine.js';

// Test Cases
const tests = [
    { name: "Zero Stats", settings: { minutesFocused: 0, distractionAttempts: 0, streakDays: 0 }, expectedMin: 0, expectedMax: 0 },
    { name: "High Focus", settings: { minutesFocused: 60, distractionAttempts: 0, streakDays: 0 }, expectedMin: 600, expectedMax: 600 },
    { name: "High Distraction", settings: { minutesFocused: 60, distractionAttempts: 10, streakDays: 0 }, expectedMin: 100, expectedMax: 100 }, // 600 - 500 = 100
    { name: "Streak Multiplier", settings: { minutesFocused: 100, distractionAttempts: 0, streakDays: 5 }, expectedMin: 1500, expectedMax: 1500 }, // 1000 * 1.5 = 1500 -> cap 999
];

console.log("Running Logic Verification...\n");

let passed = 0;
tests.forEach(test => {
    try {
        const score = calculateFocusScore(test.settings);
        const recommendation = getRecommendation(score);

        let valid = true;

        // Handle capped max logic (999)
        let expected = test.expectedMin; // Simplified check
        if (expected > 999) expected = 999;
        if (expected < 0) expected = 0;

        if (score !== expected) {
            console.error(`[FAIL] ${test.name}: Expected ${expected}, got ${score}`);
            valid = false;
        } else {
            console.log(`[PASS] ${test.name}: Score ${score} (${recommendation})`);
        }

        if (valid) passed++;
    } catch (e) {
        console.error(`[ERROR] ${test.name}: ${e.message}`);
    }
});

console.log(`\nResult: ${passed}/${tests.length} passed.`);

if (passed === tests.length) {
    console.log("Status: LOGIC VERIFIED ✅");
} else {
    console.log("Status: LOGIC FAILED ❌");
    process.exit(1);
}
