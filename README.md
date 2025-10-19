# Matrix Terminal Chatbot

A retro Matrix-style terminal interface for an AI chatbot powered by n8n workflows. Features authentic CRT screen effects, animated digital rain background, and secure serverless architecture.

![Matrix Terminal](https://img.shields.io/badge/style-matrix-00ff00?style=for-the-badge)
![Vercel](https://img.shields.io/badge/vercel-deployed-black?style=for-the-badge&logo=vercel)
![Vanilla JS](https://img.shields.io/badge/vanilla-js-yellow?style=for-the-badge&logo=javascript)

## Features

- **Matrix Digital Rain Animation** - Authentic falling character effect rendered on HTML5 canvas
- **CRT Terminal Effects** - Scanlines, screen flicker, and phosphor glow for that retro feel
- **Real-time Chat** - Seamless conversation with n8n-powered AI chatbot
- **Typing Animation** - Realistic character-by-character bot responses
- **Session Persistence** - Conversation history maintained across page reloads
- **Secure Architecture** - Webhook URLs hidden via Vercel serverless functions
- **Fully Responsive** - Works on desktop and mobile devices

## Tech Stack

- **Frontend:** Vanilla JavaScript, HTML5 Canvas, CSS3
- **Backend:** Vercel Serverless Functions (Node.js)
- **AI/Automation:** n8n workflow automation
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

## Live Demo

🚀 **[View Live Demo](https://claudecodetest-5tdid6jgf-pierces-projects-f94c4f76.vercel.app)**

## Project Structure

```
.
├── api/
│   └── chat.js           # Vercel serverless function (n8n proxy)
├── index.html            # Main HTML structure
├── styles.css            # Matrix theme styling & animations
├── chat.js               # Client-side chat functionality
├── config.js             # Configuration (API endpoint)
├── vercel.json           # Vercel deployment config
├── DEPLOYMENT.md         # Detailed deployment guide
├── CLAUDE.md             # Development documentation
└── README.md             # This file
```

## Quick Start

### Prerequisites

- Node.js 14+ (for local development)
- n8n instance with a webhook workflow
- Vercel account (for deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Virtuenoclue/Claude-code-test.git
   cd Claude-code-test
   ```

2. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **Set up environment variable**

   Create a `.env` file:
   ```env
   N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-id
   ```

4. **Run development server**
   ```bash
   vercel dev
   ```

5. **Open in browser**

   Navigate to `http://localhost:3000`

### Using Simple HTTP Server (No Serverless Function)

For testing the frontend only:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server -p 8000
```

Then visit `http://localhost:8000`

**Note:** You'll need to temporarily update `config.js` to use your direct n8n webhook URL for this method.

## Deployment

### Deploy to Vercel

1. **Push to GitHub** (if not already done)
   ```bash
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```

2. **Deploy via Vercel CLI**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variable**
   ```bash
   vercel env add N8N_WEBHOOK_URL production
   # Paste your n8n webhook URL when prompted
   ```

4. **Configure n8n CORS**

   In your n8n workflow webhook node, add to Allowed Origins:
   ```
   https://your-app.vercel.app
   ```

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

## Configuration

### Chat Settings

Modify `config.js` to customize the chat experience:

```javascript
const CONFIG = {
    n8nWebhookUrl: '/api/chat',           // API endpoint
    typingDelay: 50,                       // Typing speed (ms per character)
    enableTypingEffect: true,              // Enable/disable typing animation
};
```

### Styling

Matrix theme colors can be customized in `styles.css`:

```css
/* Primary terminal color */
--matrix-green: #0f0;

/* Bot message accent */
--bot-color: #00ffff;

/* Error messages */
--error-color: #ff0000;
```

## n8n Workflow Setup

Your n8n workflow should:

1. **Accept POST requests** with the following payload:
   ```json
   {
     "action": "sendMessage",
     "chatInput": "user message",
     "sessionId": "unique-session-id"
   }
   ```

2. **Return JSON response** in this format:
   ```json
   {
     "text": "Bot response message"
   }
   ```

3. **Configure CORS** to allow your Vercel domain

## Security

- ✅ n8n webhook URL stored securely in environment variables
- ✅ Requests proxied through serverless function
- ✅ No sensitive data exposed in client-side code
- ✅ `.gitignore` configured to prevent credential commits

## Customization

### Change Terminal Colors

Edit the Matrix rain color in `chat.js`:

```javascript
ctx.fillStyle = '#d946ef';  // Change to your preferred color
```

### Adjust Animation Speed

Modify the Matrix rain speed in `chat.js`:

```javascript
setInterval(draw, 33);  // Lower = faster, Higher = slower
```

### Disable CRT Effects

Remove or comment out CRT-related CSS in `styles.css`:

```css
/* .terminal::before {
    animation: flicker 0.15s infinite;
} */
```

## Troubleshooting

### Chat shows "No response from bot"

- Check browser console (F12) for errors
- Verify `N8N_WEBHOOK_URL` is set in Vercel
- Ensure n8n workflow is active
- Check n8n CORS settings

### CORS Errors

- Add your domain to n8n Allowed Origins
- Ensure no trailing slash in CORS setting
- Hard refresh browser (Ctrl+Shift+R)

### Response Format Issues

The app checks for responses in this order:
1. `data.text`
2. `data.output`
3. `data.response`
4. `data.message`

Adjust extraction logic in `chat.js` (line 122) if needed.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Inspired by The Matrix (1999)
- Built with assistance from [Claude Code](https://claude.com/claude-code)
- Powered by [n8n](https://n8n.io) workflow automation
- Deployed on [Vercel](https://vercel.com)

## Support

If you encounter any issues or have questions:

1. Check the [DEPLOYMENT.md](DEPLOYMENT.md) guide
2. Review the [CLAUDE.md](CLAUDE.md) development documentation
3. Open an issue on GitHub
