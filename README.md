# Gmail Email Body Dark Mode

[繁體中文版](README.zh-Hant.md) | [Install — English](docs/INSTALL.en.md) | [安裝說明 — 繁體中文](docs/INSTALL.zh-Hant.md)

A tiny Chrome extension that makes the **email body itself dark** in Gmail on the web.

Gmail's built-in dark theme only darkens the interface — the sidebar, the message list, the toolbar. The email you open is still a white page. This extension fills that one gap, and nothing else.

## Why I made this

I have trouble with light colours. After looking at dark mode for a while, a white background feels uncomfortable, and I need dark mode — it is a necessity, not just a preference.

Gmail on the web has a built-in dark theme, but it only darkens the interface. The email body stays white. Its white text is also too bright — pure white `#fff` hurts to look at for long.

I asked Muse, my AI assistant, what to do. Muse suggested:

1. Don't rewrite what already works — DocsAfterDark already solves Google Docs.
2. For Gmail, write a small extension that only darkens the email body.
3. Make the white text softer by default, instead of pure white. (Tried in v1.1.0, removed in v1.0.1 — see [CHANGELOG.md](CHANGELOG.md).)
4. Open source it for free first. The money is not in selling this tiny extension itself — it is in the traffic and trust behind it: a video about how Muse helped solve a real eye problem, a chapter in a tuning manual, a link back to the channel and the books. Selling this extension alone would not even buy a bubble tea.

So Muse helped come up with the idea and wrote the code. This repository is that result.

## What it does

- Only runs on `mail.google.com`.
- Only changes what **you** see. It does not change the email itself, and it does not affect the sender or other recipients.
- When you open an email, the white background becomes black and black text becomes light text.
- Images and videos are inverted back, so photos do not turn into negatives.
- Emails that are already dark are detected and skipped, so a dark email is not flipped to white.
- The compose window is left alone — Gmail's built-in dark theme already handles it.

## Before you install: turn on Gmail's built-in dark theme first

This extension only darkens the email body. The interface is left to Gmail's built-in dark theme.

1. Open Gmail on the web.
2. Click the gear icon (top right).
3. Next to Theme, click **View all**.
4. Click **Dark**.
5. Click **Save**, then refresh Gmail and check the sidebar and message list are dark.

When you open an email now, the body is still white — that is normal, and that is the gap this extension fills. Do not install before the built-in dark theme is on.

## Install

This is not on the Chrome Web Store yet. Install it as an unpacked extension. Easiest way — no GitHub knowledge needed:

1. Download [gmail-dark.zip](gmail-dark.zip) from this repository (click the file in the file list above, then **Download**). Unzip it.
2. In Chrome, go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** (top left) and select the unzipped folder.
5. Go back to Gmail and refresh.

You can also download the whole repository (Code → Download ZIP) and unzip that instead — the zip above is inside it too.

Full steps, including Edge / Brave, upgrading to v1.0.1, and turning on Gmail's built-in dark theme first: [docs/INSTALL.en.md](docs/INSTALL.en.md) / [docs/INSTALL.zh-Hant.md](docs/INSTALL.zh-Hant.md)

> First turn on Gmail's built-in dark theme, otherwise only the email body will be dark and the rest will still be white: Gmail → gear icon → Theme → View all → **Dark** → Save.

## Usage

Click the extension icon in Chrome, then:

- **Email body dark** — turn the whole thing on or off.
- No brightness control in v1.0.1 — v1.0 only darkens the body.
- **Don't invert images back** — leave this off in most cases. Turning it on makes white-background logos look brighter.

If one email looks wrong, turn the extension off for that email and turn it back on after. Some senders write unusual HTML, and inversion has limits.

## Limitations — stated honestly

1. Some tables, buttons and coloured sections still look odd. Every sender writes email HTML differently. Inversion cannot be perfect for all of them. Dark Reader has the same limit.
2. Detection of already-dark emails can misjudge. If an email looks wrong, toggle the extension off temporarily.
3. White-background logos can look brighter if you choose not to invert images back. The default (invert images back) is more natural for most emails.
4. Web only. It does not affect the Gmail app on phones. Android Gmail already does a partial inversion of email bodies.

