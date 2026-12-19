import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/business';

interface NavbarProps {
  onEnquireClick: () => void;
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-neutral-200'
            : 'bg-white border-neutral-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] whitespace-nowrap shrink-0 hover:text-[#E50914] transition-colors"
          >
            RAJ <span className="text-[#E50914]">COACHING</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="relative py-1 text-sm font-semibold text-[#171717]/80 hover:text-[#E50914] transition-colors whitespace-nowrap shrink-0 group"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E50914] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onEnquireClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#E50914] text-white text-sm font-bold tracking-wide hover:bg-[#A80000] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Enquire Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-neutral-200 text-[#171717] hover:border-[#E50914] hover:text-[#E50914] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#171717]/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-white p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
                  <span className="font-display text-2xl font-extrabold tracking-tight text-[#171717]">
                    RAJ <span className="text-[#E50914]">COACHING</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-xl border border-neutral-200 flex items-center justify-center text-[#171717] hover:border-[#E50914] hover:text-[#E50914] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.2 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="py-3.5 px-3 rounded-xl text-lg font-bold text-[#171717] hover:bg-red-50 hover:text-[#E50914] transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-semibold text-neutral-400 tabular-nums">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onEnquireClick();
                  }}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#E50914] text-white text-base font-bold hover:bg-[#A80000] transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
                <p className="mt-4 text-xs text-neutral-500 text-center">
                  Budhapara, Raipur · Chhattisgarh
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
