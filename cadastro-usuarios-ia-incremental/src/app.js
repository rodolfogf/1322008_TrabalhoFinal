const express = require('express');
const apiRouter = require('./routes/api');

const app = express();

// serve static assets from public/
app.use(express.static('public'));

// built-in body parser for JSON
app.use(express.json());

// mount routes
app.use('/api', apiRouter);

// basic root check (optional)
app.get('/', (req, res) => {
  res.send('Welcome to the minimal Express app');
});

module.exports = app;