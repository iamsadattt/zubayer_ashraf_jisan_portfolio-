import { MapPin } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS, PROFILE } from '../data/portfolioData';

/**
 * Minimal Executive Footer — Deep Midnight Navy (#0F1C2E)
 */
export default function Footer({ onNavigate }) {
  const handleLinkClick = (sectionId) => {
    if (onNavigate) {
      onNavigate(sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#0F1C2E] text-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
          {/* Brand Signature & Address */}
          <div className="max-w-xl">
            <p className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC]">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 flex items-start gap-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>{CONTACT_INFO.address}</span>
            </p>
          </div>

          {/* Quick Section Anchor Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            © 2026 {PROFILE.fullName} · {PROFILE.businessName}
          </p>
          <p>{PROFILE.heroEyebrow}</p>
        </div>
      </div>
    </footer>
  );
}
