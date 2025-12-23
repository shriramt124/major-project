const mongoose = require('mongoose');

const chatLogSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    role: {
        type: String, // 'user' or 'model'
        required: true,
        enum: ['user', 'model'],
    },
    message: {
        type: String,
        required: true,
    },
    sessionId: {
        type: String,
        required: true,
        default: 'default-session', // For backward compatibility
    },
}, {
    timestamps: true,
});

const ChatLog = mongoose.model('ChatLog', chatLogSchema);

module.exports = ChatLog;
