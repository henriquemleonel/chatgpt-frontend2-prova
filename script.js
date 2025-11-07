const conversationList = [];

const conversations = {
    consultas: []
};
let currentId = 1;

const chatBox =
    document.getElementById('chat-box');
const chatList =
    document.getElementById('chat-list');
const userInput =
    document.getElementById('user-input');
const sendButton =
    document.getElementById('send-button');
const sidebarToggle =
    document.getElementById('sidebar-toggle');
const modeToggle =
    document.getElementById('mode-toggle-checkbox');
const sidebar =
    document.querySelector('.sidebar');

// Add these at the top with other constants
const chatHistory = [];

modeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode');
});

sendButton.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const newConversationBtn =
        document.getElementById('new-chat');
    const conversationContent =
        document.getElementById('conversation-status');
    const sidebarToggle =
        document.getElementById('sidebar-toggle');
    const sidebarToggleIcon = document.getElementById('sidebar-toggle-icon');
    const chatContainer =
        document.querySelector('.chat-container');

    sidebarToggle.addEventListener('click', function () {
        const sidebar = document.getElementById('sidebar-content');
        const sidebarToggleIcon = document.getElementById('sidebar-toggle-icon');

        if (sidebar.classList.contains('collapsed')) {
            sidebar.classList.remove('collapsed');
            sidebarToggleIcon.style.transform = 'rotate(180deg)';
        } else {
            sidebar.classList.add('collapsed');
            sidebarToggleIcon.style.transform = 'rotate(0deg)';
        }
    });

    newConversationBtn.addEventListener('click', function () {
        conversationContent.textContent = "New Conversation Started!";
    });

    modeToggleCheckbox.addEventListener('change', function () {
        chatContainer.classList.toggle('light-mode');
        chatContainer.classList.toggle('dark-mode');
    });
});

function sendMessage() {
    const message = userInput.value.trim();
    if (message !== '') {

        const conversation = {
            id: currentId,
            pergunta: message,
            messages: []
        };
        
        conversation.messages.push({
            sender: 'user',
            content: message
        });

        conversations.consultas.push({
            id: currentId,
            pergunta: message
        });

        chatHistory.push(conversation);
        
        // Add to sidebar and attach click event
        adicionarItemLista('chat-list', message, currentId);
        
        appendMessage('user', message);
        getResponse(message, currentId);
        userInput.value = '';
        currentId++;
        
        console.log(chatHistory);
    }
}

function adicionarItemLista(ulId, texto, conversationId) {
    const ul = document.getElementById(ulId);
    if (ul) {
        const chatListItem = document.createElement('div');
        chatListItem.classList.add('chat-list-item');
        chatListItem.textContent = texto;
        chatListItem.dataset.conversationId = conversationId;
        
        chatListItem.addEventListener('click', () => loadConversation(conversationId));
        
        ul.appendChild(chatListItem);
    } else {
        console.error('Elemento UL não encontrado.');
    }
}

// Add new function to load conversation
function loadConversation(conversationId) {
    const conversation = chatHistory.find(conv => conv.id === conversationId);
    if (conversation) {
        // Clear current chat box
        chatBox.innerHTML = '';
        
        // Load all messages from the conversation
        conversation.messages.forEach(msg => {
            appendMessage(msg.sender, msg.content);
        });
    }
}

function appendMessage(sender, message) {
    const p = document.createElement('p');
    p.textContent = `${sender}: ${message}`;
    chatBox.appendChild(p);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getResponse(message, conversationId) {
    let response;
    const greetings = ["Ola!", "Estou aqui!", "Oi!", "Bem vindo!"];
    response = getRandomElement(greetings);

    setTimeout(() => {
        appendMessage('ChatGPT', response);
        
        // Add bot response to chat history
        const conversation = chatHistory.find(conv => conv.id === conversationId);
        if (conversation) {
            conversation.messages.push({
                sender: 'ChatGPT',
                content: response
            });
        }
    }, 1000);
}


function getRandomElement(array) {
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
}

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
getResponse('Ola');