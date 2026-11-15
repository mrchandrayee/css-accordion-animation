const copyButton = document.getElementById("copyCss");
const snippet = document.getElementById("cssSnippet");
const toast = document.getElementById("toast");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(snippet.textContent);
    notify("CSS copied to clipboard");
  } catch {
    notify("Select the CSS text and copy manually");
  }
});

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 1600);
}

// Native checkbox controls provide keyboard-accessible open/close behavior.
// No JavaScript is required for the accordion animation itself.
