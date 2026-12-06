# Gmail Email Body Dark Mode

> **Status:** v1.0.4 is currently under review by Microsoft Defender (Submission ID `80836afc-78ce-4f68-97cb-670aa77fd6da`). Awaiting verification.

[繁體中文版](README.zh-Hant.md) | [Install — English](docs/INSTALL.en.md) | [安裝說明 — 繁體中文](docs/INSTALL.zh-Hant.md)

A small Chrome extension. It does one thing: it makes the email body dark in Gmail on the web.

Google Docs already has DocsAfterDark. Gmail already has a built-in dark theme. The email body was the missing piece — this extension fills it.

Gmail's built-in dark theme darkens the sidebar, the message list, the toolbar. Then you open an email and the whole page is white again. That is the gap this extension closes, and it closes nothing else.

## Why I made this

Light colours hurt my eyes. After a while on dark mode, a white background is uncomfortable to look at. I need dark mode. It is not a preference.

Gmail on the web has a built-in dark theme, but it only darkens the interface. The email body stays white. The white text in it is pure white, `#fff`, and that is too bright to look at for long.

I asked Muse, my AI assistant, what to do. The answer was: do not rewrite what already works. DocsAfterDark already solves Google Docs. For Gmail, write a small extension that only darkens the email body. Make the white text softer by default, instead of pure white — that part was tried in v1.1.0 and removed in v1.0.1, see [CHANGELOG.md](CHANGELOG.md). And open source it for free first. The money is not in selling this tiny extension. It is in the traffic and the trust behind it: a video about how Muse helped solve a real eye problem, a chapter in a tuning manual, a link back to the channel and the books. Selling this extension on its own would not even buy a bubble tea.

So Muse helped with the idea and wrote the code. This repository is what came out of that.

## What it does

- It only runs on `mail.google.com`.
- It only changes what you see. The email itself does not change, and neither the sender nor the other recipients are affected.
- Open an email and the white background turns black, black text turns light.
- The header of the opened message — subject, sender, date — and the reply / forward bar at the bottom go dark too.
- Images and videos are inverted back, so photos do not turn into negatives.
- Emails that are already dark are detected and skipped, so a dark email is not flipped to white.
- The compose window is left alone. Gmail's built-in dark theme already handles it.

## Before you install: turn on Gmail's built-in dark theme first

This extension only darkens the email body. The interface is Gmail's built-in dark theme's job.

1. Open Gmail on the web.
2. Click the gear icon, top right.
3. Next to Theme, click **View all**.
4. Click **Dark**.
5. Click **Save**, then refresh Gmail and check the sidebar and the message list are dark.

Open an email now and the body is still white. That is normal. That is the gap this extension fills. Do not install before the built-in dark theme is on.

## Install

This is not on the Chrome Web Store yet. Install it as an unpacked extension. Easiest way, no GitHub knowledge needed:

1. Download [gmail-dark-body-v1.0.4.zip](gmail-dark-body-v1.0.4.zip) from this repository. Click the file in the file list above, then **Download**. Unzip it.
2. In Chrome, go to `chrome://extensions`.
3. Turn on **Developer mode**, top right.
4. Click **Load unpacked**, top left, and select the unzipped folder.
5. Go back to Gmail and refresh.

You can also download the whole repository — Code, then Download ZIP — and unzip that instead. The zip above is inside it too.

Full steps, including Edge / Brave, upgrading to v1.0.4, and turning on Gmail's built-in dark theme first: [docs/INSTALL.en.md](docs/INSTALL.en.md) / [docs/INSTALL.zh-Hant.md](docs/INSTALL.zh-Hant.md)

> First turn on Gmail's built-in dark theme, otherwise only the email body will be dark and the rest will still be white: Gmail, gear icon, Theme, View all, **Dark**, Save.

## Usage

Click the extension icon in Chrome, then:

- **Email body dark** — this turns the whole thing on or off.
- There is no brightness control in v1.0.4. v1.0 only darkens the body.
- **Don't invert images back** — leave this off in most cases. Turn it on and white-background logos look brighter.

If one email looks wrong, turn the extension off for that email and turn it back on after. Some senders write unusual HTML, and inversion has limits.

## Limitations — stated honestly

1. Some tables, buttons and coloured sections still look odd. Every sender writes email HTML differently. Inversion cannot be perfect for all of them. Dark Reader has the same limit.
2. Detection of already-dark emails can misjudge. If an email looks wrong, toggle the extension off temporarily.
3. White-background logos can look brighter if you choose not to invert images back. The default, invert images back, is more natural for most emails.
4. Web only. It does not affect the Gmail app on phones. Android Gmail already does a partial inversion of email bodies.

