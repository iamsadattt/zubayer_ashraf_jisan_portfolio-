import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, X } from 'lucide-react';

/**
 * Fullscreen Lightbox Modal for Business Showcase & Travel Gallery media.
 * Supports images, native video playback, keyboard navigation (Esc / Left / Right),
 * and clean fallback UI if an expected local file is not yet placed.
 */
export default function LightboxModal({
  items = [],
  currentIndex = 0,
  isOpen = false,
  onClose,
  onNavigate,
}) {
  const [hasError, setHasError] = useState(false);

  const total = items.length;
  const safeIndex = total > 0 ? Math.max(0, Math.min(currentIndex, total - 1)) : 0;
  const currentItem = total > 0 ? items[safeIndex] : null;

  useEffect(() => {
    setHasError(false);
  }, [currentItem?.src, safeIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onNavigate((safeIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && total > 1) {
        onNavigate((safeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onNavigate, safeIndex, total]);

  if (!isOpen || !currentItem) return null;

  const isVideo = currentItem.type === 'video';
  const handlePrev = () => onNavigate((safeIndex - 1 + total) % total);
  const handleNext = () => onNavigate((safeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title || 'Media viewer'}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#08101C]/95 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0F1C2E]/90 px-4 py-3 text-[#F8FAFC]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center rounded-md border border-[#3B82F6]/35 bg-[#2563EB]/15 px-2 py-0.5 font-mono text-xs font-medium text-[#93C5FD]">
              {safeIndex + 1} / {total}
            </span>
            <h3 className="truncate font-display text-sm font-semibold text-[#F8FAFC] sm:text-base">
              {currentItem.title || 'Media Preview'}
            </h3>
          </div>
          {currentItem.caption && (
            <p className="mt-0.5 truncate text-xs text-[#94A3B8]">
              {currentItem.caption}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close media viewer"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#16263E] text-[#F8FAFC] transition-colors hover:border-white/25 hover:bg-[#1E3352] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Media Stage */}
      <div
        className="relative mx-auto my-4 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous media item"
            className="absolute left-1 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0F1C2E]/85 text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB] sm:left-3 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="flex h-full max-h-[75vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0F1C2E]">
          {!hasError ? (
            isVideo ? (
              <video
                key={currentItem.src}
                src={currentItem.src}
                poster={currentItem.poster}
                controls
                autoPlay
                playsInline
                onError={() => setHasError(true)}
                className="max-h-[75vh] w-full max-w-full rounded-2xl bg-black object-contain"
              />
            ) : (
              <img
                key={currentItem.src}
                src={currentItem.src}
                alt={currentItem.alt || currentItem.title || 'Expanded preview'}
                onError={() => setHasError(true)}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
            )
          ) : (
            <div className="arch-grid-dark flex h-full min-h-[320px] w-full flex-col items-center justify-center p-8 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#16263E] text-[#93C5FD]">
                {isVideo ? (
                  <Film className="h-6 w-6" />
                ) : (
                  <ImageIcon className="h-6 w-6" />
                )}
              </div>
              <p className="font-display text-base font-semibold text-[#F8FAFC]">
                {currentItem.title || 'Media File Pending'}
              </p>
              <p className="mt-2 rounded-xl border border-white/10 bg-[#16263E] px-3 py-1 font-mono text-xs text-[#94A3B8]">
                {currentItem.src}
              </p>
              <p className="mt-2 text-xs text-[#64748B]">
                Place this file in{' '}
                <code className="font-mono text-[#94A3B8]">
                  public{currentItem.src}
                </code>{' '}
                for live fullscreen playback.
              </p>
            </div>
          )}
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next media item"
            className="absolute right-1 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0F1C2E]/85 text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB] sm:right-3 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom Keyboard Hint & Thumbnail Strip */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 text-xs text-[#94A3B8]"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="truncate">
          {currentItem.caption || currentItem.title || 'Portfolio Media'}
        </p>
        <p className="hidden shrink-0 sm:block">
          Use <kbd className="rounded border border-white/15 bg-[#16263E] px-1.5 py-0.5 font-mono text-[10px] text-[#F8FAFC]">←</kbd>{' '}
          <kbd className="rounded border border-white/15 bg-[#16263E] px-1.5 py-0.5 font-mono text-[10px] text-[#F8FAFC]">→</kbd>{' '}
          to navigate ·{' '}
          <kbd className="rounded border border-white/15 bg-[#16263E] px-1.5 py-0.5 font-mono text-[10px] text-[#F8FAFC]">ESC</kbd>{' '}
          to close
        </p>
      </div>
    </div>
  );
}
