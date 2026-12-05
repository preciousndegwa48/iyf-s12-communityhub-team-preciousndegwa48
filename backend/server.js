require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/database');
const healthRoutes = require('./src/routes/health');
const authRoutes = require('./src/routes/auth');
const postRoutes = require('./src/routes/posts');
const commentRoutes = require('./src/routes/comments');
const userRoutes = require('./src/routes/users');
const { apiLimiter } = require('./src/middleware/rateLimiter');

const app = express();
const PORT = process.env.PORT || 3000;

// Needed on Render so rate limits apply per visitor
app.set('trust proxy', 1);

app.use(cors());
app.use('/api', apiLimiter);
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/posts/:postId/comments', commentRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Bursary & Scholarship Hub API - IYF Season 12 - Team EMINENCE LEAGUE' });
});

// Start only when run directly, so tests can import the app
if (require.main === module) {
  connectDB();
  app.listen(PORT, () => {
    console.log(`API running on ${PORT}`);
  });
}

module.exports = app;
