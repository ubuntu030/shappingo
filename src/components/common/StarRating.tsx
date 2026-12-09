import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumeric?: boolean;
}

export function StarRating({
  rating,
  reviewCount,
  size = 'sm',
  showNumeric = false,
}: StarRatingProps) {
  const iconSize =
    size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`${rating} out of 5 stars`}>
      <div className="inline-flex items-center gap-0.5 text-amber-500">
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const filled = rating >= starIndex - 0.25;
          const half = !filled && rating >= starIndex - 0.75;
          return (
            <span key={starIndex} className="relative inline-flex">
              <Star
                className={`${iconSize} text-slate-300`}
                strokeWidth={1.75}
                fill="currentColor"
              />
              {(filled || half) && (
                <span
                  className="absolute inset-0 overflow-hidden text-amber-500"
                  style={{ width: half ? '50%' : '100%' }}
                >
                  <Star
                    className={iconSize}
                    strokeWidth={1.75}
                    fill="currentColor"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showNumeric && (
        <span className="text-xs font-semibold text-slate-700">{rating.toFixed(1)}</span>
      )}
      {typeof reviewCount === 'number' && (
        <span className="text-xs text-sky-700 hover:text-amber-700 font-medium">
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}
