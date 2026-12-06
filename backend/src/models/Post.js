
const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  organisation: {
    type: String,
    required: true,
    trim: true
  },
  amount: {
    type: String,
    default: ''
  },
  eligibility: {
    type: String,
    default: ''
  },
  deadline: {
    type: String,
    default: ''
  },
  documents: {
    type: String,
    default: ''
  },
  applyLink: {
    type: String,
    default: ''
  },
  county: {
    type: String,
    default: ''
  },
  level: {
    type: String,
    default: ''
  },
  excerpt: {
    type: String,
    default: ''
  },
  body: {
    type: String,
    default: ''
  },
  author: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  likes: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Post', PostSchema);
