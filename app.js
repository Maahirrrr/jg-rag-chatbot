/**
 * JG University — Chatbot App Logic
 * Handles UI interactions, message rendering, sidebar, particles
 */

// ── State ──────────────────────────────────────────────────────
const state = {
  messages: [],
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
  particleField: $('particleField')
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
      handleSend();
    }
  });
});

dom.newChatBtn.addEventListener('click', () => {
  clearChat();
  if (window.innerWidth < 900) closeSidebar();
});

// ── Input Handling ─────────────────────────────────────────────
dom.userInput.addEventListener('input', () => {
  const val = dom.userInput.value;
  dom.charCount.textContent = `${val.length} / 500`;
  dom.sendBtn.disabled = val.trim().length === 0;

  // Auto-resize textarea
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

// ── Main Send Handler ──────────────────────────────────────────
function handleSend() {
  const text = dom.userInput.value.trim();
  if (!text || state.isTyping) return;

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

  // Simulate retrieval + response generation delay (natural feel)
  const delay = 600 + Math.random() * 800;
  setTimeout(() => {
    removeTyping(typingId);
    state.isTyping = false;

    // RAG Retrieval
    const retrieved = window.ragEngine.retrieve(text, 3);
    const { text: responseText, sources } = window.ragEngine.generateResponse(text, retrieved);

    // Append assistant message
    appendMessage('assistant', responseText, sources);
    state.messages.push({ role: 'assistant', content: responseText });

    // Update chat history
    updateChatHistory(text);
  }, delay);
}

// ── Message Rendering ──────────────────────────────────────────
function appendMessage(role, text, sources = []) {
  const id = `msg-${Date.now()}`;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const div = document.createElement('div');
  div.className = `message ${role}`;
  div.id = id;

  const avatarHTML = role === 'assistant'
    ? `<div class="msg-avatar" aria-label="AI">🎓</div>`
    : `<div class="msg-avatar" aria-label="You">👤</div>`;

  const name = role === 'assistant' ? 'JG Assistant' : 'You';

  const sourcesHTML = (role === 'assistant' && sources.length > 0)
    ? `<div class="source-chips">${sources.map(s => `<span class="source-chip"><span class="source-chip-dot"></span>${s}</span>`).join('')}</div>`
    : '';

  div.innerHTML = `
    ${avatarHTML}
    <div class="msg-content-wrap">
      <span class="msg-name">${name}</span>
      <div class="msg-bubble">${renderMarkdown(text)}</div>
      ${sourcesHTML}
      <span class="msg-time">${time}</span>
    </div>
  `;

  dom.messagesList.appendChild(div);
  scrollToBottom();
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
    // Ordered list (rough)
    .replace(/^\d+\.\s+(.+)$/gm, '<li style="margin-bottom:4px;">$1</li>')
    // Wrap consecutive <li> items
    .replace(/(<li[^>]*>.*<\/li>\n?){2,}/gs, matched => `<ul style="padding-left:20px;margin:8px 0;">${matched}</ul>`)
    // Line breaks to <br> (for single newlines not already wrapped)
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
  // Only add if this is truly the first message of this session
  if (state.messages.filter(m => m.role === 'user').length === 1) {
    const item = document.createElement('button');
    item.className = 'history-item';
    const truncated = firstMessage.length > 36 ? firstMessage.slice(0, 36) + '…' : firstMessage;
    item.innerHTML = `<span style="opacity:0.6;font-size:12px;">💬</span> ${truncated}`;
    item.setAttribute('title', firstMessage);

    // Remove empty state
    const emptyEl = dom.chatHistory.querySelector('.history-empty');
    if (emptyEl) emptyEl.remove();

    // Prepend
    dom.chatHistory.insertBefore(item, dom.chatHistory.firstChild);

    item.addEventListener('click', () => {
      // Just a visual nod for history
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
  dom.userInput.focus();
  
  // Keyboard shortcut: Escape closes sidebar
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSidebar();
  });
}

init();
