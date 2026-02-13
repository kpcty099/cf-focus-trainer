let startTime = Date.now();

window.addEventListener("beforeunload", () => {
  const timeSpent = Date.now() - startTime;

  chrome.storage.local.get(["timeSpent"], (res) => {
    const total = (res.timeSpent || 0) + timeSpent;

    chrome.storage.local.set({
      timeSpent: total
    });
  });
});
