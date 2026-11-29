var je = Object.defineProperty;
var ze = (f, d, e) => d in f ? je(f, d, { enumerable: !0, configurable: !0, writable: !0, value: e }) : f[d] = e;
var h = (f, d, e) => ze(f, typeof d != "symbol" ? d + "" : d, e);
const Oe = `
:host {
  display: block;
  font-family: var(--sl-font, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  color: var(--sl-text);
  line-height: 1.5;
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: inherit;
}

button, input, textarea, select {
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
}

/* Foco Visível para Acessibilidade (A11y) */
:focus-visible {
  outline: 2px solid var(--sl-accent) !important;
  outline-offset: 2px !important;
}

/* Container Principal */
.sl-container {
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 12px);
  padding: 1.5rem;
  transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

/* Header & Contador */
.sl-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--sl-border);
}

.sl-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0;
  color: var(--sl-text);
}

.sl-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.15rem 0.6rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  background: var(--sl-surface);
  color: var(--sl-accent);
  border: 1px solid var(--sl-border);
}

.sl-header-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

/* Barra de Ferramentas e Filtro de Comentários (Toolbar - Estilo Minrock com Efeito Neon) */
.sl-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.25rem;
  margin-bottom: 1.25rem;
  gap: 0.75rem;
  min-height: 36px;
}

.sl-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  height: 36px;
}

.sl-toolbar-count {
  display: inline-flex;
  align-items: center;
  height: 36px;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--sl-text-muted);
  white-space: nowrap;
  letter-spacing: -0.01em;
  user-select: none;
  line-height: 1;
}

.sl-sort-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  height: 36px;
  box-sizing: border-box;
  padding: 0 0.75rem;
  font-size: 0.8rem;
  font-weight: 500;
  font-family: inherit;
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
  user-select: none;
  line-height: 1;
}

.sl-sort-btn:hover {
  color: var(--sl-text);
  border-color: var(--sl-accent);
  background: var(--sl-hover, rgba(125, 125, 125, 0.08));
}

.sl-sort-btn:active {
  transform: scale(0.96);
  color: var(--sl-accent);
}

.sl-search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  padding: 0 0.75rem;
  height: 36px;
  width: 280px;
  max-width: 100%;
  box-sizing: border-box;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.sl-search-wrapper:hover {
  border-color: var(--sl-accent);
  box-shadow: 0 0 8px var(--sl-accent-glow, rgba(146, 64, 14, 0.2));
}

.sl-search-wrapper:focus-within {
  border-color: var(--sl-accent);
  box-shadow: 0 0 0 1px var(--sl-accent), 0 0 14px var(--sl-accent-glow, rgba(146, 64, 14, 0.35)), 0 2px 4px rgba(0, 0, 0, 0.06);
  background: var(--sl-surface);
}

.sl-search-svg {
  flex-shrink: 0;
  color: var(--sl-text-muted);
  transition: color 0.2s ease;
  user-select: none;
}

.sl-search-wrapper:focus-within .sl-search-svg,
.sl-search-wrapper:hover .sl-search-svg {
  color: var(--sl-accent);
}

.sl-search-input {
  width: 100%;
  height: 100%;
  border: none !important;
  outline: none !important;
  -webkit-appearance: none;
  appearance: none;
  box-shadow: none !important;
  background: transparent !important;
  border-radius: 4px;
  color: var(--sl-text);
  font-family: inherit;
  font-size: 0.84rem;
  box-sizing: border-box;
  padding: 0;
}

.sl-search-input:focus,
.sl-search-input:focus-visible {
  outline: none !important;
  box-shadow: none !important;
  border: none !important;
}

.sl-search-input::placeholder {
  color: var(--sl-text-muted);
  opacity: 0.75;
  font-size: 0.84rem;
}

.sl-search-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border: 1px solid var(--sl-border);
  border-radius: 4px;
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.04));
  color: var(--sl-text-muted);
  font-family: inherit;
  font-size: 0.6875rem;
  font-weight: 500;
  line-height: 1;
  user-select: none;
  pointer-events: none;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.05);
}

.sl-search-clear-btn {
  background: transparent;
  border: none;
  color: var(--sl-text-muted);
  font-size: 0.8125rem;
  cursor: pointer;
  padding: 0.2rem;
  margin-left: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: color 0.15s ease, background 0.15s ease;
  line-height: 1;
}

.sl-search-clear-btn:hover {
  color: var(--sl-text);
  background: var(--sl-card-bg-hover, rgba(0, 0, 0, 0.06));
}

/* Banner de Resultados da Busca */
.sl-search-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.03));
  border: 1px solid var(--sl-border);
  border-radius: 8px;
  padding: 0.5rem 0.85rem;
  margin-bottom: 1rem;
  font-size: 0.8rem;
  color: var(--sl-text-muted);
}

.sl-search-banner-clear {
  background: transparent;
  border: none;
  color: var(--sl-accent);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  text-decoration: underline;
  padding: 0;
}

.sl-search-banner-clear:hover {
  color: var(--sl-accent-hover);
}

@media (max-width: 640px) {
  .sl-header {
    flex-wrap: wrap;
    gap: 0.75rem;
  }
  .sl-toolbar {
    width: 100%;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .sl-search-wrapper {
    flex: 1 1 200px;
    width: auto !important;
  }
  .sl-toolbar-actions {
    margin-left: auto;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .sl-toolbar-count {
    font-size: 0.8rem;
  }
}

.sl-brand-tag {
  font-size: 0.75rem;
  color: var(--sl-text-muted);
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.sl-brand-tag a {
  color: var(--sl-accent);
  text-decoration: none;
  font-weight: 500;
}

.sl-brand-tag a:hover {
  text-decoration: underline;
}

/* Caixa de Escrita de Novo Comentário (Composer) */
.sl-composer {
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 10px);
  padding: 0;
  margin-bottom: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  position: relative;
  z-index: 20;
}

/* Abas do Composer: Escreva / Prévia e Controle Tipográfico Aa */
.sl-composer-tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.03));
  border-bottom: 1px solid var(--sl-border);
  border-top-left-radius: calc(var(--sl-radius, 10px) - 1px);
  border-top-right-radius: calc(var(--sl-radius, 10px) - 1px);
  padding: 0.25rem 0.5rem;
}

.sl-tabs-group {
  display: flex;
  gap: 0.25rem;
}

.sl-tab {
  background: transparent;
  border: none;
  padding: 0.4rem 0.75rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--sl-text-muted);
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.sl-tab:hover {
  color: var(--sl-text);
}

.sl-tab.sl-tab-active {
  background: var(--sl-surface);
  color: var(--sl-accent);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.sl-composer-tabs-actions {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  position: relative;
}

.sl-code-menu-wrapper {
  position: relative;
}

.sl-code-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 0.25rem 0.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace;
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  user-select: none;
}

.sl-code-toggle:hover {
  border-color: var(--sl-border);
  color: var(--sl-text);
  background: var(--sl-surface);
}

.sl-code-toggle.sl-code-toggle-active {
  background: var(--sl-bg);
  border-color: var(--sl-accent);
  color: var(--sl-accent);
}

/* Popover do Seletor de Linguagens */
.sl-code-picker-popover {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  width: 250px;
  max-width: 90vw;
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 8px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  padding: 0.5rem;
  z-index: 100;
  animation: sl-fade-in 0.15s ease;
}

.sl-code-picker-title {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--sl-text-muted);
  padding: 0.2rem 0.4rem 0.4rem;
  border-bottom: 1px solid var(--sl-border);
  margin-bottom: 0.35rem;
}

.sl-code-lang-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.25rem;
  max-height: 210px;
  overflow-y: auto;
}

.sl-code-lang-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 0.3rem 0.45rem;
  cursor: pointer;
  text-align: left;
  transition: all 0.12s ease;
  width: 100%;
}

.sl-code-lang-btn:hover {
  background: var(--sl-bg);
  border-color: var(--sl-border);
}

.sl-code-lang-name {
  font-size: 0.78rem;
  color: var(--sl-text);
  font-weight: 500;
}

.sl-code-lang-tag {
  font-size: 0.68rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--sl-accent);
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.05));
  padding: 0.1rem 0.3rem;
  border-radius: 4px;
}

.sl-font-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 0.25rem 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
}

.sl-font-toggle:hover {
  border-color: var(--sl-border);
  color: var(--sl-text);
}

.sl-font-toggle.sl-mono-active {
  background: var(--sl-bg);
  border-color: var(--sl-accent);
  color: var(--sl-accent);
}

/* Área de Texto com Auto-grow */
.sl-composer-body {
  padding: 0.75rem;
}

.sl-textarea {
  width: 100%;
  min-height: 85px;
  background: transparent;
  border: none;
  color: var(--sl-text);
  font-family: inherit;
  font-size: 0.95rem;
  line-height: 1.5;
  resize: vertical;
  outline: none;
  display: block;
}

.sl-textarea.sl-monospace {
  font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace !important;
  font-size: 0.9rem;
}

.sl-textarea::placeholder {
  color: var(--sl-text-muted);
}

/* Área de Prévia do Markdown */
.sl-preview-area {
  min-height: 85px;
  padding: 0.5rem;
  color: var(--sl-text);
  font-size: 0.95rem;
  line-height: 1.6;
  word-break: break-word;
}

.sl-preview-area.sl-monospace {
  font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace !important;
}

.sl-preview-empty {
  color: var(--sl-text-muted);
  font-style: italic;
}

.sl-composer-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.02));
  border-top: 1px solid var(--sl-border);
  border-bottom-left-radius: calc(var(--sl-radius, 10px) - 1px);
  border-bottom-right-radius: calc(var(--sl-radius, 10px) - 1px);
  position: relative;
}

.sl-composer-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Emoji Picker e Ações Rápidas */
.sl-emoji-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sl-btn-emoji,
.sl-btn-toolbar-media {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  font-size: 1.15rem;
  cursor: pointer;
  color: var(--sl-text);
  line-height: 1;
  transition: all 0.15s ease;
  box-sizing: border-box;
  flex-shrink: 0;
}

.sl-btn-emoji:hover,
.sl-btn-emoji.sl-btn-emoji-active,
.sl-btn-toolbar-media:hover {
  border-color: var(--sl-accent);
  background: var(--sl-card-bg-hover, rgba(255, 255, 255, 0.08));
  transform: scale(1.05);
}

.sl-emoji-popover {
  position: absolute;
  bottom: calc(100% + 12px);
  right: 0;
  width: 320px;
  max-width: calc(100vw - 36px);
  background: var(--sl-surface, var(--sl-bg));
  border: 1px solid var(--sl-border);
  border-radius: 10px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.38), 0 0 0 1px rgba(255, 255, 255, 0.06);
  padding: 0.6rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  animation: sl-fade-in 0.15s ease;
}

/* Header com Título e Botões de Navegação (Mobile / Scroll) */
.sl-emoji-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid var(--sl-border);
}

.sl-emoji-title {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--sl-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.sl-emoji-nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.sl-emoji-nav-btn {
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--sl-border);
  border-radius: 4px;
  padding: 0.22rem 0.45rem;
  font-size: 0.72rem;
  color: var(--sl-text);
  cursor: pointer;
  line-height: 1;
  transition: all 0.12s ease;
}

.sl-emoji-nav-btn:hover {
  background: var(--sl-accent-subtle, rgba(88, 166, 255, 0.2));
  border-color: var(--sl-accent);
  color: var(--sl-accent);
}

.sl-emoji-close-btn:hover {
  background: rgba(248, 81, 73, 0.15);
  border-color: rgba(248, 81, 73, 0.4);
  color: #f85149;
}

/* Seletor de Tom de Pele (Skin Tone / Estilo WhatsApp / Unicode Fitzpatrick) */
.sl-skin-tone-toggle-btn {
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--sl-border);
  border-radius: 4px;
  padding: 0.15rem 0.35rem;
  font-size: 0.88rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: all 0.15s ease;
}

.sl-skin-tone-toggle-btn:hover,
.sl-skin-tone-toggle-btn.sl-tone-active {
  border-color: var(--sl-accent);
  background: var(--sl-accent-subtle, rgba(88, 166, 255, 0.18));
  transform: scale(1.08);
}

.sl-skin-tone-panel {
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--sl-accent);
  border-radius: 8px;
  padding: 0.45rem 0.55rem;
  margin-bottom: 0.45rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  animation: sl-fade-in 0.12s ease;
}

.sl-skin-tone-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.71rem;
  font-weight: 600;
  color: var(--sl-accent);
}

.sl-skin-tone-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3px;
}

.sl-tone-btn {
  background: var(--sl-surface, var(--sl-bg));
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  padding: 0.22rem 0.35rem;
  font-size: 1.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: transform 0.1s ease, border-color 0.15s ease, background 0.15s ease;
}

.sl-tone-btn:hover {
  transform: scale(1.22);
  border-color: var(--sl-accent);
  background: var(--sl-accent-subtle, rgba(88, 166, 255, 0.2));
}

.sl-tone-btn.sl-tone-selected {
  border-color: var(--sl-accent);
  background: var(--sl-accent-subtle, rgba(88, 166, 255, 0.25));
  box-shadow: 0 0 0 1px var(--sl-accent);
}

/* Área de Rolagem com Barra Visível (Mouse Wheel / Touchpad / Mobile) */
.sl-emoji-scroll {
  max-height: 195px;
  overflow-y: scroll;
  overflow-x: hidden;
  padding-right: 0.35rem;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: var(--sl-accent) var(--sl-tab-bg, rgba(0, 0, 0, 0.06));
}

.sl-emoji-scroll::-webkit-scrollbar {
  width: 6px;
}

.sl-emoji-scroll::-webkit-scrollbar-track {
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.06));
  border-radius: 4px;
}

.sl-emoji-scroll::-webkit-scrollbar-thumb {
  background: var(--sl-accent);
  border-radius: 4px;
}

.sl-emoji-category {
  margin-bottom: 0.55rem;
}

.sl-emoji-category:last-child {
  margin-bottom: 0;
}

.sl-emoji-category-title {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--sl-text-muted);
  margin-bottom: 0.25rem;
  display: block;
}

.sl-emoji-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
}

.sl-emoji-item {
  background: transparent;
  border: none;
  font-size: 1.25rem;
  padding: 0.28rem 0;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.1s ease, background 0.1s ease;
}

.sl-emoji-item:hover {
  background: var(--sl-accent-subtle, rgba(88, 166, 255, 0.18));
  transform: scale(1.22);
}

.sl-emoji-gif-btn,
.sl-emoji-img-btn {
  width: 100%;
  margin-top: 2px;
  padding: 0.4rem 0.5rem;
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.04));
  border: 1px dashed var(--sl-border);
  border-radius: 6px;
  color: var(--sl-text-muted);
  font-size: 0.76rem;
  cursor: pointer;
  text-align: center;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
}

.sl-emoji-gif-btn:hover,
.sl-emoji-img-btn:hover {
  color: var(--sl-accent);
  border-color: var(--sl-accent);
  background: var(--sl-card-bg-hover, rgba(255, 255, 255, 0.06));
}

/* Botões */
.sl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  height: 36px;
  padding: 0 0.95rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1px solid transparent;
  box-sizing: border-box;
  white-space: nowrap;
}

.sl-btn-primary {
  background: var(--sl-btn-primary-bg, var(--sl-accent));
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  font-weight: 600;
}

.sl-btn-primary:hover {
  background: var(--sl-btn-primary-hover, var(--sl-accent-hover));
}

.sl-btn-primary span:first-child {
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));
}

.sl-btn-secondary {
  background: var(--sl-bg);
  color: var(--sl-text);
  border-color: var(--sl-border);
}

.sl-btn-secondary:hover {
  border-color: var(--sl-text-muted);
}

/* Botão Verde de Login do GitHub */
.sl-btn-github {
  background: #238636;
  color: #ffffff;
  border: 1px solid rgba(240, 246, 252, 0.1);
  font-weight: 600;
}

.sl-btn-github:hover {
  background: #2ea043;
}

.sl-btn-github svg {
  fill: currentColor;
}

/* Status do Usuário Logado e Broker */
.sl-user-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8125rem;
  color: var(--sl-text);
  font-weight: 500;
  line-height: 1;
}

.sl-user-avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid var(--sl-border);
  object-fit: cover;
  flex-shrink: 0;
}

.sl-user-name {
  display: inline-flex;
  align-items: center;
  line-height: 1;
  color: var(--sl-text);
  font-weight: 500;
}

.sl-btn-logout {
  background: transparent;
  border: 1px solid transparent;
  color: var(--sl-text-muted);
  font-family: inherit;
  font-size: 0.75rem;
  cursor: pointer;
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
  transition: all 0.15s ease;
  display: inline-flex;
  align-items: center;
  line-height: 1;
  vertical-align: middle;
}

.sl-btn-logout:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.2);
}

.sl-broker-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  color: var(--sl-text-muted);
}

.sl-broker-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22c55e;
}

.sl-broker-dot.sl-broker-standalone {
  background: #f59e0b;
}

/* Lista de Comentários e Threads */
.sl-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Card de Comentário */
.sl-card {
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 10px);
  padding: 1.1rem;
  box-shadow: 0 1px 2px rgba(0,0,0,0.03);
  position: relative;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.sl-card:hover {
  border-color: var(--sl-accent);
}

/* Destaque pulsante para Deep Linking (#comment-123) */
.sl-card.sl-highlight {
  border-color: var(--sl-accent);
  box-shadow: 0 0 0 3px var(--sl-accent-glow, rgba(146, 64, 14, 0.2));
}

/* Card Fixado pelo Autor */
.sl-card.sl-card-pinned {
  border-color: var(--sl-accent);
  box-shadow: 0 0 14px var(--sl-accent-glow, rgba(56, 189, 248, 0.25)), 0 2px 8px rgba(0, 0, 0, 0.04);
}

.sl-pinned-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  background: rgba(56, 189, 248, 0.12);
  color: var(--sl-accent);
  border: 1px solid var(--sl-accent);
  user-select: none;
  font-family: inherit;
  line-height: inherit;
  box-sizing: border-box;
}

button.sl-pinned-badge-clickable {
  cursor: pointer;
  background: rgba(56, 189, 248, 0.12);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

button.sl-pinned-badge-clickable:hover {
  background: rgba(56, 189, 248, 0.25);
  box-shadow: 0 0 10px var(--sl-accent-glow, rgba(56, 189, 248, 0.35));
  transform: translateY(-1px);
}

button.sl-pinned-badge-clickable:active {
  transform: translateY(0);
}

.sl-card.sl-card-menu-open,
.sl-card:has(.sl-dropdown-menu) {
  z-index: 40;
}

.sl-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.65rem;
  gap: 0.5rem;
}

.sl-author-info {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.sl-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--sl-border);
  flex-shrink: 0;
}

.sl-author-top-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.sl-author-name {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--sl-text);
  text-decoration: none;
}

.sl-author-name:hover {
  color: var(--sl-accent);
  text-decoration: underline;
}

.sl-author-badge {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
  background: var(--sl-accent);
  color: var(--sl-accent-contrast, #ffffff);
}

.sl-card-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sl-date {
  font-size: 0.75rem;
  color: var(--sl-text-muted);
}

.sl-edited-tag {
  font-size: 0.75rem;
  color: var(--sl-text-muted);
  font-style: italic;
}

/* Menu de Três Pontinhos (•••) */
.sl-menu-container {
  position: relative;
}

.sl-menu-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sl-menu-btn {
  background: transparent;
  border: none;
  color: var(--sl-text-muted);
  cursor: pointer;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-size: 0.9rem;
  line-height: 1;
  transition: all 0.15s ease;
}

.sl-menu-btn:hover {
  background: var(--sl-bg);
  color: var(--sl-text);
}

.sl-dropdown,
.sl-dropdown-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: 8px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  z-index: 60;
  min-width: 160px;
  display: flex;
  flex-direction: column;
  padding: 0.35rem;
  gap: 0.15rem;
  overflow: visible;
  backdrop-filter: blur(8px);
}

.sl-dropdown-item {
  background: transparent;
  border: none;
  text-align: left;
  padding: 0.45rem 0.65rem;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--sl-text);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 6px;
  transition: background 0.15s ease, color 0.15s ease;
  white-space: nowrap;
  user-select: none;
  width: 100%;
  box-sizing: border-box;
}

.sl-dropdown-item:hover {
  background: var(--sl-bg);
  color: var(--sl-accent);
}

.sl-dropdown-item.sl-danger:hover,
.sl-dropdown-item.sl-dropdown-danger:hover {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

/* Corpo do Comentário com Markdown */
.sl-body {
  font-size: 0.95rem;
  color: var(--sl-text);
  line-height: 1.6;
  margin-bottom: 0.75rem;
  word-break: break-word;
}

.sl-body p {
  margin: 0 0 0.5rem 0;
}

.sl-body p:last-child {
  margin-bottom: 0;
}

.sl-body code,
.sl-card-body code:not(.sl-code-body),
.sl-preview-area code:not(.sl-code-body),
.sl-inline-code {
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  padding: 0.12rem 0.4rem;
  border-radius: 4px;
  font-size: 0.85em;
  font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace;
  color: var(--sl-accent);
}

/* Modo de Edição In-Place */
.sl-edit-mode {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin: 0.5rem 0 0.75rem 0;
}

.sl-edit-mode .sl-textarea {
  min-height: 90px;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 8px);
  background: var(--sl-bg);
  box-sizing: border-box;
}

.sl-edit-mode .sl-textarea:focus {
  border-color: var(--sl-accent);
  box-shadow: 0 0 0 2px var(--sl-mention-bg);
}

.sl-edit-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}

.sl-edit-actions .sl-btn {
  padding: 0.4rem 0.9rem;
  font-size: 0.85rem;
  font-weight: 500;
  border-radius: var(--sl-radius, 6px);
  cursor: pointer;
  transition: all 0.15s ease;
}

/* Bloco de Código Técnico Estruturado */
.sl-code-block {
  position: relative;
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 8px);
  margin: 0.75rem 0;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.sl-code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.35rem 0.75rem;
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.03));
  border-bottom: 1px solid var(--sl-border);
  font-size: 0.75rem;
}

.sl-code-badge {
  font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--sl-accent);
  text-transform: lowercase;
  letter-spacing: 0.03em;
}

.sl-code-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 4px;
  padding: 0.2rem 0.45rem;
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
}

.sl-code-copy-btn:hover {
  background: var(--sl-surface);
  border-color: var(--sl-border);
  color: var(--sl-text);
}

.sl-code-copy-btn.sl-copied {
  color: #10b981;
  border-color: rgba(16, 185, 129, 0.3);
  background: rgba(16, 185, 129, 0.08);
}

/* Elemento <pre> do Código */
.sl-code-pre {
  display: block !important;
  box-sizing: border-box !important;
  margin: 0 !important;
  padding: 0.5rem 0 !important;
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  overflow-x: auto !important;
  overflow-y: auto !important;
  scroll-behavior: smooth;
  font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace !important;
  font-size: 0.78rem !important;
  line-height: 1.35rem !important;
}

/* Quando longo e minimizado (default para > 20 linhas) */
.sl-code-block-long.sl-collapsed .sl-code-pre {
  max-height: 290px !important;
  overflow-y: auto !important;
}

/* Quando expandido */
.sl-code-block-long.sl-expanded .sl-code-pre {
  max-height: none !important;
  overflow-y: visible !important;
}

.sl-code-pre::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
.sl-code-pre::-webkit-scrollbar-track {
  background: transparent;
}
.sl-code-pre::-webkit-scrollbar-thumb {
  background: var(--sl-border);
  border-radius: 4px;
}
.sl-code-pre::-webkit-scrollbar-thumb:hover {
  background: var(--sl-text-muted);
}

/* Barra inferior de Expandir / Minimizar Código */
.sl-code-expand-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.35rem 0.75rem;
  background: var(--sl-tab-bg, rgba(0, 0, 0, 0.03));
  border-top: 1px solid var(--sl-border);
}

.sl-code-expand-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: transparent;
  border: none;
  color: var(--sl-accent);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.2rem 0.75rem;
  border-radius: 4px;
  transition: all 0.15s ease;
}

.sl-code-expand-btn:hover {
  background: var(--sl-surface);
  color: var(--sl-text);
}

/* Controles Flutuantes de Rolagem de Código (Mobile & Desktop) */
.sl-code-scroll-controls {
  position: absolute;
  bottom: 38px; /* Acima da barra de expandir */
  right: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  padding: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  backdrop-filter: blur(8px);
  z-index: 5;
  opacity: 0.85;
  transition: opacity 0.15s ease, transform 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.sl-code-block-long.sl-expanded .sl-code-scroll-controls {
  display: none;
}

.sl-code-block:hover .sl-code-scroll-controls,
.sl-code-scroll-controls:hover,
.sl-code-scroll-controls:focus-within {
  opacity: 1;
}

/* Brilho Neon no Container ao interagir com as setas */
.sl-code-scroll-controls:has(.sl-code-scroll-btn:active:not(.sl-disabled)) {
  border-color: var(--sl-accent);
  box-shadow: 0 0 16px rgba(56, 189, 248, 0.45), 0 2px 8px rgba(0, 0, 0, 0.25);
}

.sl-code-scroll-btn {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 4px;
  color: var(--sl-text);
  cursor: pointer;
  padding: 0;
  transition: background 0.12s ease, color 0.12s ease, opacity 0.12s ease, box-shadow 0.15s ease, transform 0.1s ease;
}

.sl-code-scroll-btn:hover:not(.sl-disabled) {
  background: var(--sl-hover, rgba(125, 125, 125, 0.15));
  color: var(--sl-accent);
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.35);
}

/* Efeito Neon Vibrante ao Clicar / Tocar (:active) */
.sl-code-scroll-btn:active:not(.sl-disabled) {
  color: var(--sl-accent);
  background: rgba(56, 189, 248, 0.2);
  box-shadow: 0 0 14px var(--sl-accent), inset 0 0 6px var(--sl-accent);
  filter: drop-shadow(0 0 6px var(--sl-accent));
  transform: scale(0.9);
}

.sl-code-scroll-btn.sl-disabled {
  opacity: 0.25;
  cursor: not-allowed;
  pointer-events: none;
}

.sl-code-body {
  display: block;
  width: 100%;
}

.sl-code-line {
  display: flex;
  align-items: baseline;
  min-height: 1.35rem;
  line-height: 1.35rem;
  transition: background 0.1s ease;
}

.sl-code-line:hover {
  background: rgba(125, 125, 125, 0.06);
}

.sl-line-num {
  width: 2.8rem;
  min-width: 2.8rem;
  text-align: right;
  padding: 0 0.65rem 0 0.5rem;
  color: var(--sl-text-muted);
  opacity: 0.45;
  user-select: none;
  -webkit-user-select: none;
  font-size: 0.72rem;
  line-height: 1.35rem;
  border-right: 1px solid var(--sl-border);
  flex-shrink: 0;
  box-sizing: border-box;
}

.sl-line-code {
  flex: 1;
  padding-left: 0.65rem;
  padding-right: 0.65rem;
  white-space: pre;
  color: var(--sl-text);
  font-size: 0.78rem;
  line-height: 1.35rem;
  tab-size: 2;
  word-break: normal;
  overflow-wrap: normal;
  box-sizing: border-box;
}

.sl-body pre {
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  padding: 0.75rem;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.85em;
  margin: 0.5rem 0;
}

.sl-body pre code {
  background: transparent;
  border: none;
  padding: 0;
}

.sl-body blockquote {
  margin: 0.5rem 0;
  padding-left: 0.75rem;
  border-left: 3px solid var(--sl-accent);
  color: var(--sl-text-muted);
}

.sl-card-body a,
.sl-body a {
  color: var(--sl-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: opacity 0.15s ease;
}

.sl-card-body a:hover,
.sl-body a:hover {
  opacity: 0.85;
}

/* Imagens e GIFs Animados Embutidos (Delimitação e Harmonia) */
.sl-card-body img:not(.sl-emoji-inline),
.sl-preview-area img:not(.sl-emoji-inline),
.sl-body img:not(.sl-emoji-inline) {
  max-width: 100%;
  max-height: 280px;
  min-height: 80px;
  height: auto;
  width: auto;
  object-fit: contain;
  border-radius: var(--sl-radius-md, 8px);
  margin: 0.6rem 0;
  display: block;
  box-shadow: var(--sl-shadow-sm, 0 2px 8px rgba(0, 0, 0, 0.15));
  border: 1px solid var(--sl-border);
  background: rgba(0, 0, 0, 0.05);
  cursor: zoom-in;
  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease;
}

.sl-card-body img:not(.sl-emoji-inline):hover {
  transform: translateY(-2px) scale(1.008);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
}

.sl-card-body img.sl-emoji-inline,
.sl-preview-area img.sl-emoji-inline,
.sl-body img.sl-emoji-inline {
  display: inline-block;
  vertical-align: -0.2em;
  height: 1.3em;
  width: auto;
  margin: 0 0.15em;
  box-shadow: none;
}

/* Menções de Nicknames (@usuario) Estilo Chip / Tag */
.sl-mention {
  color: var(--sl-mention-color, var(--sl-accent)) !important;
  font-weight: 600;
  font-size: 0.88em;
  text-decoration: none !important;
  background: var(--sl-mention-bg, rgba(88, 166, 255, 0.14));
  padding: 0.12rem 0.45rem;
  border-radius: 5px;
  border: 1px solid var(--sl-mention-border, rgba(88, 166, 255, 0.28));
  display: inline-flex;
  align-items: center;
  line-height: 1.3;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.sl-mention:hover {
  background: var(--sl-mention-hover, rgba(88, 166, 255, 0.25));
  border-color: var(--sl-accent);
  color: var(--sl-accent-hover, var(--sl-accent)) !important;
}

/* Rodapé do Card (Reações, Responder e Áudio) */
.sl-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.5rem;
}

.sl-actions-left {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.sl-reaction-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  font-size: 0.8rem;
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
}

.sl-reaction-btn:hover {
  border-color: var(--sl-accent);
  color: var(--sl-text);
}

.sl-reaction-btn.sl-active,
.sl-reaction-btn.sl-reacted {
  background: var(--sl-accent);
  color: var(--sl-accent-contrast, #ffffff);
  border-color: var(--sl-accent);
  font-weight: 600;
}

/* ========================================================
   REATIVIDADE ESTILO LINKEDIN (FLUTUANTE E SUMMARY)
   ======================================================== */
.sl-reaction-container {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sl-reaction-trigger-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  user-select: none;
}

.sl-reaction-trigger-btn:hover {
  border-color: var(--sl-accent);
  color: var(--sl-text);
  background: var(--sl-surface);
}

.sl-reaction-trigger-btn.sl-reacted {
  background: var(--sl-mention-bg, rgba(88, 166, 255, 0.14));
  border-color: var(--sl-accent);
  color: var(--sl-accent);
  font-weight: 600;
}

/* Popover Flutuante LinkedIn */
.sl-reaction-popover {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: 9999px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.28), 0 4px 10px -2px rgba(0, 0, 0, 0.15);
  display: none;
  align-items: center;
  padding: 4px 8px;
  gap: 6px;
  z-index: 60;
  backdrop-filter: blur(8px);
  animation: sl-popover-in 0.18s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  white-space: nowrap;
}

@keyframes sl-popover-in {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.92);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Mostrar ao passar o mouse no container ou se estiver ativo (mobile tap) */
.sl-reaction-container:hover .sl-reaction-popover,
.sl-reaction-container.sl-popover-open .sl-reaction-popover {
  display: flex;
}

/* Área de segurança invisível abaixo do popover para o mouse não perder o hover */
.sl-reaction-popover::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -10px;
  height: 10px;
}

/* Botões do Picker com micro-animação */
.sl-reaction-picker-item {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 1.35rem;
  line-height: 1;
  padding: 4px 6px;
  border-radius: 50%;
  position: relative;
  transition: transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.12s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sl-reaction-picker-item:hover {
  transform: translateY(-5px) scale(1.35);
  background: rgba(125, 125, 125, 0.12);
}

.sl-reaction-picker-item:active {
  transform: scale(0.95);
}

/* Tooltip elegante em cada emoji */
.sl-reaction-picker-item::before {
  content: attr(data-tooltip);
  position: absolute;
  bottom: 120%;
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  background: rgba(15, 23, 42, 0.9);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 4px;
  opacity: 0;
  pointer-events: none;
  transition: all 0.15s ease;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}

.sl-reaction-picker-item:hover::before {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* Resumo e Badges de Reações já recebidas */
.sl-reactions-summary {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  flex-wrap: wrap;
}

.sl-reaction-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.45rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  user-select: none;
}

.sl-reaction-badge:hover {
  border-color: var(--sl-accent);
  color: var(--sl-text);
  transform: translateY(-1px);
}

.sl-reaction-badge.sl-reacted {
  background: var(--sl-mention-bg, rgba(88, 166, 255, 0.14));
  border-color: var(--sl-accent);
  color: var(--sl-accent);
  font-weight: 600;
}

/* ========================================================
   MODAL DE INSERÇÃO SEGURA DE MÍDIA (ANTI-NSFW / CONTEÚDO ADULTO)
   ======================================================== */
.sl-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: sl-fade-in 0.15s ease-out forwards;
}

.sl-modal-box {
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 12px);
  width: 100%;
  max-width: 480px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.35), 0 8px 10px -6px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  animation: sl-scale-up 0.18s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes sl-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes sl-scale-up {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.sl-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--sl-border);
}

.sl-modal-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--sl-text);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sl-modal-close-btn {
  background: transparent;
  border: none;
  color: var(--sl-text-muted);
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
  padding: 0.25rem;
  border-radius: 4px;
}

.sl-modal-close-btn:hover {
  color: var(--sl-text);
}

.sl-modal-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.sl-modal-notice {
  font-size: 0.78rem;
  color: var(--sl-text-muted);
  background: var(--sl-bg);
  border-left: 3px solid #22c55e;
  padding: 0.5rem 0.75rem;
  border-radius: 0 6px 6px 0;
  line-height: 1.4;
}

.sl-modal-input-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.sl-modal-label {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--sl-text);
}

.sl-modal-input {
  width: 100%;
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  padding: 0.6rem 0.75rem;
  font-size: 0.85rem;
  color: var(--sl-text);
  outline: none;
  transition: border-color 0.15s ease;
}

.sl-modal-input:focus {
  border-color: var(--sl-accent);
}

.sl-modal-input:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  background: rgba(125, 125, 125, 0.08);
  border-style: dashed;
}

.sl-modal-error {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid rgba(239, 68, 68, 0.25);
}

/* Linha de Salvamento na Coleção (Modais de Mídia) */
.sl-modal-collection-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.15rem;
  margin-bottom: 0.2rem;
}

.sl-btn-save-collection {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 500;
  border-radius: 6px;
  background: var(--sl-bg);
  border: 1px dashed var(--sl-border);
  color: var(--sl-text-primary);
  cursor: pointer;
  transition: all 0.15s ease;
}

.sl-btn-save-collection:hover {
  background: var(--sl-card-bg);
  border-color: var(--sl-accent);
  color: var(--sl-accent);
}

.sl-modal-success-badge {
  font-size: 0.75rem;
  font-weight: 500;
  color: #10b981;
  display: inline-flex;
  align-items: center;
}

.sl-modal-recents {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.sl-modal-recents-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--sl-text-muted);
}

.sl-confirm-clear-box {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: 4px;
  padding: 0.15rem 0.45rem;
}

.sl-confirm-clear-text {
  font-size: 0.72rem;
  color: #ef4444;
  font-weight: 600;
}

.sl-confirm-clear-actions {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.sl-btn-confirm-yes {
  background: #ef4444;
  color: #ffffff;
  border: none;
  font-size: 0.7rem;
  font-weight: 600;
  border-radius: 3px;
  padding: 0.1rem 0.4rem;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.sl-btn-confirm-yes:hover {
  opacity: 0.85;
}

.sl-btn-confirm-no {
  background: transparent;
  color: var(--sl-text-muted);
  border: 1px solid var(--sl-border);
  font-size: 0.7rem;
  border-radius: 3px;
  padding: 0.1rem 0.35rem;
  cursor: pointer;
  transition: color 0.15s ease;
}

.sl-btn-confirm-no:hover {
  color: var(--sl-text-primary);
}

.sl-modal-recents-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sl-btn-manage-recents,
.sl-btn-clear-recents {
  background: transparent;
  border: none;
  font-size: 0.72rem;
  color: var(--sl-text-muted);
  cursor: pointer;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  transition: all 0.15s ease;
}

.sl-btn-manage-recents:hover {
  color: var(--sl-accent);
}

.sl-btn-manage-recents.sl-active {
  color: var(--sl-accent);
  font-weight: 600;
}

.sl-btn-clear-recents:hover {
  color: #ef4444;
}

.sl-modal-recents-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.45rem;
  max-height: 175px;
  overflow-y: auto;
  padding-right: 2px;
}

.sl-modal-recents-grid::-webkit-scrollbar {
  width: 4px;
}
.sl-modal-recents-grid::-webkit-scrollbar-track {
  background: transparent;
}
.sl-modal-recents-grid::-webkit-scrollbar-thumb {
  background: var(--sl-border);
  border-radius: 4px;
}

.sl-recent-gif-wrapper {
  position: relative;
  border-radius: 6px;
  overflow: hidden;
}

.sl-recent-gif-item {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 6px;
  border: 1px solid var(--sl-border);
  overflow: hidden;
  background: var(--sl-bg);
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
}

.sl-recent-gif-item:hover {
  transform: scale(1.03);
  border-color: var(--sl-accent);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.sl-recent-gif-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Botão de Exclusão Individual de Mídia Recente (GIF ou Imagem) */
.sl-btn-delete-recent-gif,
.sl-btn-delete-recent-image {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(4px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 0.15s ease, transform 0.15s ease, background 0.15s ease;
  z-index: 2;
  padding: 0;
}

.sl-recent-gif-wrapper:hover .sl-btn-delete-recent-gif,
.sl-recent-gif-wrapper:hover .sl-btn-delete-recent-image,
.sl-recent-gif-wrapper:focus-within .sl-btn-delete-recent-gif,
.sl-recent-gif-wrapper:focus-within .sl-btn-delete-recent-image {
  opacity: 1;
  transform: scale(1);
}

.sl-managing-recents .sl-btn-delete-recent-gif,
.sl-managing-recents .sl-btn-delete-recent-image {
  opacity: 1;
  transform: scale(1);
  background: #ef4444;
  border-color: #ef4444;
}

.sl-btn-delete-recent-gif:hover,
.sl-btn-delete-recent-image:hover {
  background: #dc2626;
  border-color: #dc2626;
  transform: scale(1.1);
}

@media (max-width: 640px) {
  .sl-modal-recents-grid {
    grid-template-columns: repeat(3, 1fr);
    max-height: 160px;
  }
}

/* Card de Prévia da URL */
.sl-url-preview-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.45rem 0.65rem;
  border-radius: 6px;
  background: rgba(125, 125, 125, 0.05);
  border: 1px solid var(--sl-border);
  margin-top: 0.35rem;
}

.sl-url-preview-img {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  object-fit: cover;
  border: 1px solid var(--sl-border);
}

.sl-url-preview-label {
  font-size: 0.75rem;
  color: var(--sl-text-muted);
  font-weight: 500;
}

.sl-modal-preview-box {
  border: 1px dashed var(--sl-border);
  border-radius: 8px;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 110px;
  background: var(--sl-bg);
  text-align: center;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.sl-modal-preview-box.sl-drag-over {
  border-color: var(--sl-accent);
  background: rgba(56, 189, 248, 0.1);
  box-shadow: 0 0 0 2px var(--sl-accent-glow, rgba(56, 189, 248, 0.3));
}

.sl-modal-preview-img {
  max-width: 100%;
  max-height: 180px;
  object-fit: contain;
  border-radius: 4px;
}

.sl-modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border-top: 1px solid var(--sl-border);
  background: var(--sl-bg);
}

.sl-blocked-media-notice {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #ef4444;
  font-size: 0.78rem;
  font-weight: 500;
  margin: 0.5rem 0;
}

.sl-embedded-img {
  max-width: min(100%, 520px);
  width: auto;
  max-height: 420px;
  object-fit: contain;
  border-radius: 8px;
  display: block;
  margin: 0.6rem 0;
  border: 1px solid var(--sl-border);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.15s ease;
}

.sl-embedded-img:hover {
  border-color: var(--sl-accent);
}

.sl-actions-right {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-left: auto;
  flex-wrap: wrap;
}

/* Botão de Tradução Consolidado (Canto Inferior Direito ao lado de Ouvir) */
.sl-translate-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 500;
  background: transparent;
  border: 1px solid var(--sl-border);
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  line-height: 1.3;
  text-decoration: none;
  white-space: nowrap;
}

.sl-translate-btn:hover {
  background: var(--sl-bg);
  border-color: var(--sl-accent);
  color: var(--sl-accent);
}

.sl-translate-btn.sl-translated {
  background: var(--sl-mention-bg, rgba(88, 166, 255, 0.14));
  border-color: var(--sl-mention-border, var(--sl-accent));
  color: var(--sl-mention-color, var(--sl-accent));
  font-weight: 600;
}

/* Botão de Responder (Estilo LinkedIn / Reddit) */
.sl-reply-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  background: transparent;
  border: 1px solid transparent;
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
}

.sl-reply-btn:hover {
  background: var(--sl-bg);
  border-color: var(--sl-border);
  color: var(--sl-accent);
}

/* Botão de Áudio (Web Speech API) */
.sl-audio-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  font-size: 0.75rem;
  background: transparent;
  border: 1px solid var(--sl-border);
  color: var(--sl-text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
}

.sl-audio-btn:hover {
  color: var(--sl-accent);
  border-color: var(--sl-accent);
}

.sl-audio-btn.sl-audio-playing {
  background: var(--sl-accent);
  color: var(--sl-accent-contrast, #ffffff);
  border-color: var(--sl-accent);
  animation: sl-pulse 1.5s infinite;
}

@keyframes sl-pulse {
  0% { opacity: 1; }
  50% { opacity: 0.7; }
  100% { opacity: 1; }
}

/* Respostas Aninhadas (Threads Estilo LinkedIn com Linha Guia) */
.sl-thread {
  margin-top: 0.75rem;
  padding-left: 1.5rem;
  border-left: 2px solid var(--sl-border);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.sl-card-reply,
.sl-reply-card {
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  border-radius: var(--sl-radius, 8px);
  padding: 0.85rem;
}

.sl-card-reply .sl-avatar,
.sl-reply-card .sl-avatar {
  width: 26px;
  height: 26px;
}

/* Botão de Toggle de Thread (Ver mais respostas / Recolher) */
.sl-thread-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: transparent;
  border: 1px dashed var(--sl-border);
  border-radius: 6px;
  color: var(--sl-text-muted);
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.35rem 0.65rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  margin-top: 0.25rem;
  align-self: flex-start;
}

.sl-thread-toggle-btn:hover {
  background: var(--sl-surface);
  border-color: var(--sl-accent);
  color: var(--sl-accent);
  transform: translateY(-1px);
}

/* Caixa de Resposta Inline */
.sl-inline-composer {
  margin-top: 0.75rem;
  padding: 0.75rem;
  background: var(--sl-bg);
  border: 1px solid var(--sl-border);
  border-radius: 8px;
}

.sl-inline-composer textarea {
  width: 100%;
  min-height: 60px;
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  padding: 0.5rem;
  color: var(--sl-text);
  font-family: inherit;
  font-size: 0.85rem;
  resize: vertical;
  outline: none;
  display: block;
}

.sl-inline-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

/* ========================================================
   PAGINAÇÃO INTELIGENTE & ROLAGEM SUAVE
   ======================================================== */
.sl-list {
  scrollbar-width: thin;
  scrollbar-color: var(--sl-border) transparent;
}

.sl-list::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.sl-list::-webkit-scrollbar-track {
  background: transparent;
}

.sl-list::-webkit-scrollbar-thumb {
  background: var(--sl-border);
  border-radius: 9999px;
}

.sl-list::-webkit-scrollbar-thumb:hover {
  background: var(--sl-accent);
}

.sl-pagination {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px dashed var(--sl-border);
}

.sl-pagination-controls {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
  justify-content: center;
}

.sl-page-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  padding: 0 0.5rem;
  border-radius: 6px;
  border: 1px solid var(--sl-border);
  background: var(--sl-surface);
  color: var(--sl-text);
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  user-select: none;
}

.sl-page-btn:hover:not(:disabled) {
  background: var(--sl-bg);
  border-color: var(--sl-accent);
  color: var(--sl-accent);
  transform: translateY(-1px);
}

.sl-page-btn.sl-page-active {
  background: var(--sl-accent);
  border-color: var(--sl-accent);
  color: var(--sl-accent-contrast, #ffffff);
  font-weight: 600;
  box-shadow: 0 2px 8px var(--sl-accent-glow, rgba(0, 0, 0, 0.15));
}

.sl-page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  border-color: var(--sl-border);
  color: var(--sl-text-muted);
}

.sl-page-nav-btn {
  padding: 0 0.65rem;
  font-size: 0.8rem;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.sl-pagination-info {
  font-size: 0.78rem;
  color: var(--sl-text-muted);
  user-select: none;
}

/* ========================================================
   DEFINIÇÕES DE TEMAS
   ======================================================== */

/* 0. Auto / Camaleão e Fallback Universal (Herda ou Auto-computa do Blog) */
:host,
:host([theme="auto"]),
:host(:not([theme])) {
  --sl-bg: var(--page-bg, var(--color-bg, #ffffff));
  --sl-surface: var(--page-card-bg, var(--color-surface, #ffffff));
  --sl-tab-bg: var(--page-tab-bg, rgba(0, 0, 0, 0.03));
  --sl-text: var(--page-text, var(--color-text, #1c1917));
  --sl-text-muted: var(--page-text-muted, #78716c);
  --sl-border: var(--page-border, var(--color-border, #e7e5e4));
  --sl-accent: var(--page-accent, var(--color-accent, #92400e));
  --sl-accent-hover: var(--page-accent-hover, var(--color-accent-hover, #b45309));
  --sl-accent-contrast: var(--page-accent-contrast, var(--color-accent-contrast, #ffffff));
  --sl-accent-glow: rgba(146, 64, 14, 0.25);
  --sl-mention-color: var(--page-accent, var(--color-accent, #92400e));
  --sl-mention-bg: rgba(146, 64, 14, 0.12);
  --sl-mention-border: rgba(146, 64, 14, 0.25);
}

/* 1. Cream (Warm Paper / Marginalia) */
:host([theme="cream"]) {
  --sl-bg: #f7f4ea;
  --sl-surface: #ffffff;
  --sl-tab-bg: #f0ebe0;
  --sl-text: #2c2724;
  --sl-text-muted: #78716c;
  --sl-border: #ded7c6;
  --sl-accent: #92400e;
  --sl-accent-hover: #b45309;
  --sl-accent-contrast: #ffffff;
  --sl-accent-glow: rgba(146, 64, 14, 0.25);
  --sl-mention-color: #92400e;
  --sl-mention-bg: rgba(146, 64, 14, 0.1);
  --sl-mention-border: rgba(146, 64, 14, 0.25);
}

/* 2. Midnight (Dark OLED) */
:host([theme="midnight"]) {
  --sl-bg: #0d1117;
  --sl-surface: #161b22;
  --sl-tab-bg: #090d13;
  --sl-text: #e6edf3;
  --sl-text-muted: #8b949e;
  --sl-border: #30363d;
  --sl-accent: #58a6ff;
  --sl-accent-hover: #79c0ff;
  --sl-accent-contrast: #0d1117;
  --sl-accent-glow: rgba(88, 166, 255, 0.25);
  --sl-mention-color: #79c0ff;
  --sl-mention-bg: rgba(56, 139, 253, 0.16);
  --sl-mention-border: rgba(56, 139, 253, 0.35);
  --sl-btn-primary-bg: #1f6feb;
  --sl-btn-primary-hover: #388bfd;
}

/* 3. Slate / Dark (Ardósia Naval / Vercel-style) */
:host([theme="slate"]),
:host([theme="dark"]) {
  --sl-bg: #0f172a;
  --sl-surface: #1e293b;
  --sl-tab-bg: #0b1120;
  --sl-text: #f8fafc;
  --sl-text-muted: #94a3b8;
  --sl-border: #334155;
  --sl-accent: #38bdf8;
  --sl-accent-hover: #0ea5e9;
  --sl-accent-contrast: #0f172a;
  --sl-accent-glow: rgba(56, 189, 248, 0.25);
  --sl-mention-color: #7dd3fc;
  --sl-mention-bg: rgba(56, 189, 248, 0.16);
  --sl-mention-border: rgba(56, 189, 248, 0.35);
  --sl-btn-primary-bg: #0284c7;
  --sl-btn-primary-hover: #0369a1;
}

/* 4. Clean White / Light (Minimalista) */
:host([theme="clean-white"]),
:host([theme="white"]),
:host([theme="light"]) {
  --sl-bg: #ffffff;
  --sl-surface: #f8fafc;
  --sl-tab-bg: #f1f5f9;
  --sl-text: #0f172a;
  --sl-text-muted: #64748b;
  --sl-border: #e2e8f0;
  --sl-accent: #2563eb;
  --sl-accent-hover: #1d4ed8;
  --sl-accent-contrast: #ffffff;
  --sl-accent-glow: rgba(37, 99, 235, 0.2);
  --sl-mention-color: #1d4ed8;
  --sl-mention-bg: rgba(37, 99, 235, 0.1);
  --sl-mention-border: rgba(37, 99, 235, 0.25);
}

/* 5. Terminal (Monospace CRT) */
:host([theme="terminal"]) {
  --sl-bg: #0a0e14;
  --sl-surface: #010409;
  --sl-tab-bg: #000000;
  --sl-text: #00ff66;
  --sl-text-muted: #009933;
  --sl-border: #00ff6633;
  --sl-accent: #00ff66;
  --sl-accent-hover: #33ff88;
  --sl-accent-contrast: #000000;
  --sl-accent-glow: rgba(0, 255, 102, 0.3);
  --sl-mention-color: #33ff88;
  --sl-mention-bg: rgba(0, 255, 102, 0.16);
  --sl-mention-border: rgba(0, 255, 102, 0.35);
  --sl-font: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, monospace;
}

/* 6. High Contrast (Acessibilidade Visual Máxima) */
:host([theme="high-contrast"]) {
  --sl-bg: #000000;
  --sl-surface: #0a0a0a;
  --sl-tab-bg: #141414;
  --sl-text: #ffffff;
  --sl-text-muted: #cccccc;
  --sl-border: #ffffff;
  --sl-accent: #ffff00;
  --sl-accent-hover: #ffff66;
  --sl-accent-contrast: #000000;
  --sl-accent-glow: rgba(255, 255, 0, 0.5);
  --sl-mention-color: #ffff00;
  --sl-mention-bg: rgba(255, 255, 0, 0.2);
  --sl-mention-border: rgba(255, 255, 0, 0.5);
}

/* 7. Protanopia & Deuteranopia (Daltonismo Calibrado) */
:host([theme="protanopia"]) {
  --sl-bg: #0e1726;
  --sl-surface: #1b263b;
  --sl-tab-bg: #0d1b2a;
  --sl-text: #e0e1dd;
  --sl-text-muted: #a0abbd;
  --sl-border: #415a77;
  --sl-accent: #f4d03f;
  --sl-accent-hover: #f7dc6f;
  --sl-accent-contrast: #0e1726;
  --sl-accent-glow: rgba(244, 208, 63, 0.3);
  --sl-mention-color: #f7dc6f;
  --sl-mention-bg: rgba(244, 208, 63, 0.16);
  --sl-mention-border: rgba(244, 208, 63, 0.35);
}

/* Respeito a Preferência de Redução de Movimento */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}

/* 8. Barra de Gestão e Moderação (Cloudflare KV) */
.sl-moderation-bar {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  background: var(--sl-surface);
  border: 1px dashed var(--sl-border);
  border-left: 3px solid var(--sl-accent);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  font-size: 0.82rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}

.sl-mod-bar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-weight: 600;
  color: var(--sl-text);
}

.sl-mod-bar-title {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.sl-mod-bar-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.sl-mod-refresh-btn,
.sl-mod-toggle-btn {
  background: transparent;
  border: 1px solid var(--sl-border);
  border-radius: 4px;
  padding: 0.2rem 0.5rem;
  font-size: 0.75rem;
  color: var(--sl-text-muted);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  transition: all 0.15s ease;
}

.sl-mod-refresh-btn:hover,
.sl-mod-toggle-btn:hover {
  color: var(--sl-text);
  border-color: var(--sl-accent);
  background: var(--sl-hover, rgba(125, 125, 125, 0.08));
}

.sl-mod-chevron {
  display: inline-block;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  transform: rotate(0deg);
}

.sl-mod-chevron-open {
  transform: rotate(180deg);
}

.sl-mod-subcard {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: var(--sl-input-bg, rgba(125, 125, 125, 0.05));
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  padding: 0.45rem 0.55rem;
  transition: all 0.2s ease;
}

.sl-mod-subcard-collapsed {
  display: none !important;
}

.sl-mod-pills {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  align-items: center;
}

.sl-mod-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.65rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.18s ease;
  user-select: none;
  line-height: 1.2;
}

.sl-mod-pill-neutral {
  background: var(--sl-surface, rgba(125, 125, 125, 0.08));
  color: var(--sl-text-muted);
  border-color: var(--sl-border);
}

.sl-mod-pill-neutral:hover {
  background: var(--sl-hover, rgba(125, 125, 125, 0.14));
  color: var(--sl-text);
  border-color: var(--sl-border-focus, var(--sl-accent));
}

.sl-mod-pill-ban-active {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  border-color: rgba(239, 68, 68, 0.35);
}

.sl-mod-pill-ban-active:hover {
  background: rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.55);
}

.sl-mod-pill-media-active {
  background: rgba(245, 158, 11, 0.12);
  color: #d97706;
  border-color: rgba(245, 158, 11, 0.35);
}

.sl-mod-pill-media-active:hover {
  background: rgba(245, 158, 11, 0.2);
  border-color: rgba(245, 158, 11, 0.55);
}

.sl-mod-pill-open {
  box-shadow: 0 0 0 1px currentColor;
}

.sl-mod-pill-arrow {
  font-size: 0.65rem;
  opacity: 0.8;
  display: inline-block;
  transition: transform 0.18s ease;
}

.sl-mod-drawer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  align-items: center;
  padding: 0.45rem 0.55rem;
  background: var(--sl-surface);
  border: 1px solid var(--sl-border);
  border-radius: 6px;
  animation: slFadeSlideDown 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slFadeSlideDown {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.sl-mod-empty-text {
  font-size: 0.78rem;
  color: var(--sl-text-muted);
  font-style: italic;
  padding: 0.2rem 0.25rem;
}

.sl-mod-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 500;
}

.sl-mod-chip-user {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
  vertical-align: middle;
}

.sl-mod-chip-action {
  font-weight: 600;
  font-size: 0.7rem;
  opacity: 0.9;
}

.sl-mod-chip-ban {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.25);
}

.sl-mod-chip-media {
  background: rgba(245, 158, 11, 0.12);
  color: #d97706;
  border: 1px solid rgba(245, 158, 11, 0.25);
}

.sl-mod-chip-remove {
  background: transparent;
  border: none;
  color: inherit;
  font-size: 0.8rem;
  cursor: pointer;
  padding: 0 0.15rem;
  line-height: 1;
  opacity: 0.7;
  transition: opacity 0.15s ease;
}

.sl-mod-chip-remove:hover {
  opacity: 1;
}

/* ==========================================================================
   MINI-LIGHTBOX NATIVO COM PAN & ZOOM (EXPANSÃO DE IMAGENS DE COMENTÁRIOS)
   ========================================================================== */
.sl-lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: rgba(8, 8, 11, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  animation: slFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  touch-action: none;
  user-select: none;
}

.sl-lightbox-toolbar {
  position: absolute;
  top: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100010;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.2rem;
  background: rgba(22, 24, 29, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0.4rem 0.85rem;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  max-width: 90vw;
  color: #f3f4f6;
  font-family: inherit;
}

.sl-lightbox-caption {
  font-size: 0.82rem;
  font-weight: 500;
  color: #9ca3af;
  max-width: 240px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sl-lightbox-controls {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.sl-lightbox-btn {
  background: transparent;
  border: none;
  color: #d1d5db;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background 0.15s ease, color 0.15s ease, transform 0.1s ease;
}

.sl-lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.sl-lightbox-btn:active {
  transform: scale(0.95);
}

.sl-lightbox-btn-close {
  margin-left: 0.3rem;
  border-left: 1px solid rgba(255, 255, 255, 0.12);
  padding-left: 0.5rem;
  border-radius: 0 6px 6px 0;
  width: 34px;
}

.sl-lightbox-btn-close:hover {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.sl-lightbox-level {
  font-size: 0.78rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #e5e7eb;
  min-width: 48px;
  text-align: center;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.sl-lightbox-stage {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: grab;
}

.sl-lightbox-stage.is-dragging {
  cursor: grabbing !important;
}

.sl-lightbox-img {
  max-width: 88vw;
  max-height: 82vh;
  object-fit: contain;
  pointer-events: auto;
  user-select: none;
  -webkit-user-drag: none;
  transform-origin: center center;
  transition: transform 0.08s ease-out;
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.6);
  border-radius: 4px;
}

.sl-lightbox-img.is-panning {
  transition: none !important;
}

.sl-lightbox-hint {
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100010;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
  pointer-events: none;
  background: rgba(0, 0, 0, 0.45);
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  white-space: nowrap;
}
`;
class _e extends Error {
  constructor(d = "Sessão expirada ou credenciais inválidas. Faça login novamente.") {
    super(d), this.name = "ScatterAuthError";
  }
}
class Ue {
  constructor(d, e) {
    h(this, "baseUrl");
    h(this, "getToken");
    this.baseUrl = d.replace(/\/+$/, ""), this.getToken = e;
  }
  getAuthHeaders() {
    const d = this.getToken(), e = {
      "Content-Type": "application/json"
    };
    return d && (e.Authorization = `Bearer ${d}`), e;
  }
  async handleResponseError(d, e) {
    const t = await d.json().catch(() => ({})), o = t.error || t.error_description || `${e}: HTTP ${d.status}`;
    throw d.status === 401 || typeof o == "string" && /bad credentials|unauthorized|sessão expirada/i.test(o) ? new _e(o) : new Error(o);
  }
  /**
   * Auto-Discovery de IDs do repositório e categoria no GitHub
   */
  async discover(d, e = "General") {
    const t = await fetch(
      `${this.baseUrl}/api/discovery?repo=${encodeURIComponent(d)}&category=${encodeURIComponent(e)}`
    );
    if (!t.ok) {
      const o = await t.json().catch(() => ({}));
      throw new Error(o.error || `Falha no Auto-Discovery: HTTP ${t.status}`);
    }
    return await t.json();
  }
  /**
   * Leitura de discussões e comentários com cache de borda
   */
  async fetchDiscussions(d, e) {
    const o = this.getToken() ? `&_t=${Date.now()}` : "", r = await fetch(
      `${this.baseUrl}/api/discussions?repo=${encodeURIComponent(d)}&term=${encodeURIComponent(e)}${o}`,
      {
        headers: this.getAuthHeaders()
      }
    );
    return r.ok || await this.handleResponseError(r, "Falha ao carregar discussões"), await r.json();
  }
  /**
   * Troca segura de código OAuth por token de acesso
   */
  async exchangeOAuthCode(d, e) {
    const t = await fetch(`${this.baseUrl}/api/oauth/access_token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: d, redirect_uri: e })
    });
    if (!t.ok) {
      const r = await t.json().catch(() => ({}));
      throw new Error(r.error_description || r.error || `Erro ao trocar código: HTTP ${t.status}`);
    }
    const o = await t.json();
    if (!o.access_token)
      throw new Error(o.error_description || o.error || "Token de acesso não retornado.");
    return o.access_token;
  }
  /**
   * Busca perfil do usuário logado diretamente da API do GitHub usando o Bearer token
   */
  async fetchGitHubUserProfile(d) {
    const e = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${d}`,
        Accept: "application/vnd.github.v3+json"
      }
    });
    if (!e.ok)
      throw e.status === 401 ? new _e("Credenciais inválidas ao carregar perfil do GitHub.") : new Error(`Falha ao obter perfil do usuário: HTTP ${e.status}`);
    const t = await e.json();
    return {
      login: t.login,
      avatarUrl: t.avatar_url,
      name: t.name,
      url: t.html_url
    };
  }
  /**
   * Criação de nova discussão no GitHub
   */
  async createDiscussion(d, e, t, o) {
    const r = await fetch(`${this.baseUrl}/api/discussions`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ repositoryId: d, categoryId: e, title: t, body: o })
    });
    return r.ok || await this.handleResponseError(r, "Erro ao criar discussão"), await r.json();
  }
  /**
   * Envio de comentário ou réplica
   */
  async addComment(d, e, t, o) {
    const r = await fetch(`${this.baseUrl}/api/comments`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ discussionId: d, body: e, replyToId: t, repo: o })
    });
    return r.ok || await this.handleResponseError(r, "Erro ao enviar comentário"), await r.json();
  }
  /**
   * Edição in-place de comentário
   */
  async updateComment(d, e, t) {
    const o = await fetch(`${this.baseUrl}/api/comments`, {
      method: "PATCH",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ commentId: d, body: e, repo: t })
    });
    return o.ok || await this.handleResponseError(o, "Erro ao editar comentário"), await o.json();
  }
  /**
   * Exclusão in-place de comentário
   */
  async deleteComment(d) {
    const e = await fetch(`${this.baseUrl}/api/comments?id=${encodeURIComponent(d)}`, {
      method: "DELETE",
      headers: this.getAuthHeaders()
    });
    return e.ok || await this.handleResponseError(e, "Erro ao excluir comentário"), await e.json();
  }
  /**
   * Consulta lista de moderação do repositório
   */
  async getModerationList(d) {
    const e = await fetch(`${this.baseUrl}/api/moderation?repo=${encodeURIComponent(d)}`, {
      headers: this.getAuthHeaders()
    });
    return e.ok || await this.handleResponseError(e, "Erro ao carregar moderação"), (await e.json()).moderatedUsers || [];
  }
  /**
   * Aplica restrição a um usuário (ban ou restrict_media)
   */
  async setModeration(d, e, t, o) {
    const r = await fetch(`${this.baseUrl}/api/moderation`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ repo: d, username: e, action: t, reason: o })
    });
    r.ok || await this.handleResponseError(r, "Erro ao aplicar moderação");
  }
  /**
   * Remove restrição de um usuário
   */
  async removeModeration(d, e) {
    const t = await fetch(`${this.baseUrl}/api/moderation`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ repo: d, username: e })
    });
    t.ok || await this.handleResponseError(t, "Erro ao remover moderação");
  }
  /**
   * Adiciona ou remove reação de emoji
   */
  async toggleReaction(d, e, t) {
    const r = {
      "👍": "THUMBS_UP",
      "❤️": "HEART",
      "🚀": "ROCKET",
      "🎉": "HOORAY",
      "😄": "LAUGH",
      "👀": "EYES",
      "👎": "THUMBS_DOWN",
      "😕": "CONFUSED",
      // Aliases retrocompatíveis
      "👏": "HOORAY",
      "💡": "ROCKET",
      "🧙‍♂️": "THUMBS_UP",
      "🧙‍♀️": "THUMBS_UP",
      "🧙": "THUMBS_UP"
    }[e] || e, s = await fetch(`${this.baseUrl}/api/reactions`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ subjectId: d, content: r, action: t })
    });
    return s.ok || await this.handleResponseError(s, "Erro ao atualizar reação"), await s.json();
  }
}
const Te = /* @__PURE__ */ new Set([
  "p",
  "br",
  "hr",
  "strong",
  "b",
  "em",
  "i",
  "del",
  "s",
  "ins",
  "code",
  "pre",
  "blockquote",
  "ul",
  "ol",
  "li",
  "a",
  "img",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "div",
  "span",
  "details",
  "summary",
  "kbd",
  "sup",
  "sub"
]), Me = /* @__PURE__ */ new Set(["br", "hr", "img"]), He = /* @__PURE__ */ new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "svg",
  "math",
  "noscript",
  "template",
  "textarea",
  "title",
  "xmp",
  "noembed",
  "noframes",
  "form"
]);
function Y(f) {
  return String(f).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
const De = {
  nbsp: " ",
  mdash: "—",
  ndash: "–",
  hellip: "…",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  laquo: "«",
  raquo: "»",
  copy: "©",
  reg: "®",
  trade: "™",
  times: "×",
  middot: "·",
  bull: "•",
  rarr: "→",
  larr: "←"
};
function de(f) {
  return f.replace(/&quot;/gi, '"').replace(/&#0*39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&([a-z]{2,6});/g, (d, e) => De[e] ?? d).replace(/&#(\d+);/g, (d, e) => {
    const t = Number(e);
    return Number.isInteger(t) && t > 0 && t <= 1114111 ? String.fromCodePoint(t) : "";
  }).replace(/&#x([0-9a-f]+);/gi, (d, e) => {
    const t = parseInt(e, 16);
    return Number.isInteger(t) && t > 0 && t <= 1114111 ? String.fromCodePoint(t) : "";
  }).replace(/&amp;/gi, "&");
}
function ee(f, d = "https://github.com") {
  if (!f || typeof f != "string") return d;
  const e = f.trim();
  if (!e) return d;
  try {
    return new URL(e).protocol === "https:" ? e : d;
  } catch {
    return d;
  }
}
function Ae(f) {
  if (!f || typeof f != "string") return "code";
  const d = f.trim().toLowerCase();
  return /^[a-z0-9_+-]{1,32}$/.test(d) ? d : "code";
}
function Ne(f) {
  const d = de(f).replace(/[\u0000-\u0020]+/g, "").trim();
  return /^(?:https?:\/\/|mailto:|\/(?!\/)|#)/i.test(d);
}
function Fe(f) {
  const d = {}, e = /([a-zA-Z0-9:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let t;
  for (; (t = e.exec(f)) !== null; ) {
    const o = t[1].toLowerCase(), r = t[2] ?? t[3] ?? t[4];
    r === void 0 ? d[o] = !0 : d[o] = de(r);
  }
  return d;
}
function Ge(f, d) {
  const e = [], t = d.class;
  typeof t == "string" && /^[a-zA-Z0-9_+\-\s]{1,160}$/.test(t.trim()) && e.push(`class="${Y(t.trim())}"`);
  const o = d.lang;
  typeof o == "string" && /^[a-zA-Z0-9_+\-\s]{1,64}$/.test(o.trim()) && e.push(`lang="${Y(o.trim())}"`);
  const r = d.title;
  if (typeof r == "string" && r.trim() && e.push(`title="${Y(r)}"`), f === "details" && "open" in d && e.push("open"), f === "th" || f === "td") {
    const s = d.align;
    typeof s == "string" && /^(?:left|center|right)$/i.test(s.trim()) && e.push(`align="${s.trim().toLowerCase()}"`);
    for (const i of ["colspan", "rowspan"]) {
      const a = d[i];
      typeof a == "string" && /^\d{1,2}$/.test(a.trim()) && e.push(`${i}="${a.trim()}"`);
    }
  }
  if (f === "a") {
    const s = d.href;
    typeof s == "string" && Ne(s) && e.push(`href="${Y(s.trim())}"`), e.push('target="_blank"', 'rel="noopener noreferrer"');
  }
  return e.length > 0 ? " " + e.join(" ") : "";
}
function qe(f, d) {
  if (!f || typeof f != "string") return "";
  const e = [], t = [];
  let o = 0;
  const r = f.length;
  for (; o < r; ) {
    const s = f.indexOf("<", o);
    if (s === -1) {
      e.push(Y(de(f.slice(o))));
      break;
    }
    if (s > o && e.push(Y(de(f.slice(o, s)))), f.startsWith("<!--", s)) {
      const w = f.indexOf("-->", s + 4);
      o = w === -1 ? r : w + 3;
      continue;
    }
    if (f[s + 1] === "!" || f[s + 1] === "?") {
      const w = f.indexOf(">", s + 2);
      o = w === -1 ? r : w + 1;
      continue;
    }
    let i = null, a = -1;
    for (let w = s + 1; w < r; w++) {
      const b = f[w];
      if (i)
        b === i && (i = null);
      else if (b === '"' || b === "'")
        i = b;
      else if (b === ">") {
        a = w;
        break;
      }
    }
    if (a === -1) {
      e.push(Y(de(f.slice(s))));
      break;
    }
    const l = f.slice(s + 1, a).trim();
    if (o = a + 1, !l) continue;
    const n = l.startsWith("/"), u = n ? l.slice(1).trim() : l, L = u.match(/^([a-zA-Z][a-zA-Z0-9-]*)/);
    if (!L) continue;
    const g = L[1].toLowerCase();
    if (n) {
      if (!Me.has(g) && Te.has(g)) {
        const w = t.lastIndexOf(g);
        if (w !== -1)
          for (; t.length > w; ) {
            const b = t.pop();
            e.push(`</${b}>`);
          }
      }
      continue;
    }
    if (He.has(g)) {
      if (!l.endsWith("/")) {
        const A = new RegExp(`<\\s*\\/\\s*${g}\\b[^>]*>`, "i").exec(f.slice(o));
        o = A ? o + A.index + A[0].length : r;
      }
      continue;
    }
    if (!Te.has(g))
      continue;
    const $ = u.slice(L[0].length).replace(/\/\s*$/, ""), x = Fe($);
    if (g === "img") {
      const w = typeof x.src == "string" ? x.src.trim() : "", b = /^https:\/\//i.test(w) ? w : "", A = b ? d ? d(b) : { safe: !0 } : { safe: !1 };
      if (!b || !A.safe) {
        e.push('<span class="sl-blocked-media-notice">⚠️ [Mídia bloqueada]</span>');
        continue;
      }
      const R = [`src="${Y(b)}"`];
      typeof x.alt == "string" && R.push(`alt="${Y(x.alt)}"`), typeof x.title == "string" && x.title.trim() && R.push(`title="${Y(x.title)}"`), typeof x["data-canonical-src"] == "string" && /^https:\/\//i.test(x["data-canonical-src"].trim()) && R.push(`data-canonical-src="${Y(x["data-canonical-src"].trim())}"`), R.push('loading="lazy"'), e.push(`<img ${R.join(" ")} />`);
      continue;
    }
    const E = Ge(g, x);
    Me.has(g) ? e.push(`<${g}${E} />`) : (e.push(`<${g}${E}>`), t.push(g));
  }
  for (; t.length > 0; )
    e.push(`</${t.pop()}>`);
  return e.join("");
}
const Ie = "scatterleaf_skin_tone", We = [
  { id: "default", namePt: "Padrão (Amarelo)", nameEn: "Default (Yellow)", modifier: "", swatch: "🟡" },
  { id: "light", namePt: "Tom Claro", nameEn: "Light Skin Tone", modifier: "🏻", swatch: "🏻" },
  { id: "medium-light", namePt: "Tom Médio-Claro", nameEn: "Medium-Light Skin Tone", modifier: "🏼", swatch: "🏼" },
  { id: "medium", namePt: "Tom Médio", nameEn: "Medium Skin Tone", modifier: "🏽", swatch: "🏽" },
  { id: "medium-dark", namePt: "Tom Médio-Escuro", nameEn: "Medium-Dark Skin Tone", modifier: "🏾", swatch: "🏾" },
  { id: "dark", namePt: "Tom Escuro", nameEn: "Dark Skin Tone", modifier: "🏿", swatch: "🏿" }
], Ye = /* @__PURE__ */ new Set([
  "👍",
  "👎",
  "👏",
  "🙌",
  "👐",
  "🤝",
  "🙏",
  "✌️",
  "🤘",
  "🤙",
  "👊",
  "✊",
  "🤛",
  "🤜",
  "🤞",
  "🫶",
  "👋",
  "🖐️",
  "✋",
  "🖖",
  "💪",
  "✍️",
  "💅",
  "🤳",
  "👂",
  "👃",
  "👶",
  "🧒",
  "👦",
  "👧",
  "🧑",
  "👨",
  "👩",
  "🧓",
  "👴",
  "👵",
  "🧙",
  "🧙‍♂️",
  "🧙‍♀️"
]);
function pe(f, d) {
  if (!d || d === "default") return f;
  if (f.includes("‍")) {
    const t = f.split("‍");
    return `${t[0].replace(/[\u{1F3FB}-\u{1F3FF}]/gu, "").replace(/\uFE0F/g, "")}${d}‍${t.slice(1).join("‍")}`;
  }
  return f.replace(/[\u{1F3FB}-\u{1F3FF}]/gu, "").replace(/\uFE0F/g, "") + d;
}
const Ke = [
  { symbol: "👍", namePt: "Gostei", nameEn: "Like" },
  { symbol: "❤️", namePt: "Amei", nameEn: "Love" },
  { symbol: "🚀", namePt: "Sensacional", nameEn: "Rocket" },
  { symbol: "🎉", namePt: "Parabéns", nameEn: "Celebrate" },
  { symbol: "😄", namePt: "Divertido", nameEn: "Laugh" },
  { symbol: "👀", namePt: "De olho", nameEn: "Eyes" }
], Qe = [
  { id: "typescript", name: "TypeScript" },
  { id: "javascript", name: "JavaScript" },
  { id: "python", name: "Python" },
  { id: "bash", name: "Bash / Shell" },
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
  { id: "json", name: "JSON" },
  { id: "sql", name: "SQL" },
  { id: "rust", name: "Rust" },
  { id: "go", name: "Go" }
], ue = "scatterleaf_recent_gifs";
function ge() {
  try {
    const f = localStorage.getItem(ue);
    return f ? JSON.parse(f) : [];
  } catch {
    return [];
  }
}
function Re(f, d) {
  try {
    const e = ge().filter((t) => t.url !== f);
    e.unshift({ url: f, alt: d || "", timestamp: Date.now() }), localStorage.setItem(ue, JSON.stringify(e.slice(0, 24)));
  } catch {
  }
}
function Ze(f) {
  try {
    const d = ge().filter((e) => e.url !== f);
    localStorage.setItem(ue, JSON.stringify(d));
  } catch {
  }
}
function Je() {
  try {
    localStorage.removeItem(ue);
  } catch {
  }
}
const be = "scatterleaf_recent_images";
function me() {
  try {
    const f = localStorage.getItem(be);
    return f ? JSON.parse(f) : [];
  } catch {
    return [];
  }
}
function Pe(f, d) {
  try {
    const e = me().filter((t) => t.url !== f);
    e.unshift({ url: f, alt: d || "", timestamp: Date.now() }), localStorage.setItem(be, JSON.stringify(e.slice(0, 24)));
  } catch {
  }
}
function Ve(f) {
  try {
    const d = me().filter((e) => e.url !== f);
    localStorage.setItem(be, JSON.stringify(d));
  } catch {
  }
}
function Xe() {
  try {
    localStorage.removeItem(be);
  } catch {
  }
}
const et = [
  "pornhub.com",
  "xvideos.com",
  "xnxx.com",
  "redtube.com",
  "youporn.com",
  "chaturbate.com",
  "onlyfans.com",
  "fansly.com",
  "rule34.xxx",
  "gelbooru.com",
  "danbooru.donmai.us",
  "e621.net",
  "hentaihaven.xxx",
  "xhamster.com",
  "tube8.com",
  "beeg.com",
  "spankbang.com",
  "brazzers.com",
  "bangbros.com",
  "fetlife.com",
  "cam4.com",
  "stripchat.com",
  "livejasmin.com",
  "erome.com",
  "heavy-r.com",
  "bestgore.fun",
  "kaotic.com",
  "motherless.com"
], tt = [
  "porn",
  "xxx",
  "hentai",
  "nsfw",
  "nude",
  "naked",
  "erotic",
  "boobs",
  "pussy",
  "dick",
  "cock",
  "vagina",
  "hardcore",
  "anal",
  "blowjob",
  "creampie",
  "milf",
  "bdsm",
  "fetish",
  "gore",
  "onlyfans",
  "escort",
  "sex"
];
function V(f) {
  if (!f || typeof f != "string")
    return { safe: !1, reason: "URL inválida ou ausente." };
  const d = f.trim();
  if (!d.startsWith("https://"))
    return {
      safe: !1,
      reason: "Por segurança e privacidade, apenas links seguros (HTTPS) são permitidos."
    };
  let e;
  try {
    e = new URL(d);
  } catch {
    return { safe: !1, reason: "Formato de URL inválido." };
  }
  const t = e.hostname.toLowerCase(), o = e.pathname.toLowerCase(), r = e.search.toLowerCase(), s = t + o + r;
  for (const i of et)
    if (t === i || t.endsWith("." + i))
      return {
        safe: !1,
        reason: "Domínio bloqueado pelo filtro de conteúdo sensível / adulto."
      };
  for (const i of tt)
    if (new RegExp(`(^|[-_/.?&=])${i}([-_/.?&=]|$)`, "i").test(s))
      return {
        safe: !1,
        reason: "O link contém termos classificados como potencialmente sensíveis ou adultos."
      };
  return { safe: !0 };
}
const ot = typeof HTMLElement < "u" ? HTMLElement : class {
};
class st extends ot {
  constructor() {
    super();
    h(this, "_repo", "");
    h(this, "_category", "General");
    h(this, "_theme", "cream");
    h(this, "_lang", "pt");
    h(this, "_inputPosition", "top");
    h(this, "_broker", "");
    h(this, "_clientId", "Iv23liZHApvnx6e6wtMJ");
    h(this, "_pageSize", 10);
    h(this, "_currentPage", 1);
    h(this, "_title", "");
    h(this, "_term", "");
    // Feature Flags & Ordenação
    h(this, "_order", "oldest");
    h(this, "_hideReactions", !1);
    h(this, "_hideSkinTone", !1);
    h(this, "_hideSorting", !1);
    h(this, "_hideCodeScroll", !1);
    h(this, "_hidePreview", !1);
    h(this, "_hideSearch", !1);
    h(this, "_enableModeration", !1);
    h(this, "_enableImages", !1);
    h(this, "_moderatedUsers", []);
    h(this, "_isModerationLoading", !1);
    h(this, "_expandedModCategory", null);
    h(this, "_isModerationCollapsed", !1);
    h(this, "_comments", []);
    h(this, "_isLoading", !1);
    h(this, "_isBrokerConnected", !1);
    // Sessão de Autenticação
    h(this, "_currentUser", null);
    h(this, "_authToken", null);
    h(this, "_brokerClient", null);
    h(this, "_discussionId", null);
    h(this, "_repositoryId", null);
    h(this, "_categoryId", null);
    // Estados de Interface do Editor e Interações
    h(this, "_activeTab", "write");
    h(this, "_fontMode", "default");
    h(this, "_composerText", "");
    h(this, "_replyingToId", null);
    h(this, "_replyText", "");
    h(this, "_expandedThreads", /* @__PURE__ */ new Set());
    h(this, "_searchQuery", "");
    h(this, "_editingId", null);
    h(this, "_openMenuId", null);
    h(this, "_speakingId", null);
    h(this, "_isEmojiPickerOpen", !1);
    h(this, "_isCodePickerOpen", !1);
    h(this, "_savedComposerSelection", null);
    h(this, "_isTranslatingId", null);
    h(this, "_selectedSkinTone", null);
    h(this, "_isSkinTonePanelOpen", !1);
    h(this, "_activeTonePickerEmoji", null);
    h(this, "_initialized", !1);
    h(this, "_themeObserver", null);
    h(this, "_colorSchemeQuery", null);
    h(this, "_handleColorSchemeChange", () => {
      this._theme === "auto" && this.detectAndApplyAutoPalette();
    });
    h(this, "_handleOAuthMessage", async (e) => {
      e.origin === window.location.origin && e.data && e.data.type === "scatterleaf-oauth-code" && typeof e.data.code == "string" && e.data.code && await this.exchangeOAuthCode(e.data.code);
    });
    // Modal de Inserção de GIFs (Anti-NSFW)
    h(this, "_isMediaModalOpen", !1);
    h(this, "_isManagingRecentGifs", !1);
    h(this, "_isConfirmingClearGifs", !1);
    h(this, "_mediaModalUrl", "");
    h(this, "_mediaModalAlt", "");
    h(this, "_mediaModalSuccess", null);
    // Modal de Inserção de Imagens (Apenas via URL HTTPS)
    h(this, "_isImageModalOpen", !1);
    h(this, "_isManagingRecentImages", !1);
    h(this, "_isConfirmingClearImages", !1);
    h(this, "_imageModalUrl", "");
    h(this, "_imageModalAlt", "");
    h(this, "_imageModalSuccess", null);
    // Estado do Mini-Lightbox Nativo (Zoom & Pan de Imagens)
    h(this, "_lightboxOpen", !1);
    h(this, "_lightboxImgSrc", "");
    h(this, "_lightboxImgAlt", "");
    h(this, "_lightboxScale", 1);
    h(this, "_lightboxTranslateX", 0);
    h(this, "_lightboxTranslateY", 0);
    h(this, "_isDraggingImage", !1);
    h(this, "_dragStartX", 0);
    h(this, "_dragStartY", 0);
    h(this, "_dragStartTx", 0);
    h(this, "_dragStartTy", 0);
    h(this, "_lightboxDragController", null);
    // Fechamento de menus ao clicar fora do componente no document ou tecla Escape
    h(this, "_handleDocumentClick", (e) => {
      let t = !1;
      const o = e.composedPath();
      this._openMenuId && (o.some(
        (s) => {
          var i;
          return s instanceof HTMLElement && ((i = s.classList) == null ? void 0 : i.contains("sl-menu-wrapper"));
        }
      ) || (this._openMenuId = null, t = !0)), this._isCodePickerOpen && (o.some(
        (s) => {
          var i, a;
          return s instanceof HTMLElement && (((i = s.classList) == null ? void 0 : i.contains("sl-code-menu-wrapper")) || ((a = s.classList) == null ? void 0 : a.contains("sl-code-picker-popover")));
        }
      ) || (this._isCodePickerOpen = !1, t = !0)), this._isEmojiPickerOpen && (o.some(
        (s) => {
          var i, a;
          return s instanceof HTMLElement && (((i = s.classList) == null ? void 0 : i.contains("sl-emoji-wrapper")) || ((a = s.classList) == null ? void 0 : a.contains("sl-emoji-popover")));
        }
      ) || (this._isEmojiPickerOpen = !1, t = !0)), t && this.render();
    });
    h(this, "_handleDocumentKeydown", (e) => {
      var t, o, r, s, i;
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const l = ((t = e.composedPath) == null ? void 0 : t.call(e)[0]) || ((o = this.shadowRoot) == null ? void 0 : o.activeElement) || document.activeElement;
        if (!(l instanceof HTMLInputElement || l instanceof HTMLTextAreaElement || !!(l != null && l.isContentEditable) || ((r = this.shadowRoot) == null ? void 0 : r.activeElement) instanceof HTMLInputElement || ((s = this.shadowRoot) == null ? void 0 : s.activeElement) instanceof HTMLTextAreaElement)) {
          const u = (i = this.shadowRoot) == null ? void 0 : i.getElementById("sl-search-input");
          u && (e.preventDefault(), u.focus());
        }
      }
      if (e.key === "Escape") {
        if (this._lightboxOpen) {
          this.closeLightbox();
          return;
        }
        let a = !1;
        this._openMenuId && (this._openMenuId = null, a = !0), this._isCodePickerOpen && (this._isCodePickerOpen = !1, a = !0), this._isEmojiPickerOpen && (this._isEmojiPickerOpen = !1, a = !0), this._isMediaModalOpen && (this._isMediaModalOpen = !1, a = !0), this._isImageModalOpen && (this._isImageModalOpen = !1, a = !0), this._searchQuery && (this._searchQuery = "", this._currentPage = 1, a = !0), a && this.render();
      }
    });
    h(this, "_mediaModalError", null);
    h(this, "_imageModalError", null);
    this.attachShadow({ mode: "open" });
  }
  static get observedAttributes() {
    return [
      "repo",
      "category",
      "theme",
      "lang",
      "mapping",
      "input-position",
      "broker",
      "client-id",
      "page-size",
      "title",
      "term",
      "order",
      "hide-reactions",
      "reactions",
      "hide-skin-tone",
      "skin-tone",
      "hide-sorting",
      "sorting",
      "hide-code-scroll",
      "code-scroll",
      "hide-preview",
      "preview",
      "hide-search",
      "search",
      "enable-moderation",
      "moderation",
      "enable-images",
      "images"
    ];
  }
  get repo() {
    return this._repo;
  }
  set repo(e) {
    this.setAttribute("repo", e);
  }
  get category() {
    return this._category;
  }
  set category(e) {
    this.setAttribute("category", e);
  }
  get theme() {
    return this._theme;
  }
  set theme(e) {
    this.setAttribute("theme", e);
  }
  get broker() {
    return this._broker;
  }
  set broker(e) {
    this.setAttribute("broker", e);
  }
  get clientId() {
    return this._clientId;
  }
  set clientId(e) {
    this.setAttribute("client-id", e);
  }
  get pageSize() {
    return this._pageSize;
  }
  set pageSize(e) {
    this.setAttribute("page-size", String(e));
  }
  get currentPage() {
    return this._currentPage;
  }
  set currentPage(e) {
    this._currentPage = e, this.render();
  }
  get isLoading() {
    return this._isLoading;
  }
  set isLoading(e) {
    this._isLoading = e, this.render();
  }
  get enableModeration() {
    return this._enableModeration;
  }
  set enableModeration(e) {
    this._enableModeration = !!e, this.isConnected && (this._enableModeration && this._isOwner() && this.loadModerationList(), this.render());
  }
  get enableImages() {
    return this._enableImages;
  }
  set enableImages(e) {
    this._enableImages = !!e, this.isConnected && this.render();
  }
  connectedCallback() {
    this.syncAttributes(), this._initialized = !0, this.initSkinTonePreference();
    try {
      this._isModerationCollapsed = localStorage.getItem("sl_mod_collapsed") === "true";
    } catch {
      this._isModerationCollapsed = !1;
    }
    this.initAuthSession(), this.setupOAuthListener(), this.checkUrlForOAuthCode(), document.addEventListener("click", this._handleDocumentClick), document.addEventListener("keydown", this._handleDocumentKeydown), this._theme === "auto" && (this.detectAndApplyAutoPalette(), this.setupAutoThemeObserver()), this.loadComments(), this._enableModeration && this._isOwner() && this.loadModerationList(), this.render();
  }
  disconnectedCallback() {
    this._initialized = !1, document.removeEventListener("click", this._handleDocumentClick), document.removeEventListener("keydown", this._handleDocumentKeydown), window.removeEventListener("message", this._handleOAuthMessage), this._colorSchemeQuery && (this._colorSchemeQuery.removeEventListener("change", this._handleColorSchemeChange), this._colorSchemeQuery = null), this._themeObserver && (this._themeObserver.disconnect(), this._themeObserver = null), this._lightboxDragController && (this._lightboxDragController.abort(), this._lightboxDragController = null), this._isDraggingImage = !1, typeof window < "u" && "speechSynthesis" in window && (window.speechSynthesis.cancel(), this._speakingId = null);
  }
  attributeChangedCallback(e, t, o) {
    if (!(!this._initialized || t === o)) {
      if (e === "theme" && o)
        this._theme = o, this._theme === "auto" ? (this.detectAndApplyAutoPalette(), this.setupAutoThemeObserver()) : (this._themeObserver && (this._themeObserver.disconnect(), this._themeObserver = null), this._colorSchemeQuery && (this._colorSchemeQuery.removeEventListener("change", this._handleColorSchemeChange), this._colorSchemeQuery = null), this.clearAutoPaletteProperties());
      else if (e === "repo" && o)
        this._repo = o, this.loadComments();
      else if (e === "category" && o)
        this._category = o, this.loadComments();
      else if (e === "lang" && o)
        this._lang = o;
      else if (e === "broker" && o)
        this._broker = o, this.initBrokerClient(), this.loadComments();
      else if (e === "client-id" && o)
        this._clientId = o;
      else if (e === "input-position" && (o === "top" || o === "bottom"))
        this._inputPosition = o;
      else if (e === "page-size" && o) {
        const r = parseInt(o, 10);
        this._pageSize = !isNaN(r) && r > 0 ? r : 10, this._currentPage = 1;
      } else e === "title" ? this._title = o || "" : e === "term" ? this._term = o || "" : e === "order" ? this._order = o === "newest" ? "newest" : "oldest" : e === "hide-reactions" || e === "reactions" ? this._hideReactions = this.hasAttribute("hide-reactions") || this.getAttribute("reactions") === "false" : e === "hide-skin-tone" || e === "skin-tone" ? this._hideSkinTone = this.hasAttribute("hide-skin-tone") || this.getAttribute("skin-tone") === "false" : e === "hide-sorting" || e === "sorting" ? this._hideSorting = this.hasAttribute("hide-sorting") || this.getAttribute("sorting") === "false" : e === "hide-code-scroll" || e === "code-scroll" ? this._hideCodeScroll = this.hasAttribute("hide-code-scroll") || this.getAttribute("code-scroll") === "false" : e === "hide-preview" || e === "preview" ? this._hidePreview = this.hasAttribute("hide-preview") || this.getAttribute("preview") === "false" : e === "hide-search" || e === "search" ? this._hideSearch = this.hasAttribute("hide-search") || this.getAttribute("search") === "false" : e === "enable-moderation" || e === "moderation" ? (this._enableModeration = this.hasAttribute("enable-moderation") || this.getAttribute("moderation") === "true", this.isConnected && this._enableModeration && this._isOwner() && this.loadModerationList()) : (e === "enable-images" || e === "images") && (this._enableImages = this.hasAttribute("enable-images") || this.getAttribute("images") === "true");
      this.render();
    }
  }
  syncAttributes() {
    this._repo = this.getAttribute("repo") || "", this._category = this.getAttribute("category") || "General", this._theme = this.getAttribute("theme") || "cream", this._lang = this.getAttribute("lang") || "auto", this._broker = this.getAttribute("broker") || "", this._clientId = this.getAttribute("client-id") || "Iv23liZHApvnx6e6wtMJ";
    const e = this.getAttribute("input-position");
    (e === "top" || e === "bottom") && (this._inputPosition = e);
    const t = this.getAttribute("page-size");
    if (t) {
      const o = parseInt(t, 10);
      !isNaN(o) && o > 0 && (this._pageSize = o);
    }
    this._title = this.getAttribute("title") || "", this._term = this.getAttribute("term") || "", this._order = this.getAttribute("order") === "newest" ? "newest" : "oldest", this._hideReactions = this.hasAttribute("hide-reactions") || this.getAttribute("reactions") === "false", this._hideSkinTone = this.hasAttribute("hide-skin-tone") || this.getAttribute("skin-tone") === "false", this._hideSorting = this.hasAttribute("hide-sorting") || this.getAttribute("sorting") === "false", this._hideCodeScroll = this.hasAttribute("hide-code-scroll") || this.getAttribute("code-scroll") === "false", this._hidePreview = this.hasAttribute("hide-preview") || this.getAttribute("preview") === "false", this._hideSearch = this.hasAttribute("hide-search") || this.getAttribute("search") === "false", this._enableModeration = this.hasAttribute("enable-moderation") || this.getAttribute("moderation") === "true", this._enableImages = this.hasAttribute("enable-images") || this.getAttribute("images") === "true", this.hasAttribute("theme") || this.setAttribute("theme", this._theme), this.initBrokerClient();
  }
  /**
   * Inicializa e persiste o tom de pele padrão escolhido pelo usuário no navegador (localStorage)
   */
  initSkinTonePreference() {
    if (!(typeof window > "u"))
      try {
        const e = localStorage.getItem(Ie);
        e !== null && (this._selectedSkinTone = e);
      } catch (e) {
        console.warn("🍃 [ScatterLeaf] localStorage inacessível para skin tones:", e);
      }
  }
  saveSkinTonePreference(e) {
    if (this._selectedSkinTone = e, typeof window < "u")
      try {
        localStorage.setItem(Ie, e);
      } catch (t) {
        console.warn("🍃 [ScatterLeaf] Erro ao salvar skin tone em localStorage:", t);
      }
  }
  /**
   * Resolve o idioma efetivo: se lang="auto", detecta automaticamente do navegador/sistema do usuário
   */
  get currentLang() {
    if (this._lang && this._lang !== "auto")
      return this._lang.toLowerCase();
    if (typeof navigator < "u" && navigator.language) {
      const e = navigator.language.toLowerCase();
      if (e.startsWith("pt")) return "pt";
      if (e.startsWith("es")) return "es";
    }
    return "en";
  }
  /**
   * Identifica a paleta de cores do site hospedeiro (body/container/CSS vars) e replica harmoniosamente
   */
  detectAndApplyAutoPalette() {
    if (!(typeof window > "u"))
      try {
        const e = (M) => {
          if (!M || M === "transparent" || M === "rgba(0, 0, 0, 0)")
            return null;
          if (M.startsWith("#")) {
            let I = M.slice(1);
            if ((I.length === 3 || I.length === 4) && (I = I.split("").map((F) => F + F).join("")), I.length >= 6)
              return {
                r: parseInt(I.substring(0, 2), 16),
                g: parseInt(I.substring(2, 4), 16),
                b: parseInt(I.substring(4, 6), 16)
              };
          }
          const j = M.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
          return j ? {
            r: parseInt(j[1], 10),
            g: parseInt(j[2], 10),
            b: parseInt(j[3], 10)
          } : null;
        }, t = window.getComputedStyle(document.documentElement), o = window.getComputedStyle(document.body), r = this.parentElement || document.body, s = window.getComputedStyle(r), i = (M) => {
          for (const j of M) {
            const I = s.getPropertyValue(j).trim() || o.getPropertyValue(j).trim() || t.getPropertyValue(j).trim();
            if (I) {
              const F = e(I);
              if (F) return F;
            }
          }
          return null;
        };
        let a = i([
          "--sl-bg",
          "--page-bg",
          "--color-bg",
          "--background",
          "--color-background",
          "--bg-color",
          "--body-bg",
          "--bg"
        ]);
        if (!a) {
          let M = this;
          for (; M; ) {
            const j = window.getComputedStyle(M).backgroundColor, I = e(j);
            if (I) {
              a = I;
              break;
            }
            M = M.parentElement;
          }
        }
        a || (a = e(o.backgroundColor) || e(t.backgroundColor) || { r: 255, g: 255, b: 255 });
        let l = i([
          "--sl-text",
          "--page-text",
          "--color-text",
          "--text-color",
          "--color-foreground",
          "--foreground",
          "--text"
        ]);
        if (!l) {
          let M = this;
          for (; M; ) {
            const j = window.getComputedStyle(M).color, I = e(j);
            if (I) {
              l = I;
              break;
            }
            M = M.parentElement;
          }
        }
        let n = i([
          "--sl-accent",
          "--page-accent",
          "--color-accent",
          "--color-primary",
          "--primary",
          "--accent",
          "--brand"
        ]);
        if (!n) {
          const M = document.querySelector("a");
          M && (n = e(window.getComputedStyle(M).color));
        }
        const u = document.documentElement.classList.contains("dark") || document.body.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark" || document.body.getAttribute("data-theme") === "dark" || document.body.getAttribute("data-page-theme") === "midnight" || document.body.getAttribute("data-page-theme") === "slate" || document.body.getAttribute("data-page-theme") === "terminal", L = 0.2126 * a.r + 0.7152 * a.g + 0.0722 * a.b, g = u || L < 128;
        l || (l = g ? { r: 230, g: 237, b: 243 } : { r: 28, g: 25, b: 23 }), n || (n = g ? { r: 88, g: 166, b: 255 } : { r: 146, g: 64, b: 14 });
        let $, x, E, w, b, A, R;
        if (g) {
          const M = Math.min(255, Math.round(a.r + 15)), j = Math.min(255, Math.round(a.g + 18)), I = Math.min(255, Math.round(a.b + 22));
          $ = `rgb(${M}, ${j}, ${I})`, x = "rgba(0, 0, 0, 0.35)", E = "rgba(255, 255, 255, 0.12)", w = `rgba(${l.r}, ${l.g}, ${l.b}, 0.62)`, b = `rgb(${Math.min(255, n.r + 30)}, ${Math.min(255, n.g + 30)}, ${Math.min(255, n.b + 30)})`, A = `rgba(${n.r}, ${n.g}, ${n.b}, 0.16)`, R = `rgba(${n.r}, ${n.g}, ${n.b}, 0.35)`;
        } else
          $ = "rgba(255, 255, 255, 0.96)", x = "rgba(0, 0, 0, 0.035)", E = "rgba(0, 0, 0, 0.12)", w = `rgba(${l.r}, ${l.g}, ${l.b}, 0.65)`, b = `rgb(${n.r}, ${n.g}, ${n.b})`, A = `rgba(${n.r}, ${n.g}, ${n.b}, 0.12)`, R = `rgba(${n.r}, ${n.g}, ${n.b}, 0.28)`;
        const H = `rgb(${n.r}, ${n.g}, ${n.b})`, K = 0.2126 * n.r + 0.7152 * n.g + 0.0722 * n.b > 140 ? g ? "#0f172a" : "#18181b" : "#ffffff";
        this.style.setProperty("--sl-bg", `rgb(${a.r}, ${a.g}, ${a.b})`), this.style.setProperty("--sl-surface", $), this.style.setProperty("--sl-tab-bg", x), this.style.setProperty("--sl-border", E), this.style.setProperty("--sl-text", `rgb(${l.r}, ${l.g}, ${l.b})`), this.style.setProperty("--sl-text-muted", w), this.style.setProperty("--sl-accent", H), this.style.setProperty("--sl-accent-hover", H), this.style.setProperty("--sl-accent-contrast", K), this.style.setProperty("--sl-mention-color", b), this.style.setProperty("--sl-mention-bg", A), this.style.setProperty("--sl-mention-border", R), g ? (this.style.setProperty("--sl-btn-primary-bg", "#1f6feb"), this.style.setProperty("--sl-btn-primary-hover", "#388bfd")) : (this.style.setProperty("--sl-btn-primary-bg", H), this.style.setProperty("--sl-btn-primary-hover", H));
      } catch (e) {
        console.warn("🍃 [ScatterLeaf] Erro ao auto-computar paleta do tema:", e);
      }
  }
  setupAutoThemeObserver() {
    typeof window > "u" || (this._themeObserver && this._themeObserver.disconnect(), this._themeObserver = new MutationObserver(() => {
      this._theme === "auto" && this.detectAndApplyAutoPalette();
    }), this._themeObserver.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme", "style"]
    }), this._themeObserver.observe(document.body, {
      attributes: !0,
      attributeFilter: ["class", "data-theme", "data-page-theme", "style"]
    }), window.matchMedia && (this._colorSchemeQuery && this._colorSchemeQuery.removeEventListener("change", this._handleColorSchemeChange), this._colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)"), this._colorSchemeQuery.addEventListener("change", this._handleColorSchemeChange)));
  }
  clearAutoPaletteProperties() {
    [
      "--sl-bg",
      "--sl-surface",
      "--sl-tab-bg",
      "--sl-border",
      "--sl-text",
      "--sl-text-muted",
      "--sl-accent",
      "--sl-accent-hover",
      "--sl-accent-contrast",
      "--sl-btn-primary-bg",
      "--sl-btn-primary-hover",
      "--sl-mention-color",
      "--sl-mention-bg",
      "--sl-mention-border"
    ].forEach((t) => this.style.removeProperty(t));
  }
  initBrokerClient() {
    this._broker ? this._brokerClient = new Ue(this._broker, () => this._authToken) : (this._brokerClient = null, this._isBrokerConnected = !1);
  }
  /**
   * Recupera sessão de autenticação prévia salva no sessionStorage
   */
  initAuthSession() {
    try {
      const e = sessionStorage.getItem("scatterleaf_token"), t = sessionStorage.getItem("scatterleaf_user");
      e && t && (this._authToken = e, this._currentUser = JSON.parse(t));
    } catch {
      this._authToken = null, this._currentUser = null;
    }
  }
  /**
   * Escuta mensagens de retorno do popup OAuth
   */
  setupOAuthListener() {
    window.removeEventListener("message", this._handleOAuthMessage), window.addEventListener("message", this._handleOAuthMessage);
  }
  /**
   * Suporte para retorno por redirecionamento direto com ?code=...
   */
  async checkUrlForOAuthCode() {
    if (typeof window > "u") return;
    const t = new URLSearchParams(window.location.search).get("code");
    if (t) {
      if (window.opener) {
        window.opener.postMessage({ type: "scatterleaf-oauth-code", code: t }, window.location.origin), window.close();
        return;
      }
      const o = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, o), await this.exchangeOAuthCode(t);
    }
  }
  /**
   * Troca o código retornado pelo OAuth pelo token seguro via Edge Broker
   */
  async exchangeOAuthCode(e) {
    if (!this._brokerClient) {
      console.warn("🍃 [ScatterLeaf] Broker URL não configurada para efetuar troca de token.");
      return;
    }
    try {
      this._isLoading = !0, this.render();
      const t = window.location.origin + window.location.pathname, o = await this._brokerClient.exchangeOAuthCode(e, t), r = await this._brokerClient.fetchGitHubUserProfile(o);
      this._authToken = o, this._currentUser = r, sessionStorage.setItem("scatterleaf_token", o), sessionStorage.setItem("scatterleaf_user", JSON.stringify(r)), await this.loadComments(), this._enableModeration && this._isOwner() && await this.loadModerationList(), this._isLoading = !1, this.render(), this.dispatchEvent(
        new CustomEvent("scatterleaf-login", {
          detail: { user: r },
          bubbles: !0,
          composed: !0
        })
      );
    } catch (t) {
      this._isLoading = !1, this.render();
      const o = t instanceof Error ? t.message : "Falha na autenticação";
      alert(`🍃 [ScatterLeaf Auth] ${o}`);
    }
  }
  /**
   * Inicia o fluxo de login em 1 clique via popup
   */
  loginWithGitHub() {
    if (!this._clientId) {
      if (confirm(
        this.currentLang === "pt" ? `🍃 ScatterLeaf Playground:
Nenhum "client-id" do GitHub OAuth configurado ainda.
Deseja simular um login local de teste (@demo-reader)?` : `🍃 ScatterLeaf Playground:
No "client-id" configured yet.
Do you want to simulate a local test login (@demo-reader)?`
      )) {
        const n = {
          login: "demo-reader",
          avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
          name: "Demo Reader",
          url: "https://github.com"
        };
        this._currentUser = n, this._authToken = "mock_token_local", sessionStorage.setItem("scatterleaf_token", this._authToken), sessionStorage.setItem("scatterleaf_user", JSON.stringify(n)), this._enableModeration && this._isOwner() && this.loadModerationList(), this.render();
      }
      return;
    }
    const e = encodeURIComponent(window.location.origin + window.location.pathname), t = encodeURIComponent("read:user"), o = `https://github.com/login/oauth/authorize?client_id=${this._clientId}&scope=${t}&redirect_uri=${e}`, r = 600, s = 700, i = window.screen.width / 2 - r / 2, a = window.screen.height / 2 - s / 2;
    window.open(
      o,
      "scatterleaf-oauth-popup",
      `width=${r},height=${s},top=${a},left=${i},scrollbars=yes,status=yes`
    );
  }
  /**
   * Encerra a sessão do usuário
   */
  logout() {
    sessionStorage.removeItem("scatterleaf_token"), sessionStorage.removeItem("scatterleaf_user"), this._authToken = null, this._currentUser = null, this._moderatedUsers = [], this.render(), this.dispatchEvent(
      new CustomEvent("scatterleaf-logout", {
        bubbles: !0,
        composed: !0
      })
    );
  }
  /**
   * Identifica se um erro lançado é decorrente de falha de autenticação/token expirado
   */
  isAuthError(e) {
    return e instanceof _e ? !0 : e instanceof Error ? /bad credentials|unauthorized|sessão expirada|http 401/i.test(e.message) : !1;
  }
  /**
   * Trata expiração de token (HTTP 401 / Bad credentials).
   * Limpa as credenciais salvas sem perder o rascunho de texto digitado no composer.
   */
  handleExpiredSession(e = !1) {
    sessionStorage.removeItem("scatterleaf_token"), sessionStorage.removeItem("scatterleaf_user"), this._authToken = null, this._currentUser = null, this._moderatedUsers = [], e || alert(
      this.currentLang === "pt" ? "Sua sessão do GitHub expirou. Conecte-se novamente para publicar sua mensagem (seu texto foi preservado no editor)." : "Your GitHub session has expired. Please sign in again to publish (your text was preserved in the editor)."
    ), this.render(), this.dispatchEvent(
      new CustomEvent("scatterleaf-logout", {
        bubbles: !0,
        composed: !0
      })
    );
  }
  getCurrentTerm() {
    return this._term ? this._term : this._title ? this._title.trim() : typeof window > "u" ? "general" : window.location.pathname || "general";
  }
  /**
   * Verifica se o usuário autenticado é o proprietário do repositório
   */
  _isOwner() {
    var t, o;
    if (!((t = this._currentUser) != null && t.login) || !this._repo) return !1;
    const e = (o = this._repo.split("/")[0]) == null ? void 0 : o.toLowerCase();
    return !!(e && this._currentUser.login.toLowerCase() === e);
  }
  /**
   * Carrega a lista de usuários moderados direto do KV via Broker
   */
  async loadModerationList() {
    if (!(!this._enableModeration || !this._isOwner() || !this._brokerClient || !this._authToken || !this._repo)) {
      this._isModerationLoading = !0, this.render();
      try {
        this._moderatedUsers = await this._brokerClient.getModerationList(this._repo);
      } catch (e) {
        console.warn("🍃 [ScatterLeaf] Erro ao carregar lista de moderação:", e), this.isAuthError(e) && this.handleExpiredSession(!0);
      } finally {
        this._isModerationLoading = !1, this.render();
      }
    }
  }
  /**
   * Aplica ban ou restrição de mídia a um usuário
   */
  async handleSetModeration(e, t) {
    if (!this._isOwner() || !this._brokerClient || !this._authToken || !this._repo) {
      alert(
        this.currentLang === "pt" ? "🍃 Apenas o proprietário do repositório pode moderar usuários." : "🍃 Only the repository owner can moderate users."
      );
      return;
    }
    try {
      await this._brokerClient.setModeration(this._repo, e, t), await this.loadModerationList(), alert(
        this.currentLang === "pt" ? `🍃 @${e} foi moderado com sucesso (${t === "ban" ? "banido" : "sem mídia"}).` : `🍃 @${e} moderated successfully (${t === "ban" ? "banned" : "media restricted"}).`
      );
    } catch (o) {
      if (this.isAuthError(o)) {
        this.handleExpiredSession(!1);
        return;
      }
      alert((o == null ? void 0 : o.message) || "Erro ao moderar usuário");
    }
  }
  /**
   * Remove restrição de moderação de um usuário
   */
  async handleRemoveModeration(e) {
    if (!(!this._isOwner() || !this._brokerClient || !this._authToken || !this._repo || !confirm(
      this.currentLang === "pt" ? `Remover restrição de moderação de @${e}?` : `Remove moderation restriction for @${e}?`
    )))
      try {
        await this._brokerClient.removeModeration(this._repo, e), await this.loadModerationList();
        const o = this._expandedModCategory;
        o && this._moderatedUsers.filter(
          (s) => s.action === (o === "ban" ? "ban" : "restrict_media")
        ).length === 0 && (this._expandedModCategory = null, this.render());
      } catch (o) {
        if (this.isAuthError(o)) {
          this.handleExpiredSession(!1);
          return;
        }
        alert((o == null ? void 0 : o.message) || "Erro ao remover moderação");
      }
  }
  /**
   * Carrega comentários: tenta o Edge Broker primeiro; se offline, faz fallback gracioso para mock
   */
  async loadComments() {
    var e;
    if (!this._broker || !this._repo) {
      this.loadMockComments(), this._isBrokerConnected = !1;
      return;
    }
    this._isLoading = !0, this.render();
    try {
      if (this._brokerClient || this.initBrokerClient(), this._brokerClient) {
        const t = await this._brokerClient.discover(this._repo, this._category);
        this._repositoryId = t.repositoryId, this._categoryId = ((e = t.defaultCategory) == null ? void 0 : e.id) || null;
        const o = this.getCurrentTerm(), r = await this._brokerClient.fetchDiscussions(this._repo, o);
        r.discussion && (this._discussionId = r.discussion.id), this._comments = (r.comments || []).map((s) => ({
          ...s,
          originalLang: s.originalLang || this.detectTextLanguage(s.body),
          replies: (s.replies || []).map((i) => ({
            ...i,
            originalLang: i.originalLang || this.detectTextLanguage(i.body)
          }))
        })), this._isBrokerConnected = !0;
      }
    } catch (t) {
      if (this.isAuthError(t) && this._authToken)
        return console.warn("🍃 [ScatterLeaf] Token de usuário expirado detectado ao carregar discussões. Limpando sessão e recarregando anonimamente..."), this.handleExpiredSession(!0), this.loadComments();
      console.warn("🍃 [ScatterLeaf] Broker offline ou inacessível. Usando mock local:", t), this._isBrokerConnected = !1, this.loadMockComments();
    } finally {
      this._isLoading = !1, this.render();
    }
  }
  loadMockComments() {
    const e = this.currentLang, t = e === "pt", o = e === "es", r = this.getCurrentTerm().toLowerCase();
    if (r.includes("obsidian")) {
      this._comments = [
        {
          id: "obs-1",
          author: {
            login: "vault-author",
            avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
            url: "https://github.com",
            isAuthor: !0
          },
          body: t ? "Bem-vindo à discussão do guia de conexão do **Obsidian Vault** com o Minrock! 🍃 Se você tiver dúvidas sobre os passos do assistente do Vault CMS ou sobre o formato Page Bundle, deixe uma mensagem aqui." : o ? "¡Bienvenido a la discusión de la guía de conexión de **Obsidian Vault** con Minrock! 🍃 Si tienes dudas sobre los pasos del asistente de Vault CMS o el formato Page Bundle, deja un mensaje aquí." : "Welcome to the **Obsidian Vault** + Minrock integration discussion! 🍃 If you have questions about the Vault CMS wizard steps or the Page Bundle format, leave a message below.",
          createdAt: t ? "há 15 minutos" : o ? "hace 15 minutos" : "15 minutes ago",
          originalLang: t ? "pt" : o ? "es" : "en",
          reactions: [
            { content: "👍", count: 5, viewerHasReacted: !0 },
            { content: "🚀", count: 3, viewerHasReacted: !1 }
          ],
          replies: [
            {
              id: "obs-1-1",
              author: {
                login: "alex-notes",
                avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
                url: "https://github.com",
                isAuthor: !1
              },
              body: t ? "@vault-author A calibração do modo de criação como pasta (`folder`) e `index.md` foi essencial. Agora ao colar um print com `Ctrl+V`, a imagem fica junto com o post sem espalhar arquivos soltos na raiz!" : "@vault-author Setting file organization to `folder` and `index.md` was key. Now when pasting screenshots via `Ctrl+V`, images stay co-located with the post instead of scattering across the root!",
              createdAt: t ? "há 10 minutos" : "10 minutes ago",
              originalLang: t ? "pt" : "en",
              reactions: [{ content: "❤️", count: 3, viewerHasReacted: !0 }],
              parentId: "obs-1"
            },
            {
              id: "obs-1-2",
              author: {
                login: "vault-author",
                avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
                url: "https://github.com",
                isAuthor: !0
              },
              body: t ? "@alex-notes Exatamente! O padrão de Page Bundle deixa o cofre 100% autocontido e portátil. Se deletar a pasta do post, as imagens vão embora juntas." : "@alex-notes Exactly! The Page Bundle pattern keeps your vault 100% self-contained and portable. If you ever delete the post folder, its assets are removed cleanly.",
              createdAt: t ? "há 4 minutos" : "4 minutes ago",
              originalLang: t ? "pt" : "en",
              reactions: [{ content: "🚀", count: 2, viewerHasReacted: !1 }],
              parentId: "obs-1"
            }
          ]
        },
        {
          id: "obs-2",
          author: {
            login: "carlos-dev",
            avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
            url: "https://github.com",
            isAuthor: !1
          },
          body: t ? "O vídeo do David Kimball no final do artigo ajudou bastante a visualizar o fluxo de publicação com o Git status bar do Obsidian!" : o ? "¡El vídeo de David Kimball al final del artículo ayudó muchísimo a visualizar el flujo de publicación con la barra de Git en Obsidian!" : "David Kimball's walkthrough video at the end of the post really helped clarify the Git push workflow in Obsidian's status bar!",
          createdAt: t ? "há 12 minutos" : o ? "hace 12 minutos" : "12 minutes ago",
          originalLang: t ? "pt" : o ? "es" : "en",
          reactions: [{ content: "🎉", count: 4, viewerHasReacted: !1 }],
          replies: []
        }
      ];
      return;
    }
    if (r.includes("writing-technical-articles")) {
      this._comments = [
        {
          id: "write-1",
          author: {
            login: "vault-author",
            avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
            url: "https://github.com",
            isAuthor: !0
          },
          body: t ? "Qual é a sua opinião sobre o ritmo tipográfico e o espaçamento para leitura de blocos longos de código técnico no Minrock?" : o ? "¿Cuál es tu opinión sobre el ritmo tipográfico y el espaciado para leer bloques largos de código técnico en Minrock?" : "What are your thoughts on Minrock's typographic rhythm and line height when reading long technical code blocks?",
          createdAt: t ? "há 20 minutos" : o ? "hace 20 minutos" : "20 minutes ago",
          originalLang: t ? "pt" : o ? "es" : "en",
          reactions: [
            { content: "👍", count: 6, viewerHasReacted: !0 },
            { content: "💡", count: 4, viewerHasReacted: !1 }
          ],
          replies: [
            {
              id: "write-1-1",
              author: {
                login: "jordan-tech",
                avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
                url: "https://github.com",
                isAuthor: !1
              },
              body: t ? "@vault-author A renderização com Shiki e o fundo sutil do bloco de código dão um contraste perfeito sem agredir a visão em sessões longas de leitura." : "@vault-author The Shiki rendering paired with subtle background surfaces creates ideal contrast without eye strain during long reading sessions.",
              createdAt: t ? "há 14 minutos" : "14 minutes ago",
              originalLang: t ? "pt" : "en",
              reactions: [{ content: "❤️", count: 2, viewerHasReacted: !1 }],
              parentId: "write-1"
            }
          ]
        },
        {
          id: "write-2",
          author: {
            login: "lucas-writer",
            avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
            url: "https://github.com",
            isAuthor: !1
          },
          body: t ? "A hierarquia limpa de títulos (`h2`, `h3`) e listas compactas mantém o foco total na substância técnica do artigo." : o ? "La jerarquía limpia de encabezados (`h2`, `h3`) y listas compactas mantiene el foco total en la sustancia técnica del artículo." : "The clean headings hierarchy (`h2`, `h3`) and compact lists keep the focus entirely on technical substance.",
          createdAt: t ? "há 8 minutos" : o ? "hace 8 minutos" : "8 minutes ago",
          originalLang: t ? "pt" : o ? "es" : "en",
          reactions: [{ content: "🎉", count: 2, viewerHasReacted: !1 }],
          replies: []
        }
      ];
      return;
    }
    this._comments = [
      {
        id: "1",
        author: {
          login: "vault-author",
          avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
          url: "https://github.com",
          isAuthor: !0
        },
        body: t ? "Bem-vindo ao **ScatterLeaf**! 🍃 Este é um comentário nativo renderizado diretamente via Shadow DOM, com zero iframes e suporte a Markdown." : o ? "¡Bienvenido a **ScatterLeaf**! 🍃 Este es un comentario nativo renderizado directamente a través de Shadow DOM, sin iframes y con soporte para Markdown." : "Welcome to **ScatterLeaf**! 🍃 This is a native comment rendered directly via Shadow DOM, with zero iframes and full Markdown support.",
        createdAt: t ? "há 10 minutos" : o ? "hace 10 minutos" : "10 minutes ago",
        originalLang: t ? "pt" : o ? "es" : "en",
        reactions: [
          { content: "👍", count: 4, viewerHasReacted: !0 },
          { content: "❤️", count: 6, viewerHasReacted: !1 },
          { content: "🚀", count: 2, viewerHasReacted: !1 }
        ],
        replies: [
          {
            id: "1-1",
            author: {
              login: "sarah-eng",
              avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
              url: "https://github.com",
              isAuthor: !1
            },
            body: t ? "@vault-author Isso é genial! Ter Shadow DOM nativo deixa a rolagem suave como manteiga, sem nenhum engasgo de iframe." : "@vault-author This is brilliant! Having native Shadow DOM makes the scroll buttery smooth without any iframe stutter.",
            createdAt: t ? "há 5 minutos" : "5 minutes ago",
            originalLang: t ? "pt" : "en",
            reactions: [{ content: "❤️", count: 2, viewerHasReacted: !0 }],
            parentId: "1"
          },
          {
            id: "1-2",
            author: {
              login: "vault-author",
              avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
              url: "https://github.com",
              isAuthor: !0
            },
            body: t ? "@sarah-eng Exato! A rolagem da página não sofre com os pulos visuais de redimensionamento do iframe." : "@sarah-eng Exactly! Page scrolling does not suffer from visual jumping caused by iframe resizing.",
            createdAt: t ? "há 2 minutos" : "2 minutes ago",
            originalLang: t ? "pt" : "en",
            reactions: [{ content: "🚀", count: 1, viewerHasReacted: !1 }],
            parentId: "1"
          },
          {
            id: "1-3",
            author: {
              login: "lucas-writer",
              avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
              url: "https://github.com",
              isAuthor: !1
            },
            body: t ? "@sarah-eng E o consumo de memória cai drasticamente, pois não há instâncias de documentos HTML duplicadas." : "@sarah-eng Plus memory usage drops dramatically since there are no duplicate HTML document contexts.",
            createdAt: t ? "há 1 minuto" : "1 minute ago",
            originalLang: t ? "pt" : "en",
            reactions: [{ content: "🎉", count: 2, viewerHasReacted: !1 }],
            parentId: "1"
          }
        ]
      },
      {
        id: "2",
        author: {
          login: "carlos-dev",
          avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: "¡Excelente proyecto! El tema Warm Paper (**Cream**) queda fenomenal para leer artículos largos.",
        createdAt: t ? "há 8 minutos" : o ? "hace 8 minutos" : "8 minutes ago",
        originalLang: "es",
        reactions: [{ content: "🎉", count: 3, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "3",
        author: {
          login: "marina-ui",
          avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "Adorei a tipografia e o suporte a Markdown sem precisar carregar frameworks pesados. A performance agradece!" : "Loved the typography and Markdown support without needing heavy frameworks. Performance is incredible!",
        createdAt: t ? "há 7 minutos" : "7 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "❤️", count: 4, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "4",
        author: {
          login: "felipe-dev",
          avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "O popover de reações com emojis 3D animados traz uma sensação muito viva e dinâmica para o blog." : "The reaction popover with animated 3D emojis gives the blog a very lively and engaging feel.",
        createdAt: t ? "há 6 minutos" : "6 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "🚀", count: 5, viewerHasReacted: !0 }],
        replies: []
      },
      {
        id: "5",
        author: {
          login: "beatriz-sec",
          avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "A validação binária de Magic Bytes para imagens e o filtro Anti-NSFW trazem muita segurança para quem gerencia um blog público." : "Magic Bytes binary validation for images plus Anti-NSFW filtering bring massive peace of mind for public blogs.",
        createdAt: t ? "há 5 minutos" : "5 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "👍", count: 2, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "6",
        author: {
          login: "thiago-arch",
          avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "A separação de responsabilidades com o Cloudflare Worker como Edge Broker é a melhor decisão de arquitetura." : "Separating concerns with Cloudflare Worker as Edge Broker is the cleanest architectural pattern.",
        createdAt: t ? "há 4 minutos" : "4 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "💡", count: 3, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "7",
        author: {
          login: "juliana-doc",
          avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "A tradução automática com detecção de idioma e Web Speech para síntese de voz tornam o conteúdo acessível para todos." : "Automatic translation with language detection and Web Speech text-to-speech make content accessible to everyone.",
        createdAt: t ? "há 3 minutos" : "3 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "❤️", count: 1, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "8",
        author: {
          login: "rodrigo-qa",
          avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "Testei em vários navegadores (Chromium, Firefox, Safari) e o Shadow DOM isola os estilos com 100% de integridade." : "Tested across Chromium, Firefox, and Safari: Shadow DOM isolates all styles with 100% integrity.",
        createdAt: t ? "há 3 minutos" : "3 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "👍", count: 2, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "9",
        author: {
          login: "clara-rust",
          avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "O botão assistido de blocos de código com numeração de linhas e cópia limpa ficou perfeito para desenvolvedores." : "The assisted code block button with line numbering and clean copy is perfect for developers.",
        createdAt: t ? "há 2 minutos" : "2 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "🚀", count: 4, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "10",
        author: {
          login: "andre-linux",
          avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "Sem trackers externos, sem cookies de terceiros e com zero poluição. É disso que a web estática precisa." : "No third-party trackers, no third-party cookies, and zero bloat. Exactly what static web needs.",
        createdAt: t ? "há 2 minutos" : "2 minutes ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "🎉", count: 3, viewerHasReacted: !1 }],
        replies: []
      },
      {
        id: "11",
        author: {
          login: "renata-cloud",
          avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "A paginação inteligente permite manter dezenas de comentários organizados sem travar a navegação da página principal." : "Smart pagination keeps dozens of comments neatly organized without breaking main page navigation flow.",
        createdAt: t ? "há 1 minuto" : "1 minute ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "💡", count: 5, viewerHasReacted: !0 }],
        replies: []
      },
      {
        id: "12",
        author: {
          login: "gabriel-astro",
          avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
          url: "https://github.com",
          isAuthor: !1
        },
        body: t ? "Integração transparente com Astro 7 e SSG. O ScatterLeaf se tornou indispensável." : "Seamless integration with Astro 7 and SSG. ScatterLeaf is now an essential staple.",
        createdAt: t ? "há alguns segundos" : "a few seconds ago",
        originalLang: t ? "pt" : "en",
        reactions: [{ content: "❤️", count: 2, viewerHasReacted: !1 }],
        replies: []
      }
    ];
  }
  /**
   * Parser ultraleve de Markdown client-side (Zero dependências externas)
   * Suporta blocos técnicos de código estruturados, numeração de linhas, inline code, imagens seguras, etc.
   */
  parseMarkdown(e) {
    if (!e) return "";
    const t = [], o = "SLCODEBLOCKTOKEN";
    let s = e.replace(
      /```([a-zA-Z0-9_-]*)\r?\n?([\s\S]*?)```/g,
      (l, n, u) => {
        const L = Ae(n), x = u.replace(/^\n+|\n+$/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").split(/\r?\n/), E = x.map(
          (Z, O) => `<span class="sl-code-line"><span class="sl-line-num">${O + 1}</span><span class="sl-line-code">${Z || " "}</span></span>`
        ).join(""), w = x.length > 20, b = this.currentLang === "pt", A = b ? "Copiar" : "Copy", R = b ? "Copiar código" : "Copy code", H = b ? "Rolar para cima" : "Scroll up", D = b ? "Rolar para baixo" : "Scroll down", K = w ? `${L} · ${x.length} ${b ? "linhas" : "lines"}` : L, M = b ? `Mostrar todas as ${x.length} linhas` : `Show all ${x.length} lines`, j = w && !this._hideCodeScroll ? `
            <div class="sl-code-scroll-controls" aria-label="${b ? "Navegação do código" : "Code navigation"}">
              <button type="button" class="sl-code-scroll-btn sl-scroll-up" title="${H}" aria-label="${H}">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
                  <path d="M8 3.5a.75.75 0 0 1 .53.22l4.5 4.5a.75.75 0 0 1-1.06 1.06L8 5.31 4.03 9.28a.75.75 0 0 1-1.06-1.06l4.5-4.5A.75.75 0 0 1 8 3.5Z"/>
                </svg>
              </button>
              <button type="button" class="sl-code-scroll-btn sl-scroll-down" title="${D}" aria-label="${D}">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
                  <path d="M8 12.5a.75.75 0 0 1-.53-.22l-4.5-4.5a.75.75 0 0 1 1.06-1.06L8 10.69l3.97-3.97a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-.53.22Z"/>
                </svg>
              </button>
            </div>
            <div class="sl-code-expand-bar">
              <button type="button" class="sl-code-expand-btn" data-lines="${x.length}">
                <span>↕</span>
                <span class="sl-expand-text">${M}</span>
              </button>
            </div>
          ` : "", I = `
          <div class="sl-code-block ${w ? "sl-code-block-long sl-collapsed" : ""}" data-lang="${L}">
            <div class="sl-code-header">
              <span class="sl-code-badge">${K}</span>
              <button type="button" class="sl-code-copy-btn" title="${R}" aria-label="${R}">
                <svg class="sl-copy-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                  <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path>
                  <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path>
                </svg>
                <span class="sl-copy-text">${A}</span>
              </button>
            </div>
            <pre class="sl-code-pre"><code class="sl-code-body">${E}</code></pre>
            ${j}
          </div>
        `.trim(), F = t.length;
        return t.push(I), `${o}${F}ENDTOKEN`;
      }
    ).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    s = s.replace(/`([^`]+)`/g, '<code class="sl-inline-code">$1</code>'), s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"), s = s.replace(/__([^_]+)__/g, "<strong>$1</strong>"), s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>"), s = s.replace(/_([^_]+)_/g, "<em>$1</em>"), s = s.replace(/~~([^~]+)~~/g, "<del>$1</del>"), s = s.replace(
      /!\[([^\]]*)\]\(((?:https?:\/\/|data:image\/)[^\s)]+)\)/g,
      (l, n, u) => {
        const L = V(u);
        return L.safe ? `<img src="${u}" alt="${n}" class="sl-embedded-img" loading="lazy" />` : `<span class="sl-blocked-media-notice" title="${L.reason || "Conteúdo potencialmente sensível"}">⚠️ [Mídia bloqueada: filtro de conteúdo sensível / link não seguro]</span>`;
      }
    );
    const i = [], a = (l) => {
      const n = i.length;
      return i.push(l), `SLANCHORTOKEN${n}ENDTOKEN`;
    };
    return s = s.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      (l, n, u) => {
        const L = u.trim();
        return /^(https?:\/\/|mailto:|\/|#)/i.test(L) ? a(`<a href="${L}" target="_blank" rel="noopener noreferrer">${n}</a>`) : n;
      }
    ), s = s.replace(
      /(^|[^"'])(https?:\/\/[^\s<]+)/g,
      (l, n, u) => `${n}${a(`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`)}`
    ), s = s.replace(/<code\b[^>]*>[\s\S]*?<\/code>|<[^>]+>/g, (l) => a(l)), s = s.replace(
      /(^|[\s(>]|SLANCHORTOKEN\d+ENDTOKEN)@([a-zA-Z0-9-_]+)/g,
      '$1<a href="https://github.com/$2" target="_blank" rel="noopener noreferrer" class="sl-mention">@$2</a>'
    ), i.forEach((l, n) => {
      s = s.replace(`SLANCHORTOKEN${n}ENDTOKEN`, () => l);
    }), s = s.replace(/\n\n/g, "</p><p>"), s = s.replace(/\n/g, "<br />"), t.forEach((l, n) => {
      const u = `${o}${n}ENDTOKEN`;
      s = s.replace(new RegExp(`<p>\\s*${u}\\s*<\\/p>`, "g"), l), s = s.replace(new RegExp(u, "g"), l);
    }), `<p>${s}</p>`;
  }
  /**
   * Formata datas de maneira inteligente, contextual e regionalizada (Intl API)
   */
  formatDate(e) {
    if (!e) return { relative: "", full: "" };
    if (!e.includes("T") && !e.includes("-") && !e.includes(":"))
      return { relative: e, full: e };
    const t = new Date(e);
    if (isNaN(t.getTime()))
      return { relative: e, full: e };
    const o = typeof navigator < "u" && navigator.language ? navigator.language : this.currentLang === "pt" ? "pt-BR" : "en-US", r = new Intl.DateTimeFormat(o, {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(t), s = Math.floor((Date.now() - t.getTime()) / 1e3), i = this.currentLang, a = i === "pt", l = i === "es";
    if (s < 60)
      return {
        relative: a ? "agora mesmo" : l ? "ahora mismo" : "just now",
        full: r
      };
    if (s < 3600) {
      const u = Math.floor(s / 60);
      return {
        relative: a ? `há ${u} ${u === 1 ? "minuto" : "minutos"}` : l ? `hace ${u} ${u === 1 ? "minuto" : "minutos"}` : `${u} ${u === 1 ? "minute" : "minutes"} ago`,
        full: r
      };
    }
    if (s < 86400) {
      const u = Math.floor(s / 3600);
      return {
        relative: a ? `há ${u} ${u === 1 ? "hora" : "horas"}` : l ? `hace ${u} ${u === 1 ? "hora" : "horas"}` : `${u} ${u === 1 ? "hour" : "hours"} ago`,
        full: r
      };
    }
    if (s < 604800) {
      const u = Math.floor(s / 86400);
      return {
        relative: a ? `há ${u} ${u === 1 ? "dia" : "dias"}` : l ? `hace ${u} ${u === 1 ? "día" : "días"}` : `${u} ${u === 1 ? "day" : "days"} ago`,
        full: r
      };
    }
    return { relative: new Intl.DateTimeFormat(o, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(t), full: r };
  }
  /**
   * Detector heurístico ultrarrápido de idioma do texto do comentário (para voz poliglota e tradução)
   */
  detectTextLanguage(e) {
    if (!e || e.trim().length === 0) return this._lang;
    const t = e.toLowerCase().replace(/[*_`#]/g, "").replace(/https?:\/\/\S+/g, "").replace(/@\w+/g, ""), o = (t.match(/\b(o|a|os|as|de|do|da|em|um|uma|para|com|não|que|isso|este|esta|muito|bom|bem|projeto|comentário|genial|manteiga|artigo|leitura)\b/g) || []).length * 2 + (t.match(/[ãõéêáàçíú]/g) || []).length * 3, r = (t.match(/\b(the|and|this|is|that|with|for|you|have|not|but|from|are|was|they|will|all|would|there|what|out|about|who|get|which|go|me|when|make|can|like|time|no|just|know|take|people|into|year|your|good|some|could|them|see|other|than|then|now|look|only|come|its|over|think|also|back|after|use|two|how|our|work|first|well|way|even|new|want|because|any|these|give|day|most|us|welcome|native|having|scroll|stutter)\b/g) || []).length * 2, s = (t.match(/\b(el|la|los|las|de|del|en|un|una|por|con|para|esto|este|esta|muy|bien|es|son|pero|como|más|sus|le|ya|o|fue|ha|sí|porque|cuando|sin|sobre|ser|tiene|también|me|hasta|hay|donde|quien|desde|todo|nos|durante|todos|uno|les|ni|contra|otros|ese|eso|ante|ellos|mí|antes|algunos|qué|unos|yo|otro|otras|otra|él|tanto|esa|estos|mucho|quienes|nada|muchos|cual|poco|ella|estar|estas|algunas|algo|nosotros|queda|excelente|artículos)\b/g) || []).length * 2 + (t.match(/[¿¡ñ]/g) || []).length * 4, i = (t.match(/\b(le|la|les|de|du|des|en|et|un|une|pour|avec|dans|que|qui|est|sont|sur|ce|cette|ces|mais|ou|donc|or|ni|car|très|bien)\b/g) || []).length * 2 + (t.match(/[œçèêàâôûëï]/g) || []).length * 3, a = Math.max(o, r, s, i);
    return a < 2 ? this.currentLang : a === o ? "pt" : a === r ? "en" : a === s ? "es" : a === i ? "fr" : this.currentLang;
  }
  getVisitorLang() {
    return this.currentLang;
  }
  getLanguageName(e, t) {
    return (t === "pt" ? {
      pt: "Português",
      en: "Inglês",
      es: "Espanhol",
      fr: "Francês",
      de: "Alemão"
    } : {
      pt: "Portuguese",
      en: "English",
      es: "Spanish",
      fr: "French",
      de: "German"
    })[e] || e.toUpperCase();
  }
  async toggleTranslate(e) {
    const t = (L) => {
      for (const g of L) {
        if (g.id === e) return g;
        if (g.replies) {
          const $ = t(g.replies);
          if ($) return $;
        }
      }
      return null;
    }, o = t(this._comments);
    if (!o) return;
    if (o.isShowingTranslation) {
      o.isShowingTranslation = !1, this.render();
      return;
    }
    if (o.translatedBody) {
      o.isShowingTranslation = !0, this.render();
      return;
    }
    const r = this.currentLang, s = r === "pt", a = s ? "pt" : r === "es" ? "es" : "en", u = s ? {
      1: "Welcome to **ScatterLeaf**! 🍃 This is a native comment rendered directly via Shadow DOM, with zero iframes and Markdown support.",
      "1-1": "@vault-author Isso é genial! Ter Shadow DOM nativo deixa a rolagem suave como manteiga, sem nenhum engasgo de iframe.",
      "1-2": "@sarah-eng Exactly! Page scrolling does not suffer from visual jumping caused by iframe resizing.",
      2: "Excelente projeto! O tema Warm Paper (**Cream**) fica fenomenal para ler artigos longos."
    } : {
      1: "Bem-vindo ao **ScatterLeaf**! 🍃 Este é um comentário nativo renderizado diretamente via Shadow DOM, com zero iframes e suporte a Markdown.",
      "1-1": "@vault-author This is brilliant! Having native Shadow DOM makes the scroll buttery smooth without any iframe stutter.",
      "1-2": "@sarah-eng Exato! A rolagem da página não sofre com os pulos visuais de redimensionamento do iframe.",
      2: "Excellent project! The Warm Paper (**Cream**) theme looks phenomenal for reading long articles."
    };
    if (u[e]) {
      o.translatedBody = u[e], o.isShowingTranslation = !0, this.render();
      return;
    }
    this._isTranslatingId = e, this.render();
    try {
      const L = o.originalLang || this.detectTextLanguage(o.body), g = o.body.replace(/[#*`_~]/g, ""), x = await (await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(g.slice(0, 500))}&langpair=${L}|${a}`
      )).json();
      x && x.responseData && x.responseData.translatedText ? o.translatedBody = x.responseData.translatedText : o.translatedBody = s ? `[Tradução]: ${o.body}` : `[Translation]: ${o.body}`;
    } catch (L) {
      console.warn("🍃 [ScatterLeaf] Erro na tradução automática:", L), o.translatedBody = s ? `[Tradução]: ${o.body}` : `[Translation]: ${o.body}`;
    } finally {
      this._isTranslatingId = null, o.isShowingTranslation = !0, this.render();
    }
  }
  toggleSpeak(e, t, o) {
    if (typeof window > "u" || !("speechSynthesis" in window)) {
      alert(
        this._lang === "pt" ? "Seu navegador não possui suporte à síntese de voz (Web Speech API)." : "Your browser does not support Speech Synthesis (Web Speech API)."
      );
      return;
    }
    if (this._speakingId === e) {
      window.speechSynthesis.cancel(), this._speakingId = null, this.render();
      return;
    }
    window.speechSynthesis.cancel(), this._speakingId = e, this.render();
    const s = t.replace(/```[\s\S]*?(?:```|$)|~~~[\s\S]*?(?:~~~|$)/g, "").replace(/[*_`#]/g, "").replace(/https?:\/\/\S+/g, "link").replace(/\s+/g, " ").trim() || (this._lang === "pt" ? "Este comentário contém apenas um bloco de código." : "This comment contains only a code block."), i = new SpeechSynthesisUtterance(s), l = o && {
      pt: "pt-BR",
      en: "en-US",
      es: "es-ES",
      fr: "fr-FR",
      de: "de-DE",
      it: "it-IT"
    }[o] || o || (this._lang === "pt" ? "pt-BR" : "en-US");
    if (i.lang = l, "speechSynthesis" in window) {
      const n = window.speechSynthesis.getVoices(), u = l.slice(0, 2).toLowerCase(), L = n.find(
        (g) => g.lang.replace("_", "-").toLowerCase().startsWith(u)
      );
      L && (i.voice = L);
    }
    i.rate = 1, i.onend = () => {
      this._speakingId = null, this.render();
    }, i.onerror = () => {
      this._speakingId = null, this.render();
    }, window.speechSynthesis.speak(i);
  }
  render() {
    if (!this.shadowRoot || !this.isConnected) return;
    const e = this._comments.reduce(
      (s, i) => {
        var a;
        return s + 1 + (((a = i.replies) == null ? void 0 : a.length) || 0);
      },
      0
    ), t = this.currentLang === "pt" ? "Comentários" : "Comments", o = this.renderComposer(), r = this._isLoading ? `<div style="text-align: center; padding: 2.5rem; color: var(--sl-text-muted);">
           <span style="font-size: 1.5rem; display: block; margin-bottom: 0.5rem; animation: spin 1s infinite linear;">🍃</span>
           ${this.currentLang === "pt" ? "Carregando notas na brisa..." : "Floating notes in the breeze..."}
         </div>` : this.renderCommentsList();
    this.shadowRoot.innerHTML = `
      <style>${Oe}</style>
      <div class="sl-container" part="container">
        <header class="sl-header" part="header">
          <div class="sl-header-left">
            <h3 class="sl-title">
              <span>💬</span>
              <span>${t}</span>
              <span class="sl-badge" part="badge">${e}</span>
            </h3>
            ${this._broker ? `<span class="sl-broker-status" title="${this._isBrokerConnected ? "Conectado ao Cloudflare Edge Broker" : "Broker configurado mas offline (Mock local ativo)"}">
                    <span class="sl-broker-dot ${this._isBrokerConnected ? "" : "sl-broker-standalone"}"></span>
                    <span>${this._isBrokerConnected ? "Broker Borda" : "Mock Local"}</span>
                  </span>` : ""}
          </div>

          <span class="sl-brand-tag" part="brand">
            🍃 <a href="https://github.com/rnt-rez/scatterleaf" target="_blank" rel="noopener noreferrer">ScatterLeaf</a>
          </span>
        </header>

        ${this._inputPosition === "top" ? o : ""}
        ${this.renderCommentsToolbar()}
        ${this.renderModerationBar()}
        ${r}
        ${this._inputPosition === "bottom" ? o : ""}
      </div>
      ${this._isMediaModalOpen ? this.renderMediaModal() : ""}
      ${this._isImageModalOpen ? this.renderImageModal() : ""}
      ${this._lightboxOpen ? this.renderLightbox() : ""}
    `, this.attachEvents();
  }
  /**
   * Renderiza o Modal Seguro de Inserção de GIFs (Anti-NSFW)
   */
  renderMediaModal() {
    const e = this.currentLang === "pt", t = e ? "Inserir GIF" : "Insert GIF", o = e ? "Filtro Anti-NSFW ativo: URLs passam por validação estrita de segurança e integridade." : "Anti-NSFW filter active: URLs undergo strict security and integrity checks.", r = e ? "URL do GIF (HTTPS obrigatório):" : "GIF URL (Strict HTTPS):", s = e ? "Descrição do GIF / Alt text (Opcional):" : "GIF description / Alt text (Optional):", i = e ? "Cancelar" : "Cancel", a = e ? "Inserir GIF" : "Insert GIF", l = ge();
    return `
      <div class="sl-modal-backdrop" id="media-modal-backdrop">
        <div class="sl-modal-box" role="dialog" aria-modal="true" aria-labelledby="sl-media-modal-title">
          <div class="sl-modal-header">
            <h4 class="sl-modal-title" id="sl-media-modal-title">
              <span>🖼️</span>
              <span>${t}</span>
            </h4>
            <button type="button" class="sl-modal-close-btn" id="btn-close-media-modal" aria-label="${e ? "Fechar" : "Close"}">✕</button>
          </div>

          <div class="sl-modal-body">
            <div class="sl-modal-notice">
              <span>${o}</span>
            </div>

            <!-- Inserção por URL segura -->
            <div class="sl-modal-input-group">
              <label class="sl-modal-label" for="media-url-input">${r}</label>
              <input
                type="url"
                class="sl-modal-input"
                id="media-url-input"
                placeholder="https://media.giphy.com/media/.../giphy.gif"
                value="${this.escapeHtml(this._mediaModalUrl)}"
                autofocus
              />
              <div class="sl-url-preview-card" id="media-url-preview-card" style="${this._mediaModalUrl && !this._mediaModalError ? "display: flex;" : "display: none;"}">
                <img src="${this.escapeHtml(this._mediaModalUrl || "")}" alt="Prévia do GIF" class="sl-url-preview-img" id="media-url-preview-img" onerror="this.style.display='none'" />
                <span class="sl-url-preview-label">${e ? "✓ Link pronto para inserção" : "✓ Link ready to insert"}</span>
              </div>
            </div>

            <!-- Descrição / Alt Text -->
            <div class="sl-modal-input-group">
              <label class="sl-modal-label" for="media-alt-input">${s}</label>
              <input
                type="text"
                class="sl-modal-input"
                id="media-alt-input"
                placeholder="${e ? "Ex: Comemoração animada" : "Ex: Cheering reaction"}"
                value="${this.escapeHtml(this._mediaModalAlt)}"
              />
            </div>

            <!-- Botão Adicionar na Coleção -->
            <div class="sl-modal-collection-row">
              <button type="button" class="sl-btn sl-btn-save-collection" id="btn-save-gif-collection" title="${e ? "Salvar GIF na sua coleção recente sem postar direto" : "Save GIF to your recent collection without posting"}">
                <span>➕</span>
                <span>${e ? "Salvar na coleção" : "Save to collection"}</span>
              </button>
              ${this._mediaModalSuccess ? `<span class="sl-modal-success-badge">✓ ${this.escapeHtml(this._mediaModalSuccess)}</span>` : ""}
            </div>

            ${l.length > 0 ? `
              <div class="sl-modal-recents">
                <div class="sl-modal-recents-header">
                  <span>${e ? `Seus GIFs Recentes (${l.length}/24):` : `Your Recent GIFs (${l.length}/24):`}</span>
                  ${this._isConfirmingClearGifs ? `
                    <div class="sl-confirm-clear-box">
                      <span class="sl-confirm-clear-text">${e ? "Limpar todos?" : "Clear all?"}</span>
                      <div class="sl-confirm-clear-actions">
                        <button type="button" class="sl-btn-confirm-yes" id="btn-confirm-clear-gifs-yes">${e ? "Sim, limpar" : "Yes, clear"}</button>
                        <button type="button" class="sl-btn-confirm-no" id="btn-confirm-clear-gifs-no">${e ? "Cancelar" : "Cancel"}</button>
                      </div>
                    </div>
                  ` : `
                    <div class="sl-modal-recents-actions">
                      <button type="button" class="sl-btn-manage-recents ${this._isManagingRecentGifs ? "sl-active" : ""}" id="btn-manage-recent-gifs" title="${this._isManagingRecentGifs ? e ? "Concluir gerenciamento" : "Done managing" : e ? "Gerenciar e remover GIFs" : "Manage & remove GIFs"}">
                        ${this._isManagingRecentGifs ? e ? "✓ Concluir" : "✓ Done" : e ? "Gerenciar" : "Manage"}
                      </button>
                      <button type="button" class="sl-btn-clear-recents" id="btn-clear-recent-gifs" title="${e ? "Limpar histórico de GIFs" : "Clear GIF history"}">
                        ${e ? "Limpar" : "Clear"}
                      </button>
                    </div>
                  `}
                </div>
                <div class="sl-modal-recents-grid ${this._isManagingRecentGifs ? "sl-managing-recents" : ""}">
                  ${l.map(
      (n) => `
                    <div class="sl-recent-gif-wrapper">
                      <button type="button" class="sl-recent-gif-item" data-url="${this.escapeHtml(n.url)}" data-alt="${this.escapeHtml(n.alt || "")}" title="${this.escapeHtml(n.alt || n.url)}">
                        <img src="${this.escapeHtml(n.url)}" alt="${this.escapeHtml(n.alt || "GIF")}" loading="lazy" />
                      </button>
                      <button type="button" class="sl-btn-delete-recent-gif" data-url="${this.escapeHtml(n.url)}" title="${e ? "Remover este GIF dos recentes" : "Remove this GIF from recents"}" aria-label="${e ? "Remover GIF" : "Remove GIF"}">✕</button>
                    </div>
                  `
    ).join("")}
                </div>
              </div>
            ` : ""}

            <div class="sl-modal-error" id="media-modal-error-box" style="${this._mediaModalError ? "display: flex;" : "display: none;"}">
              <span>⚠️</span>
              <span id="media-modal-error-text">${this.escapeHtml(this._mediaModalError || "")}</span>
            </div>
          </div>

          <div class="sl-modal-footer">
            <button type="button" class="sl-btn sl-btn-secondary" id="btn-cancel-media-modal">
              ${i}
            </button>
            <button type="button" class="sl-btn sl-btn-primary" id="btn-confirm-media-modal">
              <span>🖼️</span>
              <span>${a}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
  /**
   * Renderiza o Modal Seguro de Inserção de Imagens (Apenas via URL HTTPS)
   */
  renderImageModal() {
    const e = this.currentLang === "pt", t = e ? "Inserir imagem" : "Insert image", o = e ? "Filtro Anti-NSFW ativo: Insira um link direto HTTPS seguro da sua imagem (Imgur, Cloudinary, GitHub, etc.)." : "Anti-NSFW filter active: Enter a secure HTTPS direct link to your image (Imgur, Cloudinary, GitHub, etc.).", r = e ? "URL da Imagem (HTTPS obrigatório):" : "Image URL (Strict HTTPS):", s = e ? "Descrição da Imagem / Alt text (Opcional):" : "Image description / Alt text (Optional):", i = e ? "Cancelar" : "Cancel", a = e ? "Inserir Imagem" : "Insert Image", l = me();
    return `
      <div class="sl-modal-backdrop" id="image-modal-backdrop">
        <div class="sl-modal-box" role="dialog" aria-modal="true" aria-labelledby="sl-image-modal-title">
          <div class="sl-modal-header">
            <h4 class="sl-modal-title" id="sl-image-modal-title">
              <span>📷</span>
              <span>${t}</span>
            </h4>
            <button type="button" class="sl-modal-close-btn" id="btn-close-image-modal" aria-label="${e ? "Fechar" : "Close"}">✕</button>
          </div>

          <div class="sl-modal-body">
            <div class="sl-modal-notice">
              <span>${o}</span>
            </div>

            <!-- Inserção por URL segura -->
            <div class="sl-modal-input-group">
              <label class="sl-modal-label" for="image-url-input">${r}</label>
              <input
                type="url"
                class="sl-modal-input"
                id="image-url-input"
                placeholder="https://i.imgur.com/... ou https://res.cloudinary.com/..."
                value="${this.escapeHtml(this._imageModalUrl)}"
                autofocus
              />
              <div class="sl-url-preview-card" id="image-url-preview-card" style="${this._imageModalUrl && !this._imageModalError ? "display: flex;" : "display: none;"}">
                <img src="${this.escapeHtml(this._imageModalUrl || "")}" alt="Prévia da imagem" class="sl-url-preview-img" id="image-url-preview-img" onerror="this.style.display='none'" />
                <span class="sl-url-preview-label">${e ? "✓ Link pronto para inserção" : "✓ Link ready to insert"}</span>
              </div>
            </div>

            <!-- Descrição / Alt Text -->
            <div class="sl-modal-input-group">
              <label class="sl-modal-label" for="image-alt-input">${s}</label>
              <input
                type="text"
                class="sl-modal-input"
                id="image-alt-input"
                placeholder="${e ? "Ex: Diagrama de fluxo do projeto" : "Ex: Project workflow diagram"}"
                value="${this.escapeHtml(this._imageModalAlt)}"
              />
            </div>

            <!-- Botão Adicionar na Coleção -->
            <div class="sl-modal-collection-row">
              <button type="button" class="sl-btn sl-btn-save-collection" id="btn-save-image-collection" title="${e ? "Salvar Imagem na sua coleção recente sem postar direto" : "Save Image to your recent collection without posting"}">
                <span>➕</span>
                <span>${e ? "Salvar na coleção" : "Save to collection"}</span>
              </button>
              ${this._imageModalSuccess ? `<span class="sl-modal-success-badge">✓ ${this.escapeHtml(this._imageModalSuccess)}</span>` : ""}
            </div>

            ${l.length > 0 ? `
              <div class="sl-modal-recents">
                <div class="sl-modal-recents-header">
                  <span>${e ? `Suas Imagens Recentes (${l.length}/24):` : `Your Recent Images (${l.length}/24):`}</span>
                  ${this._isConfirmingClearImages ? `
                    <div class="sl-confirm-clear-box">
                      <span class="sl-confirm-clear-text">${e ? "Limpar todas?" : "Clear all?"}</span>
                      <div class="sl-confirm-clear-actions">
                        <button type="button" class="sl-btn-confirm-yes" id="btn-confirm-clear-images-yes">${e ? "Sim, limpar" : "Yes, clear"}</button>
                        <button type="button" class="sl-btn-confirm-no" id="btn-confirm-clear-images-no">${e ? "Cancelar" : "Cancel"}</button>
                      </div>
                    </div>
                  ` : `
                    <div class="sl-modal-recents-actions">
                      <button type="button" class="sl-btn-manage-recents ${this._isManagingRecentImages ? "sl-active" : ""}" id="btn-manage-recent-images" title="${this._isManagingRecentImages ? e ? "Concluir gerenciamento" : "Done managing" : e ? "Gerenciar e remover imagens" : "Manage & remove images"}">
                        ${this._isManagingRecentImages ? e ? "✓ Concluir" : "✓ Done" : e ? "Gerenciar" : "Manage"}
                      </button>
                      <button type="button" class="sl-btn-clear-recents" id="btn-clear-recent-images" title="${e ? "Limpar histórico de imagens" : "Clear image history"}">
                        ${e ? "Limpar" : "Clear"}
                      </button>
                    </div>
                  `}
                </div>
                <div class="sl-modal-recents-grid ${this._isManagingRecentImages ? "sl-managing-recents" : ""}">
                  ${l.map(
      (n) => `
                    <div class="sl-recent-gif-wrapper">
                      <button type="button" class="sl-recent-image-item sl-recent-gif-item" data-url="${this.escapeHtml(n.url)}" data-alt="${this.escapeHtml(n.alt || "")}" title="${this.escapeHtml(n.alt || n.url)}">
                        <img src="${this.escapeHtml(n.url)}" alt="${this.escapeHtml(n.alt || "Imagem")}" loading="lazy" />
                      </button>
                      <button type="button" class="sl-btn-delete-recent-image sl-btn-delete-recent-gif" data-url="${this.escapeHtml(n.url)}" title="${e ? "Remover esta imagem dos recentes" : "Remove this image from recents"}" aria-label="${e ? "Remover Imagem" : "Remove Image"}">✕</button>
                    </div>
                  `
    ).join("")}
                </div>
              </div>
            ` : ""}

            <div class="sl-modal-error" id="image-modal-error-box" style="${this._imageModalError ? "display: flex;" : "display: none;"}">
              <span>⚠️</span>
              <span id="image-modal-error-text">${this.escapeHtml(this._imageModalError || "")}</span>
            </div>
          </div>

          <div class="sl-modal-footer">
            <button type="button" class="sl-btn sl-btn-secondary" id="btn-cancel-image-modal">
              ${i}
            </button>
            <button type="button" class="sl-btn sl-btn-primary" id="btn-confirm-image-modal">
              <span>📷</span>
              <span>${a}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
  /**
   * Renderiza a visualização imersiva do Mini-Lightbox Nativo (Zoom & Pan)
   */
  renderLightbox() {
    const e = this.currentLang === "pt", t = e ? "Aproximar zoom (+)" : "Zoom in (+)", o = e ? "Afastar zoom (-)" : "Zoom out (-)", r = e ? "Redefinir zoom (1:1)" : "Reset zoom (1:1)", s = e ? "Fechar visualização (Esc)" : "Close view (Esc)", i = Math.round(this._lightboxScale * 100);
    return `
      <div class="sl-lightbox-backdrop" id="sl-lightbox-backdrop" role="dialog" aria-modal="true" aria-label="${e ? "Visualizador de Imagem" : "Image Viewer"}">
        <div class="sl-lightbox-toolbar">
          <div class="sl-lightbox-title">${this.escapeHtml(this._lightboxImgAlt || (e ? "Imagem" : "Image"))}</div>
          <div class="sl-lightbox-actions">
            <span class="sl-lightbox-badge" id="sl-lightbox-badge">${i}%</span>
            <button type="button" class="sl-lightbox-btn" id="sl-lightbox-zoom-out" title="${o}" aria-label="${o}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
            </button>
            <button type="button" class="sl-lightbox-btn" id="sl-lightbox-zoom-in" title="${t}" aria-label="${t}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
            </button>
            <button type="button" class="sl-lightbox-btn" id="sl-lightbox-reset" title="${r}" aria-label="${r}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
            </button>
            <button type="button" class="sl-lightbox-btn sl-lightbox-btn-close" id="sl-lightbox-close" title="${s}" aria-label="${s}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
        <div class="sl-lightbox-stage" id="sl-lightbox-stage">
          <img
            class="sl-lightbox-img ${this._lightboxScale > 1.05 ? "sl-zoomed" : ""}"
            id="sl-lightbox-img"
            src="${this.escapeHtml(this._lightboxImgSrc)}"
            alt="${this.escapeHtml(this._lightboxImgAlt)}"
            draggable="false"
            style="transform: translate(${this._lightboxTranslateX}px, ${this._lightboxTranslateY}px) scale(${this._lightboxScale});"
          />
        </div>
        <div class="sl-lightbox-hint">
          ${e ? "Dica: Arraste para mover • Roda do mouse ou duplo clique para zoom • Esc para fechar" : "Tip: Drag to pan • Mouse wheel or double click to zoom • Esc to close"}
        </div>
      </div>
    `;
  }
  openLightbox(e, t = "") {
    this._lightboxImgSrc = e, this._lightboxImgAlt = t, this._lightboxScale = 1, this._lightboxTranslateX = 0, this._lightboxTranslateY = 0, this._lightboxOpen = !0, this.render();
  }
  closeLightbox() {
    this._lightboxDragController && (this._lightboxDragController.abort(), this._lightboxDragController = null), this._lightboxOpen = !1, this._lightboxScale = 1, this._lightboxTranslateX = 0, this._lightboxTranslateY = 0, this._isDraggingImage = !1, this.render();
  }
  setLightboxZoom(e) {
    const t = Math.max(0.5, Math.min(4, e));
    this._lightboxScale = Math.round(t * 100) / 100, this._lightboxScale <= 1 && (this._lightboxTranslateX = 0, this._lightboxTranslateY = 0), this.updateLightboxTransform();
  }
  resetLightboxTransform() {
    this._lightboxScale = 1, this._lightboxTranslateX = 0, this._lightboxTranslateY = 0, this.updateLightboxTransform();
  }
  updateLightboxTransform(e = !1) {
    var r, s;
    const t = (r = this.shadowRoot) == null ? void 0 : r.getElementById("sl-lightbox-img"), o = (s = this.shadowRoot) == null ? void 0 : s.getElementById("sl-lightbox-badge");
    t && (e ? t.classList.add("sl-panning") : t.classList.remove("sl-panning"), this._lightboxScale > 1.05 ? t.classList.add("sl-zoomed") : t.classList.remove("sl-zoomed"), t.style.transform = `translate(${this._lightboxTranslateX}px, ${this._lightboxTranslateY}px) scale(${this._lightboxScale})`, o && (o.textContent = `${Math.round(this._lightboxScale * 100)}%`));
  }
  /**
   * Renderiza o Menu Popover Flutuante com as Linguagens Populares
   */
  renderCodePicker() {
    const t = this.currentLang === "pt" ? "Linguagem do Bloco" : "Code Language";
    return `
      <div class="sl-code-picker-popover" role="menu" aria-label="${t}">
        <div class="sl-code-picker-title">${t}</div>
        <div class="sl-code-lang-grid">
          ${Qe.map(
      (o) => `
            <button type="button" class="sl-code-lang-btn" data-lang="${o.id}" role="menuitem" title="${o.name}">
              <span class="sl-code-lang-name">${o.name}</span>
              <span class="sl-code-lang-tag">${o.id}</span>
            </button>
          `
    ).join("")}
        </div>
      </div>
    `;
  }
  /**
   * Insere bloco de código com formatação e foco inteligente
   * Suporta seleção prévia do usuário ou template com placeholder pré-selecionado
   */
  insertCodeBlock(e = "typescript") {
    var A, R, H, D;
    const t = (A = this.shadowRoot) == null ? void 0 : A.getElementById("composer-textarea");
    if (!t) return;
    const o = ((R = this._savedComposerSelection) == null ? void 0 : R.start) ?? t.selectionStart ?? this._composerText.length, r = ((H = this._savedComposerSelection) == null ? void 0 : H.end) ?? t.selectionEnd ?? this._composerText.length, i = t.value.substring(o, r) || (this.currentLang === "pt" ? "// Seu código aqui" : "// Your code here"), a = t.value.substring(0, o), l = t.value.substring(r), n = a.length > 0 && !a.endsWith(`
`), u = l.length > 0 && !l.startsWith(`
`), L = n ? `
` : "", $ = `${L}\`\`\`${e}
${i}
\`\`\`${u ? `
` : ""}`, x = a + $ + l;
    this._composerText = x, this._isCodePickerOpen = !1, this._savedComposerSelection = null;
    const E = a.length + L.length + 3 + e.length + 1, w = E + i.length;
    this.render();
    const b = (D = this.shadowRoot) == null ? void 0 : D.getElementById("composer-textarea");
    b && (b.focus(), b.setSelectionRange(E, w), b.style.height = "auto", b.style.height = `${b.scrollHeight}px`);
  }
  /**
   * Renderiza a Caixa de Escrita Principal (com Abas Escreva / Prévia, Aa e Autenticação)
   */
  renderComposer() {
    const e = this._hidePreview ? !0 : this._activeTab === "write", t = this._fontMode === "monospace", o = this.currentLang === "pt" ? "Deixe uma nota ou comentário..." : "Leave a note or comment...", r = this.currentLang === "pt" ? "Escreva" : "Write", s = this.currentLang === "pt" ? "Prévia" : "Preview", i = this.currentLang === "pt" ? "Nada para pré-visualizar ainda." : "Nothing to preview yet.", a = this.currentLang === "pt" ? "Entre com GitHub" : "Sign in with GitHub", l = this.currentLang === "pt" ? "Publicar nota" : "Post note";
    return `
      <div class="sl-composer" part="composer">
        <!-- Barra de Abas e Ações (Bloco de Código </> e Controle Tipográfico Aa) -->
        <div class="sl-composer-tabs">
          <div class="sl-tabs-group" role="tablist">
            <button class="sl-tab ${e ? "sl-tab-active" : ""}" id="tab-write" role="tab" aria-selected="${e}">
              ${r}
            </button>
            ${this._hidePreview ? "" : `
              <button class="sl-tab ${e ? "" : "sl-tab-active"}" id="tab-preview" role="tab" aria-selected="${!e}">
                ${s}
              </button>
            `}
          </div>
          <div class="sl-composer-tabs-actions">
            <div class="sl-code-menu-wrapper">
              <button class="sl-code-toggle ${this._isCodePickerOpen ? "sl-code-toggle-active" : ""}" id="btn-code-toggle" type="button" title="${this.currentLang === "pt" ? "Inserir bloco de código" : "Insert code block"}" aria-label="Código">
                <span>&lt;/&gt;</span>
              </button>
              ${this._isCodePickerOpen ? this.renderCodePicker() : ""}
            </div>
            <button class="sl-font-toggle ${t ? "sl-mono-active" : ""}" id="btn-font-toggle" title="Alternar fonte monoespaçada / texto" aria-label="Alternar tipografia">
              <span>Aa</span>
            </button>
          </div>
        </div>

        <!-- Área de Edição / Prévia -->
        <div class="sl-composer-body">
          ${e ? `<textarea class="sl-textarea ${t ? "sl-monospace" : ""}" id="composer-textarea" placeholder="${o}" part="textarea">${this.escapeHtml(this._composerText)}</textarea>` : `<div class="sl-preview-area ${t ? "sl-monospace" : ""}" part="preview-area">
                  ${this._composerText ? this.parseMarkdown(this._composerText) : `<span class="sl-preview-empty">${i}</span>`}
                </div>`}
        </div>

        <!-- Rodapé do Composer (Usuário Autenticado vs Visitante) -->
        <div class="sl-composer-footer">
          ${this._currentUser ? `
            <div class="sl-user-badge">
              <img class="sl-user-avatar" src="${this.escapeHtml(ee(this._currentUser.avatarUrl, "https://avatars.githubusercontent.com/u/10137?v=4"))}" alt="${this.escapeHtml(this._currentUser.login)}" />
              <span class="sl-user-name">@${this.escapeHtml(this._currentUser.login)}</span>
              <button class="sl-btn-logout" id="btn-logout" title="Sair da sessão">
                ${this.currentLang === "pt" ? "Sair" : "Logout"}
              </button>
            </div>
            <div class="sl-composer-actions">
              <div class="sl-emoji-wrapper">
                <button class="sl-btn-emoji ${this._isEmojiPickerOpen ? "sl-btn-emoji-active" : ""}" id="btn-emoji-toggle" type="button" title="${this.currentLang === "pt" ? "Inserir emojis e ícones" : "Insert emojis & icons"}" aria-label="Emoji">
                  <span>😀</span>
                </button>
                ${this._isEmojiPickerOpen ? this.renderEmojiPicker() : ""}
              </div>
              <button class="sl-btn sl-btn-primary" id="btn-submit" part="submit-btn">
                <span>🍃</span>
                <span>${l}</span>
              </button>
            </div>
          ` : `
            <span style="font-size: 0.75rem; color: var(--sl-text-muted);">
              ${this.currentLang === "pt" ? "Markdown suportado" : "Markdown supported"}
            </span>
            <div class="sl-composer-actions">
              <div class="sl-emoji-wrapper">
                <button class="sl-btn-emoji ${this._isEmojiPickerOpen ? "sl-btn-emoji-active" : ""}" id="btn-emoji-toggle" type="button" title="${this.currentLang === "pt" ? "Inserir emojis e ícones" : "Insert emojis & icons"}" aria-label="Emoji">
                  <span>😀</span>
                </button>
                ${this._isEmojiPickerOpen ? this.renderEmojiPicker() : ""}
              </div>
              <button class="sl-btn sl-btn-github" id="btn-login-submit" part="submit-btn">
                <svg height="16" width="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path>
                </svg>
                <span>${a}</span>
              </button>
            </div>
          `}
        </div>
      </div>
    `;
  }
  /**
   * Caixa de Emojis e Ícones Expressivos com Seletor de Tom de Pele
   */
  renderEmojiPicker() {
    const e = [
      {
        name: this.currentLang === "pt" ? "Rostos & Emoções" : "Faces & Feelings",
        emojis: [
          "😀",
          "😃",
          "😄",
          "😁",
          "😆",
          "😅",
          "😂",
          "🤣",
          "🥹",
          "😊",
          "😇",
          "🙂",
          "😉",
          "😌",
          "😍",
          "🥰",
          "😘",
          "😋",
          "😜",
          "🤪",
          "😎",
          "🤓",
          "🧐",
          "🤔",
          "🫡",
          "🤫",
          "😴",
          "🤯",
          "🥳",
          "🤩",
          "😭",
          "😡",
          "😈",
          "👻",
          "🤖"
        ]
      },
      {
        name: this.currentLang === "pt" ? "Gestos & Mágica" : "Gestures & Magic",
        emojis: [
          "🧙‍♂️",
          "🧙‍♀️",
          "🧙",
          "🔮",
          "✨",
          "🪄",
          "👍",
          "👏",
          "🙌",
          "🤝",
          "🙏",
          "✌️",
          "🤘",
          "🤙",
          "👊",
          "✊",
          "🤛",
          "🤜",
          "🤞",
          "🫶",
          "👋",
          "🖐️",
          "✋",
          "🖖",
          "💪",
          "👀",
          "🧠",
          "🫀",
          "💯",
          "💥",
          "🚀"
        ]
      },
      {
        name: this.currentLang === "pt" ? "Símbolos & Celebração" : "Symbols & Celebration",
        emojis: [
          "❤️",
          "🧡",
          "💛",
          "💚",
          "💙",
          "💜",
          "🖤",
          "🤍",
          "💔",
          "❣️",
          "💕",
          "💖",
          "🔥",
          "🌟",
          "⭐",
          "⚡",
          "💡",
          "🎉",
          "🏆",
          "☕",
          "🍵",
          "🍺",
          "🍻",
          "🍕",
          "🍿",
          "🎲",
          "🎮",
          "🎸"
        ]
      },
      {
        name: this.currentLang === "pt" ? "Dev, Tech & Natureza" : "Dev, Tech & Nature",
        emojis: [
          "🍃",
          "🌱",
          "🌿",
          "🍂",
          "🍁",
          "🌍",
          "🌎",
          "💻",
          "🖥️",
          "📱",
          "⌨️",
          "🖱️",
          "📡",
          "🚀",
          "🐛",
          "🐞",
          "📦",
          "🛠️",
          "⚙️",
          "🔧",
          "🔨",
          "🔍",
          "🔒",
          "🛡️",
          "🎨",
          "🧪",
          "💎",
          "🎯"
        ]
      }
    ], t = this.currentLang === "pt" ? "Inserir GIF" : "Insert GIF", o = this.currentLang === "pt" ? "Emojis & Ícones" : "Emojis & Icons", r = pe("👊", this._selectedSkinTone), s = this.currentLang === "pt" ? "Tom de pele (clique para escolher)" : "Skin tone (click to choose)";
    return `
      <div class="sl-emoji-popover" id="emoji-popover" part="emoji-popover">
        <div class="sl-emoji-header">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="sl-emoji-title">${o}</span>
            ${this._hideSkinTone ? "" : `
              <button type="button" class="sl-skin-tone-toggle-btn ${this._isSkinTonePanelOpen ? "sl-tone-active" : ""}" id="btn-skin-tone-toggle" title="${s}">
                <span>${r}</span>
              </button>
            `}
          </div>
          <div class="sl-emoji-nav">
            <button type="button" class="sl-emoji-nav-btn" id="btn-emoji-scroll-up" title="${this.currentLang === "pt" ? "Subir" : "Scroll up"}">▲</button>
            <button type="button" class="sl-emoji-nav-btn" id="btn-emoji-scroll-down" title="${this.currentLang === "pt" ? "Descer" : "Scroll down"}">▼</button>
            <button type="button" class="sl-emoji-nav-btn sl-emoji-close-btn" id="btn-emoji-close" title="${this.currentLang === "pt" ? "Fechar" : "Close"}">✕</button>
          </div>
        </div>

        ${!this._hideSkinTone && this._isSkinTonePanelOpen ? `
          <div class="sl-skin-tone-panel">
            <div class="sl-skin-tone-panel-header">
              <span>${this.currentLang === "pt" ? "Escolha o tom de pele padrão:" : "Choose default skin tone:"}</span>
              <span style="font-size: 0.68rem; opacity: 0.85;">💾 ${this.currentLang === "pt" ? "Salvo no navegador" : "Saved in browser"}</span>
            </div>
            <div class="sl-skin-tone-options">
              ${We.map((i) => {
      const a = pe("👊", i.modifier), l = this._selectedSkinTone === i.modifier || this._selectedSkinTone === "default" && i.modifier === "", n = this.currentLang === "pt" ? i.namePt : i.nameEn;
      return `
                  <button type="button" class="sl-tone-btn ${l ? "sl-tone-selected" : ""}" data-tone-mod="${i.modifier || "default"}" title="${n}">
                    ${a}
                  </button>
                `;
    }).join("")}
            </div>
          </div>
        ` : ""}

        <div class="sl-emoji-scroll" id="emoji-scroll-container">
          ${e.map(
      (i) => `
            <div class="sl-emoji-category">
              <span class="sl-emoji-category-title">${i.name}</span>
              <div class="sl-emoji-grid">
                ${i.emojis.map((a) => {
        const l = Ye.has(a), n = l ? pe(a, this._selectedSkinTone) : a;
        return `
                      <button type="button" class="sl-emoji-item" data-emoji="${n}" data-base-emoji="${a}" data-toneable="${l ? "true" : "false"}" title="${n}">
                        ${n}
                      </button>
                    `;
      }).join("")}
              </div>
            </div>
          `
    ).join("")}
        </div>

        <button type="button" class="sl-emoji-gif-btn" id="btn-insert-gif" title="${this.currentLang === "pt" ? "Insere modelo Markdown de GIF" : "Inserts Markdown GIF template"}">
          <span>🖼️</span>
          <span>${t}</span>
        </button>
        ${this._enableImages ? `
          <button type="button" class="sl-emoji-img-btn" id="btn-insert-image" title="${this.currentLang === "pt" ? "Inserir imagem via URL" : "Insert image via URL"}">
            <span>📷</span>
            <span>${this.currentLang === "pt" ? "Inserir imagem" : "Insert image"}</span>
          </button>
        ` : ""}
      </div>
    `;
  }
  /**
   * Insere texto ou emojis na posição atual do cursor na textarea
   */
  insertTextAtCursor(e) {
    if (!this.shadowRoot) return;
    const t = this.shadowRoot.getElementById("composer-textarea");
    if (!t) return;
    const o = t.selectionStart ?? t.value.length, r = t.selectionEnd ?? t.value.length, s = t.value, i = s.substring(0, o), a = s.substring(r);
    t.value = i + e + a, this._composerText = t.value;
    const l = o + e.length;
    this._isEmojiPickerOpen = !1, this.render();
    const n = this.shadowRoot.getElementById("composer-textarea");
    n && (n.focus(), n.setSelectionRange(l, l));
  }
  /**
   * Renderiza a Lista Completa com Threads e Respostas Aninhadas
   */
  escapeHtml(e) {
    return Y(e);
  }
  getFilteredComments() {
    const e = this._searchQuery.trim().toLowerCase();
    let t = [];
    if (!e)
      t = [...this._comments];
    else {
      const o = e.startsWith("@") ? e.slice(1) : e, r = o.split(/\s+/).filter(Boolean), s = [];
      for (const i of this._comments) {
        let a = 0;
        const l = i.author.login.toLowerCase(), n = i.body.toLowerCase();
        if (l === o ? a += 100 : l.startsWith(o) ? a += 60 : l.includes(o) && (a += 40), n.includes(e) || n.includes(o))
          a += 35;
        else
          for (const u of r)
            n.includes(u) && (a += 10);
        if (i.replies && i.replies.length > 0)
          for (const u of i.replies) {
            const L = u.author.login.toLowerCase(), g = u.body.toLowerCase();
            if (L === o ? a += 50 : L.includes(o) && (a += 25), g.includes(e) || g.includes(o))
              a += 20;
            else
              for (const $ of r)
                g.includes($) && (a += 5);
          }
        a > 0 && s.push({ comment: i, score: a });
      }
      s.sort((i, a) => a.score - i.score), t = s.map((i) => i.comment);
    }
    return e || (t = this.sortComments(t, this._order)), t;
  }
  /**
   * Ordena comentários por data de criação (cronológico ou cronológico inverso),
   * priorizando comentários fixados pelo autor (pinned) no topo da discussão.
   */
  sortComments(e, t) {
    const o = [], r = [];
    for (const i of e)
      !!(i.isPinned || i.body.includes("<!-- sl:pinned -->") || i.body.includes("<!-- pinned -->")) ? o.push(i) : r.push(i);
    const s = r.every((i) => i.createdAt && !isNaN(Date.parse(i.createdAt)));
    return t === "newest" ? s ? r.sort((i, a) => Date.parse(a.createdAt) - Date.parse(i.createdAt)) : r.reverse() : s && r.sort((i, a) => Date.parse(i.createdAt) - Date.parse(a.createdAt)), [...o, ...r];
  }
  /**
   * Renderiza a Barra de Moderação do Proprietário do Repositório (quando enable-moderation ativo)
   */
  renderModerationBar() {
    if (!this._enableModeration || !this._isOwner())
      return "";
    const e = this.currentLang === "pt", t = this.currentLang === "es", o = e ? "Painel de Moderação KV (Proprietário)" : t ? "Panel de Moderación KV (Propietario)" : "KV Moderation Bar (Repo Owner)", r = e ? "Atualizar lista de moderação" : "Refresh moderation list", s = e ? "Recolher painel de moderação" : "Collapse moderation panel", i = e ? "Expandir painel de moderação" : "Expand moderation panel", a = this._moderatedUsers.filter((b) => b.action === "ban"), l = this._moderatedUsers.filter((b) => b.action === "restrict_media"), n = this._expandedModCategory === "ban", u = this._expandedModCategory === "media", L = `sl-mod-pill ${a.length > 0 ? "sl-mod-pill-ban-active" : "sl-mod-pill-neutral"} ${n ? "sl-mod-pill-open" : ""}`, g = `sl-mod-pill ${l.length > 0 ? "sl-mod-pill-media-active" : "sl-mod-pill-neutral"} ${u ? "sl-mod-pill-open" : ""}`, $ = e ? "Banidos" : t ? "Bloqueados" : "Banned", x = e ? "Sem Mídia" : t ? "Sin Medios" : "No Media";
    let E = "";
    if (this._expandedModCategory !== null) {
      const b = this._expandedModCategory === "ban" ? a : l, A = this._expandedModCategory === "ban", R = A ? e ? "Nenhum usuário banido. Para restringir alguém, use o menu ••• no comentário dele." : t ? "Ningún usuario bloqueado. Para restringir a alguien, usa el menú ••• en su comentario." : "No banned users. To restrict someone, use the ••• menu on their comment." : e ? "Nenhum usuário com mídia restrita. Para restringir mídia, use o menu ••• no comentário dele." : t ? "Ningún usuario sin medios. Para restringir medios, usa el menú ••• en su comentario." : "No media-restricted users. To restrict media, use the ••• menu on their comment.";
      b.length === 0 ? E = `
          <div class="sl-mod-drawer">
            <span class="sl-mod-empty-text">${R}</span>
          </div>
        ` : E = `
          <div class="sl-mod-drawer">
            ${b.map((D) => {
        const K = A ? "sl-mod-chip-ban" : "sl-mod-chip-media", M = A ? $ : x, j = e ? `Remover moderação de @${D.username}` : `Remove moderation for @${D.username}`;
        return `
              <div class="sl-mod-chip ${K}">
                <span class="sl-mod-chip-user" title="@${this.escapeHtml(D.username)}">@${this.escapeHtml(D.username)}</span>
                <span class="sl-mod-chip-action">${M}</span>
                <button type="button" class="sl-mod-chip-remove" data-user="${this.escapeHtml(
          D.username
        )}" title="${j}" aria-label="${j}">✕</button>
              </div>
            `;
      }).join("")}
          </div>
        `;
    }
    const w = this._isModerationCollapsed ? "" : `
        <div class="sl-mod-subcard">
          <div class="sl-mod-pills" role="tablist">
            <button type="button" class="${L}" id="sl-mod-pill-ban" aria-expanded="${n}">
              <span>🚫 ${$} (${a.length})</span>
              <span class="sl-mod-pill-arrow">${n ? "▲" : "▼"}</span>
            </button>
            <button type="button" class="${g}" id="sl-mod-pill-media" aria-expanded="${u}">
              <span>🔇 ${x} (${l.length})</span>
              <span class="sl-mod-pill-arrow">${u ? "▲" : "▼"}</span>
            </button>
          </div>
          ${E}
        </div>
      `;
    return `
      <div class="sl-moderation-bar ${this._isModerationCollapsed ? "sl-mod-bar-collapsed" : ""}" role="region" aria-label="${o}">
        <div class="sl-mod-bar-header">
          <div class="sl-mod-bar-title">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
              <path d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.5 8.69V3a.75.75 0 00-1.5 0v5.69L4.28 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM8 0a8 8 0 100 16A8 8 0 008 0z" />
            </svg>
            <span>🛡️ ${o}</span>
          </div>
          <div class="sl-mod-bar-actions">
            <button type="button" class="sl-mod-refresh-btn" id="sl-mod-refresh" title="${r}" ${this._isModerationLoading ? "disabled" : ""}>
              ${this._isModerationLoading ? "⌛" : "🔄"}
            </button>
            <button type="button" class="sl-mod-toggle-btn" id="sl-mod-toggle-collapse" aria-expanded="${!this._isModerationCollapsed}" title="${this._isModerationCollapsed ? i : s}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sl-mod-chevron ${this._isModerationCollapsed ? "" : "sl-mod-chevron-open"}">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
        </div>
        ${w}
      </div>
    `;
  }
  /**
   * Renderiza a Barra de Ferramentas / Buscador e Ordenação acima da Lista de Comentários
   */
  renderCommentsToolbar() {
    if (this._comments.length === 0 && !this._searchQuery || this._hideSearch && this._hideSorting && !this._searchQuery)
      return "";
    const e = this.currentLang === "pt", t = this._comments.length, o = this.getFilteredComments().length, r = this._searchQuery.trim().length > 0;
    let s = "";
    r ? s = e ? `${o} de ${t} encontrados` : `${o} of ${t} found` : s = `${t} ${e ? t === 1 ? "comentário" : "comentários" : t === 1 ? "comment" : "comments"}`;
    const i = this._order === "newest" ? e ? "Mais recentes" : "Newest first" : e ? "Mais antigos" : "Oldest first", a = this._order === "newest" ? e ? "Ordenado por mais recentes. Clique para mais antigos." : "Sorted by newest. Click for oldest." : e ? "Ordenado por mais antigos. Clique para mais recentes." : "Sorted by oldest. Click for newest.", l = this._hideSearch ? "" : `
        <div class="sl-search-wrapper" part="search-wrapper">
          <svg class="sl-search-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <input
            type="text"
            id="sl-search-input"
            class="sl-search-input"
            part="search-input"
            placeholder="${e ? "Buscar comentários ou @autor..." : "Search comments or @user..."}"
            value="${this.escapeHtml(this._searchQuery)}"
            autocomplete="off"
            spellcheck="false"
            aria-label="${e ? "Buscar comentários ou autor" : "Search comments or author"}"
          />
          ${this._searchQuery ? `<button type="button" class="sl-search-clear-btn" id="sl-search-clear" part="search-clear-btn" title="${e ? "Limpar busca (Esc)" : "Clear search (Esc)"}">✕</button>` : `<kbd class="sl-search-kbd" title="${e ? "Pressione / para buscar" : "Press / to search"}">/</kbd>`}
        </div>
      `, n = this._hideSorting ? "" : `
        <button type="button" class="sl-sort-btn" id="btn-sort-toggle" part="sort-btn" title="${a}" aria-label="${a}">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m3 16 4 4 4-4"/>
            <path d="M7 20V4"/>
            <path d="m21 8-4-4-4 4"/>
            <path d="M17 4v16"/>
          </svg>
          <span>${i}</span>
        </button>
      `;
    return `
      <div class="sl-toolbar" part="toolbar">
        ${l}
        <div class="sl-toolbar-actions" part="toolbar-actions">
          <div class="sl-toolbar-count" part="toolbar-count">
            <span>${s}</span>
          </div>
          ${n}
        </div>
      </div>
    `;
  }
  /**
   * Renderiza a Lista Completa com Threads, Filtros de Busca e Paginação
   */
  renderCommentsList() {
    const e = this._searchQuery.trim().length > 0, t = this.getFilteredComments();
    if (t.length === 0) {
      const u = this.currentLang === "pt", L = this.escapeHtml(this._searchQuery), g = e ? u ? `Nenhum comentário encontrado para "${L}".` : `No comments found for "${L}".` : u ? "Nenhum comentário por aqui ainda. Seja o primeiro a semear uma reflexão!" : "No comments here yet. Be the first to scatter an idea!";
      return `
        ${e ? `
          <div class="sl-search-banner" part="search-banner">
            <span>🔍 ${u ? "0 comentários encontrados" : "0 comments found"}</span>
            <button type="button" class="sl-search-banner-clear" part="search-banner-clear">${u ? "Limpar busca" : "Clear search"}</button>
          </div>
        ` : ""}
        <div class="sl-empty" part="empty">
          <span class="sl-empty-icon">${e ? "🔍" : "🍃"}</span>
          <p>${g}</p>
        </div>
      `;
    }
    const o = t.length, r = Math.max(1, Math.ceil(o / this._pageSize));
    this._currentPage > r && (this._currentPage = r);
    const s = (this._currentPage - 1) * this._pageSize, i = s + this._pageSize, a = t.slice(s, i);
    let l = "";
    if (e) {
      const u = this.currentLang === "pt";
      l = `
        <div class="sl-search-banner" part="search-banner">
          <span>🔍 ${u ? `${o} comentário(s) para` : `${o} comment(s) for`} "<strong>${this.escapeHtml(this._searchQuery)}</strong>"</span>
          <button type="button" class="sl-search-banner-clear" part="search-banner-clear">${u ? "Limpar busca" : "Clear search"}</button>
        </div>
      `;
    }
    let n = "";
    if (o > this._pageSize) {
      const u = this.currentLang === "pt", L = u ? "‹ Anterior" : "‹ Previous", g = u ? "Próxima ›" : "Next ›", $ = u ? `Página ${this._currentPage} de ${r} • ${o} comentários` : `Page ${this._currentPage} of ${r} • ${o} comments`;
      let x = "";
      for (let E = 1; E <= r; E++) {
        const w = E === this._currentPage;
        x += `
          <button class="sl-page-btn ${w ? "sl-page-active" : ""}" data-page="${E}" part="page-btn" ${w ? 'aria-current="page"' : ""}>
            ${E}
          </button>
        `;
      }
      n = `
        <nav class="sl-pagination" part="pagination" aria-label="${u ? "Paginação de comentários" : "Comments pagination"}">
          <div class="sl-pagination-controls">
            <button class="sl-page-btn sl-page-nav-btn btn-prev-page" part="page-btn-prev" ${this._currentPage <= 1 ? "disabled" : ""}>
              ${L}
            </button>
            ${x}
            <button class="sl-page-btn sl-page-nav-btn btn-next-page" part="page-btn-next" ${this._currentPage >= r ? "disabled" : ""}>
              ${g}
            </button>
          </div>
          <span class="sl-pagination-info" part="pagination-info">${$}</span>
        </nav>
      `;
    }
    return `
      <div class="sl-list" part="list">
        ${l}
        ${a.map((u) => this.renderCommentCard(u)).join("")}
        ${n}
      </div>
    `;
  }
  /**
   * Renderiza um Card de Comentário Individual
   */
  renderCommentCard(e, t = !1, o) {
    var ve, xe, te, oe, se, re, ye;
    const r = this.escapeHtml(String(e.id)), s = this._repo ? this._repo.split("/")[0].toLowerCase() : "", a = e.author.isAuthor || s && e.author.login.toLowerCase() === s ? `<span class="sl-author-badge" part="author-badge">${this.currentLang === "pt" ? "Autor" : "Author"}</span>` : "", l = !!(this._currentUser && s && this._currentUser.login.toLowerCase() === s), n = !t && !!(e.isPinned || e.body.includes("<!-- sl:pinned -->") || e.body.includes("<!-- pinned -->")), u = n ? l ? `<button type="button" class="sl-pinned-badge sl-pinned-badge-clickable" data-comment-id="${r}" part="pinned-badge" title="${this.currentLang === "pt" ? "Clique para desafixar do topo" : "Click to unpin from top"}"><span>📌</span><span>${this.currentLang === "pt" ? "Fixado pelo autor" : "Pinned by author"}</span></button>` : `<span class="sl-pinned-badge" part="pinned-badge" title="${this.currentLang === "pt" ? "Comentário fixado no topo pelo autor" : "Comment pinned to top by author"}"><span>📌</span><span>${this.currentLang === "pt" ? "Fixado pelo autor" : "Pinned by author"}</span></span>` : "", L = !!(this._currentUser && ((ve = e.author) != null && ve.login) && this._currentUser.login.toLowerCase() === e.author.login.toLowerCase()), g = L, $ = L || l, x = this._speakingId === e.id, E = this._replyingToId === e.id, w = this._editingId === e.id, b = this._openMenuId === e.id, A = x ? this.currentLang === "pt" ? "⏸️ Pausar" : "⏸️ Pause" : this.currentLang === "pt" ? "🔊 Ouvir" : "🔊 Listen", R = this.currentLang === "pt" ? "Responder" : "Reply", H = this.getVisitorLang(), D = e.originalLang || "pt", K = D !== H, M = this.getLanguageName(D, H), I = (e.isShowingTranslation && e.translatedBody ? e.translatedBody : e.body).replace(/<!--\s*sl:pinned\s*-->\r?\n?/g, "").replace(/<!--\s*pinned\s*-->\r?\n?/g, ""), F = this.formatDate(e.createdAt), Z = this.escapeHtml(String(o || e.id)), O = this.escapeHtml(((xe = e.author) == null ? void 0 : xe.login) || "ghost"), Q = this.escapeHtml(
      ee((te = e.author) == null ? void 0 : te.url, "https://github.com")
    ), he = this.escapeHtml(
      ee(
        (oe = e.author) == null ? void 0 : oe.avatarUrl,
        "https://avatars.githubusercontent.com/u/10137?v=4"
      )
    ), ke = this.escapeHtml(e.createdAt || ""), Ee = this.escapeHtml(F.full), $e = this.escapeHtml(F.relative), Le = !!((se = e.reactions) != null && se.find((z) => z.content === "👍" && z.viewerHasReacted)), Ce = this.currentLang === "pt" ? "Gostei" : "Like", Se = Le ? this.currentLang === "pt" ? "Remover curtida" : "Remove like" : this.currentLang === "pt" ? "Curtir" : "Like", fe = (e.reactions || []).filter((z) => z.count > 0);
    return `
      <article class="sl-card ${t ? "sl-card-reply" : ""} ${n ? "sl-card-pinned" : ""} ${b ? "sl-card-menu-open" : ""}" id="comment-${r}" part="card">
        <!-- Cabeçalho do Card (Avatar ancorado no topo!) -->
        <div class="sl-card-header">
          <div class="sl-author-info">
            <a href="${Q}" target="_blank" rel="noopener noreferrer">
              <img class="sl-avatar" src="${he}" alt="${O}" part="avatar" />
            </a>
            <div class="sl-author-top-row">
              <a class="sl-author-name" href="${Q}" target="_blank" rel="noopener noreferrer" part="author-name">
                ${O}
              </a>
              ${a}
              ${u}
              <time class="sl-date" part="date" datetime="${ke}" title="${Ee}">${$e}</time>
              ${e.isEdited ? `<span class="sl-edited-badge">(${this.currentLang === "pt" ? "editado" : "edited"})</span>` : ""}
            </div>
          </div>

          <!-- Menu de Contexto In-Place (•••) -->
          <div class="sl-menu-wrapper">
            <button class="sl-menu-btn" data-menu-id="${r}" aria-label="${this.currentLang === "pt" ? "Opções do comentário" : "Comment options"}">
              •••
            </button>
            ${b ? `
              <div class="sl-dropdown-menu" part="dropdown-menu">
                ${l && !t ? `
                  <button class="sl-dropdown-item btn-toggle-pin" data-comment-id="${r}">
                    <span>📌</span>
                    <span>${n ? this.currentLang === "pt" ? "Desafixar do topo" : "Unpin from top" : this.currentLang === "pt" ? "Fixar no topo" : "Pin to top"}</span>
                  </button>
                ` : ""}
                ${g ? `
                  <button class="sl-dropdown-item btn-edit" data-comment-id="${r}">
                    <span>✏️</span>
                    <span>${this.currentLang === "pt" ? "Editar" : "Edit"}</span>
                  </button>
                ` : ""}
                <button class="sl-dropdown-item btn-copy-link" data-comment-id="${r}">
                  <span>🔗</span>
                  <span>${this.currentLang === "pt" ? "Copiar link" : "Copy link"}</span>
                </button>
                ${$ ? `
                  <button class="sl-dropdown-item sl-dropdown-danger btn-delete" data-comment-id="${r}">
                    <span>🗑️</span>
                    <span>${this.currentLang === "pt" ? "Excluir" : "Delete"}</span>
                  </button>
                ` : ""}
                ${this._enableModeration && l && ((re = e.author) != null && re.login) && ((ye = this._currentUser) != null && ye.login) && e.author.login.toLowerCase() !== this._currentUser.login.toLowerCase() ? `
                  <button class="sl-dropdown-item btn-mod-restrict-media" data-user="${this.escapeHtml(e.author.login)}">
                    <span>🚫</span>
                    <span>${this.currentLang === "pt" ? "Restringir Mídia" : "Restrict Media"}</span>
                  </button>
                  <button class="sl-dropdown-item sl-danger btn-mod-ban" data-user="${this.escapeHtml(e.author.login)}">
                    <span>🛑</span>
                    <span>${this.currentLang === "pt" ? "Banir Usuário" : "Ban User"}</span>
                  </button>
                ` : ""}
              </div>
            ` : ""}
          </div>
        </div>

        <!-- Corpo do Comentário ou Editor In-Place -->
        ${w ? `
          <div class="sl-edit-mode">
            <textarea class="sl-textarea" id="edit-textarea-${r}">${this.escapeHtml(e.body.replace(/<!--\s*sl:pinned\s*-->\r?\n?/g, "").replace(/<!--\s*pinned\s*-->\r?\n?/g, ""))}</textarea>
            <div class="sl-edit-actions">
              <button class="sl-btn sl-btn-secondary btn-cancel-edit" data-comment-id="${r}">
                ${this._lang === "pt" ? "Cancelar" : "Cancel"}
              </button>
              <button class="sl-btn sl-btn-primary btn-save-edit" data-comment-id="${r}">
                ${this._lang === "pt" ? "Salvar" : "Save"}
              </button>
            </div>
          </div>
        ` : `
          <div class="sl-card-body" part="card-body">
            ${e.isShowingTranslation ? this.parseMarkdown(I) : e.bodyHtml ? qe(e.bodyHtml, V) : this.parseMarkdown(I)}
          </div>
        `}

        <!-- Rodapé do Card: Reações estilo LinkedIn, Responder e Ações da Direita -->
        <div class="sl-card-footer">
          <div class="sl-actions-left">
            ${this._hideReactions ? "" : `
            <!-- Gatilho de Reação Universal (Gostei / Like) -->
            <div class="sl-reaction-container" data-comment-id="${r}">
              <button type="button" class="sl-reaction-trigger-btn" data-comment-id="${r}" data-emoji="👍" part="reaction-trigger-btn" title="${Se}">
                <span>👍</span>
                <span>${Ce}</span>
              </button>

              <!-- Popover Flutuante com 6 Emojis Animados -->
              <div class="sl-reaction-popover" role="toolbar" aria-label="Reações">
                ${Ke.map((z) => {
      var m;
      const J = this.currentLang === "pt" ? z.namePt : z.nameEn;
      return `
                    <button type="button" class="sl-reaction-picker-item ${!!((m = e.reactions) != null && m.find((_) => _.content === z.symbol && _.viewerHasReacted)) ? "sl-reacted" : ""}" data-comment-id="${r}" data-emoji="${z.symbol}" data-tooltip="${J}" title="${J}" aria-label="${J}">
                      ${z.symbol}
                    </button>
                  `;
    }).join("")}
              </div>
            </div>

            <!-- Resumo / Badges de Reações Recebidas -->
            ${fe.length > 0 ? `
              <div class="sl-reactions-summary">
                ${fe.map(
      (z) => `
                  <button type="button" class="sl-reaction-badge ${z.viewerHasReacted ? "sl-reacted" : ""}" data-comment-id="${r}" data-emoji="${z.content}" title="${z.viewerHasReacted ? this.currentLang === "pt" ? "Remover sua reação" : "Remove your reaction" : this.currentLang === "pt" ? "Reagir com " + z.content : "React with " + z.content}">
                    <span>${z.content}</span>
                    <span>${z.count}</span>
                  </button>
                `
    ).join("")}
              </div>
            ` : ""}
            `}

            <button class="sl-reply-btn" data-reply-to="${r}" data-parent-id="${Z}" part="reply-btn">
              <span>↩️</span>
              <span>${R}</span>
            </button>
          </div>

          <div class="sl-actions-right">
            ${K ? `
              <button class="sl-translate-btn btn-toggle-translate ${e.isShowingTranslation ? "sl-translated" : ""}" data-comment-id="${r}" part="translate-btn" title="${e.isShowingTranslation ? this.currentLang === "pt" ? "Ver original" : "See original" : this.currentLang === "pt" ? "Traduzir comentário" : "Translate comment"}">
                <span>${this._isTranslatingId === e.id ? "⏳" : e.isShowingTranslation ? "✨" : "🌐"}</span>
                <span>${this._isTranslatingId === e.id ? this.currentLang === "pt" ? "Traduzindo..." : "Translating..." : e.isShowingTranslation ? this.currentLang === "pt" ? `Traduzido do ${M} • Ver original` : `Translated from ${M} • See original` : this.currentLang === "pt" ? `Publicado em ${M} • Traduzir` : `Published in ${M} • Translate`}</span>
              </button>
            ` : ""}

            <button class="sl-audio-btn ${x ? "sl-audio-playing" : ""}" data-speak-id="${r}" data-text="${encodeURIComponent(I)}" data-lang="${e.isShowingTranslation ? H : D}" part="audio-btn">
              <span>${A}</span>
            </button>
          </div>
        </div>

        <!-- Formulário de Resposta Aninhada Inline -->
        ${E ? `
          <div class="sl-inline-composer">
            <textarea id="reply-textarea-${r}" placeholder="${this.currentLang === "pt" ? `Respondendo para @${O}...` : `Replying to @${O}...`}">${this.escapeHtml(this._replyText)}</textarea>
            <div class="sl-inline-footer">
              <button class="sl-btn sl-btn-secondary btn-cancel-reply" data-comment-id="${r}">
                ${this.currentLang === "pt" ? "Cancelar" : "Cancel"}
              </button>
              <button class="sl-btn sl-btn-primary btn-send-reply" data-comment-id="${r}" data-parent-id="${Z}">
                ${this.currentLang === "pt" ? "Responder" : "Reply"}
              </button>
            </div>
          </div>
        ` : ""}

        <!-- Respostas Aninhadas (Threads Estilo LinkedIn com Linha Guia) -->
        ${!t && e.replies && e.replies.length > 0 ? (() => {
      const z = e.replies.length, J = this._expandedThreads.has(e.id), c = J || z <= 2 ? e.replies : e.replies.slice(0, 2), m = z - 2;
      return `
                  <div class="sl-thread">
                    ${c.map((_) => this.renderCommentCard(_, !0, e.id)).join("")}
                    ${z > 2 ? `
                      <button class="sl-thread-toggle-btn" data-thread-id="${r}" part="thread-toggle-btn">
                        <span>${J ? "▴" : "💬"}</span>
                        <span>${J ? this.currentLang === "pt" ? "Recolher respostas" : "Collapse replies" : this.currentLang === "pt" ? `Ver mais ${m} resposta${m > 1 ? "s" : ""} ▾` : `View ${m} more repl${m > 1 ? "ies" : "y"} ▾`}</span>
                      </button>
                    ` : ""}
                  </div>
                `;
    })() : ""}
      </article>
    `;
  }
  /**
   * Vinculação de Eventos Interativos do Shadow DOM
   */
  attachEvents() {
    if (!this.shadowRoot) return;
    const e = this.shadowRoot.getElementById("tab-write"), t = this.shadowRoot.getElementById("tab-preview"), o = this.shadowRoot.getElementById("composer-textarea");
    if (o) {
      const c = () => {
        this._savedComposerSelection = {
          start: o.selectionStart ?? 0,
          end: o.selectionEnd ?? 0
        };
      };
      o.addEventListener("input", () => {
        this._composerText = o.value, c(), o.style.height = "auto", o.style.height = `${o.scrollHeight}px`;
      }), o.addEventListener("click", c), o.addEventListener("keyup", c), o.addEventListener("select", c);
    }
    e && e.addEventListener("click", () => {
      this._activeTab = "write", this.render();
    }), t && t.addEventListener("click", () => {
      o && (this._composerText = o.value), this._activeTab = "preview", this.render();
    });
    const r = this.shadowRoot.getElementById("btn-sort-toggle");
    r && r.addEventListener("click", () => {
      this._order = this._order === "oldest" ? "newest" : "oldest", this._currentPage = 1, this.render();
    });
    const s = this.shadowRoot.getElementById("btn-code-toggle");
    s && s.addEventListener("click", (c) => {
      var _;
      c.stopPropagation();
      const m = (_ = this.shadowRoot) == null ? void 0 : _.getElementById("composer-textarea");
      if (m) {
        const p = m.selectionStart ?? this._composerText.length, v = m.selectionEnd ?? this._composerText.length;
        if (this._savedComposerSelection = { start: p, end: v }, v > p && m.value.substring(p, v).trim().length > 0) {
          this.insertCodeBlock("typescript");
          return;
        }
      }
      this._isCodePickerOpen = !this._isCodePickerOpen, this.render();
    }), this.shadowRoot.querySelectorAll(".sl-code-lang-btn").forEach((c) => {
      c.addEventListener("click", (m) => {
        m.stopPropagation();
        const _ = c.getAttribute("data-lang") || "typescript";
        this.insertCodeBlock(_);
      });
    });
    const a = this.shadowRoot.getElementById("btn-font-toggle");
    a && a.addEventListener("click", () => {
      this._fontMode = this._fontMode === "default" ? "monospace" : "default", this.render();
    });
    const l = this.shadowRoot.getElementById("btn-emoji-toggle");
    l && l.addEventListener("click", (c) => {
      c.stopPropagation(), this._isEmojiPickerOpen = !this._isEmojiPickerOpen, this.render();
    });
    const n = this.shadowRoot.getElementById("emoji-scroll-container"), u = this.shadowRoot.getElementById("btn-emoji-scroll-up"), L = this.shadowRoot.getElementById("btn-emoji-scroll-down"), g = this.shadowRoot.getElementById("btn-emoji-close");
    u && n && u.addEventListener("click", (c) => {
      c.stopPropagation(), n.scrollBy({ top: -90, behavior: "smooth" });
    }), L && n && L.addEventListener("click", (c) => {
      c.stopPropagation(), n.scrollBy({ top: 90, behavior: "smooth" });
    }), g && g.addEventListener("click", (c) => {
      c.stopPropagation(), this._isEmojiPickerOpen = !1, this.render();
    });
    const $ = this.shadowRoot.getElementById("btn-skin-tone-toggle");
    $ && $.addEventListener("click", (c) => {
      c.stopPropagation(), this._isSkinTonePanelOpen = !this._isSkinTonePanelOpen, this._activeTonePickerEmoji = null, this.render();
    }), this.shadowRoot.querySelectorAll(".sl-tone-btn").forEach((c) => {
      c.addEventListener("click", (m) => {
        m.stopPropagation();
        const _ = c.dataset.toneMod || "default", p = _ === "default" ? "default" : _;
        this.saveSkinTonePreference(p);
        const v = this._activeTonePickerEmoji;
        if (this._isSkinTonePanelOpen = !1, this._activeTonePickerEmoji = null, v) {
          const C = pe(v, p === "default" ? "" : p);
          this.insertTextAtCursor(C);
        } else
          this.render();
      });
    }), this.shadowRoot.querySelectorAll(".sl-emoji-item").forEach((c) => {
      c.addEventListener("click", (m) => {
        m.stopPropagation();
        const _ = c.dataset.toneable === "true", p = c.dataset.baseEmoji, v = c.dataset.emoji;
        if (_ && p && this._selectedSkinTone === null) {
          this._activeTonePickerEmoji = p, this._isSkinTonePanelOpen = !0, this.render();
          return;
        }
        v && this.insertTextAtCursor(v);
      });
    });
    const w = this.shadowRoot.getElementById("btn-insert-gif");
    w && w.addEventListener("click", (c) => {
      c.stopPropagation(), this._isEmojiPickerOpen = !1, this._isMediaModalOpen = !0, this._isManagingRecentGifs = !1, this._isConfirmingClearGifs = !1, this._mediaModalUrl = "", this._mediaModalAlt = "", this._mediaModalError = null, this._mediaModalSuccess = null, this.render();
    });
    const b = this.shadowRoot.getElementById("btn-insert-image");
    if (b && b.addEventListener("click", (c) => {
      c.stopPropagation(), this._isEmojiPickerOpen = !1, this._isImageModalOpen = !0, this._isManagingRecentImages = !1, this._isConfirmingClearImages = !1, this._imageModalUrl = "", this._imageModalAlt = "", this._imageModalError = null, this._imageModalSuccess = null, this.render();
    }), this._isMediaModalOpen) {
      const c = this.shadowRoot.getElementById("media-modal-backdrop"), m = this.shadowRoot.getElementById("btn-close-media-modal"), _ = this.shadowRoot.getElementById("btn-cancel-media-modal"), p = this.shadowRoot.getElementById("btn-confirm-media-modal"), v = this.shadowRoot.getElementById("media-url-input"), C = this.shadowRoot.getElementById("media-alt-input"), k = this.shadowRoot.getElementById("media-url-preview-card"), U = this.shadowRoot.getElementById("media-url-preview-img"), S = this.shadowRoot.getElementById("media-modal-error-box"), B = this.shadowRoot.getElementById("media-modal-error-text"), N = this.currentLang === "pt", q = (y) => {
        this._mediaModalUrl = y;
        const T = y.trim();
        if (T.length > 0) {
          const P = V(T);
          P.safe ? (this._mediaModalError = null, S && (S.style.display = "none"), k && (k.style.display = "flex"), U && (U.style.display = "block", U.src = T)) : (this._mediaModalError = P.reason || (N ? "Link inválido." : "Invalid link."), k && (k.style.display = "none"), B && (B.textContent = this._mediaModalError), S && (S.style.display = "flex"));
        } else
          this._mediaModalError = null, k && (k.style.display = "none"), S && (S.style.display = "none");
      }, W = () => {
        this._isMediaModalOpen = !1, this._isManagingRecentGifs = !1, this._isConfirmingClearGifs = !1, this._mediaModalUrl = "", this._mediaModalAlt = "", this._mediaModalError = null, this._mediaModalSuccess = null, this.render();
      };
      m && m.addEventListener("click", W), _ && _.addEventListener("click", W), c && c.addEventListener("click", (y) => {
        y.target === c && W();
      }), v && (v.addEventListener("keydown", (y) => {
        y.stopPropagation();
      }), v.addEventListener("input", () => {
        q(v.value);
      }), v.addEventListener("paste", () => {
        setTimeout(() => q(v.value), 0);
      })), C && (C.addEventListener("keydown", (y) => {
        y.stopPropagation();
      }), C.addEventListener("input", () => {
        this._mediaModalAlt = C.value;
      }));
      const X = this.shadowRoot.getElementById("btn-save-gif-collection");
      X && X.addEventListener("click", (y) => {
        y.stopPropagation();
        const T = (v ? v.value : this._mediaModalUrl).trim(), P = (C ? C.value : this._mediaModalAlt).trim() || "GIF";
        if (!T) {
          this._mediaModalError = N ? "Por favor, insira a URL do GIF antes de salvar." : "Please enter a GIF URL before saving.", B && (B.textContent = this._mediaModalError), S && (S.style.display = "flex");
          return;
        }
        const G = V(T);
        if (!G.safe) {
          this._mediaModalError = G.reason || (N ? "URL inválida ou não segura." : "Invalid or unsafe URL."), B && (B.textContent = this._mediaModalError), S && (S.style.display = "flex");
          return;
        }
        Re(T, P), this._mediaModalUrl = "", this._mediaModalAlt = "", this._mediaModalError = null, this._mediaModalSuccess = N ? "GIF salvo na sua coleção!" : "GIF saved to collection!", this.render(), setTimeout(() => {
          this._isMediaModalOpen && this._mediaModalSuccess && (this._mediaModalSuccess = null, this.render());
        }, 2500);
      }), this.shadowRoot.querySelectorAll(".sl-recent-gif-item").forEach((y) => {
        let T = null, P = !1;
        y.addEventListener("touchstart", () => {
          P = !1, T = setTimeout(() => {
            if (!P) {
              if (this._isManagingRecentGifs = !0, "vibrate" in navigator)
                try {
                  navigator.vibrate(50);
                } catch {
                }
              this.render();
            }
          }, 450);
        }, { passive: !0 }), y.addEventListener("touchmove", () => {
          P = !0, T && clearTimeout(T);
        }, { passive: !0 }), y.addEventListener("touchend", () => {
          T && clearTimeout(T);
        }), y.addEventListener("click", () => {
          if (this._isManagingRecentGifs)
            return;
          const G = y.getAttribute("data-url") || "", ce = y.getAttribute("data-alt") || "";
          v && (v.value = G), C && (C.value = ce), this._mediaModalAlt = ce, q(G);
        });
      });
      const ae = this.shadowRoot.getElementById("btn-manage-recent-gifs");
      ae && ae.addEventListener("click", (y) => {
        y.stopPropagation(), this._isManagingRecentGifs = !this._isManagingRecentGifs, this.render();
      }), this.shadowRoot.querySelectorAll(".sl-btn-delete-recent-gif").forEach((y) => {
        y.addEventListener("click", (T) => {
          T.stopPropagation();
          const P = y.getAttribute("data-url") || "";
          P && (Ze(P), ge().length === 0 && (this._isManagingRecentGifs = !1), this.render());
        });
      });
      const ie = this.shadowRoot.getElementById("btn-clear-recent-gifs");
      ie && ie.addEventListener("click", (y) => {
        y.stopPropagation(), this._isConfirmingClearGifs = !0, this.render();
      });
      const ne = this.shadowRoot.getElementById("btn-confirm-clear-gifs-yes");
      ne && ne.addEventListener("click", (y) => {
        y.stopPropagation(), Je(), this._isConfirmingClearGifs = !1, this._isManagingRecentGifs = !1, this.render();
      });
      const le = this.shadowRoot.getElementById("btn-confirm-clear-gifs-no");
      le && le.addEventListener("click", (y) => {
        y.stopPropagation(), this._isConfirmingClearGifs = !1, this.render();
      }), p && p.addEventListener("click", () => {
        const y = (v ? v.value : this._mediaModalUrl).trim(), T = (C ? C.value : this._mediaModalAlt).trim() || "GIF";
        if (!y) {
          this._mediaModalError = N ? "Por favor, insira a URL do GIF." : "Please enter a GIF URL.", B && (B.textContent = this._mediaModalError), S && (S.style.display = "flex"), k && (k.style.display = "none");
          return;
        }
        const P = V(y);
        if (!P.safe) {
          this._mediaModalError = P.reason || (N ? "URL inválida ou não segura." : "Invalid or unsafe URL."), B && (B.textContent = this._mediaModalError), S && (S.style.display = "flex"), k && (k.style.display = "none");
          return;
        }
        Re(y, T);
        const G = `![${T}](${y})`;
        this._isMediaModalOpen = !1, this._isManagingRecentGifs = !1, this._isConfirmingClearGifs = !1, this._mediaModalUrl = "", this._mediaModalAlt = "", this._mediaModalError = null, this._mediaModalSuccess = null, this.insertTextAtCursor(G);
      });
    }
    if (this._isImageModalOpen) {
      const c = this.shadowRoot.getElementById("image-modal-backdrop"), m = this.shadowRoot.getElementById("btn-close-image-modal"), _ = this.shadowRoot.getElementById("btn-cancel-image-modal"), p = this.shadowRoot.getElementById("btn-confirm-image-modal"), v = this.shadowRoot.getElementById("image-url-input"), C = this.shadowRoot.getElementById("image-alt-input"), k = this.shadowRoot.getElementById("image-url-preview-card"), U = this.shadowRoot.getElementById("image-url-preview-img"), S = this.shadowRoot.getElementById("image-modal-error-box"), B = this.shadowRoot.getElementById("image-modal-error-text"), N = this.currentLang === "pt", q = (y) => {
        this._imageModalUrl = y;
        const T = y.trim();
        if (T.length > 0) {
          const P = V(T);
          P.safe ? (this._imageModalError = null, S && (S.style.display = "none"), k && (k.style.display = "flex"), U && (U.style.display = "block", U.src = T)) : (this._imageModalError = P.reason || (N ? "Link inválido." : "Invalid link."), k && (k.style.display = "none"), B && (B.textContent = this._imageModalError), S && (S.style.display = "flex"));
        } else
          this._imageModalError = null, k && (k.style.display = "none"), S && (S.style.display = "none");
      }, W = () => {
        this._isImageModalOpen = !1, this._isManagingRecentImages = !1, this._isConfirmingClearImages = !1, this._imageModalUrl = "", this._imageModalAlt = "", this._imageModalError = null, this._imageModalSuccess = null, this.render();
      };
      m && m.addEventListener("click", W), _ && _.addEventListener("click", W), c && c.addEventListener("click", (y) => {
        y.target === c && W();
      }), v && (v.addEventListener("keydown", (y) => {
        y.stopPropagation();
      }), v.addEventListener("input", () => {
        q(v.value);
      }), v.addEventListener("paste", () => {
        setTimeout(() => q(v.value), 0);
      })), C && (C.addEventListener("keydown", (y) => {
        y.stopPropagation();
      }), C.addEventListener("input", () => {
        this._imageModalAlt = C.value;
      }));
      const X = this.shadowRoot.getElementById("btn-save-image-collection");
      X && X.addEventListener("click", (y) => {
        y.stopPropagation();
        const T = (v ? v.value : this._imageModalUrl).trim(), P = (C ? C.value : this._imageModalAlt).trim() || (N ? "Imagem" : "Image");
        if (!T) {
          this._imageModalError = N ? "Por favor, insira a URL da imagem antes de salvar." : "Please enter an image URL before saving.", B && (B.textContent = this._imageModalError), S && (S.style.display = "flex");
          return;
        }
        const G = V(T);
        if (!G.safe) {
          this._imageModalError = G.reason || (N ? "URL inválida ou não segura." : "Invalid or unsafe URL."), B && (B.textContent = this._imageModalError), S && (S.style.display = "flex");
          return;
        }
        Pe(T, P), this._imageModalUrl = "", this._imageModalAlt = "", this._imageModalError = null, this._imageModalSuccess = N ? "Imagem salva na sua coleção!" : "Image saved to collection!", this.render(), setTimeout(() => {
          this._isImageModalOpen && this._imageModalSuccess && (this._imageModalSuccess = null, this.render());
        }, 2500);
      }), this.shadowRoot.querySelectorAll(".sl-recent-image-item").forEach((y) => {
        let T = null, P = !1;
        y.addEventListener("touchstart", () => {
          P = !1, T = setTimeout(() => {
            if (!P) {
              if (this._isManagingRecentImages = !0, "vibrate" in navigator)
                try {
                  navigator.vibrate(50);
                } catch {
                }
              this.render();
            }
          }, 450);
        }, { passive: !0 }), y.addEventListener("touchmove", () => {
          P = !0, T && clearTimeout(T);
        }, { passive: !0 }), y.addEventListener("touchend", () => {
          T && clearTimeout(T);
        }), y.addEventListener("click", () => {
          if (this._isManagingRecentImages)
            return;
          const G = y.getAttribute("data-url") || "", ce = y.getAttribute("data-alt") || "";
          v && (v.value = G), C && (C.value = ce), this._imageModalAlt = ce, q(G);
        });
      });
      const ae = this.shadowRoot.getElementById("btn-manage-recent-images");
      ae && ae.addEventListener("click", (y) => {
        y.stopPropagation(), this._isManagingRecentImages = !this._isManagingRecentImages, this.render();
      }), this.shadowRoot.querySelectorAll(".sl-btn-delete-recent-image").forEach((y) => {
        y.addEventListener("click", (T) => {
          T.stopPropagation();
          const P = y.getAttribute("data-url") || "";
          P && (Ve(P), me().length === 0 && (this._isManagingRecentImages = !1), this.render());
        });
      });
      const ie = this.shadowRoot.getElementById("btn-clear-recent-images");
      ie && ie.addEventListener("click", (y) => {
        y.stopPropagation(), this._isConfirmingClearImages = !0, this.render();
      });
      const ne = this.shadowRoot.getElementById("btn-confirm-clear-images-yes");
      ne && ne.addEventListener("click", (y) => {
        y.stopPropagation(), Xe(), this._isConfirmingClearImages = !1, this._isManagingRecentImages = !1, this.render();
      });
      const le = this.shadowRoot.getElementById("btn-confirm-clear-images-no");
      le && le.addEventListener("click", (y) => {
        y.stopPropagation(), this._isConfirmingClearImages = !1, this.render();
      }), p && p.addEventListener("click", () => {
        const y = (v ? v.value : this._imageModalUrl).trim(), T = (C ? C.value : this._imageModalAlt).trim() || (N ? "Imagem" : "Image");
        if (!y) {
          this._imageModalError = N ? "Por favor, insira a URL da imagem." : "Please enter an image URL.", B && (B.textContent = this._imageModalError), S && (S.style.display = "flex"), k && (k.style.display = "none");
          return;
        }
        const P = V(y);
        if (!P.safe) {
          this._imageModalError = P.reason || (N ? "URL inválida ou não segura." : "Invalid or unsafe URL."), B && (B.textContent = this._imageModalError), S && (S.style.display = "flex"), k && (k.style.display = "none");
          return;
        }
        Pe(y, T);
        const G = `![${T}](${y})`;
        this._isImageModalOpen = !1, this._isManagingRecentImages = !1, this._isConfirmingClearImages = !1, this._imageModalUrl = "", this._imageModalAlt = "", this._imageModalError = null, this._imageModalSuccess = null, this.insertTextAtCursor(G);
      });
    }
    const A = this.shadowRoot.getElementById("btn-login-submit");
    A && A.addEventListener("click", () => {
      this.loginWithGitHub();
    });
    const R = this.shadowRoot.getElementById("btn-logout");
    R && R.addEventListener("click", () => {
      this.logout();
    });
    const H = this.shadowRoot.getElementById("btn-submit");
    H && H.addEventListener("click", async () => {
      const c = this._composerText.trim();
      if (!c) {
        alert(
          this.currentLang === "pt" ? "Por favor, escreva uma reflexão antes de publicar." : "Please write a note before posting."
        );
        return;
      }
      await this.handlePostComment(c);
    }), this.shadowRoot.querySelectorAll(".sl-reaction-trigger-btn").forEach((c) => {
      c.addEventListener("click", async (m) => {
        if (m.stopPropagation(), !this._currentUser) {
          this.loginWithGitHub();
          return;
        }
        const _ = m.currentTarget, p = _.getAttribute("data-comment-id"), v = _.getAttribute("data-emoji") || "👍";
        p && await this.handleToggleReaction(p, v);
      });
    }), this.shadowRoot.querySelectorAll(".sl-reaction-picker-item").forEach((c) => {
      c.addEventListener("click", async (m) => {
        if (m.stopPropagation(), !this._currentUser) {
          this.loginWithGitHub();
          return;
        }
        const _ = m.currentTarget, p = _.getAttribute("data-comment-id"), v = _.getAttribute("data-emoji"), C = _.closest(".sl-reaction-container");
        C == null || C.classList.remove("sl-popover-open"), p && v && await this.handleToggleReaction(p, v);
      });
    }), this.shadowRoot.querySelectorAll(".sl-reaction-badge").forEach((c) => {
      c.addEventListener("click", async (m) => {
        if (m.stopPropagation(), !this._currentUser) {
          this.loginWithGitHub();
          return;
        }
        const _ = m.currentTarget, p = _.getAttribute("data-comment-id"), v = _.getAttribute("data-emoji");
        p && v && await this.handleToggleReaction(p, v);
      });
    }), this.shadowRoot.querySelectorAll(".sl-reaction-container").forEach((c) => {
      c.addEventListener("mouseenter", () => {
        c.classList.add("sl-popover-open");
      }), c.addEventListener("mouseleave", () => {
        c.classList.remove("sl-popover-open");
      }), c.addEventListener("contextmenu", (m) => {
        m.preventDefault(), c.classList.toggle("sl-popover-open");
      });
    }), this.shadowRoot.querySelectorAll(".sl-reply-btn:not(.btn-toggle-translate)").forEach((c) => {
      c.addEventListener("click", (m) => {
        var v;
        const p = m.currentTarget.getAttribute("data-reply-to");
        if (!this._currentUser) {
          this.loginWithGitHub();
          return;
        }
        if (this._replyingToId === p)
          this._replyingToId = null, this._replyText = "";
        else {
          this._replyingToId = p;
          let C = "";
          const k = this._comments.find((U) => U.id === p);
          if (k)
            C = k.author.login;
          else
            for (const U of this._comments) {
              const S = (v = U.replies) == null ? void 0 : v.find((B) => B.id === p);
              if (S) {
                C = S.author.login;
                break;
              }
            }
          this._replyText = C ? `@${C} ` : "";
        }
        this.render();
      });
    }), this.shadowRoot.querySelectorAll(".sl-thread-toggle-btn").forEach((c) => {
      c.addEventListener("click", (m) => {
        const p = m.currentTarget.getAttribute("data-thread-id");
        p && (this._expandedThreads.has(p) ? this._expandedThreads.delete(p) : this._expandedThreads.add(p), this.render());
      });
    }), this.shadowRoot.querySelectorAll(".btn-send-reply").forEach((c) => {
      c.addEventListener("click", async (m) => {
        var U;
        const _ = m.currentTarget, p = _.getAttribute("data-comment-id"), v = _.getAttribute("data-parent-id") || p, C = (U = this.shadowRoot) == null ? void 0 : U.getElementById(`reply-textarea-${p}`);
        if (!C) return;
        const k = C.value.trim();
        !k || !v || await this.handlePostReply(v, k);
      });
    }), this.shadowRoot.querySelectorAll(".btn-cancel-reply").forEach((c) => {
      c.addEventListener("click", () => {
        this._replyingToId = null, this._replyText = "", this.render();
      });
    }), this.shadowRoot.querySelectorAll(".btn-toggle-translate").forEach((c) => {
      c.addEventListener("click", (m) => {
        const p = m.currentTarget.getAttribute("data-comment-id");
        p && this.toggleTranslate(p);
      });
    }), this.shadowRoot.querySelectorAll(".sl-audio-btn").forEach((c) => {
      c.addEventListener("click", (m) => {
        const _ = m.currentTarget, p = _.getAttribute("data-speak-id"), v = _.getAttribute("data-text"), C = _.getAttribute("data-lang") || void 0;
        if (p && v) {
          const k = decodeURIComponent(v);
          this.toggleSpeak(p, k, C);
        }
      });
    }), this.shadowRoot.querySelectorAll(".sl-menu-btn").forEach((c) => {
      c.addEventListener("click", (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-menu-id");
        this._openMenuId = this._openMenuId === p ? null : p, this.render();
      });
    }), this.shadowRoot.querySelectorAll(".btn-toggle-pin").forEach((c) => {
      c.addEventListener("click", async (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-comment-id");
        p && await this.handleTogglePin(p);
      });
    }), this.shadowRoot.querySelectorAll(".sl-pinned-badge-clickable").forEach((c) => {
      c.addEventListener("click", async (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-comment-id");
        if (!p) return;
        const v = this.currentLang === "pt" ? "Deseja realmente desafixar este comentário do topo?" : "Are you sure you want to unpin this comment from the top?";
        window.confirm(v) && await this.handleTogglePin(p);
      });
    }), this.shadowRoot.querySelectorAll(".btn-edit").forEach((c) => {
      c.addEventListener("click", (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-comment-id");
        this._editingId = p, this._openMenuId = null, this.render();
      });
    }), this.shadowRoot.querySelectorAll(".btn-save-edit").forEach((c) => {
      c.addEventListener("click", async (m) => {
        var k;
        const p = m.currentTarget.getAttribute("data-comment-id"), v = (k = this.shadowRoot) == null ? void 0 : k.getElementById(`edit-textarea-${p}`);
        if (!v || !p) return;
        const C = v.value.trim();
        C && await this.handleSaveEdit(p, C);
      });
    }), this.shadowRoot.querySelectorAll(".btn-cancel-edit").forEach((c) => {
      c.addEventListener("click", () => {
        this._editingId = null, this.render();
      });
    }), this.shadowRoot.querySelectorAll(".btn-delete").forEach((c) => {
      c.addEventListener("click", async (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-comment-id");
        if (!p) return;
        const v = this.currentLang === "pt" ? "Tem certeza que deseja excluir esta nota?" : "Are you sure you want to delete this note?";
        confirm(v) && await this.handleDelete(p);
      });
    }), this.shadowRoot.querySelectorAll(".btn-mod-restrict-media").forEach((c) => {
      c.addEventListener("click", async (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-user");
        if (!p) return;
        const v = this.currentLang === "pt" ? `Deseja realmente remover a permissão de mídia de @${p}?` : this.currentLang === "es" ? `¿Deseas quitar el permiso de medios a @${p}?` : `Are you sure you want to restrict media for @${p}?`;
        confirm(v) && (this._openMenuId = null, this.render(), await this.handleSetModeration(p, "restrict_media"));
      });
    }), this.shadowRoot.querySelectorAll(".btn-mod-ban").forEach((c) => {
      c.addEventListener("click", async (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-user");
        if (!p) return;
        const v = this.currentLang === "pt" ? `Deseja realmente banir o usuário @${p} dos comentários?` : this.currentLang === "es" ? `¿Deseas bloquear al usuario @${p} de los comentarios?` : `Are you sure you want to ban @${p} from commenting?`;
        confirm(v) && (this._openMenuId = null, this.render(), await this.handleSetModeration(p, "ban"));
      });
    });
    const te = this.shadowRoot.getElementById("sl-mod-refresh");
    te && te.addEventListener("click", async (c) => {
      c.stopPropagation(), await this.loadModerationList();
    });
    const oe = this.shadowRoot.getElementById("sl-mod-toggle-collapse");
    oe && oe.addEventListener("click", (c) => {
      c.stopPropagation(), this._isModerationCollapsed = !this._isModerationCollapsed;
      try {
        localStorage.setItem("sl_mod_collapsed", String(this._isModerationCollapsed));
      } catch {
      }
      this.render();
    });
    const se = this.shadowRoot.getElementById("sl-mod-pill-ban");
    se && se.addEventListener("click", (c) => {
      c.stopPropagation(), this._expandedModCategory = this._expandedModCategory === "ban" ? null : "ban", this.render();
    });
    const re = this.shadowRoot.getElementById("sl-mod-pill-media");
    if (re && re.addEventListener("click", (c) => {
      c.stopPropagation(), this._expandedModCategory = this._expandedModCategory === "media" ? null : "media", this.render();
    }), this.shadowRoot.querySelectorAll(".sl-mod-chip-remove").forEach((c) => {
      c.addEventListener("click", async (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-user");
        p && await this.handleRemoveModeration(p);
      });
    }), this.shadowRoot.querySelectorAll(".btn-copy-link").forEach((c) => {
      c.addEventListener("click", (m) => {
        m.stopPropagation();
        const p = m.currentTarget.getAttribute("data-comment-id"), v = `${window.location.href.split("#")[0]}#comment-${p}`;
        navigator.clipboard.writeText(v).then(() => {
          alert(
            this.currentLang === "pt" ? "Link copiado para a área de transferência!" : "Link copied to clipboard!"
          );
        }), this._openMenuId = null, this.render();
      });
    }), this.shadowRoot.querySelectorAll(
      ".sl-card-body img:not(.sl-emoji-inline), .sl-preview-area img:not(.sl-emoji-inline)"
    ).forEach((c) => {
      c.addEventListener("click", (m) => {
        m.preventDefault(), m.stopPropagation();
        const _ = c.getAttribute("src") || "", p = c.getAttribute("alt") || "";
        _ && this.openLightbox(_, p);
      });
    }), this._lightboxOpen) {
      const c = this.shadowRoot.getElementById("sl-lightbox-stage"), m = this.shadowRoot.getElementById("sl-lightbox-img"), _ = this.shadowRoot.getElementById("sl-lightbox-close"), p = this.shadowRoot.getElementById("sl-lightbox-zoom-in"), v = this.shadowRoot.getElementById("sl-lightbox-zoom-out"), C = this.shadowRoot.getElementById("sl-lightbox-reset");
      _ && _.addEventListener("click", (k) => {
        k.stopPropagation(), this.closeLightbox();
      }), p && p.addEventListener("click", (k) => {
        k.stopPropagation(), this.setLightboxZoom(this._lightboxScale + 0.3);
      }), v && v.addEventListener("click", (k) => {
        k.stopPropagation(), this.setLightboxZoom(this._lightboxScale - 0.3);
      }), C && C.addEventListener("click", (k) => {
        k.stopPropagation(), this.resetLightboxTransform();
      }), c && (c.addEventListener("click", (k) => {
        k.target === c && this.closeLightbox();
      }), c.addEventListener(
        "wheel",
        (k) => {
          k.preventDefault();
          const U = k.deltaY < 0 ? 0.25 : -0.25;
          this.setLightboxZoom(this._lightboxScale + U);
        },
        { passive: !1 }
      )), m && (m.addEventListener("dblclick", (k) => {
        k.stopPropagation(), this._lightboxScale > 1.2 ? this.resetLightboxTransform() : this.setLightboxZoom(2);
      }), m.addEventListener("mousedown", (k) => {
        if (k.button !== 0) return;
        k.preventDefault(), this._isDraggingImage = !0, this._dragStartX = k.clientX, this._dragStartY = k.clientY, this._dragStartTx = this._lightboxTranslateX, this._dragStartTy = this._lightboxTranslateY, this.updateLightboxTransform(!0), this._lightboxDragController && this._lightboxDragController.abort(), this._lightboxDragController = new AbortController();
        const { signal: U } = this._lightboxDragController, S = (N) => {
          if (!this._isDraggingImage) return;
          const q = N.clientX - this._dragStartX, W = N.clientY - this._dragStartY;
          this._lightboxTranslateX = this._dragStartTx + q, this._lightboxTranslateY = this._dragStartTy + W, this.updateLightboxTransform(!0);
        }, B = () => {
          this._isDraggingImage = !1, this.updateLightboxTransform(!1), this._lightboxDragController && (this._lightboxDragController.abort(), this._lightboxDragController = null);
        };
        window.addEventListener("mousemove", S, { signal: U }), window.addEventListener("mouseup", B, { signal: U });
      }), m.addEventListener("touchstart", (k) => {
        if (k.touches.length === 1) {
          const U = k.touches[0];
          this._isDraggingImage = !0, this._dragStartX = U.clientX, this._dragStartY = U.clientY, this._dragStartTx = this._lightboxTranslateX, this._dragStartTy = this._lightboxTranslateY, this.updateLightboxTransform(!0), this._lightboxDragController && this._lightboxDragController.abort(), this._lightboxDragController = new AbortController();
          const { signal: S } = this._lightboxDragController, B = (q) => {
            if (!this._isDraggingImage || q.touches.length !== 1) return;
            const W = q.touches[0], X = W.clientX - this._dragStartX, we = W.clientY - this._dragStartY;
            this._lightboxTranslateX = this._dragStartTx + X, this._lightboxTranslateY = this._dragStartTy + we, this.updateLightboxTransform(!0);
          }, N = () => {
            this._isDraggingImage = !1, this.updateLightboxTransform(!1), this._lightboxDragController && (this._lightboxDragController.abort(), this._lightboxDragController = null);
          };
          window.addEventListener("touchmove", B, { passive: !0, signal: S }), window.addEventListener("touchend", N, { signal: S });
        }
      }, { passive: !0 }));
    }
    this.setupCodeBlocks();
  }
  /**
   * Configura blocos de código nos comentários e na área de prévia:
   * Numeração de linhas, botão Copiar com feedback visual e adaptação de blocos do GitHub Discussions.
   */
  setupCodeBlocks() {
    if (!this.shadowRoot) return;
    this.shadowRoot.querySelectorAll(
      ".sl-card-body pre, .sl-preview-area pre"
    ).forEach((g) => {
      var Z;
      if (g.closest(".sl-code-block")) return;
      const $ = g.querySelector("code") || g, x = $.textContent || "";
      if (!x.trim()) return;
      let E = "code";
      const w = g.closest('[class*="highlight-source-"]');
      if (w) {
        const O = w.className.match(/highlight-source-([a-zA-Z0-9_-]+)/);
        O && O[1] && (E = O[1]);
      } else if (g.getAttribute("lang"))
        E = g.getAttribute("lang") || "code";
      else if ($.className) {
        const O = $.className.match(/(?:language|lang)-([a-zA-Z0-9_-]+)/);
        O && O[1] && (E = O[1]);
      }
      E = Ae(E);
      const b = x.split(/\r?\n/), A = b.length > 20, R = this.currentLang === "pt", H = R ? "Copiar" : "Copy", D = R ? "Copiar código" : "Copy code", K = R ? "Rolar para cima" : "Scroll up", M = R ? "Rolar para baixo" : "Scroll down", j = A ? `${E} · ${b.length} ${R ? "linhas" : "lines"}` : E, I = document.createElement("div");
      I.className = `sl-code-block ${A ? "sl-code-block-long sl-collapsed" : ""}`, I.setAttribute("data-lang", E);
      const F = document.createElement("div");
      if (F.className = "sl-code-header", F.innerHTML = `
        <span class="sl-code-badge">${j}</span>
        <button type="button" class="sl-code-copy-btn" title="${D}" aria-label="${D}">
          <svg class="sl-copy-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
            <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path>
            <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path>
          </svg>
          <span class="sl-copy-text">${H}</span>
        </button>
      `, $.querySelector(".sl-code-line") || ($.innerHTML = b.map((O, Q) => {
        const he = O.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return `<span class="sl-code-line"><span class="sl-line-num">${Q + 1}</span><span class="sl-line-code">${he || " "}</span></span>`;
      }).join("")), (Z = g.parentNode) == null || Z.insertBefore(I, g), I.appendChild(F), I.appendChild(g), g.classList.add("sl-code-pre"), $.classList.add("sl-code-body"), A && !this._hideCodeScroll) {
        const O = document.createElement("div");
        O.className = "sl-code-scroll-controls", O.setAttribute("aria-label", R ? "Navegação do código" : "Code navigation"), O.innerHTML = `
          <button type="button" class="sl-code-scroll-btn sl-scroll-up" title="${K}" aria-label="${K}">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
              <path d="M8 3.5a.75.75 0 0 1 .53.22l4.5 4.5a.75.75 0 0 1-1.06 1.06L8 5.31 4.03 9.28a.75.75 0 0 1-1.06-1.06l4.5-4.5A.75.75 0 0 1 8 3.5Z"/>
            </svg>
          </button>
          <button type="button" class="sl-code-scroll-btn sl-scroll-down" title="${M}" aria-label="${M}">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
              <path d="M8 12.5a.75.75 0 0 1-.53-.22l-4.5-4.5a.75.75 0 0 1 1.06-1.06L8 10.69l3.97-3.97a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-.53.22Z"/>
            </svg>
          </button>
        `, I.appendChild(O);
        const Q = document.createElement("div");
        Q.className = "sl-code-expand-bar", Q.innerHTML = `
          <button type="button" class="sl-code-expand-btn" data-lines="${b.length}">
            <span>↕</span>
            <span class="sl-expand-text">${R ? `Mostrar todas as ${b.length} linhas` : `Show all ${b.length} lines`}</span>
          </button>
        `, I.appendChild(Q);
      }
    }), this.shadowRoot.querySelectorAll(".sl-code-copy-btn").forEach((g) => {
      g.addEventListener("click", async ($) => {
        $.stopPropagation();
        const x = g.closest(".sl-code-block");
        if (!x) return;
        const E = x.querySelectorAll(".sl-line-code");
        let w = "";
        if (E.length > 0)
          w = Array.from(E).map((b) => b.textContent || "").join(`
`);
        else {
          const b = x.querySelector("pre");
          w = (b == null ? void 0 : b.textContent) || "";
        }
        try {
          await navigator.clipboard.writeText(w);
          const b = g.querySelector(".sl-copy-text"), A = b ? b.textContent : "";
          g.classList.add("sl-copied"), b && (b.textContent = this.currentLang === "pt" ? "Copiado!" : "Copied!"), setTimeout(() => {
            g.classList.remove("sl-copied"), b && A && (b.textContent = A);
          }, 2e3);
        } catch {
        }
      });
    }), this.shadowRoot.querySelectorAll(".sl-code-scroll-btn").forEach((g) => {
      g.addEventListener("click", ($) => {
        $.stopPropagation();
        const x = g.closest(".sl-code-block"), E = x == null ? void 0 : x.querySelector(".sl-code-pre");
        if (!E) return;
        const w = g.classList.contains("sl-scroll-down");
        E.scrollBy({ top: w ? 160 : -160, behavior: "smooth" });
      });
    }), this.shadowRoot.querySelectorAll(".sl-code-block-long").forEach((g) => {
      const $ = g.querySelector(".sl-code-pre"), x = g.querySelector(".sl-scroll-up"), E = g.querySelector(".sl-scroll-down");
      if (!$ || !x || !E) return;
      const w = () => {
        const b = $.scrollTop <= 2, A = $.scrollTop + $.clientHeight >= $.scrollHeight - 4;
        x.classList.toggle("sl-disabled", b), E.classList.toggle("sl-disabled", A);
      };
      $.addEventListener("scroll", w, { passive: !0 }), w();
    }), this.shadowRoot.querySelectorAll(".sl-code-expand-btn").forEach((g) => {
      g.addEventListener("click", ($) => {
        $.stopPropagation();
        const x = g.closest(".sl-code-block-long");
        if (!x) return;
        const E = x.classList.contains("sl-collapsed"), w = g.getAttribute("data-lines") || "", b = g.querySelector(".sl-expand-text"), A = this.currentLang === "pt";
        E ? (x.classList.remove("sl-collapsed"), x.classList.add("sl-expanded"), b && (b.textContent = A ? "Minimizar código" : "Collapse code")) : (x.classList.remove("sl-expanded"), x.classList.add("sl-collapsed"), b && (b.textContent = A ? `Mostrar todas as ${w} linhas` : `Show all ${w} lines`), x.scrollIntoView({ behavior: "smooth", block: "nearest" }));
      });
    }), this.shadowRoot.querySelectorAll(".sl-page-btn[data-page]").forEach((g) => {
      g.addEventListener("click", ($) => {
        const E = $.currentTarget.getAttribute("data-page");
        if (!E) return;
        const w = parseInt(E, 10);
        w !== this._currentPage && (this._currentPage = w, this.render(), this.scrollListToTop());
      });
    });
    const a = this.shadowRoot.querySelector(".btn-prev-page");
    a && a.addEventListener("click", () => {
      this._currentPage > 1 && (this._currentPage--, this.render(), this.scrollListToTop());
    });
    const l = this.shadowRoot.querySelector(".btn-next-page");
    l && l.addEventListener("click", () => {
      const g = Math.ceil(this.getFilteredComments().length / this._pageSize);
      this._currentPage < g && (this._currentPage++, this.render(), this.scrollListToTop());
    });
    const n = this.shadowRoot.getElementById("sl-search-input");
    n && (n.addEventListener("input", (g) => {
      var E;
      const $ = g.target.value;
      this._searchQuery = $, this._currentPage = 1, this.render();
      const x = (E = this.shadowRoot) == null ? void 0 : E.getElementById("sl-search-input");
      if (x) {
        x.focus();
        const w = x.value.length;
        x.setSelectionRange(w, w);
      }
    }), n.addEventListener("keydown", (g) => {
      g.key === "Escape" && (this._searchQuery = "", this._currentPage = 1, this.render());
    }));
    const u = this.shadowRoot.getElementById("sl-search-clear");
    u && u.addEventListener("click", () => {
      this._searchQuery = "", this._currentPage = 1, this.render();
    });
    const L = this.shadowRoot.querySelector(".sl-search-banner-clear");
    L && L.addEventListener("click", () => {
      this._searchQuery = "", this._currentPage = 1, this.render();
    });
  }
  scrollListToTop() {
    var t;
    const e = (t = this.shadowRoot) == null ? void 0 : t.querySelector(".sl-container");
    e && e.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  /**
   * Operações de Mutação conectadas ao Broker (ou Fallback Mock)
   */
  async handlePostComment(e) {
    const t = this._currentUser || {
      login: "demo-reader",
      avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
      url: "https://github.com"
    };
    if (this._brokerClient && this._authToken)
      try {
        if (!this._discussionId && this._repositoryId && this._categoryId) {
          const r = this._title.trim() || (typeof document < "u" ? document.title.replace(/\s*[-|·].*$/, "").trim() : "") || this.getCurrentTerm(), s = typeof window < "u" ? window.location.href : "", i = s ? `Discussão para o artigo: **[${r}](${s})**

_Comentários gerenciados nativamente pelo [ScatterLeaf](https://github.com/rnt-rez/scatterleaf)._` : void 0, a = await this._brokerClient.createDiscussion(
            this._repositoryId,
            this._categoryId,
            r,
            i
          );
          this._discussionId = a.id;
        }
        if (this._discussionId) {
          const r = await this._brokerClient.addComment(
            this._discussionId,
            e,
            void 0,
            this._repo
          ), s = {
            id: r.id,
            author: {
              login: r.author.login,
              avatarUrl: ee(
                r.author.avatarUrl,
                "https://avatars.githubusercontent.com/u/10137?v=4"
              ),
              url: ee(r.author.url, "https://github.com"),
              isAuthor: !0
            },
            body: r.body,
            bodyHtml: r.bodyHTML,
            createdAt: this.currentLang === "pt" ? "agora mesmo" : "just now",
            originalLang: this.detectTextLanguage(e),
            reactions: [],
            replies: []
          };
          this._comments.unshift(s), this._currentPage = 1, this._composerText = "", this._activeTab = "write", this.render(), setTimeout(() => {
            const i = this._comments.findIndex((a) => a.id === s.id);
            if (i !== -1) {
              const [a] = this._comments.splice(i, 1);
              this._comments.push(a), this.render();
            }
          }, 5e3);
          return;
        }
      } catch (r) {
        if (console.error("Falha ao enviar comentário via broker:", r), this.isAuthError(r)) {
          this.handleExpiredSession(!1);
          return;
        }
        alert(
          (r == null ? void 0 : r.message) || (this._lang === "pt" ? "Erro ao enviar comentário." : "Failed to post comment.")
        );
        return;
      }
    const o = {
      id: String(Date.now()),
      author: {
        login: t.login,
        avatarUrl: t.avatarUrl,
        url: t.url || `https://github.com/${t.login}`,
        isAuthor: !0
      },
      body: e,
      createdAt: this.currentLang === "pt" ? "agora mesmo" : "just now",
      originalLang: this.detectTextLanguage(e),
      reactions: [],
      replies: []
    };
    this._comments.unshift(o), this._currentPage = 1, this._composerText = "", this._activeTab = "write", this.render(), setTimeout(() => {
      const r = this._comments.findIndex((s) => s.id === o.id);
      if (r !== -1) {
        const [s] = this._comments.splice(r, 1);
        this._comments.push(s), this.render();
      }
    }, 5e3), this.dispatchEvent(
      new CustomEvent("comment-added", {
        detail: o,
        bubbles: !0,
        composed: !0
      })
    );
  }
  async handlePostReply(e, t) {
    const o = this._currentUser || {
      login: "demo-reader",
      avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
      url: "https://github.com"
    };
    if (this._brokerClient && this._authToken && this._discussionId)
      try {
        const s = await this._brokerClient.addComment(
          this._discussionId,
          t,
          e,
          this._repo
        ), i = this._comments.find((a) => a.id === e);
        if (i) {
          i.replies || (i.replies = []), i.replies.push({
            id: s.id,
            author: {
              login: s.author.login,
              avatarUrl: ee(
                s.author.avatarUrl,
                "https://avatars.githubusercontent.com/u/10137?v=4"
              ),
              url: ee(s.author.url, "https://github.com"),
              isAuthor: !1
            },
            body: s.body,
            bodyHtml: s.bodyHTML,
            createdAt: this.currentLang === "pt" ? "agora mesmo" : "just now",
            originalLang: this.detectTextLanguage(t),
            reactions: [],
            parentId: e
          }), this._expandedThreads.add(e), this._replyingToId = null, this._replyText = "", this.render();
          return;
        }
      } catch (s) {
        if (console.error("Falha ao enviar réplica via broker:", s), this.isAuthError(s)) {
          this.handleExpiredSession(!1);
          return;
        }
        alert(
          (s == null ? void 0 : s.message) || (this._lang === "pt" ? "Erro ao enviar réplica." : "Failed to post reply.")
        );
        return;
      }
    const r = this._comments.find((s) => s.id === e);
    if (r) {
      r.replies || (r.replies = []);
      const s = {
        id: `${e}-${Date.now()}`,
        author: {
          login: o.login,
          avatarUrl: o.avatarUrl,
          url: o.url || `https://github.com/${o.login}`,
          isAuthor: !1
        },
        body: t,
        createdAt: this.currentLang === "pt" ? "agora mesmo" : "just now",
        originalLang: this.detectTextLanguage(t),
        reactions: [],
        parentId: e
      };
      r.replies.push(s), this._expandedThreads.add(e), this._replyingToId = null, this._replyText = "", this.render(), this.dispatchEvent(
        new CustomEvent("reply-added", {
          detail: s,
          bubbles: !0,
          composed: !0
        })
      );
    }
  }
  async handleSaveEdit(e, t) {
    let o = null;
    if (this._brokerClient && this._authToken)
      try {
        o = await this._brokerClient.updateComment(e, t, this._repo);
      } catch (s) {
        if (console.error("Falha ao editar comentário via broker:", s), this.isAuthError(s)) {
          this.handleExpiredSession(!1);
          return;
        }
        alert(
          (s == null ? void 0 : s.message) || (this._lang === "pt" ? "Não foi possível salvar a edição no GitHub. Verifique sua conexão ou permissões." : "Failed to save edit on GitHub. Please check your connection or permissions.")
        );
        return;
      }
    const r = (s) => {
      const i = !!(s.isPinned || s.body.includes("<!-- sl:pinned -->") || s.body.includes("<!-- pinned -->")), a = t.replace(/<!--\s*sl:pinned\s*-->\r?\n?/g, "").replace(/<!--\s*pinned\s*-->\r?\n?/g, "");
      s.body = i ? `<!-- sl:pinned -->
${a}` : a, s.isEdited = !0, s.bodyHtml = (o == null ? void 0 : o.bodyHTML) || void 0, s.translatedBody = void 0, s.isShowingTranslation = !1;
    };
    for (const s of this._comments) {
      if (s.id === e) {
        r(s);
        break;
      }
      if (s.replies) {
        const i = s.replies.find((a) => a.id === e);
        if (i) {
          r(i);
          break;
        }
      }
    }
    this._editingId = null, this.render();
  }
  async handleDelete(e) {
    if (!this._currentUser || !this._authToken) {
      alert(
        this.currentLang === "pt" ? "Você precisa estar conectado para excluir comentários." : "You must be signed in to delete comments."
      );
      return;
    }
    if (this._brokerClient && this._authToken)
      try {
        await this._brokerClient.deleteComment(e);
      } catch (t) {
        if (console.error("Falha ao excluir comentário via broker:", t), this.isAuthError(t)) {
          this.handleExpiredSession(!1);
          return;
        }
        alert(
          (t == null ? void 0 : t.message) || (this.currentLang === "pt" ? "Erro ao excluir comentário." : "Failed to delete comment.")
        );
        return;
      }
    this._comments = this._comments.filter((t) => t.id === e ? !1 : (t.replies && (t.replies = t.replies.filter((o) => o.id !== e)), !0)), this._openMenuId = null, this.render();
  }
  async handleTogglePin(e) {
    const t = this._comments.find((a) => a.id === e);
    if (!t) return;
    const r = !(!t.parentId && !!(t.isPinned || t.body.includes("<!-- sl:pinned -->") || t.body.includes("<!-- pinned -->"))), s = t.body.replace(/<!--\s*sl:pinned\s*-->\r?\n?/g, "").replace(/<!--\s*pinned\s*-->\r?\n?/g, ""), i = r ? `<!-- sl:pinned -->
${s}` : s;
    if (t.isPinned = r, t.body = i, this._openMenuId = null, this.render(), this._brokerClient && this._authToken)
      try {
        const a = await this._brokerClient.updateComment(e, i, this._repo);
        a != null && a.bodyHTML && (t.bodyHtml = a.bodyHTML);
      } catch (a) {
        if (console.error("Falha ao atualizar fixação do comentário via broker:", a), this.isAuthError(a)) {
          this.handleExpiredSession(!1);
          return;
        }
      }
  }
  async handleToggleReaction(e, t) {
    let o;
    for (const a of this._comments) {
      if (a.id === e) {
        o = a;
        break;
      }
      if (a.replies) {
        const l = a.replies.find((n) => n.id === e);
        if (l) {
          o = l;
          break;
        }
      }
    }
    if (!o) return;
    o.reactions || (o.reactions = []);
    const r = o.reactions.find((a) => a.content === t), i = !!(r != null && r.viewerHasReacted) ? "remove" : "add";
    if (i === "remove" ? r && (r.count = Math.max(0, r.count - 1), r.viewerHasReacted = !1, r.count === 0 && (o.reactions = o.reactions.filter((a) => a.content !== t))) : r ? (r.count += 1, r.viewerHasReacted = !0) : o.reactions.push({
      content: t,
      count: 1,
      viewerHasReacted: !0
    }), this.render(), this._brokerClient && this._authToken)
      try {
        await this._brokerClient.toggleReaction(e, t, i);
      } catch (a) {
        if (console.error(`Falha ao processar reação (${i}) via broker:`, a), i === "add") {
          const l = o.reactions.find((n) => n.content === t);
          l && (l.count = Math.max(0, l.count - 1), l.viewerHasReacted = !1, l.count === 0 && (o.reactions = o.reactions.filter((n) => n.content !== t)));
        } else {
          const l = o.reactions.find((n) => n.content === t);
          l ? (l.count += 1, l.viewerHasReacted = !0) : o.reactions.push({ content: t, count: 1, viewerHasReacted: !0 });
        }
        if (this.isAuthError(a)) {
          this.handleExpiredSession(!1);
          return;
        }
        this.render();
      }
  }
}
typeof window < "u" && !customElements.get("scatter-leaf") && customElements.define("scatter-leaf", st);
export {
  st as ScatterLeaf,
  Y as escapeHtml,
  qe as sanitizeBodyHtml,
  Ae as sanitizeCodeLang,
  ee as sanitizeSafeHttpsUrl
};
//# sourceMappingURL=scatterleaf.js.map
