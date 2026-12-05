const enabledEl = document.getElementById('enabled');
const keepEl = document.getElementById('keepImages');

chrome.storage.sync.get({ enabled: true, keepImages: false }, (items) => {
  enabledEl.checked = items.enabled !== false;
  keepEl.checked = items.keepImages === true;
});

enabledEl.addEventListener('change', () => {
  chrome.storage.sync.set({ enabled: enabledEl.checked });
});

keepEl.addEventListener('change', () => {
  chrome.storage.sync.set({ keepImages: keepEl.checked });
});
