const mongoose = require('mongoose');

const moodLogSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    mood: {
        type: String, // e.g., 'Happy', 'Sad', 'Anxious', 'Calm'
        required: true,
    },
    stressLevel: {
        type: Number, // 1-10
        required: true,
    },
    note: {
        type: String,
        required: false,
    },
}, {
    timestamps: true,
});

const MoodLog = mongoose.model('MoodLog', moodLogSchema);

module.exports = MoodLog;
