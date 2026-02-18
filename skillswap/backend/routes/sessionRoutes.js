const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');
const auth = require('../middleware/authMiddleware');

router.post('/book', auth, sessionController.bookSession);
router.get('/my-sessions', auth, sessionController.getMySessions);

module.exports = router;
