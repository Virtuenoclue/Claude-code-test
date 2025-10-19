# Deployment Guide

## Environment Variables

You need to set the following environment variable in Vercel:

### Required Environment Variables

| Variable Name | Description | Example Value |
|--------------|-------------|---------------|
| `N8N_WEBHOOK_URL` | Your n8n webhook endpoint URL | `https://n8n.accendia.live/webhook/0f10c7b8-a302-4416-94fa-6363f148489a` |

## Vercel Deployment Steps

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Matrix terminal chatbot"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

#### Option A: Via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure environment variables:
   - Click "Environment Variables"
   - Add `N8N_WEBHOOK_URL` with your webhook URL
   - Set it for Production, Preview, and Development
5. Click "Deploy"

#### Option B: Via Vercel CLI
```bash
# Install Vercel CLI (if not installed)
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variable
vercel env add N8N_WEBHOOK_URL
# Paste your n8n webhook URL when prompted
# Select Production, Preview, and Development

# Deploy to production
vercel --prod
```

### 3. Configure n8n CORS

After deployment, update your n8n workflow:
1. Go to your n8n workflow
2. Click on the webhook/trigger node
3. Update **Allowed Origins (CORS)** to include your Vercel URL:
   ```
   https://your-app.vercel.app
   ```
4. Save and activate the workflow

## Security Notes

- ✅ The n8n webhook URL is **NOT** exposed in the client-side code
- ✅ All requests are proxied through the Vercel serverless function
- ✅ The webhook URL is stored securely in Vercel environment variables
- ✅ `.gitignore` prevents committing sensitive data

## Project Structure

```
.
├── api/
│   └── chat.js          # Vercel serverless function (n8n proxy)
├── index.html           # Main HTML file
├── styles.css           # Styling
├── chat.js              # Client-side chat logic
├── config.js            # Configuration (API endpoint only)
├── vercel.json          # Vercel configuration
├── .gitignore           # Git ignore file
└── DEPLOYMENT.md        # This file
```

## Testing Locally with Vercel Dev

To test the serverless function locally:

```bash
# Install Vercel CLI
npm i -g vercel

# Set local environment variable
vercel env pull

# Or manually create .env file:
echo "N8N_WEBHOOK_URL=your-webhook-url" > .env

# Run Vercel dev server
vercel dev
```

Then visit `http://localhost:3000`

## Troubleshooting

### Chat shows "No response from bot"
- Check browser console for errors
- Verify environment variable is set in Vercel
- Ensure n8n workflow is active
- Check n8n CORS settings include your Vercel domain

### CORS errors
- Add your Vercel domain to n8n's Allowed Origins
- Ensure no trailing slash in the CORS setting
- Clear browser cache (Ctrl+Shift+R)

### 500 Server Error
- Check Vercel function logs: `vercel logs`
- Verify `N8N_WEBHOOK_URL` environment variable is set
- Test n8n webhook directly with curl to ensure it's working
