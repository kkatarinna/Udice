import { fetchFirstEmail } from "./gmail.js";
import { runAllRules } from "./rules/index.js";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

  if (message.type === "EMAIL_OPENED") {

    (async () => {
      try {

        const emailData = await fetchFirstEmail();
        const results = runAllRules(emailData);

        const matched = results
          .filter(r => r.triggered)
          .map(r => r.message);

        console.log("Rule results:", results);
        console.log("sender:", sender);
        if (matched.length > 0) {
          if (sender.tab?.id) {
            chrome.tabs.sendMessage(sender.tab.id, {
              type: "SHOW_POPUP",
              message: matched.join("\n")
            });
          }
        }

        sendResponse({ success: true });

      } catch (error) {
        console.error("Error processing email:", error);
        sendResponse({ success: false });
      }

    })();

    return true; // IMPORTANT: must be here
  }

});