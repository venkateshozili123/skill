const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['learner', 'tutor', 'admin'],
        default: 'learner',
    },
    profile: {
        bio: String,
        skills: [String],
        hourlyRate: Number,
        profilePicture: String,
        coverImage: String,
        verificationStatus: {
            type: String,
            enum: ['pending', 'verified', 'rejected'],
            default: 'pending'
        },
        badges: [String],
        earnings: {
            type: Number,
            default: 0
        },
        totalHoursTaught: {
            type: Number,
            default: 0
        },
        availability: [{
            day: String,
            slots: [String]
        }]
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('User', userSchema);
