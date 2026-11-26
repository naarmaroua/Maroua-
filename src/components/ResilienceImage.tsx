import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilienceImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilienceImage({ src, alt, className = '' }: ResilienceImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF2F1] text-[#52605C] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-8 h-8 mb-3 text-[#1E5B4C]" strokeWidth={1.5} />
        <p className="text-sm leading-relaxed max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
