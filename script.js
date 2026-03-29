/* =============================================
   THE GULLFAXI — Main JavaScript
   Scroll reveals, FAQ accordion, smooth scroll
   ============================================= */

// ===== Scroll Reveal via IntersectionObserver =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ===== FAQ Toggle =====
function toggleFaq(item) {
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');
    const isOpen = answer.classList.contains('open');
    
    // Close all others
    document.querySelectorAll('.faq-item').forEach(other => {
        other.querySelector('.faq-answer').classList.remove('open');
        other.querySelector('.faq-icon').classList.remove('rotated');
    });
    
    // Toggle current
    if (!isOpen) {
        answer.classList.add('open');
        icon.classList.add('rotated');
    }
}


// ===== Smooth Scroll for Nav Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Mobile Menu Toggle =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (mobileMenuBtn && mobileMenu) {
    let menuOpen = false;
    
    function toggleMobileMenu() {
        menuOpen = !menuOpen;
        if (menuOpen) {
            mobileMenu.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-4');
            mobileMenu.classList.add('opacity-100', 'translate-y-0');
            mobileMenuBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>';
        } else {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none', '-translate-y-4');
            mobileMenu.classList.remove('opacity-100', 'translate-y-0');
            mobileMenuBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16m-7 6h7"/></svg>';
        }
    }
    
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuOpen) toggleMobileMenu();
        });
    });
}

// ===== Contact Form Submission =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show Toast Notification
        const toast = document.getElementById('toast');
        toast.classList.remove('translate-x-[120%]');
        
        // Hide Toast after 3.5 seconds
        setTimeout(() => {
            toast.classList.add('translate-x-[120%]');
        }, 3500);
        
        // Reset form
        this.reset();
    });
}

// ===== Chat Widget Toggle =====
const chatToggleBtn = document.getElementById('chatToggleBtn');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatWindow = document.getElementById('chatWindow');

if (chatToggleBtn && closeChatBtn && chatWindow) {
    const toggleChat = () => {
        const isHidden = chatWindow.classList.contains('opacity-0');
        if (isHidden) {
            chatWindow.classList.remove('opacity-0', 'pointer-events-none');
            chatWindow.classList.add('chat-window-open');
            chatToggleBtn.classList.add('scale-0', 'opacity-0');
        } else {
            chatWindow.classList.remove('chat-window-open');
            chatWindow.classList.add('opacity-0', 'pointer-events-none');
            chatToggleBtn.classList.remove('scale-0', 'opacity-0');
        }
    };
    chatToggleBtn.addEventListener('click', toggleChat);
    closeChatBtn.addEventListener('click', toggleChat);
}

// ===== AI Chat Integration (Webhook) =====
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

const WEBHOOK_URL = "https://gullfaxi.app.n8n.cloud/webhook/c0e22557-32b9-4811-b423-1956296ae8d3";

// Session history for the webhook
let messageHistory = [];

function createMessageHTML(role, text) {
    if (role === 'ai') {
        return `
            <div class="flex items-end gap-2 max-w-[85%] chat-message-animate">
                <div class="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center flex-shrink-0 shadow-md">
                    <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.792 0-5.484-.453-8.135-1.33-1.717-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>
                </div>
                <div class="bg-white border border-accent-border/50 p-3.5 rounded-2xl rounded-bl-none text-[15px] leading-relaxed text-navy shadow-[0_4px_12px_rgba(0,0,0,0.03)] whitespace-pre-wrap">${text}</div>
            </div>
        `;
    } else {
        return `
            <div class="flex items-end justify-end gap-2 max-w-[85%] self-end chat-message-animate">
                <div class="bg-gradient-to-r from-primary to-orange-500 text-white p-3.5 rounded-2xl rounded-br-none text-[15px] leading-relaxed shadow-[0_4px_12px_rgba(255,162,41,0.2)] whitespace-pre-wrap">${text}</div>
            </div>
        `;
    }
}

function createTypingIndicator() {
    return `
        <div id="typingIndicator" class="flex items-end gap-2 max-w-[85%] chat-message-animate">
            <div class="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center flex-shrink-0 shadow-md">
                <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.792 0-5.484-.453-8.135-1.33-1.717-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>
            </div>
            <div class="bg-white border border-accent-border/50 p-4 rounded-2xl rounded-bl-none shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex items-center gap-1.5 h-[46px]">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
}

async function sendMessage(text) {
    if (!text.trim()) return;
    
    // Add user message to UI
    chatMessages.insertAdjacentHTML('beforeend', createMessageHTML('user', text));
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Disable input while generating
    chatInput.disabled = true;
    chatSendBtn.disabled = true;
    chatSendBtn.classList.add('opacity-50');
    
    // Add user message to history
    messageHistory.push({ role: "user", text: text });
    
    // Show typing indicator
    chatMessages.insertAdjacentHTML('beforeend', createTypingIndicator());
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    try {
        // Send a simple generic payload to the webhook
        const payload = {
            message: text,
            history: messageHistory
        };

        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
        
        let aiReply = "Sorry, I received an empty response.";
        
        // Handle n8n webhook response (could be JSON or raw text)
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            const data = await response.json();
            // Try to extract text from common n8n return formats
            if (Array.isArray(data) && data.length > 0) {
                aiReply = data[0].output || data[0].text || data[0].message || data[0].response || JSON.stringify(data[0]);
            } else if (data) {
                aiReply = data.output || data.text || data.message || data.response || JSON.stringify(data);
            }
        } else {
            // Raw text response
            aiReply = await response.text();
            if (!aiReply.trim()) aiReply = "Success! (No text returned)";
        }

        const typingEl = document.getElementById('typingIndicator');
        if (typingEl) typingEl.remove();
        
        if (response.ok) {
            // Add AI response to history
            messageHistory.push({ role: "ai", text: aiReply });
            chatMessages.insertAdjacentHTML('beforeend', createMessageHTML('ai', aiReply));
        } else {
            console.error("Webhook Error Response:", aiReply);
            chatMessages.insertAdjacentHTML('beforeend', createMessageHTML('ai', `Webhook Error: ${response.status} ${response.statusText}`));
        }
    } catch (error) {
        const typingEl = document.getElementById('typingIndicator');
        if (typingEl) typingEl.remove();
        chatMessages.insertAdjacentHTML('beforeend', createMessageHTML('ai', 'Network connection error. Please check your internet and try again.'));
        console.error("Chat API Error:", error);
    } finally {
        chatMessages.scrollTop = chatMessages.scrollHeight;
        chatInput.disabled = false;
        chatSendBtn.disabled = false;
        chatSendBtn.classList.remove('opacity-50');
        chatInput.focus();
    }
}

// Initialization
if (chatMessages) {
    chatMessages.insertAdjacentHTML('beforeend', createMessageHTML('ai', "Hi! I'm your THE GULLFAXI AI assistant. How can I help you today?"));
    
    if (chatSendBtn && chatInput) {
        chatSendBtn.addEventListener('click', () => sendMessage(chatInput.value));
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage(chatInput.value);
            }
        });
    }
}
