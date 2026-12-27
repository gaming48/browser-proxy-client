# Browser Proxy Client extension

Minimal Chrome Manifest V3 scaffold.

## Load in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Choose this `extension` directory (the directory containing `manifest.json`).
5. Open the extension popup and check that it reports **Chrome proxy API is available**.

## Current behavior

- Checks whether the Chrome proxy API is exposed to the extension.
- Does not set, modify, or clear Chrome proxy settings.
- Does not connect to a remote node.
- Does not implement a VPN transport yet.

This is a diagnostic scaffold, not a working VPN client.
