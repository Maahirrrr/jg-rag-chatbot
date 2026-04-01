/**
 * JG University — Chatbot App Logic
 * Powered by Groq API (llama-3.3-70b-versatile)
 */

// ── State ──────────────────────────────────────────────────────
const state = {
  messages: [],       // { role: 'user'|'assistant', content: string }[]
  chatHistories: [],
  currentChatId: null,
  isTyping: false
};

// ── DOM References ─────────────────────────────────────────────
const $ = id => document.getElementById(id);
const dom = {
  sidebar: $('sidebar'),
  menuBtn: $('menuBtn'),
  sidebarClose: $('sidebarClose'),
  newChatBtn: $('newChatBtn'),
  welcomeScreen: $('welcomeScreen'),
  messagesList: $('messagesList'),
  messagesContainer: $('messagesContainer'),
  userInput: $('userInput'),
  sendBtn: $('sendBtn'),
  charCount: $('charCount'),
  clearBtn: $('clearBtn'),
  chatHistory: $('chatHistory'),
  particleField: $('particleField'),
  apiModal: $('apiModal'),
  apiKeyInput: $('apiKeyInput'),
  apiKeySave: $('apiKeySave'),
  apiKeyCancel: $('apiKeyCancel'),
  apiKeyToggle: $('apiKeyToggle'),
  apiStatus: $('apiStatus')
};

