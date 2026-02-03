// Demo Chat Simulation
const messages = [
    { type: 'out', text: 'Where is the best coffee near me?' },
    { type: 'in', text: 'Thinking...' },
    { type: 'in', text: 'Found it! ☕ "Brew Lab" is 0.2 miles away. 4.8 stars. Would you like directions?' },
    { type: 'out', text: 'Yes, please!' },
    { type: 'in', text: 'Sending location... 📍' }
];

const chatContainer = document.getElementById('chat-demo');
let msgIndex = 0;

function addMessage(msg) {
    const div = document.createElement('div');
    div.className = `message ${msg.type}`;
    div.textContent = msg.text;
    chatContainer.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function runDemo() {
    if (msgIndex >= messages.length) {
        setTimeout(() => {
            chatContainer.innerHTML = '';
            msgIndex = 0;
            runDemo();
        }, 3000);
        return;
    }

    const msg = messages[msgIndex];
    addMessage(msg);
    msgIndex++;

    const delay = msg.type === 'out' ? 1000 : 2000;
    setTimeout(runDemo, delay);
}

// Start the demo loop
setTimeout(runDemo, 1000); // Initial delay


// Link Generator Logic
const queryInput = document.getElementById('queryInput');
const generateBtn = document.getElementById('generateBtn');
const resultArea = document.getElementById('resultArea');
const generatedLinkSpan = document.getElementById('generatedLink');
const copyBtn = document.getElementById('copyBtn');
const qrContainer = document.getElementById('qrcode');

// Replace this with your actual Bino number if you have one
const BINO_NUMBER = "15550123456"; 

// DISCOVERY ENGINE / SURPRISE ME FEATURE
const discoveryQueries = [
    "Explain Quantum Physics like I'm 5",
    "Best sushi restaurants open now 🍣",
    "Python script to sort files by date 🐍",
    "Write a haiku about coffee ☕",
    "Flight prices to Tokyo in November ✈️",
    "Recipe for 5-minute mug cake 🎂",
    "Summary of the book 'Atomic Habits'",
    "Translate 'Where is the library' to Spanish",
    "History of the internet in 3 bullet points"
];

const surpriseBtn = document.getElementById('surpriseBtn');

if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => {
        const randomQuery = discoveryQueries[Math.floor(Math.random() * discoveryQueries.length)];
        
        // Simple animation effect
        queryInput.style.transform = "scale(0.98)";
        setTimeout(() => queryInput.style.transform = "scale(1)", 100);
        
        queryInput.value = randomQuery;
    });
}

generateBtn.addEventListener('click', () => {
    const query = queryInput.value.trim();
    if (!query) return;

    const encodedQuery = encodeURIComponent(query);
    const link = `https://wa.me/${BINO_NUMBER}?text=${encodedQuery}`;

    generatedLinkSpan.textContent = link;
    resultArea.classList.remove('hidden');

     // Scroll to result smoothly
     resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Generate QR Code
    qrContainer.innerHTML = ''; // Clear previous
    new QRCode(qrContainer, {
        text: link,
        width: 128,
        height: 128,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
});

copyBtn.addEventListener('click', () => {
    const link = generatedLinkSpan.textContent;
    navigator.clipboard.writeText(link).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
});
