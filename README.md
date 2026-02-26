Markdown
# Smart Email Assistant ✉️🤖

An end-to-end, AI-powered email reply generator featuring a Spring Boot backend, a React web interface, and a custom Chrome Extension that integrates seamlessly into Gmail. Powered by the Google Gemini API.

## 🌟 Features
* **Native Gmail Integration:** Injects a custom "AI Reply" button directly into the Gmail compose toolbar using DOM manipulation and `MutationObserver`.
* **Context-Aware Replies:** Reads the email you are replying to and generates a highly relevant response.
* **Tone Selection:** Specify the tone of the email (Professional, Casual, Friendly) via the standalone React web app.
* **Seamless Typing Experience:** Uses browser execution commands to naturally type the generated reply into the Gmail draft box.

## 🛠️ Tech Stack
* **Backend:** Java, Spring Boot, Spring WebFlux (`WebClient`), Google Gemini API
* **Frontend:** React, Vite, Material UI (MUI), Axios
* **Chrome Extension:** Vanilla JavaScript, CSS, HTML5 (Manifest V3)

---

## 🚀 Getting Started

To run this project locally, you will need to set up the Spring Boot backend, and then either run the React frontend or load the Chrome Extension.

### Prerequisites
* Java 17 or higher
* Maven
* Node.js & npm (for the React frontend)
* Google Chrome browser
* A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

---

### 1. Backend Setup (Spring Boot)
1. Clone the repository:
   ```bash
   git clone [https://github.com/yourusername/smart-email-assistant.git](https://github.com/yourusername/smart-email-assistant.git)
   cd smart-email-assistant/backend
Open src/main/resources/application.properties and add your Gemini API configuration:

Properties
gemini.api.url=[https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=](https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=)
gemini.api.key=YOUR_GEMINI_API_KEY_HERE
Run the Spring Boot application:

Bash
mvn spring-boot:run
The backend will start on http://localhost:8080.

2. Chrome Extension Setup
Open Google Chrome and navigate to chrome://extensions/.

Turn on Developer mode using the toggle switch in the top right corner.

Click the Load unpacked button in the top left.

Select the extension folder from this repository.

The "Email Writer Assistant" extension should now appear in your list.

Refresh your Gmail tab to allow the content scripts to load.

3. Frontend Setup (Optional Web UI)
If you prefer to use the standalone web interface instead of the Chrome extension:

Navigate to the frontend directory:

Bash
cd ../frontend
Install the dependencies:

Bash
npm install
Start the Vite development server:

Bash
npm run dev
The web app will be available at http://localhost:5173.

💡 Usage
Using the Chrome Extension:

Open an email in Gmail and hit "Reply".

You will see a new AI Reply button injected next to the native "Send" button.

Click AI Reply. The button will change to "Generating..." while it fetches the response from the backend.

The AI-generated text will automatically populate in your compose box. Edit as needed and send!

Using the Web App:

Paste the content of the email you received into the input box.

Select your desired tone from the dropdown.

Click Generate Reply and copy the result to your clipboard.

📝 Future Improvements
Add user authentication (OAuth2) to allow per-user API key configurations.

Enhance the Chrome extension to include a dropdown menu for tone selection directly within Gmail.

Expand support for other email clients (Outlook, Yahoo).