// ── Particles ──────────────────────────────────────────────────
function initParticles() {
  const count = window.innerWidth > 768 ? 30 : 15;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      width: ${Math.random() * 2 + 1}px;
      height: ${Math.random() * 2 + 1}px;
      background: rgba(${108 + Math.random() * 60}, ${99 + Math.random() * 60}, 255, ${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 20 + 15}s linear infinite;
      animation-delay: -${Math.random() * 20}s;
    `;
    dom.particleField.appendChild(p);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0% { transform: translateY(100vh) translateX(0); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100px) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 100}px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// ── Sidebar ────────────────────────────────────────────────────
let overlay = null;

function openSidebar() {
  dom.sidebar.classList.add('open');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeSidebar);
  }
  overlay.classList.add('visible');
}

function closeSidebar() {
  dom.sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('visible');
}

dom.menuBtn.addEventListener('click', openSidebar);
dom.sidebarClose.addEventListener('click', closeSidebar);

// ── Quick Buttons & Suggestions ────────────────────────────────
document.querySelectorAll('.quick-btn, .suggestion-card').forEach(btn => {
  btn.addEventListener('click', () => {
    const question = btn.getAttribute('data-q');
    if (question) {
      if (window.innerWidth < 900) closeSidebar();
      dom.userInput.value = question;
      updateCharCount();
      handleSend();
    }
  });
});

dom.newChatBtn.addEventListener('click', () => {
  clearChat();
  if (window.innerWidth < 900) closeSidebar();
});

// ── Input Handling ─────────────────────────────────────────────
function updateCharCount() {
  const val = dom.userInput.value;
  dom.charCount.textContent = `${val.length} / 500`;
  dom.sendBtn.disabled = val.trim().length === 0 || !window.groqClient.hasApiKey();
}

dom.userInput.addEventListener('input', () => {
  updateCharCount();
  dom.userInput.style.height = 'auto';
  dom.userInput.style.height = Math.min(dom.userInput.scrollHeight, 160) + 'px';
});

dom.userInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!dom.sendBtn.disabled && !state.isTyping) handleSend();
  }
});

dom.sendBtn.addEventListener('click', () => {
  if (!dom.sendBtn.disabled && !state.isTyping) handleSend();
});

dom.clearBtn.addEventListener('click', () => {
  if (state.messages.length > 0) {
    if (confirm('Clear this conversation?')) clearChat();
  }
});

// ── API Key Modal ──────────────────────────────────────────────
function openApiModal() {
  dom.apiModal.classList.add('visible');
  dom.apiKeyInput.value = window.groqClient.apiKey ? window.groqClient.apiKey : '';
  dom.apiKeyInput.focus();
}

function closeApiModal() {
  dom.apiModal.classList.remove('visible');
}

function updateApiStatus() {
  const hasKey = window.groqClient.hasApiKey();
  if (dom.apiStatus) {
    dom.apiStatus.textContent = hasKey ? '🟢 Groq API Connected' : '🔴 API Key Required';
    dom.apiStatus.style.color = hasKey ? 'var(--accent-2)' : '#ff6b6b';
  }
  // Update send button state
  if (dom.userInput.value.trim().length > 0) {
    dom.sendBtn.disabled = !hasKey;
  }
}

dom.apiKeyToggle.addEventListener('click', openApiModal);

dom.apiKeySave.addEventListener('click', () => {
  const key = dom.apiKeyInput.value.trim();
  if (!key) {
    dom.apiKeyInput.style.borderColor = '#ff6b6b';
    dom.apiKeyInput.placeholder = 'Please enter a valid API key';
    return;
  }
  if (!key.startsWith('gsk_')) {
    dom.apiKeyInput.style.borderColor = '#ff6b6b';
    showNotification('Invalid key format. Groq API keys start with "gsk_"', 'error');
    return;
  }
  window.groqClient.setApiKey(key);
  updateApiStatus();
  closeApiModal();
  showNotification('✅ API key saved! You can now chat.', 'success');
  dom.userInput.focus();
});

dom.apiKeyCancel.addEventListener('click', () => {
  if (!window.groqClient.hasApiKey()) {
    showNotification('Please add a Groq API key to start chatting.', 'warning');
  }
  closeApiModal();
});

// Close modal on backdrop click
dom.apiModal.addEventListener('click', e => {
  if (e.target === dom.apiModal) closeApiModal();
});

// ── Notification Toast ─────────────────────────────────────────
function showNotification(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ── Main Send Handler ──────────────────────────────────────────
async function handleSend() {
  const text = dom.userInput.value.trim();
  if (!text || state.isTyping) return;

  if (!window.groqClient.hasApiKey()) {
    openApiModal();
    showNotification('Please enter your Groq API key first.', 'warning');
    return;
  }

  // Hide welcome screen
  dom.welcomeScreen.style.display = 'none';

  // Add user message
  appendMessage('user', text);
  state.messages.push({ role: 'user', content: text });

  // Reset input
  dom.userInput.value = '';
  dom.userInput.style.height = 'auto';
  dom.charCount.textContent = '0 / 500';
  dom.sendBtn.disabled = true;

  // Show typing indicator
  const typingId = showTyping();
  state.isTyping = true;

  try {
    // Build conversation history for context (last 10 messages to keep token usage low)
    const history = state.messages.slice(-10).map(m => ({
      role: m.role,
      content: m.content
    }));

    const responseText = await window.groqClient.chat(history);

    removeTyping(typingId);
    state.isTyping = false;

    appendMessage('assistant', responseText);
    state.messages.push({ role: 'assistant', content: responseText });
    updateChatHistory(text);

  } catch (err) {
    removeTyping(typingId);
    state.isTyping = false;

    let errorMsg = '';
    if (err.message === 'NO_API_KEY') {
      openApiModal();
      return;
    } else if (err.message === 'INVALID_KEY') {
      errorMsg = `❌ **Invalid API Key.** Your Groq API key seems to be incorrect or expired.\n\nPlease [get a new key at console.groq.com](https://console.groq.com) and update it by clicking the **API Key** button above.`;
      window.groqClient.clearApiKey();
      updateApiStatus();
    } else if (err.message === 'RATE_LIMIT') {
      errorMsg = `⏳ **Rate limit reached.** Groq's free tier has usage limits. Please wait a moment and try again, or check your usage at [console.groq.com](https://console.groq.com).`;
    } else {
      errorMsg = `⚠️ **Something went wrong.** ${err.message}\n\nPlease try again or visit [jguni.in](https://jguni.in) for direct assistance.`;
    }

    appendMessage('assistant', errorMsg);
    state.messages.push({ role: 'assistant', content: errorMsg });
  }

  updateCharCount();
}

