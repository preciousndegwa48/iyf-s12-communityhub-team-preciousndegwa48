const express = require('express');
const router = express.Router();
const { users, nextIds } = require('../data/store');

router.get('/', (req, res) => {
  res.json(users);
});


router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});


router.post('/', (req, res) => {
  const { name, email } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!email || !email.includes('@') || !email.includes('.')) {
    return res.status(400).json({ error: 'Valid email is required' });
  }
  if (users.some(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  const newUser = { id: nextIds.user++, name: name.trim(), email: email.trim() };
  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = router;
