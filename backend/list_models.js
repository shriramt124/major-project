const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const apiKey = process.env.GEMINI_API_KEY;
console.log("API Key loaded:", apiKey ? (apiKey.substring(0, 5) + "...") : "UNDEFINED");

async function listModels() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    console.log(`Fetching models from: ${url.replace(apiKey, 'HIDDEN_KEY')}`);

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            console.error("API Error:", JSON.stringify(data, null, 2));
            return;
        }

        console.log("Available Models:");
        if (data.models) {
            const names = data.models
                .filter(m => m.supportedGenerationMethods && m.supportedGenerationMethods.includes("generateContent"))
                .map(m => m.name.replace('models/', ''));
            console.log(names.join('\n'));
        } else {
            console.log("No models found in response:", data);
        }
    } catch (error) {
        console.error("Network Error:", error.message);
    }
}

listModels();
