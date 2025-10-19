// Matrix Terminal Chatbot

class MatrixChat {
    constructor() {
        this.chatWindow = document.getElementById('chatWindow');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.isProcessing = false;

        this.init();
        this.createMatrixBackground();
    }

    init() {
        // Event listeners
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.isProcessing) {
                this.sendMessage();
            }
        });

        // Focus input on load
        this.messageInput.focus();
    }

    // Create Matrix digital rain background
    createMatrixBackground() {
        const matrixBg = document.getElementById('matrixBg');
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        matrixBg.appendChild(canvas);

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function draw() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#d946ef';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = letters[Math.floor(Math.random() * letters.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(draw, 33);

        // Resize canvas on window resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    async sendMessage() {
        const message = this.messageInput.value.trim();

        if (!message || this.isProcessing) return;

        // Validate webhook URL
        if (CONFIG.n8nWebhookUrl === 'YOUR_N8N_WEBHOOK_URL_HERE') {
            this.addMessage('system', 'ERROR: n8n webhook URL not configured. Please update config.js with your webhook URL.', true);
            return;
        }

        this.isProcessing = true;
        this.sendBtn.disabled = true;
        this.messageInput.value = '';

        // Display user message
        this.addMessage('user', message);

        // Show loading indicator
        const loadingId = this.addLoadingIndicator();

        try {
            // Send message to n8n webhook
            const response = await fetch(CONFIG.n8nWebhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'sendMessage',
                    chatInput: message,
                    sessionId: this.getSessionId(),
                }),
            });

            // Remove loading indicator
            this.removeLoadingIndicator(loadingId);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('n8n response:', data);

            // Extract bot response from n8n response format
            let botMessage = 'No response from bot';

            // Check if it's an array: [{ "text": "..." }]
            if (Array.isArray(data) && data.length > 0 && data[0].text) {
                botMessage = data[0].text;
            }
            // Check if it's an object with text property: { "text": "..." }
            else if (data.text) {
                botMessage = data.text;
            }
            // Fallback for other response formats
            else if (data.output || data.response || data.message) {
                botMessage = data.output || data.response || data.message;
            }

            console.log('Extracted message:', botMessage);

            // Display bot response with typing effect
            if (CONFIG.enableTypingEffect) {
                await this.addMessageWithTyping('bot', botMessage);
            } else {
                this.addMessage('bot', botMessage);
            }

        } catch (error) {
            console.error('Error communicating with n8n:', error);
            this.removeLoadingIndicator(loadingId);
            this.addMessage('error', `Connection error: ${error.message}. Please check your n8n webhook URL and ensure the workflow is active.`, true);
        } finally {
            this.isProcessing = false;
            this.sendBtn.disabled = false;
            this.messageInput.focus();
        }
    }

    addMessage(type, content, isError = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;

        if (isError) {
            messageDiv.className += ' message-error';
        }

        const timestamp = new Date().toLocaleTimeString();
        const sender = type === 'user' ? 'USER' : type === 'bot' ? 'SYSTEM' : 'ERROR';

        messageDiv.innerHTML = `
            <div class="message-header">[${timestamp}] ${sender}:</div>
            <div class="message-content">${this.escapeHtml(content)}</div>
        `;

        this.chatWindow.appendChild(messageDiv);
        this.scrollToBottom();
    }

    async addMessageWithTyping(type, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;

        const timestamp = new Date().toLocaleTimeString();
        const sender = type === 'user' ? 'USER' : 'SYSTEM';

        const headerDiv = document.createElement('div');
        headerDiv.className = 'message-header';
        headerDiv.textContent = `[${timestamp}] ${sender}:`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';

        messageDiv.appendChild(headerDiv);
        messageDiv.appendChild(contentDiv);
        this.chatWindow.appendChild(messageDiv);

        // Typing effect
        const escapedContent = this.escapeHtml(content);
        for (let i = 0; i < escapedContent.length; i++) {
            contentDiv.textContent += escapedContent[i];
            this.scrollToBottom();
            await this.sleep(CONFIG.typingDelay);
        }
    }

    addLoadingIndicator() {
        const loadingId = 'loading-' + Date.now();
        const messageDiv = document.createElement('div');
        messageDiv.id = loadingId;
        messageDiv.className = 'message message-bot';

        const timestamp = new Date().toLocaleTimeString();

        messageDiv.innerHTML = `
            <div class="message-header">[${timestamp}] SYSTEM:</div>
            <div class="message-content"><span class="loading">Processing...</span></div>
        `;

        this.chatWindow.appendChild(messageDiv);
        this.scrollToBottom();

        return loadingId;
    }

    removeLoadingIndicator(loadingId) {
        const loadingElement = document.getElementById(loadingId);
        if (loadingElement) {
            loadingElement.remove();
        }
    }

    scrollToBottom() {
        this.chatWindow.scrollTop = this.chatWindow.scrollHeight;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getSessionId() {
        // Get or create a session ID for conversation continuity
        let sessionId = localStorage.getItem('matrix-chat-session');
        if (!sessionId) {
            sessionId = 'session-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('matrix-chat-session', sessionId);
        }
        return sessionId;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize chat when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MatrixChat();
});
