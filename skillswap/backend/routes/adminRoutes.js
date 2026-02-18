const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

router.get('/users', auth, admin, adminController.getAllUsers);
router.post('/verify-tutor', auth, admin, adminController.verifyTutor);
router.get('/stats', auth, admin, adminController.getPlatformStats);

module.exports = router;
