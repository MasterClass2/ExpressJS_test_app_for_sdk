# LogSentinel Express Test App

Minimal Express.js application for testing the logsentinel SDK.

## Overview

This app provides a browser-based UI to test 8 different endpoints that exercise various request/response scenarios. The LogSentinel SDK captures all requests, responses, and errors automatically.

## Features

- Request and response body capture
- Query parameter handling
- Async behavior testing
- Error handling and logging
- JSON input/output validation
- Clean EJS-based UI with collapsible sections

## Test Endpoints

1. **GET /api/random-fact** - Response body test with pharmacy facts
2. **GET /api/reverse-text** - Query parameter handling
3. **GET /api/slow-response** - Async behavior and duration calculation (1-3s delay)
4. **POST /api/shout** - Request and response body capture
5. **POST /api/math/area-circle** - JSON input with numeric calculations
6. **POST /api/fun/convert-temperature** - Celsius to Fahrenheit conversion
7. **GET /api/trigger-random-error** - Random runtime error generation
8. **GET /api/custom-error** - Controlled HTTP error responses (418, 422, 429)

## Requirements

- Node.js 16 or higher
- npm or yarn
- LogSentinel SDK configured

## Project Structure

```
logsentinel-test-app/
├── app.js              # Main Express application
├── routes/
│   └── testRoutes.js   # All 8 test endpoints
├── utils/
│   └── helpers.js      # Helper functions for calculations
├── views/
│   └── index.ejs       # UI page with collapsible sections
├── public/
│   └── styles.css      # Minimal professional styling
└── package.json
```

## Usage

After setup, open http://localhost:3000 in your browser. Click on any endpoint section to expand it, fill in required inputs if needed, and click "Send Request". Response data will be displayed in formatted JSON.

All requests are automatically captured by the LogSentinel SDK and sent to the configured log server.
