// Gmail 信件內文深色 v1.0.4（測試版，未送審、只在本機測）
// 從 v1.0.3 再改。v1.0.3 教訓：只把「計算後底色是純白」的子元素改暗沒用，
// 因為主旨條、回覆列那些元素本身大多是透明底，白底是它們的父層／容器
// 透出來的，子元素一個一個改，容器本身還是白的，所以頭跟尾都沒變暗。
// v1.0.4 改法：直接把整封已開信的容器本身改暗，透明的子元素自然就
// 顯示成深底，不用一個一個猜 class 名。
// 範圍只限已開信容器跟往上最多 3 層的父層，碰到信件列表（.zA）就停，
// 不碰側邊欄、信件列表、搜尋列；.a3s 內文不動，還是靠原本的反轉。
// 請先開 Gmail 內建深色（齒輪 > 主題 > Dark）。
// 沒有 v1.1 的亮度調整、沒有 v1.2 的整頁介面變暗。

(function () {
  const ROOT = document.documentElement;
  let enabled = true;
  let keepImages = false;

  function parseRgb(rgbString) {
    if (!rgbString) return null;
    const m = rgbString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return null;
    return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
  }

  function isDarkColor(rgbString) {
    const c = parseRgb(rgbString);
    if (!c) return false;
    return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] < 110;
  }

  function isWhiteColor(rgbString) {
    const c = parseRgb(rgbString);
    if (!c) return false;
    return c[0] >= 250 && c[1] >= 250 && c[2] >= 250;
  }

  function isLightColor(rgbString) {
    const c = parseRgb(rgbString);
    if (!c) return false;
    return c[0] >= 200 && c[1] >= 200 && c[2] >= 200;
  }

  function isTransparent(rgbString) {
    return !rgbString || rgbString === 'rgba(0, 0, 0, 0)' || rgbString === 'transparent';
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
        if (bg && !isTransparent(bg)) {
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

  // 找到一封已開信的容器：從主旨或 .adn 往上找，同時包含主旨和 .adn
  // 的最小祖先。找不到主旨時，退而找包含 .adn 的祖先。
  function findThreadContainer(startEl) {
    let el = startEl && startEl.parentElement;
    for (let i = 0; i < 12 && el; i++) {
      if (el.querySelector && el.querySelector('.adn')) return el;
      el = el.parentElement;
    }
    return null;
  }

  // 往上最多 3 層，把白底／淺底／透明的父層也改暗。
  // 碰到信件列表（.zA）就停，不要把列表一起改暗。
  // 已經是深底的父層不碰。
  function darkenAncestors(container) {
    let up = container.parentElement;
    for (let i = 0; i < 3 && up; i++) {
      try {
        if (up.querySelector && up.querySelector('.zA')) break;
        const cs = window.getComputedStyle(up);
        const bg = cs && cs.backgroundColor;
        if (bg && !isDarkColor(bg) && (isWhiteColor(bg) || isLightColor(bg) || isTransparent(bg))) {
          up.classList.add('gmail-dark-body-thread');
        }
      } catch (e) { /* 不影響內文 */ }
      up = up.parentElement;
    }
  }

  // 已開信容器本身改暗（v1.0.4 核心），外加回覆列、往上父層、白底子元素備援。
  function darkenThreadChrome() {
    try {
      // 每封已開信都處理，不只第一封：主旨 h2.hP 有幾封就處理幾封。
      const starts = [];
      document.querySelectorAll('h2.hP').forEach((h2) => starts.push(h2));
      if (starts.length === 0) {
        document.querySelectorAll('div.adn').forEach((adn) => starts.push(adn));
      }
      for (const start of starts) {
        const container = findThreadContainer(start);
        if (!container) continue;
        // A. 容器本身改暗：透明的主旨條、回覆列自然顯示成深底。
        container.classList.add('gmail-dark-body-thread');
        // B. 往上父層：白底可能在容器上面那層。
        darkenAncestors(container);
      }

      // C. 回覆列另外找：回覆／轉寄那排常在 .adn 外面，是同層的兄弟。
      // 用 .adB、.ajl 找，找不到就用「回覆／Reply」按鈕往上找 2 層。
      const replyZones = document.querySelectorAll('.adB, .ajl');
      replyZones.forEach((zone) => {
        zone.classList.add('gmail-dark-body-thread');
        if (zone.parentElement) zone.parentElement.classList.add('gmail-dark-body-thread');
      });
      if (replyZones.length === 0) {
        const buttons = document.querySelectorAll('button, [role="button"]');
        for (const btn of buttons) {
          const text = (btn.textContent || '').trim();
          if (text === '回覆' || text === '轉寄' || text === 'Reply' || text === 'Forward') {
            let el = btn.parentElement;
            for (let i = 0; i < 2 && el; i++) {
              el.classList.add('gmail-dark-body-thread');
              el = el.parentElement;
            }
          }
        }
      }

      // D. v1.0.3 的備援：容器裡計算後底色是純白的子元素也改暗。
      const h2 = document.querySelector('h2.hP');
      if (h2) {
        const container = findThreadContainer(h2);
        if (container) {
          const all = container.querySelectorAll('div, span, button, td, table, a');
          let count = 0;
          for (const node of all) {
            if (count > 500) break;
            if (!node.closest) continue;
            if (node.closest('.a3s')) continue;
            const tag = node.tagName && node.tagName.toLowerCase();
            if (tag === 'img' || tag === 'svg' || tag === 'video' || tag === 'canvas' || tag === 'picture') continue;
            const cs = window.getComputedStyle(node);
            if (cs && isWhiteColor(cs.backgroundColor)) {
              node.classList.add('gmail-dark-body-chrome');
              count++;
            }
          }
        }
      }
    } catch (e) { /* 找不到就維持原樣，不影響內文 */ }
  }

  function scanEmails() {
    const emails = document.querySelectorAll('.a3s');
    emails.forEach(checkAlreadyDark);
    darkenThreadChrome();
  }

  let scanTimer = null;
  const observer = new MutationObserver(() => {
    if (!enabled) return;
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(scanEmails, 400);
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
  setTimeout(scanEmails, 4000);
})();
