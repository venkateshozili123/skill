const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    learner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    tutor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    tutorName: String,
    date: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['requested', 'scheduled', 'completed', 'cancelled', 'rejected'],
        default: 'requested'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Session', sessionSchema);
