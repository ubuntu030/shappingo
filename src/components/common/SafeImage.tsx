import { useState } from 'react';
import {
  BookOpen,
  Cpu,
  Dumbbell,
  Home as HomeIcon,
  Package,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { CategoryId } from '../../types';

interface SafeImageProps {
  src: string;
  alt: string;
  categoryId?: CategoryId;
  className?: string;
  priority?: boolean;
}

const CATEGORY_ICON_MAP = {
  electronics: Cpu,
  home: HomeIcon,
  fashion: Shirt,
  sports: Dumbbell,
  books: BookOpen,
  beauty: Sparkles,
} as const;

export function SafeImage({
  src,
  alt,
  categoryId,
  className = '',
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const Icon = categoryId ? CATEGORY_ICON_MAP[categoryId] : Package;

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-amber-50/60 text-slate-500 p-4 text-center select-none ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-200 flex items-center justify-center mb-2 text-amber-600">
          <Icon className="w-6 h-6" />
        </div>
        <span className="text-xs font-medium text-slate-600 line-clamp-2 max-w-[180px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-100 via-slate-200/70 to-slate-100"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
