# Browser Proxy Client

A Chrome-only proxy client designed to work with subscription formats used by Mikan-compatible services.

## Product goal

Route Chrome browser traffic through a selected remote node while leaving Windows networking and all other applications unchanged. The product is intended to work without a Native Companion, but this has not yet been technically proven.

## Architecture constraints

Chrome's proxy API selects an HTTP(S) or SOCKS proxy endpoint. It does not implement transports such as VLESS, VMess, Trojan, Hysteria2, or TUIC. Parsing a subscription is not the same as carrying network traffic.

We will not claim companion-free VPN support until a working prototype proves end-to-end traffic through a supported transport.

## Safety and development principles

- Keep the legacy `mikan-browser-client` repository untouched.
- Do not change remote service settings, nodes, subscriptions, or user data.
- Do not change Windows VPN settings, system proxy settings, DNS settings, or route tables.
- Never commit subscription URLs, access tokens, UUIDs, passwords, or other credentials.
- Do not log secrets or include them in diagnostic output.
- Verify browser egress and confirm other applications retain their normal network path.
- Restore Chrome's previous proxy configuration on disconnect and handle failures safely.
- Build in small, testable milestones.

## Milestones

1. **Feasibility prototype:** prove whether a browser-compatible transport can operate within Chrome extension constraints.
2. **Subscription handling:** safely retrieve and parse supported subscription formats.
3. **Browser-only routing:** implement explicit connect/disconnect and fail-safe cleanup.
4. **Reliability and security:** test failures, reconnects, credential handling, permissions, and privacy.
5. **Store readiness:** document permissions, data use, and Chrome Web Store requirements.

## Current status

Project foundation and feasibility planning. No transport engine or working VPN connection is implemented yet.
