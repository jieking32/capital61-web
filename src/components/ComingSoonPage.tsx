import React, { useState } from 'react';
import { Logo } from './Logo';
import { Phone, Mail, Copy, Check, ArrowRight } from 'lucide-react';

const CONTACT_PHONE_DISPLAY = '+61 422 138 768';
const CONTACT_PHONE_HREF = 'tel:+61422138768';
const CONTACT_EMAIL = 'steven@capital61.com.au';

export const ComingSoonPage: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F5F3EF] flex flex-col justify-between relative overflow-hidden selection:bg-[#D4B06A] selection:text-[#07080A]">
      {/* Subtle champagne radial ambient light */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[540px] pointer-events-none opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at 50% 28%, rgba(212, 176, 106, 0.2) 0%, rgba(212, 176, 106, 0.04) 48%, transparent 74%)',
        }}
      />

      {/* Quiet Top Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-8 pt-8 pb-4 flex items-center justify-between text-xs text-[#9A9CA3]">
        <span className="tracking-wide">Perth, Western Australia</span>
        <span className="font-mono tracking-tight text-[#F5F3EF]/75">capital61.com.au</span>
      </header>

      {/* Centerpiece */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 sm:px-8 py-12">
        <div className="w-full max-w-2xl mx-auto text-center">
          {/* Official Capital 61 Mark */}
          <div className="flex justify-center mb-8">
            <Logo size="xl" />
          </div>

          {/* Official Slogan */}
          <p className="text-xs sm:text-[13px] uppercase tracking-[0.28em] text-[#D4B06A] font-medium mb-8">
            BUILDING VALUE. CREATING PLACES.
          </p>

          {/* Minimalist Maintenance / Coming Soon Statement */}
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F3EF] leading-[1.1] text-balance">
            Coming Soon.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#9A9CA3] max-w-lg mx-auto leading-relaxed">
            Our digital platform is currently undergoing a scheduled upgrade. For project finance, commercial lending, or private mortgage enquiries, please contact our team directly.
          </p>

          {/* Hairline Contact Grid */}
          <div className="mt-12 py-8 border-y border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A9CA3] mb-2">
                Telephone
              </p>
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex items-center gap-2.5 text-base sm:text-lg font-mono tabular-nums font-medium text-[#F5F3EF] hover:text-[#D4B06A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4B06A] shrink-0" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A9CA3] mb-2">
                Email
              </p>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Capital 61 Enquiry')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-base sm:text-lg font-medium text-[#F5F3EF] hover:text-[#D4B06A] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#D4B06A] shrink-0" />
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-full text-[#9A9CA3] hover:text-[#D4B06A] hover:bg-white/[0.05] transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[#D4B06A]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Primary Email CTA */}
          <div className="mt-10 flex justify-center">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Capital 61 — Financing Enquiry')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-[#07080A] bg-[#D4B06A] hover:bg-[#E5C787] transition-colors inline-flex items-center gap-2"
            >
              <span>Email Our Advisory Desk</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-8 py-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9A9CA3]/80">
        <p>Suite 2, 271 Selby Street, Churchlands, WA 6018 · Mon–Fri | 9:00 AM – 5:00 PM AWST</p>
        <p>© {new Date().getFullYear()} Capital 61 Pty Ltd</p>
      </footer>
    </div>
  );
};
