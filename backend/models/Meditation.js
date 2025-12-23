const mongoose = require('mongoose');

const meditationSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        enum: ['Sleep', 'Anxiety', 'Focus', 'Relaxation', 'Sounds'],
    },
    duration: {
        type: String, // e.g., "10 min"
        required: true,
    },
    audioUrl: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false,
    }
}, {
    timestamps: true,
});

const Meditation = mongoose.model('Meditation', meditationSchema);

module.exports = Meditation;
