# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Matrix-style terminal landing page that serves as a front-end interface for an n8n chatbot. The application features a retro green-on-black terminal aesthetic with CRT screen effects and animated Matrix "digital rain" background.

## Development Commands

### Setup
```bash
# No build process required - this is a vanilla HTML/CSS/JS project
# Simply open index.html in a browser or serve via a local server

# Using Python's built-in server:
python -m http.server 8000

# Using Node's http-server (requires npm install -g http-server):
http-server -p 8000

# Then visit: http://localhost:8000
```

### Configuration

**For Production (Vercel):**
- Set the `N8N_WEBHOOK_URL` environment variable in Vercel with your n8n webhook URL
- See DEPLOYMENT.md for detailed deployment instructions

**For Local Development:**
- Create a `.env` file with `N8N_WEBHOOK_URL=your-webhook-url`
- Run `vercel dev` to test with the serverless function locally

## Architecture

### Project Structure
```
├── api/
│   └── chat.js       # Vercel serverless function (n8n webhook proxy)
├── index.html        # Main HTML structure with terminal UI
├── styles.css        # Matrix theme styling, CRT effects, animations
├── chat.js           # Client-side chat functionality
├── config.js         # Configuration (API endpoint reference)
├── vercel.json       # Vercel configuration
├── DEPLOYMENT.md     # Deployment guide
└── CLAUDE.md         # This file
```

### Key Architectural Patterns

**Single Page Application**: Pure vanilla JavaScript with no frameworks or build tools. Client-side app communicates with n8n via a secure Vercel serverless function proxy.

**Class-based Architecture**: The `MatrixChat` class in chat.js encapsulates all chat functionality, providing clean separation of concerns.

**Canvas-based Background**: Matrix digital rain effect is rendered on an HTML5 canvas element for performance.

**Serverless Architecture**: n8n webhook URL is kept secure in Vercel environment variables. Client requests go through `/api/chat` serverless function that proxies to n8n.

### Data Flow

1. User types message in terminal input
2. Message is validated and displayed in chat window
3. POST request sent to `/api/chat` serverless function with payload:
   ```json
   {
     "action": "sendMessage",
     "chatInput": "user message",
     "sessionId": "unique-session-id"
   }
   ```
4. Serverless function proxies request to n8n webhook (URL from environment variable)
5. n8n workflow processes message and returns response
6. Response is proxied back to client and extracted from JSON (checks `data.text`, `data.output`, `data.response`, or `data.message`)
7. Bot response is displayed with optional typing animation effect
8. Session ID persists in localStorage for conversation continuity

### State Management

- **Session Persistence**: Session ID stored in localStorage for conversation tracking across page reloads
- **Processing State**: `isProcessing` flag prevents multiple simultaneous requests
- **UI State**: Input field and send button disabled during message processing

## Important Conventions

### n8n Integration

The serverless function (`api/chat.js`) proxies requests to n8n, keeping the webhook URL secure.

The client-side chat.js expects specific response formats from n8n. The bot response is extracted from the first available field:
- `data.text` (preferred for current n8n setup)
- `data.output`
- `data.response`
- `data.message`

If your n8n workflow returns data in a different format, modify the extraction logic in chat.js around line 122.

### Styling Customization

All Matrix theme colors and effects use CSS custom properties that can be overridden:
- Primary color: `#0f0` (bright green)
- Bot message accent: `#00ffff` (cyan)
- Error color: `#ff0000` / `#ff6666`

To disable typing effect or adjust speed, modify `config.js`:
```javascript
enableTypingEffect: false,  // Disable typing animation
typingDelay: 50,            // Adjust typing speed (ms per character)
```

## Common Pitfalls

1. **Environment Variable Not Set**: If you see server errors, ensure `N8N_WEBHOOK_URL` is set in Vercel environment variables.

2. **CORS Issues**: Add your Vercel domain to n8n's Allowed Origins (e.g., `https://your-app.vercel.app`). No trailing slash!

3. **Response Format Mismatch**: If bot messages don't appear, check browser console for the actual response structure and adjust the extraction logic in chat.js accordingly (around line 122).

4. **LocalStorage Session**: Sessions persist across browser sessions. Clear localStorage to reset conversation history.

5. **Local Development**: Use `vercel dev` instead of `http-server` to test the serverless function locally.

## External Dependencies

**n8n Webhook**: This application requires an active n8n workflow with a webhook/trigger node. The workflow must:
- Accept POST requests with `chatInput` field
- Return JSON response with bot message in `text` field
- Have CORS configured for your Vercel domain (serverless function handles the proxy)

**Vercel**: Hosting platform that runs the serverless function (`/api/chat`) which securely proxies requests to n8n.
