class Statusbar extends Component {
  externalRefs = {};

  refs = {
    categories: ".categories ul",
    tabs: "#tabs ul li",
    indicator: ".indicator",
    fastlink: ".fastlink",
  };

  currentTabIndex = 0;

  constructor() {
    super();
  }

  setDependencies() {
    if (!this.parentNode) return;
    this.externalRefs = {
      categories: this.parentNode.querySelectorAll(this.refs.categories),
    };
  }

  imports() {
    return [this.resources.icons.material, this.resources.libs.awoo];
  }

  style() {
    return `
      *:not(:defined) { display: none; }

      #tabs,
      #tabs .widgets,
      #tabs ul li:last-child {
          position: absolute;
      }

      #tabs {
          width: 100%;
          height: 100%;
      }

      #tabs ul {
          counter-reset: tabs;
          height: 100%;
          position: relative;
          list-style: none;
          margin-left: 5px;
      }

      #tabs ul li:not(:last-child)::after {
          content: counter(tabs, cjk-ideographic);
          counter-increment: tabs;
          display: flex;
          width: 100%;
          height: 100%;
          position: relative;
          align-items: center;
          text-align: center;
          justify-content: center;
      }

      #tabs ul li:not(:last-child) {
          width: 35px;
          text-align: center;
          font: 700 14px JetBrainsMono Nerd Font;
          src: url(../fonts/jetbrains-mono.ttf);
          color: ${CONFIG.palette.overlay0};
          padding: 6px 0;
          transition: all .1s;
          cursor: pointer;
          line-height: 0;
          height: 100%;
      }

      #tabs ul li:not(:last-child):hover {
          border-radius: 10px;
          background: ${CONFIG.palette.surface0};
      }

      #tabs ul li:last-child {
          --flavour: var(--accent);
          width: 35px;
          height: 3px;
          background: var(--flavour);
          bottom: 0;
          transition: all .2s;
      }

      #tabs ul li[active]:not(:last-child) {
          color: ${CONFIG.palette.text};
          font-size: 13px;
          padding: 6px 0;
      }

      #tabs ul li[active]:nth-child(2) ~ li:last-child { margin: 0 0 0 35px; }
      #tabs ul li[active]:nth-child(3) ~ li:last-child { margin: 0 0 0 70px; }
      #tabs ul li[active]:nth-child(4) ~ li:last-child { margin: 0 0 0 105px; }
      #tabs ul li[active]:nth-child(5) ~ li:last-child { margin: 0 0 0 140px; }
      #tabs ul li[active]:nth-child(6) ~ li:last-child { margin: 0 0 0 175px; }

      #tabs ul li[active]:nth-child(1) ~ li:last-child {
          --flavour: ${CONFIG.palette.lavender};
      }

      #tabs ul li[active]:nth-child(2) ~ li:last-child {
          --flavour: ${CONFIG.palette.mauve};
      }

      #tabs ul li[active]:nth-child(3) ~ li:last-child {
          --flavour: ${CONFIG.palette.peach};
      }

      #tabs ul li[active]:nth-child(4) ~ li:last-child {
          --flavour: ${CONFIG.palette.rosewater};
      }

      #tabs ul li[active]:nth-child(5) ~ li:last-child {
          --flavour: ${CONFIG.palette.pink};
      }

      #tabs ul li[active]:nth-child(6) ~ li:last-child {
          --flavour: ${CONFIG.palette.blue};
      }

      .widgets {
          right: 0;
          margin: auto;
          height: 32px;
          color: #fff;
          font-size: 12px;
          display: flex; /* Added to align items in the row */
          align-items: center; /* Vertically align items */
      }

      .widgets:hover .edit {
          margin: 0;
      }

      .widget {
          position: relative;
          height: 100%;
          padding: 0 1em;
      }

      .widget:first-child {
          padding-left: 2em;
      }

      .widget:last-child {
          padding-right: 2em;
      }

      .widget:hover {
          cursor: pointer;
          border-radius: 10px;
          background: rgba(255, 255, 255, .05);
      }

      #tabs > cols {
          position: relative;
          grid-template-columns: [chat-tab] 35px [tabs] auto [widgets] auto;
      }

      #tabs .time span {
          font-weight: 400;
      }

      #tabs i {
          font-size: 14pt !important;
      }

      .widget:not(:first-child)::before {
          content: '';
          position: absolute;
          display: block;
          left: 0;
          height: calc(100% - 15px);
          width: 1px;
          background: rgb(255 255 255 / 10%);
      }

      .fastlink {
          border: 0;
          background: ${CONFIG.palette.mantle};
          color: ${CONFIG.palette.green};
          cursor: pointer;
          border-radius: 10px;
      }

      .fastlink:hover {
          filter: brightness(1.2);
      }

      .fastlink-icon {
        width: 50%;
      }

      /* Spotlight Search Modal Styles */
      .spotlight-overlay {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(5px);
        z-index: 1000;
        align-items: flex-start;
        justify-content: center;
        padding-top: 10vh;
        animation: fadeIn 0.2s ease-in-out;
      }

      .spotlight-overlay.visible {
        display: flex;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .spotlight-modal {
        background: ${CONFIG.palette.base};
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        width: 90%;
        max-width: 600px;
        animation: slideDown 0.3s ease-out;
        overflow: hidden;
      }

      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .spotlight-search-input {
        width: 100%;
        padding: 20px;
        border: none;
        background: transparent;
        color: ${CONFIG.palette.text};
        font-size: 18px;
        outline: none;
        font-family: 'JetBrains Mono', monospace;
        border-bottom: 1px solid ${CONFIG.palette.surface0};
      }

      .spotlight-search-input::placeholder {
        color: ${CONFIG.palette.overlay0};
      }

      .spotlight-results {
        max-height: 300px;
        overflow-y: auto;
      }

      .spotlight-result-item {
        padding: 15px 20px;
        cursor: pointer;
        color: ${CONFIG.palette.text};
        border-bottom: 1px solid ${CONFIG.palette.surface0};
        transition: background 0.2s ease;
      }

      .spotlight-result-item:hover,
      .spotlight-result-item.selected {
        background: ${CONFIG.palette.surface0};
        color: ${CONFIG.palette.green};
      }

      .spotlight-result-item:last-child {
        border-bottom: none;
      }

      .spotlight-hint {
        padding: 10px 20px;
        color: ${CONFIG.palette.overlay0};
        font-size: 12px;
        text-align: center;
        border-top: 1px solid ${CONFIG.palette.surface0};
        background: ${CONFIG.palette.mantle};
      }

      /* AI Chat Modal Styles */
      .ai-overlay {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.45);
        backdrop-filter: blur(4px);
        z-index: 1100;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.18s ease-in-out;
      }

      .ai-overlay.visible { display: flex; }

      .ai-modal {
        width: 90%;
        max-width: 720px;
        height: 70vh;
        background: ${CONFIG.palette.base};
        border-radius: 12px;
        box-shadow: 0 30px 80px rgba(0,0,0,0.6);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        font-family: 'JetBrains Mono', monospace;
      }

      .ai-header {
        padding: 12px 16px;
        display:flex;
        align-items:center;
        justify-content:space-between;
        border-bottom: 1px solid ${CONFIG.palette.surface0};
      }

      .ai-title { font-weight:700; color: ${CONFIG.palette.text}; }

      .ai-body {
        flex: 1 1 auto;
        padding: 12px 16px;
        overflow-y: auto;
        background: linear-gradient(180deg, rgba(255,255,255,0.01), transparent);
      }

      .ai-messages { display:flex; flex-direction:column; gap:8px; }
      .ai-msg { padding:10px 12px; border-radius:8px; max-width:80%; }
      .ai-msg.user { background: ${CONFIG.palette.surface0}; color: ${CONFIG.palette.text}; align-self:flex-end; }
      .ai-msg.ai { background: rgba(255,255,255,0.02); color: ${CONFIG.palette.overlay0}; align-self:flex-start; }

      .ai-footer { padding: 10px; border-top:1px solid ${CONFIG.palette.surface0}; display:flex; gap:8px; }
      .ai-input { flex:1; padding:10px; border-radius:8px; border:1px solid ${CONFIG.palette.surface0}; background:transparent; color:${CONFIG.palette.text}; }
      .ai-send { padding:8px 12px; border-radius:8px; background:${CONFIG.palette.green}; color:#fff; border:none; cursor:pointer; }

    `;
  }

