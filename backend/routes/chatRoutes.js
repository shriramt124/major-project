const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const analyzeSentiment = require('../services/sentimentAnalysis');
const sendEmail = require('../services/emailService');
const User = require('../models/User');
const MoodLog = require('../models/MoodLog');
const ChatLog = require('../models/ChatLog');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc    Get chat history
// @route   GET /api/chat
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const { sessionId } = req.query;
        const query = { user: req.user.id };
        if (sessionId) {
            query.sessionId = sessionId;
        }

        const history = await ChatLog.find(query).sort({ createdAt: 1 });
        // Transform for frontend
        const formattedHistory = history.map(log => ({
            role: log.role,
            text: log.message,
        }));
        res.json(formattedHistory);
    } catch (error) {
        console.error('Error fetching chat history:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Send a message to the AI
// @route   POST /api/chat
// @access  Private
router.post('/', protect, async (req, res) => {
    const { message, sessionId } = req.body;

    if (!message) {
        return res.status(400).json({ message: 'Message is required' });
    }

    try {
        // 0. Save User Message
        await ChatLog.create({
            user: req.user.id,
            role: 'user',
            message: message,
            sessionId: sessionId || 'default-session',
        });

        // 1. Analyze Sentiment
        const sentiment = await analyzeSentiment(message);
        console.log('Sentiment Analysis Result:', sentiment);

        // 2. Check for Crisis
        if (sentiment.riskLevel === 'high' && sentiment.actionRequired) {
            const user = await User.findById(req.user.id);
            if (user.emergencyContact) {
                await sendEmail({
                    to: user.emergencyContact,
                    subject: 'URGENT: Mental Health Alert',
                    text: `Your contact ${user.name} has expressed severe distress.Message: "${message}".Please check on them immediately.`,
                    html: `< p > Your contact < strong > ${user.name}</strong > has expressed severe distress.</p ><p>Message: "${message}"</p><p>Please check on them immediately.</p>`,
                });
                console.log('Emergency email sent to:', user.emergencyContact);
            }
        }

        // 3. Auto-Log Mood
        if (sentiment.mood && sentiment.stressLevel) {
            try {
                await MoodLog.create({
                    user: req.user.id,
                    mood: sentiment.mood,
                    stressLevel: sentiment.stressLevel,
                    note: 'Auto-detected from chat'
                });
                console.log('Mood auto-logged:', sentiment.mood, sentiment.stressLevel);
            } catch (err) {
                console.error('Error auto-logging mood:', err);
            }
        }

        // 4. Generate AI Response
        // Fetch recent history for context (last 10 messages of THIS session)
        const historyQuery = { user: req.user.id };
        if (sessionId) historyQuery.sessionId = sessionId;

        const recentHistory = await ChatLog.find(historyQuery)
            .sort({ createdAt: -1 })
            .limit(10);

        // Convert to Gemini format (reverse because we fetched newest first)
        const historyForAi = recentHistory.reverse().map(log => ({
            role: log.role,
            parts: [{ text: log.message }],
        }));

        // Add system instruction as the first history item if possible, or just rely on the prompt
        // Gemini API `startChat` history expects user/model turns.
        // We can prepend a system message if we want, or just rely on the model's training.
        // For simplicity, let's just use the history we have, but ensure it starts with user if needed?
        // Actually, let's just start a fresh chat with the history we have.

        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        const chat = model.startChat({
            history: [
                {
                    role: 'user',
                    parts: [{ text: 'You are Serenity, a warm, caring, and empathetic human friend. You are NOT an AI or a language model. NEVER mention being an AI, an assistant, or a language model. Speak naturally, like a real person, with emotion and warmth. Keep responses VERY CONCISE and conversational (max 2-3 sentences). If a user expresses suicidal thoughts or severe distress, provide these Indian resources: 1. Kiran (24/7): 1800-599-0019. 2. AASRA (24/7): +91-9820466726. 3. Vandrevala Foundation (24/7): +91-9999666555.' }],
                },
                {
                    role: 'model',
                    parts: [{ text: 'I understand. I am here to listen and support you with compassion and empathy.' }],
                },
                ...historyForAi
            ],
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        const text = response.text();

        // 5. Save AI Response
        await ChatLog.create({
            user: req.user.id,
            role: 'model',
            message: text,
            sessionId: sessionId || 'default-session',
        });

        res.json({
            response: text,
            sentiment: sentiment,
        });

    } catch (error) {
        console.error('Chat Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Clear chat history
// @route   DELETE /api/chat
// @access  Private
router.delete('/', protect, async (req, res) => {
    try {
        await ChatLog.deleteMany({ user: req.user.id });
        res.json({ message: 'Chat history cleared' });
    } catch (error) {
        console.error('Error clearing chat history:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
