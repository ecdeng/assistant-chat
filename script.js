// API Configuration
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-preview:generateContent';

// DOM Elements
const apiKeySection = document.getElementById('apiKeySection');
const apiKeyInput = document.getElementById('apiKeyInput');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const imageInput = document.getElementById('imageInput');
const imageButton = document.getElementById('imageButton');
const imagePreviewContainer = document.getElementById('imagePreviewContainer');

// State
let apiKey = null;
let isWaitingForResponse = false;
let attachedImages = [];

// System instruction - customize this to change Gemini's behavior
const SYSTEM_INSTRUCTION = "You are a helpful and friendly AI assistant. Be concise, clear, and conversational in your responses.";

// API key from build-time environment variable (injected by build script)
// This will be replaced during build if GEMINI_API_KEY env var is set
const BUILD_API_KEY = '{{GEMINI_API_KEY}}';

// Initialize
function init() {
    // Priority: 1) Build-time API key, 2) Saved in localStorage, 3) Show input UI
    if (BUILD_API_KEY && BUILD_API_KEY !== '{{GEMINI_API_KEY}}' && BUILD_API_KEY.trim() !== '') {
        // Use build-time API key
        apiKey = BUILD_API_KEY;
        localStorage.setItem('gemini_api_key', BUILD_API_KEY);
        apiKeySection.classList.add('hidden');
        messageInput.focus();
    } else {
        // Check for saved API key
        const savedApiKey = localStorage.getItem('gemini_api_key');
        if (savedApiKey) {
            apiKey = savedApiKey;
            apiKeySection.classList.add('hidden');
            messageInput.focus();
        } else {
            apiKeySection.classList.remove('hidden');
        }
    }

    // Event listeners
    saveApiKeyBtn.addEventListener('click', saveApiKey);
    apiKeyInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveApiKey();
        }
    });

    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!sendButton.disabled && !isWaitingForResponse) {
                sendMessage();
            }
        }
    });

    messageInput.addEventListener('input', () => {
        // Auto-resize textarea
        messageInput.style.height = 'auto';
        messageInput.style.height = Math.min(messageInput.scrollHeight, 120) + 'px';
        
        // Enable/disable send button
        updateSendButtonState();
    });

    // Image handling
    imageButton.addEventListener('click', () => {
        imageInput.click();
    });

    imageInput.addEventListener('change', handleImageSelect);
    
    // Paste image support
    messageInput.addEventListener('paste', handleImagePaste);
    document.addEventListener('paste', handleImagePaste);

    // Focus input when API key is saved
    if (apiKey) {
        messageInput.focus();
    }
}

function updateSendButtonState() {
    const hasText = messageInput.value.trim().length > 0;
    const hasImages = attachedImages.length > 0;
    sendButton.disabled = (!hasText && !hasImages) || isWaitingForResponse;
}

function handleImageSelect(e) {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        if (file.type.startsWith('image/')) {
            addImagePreview(file);
        }
    });
    e.target.value = ''; // Reset input
}

function handleImagePaste(e) {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let item of items) {
        if (item.type.startsWith('image/')) {
            e.preventDefault();
            const file = item.getAsFile();
            if (file) {
                addImagePreview(file);
            }
        }
    }
}

function addImagePreview(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = {
            file: file,
            dataUrl: e.target.result,
            base64: e.target.result.split(',')[1],
            mimeType: file.type
        };
        attachedImages.push(imageData);
        renderImagePreview();
        updateSendButtonState();
    };
    reader.readAsDataURL(file);
}

function renderImagePreview() {
    imagePreviewContainer.innerHTML = '';
    attachedImages.forEach((imageData, index) => {
        const preview = document.createElement('div');
        preview.className = 'image-preview-item';
        preview.innerHTML = `
            <img src="${imageData.dataUrl}" alt="Preview" />
            <button class="remove-image" data-index="${index}">×</button>
        `;
        imagePreviewContainer.appendChild(preview);
    });

    // Add remove handlers
    imagePreviewContainer.querySelectorAll('.remove-image').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            attachedImages.splice(index, 1);
            renderImagePreview();
            updateSendButtonState();
        });
    });
}

