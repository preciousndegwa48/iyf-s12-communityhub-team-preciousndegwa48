const express = require('express');
const Comment = require('../models/Comment');
const { protect } = require('../middleware/auth');
const router = express.Router({ mergeParams: true });
router.get('/', async (req, res) => {
  try { res.json(await Comment.find({ postId: req.params.postId }).sort({ createdAt: 1 })); }
  catch (err) { res.status(500).json({ error: err.message }); }
});
router.post('/', protect, async (req, res) => {
  try {
    if (!req.body.text) return res.status(400).json({ error: 'Comment required' });
    const c = await Comment.create({ postId: req.params.postId, text: req.body.text, author: req.user.name, userId: req.user.id });
    res.status(201).json(c);
  } catch (err) { res.status(500).json({ error: err.message }); }
});
router.delete('/:commentId', protect, async (req, res) => {
  try { await Comment.findByIdAndDelete(req.params.commentId); res.json({ message: 'Deleted' }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});
module.exports = router;
