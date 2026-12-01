const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/database');
const healthRoutes = require('./src/routes/health');
const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const { apiLimiter } = require('./src/middleware/rateLimiter');

dotenv.config();

const app = express();

app.use(cors());
app.use('/api', apiLimiter);
app.use(express.json());

connectDB();

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.json({message: 'Bursary $ Scholarship Hub API - IYF Season 12 - Team EMINENCE LEAGUE'});
    });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on ${PORT}`);
});