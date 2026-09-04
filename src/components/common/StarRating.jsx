import React from 'react';
import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, reviewCount, size = 15, interactive = false, onRatingChange }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {stars.map((star) => {
          const filled = rating >= star;
          const half = rating >= star - 0.5 && rating < star;

          return (
            <button
              key={star}
              type={interactive ? 'button' : undefined}
              disabled={!interactive}
              onClick={() => interactive && onRatingChange && onRatingChange(star)}
              className={`p-0 ${interactive ? 'cursor-pointer hover:scale-110 transition' : 'cursor-default'}`}
            >
              <Star
                size={size}
                className={`${
                  filled
                    ? 'fill-amber-400 text-amber-400'
                    : half
                    ? 'fill-amber-400/50 text-amber-400'
                    : 'fill-slate-200 dark:fill-slate-700 text-slate-300 dark:text-slate-600'
                }`}
              />
            </button>
          );
        })}
      </div>

      {rating > 0 && (
        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
          {Number(rating).toFixed(1)}
        </span>
      )}

      {reviewCount !== undefined && (
        <span className="text-xs text-slate-400">({reviewCount})</span>
      )}
    </div>
  );
}
