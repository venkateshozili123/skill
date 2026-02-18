const Session = require('../models/Session');
const User = require('../models/User');

exports.bookSession = async (req, res) => {
    const { tutorId, tutorName, date } = req.body;

    try {
        const session = new Session({
            learner: req.user.id,
            tutor: tutorId,
            tutorName,
            date: new Date(date)
        });

        await session.save();
        res.status(201).json({ success: true, session });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getMySessions = async (req, res) => {
    try {
        const sessions = await Session.find({
            $or: [{ learner: req.user.id }, { tutor: req.user.id }]
        }).sort({ date: 1 });

        res.status(200).json({ success: true, sessions });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
