# Gmail 信件內文深色

[English](README.md) | [安裝說明 — 繁體中文](docs/INSTALL.zh-Hant.md) | [Install — English](docs/INSTALL.en.md)

一支很小的 Chrome 擴充功能，只做一件事：讓 Gmail 網頁版的**信件內文也變暗**。

Gmail 內建的深色主題只暗介面——側邊欄、信件列表、工具列。點開一封信，內文還是一整頁白色。這支擴充功能就是補這一塊，其他什麼都不做。

## 為什麼做這支

我現在看淺色會眼睛不舒服，一定要看深色，深色模式是必需，不只是偏好。

Gmail 網頁版內建深色只暗介面，信件內文還是白的。而且內建的白字太亮，是純白 `#fff`，看久很刺眼。

我問 Muse（我的 AI 助理）怎麼辦，Muse 出的主意是：

1. 已經有解的不要重寫——DocsAfterDark 已經解決 Google Docs 了。
2. Gmail 就寫一支小擴充功能，只讓信件內文變暗。
3. 白字不要用純白，預設調成柔和白。
4. 先開源、免費。賺錢不要靠賣這支擴充功能本身，要靠它背後的流量：拍一集 Muse 幫我解決自己眼睛問題的影片、寫進調校手冊當例子、連回頻道跟書，那個流量跟信任才是錢。單賣這支，大概連一杯珍奶都賺不到。

所以這支是 Muse 幫我出主意、幫我寫程式做出來的。這個 repo 就是成果。

## 功能

- 只在 `mail.google.com` 作用。
- 只改你看到的畫面，不改信件本身，不影響寄件人跟其他收件人。
- 打開信的時候，白底變黑底、黑字變白字。
- 圖片、影片再反轉回來，照片才不會變負片。
- 已經是深底的信會自動偵測跳過，不會被翻成白色。
- 寫信框不動，因為 Gmail 內建深色已經把寫信框變暗了，再反轉會變回白色。

## 柔和白，不是純白

Gmail 內建深色用的是純白字。這支預設是 **亮度 88%，約 `#d9d9d9`** 的柔和白，比較不刺眼。

在擴充功能的小視窗可以調：

- **100%**——原亮白，跟內建一樣亮
- **88%**——柔和白（預設）
- **80%**——更柔和

收件匣列表的寄件人、主旨也一起調成 `#d8d8d8`。

## 安裝

還沒上架 Chrome 線上應用程式商店，要用「載入未封裝項目」的方式裝：

1. 下載這個 repo（Code → Download ZIP），解壓縮，資料夾放著不要刪，Chrome 是直接讀那個資料夾的。
2. Chrome 網址列打 `chrome://extensions`。
3. 右上角打開「開發人員模式」。
4. 左上角點「載入未封裝項目」，選剛解壓縮的資料夾。
5. 回 Gmail 按重新整理，就生效了。

完整步驟，含 Edge / Brave、v1.0 升級到 v1.1 要先移除舊版、先開 Gmail 內建深色主題：[docs/INSTALL.zh-Hant.md](docs/INSTALL.zh-Hant.md) / [docs/INSTALL.en.md](docs/INSTALL.en.md)

> 先開 Gmail 內建深色，不然只有內文暗、介面還是白的，看起來會很怪：Gmail 右上角齒輪 > 主題旁邊「查看全部」> 選黑色的 Dark > 儲存。

## 用法

點 Chrome 右上角的擴充功能圖示：

- **信件內文變暗**——整支開關。
- **白字亮度**——100% / 88% / 80%。
- **圖片不要反轉回來**——大部分情況不要打勾。打勾後白底 Logo 會比較亮。

如果某封信顏色怪怪的，先把開關關掉，看完再打開。有些公司的信 HTML 寫法比較特別，反轉本來就有極限。

## 限制，老實先講

1. 有些信的表格、按鈕顏色還是會怪怪的，因為每家公司做的信 HTML 寫法都不一樣，這是反轉法天生的限制，Dark Reader 也一樣。
2. 已經是深色的信，自動偵測有時會誤判。如果某封信看起來怪，先用小視窗暫時關掉。
3. 圖片有白底 Logo 時，選「圖片不要反轉回來」會讓 Logo 更亮，預設不打勾比較自然。
4. 只做 Gmail 網頁版，不做手機 App。手機版 Gmail Android 本身就會半反轉內文。

## 市面上已有的做法——誠實寫清楚

市面上已經有類似的工具，這支只是其中一個選擇。如果下面哪一個更適合你，就用那一個：

- **GPT Workspace**——Docs / Sheets / Slides / Drive / Gmail 全套，Full dark 含信件內文，約 20 萬用戶，4.9 星。免費，但綁 AI 功能（Gmail 跟 Docs 裡面直接用 ChatGPT / Claude / Gemini）。
- **Dusk — Dark mode for Gmail**——專門做 Gmail，有六種主題、三種對比。
- **Dark Mode for Gmail (Unofficial) by MaksForge**——免費，v0.0.2，開源在 `maks-sredniawa/gmail-dark-mode`，只做 Gmail。缺點是要把 Gmail 切回 Default 主題才能全暗。
- **Dark Reader**——通用型，約 700 萬用戶，什麼網站都暗，不只 Gmail。

### 我們這支的差別

- **範圍最小：**只做 Gmail、只做信件內文。不綁 AI、不用帳號、沒有多餘功能。
- **開源：**程式碼全部看得到，什麼資料都沒有送出去。
- **白字預設 88% 柔和白，可調亮度：**100% / 88% / 80% 可以選。
- **跟 Gmail 內建深色主題一起用也行：**先開 Gmail 自己的 Dark 主題，這支只在上面補內文那一塊。

想要一套全包的工具，GPT Workspace 或 Dark Reader 可能更適合你。只想要最小、只做這一件事的工具，就是這支。

## 贊助

這支免費、開源（MIT）。

如果它幫你的眼睛省了一點力，可以在這裡贊助我：

**請我喝一杯珍奶：https://github.com/sponsors/douglaskent**

只有 GitHub Sponsors，沒有另外開 Buy Me a Coffee 或其他捐贈帳號。

## 檔案清單

- `manifest.json`：擴充功能設定，Manifest V3
- `content.js`：開關邏輯＋深底信偵測
- `content.css`：內文反轉的樣式
- `popup.html` / `popup.js`：右上角小開關
- `docs/INSTALL.zh-Hant.md` / `docs/INSTALL.en.md`：詳細安裝說明

## 更新紀錄

見 [CHANGELOG.md](CHANGELOG.md)。現行版本：**v1.1.0**。

## 授權

MIT，見 [LICENSE](LICENSE)。
