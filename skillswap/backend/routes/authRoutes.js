const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password/:resetToken', authController.resetPassword);

router.get('/me', auth, authController.getMe);
router.put('/update-profile', auth, authController.updateProfile);
router.get('/tutors', authController.getAllTutors);

module.exports = router;
