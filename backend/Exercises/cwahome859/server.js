const express = require('express');
const app = express();
const PORT = 3000;

const logger = require('./middleware/logger');
const usersRouter = require('./routes/routes/users');
const postsRouter = require('./routes/posts');
const commentsRouter = require('./routes/comments');

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.send('Welcome to my API server!');
});

app.get('/about', (req, res) => {
  res.send('<h1>About Page</h1><p>This is a practice API built with Express over 5 days.</p>');
});

app.get('/api/time', (req, res) => {
  res.json({ time: new Date().toISOString(), localTime: new Date().toLocaleString() });
});

app.use('/api/users', usersRouter);
app.use('/api/posts', postsRouter);
app.use('/api/posts', commentsRouter); // comments use same base path

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
