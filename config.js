// Configuration

const CONFIG = {
    // API endpoint for chat (Vercel serverless function)
    // This proxies to n8n webhook securely without exposing the webhook URL
    n8nWebhookUrl: '/api/chat',

    // Chat settings
    typingDelay: 50,  // Delay between characters for typing effect (ms)
    enableTypingEffect: true,  // Set to false to disable typing animation
};
