const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// 1. DATABASE
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ DATABASE CONNECTED'))
  .catch(err => console.log('❌ DB Error:', err));

// 2. MODELS
const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, lowercase: true },
  password: String
}));

const Bursary = mongoose.model('Bursary', new mongoose.Schema({
  title: String, org: String, amount: String, deadline: String,
  type: String, about: String, eligibility: [String],
  requirements: [String], createdBy: String,
  createdAt: { type: Date, default: Date.now }
}));

const Comment = mongoose.model('Comment', new mongoose.Schema({
  bursaryId: String, name: String, text: String,
  time: { type: Date, default: Date.now }
}));

// 3. HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// 4. REGISTER
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Fill all fields' });
    const cleanEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: cleanEmail })) return res.status(400).json({ message: 'User already exists, please login' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: cleanEmail, password: hashed });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' });
    res.json({ token, user: { _id: user._id, name: user.name, email: user.email } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// 5. LOGIN
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Fill all fields' });
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return res.status(401).json({ message: 'User not found, please register first' });
    if (!await bcrypt.compare(password, user.password)) return res.status(401).json({ message: 'Wrong password' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' });
    res.json({ token, user: { _id: user._id, name: user.name, email: user.email } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// 6. BURSARIES
app.get('/api/bursaries', async (req, res) => {
  try { res.json(await Bursary.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

app.post('/api/bursaries', async (req, res) => {
  try { res.json(await Bursary.create(req.body)); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

// 7. COMMENTS 
app.get('/api/bursaries/:id/comments', async (req, res) => {
  try { res.json(await Comment.find({ bursaryId: req.params.id }).sort({ time: 1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

app.post('/api/bursaries/:id/comments', async (req, res) => {
  try { res.json(await Comment.create({ bursaryId: req.params.id, name: req.body.name, text: req.body.text })); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on ' + PORT));
