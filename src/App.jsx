import { useCallback, useEffect, useState } from 'react';
import BusinessShowcase from './components/BusinessShowcase';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroOverview from './components/HeroOverview';
import LightboxModal from './components/LightboxModal';
import Navbar from './components/Navbar';
import TravelGallery from './components/TravelGallery';
import TravelWorldMap from './components/TravelWorldMap';
import {
  INQUIRY_CATEGORIES,
  NAV_LINKS,
  TRAVEL_COUNTRIES,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState(NAV_LINKS[0].id);
  const [selectedCountryId, setSelectedCountryId] = useState(
    TRAVEL_COUNTRIES[0].id
  );
  const [inquiryCategory, setInquiryCategory] = useState(INQUIRY_CATEGORIES[0]);

  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    items: [],
    currentIndex: 0,
  });

  // Sync sticky header active indicator with scroll position via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const visibleRatios = new Map(sectionIds.map((id) => [id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        });

        let bestId = null;
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireDivision = useCallback(
    (category) => {
      setInquiryCategory(category);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleExploreCountryGallery = useCallback(
    (countryId) => {
      setSelectedCountryId(countryId);
      scrollToSection('travel-gallery');
    },
    [scrollToSection]
  );

  const handleOpenLightbox = useCallback((items, index = 0) => {
    setLightboxState({
      isOpen: true,
      items,
      currentIndex: index,
    });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleNavigateLightbox = useCallback((nextIndex) => {
    setLightboxState((prev) => ({ ...prev, currentIndex: nextIndex }));
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroOverview
          onNavigate={scrollToSection}
          onOpenLightbox={handleOpenLightbox}
        />

        <BusinessShowcase
          onInquireDivision={handleInquireDivision}
          onOpenLightbox={handleOpenLightbox}
        />

        <TravelWorldMap
          onExploreCountryGallery={handleExploreCountryGallery}
        />

        <TravelGallery
          selectedCountryId={selectedCountryId}
          onSelectCountry={setSelectedCountryId}
          onOpenLightbox={handleOpenLightbox}
        />

        <ContactSection selectedCategory={inquiryCategory} />
      </main>

      <Footer onNavigate={scrollToSection} />

      <LightboxModal
        isOpen={lightboxState.isOpen}
        items={lightboxState.items}
        currentIndex={lightboxState.currentIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </div>
  );
}
