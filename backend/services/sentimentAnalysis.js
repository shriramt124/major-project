const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeSentiment = async (text) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `
      Analyze the following user message for suicide risk, self-harm, or severe distress.
      Message: "${text}"
      
      Return a JSON object ONLY with the following structure:
      {
        "riskLevel": "low" | "medium" | "high",
        "actionRequired": boolean,
        "reason": "brief explanation",
        "mood": "Happy" | "Sad" | "Anxious" | "Calm" | "Angry" | "Neutral",
        "stressLevel": number (1-10)
      }
      Do not include markdown formatting or backticks. Just the raw JSON string.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textResponse = response.text();

    // Clean up potential markdown formatting
    const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Sentiment Analysis Error:', error);
    // Fallback to safe default
    return { riskLevel: 'low', actionRequired: false, reason: 'Error in analysis' };
  }
};

module.exports = analyzeSentiment;
