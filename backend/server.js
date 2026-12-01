const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/database');
const healthRoutes = require('./src/routes/health');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/health',healthRoutes);

app.get('/', (req, res) => {
    res.json({message: 'Bursary $ Scholarship Hub API - IYF Season 12 - Team EMINENCE LEAGUE'});
    });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`API running on ${PORT}`);
    });