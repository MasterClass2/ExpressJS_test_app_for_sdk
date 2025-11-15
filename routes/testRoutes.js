const express = require('express');
const router = express.Router();
const {
  calculateCircleArea,
  celsiusToFahrenheit,
  reverseText,
  getRandomFact
} = require('../utils/helpers');

// 1. GET /random-fact - Tests response body capture
router.get('/random-fact', (req, res) => {
  const fact = getRandomFact();
  res.json({
    fact,
    timestamp: new Date().toISOString()
  });
});

// 2. GET /reverse-text - Tests query parameter handling
router.get('/reverse-text', (req, res) => {
  const text = req.query.text || '';
  
  if (!text) {
    return res.status(400).json({ error: 'Missing text parameter' });
  }

  const reversed = reverseText(text);
  res.json({
    original: text,
    reversed,
    length: text.length
  });
});

// 3. GET /slow-response - Tests async behavior and duration calculation
router.get('/slow-response', (req, res) => {
  const delay = Math.floor(Math.random() * 2000) + 1000; // 1-3 seconds
  
  setTimeout(() => {
    res.json({
      message: 'Response delayed successfully',
      delay_ms: delay,
      timestamp: new Date().toISOString()
    });
  }, delay);
});

// 4. POST /shout - Tests request and response body capture
router.post('/shout', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Missing message in request body' });
  }

  const shouted = message.toUpperCase() + '!!!';
  res.json({
    original: message,
    shouted
  });
});

// 5. POST /math/area-circle - Tests JSON input and numeric output
router.post('/math/area-circle', (req, res) => {
  const { radius } = req.body;
  
  if (radius === undefined || radius === null) {
    return res.status(400).json({ error: 'Missing radius in request body' });
  }

  const radiusNum = parseFloat(radius);
  
  if (isNaN(radiusNum) || radiusNum <= 0) {
    return res.status(400).json({ error: 'Radius must be a positive number' });
  }

  const area = calculateCircleArea(radiusNum);
  res.json({
    radius: radiusNum,
    area: parseFloat(area.toFixed(3)),
    formula: 'π × r²'
  });
});

// 6. POST /fun/convert-temperature - Tests data conversion
router.post('/fun/convert-temperature', (req, res) => {
  const { celsius } = req.body;
  
  if (celsius === undefined || celsius === null) {
    return res.status(400).json({ error: 'Missing celsius in request body' });
  }

  const celsiusNum = parseFloat(celsius);
  
  if (isNaN(celsiusNum)) {
    return res.status(400).json({ error: 'Celsius must be a number' });
  }

  const fahrenheit = celsiusToFahrenheit(celsiusNum);
  res.json({
    celsius: celsiusNum,
    fahrenheit: parseFloat(fahrenheit.toFixed(2)),
    formula: '(C × 9/5) + 32'
  });
});

// 7. GET /trigger-random-error - Tests error capture
router.get('/trigger-random-error', (req, res, next) => {
  const errors = [
    () => { throw new Error('Simulated undefined variable access'); },
    () => { const obj = null; obj.property; },
    () => { throw new Error('Random runtime exception'); },
    () => { JSON.parse('{invalid json}'); }
  ];
  
  const randomError = errors[Math.floor(Math.random() * errors.length)];
  
  try {
    randomError();
  } catch (err) {
    next(err); // Pass to error handler for SDK to capture
  }
});

// 8. GET /custom-error - Tests controlled error responses
router.get('/custom-error', (req, res) => {
  const errorTypes = [
    { status: 418, message: 'I am a teapot - cannot brew coffee' },
    { status: 422, message: 'Unprocessable entity - data validation failed' },
    { status: 429, message: 'Too many requests - rate limit exceeded' }
  ];
  
  const error = errorTypes[Math.floor(Math.random() * errorTypes.length)];
  
  res.status(error.status).json({
    error: error.message,
    code: error.status,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
