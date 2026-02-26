console.log("Email Writer Extension - Content Script Loaded");

// 1. Create the button mimicking Gmail's native UI
function createAIButton() {
  const button = document.createElement("div");
  // These specific classes ensure it matches Gmail's default button styling
  button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3";
  button.style.marginRight = "8px";
  button.innerHTML = "AI Reply";
  button.setAttribute("role", "button");
  button.setAttribute("data-tooltip", "Generate AI Reply");
  return button;
}

// 2. Find the Gmail bottom toolbar where the "Send" button lives
function getComposeToolbar() {
  const selectors = [".btC", ".aDh", '[role="toolbar"]', ".gU.Up"];
  for (const selector of selectors) {
    const toolbar = document.querySelector(selector);
    if (toolbar) {
      return toolbar;
    }
  }
  return null;
}

// 3. Extract the text of the email you are replying to
function getEmailContent() {
  const selectors = [
    ".h7",
    ".a3s.aiL",
    ".gmail_quote",
    '[role="presentation"]',
  ];
  for (const selector of selectors) {
    const content = document.querySelector(selector);
    if (content) {
      return content.innerText.trim();
    }
  }
  return "";
}

// 4. Inject the button and attach the click execution logic
function injectButton() {
  const existingButton = document.querySelector(".ai-reply-button");
  if (existingButton) existingButton.remove(); // Prevent duplicates

  const toolbar = getComposeToolbar();
  if (!toolbar) {
    console.log("Toolbar not found");
    return;
  }

  console.log("Toolbar found, creating AI button");
  const button = createAIButton();
  button.classList.add("ai-reply-button");

  // The actual execution when the user clicks the AI button
  button.addEventListener("click", async () => {
    try {
      button.innerHTML = "Generating...";
      button.disabled = true;

      const emailContent = getEmailContent();

      // Hit the Spring Boot backend
      const response = await fetch("http://localhost:8080/api/email/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          emailContent: emailContent,
          tone: "professional", // Defaulting to professional, as done in the video
        }),
      });

      if (!response.ok) {
        throw new Error("API Request Failed");
      }

      const generatedReply = await response.text();

      // Locate Gmail's actual typing area
      const composeBox = document.querySelector(
        '[role="textbox"][g_editable="true"]',
      );

      if (composeBox) {
        composeBox.focus();
        // Use execCommand to insert text naturally as if the user typed it
        document.execCommand("insertText", false, generatedReply);
      } else {
        console.error("Compose box was not found");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate reply");
    } finally {
      // Reset button state
      button.innerHTML = "AI Reply";
      button.disabled = false;
    }
  });

  // Add our button right next to the native "Send" button
  toolbar.insertBefore(button, toolbar.firstChild);
}

// 5. Setup the MutationObserver to watch for the Compose window opening
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    const addedNodes = Array.from(mutation.addedNodes);
    const hasComposeElements = addedNodes.some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE &&
        (node.matches('.aDh, .btC, [role="dialog"]') ||
          node.querySelector('.aDh, .btC, [role="dialog"]')),
    );

    if (hasComposeElements) {
      console.log("Compose Window Detected");
      // Add a slight delay to ensure Gmail's DOM finishes building before we inject
      setTimeout(injectButton, 500);
    }
  }
});

// Start watching the entire document body for changes
observer.observe(document.body, {
  childList: true,
  subtree: true,
});
