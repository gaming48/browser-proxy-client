const dot = document.getElementById("status-dot");
const title = document.getElementById("status-title");
const detail = document.getElementById("status-detail");
const button = document.getElementById("check-button");

function render(state, heading, description) {
  dot.className = "status-dot" + (state ? " " + state : "");
  title.textContent = heading;
  detail.textContent = description;
}

function checkProxyApi() {
  render("", "Checking browser…", "Checking Chrome proxy API availability.");
  button.disabled = true;

  chrome.runtime.sendMessage({ type: "CHECK_PROXY_API" }, (response) => {
    button.disabled = false;

    if (chrome.runtime.lastError) {
      render(
        "error",
        "Could not contact background module",
        chrome.runtime.lastError.message
      );
      return;
    }

    if (response?.ok && response.proxyApiAvailable) {
      render(
        "success",
        "Chrome proxy API is available",
        "The extension can access the proxy API. No proxy settings were changed."
      );
      return;
    }

    render(
      "error",
      "Chrome proxy API is unavailable",
      "Check that the extension is loaded in Chrome and has the proxy permission."
    );
  });
}

button.addEventListener("click", checkProxyApi);
checkProxyApi();
