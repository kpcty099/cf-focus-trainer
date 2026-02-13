// let focusEnabled = false;

// const blockedSites = [
//   "youtube.com",
//   "facebook.com",
//   "instagram.com"
// ];

// chrome.runtime.onMessage.addListener((message) => {
//   if (message.action === "toggleFocus") {
//     focusEnabled = !focusEnabled;

//     if (focusEnabled) {
//       activateFocusMode();
//     } else {
//       location.reload();
//     }
//   }
// });

// function activateFocusMode() {
//   if (blockedSites.some(site => location.hostname.includes(site))) {
//     document.body.innerHTML = `
//       <div style="font-size:30px; text-align:center; margin-top:20%;">
//         Focus Mode Active 🚀 <br>
//         Get back to coding.
//       </div>
//     `;
//   }
// }


chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "toggleFocus") {
    document.body.innerHTML = `
      <div style="font-size:30px;text-align:center;margin-top:20%;">
        Focus Mode Active 🚀
      </div>
    `;
  }
});
