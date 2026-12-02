const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

router.get('/', (req, res) => res.json({
  status: 'ok',
  message: 'Backend is running',
  team: 'EMINENCE LEAGUE',
  timestamp: new Date().toISOString(),
  uptime: process.uptime(),
  database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
}));

module.exports = router;
