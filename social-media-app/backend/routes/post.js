const express = require('express');
const router = express.Router();
const { createPost, getAllPosts, likePost, commentPost, deletePost } = require('../controllers/postController');
const protect = require('../middleware/authMiddleware');

router.get('/', protect, getAllPosts);
router.post('/', protect, createPost);
router.put('/like/:id', protect, likePost);
router.post('/comment/:id', protect, commentPost);
router.delete('/:id', protect, deletePost);

module.exports = router;