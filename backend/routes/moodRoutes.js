const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const MoodLog = require('../models/MoodLog');

// @desc    Log a mood
// @route   POST /api/mood
// @access  Private
router.post('/', protect, async (req, res) => {
    const { mood, stressLevel, note } = req.body;

    if (!mood || !stressLevel) {
        return res.status(400).json({ message: 'Please add mood and stress level' });
    }

    const moodLog = await MoodLog.create({
        user: req.user.id,
        mood,
        stressLevel,
        note,
    });

    res.status(201).json(moodLog);
});

// @desc    Get mood history
// @route   GET /api/mood
// @access  Private
router.get('/', protect, async (req, res) => {
    const moodLogs = await MoodLog.find({ user: req.user.id }).sort({
        createdAt: -1,
    });

    res.status(200).json(moodLogs);
});

module.exports = router;
