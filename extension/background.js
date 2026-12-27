// Browser Proxy Client — Manifest V3 service worker.
// This prototype deliberately does not change Chrome proxy settings.

chrome.runtime.onInstalled.addListener(() => {
  console.info("Browser Proxy Client installed.");
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "CHECK_PROXY_API") {
    const available = Boolean(
      chrome.proxy &&
      chrome.proxy.settings &&
      typeof chrome.proxy.settings.get === "function"
    );

    sendResponse({
      ok: true,
      proxyApiAvailable: available
    });
    return false;
  }

  return false;
});
