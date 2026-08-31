import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import StarRating from './StarRating';
import editIcon from '../assets/edit.png';

export default function FeedbackModal({ isOpen, onClose, onSubmit, initialRating = 0, initialFeedback = '' }) {
  const [rating, setRating] = useState(initialRating);
  const [feedbackText, setFeedbackText] = useState(initialFeedback);

  useEffect(() => {
    if (isOpen) {
      setRating(initialRating);
      setFeedbackText(initialFeedback);
    }
  }, [isOpen, initialRating, initialFeedback]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ rating, feedbackText });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <img src={editIcon} alt="Feedback" className="feedback-modal-icon-img" />
            <h3>Provide Additional Feedback</h3>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="feedback-rating-section">
              <StarRating rating={rating} onRate={(val) => setRating(val)} size={24} />
            </div>

            <div className="feedback-input-section">
              <textarea
                id="feedback-text"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Share your thoughts (optional)..."
                rows={5}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="submit" className="btn-modal-submit">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