## Known issue in v1.0.1 — help wanted

v1.0.1 has one small, known gap, and I am leaving it open for anyone who wants to take it over.

**What happens:** v1.0.1 only darkens the email body (`.a3s`). When you open an email, the body goes black, but the rest of the opened message does not:

- The header of the opened message — subject, sender, date — stays on a white background. The subject text is light grey on white, and is almost unreadable.
- The reply / forward bar at the bottom also stays white.

So the body is dark, but the white header and footer around it are still bright. For someone who needs dark mode, that white strip is the part that still hurts.

**What was already tried, and did not work:**

- v1.0.2 (test only, never submitted): darkened `div.ha` / `div.adn` in CSS. It darkened the sender row, but `div.ha` turned out to be only the narrow box around the subject text, not the full-width header strip. The result was worse — the subject looked like white text on a black highlight bar, on a white background.
- v1.0.3 (test only, never submitted): used JavaScript to find the smallest ancestor containing both `h2.hP` and `.adn`, then darkened any pure-white element inside that container. The header and the footer still did not go dark.

Both test versions are not in this repository. The submitted version is still v1.0.1.

**If you want to fix it:** the relevant files are `content.css` and `content.js`. The body rule is the `filter: invert(1)` rule on `.a3s`. The missing part is the opened-message chrome around it — the full-width subject strip and the reply bar — without touching the sidebar or the message list (an earlier attempt that darkened the whole page made the sidebar text unreadable, so that route is already ruled out). Gmail's short class names change, so a fix that depends on one class name alone is fragile. Pull requests are welcome.

No screenshots are included with this issue on purpose — the original screenshots contained personal email details.

## Alternatives — there are already similar tools

This is not the first tool to darken Gmail email bodies, and this README does not claim it is. If one of these fits you better, use it:

- **GPT Workspace** — A full suite for Docs / Sheets / Slides / Drive / Gmail. Its Full dark mode covers email bodies too. Around 200,000 users, 4.9 stars. Free, but bundled with AI features (ChatGPT / Claude / Gemini inside Gmail and Docs).
- **Dusk — Dark mode for Gmail** — Made specifically for Gmail, with six themes and three contrast levels.
- **Dark Mode for Gmail (Unofficial) by MaksForge** — Free, v0.0.2, open source at `maks-sredniawa/gmail-dark-mode`. Only Gmail. One drawback: you need to switch Gmail back to the Default theme for it to go fully dark.
- **Dark Reader** — A general dark mode extension, around 7 million users. It darkens every website, not just Gmail.

### How this extension is different

- **Smallest scope:** only Gmail, only the email body. No AI, no account, no extra features.
- **Open source:** you can read all the code. Nothing is sent anywhere.
- **Smallest scope, v1.0 behaviour:** only the email body is darkened. No brightness control in v1.0.1.
- **Works with Gmail's built-in dark theme:** turn Gmail's own Dark theme on first, and this extension only adds the email body on top. (v1.0.1, no brightness control.)

If you want an all-in-one tool, GPT Workspace or Dark Reader may suit you better. If you want the smallest tool that does this one job, this is it.

## Sponsor

This extension is free and open source (MIT).

If it saves your eyes, you can sponsor me here:

**Buy me a bubble tea: https://github.com/sponsors/douglaskent**

GitHub Sponsors only — no other donation account is set up for this project.

## Files

- `gmail-dark.zip` — Ready-to-install v1.0.1 package, the same file submitted to Microsoft (SHA256 `cdff2862cceeac069ec4890d4b1c5a4473d93269f2b671c8f701e28e29a1d0d3`, 7,378 bytes)
- `manifest.json` — Extension settings, Manifest V3
- `content.js` — On/off logic and already-dark email detection
- `content.css` — Email body inversion styles
- `popup.html` / `popup.js` — The small toggle popup
- `docs/INSTALL.en.md` / `docs/INSTALL.zh-Hant.md` — Detailed install guides

## Changelog

See [CHANGELOG.md](CHANGELOG.md). Current version: **v1.0.1**.

## License

MIT — see [LICENSE](LICENSE).
