import React, { useState, useRef, useEffect } from 'react';
import { Menu, Settings } from 'lucide-react';
import ChatMessage from './ChatMessage';
import botLogo from '../assets/bot.png';

const SUGGESTION_CARDS = [
  {
    title: 'Jeans',
    subtitle: 'Get immediate AI generated response',
    query: 'Jeans'
  },
  {
    title: 'Smartphone',
    subtitle: 'Get immediate AI generated response',
    query: 'Smartphone'
  },
  {
    title: 'Laptop',
    subtitle: 'Get immediate AI generated response',
    query: 'Laptop'
  },
  {
    title: 'T-Shirt',
    subtitle: 'Get immediate AI generated response',
    query: 'T-Shirt'
  },
  {
    title: 'Headphones',
    subtitle: 'Get immediate AI generated response',
    query: 'Headphones'
  }
];

export default function ChatWindow({
  messages,
  onSendMessage,
  onUpdateMessage,
  onSelectBudget,
  openFeedbackModal,
  onSaveCurrentChat,
  toggleMobileSidebar,
  theme,
  toggleTheme
}) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const currentPlaceholder = messages.length === 0
    ? 'Please tell me about your query!'
    : 'Anything Else?';

  return (
    <div className="chat-window-container">
      {/* Top Header */}
      <header className="chat-header">
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={toggleMobileSidebar}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
          <h1 className="app-title">Product Recommendation AI</h1>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="theme-header-btn"
            onClick={toggleTheme}
            title="Toggle theme"
          >
            <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
            <Settings size={16} />
          </button>
        </div>
      </header>

      {/* Messages / Hero Section */}
      <div className="chat-messages-area">
        {messages.length === 0 ? (
          <div className="hero-greeting-container">
            <h2 className="hero-title">Hi, Please tell me what you want?</h2>
            <div className="hero-bot-avatar">
              <img src={botLogo} alt="AI Bot" className="hero-bot-img" />
            </div>

            <div className="quick-suggestions-grid">
              {SUGGESTION_CARDS.map((card, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="suggestion-card"
                  onClick={() => onSendMessage(card.query)}
                >
                  <div className="suggestion-text">
                    <h4>{card.title}</h4>
                    <p>{card.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                onUpdateMessage={onUpdateMessage}
                onSelectBudget={onSelectBudget}
                openFeedbackModal={openFeedbackModal}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="chat-input-container">
        <form onSubmit={handleSubmit} className="input-form">
          <input
            type="text"
            className="chat-text-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={currentPlaceholder}
            aria-label="Ask a question"
          />

          <button
            type="submit"
            className="btn-send-ask"
            disabled={!inputText.trim()}
          >
            Ask
          </button>

          <button
            type="button"
            className="btn-save-bottom"
            onClick={onSaveCurrentChat}
            disabled={messages.length === 0}
            title="Save conversation"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
