const guestbookForm = document.getElementById('guestbook-form');
const guestbookMessages = document.getElementById('guestbook-messages');

// Load existing messages from local storage
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('guestbookMessages')) || [];
    messages.forEach(message => {
        displayMessage(message);
    });
}

// Display a message in the guestbook
function displayMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('guestbook-message');
    messageElement.textContent = message;
    guestbookMessages.appendChild(messageElement);
}

// Handle form submission
guestbookForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const messageInput = document.getElementById('message-input');
    const message = messageInput.value.trim();

    if (message) {
        displayMessage(message);
        saveMessage(message);
        messageInput.value = '';
    }
});

// Save message to local storage
function saveMessage(message) {
    const messages = JSON.parse(localStorage.getItem('guestbookMessages')) || [];
    messages.push(message);
    localStorage.setItem('guestbookMessages', JSON.stringify(messages));
}

// Initialize guestbook
loadMessages();