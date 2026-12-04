
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    school: {
      type: String,
      trim: true,
      default: '',
    },

    level: {
      type: String,
      trim: true,
      default: '',
    },

    county: {
      type: String,
      trim: true,
      default: '',
    },

    lookingFor: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', userSchema);
