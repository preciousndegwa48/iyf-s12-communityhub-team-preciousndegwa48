
const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Return only safe, public profile information.
function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    school: user.school,
    level: user.level,
    county: user.county,
    lookingFor: user.lookingFor,
  };
}

// GET /api/users/me
// Retrieve the logged-in user's profile.
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json(publicUser(user));
  } catch (error) {
    console.error('Loading profile failed:', error);
    return res.status(500).json({ error: 'Unable to load profile' });
  }
});

// PUT /api/users/me
// Update the logged-in user's profile.
router.put('/me', protect, async (req, res) => {
  try {
    const allowedFields = ['school', 'level', 'county', 'lookingFor'];
    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        if (typeof req.body[field] !== 'string') {
          return res.status(400).json({
            error: `${field} must be a string`,
          });
        }

        updates[field] = req.body[field].trim();
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json(publicUser(user));
  } catch (error) {
    console.error('Updating profile failed:', error);
    return res.status(500).json({ error: 'Unable to update profile' });
  }
});

module.exports = router;
