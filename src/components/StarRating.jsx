import { useState } from 'react';
import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, onRate = null, readOnly = false, size = 18 }) {
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = hoverRating || rating;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }} className="star-rating">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFilled = starIndex <= displayRating;

        return (
          <button
            key={starIndex}
            type="button"
            disabled={readOnly}
            onClick={() => onRate && onRate(starIndex)}
            onMouseEnter={() => !readOnly && setHoverRating(starIndex)}
            onMouseLeave={() => !readOnly && setHoverRating(0)}
            style={{
              background: 'none',
              border: 'none',
              padding: '2px',
              cursor: readOnly ? 'default' : 'pointer',
              color: isFilled ? '#FFB800' : 'var(--star-empty-color, #CBD5E1)',
              transition: 'transform 0.15s ease, color 0.15s ease',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label={`Rate ${starIndex} stars`}
          >
            <Star
              size={size}
              fill={isFilled ? '#FFB800' : 'none'}
              strokeWidth={1.5}
            />
          </button>
        );
      })}
    </div>
  );
}
