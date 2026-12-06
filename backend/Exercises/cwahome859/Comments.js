const express = require('express');
const router = express.Router();
const { posts, comments, nextIds } = require('../data/store');


router.get('/:id/comments', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const postComments = comments.filter(c => c.postId === postId);
  res.json(postComments);
});


router.post('/:id/comments', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const { name, text } = req.body;
  if (!name || !text) {
    return res.status(400).json({ error: 'Name and text are required' });
  }

  const newComment = { id: nextIds.comment++, postId, name, text };
  comments.push(newComment);
  res.status(201).json(newComment);
});


router.delete('/:id/comments/:commentId', (req, res) => {
  const postId = parseInt(req.params.id);
  const commentId = parseInt(req.params.commentId);

  const index = comments.findIndex(c => c.id === commentId && c.postId === postId);
  if (index === -1) return res.status(404).json({ error: 'Comment not found' });

  comments.splice(index, 1);
  res.json({ message: 'Comment deleted' });
});

module.exports = router;
