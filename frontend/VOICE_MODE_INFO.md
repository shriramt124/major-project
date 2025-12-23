# Voice Mode Implementation Details

I have implemented the Voice Mode using **Native Browser APIs**. This means it runs entirely in your browser without needing external paid services like Google Cloud Speech or OpenAI Whisper for now.

## 1. How it Works

### Speech-to-Text (Listening)
*   **Technology**: `Web Speech API` (`window.webkitSpeechRecognition`).
*   **Function**: It listens to your microphone, converts your voice to text in real-time, and sends that text to the chat input.
*   **Privacy**: The audio is processed by your browser (usually sent to Google's servers for Chrome users, but handled natively).

### Text-to-Speech (Speaking)
*   **Technology**: `Web Speech API` (`window.speechSynthesis`).
*   **Function**: It takes the text response from the AI and reads it aloud using the computer's built-in voices.
*   **Voices**: It automatically selects a "Google US English" or "Samantha" voice if available, otherwise it uses the default system voice.

## 2. Configuration Required?

**NO.** You do not need to configure anything.

*   **No API Keys**: Since it uses the browser, you don't need a new API key.
*   **No Installs**: You don't need to install Python or extra libraries.

## 3. Usage Instructions

1.  **Microphone Permission**: The first time you click the microphone button, your browser will ask: *"Allow localhost:3000 to use your microphone?"*. You must click **Allow**.
2.  **Browser Support**: This works best in **Google Chrome**, **Microsoft Edge**, and **Safari**. Firefox support is limited.

## 4. Code Changes Made

*   **`components/VoiceChat.js`**: Created a new component to handle the microphone logic and speech synthesis.
*   **`app/chat/page.js`**: Integrated the `VoiceChat` component into the input area and added logic to automatically speak the AI's response.
