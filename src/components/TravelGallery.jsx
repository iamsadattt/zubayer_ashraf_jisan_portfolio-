import { Camera, MapPin } from 'lucide-react';
import { TRAVEL_COUNTRIES } from '../data/portfolioData';
import MediaCard from './MediaCard';

/**
 * Section 4: Country-by-Country Travel Gallery (#travel-gallery)
 * Light Alabaster (#F8FAFC) surface with asymmetric Architectural Bento media grid.
 */
export default function TravelGallery({
  selectedCountryId,
  onSelectCountry,
  onOpenLightbox,
}) {
  const activeCountry =
    TRAVEL_COUNTRIES.find((c) => c.id === selectedCountryId) ||
    TRAVEL_COUNTRIES[0];

  const mediaList = activeCountry.media || [];
  const featuredItem = mediaList[0] || null;
  const sideGridItems = mediaList.slice(1, 5);
  const extraItems = mediaList.slice(5);

  return (
    <section
      id="travel-gallery"
      aria-labelledby="travel-gallery-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 text-[#0F172A] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Country Filter Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold tracking-wide text-[#2563EB]">
              <Camera className="h-3.5 w-3.5" />
              <span>Country-by-Country Archive</span>
            </span>
            <h2
              id="travel-gallery-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
            >
              Travel Gallery
            </h2>
          </div>

          {/* Country Filter Pills with Media Counts */}
          <div
            role="tablist"
            aria-label="Select country travel gallery"
            className="flex flex-wrap gap-2"
          >
            {TRAVEL_COUNTRIES.map((country) => {
              const isSelected = country.id === activeCountry.id;
              const count = country.media?.length || 0;
              return (
                <button
                  key={country.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCountry(country.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB] sm:text-sm ${
                    isSelected
                      ? 'border-[#0F1C2E] bg-[#0F1C2E] text-white shadow-xs'
                      : 'border-[#E2E8F0] bg-white text-[#475569] shadow-xs hover:border-[#CBD5E1] hover:text-[#0F172A]'
                  }`}
                >
                  <span>{country.name}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isSelected
                        ? 'bg-white/15 text-[#93C5FD]'
                        : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Country Intro Bar */}
        <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                  {activeCountry.name}
                </h3>
                <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#1D4ED8]">
                  {activeCountry.regionLabel}
                </span>
              </div>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#2563EB] sm:text-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{activeCountry.subtitle}</span>
              </p>
            </div>

            <p className="max-w-lg text-sm leading-relaxed text-[#475569]">
              {activeCountry.note}
            </p>
          </div>
        </div>

        {/* Architectural Bento Media Grid */}
        {mediaList.length > 0 && (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
              {/* Large Featured Left Card */}
              {featuredItem && (
                <div
                  className={
                    sideGridItems.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
                  }
                >
                  <MediaCard
                    item={featuredItem}
                    theme="light"
                    showExpand
                    onClick={() => onOpenLightbox(mediaList, 0)}
                    className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[456px]"
                  />
                </div>
              )}

              {/* 2x2 Supporting Grid on Right */}
              {sideGridItems.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                  {sideGridItems.map((mediaItem, idx) => (
                    <MediaCard
                      key={mediaItem.id}
                      item={mediaItem}
                      theme="light"
                      showExpand
                      onClick={() => onOpenLightbox(mediaList, idx + 1)}
                      className="aspect-[4/3] min-h-[210px] w-full lg:h-full"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Extra Media Overflow Row (supports arrays of >5 items seamlessly) */}
            {extraItems.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {extraItems.map((mediaItem, idx) => (
                  <MediaCard
                    key={mediaItem.id}
                    item={mediaItem}
                    theme="light"
                    showExpand
                    onClick={() => onOpenLightbox(mediaList, idx + 5)}
                    className="aspect-[16/10] w-full"
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
