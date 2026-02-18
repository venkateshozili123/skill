const User = require('../models/User');
const Session = require('../models/Session');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json({ success: true, users });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.verifyTutor = async (req, res) => {
    try {
        const { tutorId, status } = req.body; // status: 'verified' or 'rejected'
        const user = await User.findById(tutorId);

        if (!user || user.role !== 'tutor') {
            return res.status(404).json({ message: 'Tutor not found' });
        }

        user.profile.verificationStatus = status;
        if (status === 'verified') {
            user.profile.badges.push('Verified Expert');
        }

        await user.save();
        res.status(200).json({ success: true, user });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getPlatformStats = async (req, res) => {
    try {
        const totalLearners = await User.countDocuments({ role: 'learner' });
        const totalTutors = await User.countDocuments({ role: 'tutor' });
        const totalSessions = await Session.countDocuments();
        const completedSessions = await Session.countDocuments({ status: 'completed' });

        // Mocking revenue for now
        const commission = 0.20; // 20%
        const revenue = completedSessions * 30 * commission;

        res.status(200).json({
            success: true,
            stats: {
                totalLearners,
                totalTutors,
                totalSessions,
                completedSessions,
                platformRevenue: revenue
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
