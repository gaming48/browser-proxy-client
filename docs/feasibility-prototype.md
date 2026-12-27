# Companion-free feasibility prototype

**Status:** Planning  
**Scope:** Chrome traffic only; no Native Companion; no changes to Windows networking.

## Objective

Determine whether a real supported transport can carry Chrome browser traffic from inside the supported extension environment, or whether a browser-compatible remote proxy endpoint is required.

## Experiments

1. Create a minimal Manifest V3 extension and verify the supported Chrome proxy configuration APIs.
2. Identify candidate transport engines and inspect their actual networking requirements (TCP, UDP, DNS, TLS, WebSocket, and long-running process needs).
3. Reject candidates that only parse configuration or compile to WebAssembly but cannot establish the required network connections in Chrome.
4. If a candidate appears viable, build a small end-to-end proof using a test node and test credentials only.
5. Measure browser egress and verify a separate application on the same Windows machine keeps its normal route.
6. Verify disconnect restores the previous Chrome proxy settings and proxy failure cannot silently leak traffic directly.

## Acceptance criteria

A candidate passes only if all of these are demonstrated:

- A real test node is reached through a supported transport.
- Chrome traffic uses that node and an external-IP check confirms the expected egress.
- Other Windows applications retain their normal network route.
- Disconnect restores the prior Chrome proxy configuration.
- Failure behavior is explicit and does not silently fall back to direct access.
- No credentials appear in logs, commits, diagnostics, or UI errors.

## Out of scope

- Native Companion installation or modification.
- Windows VPN, system proxy, DNS, or route-table changes.
- Changes to remote service settings, nodes, or user accounts.
- Production gateway deployment or hosting without a separate explicit decision.

## Decision gate

Do not build a full connection UI or advertise a working companion-free VPN until one candidate passes every acceptance criterion. If no candidate can use Chrome's permitted networking interfaces, document the blocker and compare alternatives before proceeding.
