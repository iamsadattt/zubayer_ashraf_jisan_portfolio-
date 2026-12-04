import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_INFO,
  INQUIRY_CATEGORIES,
  PROFILE,
} from '../data/portfolioData';

/**
 * Section 5: Contact & Business Inquiry (#contact)
 * Light Alabaster (#F8FAFC) surface with 12-col Bento Contact Stack & Form.
 */
export default function ContactSection({ selectedCategory }) {
  const [formState, setFormState] = useState({
    category: selectedCategory || INQUIRY_CATEGORIES[0],
    fullName: '',
    company: '',
    phone: '',
    city: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  // Sync dropdown when user clicks contextual CTA in Business Showcase
  useEffect(() => {
    if (selectedCategory && INQUIRY_CATEGORIES.includes(selectedCategory)) {
      setFormState((prev) => ({ ...prev, category: selectedCategory }));
    }
  }, [selectedCategory]);

  const handleFieldChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formState.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formState.phone.trim()) {
      nextErrors.phone = 'Please enter a phone or WhatsApp number.';
    }
    if (!formState.message.trim()) {
      nextErrors.message = 'Please include brief order details or your inquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedMessage = () => {
    const lines = [
      `Hello ${PROFILE.fullName} (${PROFILE.businessName}),`,
      '',
      `Inquiry Category: ${formState.category}`,
      `Name: ${formState.fullName.trim()}`,
      formState.company.trim()
        ? `Shop / Company: ${formState.company.trim()}`
        : null,
      `Phone / WhatsApp: ${formState.phone.trim()}`,
      formState.city.trim() ? `City / Area: ${formState.city.trim()}` : null,
      '',
      'Order Details / Message:',
      formState.message.trim(),
    ].filter((line) => line !== null);

    return lines.join('\n');
  };

  const handleSendWhatsApp = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const text = encodeURIComponent(buildFormattedMessage());
    const waUrl = `https://wa.me/${CONTACT_INFO.primaryPhone.whatsapp}?text=${text}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setFeedback({
      channel: 'WhatsApp',
      text: `Formatted your ${formState.category} inquiry and opened WhatsApp (${CONTACT_INFO.primaryPhone.display}).`,
    });
  };

  const handleSendEmail = () => {
    if (!validateForm()) return;

    const subject = encodeURIComponent(
      `Business Inquiry: ${formState.category} — ${formState.fullName.trim()}`
    );
    const body = encodeURIComponent(buildFormattedMessage());
    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;

    setFeedback({
      channel: 'Email',
      text: `Prepared your ${formState.category} inquiry email for ${CONTACT_INFO.email}.`,
    });
  };

  const phoneCards = [CONTACT_INFO.primaryPhone, CONTACT_INFO.secondaryPhone];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F8FAFC] py-16 text-[#0F172A] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column (5 cols): Direct Contact Bento Stack */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold tracking-wide text-[#2563EB]">
              Direct Business Desk · {PROFILE.businessName}
            </span>

            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
            >
              Inquire About Wholesale Orders or Partnerships
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Reach out directly via phone, WhatsApp, or email for wholesale
              pricing, recurring retail stock supply, or store visits in
              Munshiganj.
            </p>

            {/* Stacked Contact Bento Cards */}
            <div className="mt-6 space-y-3.5">
              {phoneCards.map((phoneItem) => (
                <div
                  key={phoneItem.tel}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs transition-colors hover:border-[#CBD5E1] sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">
                        {phoneItem.label}
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold text-[#0F172A]">
                        {phoneItem.display}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:shrink-0">
                    <a
                      href={`tel:${phoneItem.tel}`}
                      className="inline-flex items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
                    >
                      Call
                    </a>
                    <a
                      href={`https://wa.me/${phoneItem.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#DBEAFE]"
                    >
                      <MessageSquare className="h-3 w-3" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}

              {/* Email Card */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs transition-colors hover:border-[#BFDBFE] sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B]">
                      Email Address
                    </p>
                    <p className="mt-0.5 truncate font-display text-base font-semibold text-[#0F172A]">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#64748B]" />
              </a>

              {/* Store Location Card */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      Store Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-snug text-[#0F172A]">
                      {CONTACT_INFO.address}
                    </p>
                    <a
                      href={CONTACT_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Social Profile Links */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium text-[#64748B]">
                Social Profiles:
              </span>
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-xs transition-colors hover:border-[#BFDBFE] hover:text-[#2563EB]"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3 w-3 text-[#64748B]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column (7 cols): Interactive Inquiry Form Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="border-b border-[#E2E8F0] pb-5">
              <h3 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                Send a Structured Trade Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Complete your order or partnership details below and dispatch
                instantly via WhatsApp or Email.
              </p>
            </div>

            {feedback && (
              <div
                role="status"
                className="mt-5 flex items-start justify-between gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-sm text-[#1E3A8A]"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div>
                    <p className="font-semibold">
                      Inquiry Prepared via {feedback.channel}
                    </p>
                    <p className="mt-0.5 text-xs text-[#1D4ED8]">
                      {feedback.text}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFeedback(null)}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            <form onSubmit={handleSendWhatsApp} noValidate className="mt-6 space-y-5">
              {/* Inquiry Category */}
              <div>
                <label
                  htmlFor="inquiry-category"
                  className="block text-xs font-semibold tracking-wide text-[#334155] uppercase"
                >
                  Inquiry Category
                </label>
                <select
                  id="inquiry-category"
                  value={formState.category}
                  onChange={(e) => handleFieldChange('category', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                >
                  {INQUIRY_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name & Shop/Company Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold tracking-wide text-[#334155] uppercase"
                  >
                    Your Full Name <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="e.g. Tariqul Islam"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:bg-white focus:outline-none ${
                      errors.fullName
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#CBD5E1] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-company"
                    className="block text-xs font-semibold tracking-wide text-[#334155] uppercase"
                  >
                    Shop / Company Name{' '}
                    <span className="font-normal text-[#64748B] normal-case">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="inquiry-company"
                    type="text"
                    value={formState.company}
                    onChange={(e) => handleFieldChange('company', e.target.value)}
                    placeholder="e.g. Bhai Bhai Store"
                    className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Phone & City Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-semibold tracking-wide text-[#334155] uppercase"
                  >
                    Phone or WhatsApp Number{' '}
                    <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="e.g. +880 1XXX-XXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:bg-white focus:outline-none ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#CBD5E1] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-city"
                    className="block text-xs font-semibold tracking-wide text-[#334155] uppercase"
                  >
                    City / Area
                  </label>
                  <input
                    id="inquiry-city"
                    type="text"
                    value={formState.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    placeholder="e.g. Sirajdikhan, Munshiganj"
                    className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Order Details / Message */}
              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold tracking-wide text-[#334155] uppercase"
                >
                  Order Details or Message{' '}
                  <span className="text-[#2563EB]">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Share product quantities, required items (grocery, stationery, or hardware), delivery schedule, or partnership proposal..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full resize-y rounded-xl border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:bg-white focus:outline-none ${
                    errors.message
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#CBD5E1] focus:border-[#2563EB]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#0F1C2E] bg-white px-5 py-3 text-sm font-semibold text-[#0F1C2E] transition-colors duration-200 hover:bg-[#0F1C2E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1C2E]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