  template() {
    return `
        <div id="tabs">
            <cols>
                <button class="+ fastlink">
                  <img class="fastlink-icon" src="src/img/logo2.png"/>
                </button>
                <ul class="- indicator"></ul>
                <div class="+ widgets col-end">
                    <current-time class="+ widget"></current-time>
                    <weather-forecast class="+ widget weather"></weather-forecast>
                </div>
            </cols>
        </div>

        <!-- Spotlight Search Modal -->
        <div class="spotlight-overlay">
          <div class="spotlight-modal">
            <input
              type="text"
              class="spotlight-search-input"
              placeholder="Search with Brave or type a URL..."
            >
            <div class="spotlight-results"></div>
            <div class="spotlight-hint">
              Press <strong>Enter</strong> to search with Brave • <strong>Esc</strong> to close
            </div>
          </div>
        </div>

        <!-- AI Chat Modal (appears when clicking fastlink or pressing 'y') -->
        <div class="ai-overlay">
          <div class="ai-modal">
            <div class="ai-header">
              <div class="ai-title">Assistant</div>
              <div class="ai-controls">
                <button class="ai-load" title="Load Cloud.md">📁</button>
                <input type="file" class="ai-file" accept=".md,text/markdown" style="display:none" />
                <button class="ai-close" aria-label="Close">✕</button>
              </div>
            </div>
            <div class="ai-body">
              <div class="ai-messages"></div>
            </div>
            <div class="ai-footer">
              <input class="ai-input" placeholder="Message the assistant..." />
              <button class="ai-send">Send</button>
            </div>
          </div>
        </div>`;
  }

