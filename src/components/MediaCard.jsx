import { useEffect, useState } from 'react';
import { Film, Image as ImageIcon, Maximize2, Play, User } from 'lucide-react';

/**
 * Reusable MediaCard component.
 * Renders images or videos cleanly and gracefully falls back to an
 * architectural placeholder showing the expected `public/media/` path
 * until the actual file is added.
 */
export default function MediaCard({
  item,
  theme = 'light',
  variant = 'default', // 'default' | 'portrait' | 'thumbnail' | 'cover'
  className = '',
  mediaClassName = '',
  showCaption = true,
  showExpand = false,
  priority = false,
  active = false,
  onClick,
  children,
}) {
  const [hasError, setHasError] = useState(false);

  const src = item?.src || '';
  const type = item?.type === 'video' ? 'video' : 'image';
  const title = item?.title || '';
  const caption = item?.caption || '';
  const alt = item?.alt || title || caption || 'Portfolio media';

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const isDark = theme === 'dark';
  const isThumb = variant === 'thumbnail';
  const isPortrait = variant === 'portrait';

  const containerTheme = isDark
    ? 'bg-[#16263E] border-white/10 text-[#F8FAFC]'
    : 'bg-white border-[#E2E8F0] text-[#0F172A] shadow-xs';

  const activeRing = active
    ? isDark
      ? 'ring-2 ring-[#2563EB] border-[#2563EB]'
      : 'ring-2 ring-[#2563EB] border-[#2563EB]'
    : '';

  const interactiveClasses = onClick
    ? 'group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]'
    : '';

  const PlaceholderIcon = isPortrait
    ? User
    : type === 'video'
      ? Film
      : ImageIcon;

  const WrapperTag = onClick ? 'button' : 'div';
  const wrapperProps = onClick
    ? {
        type: 'button',
        onClick,
        'aria-label': title ? `Open ${title}` : `View ${alt}`,
      }
    : {};

  return (
    <WrapperTag
      {...wrapperProps}
      className={`relative block w-full overflow-hidden rounded-2xl border transition-all duration-200 ${containerTheme} ${activeRing} ${interactiveClasses} ${className}`}
    >
      {!hasError && src ? (
        type === 'video' ? (
          <video
            src={src}
            poster={item?.poster}
            muted
            playsInline
            preload="metadata"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ${
              onClick ? 'group-hover:scale-[1.03]' : ''
            } ${mediaClassName}`}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ${
              onClick ? 'group-hover:scale-[1.03]' : ''
            } ${mediaClassName}`}
          />
        )
      ) : (
        /* Refined Architectural Placeholder when media file is not yet placed */
        <div
          className={`flex h-full w-full flex-col items-center justify-center p-4 text-center ${
            isPortrait ? 'pb-28' : ''
          } ${
            isDark
              ? 'arch-grid-dark bg-[#132238] text-[#94A3B8]'
              : 'arch-grid-light bg-[#F1F5F9] text-[#475569]'
          }`}
        >
          <div
            className={`mb-2.5 flex items-center justify-center rounded-xl border ${
              isThumb ? 'h-8 w-8' : 'h-11 w-11'
            } ${
              isDark
                ? 'border-white/10 bg-[#16263E] text-[#93C5FD]'
                : 'border-[#CBD5E1] bg-white text-[#2563EB] shadow-xs'
            }`}
          >
            <PlaceholderIcon className={isThumb ? 'h-4 w-4' : 'h-5 w-5'} />
          </div>

          {!isThumb && title && (
            <p
              className={`font-display text-sm font-semibold ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
              }`}
            >
              {title}
            </p>
          )}

          <p
            className={`mt-1 max-w-full truncate rounded-lg border px-2 py-0.5 font-mono text-[11px] ${
              isDark
                ? 'border-white/10 bg-[#0F1C2E]/80 text-[#94A3B8]'
                : 'border-[#E2E8F0] bg-white/90 text-[#64748B]'
            }`}
            title={`Expected file: public${src}`}
          >
            {src || '/media/...'}
          </p>

          {!isThumb && (
            <span
              className={`mt-1.5 text-[11px] ${
                isDark ? 'text-[#64748B]' : 'text-[#64748B]'
              }`}
            >
              Place {type === 'video' ? 'video' : 'photo'} in{' '}
              <code className="font-mono text-[10px]">public{src}</code>
            </span>
          )}
        </div>
      )}

      {/* Video Badge */}
      {type === 'video' && !isThumb && (
        <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0F1C2E]/85 px-2.5 py-1 text-xs font-medium text-[#F8FAFC] backdrop-blur-sm">
          <Play className="h-3 w-3 fill-current text-[#60A5FA]" />
          <span>Video</span>
        </div>
      )}

      {/* Compact Video Play Indicator for Thumbnails */}
      {type === 'video' && isThumb && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0F1C2E]/35">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-[#0F1C2E]/85 text-white">
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          </span>
        </div>
      )}

      {/* Expand Icon Button Indicator */}
      {showExpand && onClick && !isThumb && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-[#0F1C2E]/75 text-[#F8FAFC] opacity-85 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:bg-[#2563EB] group-hover:border-[#2563EB]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      )}

      {/* Bottom Scrim + Caption (unless custom children provided) */}
      {showCaption && !children && (title || caption) && !hasError && !isThumb && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0F1C2E]/90 via-[#0F1C2E]/45 to-transparent p-4 pt-10">
          {title && (
            <p className="font-display text-sm font-semibold text-[#F8FAFC] sm:text-base">
              {title}
            </p>
          )}
          {caption && (
            <p className="mt-0.5 text-xs text-[#CBD5E1]">{caption}</p>
          )}
        </div>
      )}

      {children}
    </WrapperTag>
  );
}
