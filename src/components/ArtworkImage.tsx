import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ArtworkImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  bgColor?: string;
}

export function ArtworkImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  style,
  loading = 'eager',
  bgColor,
}: ArtworkImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${containerClassName}`}
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="sync"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
          style={style}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center bg-slate-navy text-paper/80"
          role="img"
          aria-label={alt}
        >
          <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
          <span className="text-xs font-medium leading-snug max-w-[22ch]">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
