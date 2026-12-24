import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../types/portfolio';
import { ArtworkImage } from './ArtworkImage';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  projectTitle: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  currentIndex,
  projectTitle,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const item = items[currentIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, hasMultiple, items.length, onChangeIndex, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} artwork viewer`}
      className="fixed inset-0 z-50 flex flex-col bg-slate-deep/95 text-white backdrop-blur-sm"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <div className="min-w-0">
          <p className="truncate font-display text-base font-semibold text-white">
            {projectTitle}
          </p>
          <p className="font-mono text-xs tabular-nums text-white/65">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
            {item.stage ? ` · ${item.stage}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close artwork viewer"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-teal/40 text-paper transition-colors hover:border-tangerine hover:bg-tangerine hover:text-ink"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main artwork frame */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 md:p-8">
        {hasMultiple && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((currentIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous artwork"
            className="absolute left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md border border-teal/40 bg-slate-deep/85 text-paper transition-colors hover:border-tangerine hover:bg-tangerine hover:text-ink md:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <ArtworkImage
          src={item.src}
          alt={item.alt}
          loading="eager"
          containerClassName="flex max-h-full max-w-full items-center justify-center"
          className="max-h-[75vh] max-w-[90vw] rounded-lg object-contain bg-white/5"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % items.length)}
            aria-label="Next artwork"
            className="absolute right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md border border-teal/40 bg-slate-deep/85 text-paper transition-colors hover:border-tangerine hover:bg-tangerine hover:text-ink md:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption footer */}
      <div className="border-t border-white/10 px-6 py-4 text-center">
        <p className="mx-auto max-w-2xl text-sm text-white/85">{item.caption}</p>
      </div>
    </div>
  );
}
