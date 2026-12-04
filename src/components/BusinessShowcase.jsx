import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, PackageCheck } from 'lucide-react';
import {
  BUSINESS_DIVISIONS,
  BUSINESS_OVERVIEW,
  CONTACT_INFO,
} from '../data/portfolioData';
import MediaCard from './MediaCard';

/**
 * Section 2: Flagship Business Showcase — M/S Jisan Traders (#business)
 * Light Alabaster (#F8FAFC) surface with crisp white Bento cards (#FFFFFF).
 */
export default function BusinessShowcase({ onInquireDivision, onOpenLightbox }) {
  const [selectedDivisionId, setSelectedDivisionId] = useState(
    BUSINESS_DIVISIONS[0].id
  );
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const activeDivision =
    BUSINESS_DIVISIONS.find((div) => div.id === selectedDivisionId) ||
    BUSINESS_DIVISIONS[0];

  const divisionMedia = activeDivision.media || [];
  const safeMediaIndex =
    activeMediaIndex < divisionMedia.length ? activeMediaIndex : 0;
  const featuredMedia = divisionMedia[safeMediaIndex] || divisionMedia[0];

  const handleSelectDivision = (divisionId) => {
    setSelectedDivisionId(divisionId);
    setActiveMediaIndex(0);
  };

  const ctaLabel =
    activeDivision.id === 'all'
      ? 'Inquire About All Divisions'
      : `Inquire About ${activeDivision.tabLabel}`;

  return (
    <section
      id="business"
      aria-labelledby="business-heading"
      className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 text-[#0F172A] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold tracking-wide text-[#2563EB]">
              {BUSINESS_OVERVIEW.eyebrow}
            </span>
            <h2
              id="business-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
            >
              {BUSINESS_OVERVIEW.title}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              {BUSINESS_OVERVIEW.summary}
            </p>
          </div>
        </div>

        {/* Segmented Pill Division Switcher */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label="Business product divisions"
            className="inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
          >
            {BUSINESS_DIVISIONS.map((division) => {
              const isSelected = division.id === activeDivision.id;
              return (
                <button
                  key={division.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectDivision(division.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB] sm:text-sm ${
                    isSelected
                      ? 'bg-[#0F1C2E] text-white shadow-xs'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  }`}
                >
                  {division.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Bento Showcase Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Bento Card (5 cols): Division Info, Highlights & Store Specs */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                <PackageCheck className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>{activeDivision.badge}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                {activeDivision.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-[0.9375rem]">
                {activeDivision.description}
              </p>

              {/* Stocked Items & Trade Advantages */}
              <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                <p className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                  Key Stock & Supply Capabilities
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeDivision.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#334155]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Store Location, Hours & Contextual Inquiry CTA */}
            <div className="mt-7 space-y-4">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-start gap-2.5 text-xs text-[#475569]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">
                      Store Location
                    </p>
                    <p className="mt-0.5">{CONTACT_INFO.address}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-start gap-2.5 border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">
                      Trading Hours & Supply
                    </p>
                    <p className="mt-0.5">
                      {CONTACT_INFO.hours} · {activeDivision.supplyNote}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onInquireDivision(activeDivision.inquiryCategory)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Bento Media Block (7 cols): Featured Preview + Thumbnail Strip */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {/* Large Featured Store / Product Media */}
            {featuredMedia && (
              <MediaCard
                item={featuredMedia}
                theme="light"
                showExpand
                onClick={() => onOpenLightbox(divisionMedia, safeMediaIndex)}
                className="aspect-[16/10] w-full flex-1 min-h-[280px] sm:min-h-[360px]"
              />
            )}

            {/* Clickable Thumbnail Grid */}
            <div
              className={`grid grid-cols-2 gap-3 ${
                divisionMedia.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
              }`}
            >
              {divisionMedia.map((mediaItem, idx) => {
                const isActive = idx === safeMediaIndex;
                return (
                  <div key={mediaItem.id} className="flex flex-col gap-1.5">
                    <MediaCard
                      item={mediaItem}
                      theme="light"
                      variant="thumbnail"
                      active={isActive}
                      showCaption={false}
                      onClick={() => setActiveMediaIndex(idx)}
                      className="aspect-[4/3] w-full"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveMediaIndex(idx)}
                      className={`truncate text-left text-xs font-medium transition-colors ${
                        isActive
                          ? 'text-[#2563EB]'
                          : 'text-[#64748B] hover:text-[#0F172A]'
                      }`}
                    >
                      {mediaItem.title}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
