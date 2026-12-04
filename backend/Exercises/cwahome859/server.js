const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});

app.get('/api/info', (req, res) => {
    res.json({ 
        name: 'Community hub',
        version: '1.0.0',
        message: 'This is Json' });
});
