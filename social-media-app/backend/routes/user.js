const express = require('express');
const router = express.Router();
const { followUser, getUserProfile } = require('../controllers/userController');
const protect = require('../middleware/authMiddleware');

router.get('/profile/:username', protect, getUserProfile);
router.post('/follow/:id', protect, followUser);

module.exports = router;