// ── Message Rendering ──────────────────────────────────────────
function appendMessage(role, text) {
  const id = `msg-${Date.now()}`;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const div = document.createElement('div');
  div.className = `message ${role}`;
  div.id = id;

  const avatarHTML = role === 'assistant'
    ? `<div class="msg-avatar" aria-label="AI">🎓</div>`
    : `<div class="msg-avatar" aria-label="You">👤</div>`;

  const name = role === 'assistant' ? 'JG Assistant' : 'You';

  div.innerHTML = `
    ${avatarHTML}
    <div class="msg-content-wrap">
      <span class="msg-name">${name}</span>
      <div class="msg-bubble">${renderMarkdown(text)}</div>
      <span class="msg-time">${time}</span>
    </div>
  `;

  // Animate in
  div.style.opacity = '0';
  div.style.transform = 'translateY(12px)';
  dom.messagesList.appendChild(div);
  scrollToBottom();

  requestAnimationFrame(() => {
    div.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    div.style.opacity = '1';
    div.style.transform = 'translateY(0)';
  });
}

function renderMarkdown(text) {
  return text
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Headers
    .replace(/^#{1,3}\s+(.+)$/gm, '<strong>$1</strong>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:var(--accent-2);text-decoration:underline;text-underline-offset:3px;">$1</a>')
    // Blockquote
    .replace(/^>\s?(.+)$/gm, '<div style="border-left:3px solid var(--accent-1);padding:8px 12px;margin:8px 0;background:rgba(108,99,255,0.06);border-radius:0 8px 8px 0;font-style:italic;color:var(--text-secondary);">$1</div>')
    // Unordered lists
    .replace(/^\s*[-*]\s+(.+)$/gm, '<li style="margin-bottom:4px;">$1</li>')
    // Ordered list
    .replace(/^\d+\.\s+(.+)$/gm, '<li style="margin-bottom:4px;">$1</li>')
    // Wrap consecutive <li> items
    .replace(/(<li[^>]*>.*<\/li>\n?){2,}/gs, matched => `<ul style="padding-left:20px;margin:8px 0;">${matched}</ul>`)
    // Line breaks
    .replace(/\n(?!<)/g, '<br>');
}

// ── Typing Indicator ───────────────────────────────────────────
function showTyping() {
  const id = `typing-${Date.now()}`;
  const div = document.createElement('div');
  div.className = 'message assistant';
  div.id = id;
  div.innerHTML = `
    <div class="msg-avatar">🎓</div>
    <div class="msg-content-wrap">
      <span class="msg-name">JG Assistant</span>
      <div class="msg-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    </div>
  `;
  dom.messagesList.appendChild(div);
  scrollToBottom();
  return id;
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

// ── Utilities ──────────────────────────────────────────────────
function scrollToBottom() {
  requestAnimationFrame(() => {
    dom.messagesContainer.scrollTop = dom.messagesContainer.scrollHeight;
  });
}

function clearChat() {
  state.messages = [];
  dom.messagesList.innerHTML = '';
  dom.welcomeScreen.style.display = 'flex';
  dom.userInput.value = '';
  dom.charCount.textContent = '0 / 500';
  dom.sendBtn.disabled = true;
  dom.userInput.style.height = 'auto';
}

function updateChatHistory(firstMessage) {
  if (state.messages.filter(m => m.role === 'user').length === 1) {
    const item = document.createElement('button');
    item.className = 'history-item';
    const truncated = firstMessage.length > 36 ? firstMessage.slice(0, 36) + '…' : firstMessage;
    item.innerHTML = `<span style="opacity:0.6;font-size:12px;">💬</span> ${truncated}`;
    item.setAttribute('title', firstMessage);

    const emptyEl = dom.chatHistory.querySelector('.history-empty');
    if (emptyEl) emptyEl.remove();

    dom.chatHistory.insertBefore(item, dom.chatHistory.firstChild);

    item.addEventListener('click', () => {
      item.style.background = 'var(--bg-card)';
      item.style.borderColor = 'var(--accent-1)';
      setTimeout(() => {
        item.style.background = '';
        item.style.borderColor = '';
      }, 1200);
    });
  }
}

// ── Welcome Message ────────────────────────────────────────────
function showWelcomeGreeting() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const welcomeTitle = document.querySelector('.welcome-title');
  if (welcomeTitle) {
    welcomeTitle.textContent = `${greeting}! Ask me anything about JG University`;
  }
}

// ── Init ───────────────────────────────────────────────────────
function init() {
  initParticles();
  showWelcomeGreeting();
  updateApiStatus();
  dom.userInput.focus();

  // Show API key modal if no key saved
  if (!window.groqClient.hasApiKey()) {
    setTimeout(openApiModal, 800);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSidebar();
      closeApiModal();
    }
  });
}

init();
