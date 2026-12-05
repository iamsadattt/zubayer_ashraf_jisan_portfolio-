import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MediaCard from './MediaCard';

/**
 * Section 1: Executive Hero & Architectural Bento Overview (#overview)
 * Full-bleed Midnight Navy (#0F1C2E) surface.
 * Compact on mobile: tighter spacing, smaller type, 3-up highlights, 2-up metrics.
 */
export default function HeroOverview({ onNavigate, onOpenLightbox }) {
  const leadershipPortraits = [PROFILE.portrait, PROFILE.coFounderPortrait];
  const scrollToSection = (id) => {
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="bg-[#0F1C2E] text-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Main Top Row: Asymmetric 12-Col Bento Split */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column (7 cols) */}
          <div className="flex flex-col justify-between gap-5 sm:gap-8 lg:col-span-7">
            <div>
              {/* Eyebrow Badge */}
              <div
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide text-[#93C5FD] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs"
                style={{
                  backgroundColor: 'rgba(37, 99, 235, 0.15)',
                  borderColor: 'rgba(59, 130, 246, 0.35)',
                }}
              >
                <MapPin className="h-3 w-3 text-[#60A5FA] sm:h-3.5 sm:w-3.5" />
                <span>{PROFILE.heroEyebrow}</span>
              </div>

              {/* Display Headline */}
              <h1
                id="hero-heading"
                className="mt-3 font-display text-[1.65rem] leading-tight font-bold tracking-[-0.025em] text-[#F8FAFC] sm:mt-5 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                {PROFILE.heroHeadline}
              </h1>

              {/* Executive Bio */}
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:mt-4 sm:text-[1.0625rem]">
                {PROFILE.heroBio}
              </p>

              {/* Action Buttons: side by side on mobile */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <span className="sm:hidden">Business Inquiry</span>
                  <span className="hidden sm:inline">Send Business Inquiry</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href="#world-map"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('world-map');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#16263E] px-3 py-2.5 text-[13px] font-medium text-[#F8FAFC] transition-colors duration-200 hover:border-white/30 hover:bg-[#1D314F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <Globe2 className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                  <span className="sm:hidden">Travel Map</span>
                  <span className="hidden sm:inline">Explore Travel Map</span>
                </a>
              </div>
            </div>

            {/* Highlights: always 3-up, detail text only from sm and up */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
              {PROFILE.heroHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-[#16263E] p-2.5 transition-colors duration-200 hover:border-white/20 sm:rounded-2xl sm:p-4"
                >
                  <p className="text-[10px] font-semibold tracking-wider text-[#60A5FA] uppercase sm:text-[11px]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-[13px] leading-snug font-semibold text-[#F8FAFC] sm:mt-1.5 sm:text-base">
                    {item.value}
                  </p>
                  <p className="mt-1 hidden text-xs text-[#94A3B8] sm:block">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Leadership Portraits */}
          <div className="flex flex-col gap-2.5 sm:gap-3.5 lg:col-span-5">
            {/* Primary Executive Portrait: Founder */}
            <MediaCard
              item={PROFILE.portrait}
              theme="dark"
              variant="portrait"
              priority
              showCaption={false}
              showExpand={Boolean(onOpenLightbox)}
              onClick={
                onOpenLightbox
                  ? () => onOpenLightbox(leadershipPortraits, 0)
                  : undefined
              }
              mediaClassName="object-top"
              className="min-h-[260px] flex-1 sm:min-h-[340px]"
            >
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0B1524] via-[#0F1C2E]/90 to-transparent p-3 pt-12 sm:p-5 sm:pt-16">
                <div className="rounded-xl border border-white/10 bg-[#0F1C2E]/88 p-2.5 backdrop-blur-sm sm:p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-base font-semibold tracking-tight text-[#F8FAFC] sm:text-lg">
                      {PROFILE.fullName}
                    </p>
                    <span className="shrink-0 rounded-full border border-[#3B82F6]/35 bg-[#2563EB]/20 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#93C5FD] uppercase sm:px-2.5">
                      Founder
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] font-medium text-[#93C5FD] sm:text-sm">
                    {PROFILE.shortRole}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#94A3B8] sm:mt-2 sm:text-xs">
                    <MapPin className="h-3 w-3 shrink-0 text-[#60A5FA] sm:h-3.5 sm:w-3.5" />
                    <span>{PROFILE.shortHub}</span>
                  </div>
                </div>
              </div>
            </MediaCard>

            {/* Secondary Leadership Card: Father & Co-Founder */}
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#16263E] p-2.5 transition-colors duration-200 hover:border-white/20 sm:gap-4 sm:p-3.5">
              <div className="h-16 w-16 shrink-0 sm:h-24 sm:w-24">
                <MediaCard
                  item={PROFILE.coFounderPortrait}
                  theme="dark"
                  variant="portrait"
                  priority
                  showCaption={false}
                  onClick={
                    onOpenLightbox
                      ? () => onOpenLightbox(leadershipPortraits, 1)
                      : undefined
                  }
                  mediaClassName="object-top"
                  className="h-full w-full rounded-xl"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold tracking-wider text-[#60A5FA] uppercase sm:text-[11px]">
                  {PROFILE.coFounderPortrait.roleLabel}
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-[#F8FAFC] sm:mt-1 sm:text-base">
                  {PROFILE.coFounderPortrait.heading}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-[#94A3B8] sm:line-clamp-none sm:text-xs">
                  {PROFILE.coFounderPortrait.detail}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip: 2-up on mobile, stacked figure over text */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3.5 lg:grid-cols-4">
          {PROFILE.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-start gap-1 rounded-2xl border border-white/10 bg-[#16263E] p-3.5 transition-colors duration-200 hover:border-white/20 sm:flex-row sm:gap-4 sm:p-5"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-[#60A5FA] sm:text-3xl">
                {metric.figure}
              </span>
              <div className="min-w-0">
                <p className="font-display text-[13px] font-semibold text-[#F8FAFC] sm:text-sm">
                  {metric.label}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-[#94A3B8] sm:line-clamp-none sm:text-xs">
                  {metric.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}