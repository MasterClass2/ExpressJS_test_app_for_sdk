require('dotenv').config();
const express = require('express');
const path = require('path');
const { setupLogsentinel } = require('logsentinel');
const testRoutes = require('./routes/testRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// LogSentinel SDK setup - captures all requests, responses, and errors
setupLogsentinel(app);

// Routes
app.get('/', (req, res) => res.render('index'));
app.use('/api', testRoutes);

// Global error handler - SDK captures errors here
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal server error',
    code: status
  });
});

app.listen(PORT, () => {
  console.log(`LogSentinel test app running on http://localhost:${PORT}`);
  console.log(`SDK configured: ${process.env.LOGSENTINEL_BASE_URL || 'Not configured'}`);
});
