const chatBox = document.getElementById('chat-box');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

// Add welcome message when page loads
window.addEventListener('load', () => {
    addMessage('ai', 'Hello! I\'m here to help you. How are you feeling today?');
});

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const message = userInput.value.trim();
    if (!message) return;

    addMessage('user', message);
    userInput.value = '';

    // Simulate AI response for demo purposes
    // In a real app, this would connect to an AI backend
    setTimeout(() => {
        const responses = [
            "I understand how you're feeling. Can you tell me more about that?",
            "That sounds challenging. How long have you been feeling this way?",
            "Thank you for sharing that with me. What would be most helpful right now?",
            "I hear you. It's okay to feel this way. What's one small thing that might help?",
            "That's a valid feeling. Have you tried talking to someone about this?",
            "I appreciate you opening up. What do you think triggered these feelings?",
            "You're not alone in feeling this way. What would support look like for you?",
            "That sounds really difficult. How can I best support you right now?"
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage('ai', randomResponse);
    }, 1000);
});

function addMessage(role, text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    messageDiv.textContent = `${role === 'user' ? 'You' : 'AI'}: ${text}`;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Allow Enter key to submit
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        chatForm.dispatchEvent(new Event('submit'));
    }
});