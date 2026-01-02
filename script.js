// Simple Chatbot Toggle
const chatToggle = document.getElementById('chat-toggle');
chatToggle.addEventListener('click', () => {
    alert("Adarsh's AI Assistant is currently initializing! Ask me about his .NET skills later.");
});

// Scroll Reveal Logic
window.addEventListener('scroll', () => {
    const header = document.querySelector('header nav');
    if (window.scrollY > 50) {
        header.classList.add('shadow-2xl', 'bg-slate-900/80');
    } else {
        header.classList.remove('shadow-2xl', 'bg-slate-900/80');
    }
});