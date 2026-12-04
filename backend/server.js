require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/database');

const healthRoutes = require('./src/routes/health');
const authRoutes = require('./src/routes/auth');
const postRoutes = require('./src/routes/posts');
const { apiLimiter } = require('./src/middleware/rateLimiter');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/api', apiLimiter);

connectDB();

app.use('/api/posts', postRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Bursary & Scholarship Hub API - IYF Season 12 - Team EMINENCE LEAGUE'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API running on port ${PORT}`);
});