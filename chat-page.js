// chat-page.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Retrieve Setup Data from Session Storage
    const setupDataRaw = sessionStorage.getItem('agentSetup');
    let setupData = null;

    if (setupDataRaw) {
        setupData = JSON.parse(setupDataRaw);
        initializeChat(setupData);
    } else {
        // Fallback if user navigates directly or session expires
        const fallbackData = {
            agentName: "Study Buddy",
            course: "General Study",
            level: "Intermediate",
            fileContext: "No files uploaded."
        };
        initializeChat(fallbackData);
    }

    // Event listener for sending a message
    document.getElementById('send-btn').addEventListener('click', sendMessage);
    document.getElementById('user-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});

function initializeChat(data) {
    const agentNameDisplay = document.getElementById('agent-name-display');
    const contextDisplay = document.getElementById('chat-context-display');
    
    // Update Agent Name and Context
    agentNameDisplay.textContent = data.agentName;
    contextDisplay.textContent = `${data.course} | ${data.level}`;

    // Generate the initial greeting
    const greeting = `Hello! I am ${data.agentName}, your specialized AI assistant for **${data.course}** at the **${data.level}** level. We're ready to start! How can I help you today?`;
    
    // Display the initial greeting
    displayMessage('agent', greeting);
}

function displayMessage(sender, text) {
    const chatMessages = document.getElementById('chat-messages');
    
    const messageContainer = document.createElement('div');
    messageContainer.classList.add('message', `${sender}-message`);
    
    const messageText = document.createElement('p');
    // Using innerHTML allows the greeting to be bolded (e.g., **FSD**)
    messageText.innerHTML = text; 
    
    messageContainer.appendChild(messageText);
    chatMessages.appendChild(messageContainer);
    
    // Scroll to the bottom of the chat window
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
    const inputField = document.getElementById('user-input');
    const userText = inputField.value.trim();

    if (userText === '') return;

    // 1. Display User Message
    displayMessage('user', userText);

    // 2. Clear Input Field
    inputField.value = '';

    // 3. (Placeholder) Generate Agent Response
    // In a real application, you would send userText to an API here.
    // We will just use a simple placeholder response for the demo.
    setTimeout(() => {
        const agentResponse = "That's a great question! Based on your setup, let's break down that concept. What specific part are you struggling with?";
        displayMessage('agent', agentResponse);
    }, 1000); 
}