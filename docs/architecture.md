# Architecture decision record: companion-free Chrome client

**Status:** Proposed; feasibility not yet proven  
**Date:** 2026-12-27

## Context

The product must proxy Chrome traffic only. It must not alter Windows VPN configuration, the system proxy, IP routes, DNS settings for the operating system, or traffic from other applications.

The existing client uses a Native Companion to run a local proxy engine. Removing that process removes the component that currently provides the local HTTP/SOCKS endpoint.

## Constraints

- The Chrome `chrome.proxy` API selects a proxy endpoint; it is not a general-purpose TCP/UDP tunnel API.
- Extension JavaScript and WebAssembly execute within browser sandbox and lifecycle constraints.
- Browser networking APIs do not automatically provide arbitrary raw TCP/UDP sockets to an extension.
- A protocol implementation that parses subscription links is not equivalent to an engine capable of carrying traffic.
- Any proposed engine must be evaluated against Chrome extension service-worker lifecycle, networking APIs, WebAssembly support, UDP requirements, DNS behavior, and Chrome Web Store policy.

## Candidate approaches

### A. Remote HTTP/SOCKS endpoint

Use this only if Mikan explicitly provides a compatible endpoint with supported authentication and access semantics. Do not assume that a VLESS/VMess/Trojan subscription URI is such an endpoint.

### B. Embedded browser-compatible engine

Investigate whether a maintained engine can be compiled to WebAssembly and operate within the extension's permitted networking interfaces. A prototype must prove actual end-to-end browser traffic, not merely parse configuration or validate a config file.

### C. Browser-accessible gateway

A separately operated gateway could accept browser-compatible proxy traffic and connect onward to Mikan nodes. This introduces server infrastructure, authentication, availability, bandwidth, and security responsibilities. Do not implement or deploy it without an explicit product decision.

## Prototype acceptance criteria

A prototype is acceptable only when all of the following are demonstrated:

1. A real Mikan test node can be reached using a supported transport.
2. Chrome traffic reaches the node through the prototype.
3. A browser-side external-IP check reports the expected egress address.
4. A separate application on the same Windows machine retains its normal network route.
5. Disconnect restores Chrome's prior proxy configuration.
6. Failure of the proxy does not silently fall back to an unintended direct connection.
7. No subscription credentials appear in logs, diagnostics, commits, or UI error messages.

## Decision gate

Do not build the full UI or claim companion-free support until one candidate passes the prototype acceptance criteria. If none does, retain the Companion architecture or reconsider a managed gateway with the user's explicit approval.
