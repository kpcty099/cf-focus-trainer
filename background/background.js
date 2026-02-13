importScripts("../modules/cfApi.js", "./emailService.js");

// Create periodic alarm
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("contestCheck", {
    periodInMinutes: 60
  });
});

// Alarm listener
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "contestCheck") {
    const contests = await CFAPI.getUpcomingContests();

    const upcoming = contests.find(c => {
      const startTime = c.startTimeSeconds * 1000;
      return (startTime - Date.now()) < 24 * 60 * 60 * 1000;
    });

    if (upcoming) {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "../assets/icon.png",
        title: "Codeforces Contest Reminder",
        message: `${upcoming.name} is within 24 hours`
      });

      EmailService.sendContestReminder(upcoming);
    }
  }
});
