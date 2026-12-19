import React from 'react';
import { ArrowUpRight, Lock, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/business';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#A80000] text-white">
      <div className="bg-[#E50914]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white"
            >
              RAJ COACHING
            </a>
            <p className="mt-4 text-base text-white/90 leading-relaxed max-w-sm">
              A supportive coaching centre in Budhapara, Raipur led by{' '}
              {BUSINESS.teacher}.
            </p>
            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#E50914] text-sm font-bold hover:bg-neutral-100 transition-colors"
            >
              Read Google Reviews
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/80 mb-4">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-base font-semibold text-white/95 hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/80 mb-4">
              Contact &amp; Location
            </p>
            <div className="flex items-start gap-3 text-white/95">
              <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-base leading-relaxed">
                {BUSINESS.addressLine1}
                <br />
                {BUSINESS.addressLine2}
              </p>
            </div>
            <div className="flex items-center gap-3 text-white/95">
              <Phone className="w-5 h-5 shrink-0" />
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="text-lg font-bold hover:underline tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
            <p className="text-sm text-white/85 pt-1">{BUSINESS.hoursNote}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/90">
        <p>© {new Date().getFullYear()} {BUSINESS.name}. Raipur, Chhattisgarh.</p>
        <button
          type="button"
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold transition-colors cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" />
          Admin Portal
        </button>
      </div>
    </footer>
  );
}
