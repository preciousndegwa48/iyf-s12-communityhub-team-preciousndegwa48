const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();
const profileFields = ['school', 'level', 'county', 'lookingFor'];

router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json(user);
  } catch (error) {
    console.error('Loading user profile failed:', error);
    return res.status(500).json({ error: 'Unable to load user profile' });
  }
});

router.put('/me', protect, async (req, res) => {
  try {
    const updates = {};
    for (const field of profileFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        if (typeof req.body[field] !== 'string') {
          return res.status(400).json({ error: `${field} must be a string` });
        }
        updates[field] = req.body[field].trim();
      }
    }

    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json(user);
  } catch (error) {
    console.error('Updating user profile failed:', error);
    return res.status(500).json({ error: 'Unable to update user profile' });
  }
});

module.exports = router;
