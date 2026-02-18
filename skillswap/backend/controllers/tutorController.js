const Session = require('../models/Session');
const User = require('../models/User');

exports.updateSessionStatus = async (req, res) => {
    try {
        const { sessionId, status } = req.body; // status: 'scheduled' (accepted), 'rejected', 'completed'
        const session = await Session.findById(sessionId);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.tutor.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        session.status = status;
        await session.save();

        // If completed, update tutor earnings
        if (status === 'completed') {
            const tutor = await User.findById(req.user.id);
            tutor.profile.earnings += (tutor.profile.hourlyRate || 30);
            tutor.profile.totalHoursTaught += 1;
            await tutor.save();
        }

        res.status(200).json({ success: true, session });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getTutorStats = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const totalSessions = await Session.countDocuments({ tutor: req.user.id });
        const pendingRequests = await Session.countDocuments({ tutor: req.user.id, status: 'requested' });

        res.status(200).json({
            success: true,
            stats: {
                earnings: user.profile.earnings,
                totalHours: user.profile.totalHoursTaught,
                totalSessions,
                pendingRequests,
                verificationStatus: user.profile.verificationStatus
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getMyStudents = async (req, res) => {
    try {
        const sessions = await Session.find({ tutor: req.user.id })
            .populate('learner', 'name email profile.profilePicture')
            .sort({ date: -1 });

        // Get unique learners
        const learnersMap = new Map();
        sessions.forEach(s => {
            if (s.learner && !learnersMap.has(s.learner._id.toString())) {
                learnersMap.set(s.learner._id.toString(), {
                    ...s.learner._doc,
                    lastSession: s.date,
                    status: s.status
                });
            }
        });

        res.status(200).json({ success: true, students: Array.from(learnersMap.values()) });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.updateAvailability = async (req, res) => {
    try {
        const { availability } = req.body;
        const user = await User.findById(req.user.id);
        user.profile.availability = availability;
        await user.save();
        res.status(200).json({ success: true, availability: user.profile.availability });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