  setEvents() {
    this.refs.tabs.forEach((tab) => (tab.onclick = ({ target }) => this.handleTabChange(target)));

    document.onkeydown = (e) => this.handleKeyPress(e);
    document.onwheel = (e) => this.handleWheelScroll(e);

    // Fastlink opens the AI chat menu (per user request)
    this.refs.fastlink.onclick = () => {
      this.toggleAIMenu();
    };

    // Spotlight search event listeners (use shadow root)
    const overlay = this.shadow.querySelector('.spotlight-overlay');
    const input = this.shadow.querySelector('.spotlight-search-input');

    if (input) {
      input.addEventListener('keydown', (e) => this.handleSpotlightKeydown(e));
      input.addEventListener('input', (e) => this.handleSpotlightInput(e));
    }

    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          this.closeSpotlightSearch();
        }
      });
    }

    // AI chat event listeners
    const aiOverlay = this.shadow.querySelector('.ai-overlay');
    const aiInput = this.shadow.querySelector('.ai-input');
    const aiSend = this.shadow.querySelector('.ai-send');
    const aiClose = this.shadow.querySelector('.ai-close');
    const aiLoad = this.shadow.querySelector('.ai-load');
    const aiFile = this.shadow.querySelector('.ai-file');

    if (aiInput) {
      aiInput.addEventListener('keydown', (e) => this.handleAIKeydown(e));
    }
    if (aiSend) aiSend.addEventListener('click', () => this.sendAIMessage());
    if (aiClose) aiClose.addEventListener('click', () => this.closeAIMenu());

    // Load docs button -> open hidden file picker
    if (aiLoad && aiFile) {
      aiLoad.addEventListener('click', () => aiFile.click());
      aiFile.addEventListener('change', (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const contents = reader.result;
            localStorage.setItem('cloudDocs', contents);
            this.aiDocs = contents;
            this.aiMessages.push({role:'ai', text: 'Loaded Cloud.md from file and saved to localStorage.'});
            this.renderAIMessages();
          } catch (e) {
            console.error('Failed to load Cloud.md', e);
            this.aiMessages.push({role:'ai', text: 'Failed to load Cloud.md from file.'});
            this.renderAIMessages();
          }
        };
        reader.readAsText(f);
      });
    }

    if (aiOverlay) {
      aiOverlay.addEventListener('click', (e) => {
        if (e.target === aiOverlay) this.closeAIMenu();
      });
    }

    if (CONFIG.openLastVisitedTab) {
      window.onbeforeunload = () => this.saveCurrentTab();
    }
  }

  toggleSpotlightSearch() {
    const overlay = this.shadow.querySelector('.spotlight-overlay');
    if (!overlay) return;

    const isVisible = overlay.classList.toggle('visible');
    const input = overlay.querySelector('.spotlight-search-input');

    if (isVisible && input) {
      input.focus();
      input.value = '';
      this.clearSpotlightResults();
    }
  }

  async toggleAIMenu() {
    const overlay = this.shadow.querySelector('.ai-overlay');
    if (!overlay) return;

    const isVisible = overlay.classList.toggle('visible');
    if (isVisible) {
      // initialize AI if first time
      if (!this.aiInitialized) {
        await this.initAI();
        this.aiInitialized = true;
      }
      const input = this.shadow.querySelector('.ai-input');
      if (input) {
        // if token missing, prompt user to paste it
        input.placeholder = this.aiToken ? 'Message the assistant...' : 'Paste cloud token here and press Enter';
        input.focus();
      }
    }
  }

  closeAIMenu() {
    const overlay = this.shadow.querySelector('.ai-overlay');
    if (overlay) overlay.classList.remove('visible');
  }

  closeSpotlightSearch() {
    const overlay = this.shadow.querySelector('.spotlight-overlay');
    if (overlay) {
      overlay.classList.remove('visible');
    }
  }

  handleSpotlightKeydown(event) {
    const { key } = event;

    if (key === 'Escape') {
      this.closeSpotlightSearch();
      return;
    }

    if (key === 'Enter') {
      event.preventDefault();
      this.performBraveSearch();
      return;
    }
  }

  handleSpotlightInput(event) {
    const query = event.target.value.trim();

    if (!query) {
      this.clearSpotlightResults();
      return;
    }

    // Filter links from all tabs that match the query
    this.showSpotlightResults(query);
  }

  /* AI Chat helpers */
  async initAI() {
    // Load token from localStorage if present
    try {
      this.aiToken = localStorage.getItem('cloudToken') || null;
    } catch (e) {
      this.aiToken = null;
    }

    // Prefer any docs stored in localStorage (uploaded via UI) to avoid needing HTTP server
    let docs = null;
    try {
      docs = localStorage.getItem('cloudDocs');
    } catch (e) {
      docs = null;
    }

    this.fetchError = null;

    if (!docs) {
      // try fetching docs Cloud.md from relative path (avoid leading slash so it works when served)
      const tryFetch = async (path) => {
        try {
          const res = await fetch(path);
          if (res.ok) return await res.text();
        } catch (err) {
          throw err;
        }
        return '';
      };

      try {
        docs = (await tryFetch('Cloud.md')) || (await tryFetch('cloud.md')) || '';
      } catch (e) {
        // Likely CORS/FILE protocol error when page opened with file://
        docs = '';
        this.fetchError = e;
      }
    }

    this.aiDocs = docs || '';
    // attempt to extract a cloud API base URL from the docs (if present)
    this.cloudApiBase = null;
    try {
      const m = (this.aiDocs || '').match(/https?:\/\/[\w\-\.:%@\/=\?\&]+?\/functions\/v1\/api/i);
      if (m) {
        this.cloudApiBase = m[0].trim();
        try { localStorage.setItem('cloudApiBase', this.cloudApiBase); } catch (e) {}
      } else {
        // also allow explicit override stored earlier
        try { this.cloudApiBase = localStorage.getItem('cloudApiBase') || null; } catch (e) { this.cloudApiBase = null; }
      }
    } catch (e) { this.cloudApiBase = null; }

    // seed assistant with a system doc message
    this.aiMessages = [];

    if (!this.aiToken) {
      // instruct user to paste token
      this.aiMessages.push({role:'ai', text: 'No cloud token found. Please paste your cloud token into the message box and press Enter. It will be saved to local storage.'});
    }

    if (this.aiDocs) {
      this.aiMessages.push({role:'ai', text: 'AI docs loaded. Type to start chatting. (Docs are available via the assistant)'});
      this.aiMessages.push({role:'ai', text: this.aiDocs});
    } else {
      let msg = 'No Cloud.md found.';
      if (this.fetchError) {
        msg += ' To load Cloud.md, either upload it (📁) or serve the site over HTTP (not file://). Example: from project root run `python -m http.server 8000` and open http://localhost:8000/.';
      } else if (this.aiToken) {
        msg += ' Assistant initialized with your token.';
      } else {
        msg += ' You can still chat after providing a cloud token.';
      }
      if (this.cloudApiBase) msg += ` Cloud API base detected: ${this.cloudApiBase}`;
      this.aiMessages.push({role:'ai', text: msg});
    }

    this.renderAIMessages();
  }

  renderAIMessages() {
    const container = this.shadow.querySelector('.ai-messages');
    if (!container) return;
    container.innerHTML = '';
    (this.aiMessages || []).forEach(msg => {
      const el = document.createElement('div');
      el.className = 'ai-msg ' + (msg.role === 'user' ? 'user' : 'ai');
      el.textContent = msg.text;
      container.appendChild(el);
    });
    // scroll to bottom
    container.parentElement.scrollTop = container.parentElement.scrollHeight;
  }

  handleAIKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.sendAIMessage();
    }
    if (e.key === 'Escape') this.closeAIMenu();
  }

        async sendAIMessage() {
      const input = this.shadow.querySelector('.ai-input');
      const sendBtn = this.shadow.querySelector('.ai-send');
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;

      // If token not set, treat the first message as the token and store it
      if (!this.aiToken) {
        try {
          localStorage.setItem('cloudToken', text);
          this.aiToken = text;
        } catch (e) {
          console.error('Failed to save cloud token to localStorage', e);
          this.aiMessages.push({role:'ai', text: 'Error saving token to local storage.'});
          this.renderAIMessages();
          return;
        }

        // acknowledge token saved
        this.aiMessages.push({role:'user', text: '*** (token provided)'});
        this.aiMessages.push({role:'ai', text: 'Cloud token saved to local storage. You can now chat with the assistant.'});
        input.value = '';
        this.renderAIMessages();
        return;
      }

      // append user message locally
      this.aiMessages.push({role:'user', text});
      this.renderAIMessages();
      input.value = '';

      // Show a temporary 'thinking' message
      const thinking = {role:'ai', text: '…'};
      this.aiMessages.push(thinking);
      this.renderAIMessages();

      if (sendBtn) sendBtn.disabled = true;

      try {
        // Send request to local proxy endpoint (/api/chat). Server handles CLOUD_API_BASE and key.
        const apiUrl = '/api/chat';
        const payload = { message: text, use_data_feed: true, system_prompt: 'You are a helpful assistant.' };

        const resp = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!resp.ok) {
          const errText = await resp.text();
          throw new Error(`Cloud API error ${resp.status}: ${errText}`);
        }

        // prefer JSON response; otherwise stringify
        let reply;
        try {
          const data = await resp.json();
          reply = (data && (data.answer || data.result || data.output || data.message || data.response || data.text)) || JSON.stringify(data);
        } catch (e) {
          reply = await resp.text();
        }

        const idx = this.aiMessages.indexOf(thinking);
        if (idx !== -1) this.aiMessages.splice(idx, 1, {role:'ai', text: reply});
        else this.aiMessages.push({role:'ai', text: reply});

        this.renderAIMessages();

      } catch (e) {
        console.error('AI request failed', e);
        // replace thinking message with error
        const idx = this.aiMessages.indexOf(thinking);
        const msg = `AI request failed: ${e.message}`;
        if (idx !== -1) this.aiMessages.splice(idx, 1, {role:'ai', text: msg});
        else this.aiMessages.push({role:'ai', text: msg});
        this.renderAIMessages();
      } finally {
        if (sendBtn) sendBtn.disabled = false;
      }
    }

  performBraveSearch() {
    const input = this.shadow.querySelector('.spotlight-search-input');
    if (!input || !input.value.trim()) return;

    const query = input.value.trim();
    const searchUrl = `https://search.brave.com/search?q=${encodeURIComponent(query)}`;

    window.open(searchUrl, '_blank');
    this.closeSpotlightSearch();
  }

  showSpotlightResults(query) {
    const resultsContainer = this.shadow.querySelector('.spotlight-results');
    if (!resultsContainer) return;

    const lowerQuery = query.toLowerCase();
    const results = [];

    // Search through all tabs and categories
    CONFIG.tabs.forEach((tab) => {
      tab.categories.forEach((category) => {
        category.links.forEach((link) => {
          if (
            link.name.toLowerCase().includes(lowerQuery) ||
            link.url.toLowerCase().includes(lowerQuery)
          ) {
            results.push(link);
          }
        });
      });
    });

    // Clear and populate results
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
      resultsContainer.innerHTML = `
        <div class="spotlight-result-item">
          No bookmarks found. Press Enter to search with Brave.
        </div>
      `;
      return;
    }

    results.slice(0, 8).forEach((result) => {
      const item = document.createElement('div');
      item.className = 'spotlight-result-item';
      item.innerHTML = `<strong>${result.name}</strong><br><small>${result.url}</small>`;
      item.onclick = () => {
        window.open(result.url, '_blank');
        this.closeSpotlightSearch();
      };
      resultsContainer.appendChild(item);
    });
  }

  clearSpotlightResults() {
    const resultsContainer = this.shadow.querySelector('.spotlight-results');
    if (resultsContainer) {
      resultsContainer.innerHTML = '';
    }
  }

  saveCurrentTab() {
    localStorage.lastVisitedTab = this.currentTabIndex;
  }

  openLastVisitedTab() {
    if (!CONFIG.openLastVisitedTab) return;
    this.activateByKey(localStorage.lastVisitedTab);
  }

  handleTabChange(tab) {
    this.activateByKey(Number(tab.getAttribute("tab-index")));
  }

  handleWheelScroll(event) {
    if (!event) return;

    let { target, wheelDelta } = event;

    if (target.shadow && target.shadow.activeElement) return;

    let activeTab = this.getActiveTab();

    if (wheelDelta < 0) {
      this.activateByKey((activeTab + 1) % (this.refs.tabs.length - 1));
    } else {
      this.activateByKey(activeTab - 1 < 0 ? this.refs.tabs.length - 2 : activeTab - 1);
    }
  }

  handleKeyPress(event) {
    if (!event) return;

    let { target, key } = event;

    // Check if the event target is an input field (INPUT or TEXTAREA).
    // If it is, we should not interfere with typing.
    const isInputFocused = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';

    // Also, if the event target is within a shadow DOM and focused there, we should also not interfere.
    const isShadowFocused = target.shadow && target.shadow.activeElement;

    if (isInputFocused || isShadowFocused) {
        return;
    }

    // Add shortcut for 'T' to toggle spotlight search
    if (key.toLowerCase() === 't') {
      this.toggleSpotlightSearch();
      event.preventDefault(); // Prevent default browser behavior for 't'
      return; // Stop further processing for 't'
    }

    // Open AI chat with 'y'
    if (key.toLowerCase() === 'y') {
      this.toggleAIMenu();
      event.preventDefault();
      return;
    }

    // Original logic for number keys and arrows/H/L
    let activeTab = this.getActiveTab();
    key = key.toLowerCase();

    if (Number.isInteger(parseInt(key)) && key <= this.externalRefs.categories.length) {
      this.activateByKey(key - 1);
    }

    if (key === "arrowright" || key === "l") {
      this.activateByKey((activeTab + 1) % (this.refs.tabs.length - 1));
    } else if (key === "arrowleft" || key === "h") {
      this.activateByKey(activeTab - 1 < 0 ? this.refs.tabs.length - 2 : activeTab - 1);
    }
  }

  activateByKey(key) {
    if (key < 0) return;
    this.currentTabIndex = key;

    this.activate(this.refs.tabs, this.refs.tabs[key]);
    this.activate(this.externalRefs.categories, this.externalRefs.categories[key]);
  }

  createTabs() {
    const categoriesCount = this.externalRefs.categories.length;

    for (let i = 0; i <= categoriesCount; i++) {
      this.refs.indicator.innerHTML += `<li tab-index=${i} ${i == 0 ? "active" : ""}></li>`;
    }
  }

  activate(target, item) {
    target.forEach((i) => i.removeAttribute("active"));
    item.setAttribute("active", "");
  }

  connectedCallback() {
    this.render().then(() => {
      this.setDependencies();
      this.createTabs();
      this.setEvents();
      this.openLastVisitedTab();
    });
  }

  getActiveTab() {
    let activeTab = -1;
    this.refs.tabs.forEach((tab, index) => {
      if (tab.getAttribute("active") === "") {
        activeTab = index;
      }
    });
    return activeTab;
  }
}


