// Gmail 信件內文深色 v1.0.1
// v1.0 + 圖示。只暗信件內文，介面交給 Gmail 內建深色。
// 請先開 Gmail 內建深色（齒輪 > 主題 > Dark）。
// 沒有 v1.1 的亮度調整、沒有 v1.2 的整頁介面變暗。

(function () {
  const ROOT = document.documentElement;
  let enabled = true;
  let keepImages = false;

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

  function apply() {
    ROOT.classList.toggle('gmail-dark-body-on', enabled);
    ROOT.classList.toggle('gmail-dark-body-keep-images', keepImages);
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

  function scanEmails() {
    const emails = document.querySelectorAll('.a3s');
    emails.forEach(checkAlreadyDark);
  }

  const observer = new MutationObserver(() => {
    if (enabled) scanEmails();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  if (chrome && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get({ enabled: true, keepImages: false }, (items) => {
      enabled = items.enabled !== false;
      keepImages = items.keepImages === true;
      apply();
      scanEmails();
    });
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'sync') return;
      if (changes.enabled) enabled = changes.enabled.newValue !== false;
      if (changes.keepImages) keepImages = changes.keepImages.newValue === true;
      apply();
      scanEmails();
    });
  } else {
    apply();
    scanEmails();
  }

  setTimeout(scanEmails, 800);
  setTimeout(scanEmails, 2000);
})();
