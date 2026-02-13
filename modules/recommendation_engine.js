/**
 * @Coach Agent & @Data Agent
 * Implements the scoring formula.
 */

export function calculateFocusScore(stats) {
    if (!stats) return 0;

    // SCORING FORMULA:
    // Base Score = (Focus Minutes * 10) - (Distraction Attempts * 50)
    // Multiplier = Streak Days * 0.1

    const { minutesFocused = 0, distractionAttempts = 0, streakDays = 0 } = stats;

    let score = (minutesFocused * 10) - (distractionAttempts * 50);

    // Apply streak multiplier
    const multiplier = 1 + (streakDays * 0.1);
    score = score * multiplier;

    // Floor at 0, cap at 999 (Elite status)
    return Math.min(Math.max(Math.floor(score), 0), 999);
}

export function getRecommendation(score) {
    if (score < 100) return "Warmup needed. Initiate 15m sprint.";
    if (score < 500) return "Good pace. Push for 60m deep work.";
    if (score < 800) return "Zone achieved. Maintain velocity.";
    return "GOD MODE. DO NOT STOP.";
}
