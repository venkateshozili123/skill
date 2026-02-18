const express = require('express');
const router = express.Router();
const tutorController = require('../controllers/tutorController');
const auth = require('../middleware/authMiddleware');

// Add a simple tutor role check middleware if needed, but the controller checks ownership.
const isTutor = (req, res, next) => {
    if (req.user && req.user.role === 'tutor') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Tutor portal only.' });
    }
};

router.put('/session-status', auth, isTutor, tutorController.updateSessionStatus);
router.get('/stats', auth, isTutor, tutorController.getTutorStats);
router.get('/my-students', auth, isTutor, tutorController.getMyStudents);
router.put('/availability', auth, isTutor, tutorController.updateAvailability);

module.exports = router;
