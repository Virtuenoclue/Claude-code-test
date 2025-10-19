// Vercel Serverless Function - Proxy to n8n webhook
// This keeps your n8n webhook URL secret and secure

export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // Get the n8n webhook URL from environment variable
    const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

    if (!N8N_WEBHOOK_URL) {
        console.error('N8N_WEBHOOK_URL environment variable not set');
        return res.status(500).json({ error: 'Server configuration error' });
    }

    try {
        // Forward the request to n8n
        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(req.body),
        });

        if (!response.ok) {
            throw new Error(`n8n webhook returned status: ${response.status}`);
        }

        const data = await response.json();

        // Return the n8n response to the client
        res.status(200).json(data);

    } catch (error) {
        console.error('Error calling n8n webhook:', error);
        res.status(500).json({
            error: 'Failed to process request',
            message: error.message
        });
    }
}
