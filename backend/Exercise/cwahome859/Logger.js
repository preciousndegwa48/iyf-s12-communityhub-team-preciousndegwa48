const fs = require('fs');
const path = require('path');

const logger = (req, res, next) => {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const responseTime = Date.now() - start;
    const log = `[${timestamp}] ${req.method} ${req.url} - ${res.statusCode} - ${responseTime}ms`;
    console.log(log);

    // Bonus: write to log file
    fs.appendFile(path.join(__dirname, '..', 'access.log'), log + '\n', (err) => {
      if (err) console.error('Failed to write log:', err);
    });
  });

  next();
};

module.exports = logger;