## Known issue in v1.0.4 — help wanted

v1.0.4 fixed the white header and footer, but some text in them is still too faint. I am leaving that open for anyone who wants to take it over.

The opened message header and the reply / forward bar are dark now. A few pieces of text in them are faint:

- The **Reply** and **Forward** button labels at the bottom.
- The small **"To me"** line under the sender, and the date line.

Here is what was already tried:

- v1.0.2, test only, never submitted: darkened `div.ha` / `div.adn` in CSS. It darkened the sender row, but `div.ha` turned out to be only the narrow box around the subject text, not the full-width header strip. The result was worse. The subject looked like white text on a black highlight bar, on a white background.
- v1.0.3, test only, never submitted: used JavaScript to find the smallest ancestor containing both `h2.hP` and `.adn`, then darkened any pure-white element inside that container. The header and the footer still did not go dark.
- v1.0.4, submitted to Microsoft, Submission ID `80836afc-78ce-4f68-97cb-670aa77fd6da`: darkened the whole opened-message container itself, `#202124`, so the transparent header and footer show dark. That worked. The header and footer are dark now.
- v1.0.5, test only, never submitted: changed the header text from `#d8d8d8` to pure white, set the reply buttons to `opacity: 1`, and added `brightness(1.15)` to the body inversion. It made no visible difference to Reply, Forward or "To me". Those colours are not controlled by the classes or `button` elements that were changed, so that route did not land.

If you want to fix it, the files are `content.css` and `content.js`. The faint text sits in the opened-message header and reply bar, outside `.a3s`. A fix needs to find what actually controls the colour and opacity of those three pieces — Reply, Forward, "To me". Guessing class names did not work. Pull requests are welcome.

No screenshots are included with this issue on purpose. The original screenshots contained personal email details.

## Alternatives — there are already similar tools

This is not the first tool to darken Gmail email bodies, and this README does not claim it is. If one of these fits you better, use it:

- **GPT Workspace** — A full suite for Docs / Sheets / Slides / Drive / Gmail. Its Full dark mode covers email bodies too. Around 200,000 users, 4.9 stars. Free, but bundled with AI features, ChatGPT / Claude / Gemini inside Gmail and Docs.
- **Dusk — Dark mode for Gmail** — Made specifically for Gmail, with six themes and three contrast levels.
- **Dark Mode for Gmail (Unofficial) by MaksForge** — Free, v0.0.2, open source at `maks-sredniawa/gmail-dark-mode`. Only Gmail. One drawback: you need to switch Gmail back to the Default theme for it to go fully dark.
- **Dark Reader** — A general dark mode extension, around 7 million users. It darkens every website, not just Gmail.

How this one is different: it is the smallest tool for this one job. Only Gmail, only the email body, plus the opened-message header and reply bar in v1.0.4. No AI, no account, no extra features. Open source, you can read all the code, and nothing is sent anywhere. No brightness control in v1.0.4. Turn Gmail's own Dark theme on first, and this extension only adds the email body on top.

If you want an all-in-one tool, GPT Workspace or Dark Reader may suit you better. If you want the smallest tool that does this one job, this is it.

## Sponsor

This extension is free and open source (MIT).

If it saves your eyes, you can sponsor me here:

**Buy me a bubble tea: https://github.com/sponsors/douglaskent**

GitHub Sponsors only. No other donation account is set up for this project.

## Files

- `gmail-dark-body-v1.0.4.zip` — Ready-to-install v1.0.4 package, the same file submitted to Microsoft (SHA256 `a4911b151a7c2a68ebbf85e3f2f37b5b6dc549d7fc5631e4acd3aa0dc26910d0`, 10,814 bytes; Submission ID `80836afc-78ce-4f68-97cb-670aa77fd6da`, Submitted Dec 5, 2026)
- `manifest.json` — Extension settings, Manifest V3
- `content.js` — On/off logic, already-dark email detection, and opened-message container darkening
- `content.css` — Email body inversion styles and opened-message header / reply bar styles
- `popup.html` / `popup.js` — The small toggle popup
- `docs/INSTALL.en.md` / `docs/INSTALL.zh-Hant.md` — Detailed install guides

## Changelog

See [CHANGELOG.md](CHANGELOG.md). Current version: **v1.0.4**.

## License

MIT — see [LICENSE](LICENSE).
