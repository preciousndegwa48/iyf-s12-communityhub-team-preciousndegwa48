
const express = require('express');
const mongoose = require('mongoose');
const Post = require('../models/Post');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET all bursaries and scholarships
router.get('/', async (req, res) => {
  try {
    const { county, level, search, sort } = req.query;

    const filter = {};

    if (county) filter.county = county;
    if (level) filter.level = level;

    if (search) {
      filter.title = {
        $regex: search,
        $options: 'i'
      };
    }

    let query = Post.find(filter);

    if (sort === 'deadline') {
      query = query.sort({ deadline: 1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const posts = await query;

    res.status(200).json(posts);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET one bursary
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.status(200).json(post);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE a bursary
router.post('/', protect, async (req, res) => {
  try {
    const { title, organisation } = req.body;

    if (!title || !organisation) {
      return res.status(400).json({
        error: 'Title and organisation required'
      });
    }

    const post = await Post.create({
      ...req.body,
      author: req.user.name,
      userId: req.user.id
    });

    res.status(201).json(post);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE a bursary
router.put('/:id', protect, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.userId && post.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not authorised' });
    }

    const allowedFields = [
      'title', 'organisation', 'amount', 'eligibility',
      'deadline', 'documents', 'applyLink', 'county',
      'level', 'excerpt', 'body'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        post[field] = req.body[field];
      }
    });

    await post.save();

    res.status(200).json(post);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a bursary
router.delete('/:id', protect, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.userId && post.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not authorised' });
    }

    await post.deleteOne();

    res.status(200).json({ message: 'Bursary deleted successfully' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LIKE a bursary
router.post('/:id/like', protect, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    post.likes += 1;
    await post.save();

    res.status(200).json(post);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
