import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import StarRating from './StarRating';
import personLogo from '../assets/person.png';
import botLogo from '../assets/bot.png';

export default function PastConversations({ conversations, onSelectConversation, onDeleteConversation, onBackToChat, currentMessages = [] }) {
  const [ratingFilter, setRatingFilter] = useState('all');

  // Combine saved conversations and active current chat if present
  const allConversations = [...conversations];
  if (currentMessages.length > 0 && !allConversations.some(c => c.messages === currentMessages)) {
    allConversations.unshift({
      id: 'current_active_chat',
      date: 'Today',
      messages: currentMessages
    });
  }

  // Filter messages based on rating filter
  const filterRatingValue = ratingFilter === 'all' ? null : parseInt(ratingFilter, 10);

  return (
    <div className="past-conversations-container">
      <div className="past-page-header">
        <h2>Previous Suggestions</h2>
        <button type="button" className="btn-secondary back-to-chat-btn" onClick={onBackToChat}>
          <ArrowLeft size={16} /> Back to Chat
        </button>
      </div>

      <div className="filter-dropdown-section">
        <label htmlFor="rating-filter-select" className="filter-label">Filter by rating</label>
        <div className="filter-select-box">
          <select
            id="rating-filter-select"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="rating-filter-select"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
      </div>

      <div className="todays-chats-section">
        <h3 className="section-title">Today's chats</h3>

        {allConversations.length === 0 ? (
          <div className="empty-state">
            <p>No saved suggestions yet.</p>
          </div>
        ) : (
          <div className="chats-feed-list">
            {allConversations.map((chatSession) => {
              // Filter messages in this chat session if rating filter applied
              const displayedMessages = chatSession.messages.filter((msg) => {
                if (!filterRatingValue) return true;
                if (msg.sender === 'user') return true;
                return msg.rating === filterRatingValue;
              });

              if (displayedMessages.length === 0) return null;

              return (
                <div key={chatSession.id} className="past-session-block">
                  {displayedMessages.map((msg) => (
                    <div key={msg.id} className="purple-chat-card">
                      <div className="card-avatar">
                        {msg.sender === 'user' ? (
                          <img src={personLogo} alt="You" className="avatar-img" />
                        ) : (
                          <img src={botLogo} alt="AI" className="avatar-img" />
                        )}
                      </div>

                      <div className="card-content">
                        <div className="card-sender-name">
                          {msg.sender === 'user' ? 'You' : 'Product Recommendation AI'}
                        </div>
                        <p className="card-text">{msg.text}</p>
                        <span className="card-timestamp">{msg.timestamp}</span>

                        {msg.sender === 'ai' && msg.rating > 0 && (
                          <div className="card-rating-row">
                            <StarRating rating={msg.rating} readOnly size={14} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
