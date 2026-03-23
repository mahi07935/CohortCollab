// agent-dashboard.js 

// **1. CONFIGURATION: DEPLOYED CLOUD FUNCTION URL**
const CLOUD_FUNCTION_URL = "https://us-central1-cohortcollab-auth.cloudfunctions.net/ai-study-agent";

// ... (DOM Element Selectors and Context Retrieval remain the same as previous) ...
const chatWindow = document.getElementById('chat-window');
const chatInput = document.getElementById('chat-input');
const sendButton = document.getElementById('send-btn');
const agentNameDisplay = document.getElementById('agent-name-display');
const currentCourseDisplay = document.getElementById('current-course-display'); 
const currentLevelDisplay = document.getElementById('current-level-display'); 

const context = {
    course: localStorage.getItem('selectedCourse'),
    level: localStorage.getItem('selectedLevel'),
    agentName: localStorage.getItem('agentName') || 'AI Study Agent'
};

// **4. Helper Function to Display Messages**
function displayMessage(text, sender) {
    if (!chatWindow) return;

    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message', `${sender}-message`);
    
    if (sender === 'ai') {
        const formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
        messageElement.innerHTML = formattedText;
    } else {
        messageElement.textContent = text;
    }

    chatWindow.appendChild(messageElement);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// **5. Core Function to Send Message and Call Cloud Function**
async function sendMessage() {
    const message = chatInput.value.trim();
    if (message === "") return;

    // ... (User message display and action determination remain the same) ...
    displayMessage(message, "user");
    chatInput.value = ''; 

    let action = '';
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('study plan') || lowerMessage.includes('plan')) {
        action = 'plan';
    } else if (lowerMessage.includes('quiz') || lowerMessage.includes('test')) {
        action = 'quiz';
    } else {
        displayMessage(`I am a specialized agent. Please ask me to 'Generate Study Plan' or 'Generate Quiz'.`, "ai");
        return;
    }

    // **CRITICAL FIX: Adding two separate classes instead of one string with a space**
    const loadingMessageElement = document.createElement('div');
    loadingMessageElement.classList.add('chat-message', 'ai-message', 'loading-message');
    loadingMessageElement.textContent = `AI Agent is generating a ${action} for ${context.course}...`;
    chatWindow.appendChild(loadingMessageElement);
    chatWindow.scrollTop = chatWindow.scrollHeight;


    // 3. Prepare payload for Cloud Function
    const payload = {
        action: action,
        course: context.course,
        level: context.level
    };

    // 4. Call the Deployed Cloud Function
    try {
        const response = await fetch(CLOUD_FUNCTION_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        const result = await response.json();

        // Remove loading message
        if (loadingMessageElement) loadingMessageElement.remove();

        if (response.ok && result.success) {
            
            displayMessage(result.output, "ai");
            
            // **STUDY PLAN DASHBOARD INTEGRATION**
            if (action === 'plan') {
                localStorage.setItem('generatedStudyPlan', result.output);
                displayMessage("✅ Study Plan generated and saved! Check the separate **Study Plan** dashboard for your full 4-week agenda.", "ai");
            }
            
        } else {
            displayMessage(`Error: ${result.error || 'The AI service failed to generate a response.'}`, "ai");
            console.error('Cloud Function Error:', result.error);
        }
    } catch (error) {
        displayMessage(`Network Error: Could not connect to the AI Agent server. ${error.message}`, "ai");
        console.error('Fetch Error:', error);
    }
}

// ... (Event Listeners and Initial Load Message remain the same as previous) ...
if (sendButton) sendButton.addEventListener('click', sendMessage);
if (chatInput) chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault(); 
        sendMessage();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    if (chatWindow) { 
        if (agentNameDisplay) agentNameDisplay.textContent = context.agentName;
        if (currentCourseDisplay) currentCourseDisplay.textContent = context.course;
        if (currentLevelDisplay) currentLevelDisplay.textContent = context.level;
        
        displayMessage(`Hello! I'm ${context.agentName}. I'm ready to create a Study Plan or Quiz for your ${context.course} (${context.level} level).`, "ai");
    }
});