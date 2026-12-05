// Gmail 信件內文深色 v1.1.0
// v1.1 新增：亮度可調，預設 0.88（柔和白），解決內建深色白字太亮的問題

(function () {
  const ROOT = document.documentElement;
  let enabled = true;
  let keepImages = false;
  let brightness = 0.88;

  function apply() {
    ROOT.classList.toggle('gmail-dark-body-on', enabled);
    ROOT.classList.toggle('gmail-dark-body-keep-images', keepImages);
    ROOT.style.setProperty('--gmail-dark-brightness', String(brightness));
    const imgBrightness = brightness > 0 ? (1 / brightness).toFixed(2) : '1.14';
    ROOT.style.setProperty('--gmail-dark-img-brightness', String(imgBrightness));
  }

  function isDarkColor(rgbString) {
    if (!rgbString) return false;
    const m = rgbString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return false;
    const r = parseInt(m[1], 10);
    const g = parseInt(m[2], 10);
    const b = parseInt(m[3], 10);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance < 110;
  }

  function checkAlreadyDark(emailEl) {
    try {
      const candidates = [];
      candidates.push(emailEl);
      const inner = emailEl.querySelectorAll('div, table, td, body');
      for (let i = 0; i < Math.min(inner.length, 40); i++) {
        candidates.push(inner[i]);
      }
      for (const el of candidates) {
        const cs = window.getComputedStyle(el);
        const bg = cs && cs.backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
          if (isDarkColor(bg)) {
            emailEl.classList.add('gmail-dark-body-already-dark');
            return;
          } else {
            emailEl.classList.remove('gmail-dark-body-already-dark');
            return;
          }
        }
      }
      emailEl.classList.remove('gmail-dark-body-already-dark');
    } catch (e) {
      emailEl.classList.remove('gmail-dark-body-already-dark');
    }
  }

  function scan() {
    const emails = document.querySelectorAll('.a3s');
    emails.forEach(checkAlreadyDark);
  }

  const observer = new MutationObserver(() => {
    if (enabled) scan();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  if (chrome && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get({ enabled: true, keepImages: false, brightness: 0.88 }, (items) => {
      enabled = items.enabled !== false;
      keepImages = items.keepImages === true;
      brightness = typeof items.brightness === 'number' ? items.brightness : 0.88;
      apply();
      scan();
    });
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'sync') return;
      if (changes.enabled) enabled = changes.enabled.newValue !== false;
      if (changes.keepImages) keepImages = changes.keepImages.newValue === true;
      if (changes.brightness) brightness = changes.brightness.newValue;
      apply();
      scan();
    });
  } else {
    apply();
    scan();
  }

  setTimeout(scan, 800);
  setTimeout(scan, 2000);
})();
