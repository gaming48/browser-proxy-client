# Browser-only protocol engine feasibility

## Decision summary

A Manifest V3 Chrome extension can provide the user interface and configure Chrome's own proxy setting. It does not expose a general-purpose TCP/UDP socket API to extension code, so compiling a native proxy engine to WebAssembly does not by itself make that engine able to dial arbitrary VLESS, Hysteria2, or TUIC servers.

**Current decision: do not integrate sing-box WASM as if it were a viable transport.** Keep it as an unproven research candidate only. First require a demonstrated browser-compatible network transport for each required protocol.

## Evidence

- Chrome's `chrome.proxy` API configures Chrome proxy behavior; it is not a protocol engine and does not implement VLESS, Hysteria2, or TUIC: [Chrome proxy API](https://developer.chrome.com/docs/extensions/reference/api/proxy).
- Manifest V3 extension service workers are event-driven and can be terminated when idle. Persistent background execution cannot be assumed: [Service worker lifecycle](https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle/).
- Chrome's `webRequest` API can observe a WebSocket handshake, but not the messages of an established WebSocket connection. Its WebTransport support also does not allow the extension to inspect or intervene in the established session: [webRequest API](https://developer.chrome.com/docs/extensions/reference/api/webRequest).
- Chrome's TCP and UDP socket references are documented under the legacy Chrome Apps platform APIs, not as general Manifest V3 extension APIs: [Chrome Apps TCP sockets](https://developer.chrome.com/docs/apps/reference/sockets/tcp), [Chrome Apps UDP sockets](https://developer.chrome.com/docs/apps/reference/sockets/udp).
- sing-box documents VLESS as a TCP-capable inbound and Hysteria2/TUIC as non-injectable inbounds. This describes sing-box's own supported networking environments; it does not establish browser/WASM transport compatibility: [sing-box inbound types](https://sing-box.sagernet.org/en/docs/configuration/inbound/).
- Chrome extensions can use WebAssembly when the extension CSP permits it. WASM execution support does not grant raw network sockets: [WebAssembly extension CSP background](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_Security_Policy#webassembly).

## Impact on the supplied subscription protocols

| Protocol | Server transport | Browser-only assessment |
|---|---|---|
| VLESS XHTTP + REALITY | TCP / custom XHTTP + REALITY | Not directly usable through Chrome's proxy API. A browser-compatible implementation would need to be proven, including transport framing and REALITY-compatible TLS behavior. |
| VLESS Vision + REALITY | TCP / REALITY | Not directly usable through Chrome's proxy API. Requires a compatible VLESS/REALITY client transport, not just WASM compilation. |
| Hysteria2 | UDP / QUIC | No general UDP socket API is available to a normal MV3 extension. |
| TUIC v5 | UDP / QUIC | No general UDP socket API is available to a normal MV3 extension. |

## Non-negotiable product constraints

- Route Chrome traffic only.
- Do not install or require Native Messaging / a native companion.
- Do not change Windows VPN, system proxy, DNS, routes, or other applications' network settings.
- Do not change the existing Mikan server, nodes, accounts, or subscriptions.
- Do not claim VPN connectivity until real end-to-end traffic tests pass.

## Next engineering gate

Before implementing a protocol engine, prove one complete browser-only path in a disposable prototype:

1. A supported browser networking primitive can reach the required server transport.
2. The protocol handshake succeeds using test credentials kept out of the repository.
3. A local-in-extension HTTP proxy endpoint can be exposed to Chrome without native code or system-wide settings.
4. A test page's traffic is demonstrably routed through the remote endpoint, while a non-Chrome application remains unaffected.
5. Disconnect, service-worker suspension/restart, DNS behavior, and failure handling are tested.

If any required transport cannot pass these gates using documented extension capabilities, stop the extension-only implementation rather than silently introducing a companion or changing Windows networking. Reassess only with the user's explicit approval of a different architecture.
