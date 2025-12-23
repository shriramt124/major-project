const express = require('express');
const router = express.Router();
const Meditation = require('../models/Meditation');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get all meditations
// @route   GET /api/meditations
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const { category } = req.query;
        let query = {};

        if (category && category !== 'All') {
            query.category = category;
        }

        const meditations = await Meditation.find(query);
        res.json(meditations);
    } catch (error) {
        console.error('Error fetching meditations:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
