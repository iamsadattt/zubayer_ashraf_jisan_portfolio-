import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MediaCard from './MediaCard';

/**
 * Section 1: Executive Hero & Architectural Bento Overview (#overview)
 * Full-bleed Midnight Navy (#0F1C2E) surface.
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
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Main Top Row: Asymmetric 12-Col Bento Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column (7 cols): Authority Copy, CTAs & 3 Inline Bento Highlights */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div>
              {/* Steel-blue Eyebrow Badge */}
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#93C5FD]"
                style={{
                  backgroundColor: 'rgba(37, 99, 235, 0.15)',
                  borderColor: 'rgba(59, 130, 246, 0.35)',
                }}
              >
                <MapPin className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>{PROFILE.heroEyebrow}</span>
              </div>

              {/* Display Headline */}
              <h1
                id="hero-heading"
                className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                {PROFILE.heroHeadline}
              </h1>

              {/* Executive Bio */}
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-[1.0625rem]">
                {PROFILE.heroBio}
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  <span>Send Business Inquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#world-map"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('world-map');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#16263E] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-colors duration-200 hover:border-white/30 hover:bg-[#1D314F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  <Globe2 className="h-4 w-4 text-[#60A5FA]" />
                  <span>Explore Travel Map</span>
                </a>
              </div>
            </div>

            {/* 3-Card Inline Bento Highlights Row */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {PROFILE.heroHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-[#16263E] p-4 transition-colors duration-200 hover:border-white/20"
                >
                  <p className="text-[11px] font-semibold tracking-wider text-[#60A5FA] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-[#F8FAFC]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Structured Bento Leadership Portraits */}
          <div className="flex flex-col gap-3.5 lg:col-span-5">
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
              className="min-h-[300px] flex-1 sm:min-h-[340px]"
            >
              {/* Anchored Executive Identity Overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0B1524] via-[#0F1C2E]/90 to-transparent p-4 pt-16 sm:p-5">
                <div className="rounded-xl border border-white/10 bg-[#0F1C2E]/88 p-3.5 backdrop-blur-sm">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC]">
                      {PROFILE.fullName}
                    </p>
                    <span className="shrink-0 rounded-full border border-[#3B82F6]/35 bg-[#2563EB]/20 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#93C5FD] uppercase">
                      Founder
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[#93C5FD]">
                    {PROFILE.shortRole}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                    <span>{PROFILE.shortHub}</span>
                  </div>
                </div>
              </div>
            </MediaCard>

            {/* Secondary Leadership Bento Card: Father & Co-Founder */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#16263E] p-3.5 transition-colors duration-200 hover:border-white/20">
              <div className="h-20 w-20 shrink-0 sm:h-24 sm:w-24">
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
                <p className="text-[11px] font-semibold tracking-wider text-[#60A5FA] uppercase">
                  {PROFILE.coFounderPortrait.roleLabel}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">
                  {PROFILE.coFounderPortrait.heading}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                  {PROFILE.coFounderPortrait.detail}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bento Metrics Strip (4 uniform full-width cards) */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#16263E] p-5 transition-colors duration-200 hover:border-white/20"
            >
              <span className="font-display text-3xl font-bold tracking-tight text-[#60A5FA]">
                {metric.figure}
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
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
