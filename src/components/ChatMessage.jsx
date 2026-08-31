import React from 'react';
import { ThumbsUp, ThumbsDown, MessageSquarePlus } from 'lucide-react';
import StarRating from './StarRating';
import personLogo from '../assets/person.png';
import botLogo from '../assets/bot.png';

export default function ChatMessage({ message, onUpdateMessage, onSelectBudget, openFeedbackModal }) {
  const isUser = message.sender === 'user';

  const handleThumbsUp = () => {
    const newThumbsUp = !message.thumbsUp;
    onUpdateMessage(message.id, {
      thumbsUp: newThumbsUp,
      thumbsDown: false,
      rating: message.rating || (newThumbsUp ? 5 : 0)
    });
  };

  const handleThumbsDown = () => {
    const newThumbsDown = !message.thumbsDown;
    onUpdateMessage(message.id, {
      thumbsDown: newThumbsDown,
      thumbsUp: false
    });
    if (newThumbsDown) {
      openFeedbackModal(message);
    }
  };

  const handleRate = (ratingValue) => {
    onUpdateMessage(message.id, { rating: ratingValue });
  };

  return (
    <div className={`chat-message-card ${isUser ? 'user-message' : 'ai-message'}`}>
      <div className="message-avatar">
        {isUser ? (
          <img src={personLogo} alt="You" className="avatar-img" />
        ) : (
          <img src={botLogo} alt="Product Recommendation AI" className="avatar-img" />
        )}
      </div>

      <div className="message-content-wrapper">
        <div className="message-header">
          <span className="sender-name">{isUser ? 'You' : 'Product Recommendation AI'}</span>
        </div>

        <div className="message-body">
          <p className="message-text">{message.text}</p>
        </div>

        {!isUser && (
          <div className="ai-footer-section">
            <div className="time-thumbs-row">
              <span className="message-time">{message.timestamp}</span>
              <div className="thumb-actions">
                <button
                  type="button"
                  className={`action-btn ${message.thumbsUp ? 'active thumbs-up-active' : ''}`}
                  onClick={handleThumbsUp}
                  title="Thumbs Up"
                >
                  <ThumbsUp size={14} />
                </button>
                <button
                  type="button"
                  className={`action-btn ${message.thumbsDown ? 'active thumbs-down-active' : ''}`}
                  onClick={handleThumbsDown}
                  title="Thumbs Down"
                >
                  <ThumbsDown size={14} />
                </button>
              </div>

              <button
                type="button"
                className="feedback-icon-btn"
                onClick={() => openFeedbackModal(message)}
                title="Feedback"
              >
                <MessageSquarePlus size={14} />
              </button>
            </div>

            <div className="rate-response-row">
              <span className="rate-label">Rate this response:</span>
              <StarRating
                rating={message.rating || 0}
                onRate={handleRate}
                size={16}
              />
            </div>
          </div>
        )}

        {isUser && (
          <span className="user-message-time">{message.timestamp}</span>
        )}

        {!isUser && message.feedbackText && (
          <div className="message-feedback-badge">
            <span className="badge-title">Feedback:</span>
            <p className="feedback-badge-text">"{message.feedbackText}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
