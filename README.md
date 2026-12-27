# Mikan Browser VPN

A Chrome-only VPN client for Mikan subscriptions.

## Product goal

Route traffic from the Chrome browser through a selected Mikan node while leaving Windows networking and all other applications unchanged.

## Important architecture constraint

Chrome's proxy API configures an HTTP(S) or SOCKS proxy endpoint; it does not implement Mikan transport protocols such as VLESS, VMess, Trojan, Hysteria2, or TUIC. A subscription parser alone is therefore not a working VPN client.

The project will not claim companion-free operation until a browser-compatible transport engine and its networking constraints have been proven with a working prototype.

## Development principles

- Keep the existing `mikan-browser-client` repository untouched.
- Do not change Mikan server settings, nodes, subscriptions, or user data.
- Do not change Windows VPN settings, system proxy settings, or route tables.
- Never commit subscription URLs, access tokens, UUIDs, passwords, or other credentials.
- Validate browser-only routing and verify the browser's external IP before calling a connection successful.
- Prefer small, testable milestones over a large rewrite.

## Initial milestones

1. **Feasibility prototype:** determine whether a supported transport engine can run in a Chrome extension environment and identify the required browser APIs or external infrastructure.
2. **Subscription handling:** safely fetch and parse supported Mikan subscription formats without exposing secrets in logs or UI.
3. **Browser routing:** implement Chrome-only proxy routing with explicit connect/disconnect and fail-safe cleanup.
4. **Reliability and security:** test reconnects, proxy failures, permissions, credential handling, and privacy.
5. **Store readiness:** document permissions, data use, and Chrome Web Store requirements.

## Current status

Scaffold only. No VPN engine or working connection is implemented yet.
