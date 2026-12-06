# Install — Gmail Email Body Dark Mode

[繁體中文版](INSTALL.zh-Hant.md)

This extension is not on the Chrome Web Store yet. Install it as an unpacked extension. It takes about 1 minute.

## Before you start

Turn on Gmail's built-in dark theme first. Otherwise only the email body will be dark and the rest of Gmail will still be white:

1. Open Gmail.
2. Click the **gear icon** at the top right.
3. Next to **Theme**, click **View all**.
4. Choose the black **Dark** tile.
5. Click **Save**.

## Chrome

1. Download [gmail-dark-body-v1.0.4.zip](../gmail-dark-body-v1.0.4.zip) from the repository, then unzip it. Do not download the whole repository for now — it is missing the icons folder.
2. Keep the unzipped folder somewhere you will not delete or move. Chrome reads the extension directly from that folder.
3. In Chrome, type `chrome://extensions` in the address bar and press Enter.
4. Turn on **Developer mode** at the top right.
5. Click **Load unpacked** at the top left.
6. Select the unzipped folder (the one containing `manifest.json`).
7. Go back to Gmail and refresh the page. Open any email — the body should now be dark.

Click the extension icon in the Chrome toolbar to turn it on or off, or to choose **Don't invert images back** (leave this off in most cases). v1.0.4 has no brightness control.

## Edge / Brave (Chromium browsers)

The steps are the same, only the address changes:

- Edge: go to `edge://extensions`, turn on Developer mode, then **Load unpacked**.
- Brave: go to `brave://extensions`, turn on Developer mode, then **Load unpacked**.

## Upgrading to v1.0.4

If you already installed an older version, remove it first — otherwise Chrome may keep loading the old version:

1. Go to `chrome://extensions`.
2. Find **Gmail Email Body Dark Mode** and click **Remove**.
3. Follow the Chrome steps above to load the new v1.0.4 folder.

## Uninstall

Go to `chrome://extensions`, find the extension, and click **Remove**. Nothing is left behind in Gmail.

## Troubleshooting

- **Nothing changed after install:** refresh Gmail (F5). Gmail loads emails dynamically; a refresh is needed the first time.
- **The interface is still white:** you skipped the first step. Turn on Gmail's built-in Dark theme (see above).
- **One email looks wrong:** click the extension icon and turn **Email body dark** off, read the email, then turn it back on. Some senders write unusual HTML.
- **Images look like negatives:** make sure **Don't invert images back** is off in the popup. That is the default.
- **Chrome says the extension is disabled after a restart:** unpacked extensions need Developer mode to stay on. Turn it back on at `chrome://extensions`.
