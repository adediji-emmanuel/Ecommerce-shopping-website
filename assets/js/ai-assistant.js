 // ai-assistant.js
// Client-side AI assistant (canned replies) with speech recognition + synthesis.
// Save as assets/js/ai-assistant.js

(function () {
  // Elements
  const btn = document.getElementById('assistant-btn');
  const win = document.getElementById('assistant-window');
  const closeBtn = document.getElementById('assistant-close');
  const messagesEl = document.getElementById('assistant-messages');
  const inputEl = document.getElementById('assistant-input');
  const sendBtn = document.getElementById('assistant-send');
  const micBtn = document.getElementById('assistant-mic');

  // Speech APIs
  const synth = window.speechSynthesis;
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let recognition = null;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
  }

  // Message history (stored in session so it resets when browser closed)
  const HISTORY_KEY = 'assistant_history_v1';
  function loadHistory() {
    try {
      return JSON.parse(sessionStorage.getItem(HISTORY_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }
  function saveHistory(h) {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(h));
  }

  // Append message to UI and history
  function appendMessage(sender, text) {
    if (!messagesEl) return;
    const div = document.createElement('div');
    div.className = 'assistant-message ' + (sender === 'assistant' ? 'assistant' : 'user');
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    // save to session history
    const hist = loadHistory();
    hist.push({ sender, text, time: Date.now() });
    saveHistory(hist);
  }

  // Small knowledge base / canned replies
  function getReply(text) {
    if (!text || !text.trim()) return "Sorry, I didn't catch that — can you type it again?";
    const t = text.toLowerCase();

    // greetings
    if (/\b(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(t)) {
      return "Hello! 👋 I can help you search products, check your cart, explain payment methods, or open pages. What would you like to do?";
    }

    if (t.includes('shop') || t.includes('product') || t.includes('bags')) {
      return "You can visit the Shop page to see all products: click the 'Shop' link in the top menu. Try asking 'show me backpacks' or 'show trending bags'.";
    }

    if (t.includes('cart') || t.includes('checkout')) {
      return "To view your cart, click 'Cart' in the header. When ready, use Checkout to enter your shipping and payment details.";
    }

    if (t.includes('payment') || t.includes('atm') || t.includes('card')) {
      return "We support card payments (Credit/Debit), PayPal, and Cash on Delivery. For card payments you will be redirected to a secure page during checkout.";
    }

    if (t.includes('contact') || t.includes('support')) {
      return "You can contact us via the Contact page. If you're logged in, the message will be sent to our support email.";
    }

    if (t.includes('login') || t.includes('sign in')) {
      return "To log in, open the Login page from the header. If you forgot your password, use the 'Forgot Password' link there.";
    }

    if (t.includes('where') && t.includes('order')) {
      return "To track orders we currently save order info locally. Soon we'll add an online order-tracking dashboard.";
    }

    // fallback: try to be helpful
    if (t.length < 40) {
      return "I can help with that. Try: 'find red tote', 'how to pay', 'shipping info', or 'open shop'.";
    }

    return "Thanks for your message — I don't have a direct answer for that yet. I can help with shop, cart, checkout, or account questions.";
  }

  // Speak text using speechSynthesis
  function speak(text) {
    if (!synth) return;
    try {
      if (synth.speaking) synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 1;
      u.pitch = 1;
      synth.speak(u);
    } catch (e) {
      console.warn('Speech synthesis error', e);
    }
  }

  // UI open/close
  function openWindow() {
    if (!win) return;
    win.classList.remove('hidden');
    inputEl?.focus();
    // replay history
    const hist = loadHistory();
    if (hist && hist.length && messagesEl.innerHTML.trim() === '') {
      hist.forEach(m => {
        const d = document.createElement('div');
        d.className = 'assistant-message ' + (m.sender === 'assistant' ? 'assistant' : 'user');
        d.textContent = m.text;
        messagesEl.appendChild(d);
      });
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }
  function closeWindow() {
    if (!win) return;
    win.classList.add('hidden');
  }

  // Send flow
  function sendMessage() {
    const text = inputEl.value.trim();
    if (!text) return;
    appendMessage('user', text);
    inputEl.value = '';

    // small "thinking" delay
    setTimeout(() => {
      const reply = getReply(text);
      appendMessage('assistant', reply);
      speak(reply);
    }, 400);
  }

  // Mic: start recognition
  function startRecognition() {
    if (!recognition) {
      alert('Speech recognition not supported on this browser.');
      return;
    }
    try {
      recognition.start();
      micBtn.innerText = '🎙️';
      recognition.onresult = (ev) => {
        const transcript = ev.results[0][0].transcript;
        inputEl.value = transcript;
        sendMessage();
      };
      recognition.onerror = (err) => {
        console.warn('Speech recognition error', err);
        micBtn.innerText = '🎤';
      };
      recognition.onend = () => {
        micBtn.innerText = '🎤';
      };
    } catch (e) {
      console.warn('recognition start error', e);
      micBtn.innerText = '🎤';
    }
  }

  // Wiring up events
  if (btn) btn.addEventListener('click', () => {
    // toggle
    if (win && !win.classList.contains('hidden')) closeWindow();
    else openWindow();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeWindow);

  if (sendBtn) sendBtn.addEventListener('click', sendMessage);

  if (inputEl) {
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

  if (micBtn) {
    micBtn.addEventListener('click', () => {
      startRecognition();
    });
  }

  // Seed a friendly welcome message on first open
  document.addEventListener('DOMContentLoaded', () => {
    const hist = loadHistory();
    if (!hist || hist.length === 0) {
      appendMessage('assistant', 'Hi — I\'m your shopping assistant. Ask me about products, orders, or checkout. Say "help" to see examples.');
    }
  });

})();
