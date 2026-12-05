# Changelog

> Current version: **v1.0.4** (2026-12-05). The version number looks backwards on purpose: v1.1.0 and v1.2.0 came before it, but both were abandoned and reverted to v1.0 behaviour. v1.0.4 is the latest, even though its number is lower. Entries below are newest first.

## v1.0.4 — 2026-12-05

- Darkens the whole opened-message container itself (`#202124`), so the transparent header (subject, sender, date) and reply / forward bar show dark. v1.0.2 and v1.0.3 tried to darken white sub-elements only and did not work.
- Stops at the message list (`.zA`): sidebar and message list are not touched.
- Submitted to Microsoft Defender, Submission ID `80836afc-78ce-4f68-97cb-670aa77fd6da`, Submitted Dec 5, 2026.
- Remaining known issue: Reply / Forward button labels and the "To me" line are still faint. v1.0.5 tried brightening them and made no visible difference; left open for contributors.

### v1.0.4 — 2026-12-05（繁體中文）

- 把整封已開信的容器本身改暗成 `#202124`，透明的主旨條、回覆列自然顯示成深底。v1.0.2、v1.0.3 只改白底子元素，沒用。
- 碰到信件列表就停，不碰側邊欄、列表。
- 已送微軟審查，Submission ID `80836afc-78ce-4f68-97cb-670aa77fd6da`，2026-12-05 送出。
- 還剩已知小問題：回覆、轉寄、「寄給 我」那幾個字還是太淡。v1.0.5 試著調亮沒差，留給別人接手。

## v1.0.1 — 2026-12-05

- v1.0 + icon (dark grey background, white envelope, small yellow moon, 16 / 32 / 48 / 128px).
- Reverted to v1.0 behaviour: only darkens the email body, interface is left to Gmail's built-in dark theme. Turn on Gmail's built-in Dark theme first.
- Removed v1.1 brightness control and v1.2 whole-page UI darkening: v1.2 left the left sidebar text black on a dark background, and flickered light/dark after switching back to Default.
- Zip now contains files only, no top-level folder.

### v1.0.1 — 2026-12-05（繁體中文）

- v1.0＋圖示（深灰底、白信封、右上角黃色小月亮，16 / 32 / 48 / 128px）。
- 改回 v1.0 的做法：只暗信件內文，介面交給 Gmail 內建深色，請先開內建 Dark。
- 拿掉 v1.1 的亮度調整跟 v1.2 的整頁介面變暗：v1.2 會讓左邊側邊欄黑字在暗底上看不到，改回預設後還一下淺一下暗。
- zip 改成只包檔案，不包資料夾。

## v1.2.0 — 2026-12-05

- No longer requires Gmail's built-in dark theme to be turned on first.
- Auto-detects whether Gmail's built-in dark theme is on:
  - If on: only darkens the email body, leaves the interface alone (same as v1.1.0).
  - If off: also darkens the whole Gmail interface — background `#202124`, text `#d8d8d8`, search bar and compose box `#2d2d2d` — so you no longer get light-grey text on a white background.
- Popup now shows the detection result: "Built-in dark on, only email body darkened" or "Built-in dark off, whole page darkened".
- Email body, brightness control (100% / 88% / 80%), and already-dark email detection are unchanged from v1.1.0.

### v1.2.0 — 2026-12-05（繁體中文）

- 不用先開 Gmail 內建深色也能全暗。
- 會自動偵測內建深色有沒有開：
  - 有開：只暗信件內文，介面不動（跟 v1.1.0 一樣）。
  - 沒開：整頁介面也一起變暗，背景 `#202124`、文字 `#d8d8d8`、搜尋列跟寫信框 `#2d2d2d`，不會再出現白底淺灰字。
- 小視窗會顯示偵測結果：「內建深色已開，只暗信件內文」或「內建深色未開，整頁一起暗」。
- 信件內文、亮度調整（100% / 88% / 80%）、深底信自動跳過，跟 v1.1.0 一樣沒變。

## v1.1.0 — 2026-12-05

- White text is no longer pure white. Default brightness is **88% (about `#d9d9d9`)**, a softer white that is easier on the eyes.
- Brightness is adjustable in the popup: **100% / 88% / 80%**.
- Inbox sender names and subjects are also dimmed to `#d8d8d8`.
- Images are compensated for the brightness change so they do not get darker with the text.

### v1.1.0 — 2026-12-05（繁體中文）

- 白字不再是純白，預設亮度 **88%（約 `#d9d9d9`）**，柔和白，比較不刺眼。
- 白字亮度可以在小視窗調整：**100% / 88% / 80%**。
- 收件匣的寄件人、主旨也調成 `#d8d8d8`。
- 圖片亮度有反向補償，才不會跟著文字一起變暗。

## v1.0.0 — 2026-12-05

- First version.
- Darkens the Gmail email body on the web: white background becomes black, black text becomes light text.
- Images and videos are inverted back so photos do not turn into negatives.
- Already-dark emails are detected and skipped.
- Popup toggle to turn the whole extension on or off, and an option not to invert images back.
- Only changes what you see. It does not change the email itself.

### v1.0.0 — 2026-12-05（繁體中文）

- 第一版。
- 讓 Gmail 網頁版信件內文變暗：白底變黑底、黑字變白字。
- 圖片、影片再反轉回來，照片不會變負片。
- 已經是深底的信會自動跳過不反轉。
- 小視窗可以開關整支、也可以選圖片不要反轉回來。
- 只改你看到的畫面，不改信件本身。