function addImageToMessage(messageDiv, imageData) {
    const imageDiv = document.createElement('div');
    imageDiv.className = 'message-image';
    const img = document.createElement('img');
    img.src = imageData.dataUrl;
    img.alt = 'Sent image';
    imageDiv.appendChild(img);
    messageDiv.insertBefore(imageDiv, messageDiv.firstChild);
}

function saveApiKey() {
    const key = apiKeyInput.value.trim();
    if (!key) {
        alert('Please enter your API key');
        return;
    }
    
    apiKey = key;
    localStorage.setItem('gemini_api_key', key);
    apiKeySection.classList.add('hidden');
    messageInput.focus();
}

function addMessage(text, isSent = false, images = []) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-bubble ${isSent ? 'sent' : 'received'}`;
    
    // Add images if any
    if (images.length > 0) {
        images.forEach(imageData => {
            const imageDiv = document.createElement('div');
            imageDiv.className = 'message-image';
            const img = document.createElement('img');
            img.src = imageData.dataUrl;
            img.alt = 'Image';
            imageDiv.appendChild(img);
            messageDiv.appendChild(imageDiv);
        });
    }
    
    // Add text if any
    if (text) {
        const textDiv = document.createElement('div');
        textDiv.className = 'message-text';
        textDiv.textContent = text;
        messageDiv.appendChild(textDiv);
    }
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = getCurrentTime();
    
    messageDiv.appendChild(timeDiv);
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

function addTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    messagesContainer.appendChild(typingDiv);
    scrollToBottom();
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${ampm}`;
}

async function sendMessage() {
    const message = messageInput.value.trim();
    const imagesToSend = [...attachedImages];
    
    if ((!message && imagesToSend.length === 0) || isWaitingForResponse || !apiKey) {
        return;
    }

    // Add user message to chat
    addMessage(message, true, imagesToSend);
    
    // Clear input and images
    messageInput.value = '';
    messageInput.style.height = 'auto';
    attachedImages = [];
    renderImagePreview();
    sendButton.disabled = true;
    isWaitingForResponse = true;

    // Show typing indicator
    addTypingIndicator();

    try {
        // Build parts array with images and text
        const parts = [];
        
        // Add images first (as per docs recommendation)
        imagesToSend.forEach(imageData => {
            parts.push({
                inline_data: {
                    mime_type: imageData.mimeType,
                    data: imageData.base64
                }
            });
        });
        
        // Add text if provided
        if (message) {
            parts.push({
                text: message
            });
        }

        // Build request body with system instruction
        const requestBody = {
            contents: [{
                parts: parts
            }]
        };

        // Add system instruction if defined
        if (SYSTEM_INSTRUCTION) {
            requestBody.system_instruction = {
                parts: [{
                    text: SYSTEM_INSTRUCTION
                }]
            };
        }

        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to get response from Gemini');
        }

        const data = await response.json();
        removeTypingIndicator();

        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            const responseText = data.candidates[0].content.parts[0].text;
            addMessage(responseText, false);
        } else {
            throw new Error('Unexpected response format from Gemini');
        }
    } catch (error) {
        removeTypingIndicator();
        console.error('Error:', error);
        
        let errorMessage = 'Sorry, I encountered an error. ';
        if (error.message.includes('API_KEY')) {
            errorMessage += 'Please check your API key and try again.';
        } else if (error.message.includes('quota') || error.message.includes('429')) {
            errorMessage += 'API quota exceeded. Please try again later.';
        } else {
            errorMessage += error.message || 'Please try again.';
        }
        
        addMessage(errorMessage, false);
    } finally {
        isWaitingForResponse = false;
        updateSendButtonState();
        messageInput.focus();
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);

