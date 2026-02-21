let lastMessageId = null;

const observer = new MutationObserver(() => {
  // Gmail adds this attribute when an email is open
  const messageElement = document.querySelector("div[role='main']");

  if (!messageElement) return;

  const messageIdElement = document.querySelector("[data-message-id]");

  if (!messageIdElement) return;

  const messageId = messageIdElement.getAttribute("data-message-id");

  if (!messageId) return;

  if (messageId === lastMessageId) return;

  lastMessageId = messageId;

  console.log("Email opened:", messageId);

  chrome.runtime.sendMessage({
    type: "EMAIL_OPENED",
    messageId: messageId
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

chrome.runtime.onMessage.addListener((message) => {
    console.log("Received message in content script:", message);
  if (message.type === "SHOW_POPUP") {
    const popup = document.createElement("div");

    popup.style.position = "fixed";
    popup.style.top = "20px";
    popup.style.right = "20px";
    popup.style.backgroundColor = "#ffdddd";
    popup.style.border = "1px solid red";
    popup.style.padding = "15px";
    popup.style.zIndex = "10000";
    popup.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

    popup.innerText = "⚠ " + message.message;

    document.body.appendChild(popup);

    setTimeout(() => {
      popup.remove();
    }, 5000);
  }
});