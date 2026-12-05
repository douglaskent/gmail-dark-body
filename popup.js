const enabledEl = document.getElementById('enabled');
const keepEl = document.getElementById('keepImages');
const brightnessEl = document.getElementById('brightness');

chrome.storage.sync.get({ enabled: true, keepImages: false, brightness: 0.88 }, (items) => {
  enabledEl.checked = items.enabled !== false;
  keepEl.checked = items.keepImages === true;
  brightnessEl.value = String(items.brightness || 0.88);
});

enabledEl.addEventListener('change', () => {
  chrome.storage.sync.set({ enabled: enabledEl.checked });
});

keepEl.addEventListener('change', () => {
  chrome.storage.sync.set({ keepImages: keepEl.checked });
});

brightnessEl.addEventListener('change', () => {
  chrome.storage.sync.set({ brightness: parseFloat(brightnessEl.value) });
});
