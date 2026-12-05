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
3. Make the white text softer by default, instead of pure white.
4. Open source it for free first. The money is not in selling this tiny extension itself — it is in the traffic and trust behind it: a video about how Muse helped solve a real eye problem, a chapter in a tuning manual, a link back to the channel and the books. Selling this extension alone would not even buy a bubble tea.

So Muse helped come up with the idea and wrote the code. This repository is that result.

## What it does

- Only runs on `mail.google.com`.
- Only changes what **you** see. It does not change the email itself, and it does not affect the sender or other recipients.
- When you open an email, the white background becomes black and black text becomes light text.
- Images and videos are inverted back, so photos do not turn into negatives.
- Emails that are already dark are detected and skipped, so a dark email is not flipped to white.
- The compose window is left alone — Gmail's built-in dark theme already handles it.

## Soft white, not pure white

Gmail's built-in dark theme uses pure white text. This extension defaults to **88% brightness — about `#d9d9d9`** — a softer white that is easier on the eyes.

You can change it in the extension popup:

- **100%** — original bright white, same as built-in
- **88%** — soft white (default)
- **80%** — even softer

The sender name and subject in the inbox list are also dimmed to `#d8d8d8`.

## Install

This is not on the Chrome Web Store yet. Install it as an unpacked extension:

1. Download this repository (Code → Download ZIP) and unzip it. Keep the folder — Chrome reads from it directly.
2. In Chrome, go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** (top left) and select the unzipped folder.
5. Go back to Gmail and refresh.

Full steps, including Edge / Brave, upgrading from v1.0 to v1.1, and turning on Gmail's built-in dark theme first: [docs/INSTALL.en.md](docs/INSTALL.en.md) / [docs/INSTALL.zh-Hant.md](docs/INSTALL.zh-Hant.md)

> First turn on Gmail's built-in dark theme, otherwise only the email body will be dark and the rest will still be white: Gmail → gear icon → Theme → View all → **Dark** → Save.

## Usage

Click the extension icon in Chrome, then:

- **Email body dark** — turn the whole thing on or off.
- **White text brightness** — 100% / 88% / 80%.
- **Don't invert images back** — leave this off in most cases. Turning it on makes white-background logos look brighter.

If one email looks wrong, turn the extension off for that email and turn it back on after. Some senders write unusual HTML, and inversion has limits.

## Limitations — stated honestly

1. Some tables, buttons and coloured sections still look odd. Every sender writes email HTML differently. Inversion cannot be perfect for all of them. Dark Reader has the same limit.
2. Detection of already-dark emails can misjudge. If an email looks wrong, toggle the extension off temporarily.
3. White-background logos can look brighter if you choose not to invert images back. The default (invert images back) is more natural for most emails.
4. Web only. It does not affect the Gmail app on phones. Android Gmail already does a partial inversion of email bodies.

## Alternatives — there are already similar tools

This is not the first tool to darken Gmail email bodies, and this README does not claim it is. If one of these fits you better, use it:

- **GPT Workspace** — A full suite for Docs / Sheets / Slides / Drive / Gmail. Its Full dark mode covers email bodies too. Around 200,000 users, 4.9 stars. Free, but bundled with AI features (ChatGPT / Claude / Gemini inside Gmail and Docs).
- **Dusk — Dark mode for Gmail** — Made specifically for Gmail, with six themes and three contrast levels.
- **Dark Mode for Gmail (Unofficial) by MaksForge** — Free, v0.0.2, open source at `maks-sredniawa/gmail-dark-mode`. Only Gmail. One drawback: you need to switch Gmail back to the Default theme for it to go fully dark.
- **Dark Reader** — A general dark mode extension, around 7 million users. It darkens every website, not just Gmail.

### How this extension is different

- **Smallest scope:** only Gmail, only the email body. No AI, no account, no extra features.
- **Open source:** you can read all the code. Nothing is sent anywhere.
- **Soft white by default:** white text defaults to 88% brightness, adjustable to 100% / 88% / 80%.
- **Works with Gmail's built-in dark theme:** turn Gmail's own Dark theme on first, and this extension only adds the email body on top.

If you want an all-in-one tool, GPT Workspace or Dark Reader may suit you better. If you want the smallest tool that does this one job, this is it.

## Sponsor

This extension is free and open source (MIT).

If it saves your eyes, you can sponsor me here:

**Buy me a bubble tea: https://github.com/sponsors/douglaskent**

GitHub Sponsors only — no other donation account is set up for this project.

## Files

- `manifest.json` — Extension settings, Manifest V3
- `content.js` — On/off logic and already-dark email detection
- `content.css` — Email body inversion styles
- `popup.html` / `popup.js` — The small toggle popup
- `docs/INSTALL.en.md` / `docs/INSTALL.zh-Hant.md` — Detailed install guides

## Changelog

See [CHANGELOG.md](CHANGELOG.md). Current version: **v1.1.0**.

## License

MIT — see [LICENSE](LICENSE).
