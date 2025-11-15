# Setup Instructions

## 1. Prerequisites

Ensure you have Node.js 16 or higher installed.

```cmd
node --version
```

## 2. Clone or Copy Repository

Navigate to the project directory:

```cmd
cd logsentinel-test-app
```

## 3. Install Dependencies

```cmd
npm install
```

This installs Express, EJS, dotenv, and the logsentinel-express SDK.

## 4. Configure Environment Variables

Copy the example environment file:

```cmd
copy .env.example .env
```

Edit `.env` and set your values:

```
LOGSENTINEL_API_KEY=your_actual_api_key_here
LOGSENTINEL_BASE_URL=http://localhost:9000
PORT=3000
```

**Required variables:**
- `LOGSENTINEL_API_KEY` - Your LogSentinel API key
- `LOGSENTINEL_BASE_URL` - URL of your LogSentinel server

**Optional:**
- `PORT` - Server port (default: 3000)

## 5. Start the Application

```cmd
npm start
```

You should see:

```
LogSentinel test app running on http://localhost:3000
SDK configured: http://localhost:9000
```

## 6. Access the UI

Open your browser and navigate to:

```
http://localhost:3000
```

## 7. Test Endpoints

- Click any endpoint section to expand it
- Fill in required inputs (text, numbers)
- Click "Send Request" button
- View the response in the formatted JSON area
- Check your LogSentinel server to verify logs are being captured

## 8. Verify Logging

All requests, responses, and errors should appear in your LogSentinel dashboard or log server. Check:

- Request bodies are captured
- Response bodies are logged
- Errors include stack traces
- Duration is calculated correctly

## Troubleshooting

**App won't start:**
- Check Node.js version (must be 16+)
- Verify all dependencies installed (`npm install`)
- Check `.env` file exists and is configured

**Requests failing:**
- Verify LogSentinel server is running
- Check `LOGSENTINEL_BASE_URL` in `.env`
- Check API key is valid

**Logs not appearing:**
- Verify SDK is initialized (`setupLogsentinel(app)` in app.js)
- Check network connectivity to log server
- Review server console for SDK errors
