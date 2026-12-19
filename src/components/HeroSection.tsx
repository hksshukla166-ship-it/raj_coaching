import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/business';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  hoursText: string;
  onExploreClick: () => void;
  onContactClick: () => void;
}

export function HeroSection({
  hoursText,
  onExploreClick,
  onContactClick,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-white overflow-hidden border-b border-neutral-200"
    >
      {/* Subtle architectural red backdrop plane on the right */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 right-0 w-[34%] h-full bg-[#E50914]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 right-[34%] w-24 h-24 bg-[#A80000]/10"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-bold tracking-[0.16em] uppercase text-[#E50914] mb-5"
            >
              Raipur&apos;s Learning Destination
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold text-[#171717] uppercase leading-[0.95] tracking-[-0.02em] headline-balance"
              style={{ fontSize: 'clamp(3.15rem, 6.2vw, 5.5rem)' }}
            >
              Build Your Future.
              <br />
              Start With <span className="text-[#E50914]">Raj.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-xl"
            >
              Learn with the right guidance, build confidence and take the next step
              towards your academic goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#E50914] text-white text-base font-bold hover:bg-[#A80000] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Coaching
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white border-2 border-[#171717] text-[#171717] text-base font-bold hover:bg-[#171717] hover:text-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-10 pt-6 border-t border-neutral-200 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#171717]"
            >
              <span className="tracking-wider uppercase font-extrabold">
                Raj Coaching
              </span>
              <span aria-hidden="true" className="text-[#E50914]">
                ·
              </span>
              <span className="tracking-wide uppercase text-neutral-600">
                Raipur, Chhattisgarh
              </span>
            </motion.div>
          </div>

          {/* Right editorial image frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex"
          >
            <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl bg-neutral-100 aspect-[4/3] lg:aspect-auto lg:min-h-[470px]">
              <SafeImage
                src={IMAGES.heroClassroom}
                alt="Teacher guiding Indian students in a bright classroom at Raj Coaching in Raipur"
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
                    Guidance by
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {BUSINESS.teacher}
                  </p>
                </div>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E50914] text-white text-sm font-bold hover:bg-[#A80000] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width verified essentials strip below the hero split */}
      <div className="relative bg-[#FAFAFA] border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
              Location
            </p>
            <p className="mt-1 text-base sm:text-lg font-bold text-[#171717]">
              Budhapara, Raipur
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
              Business Hours
            </p>
            <p className="mt-1 text-base sm:text-lg font-bold text-[#171717]">
              {hoursText}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
              Google Reviews
            </p>
            <p className="mt-1 text-base sm:text-lg font-bold text-[#171717] tabular-nums">
              {BUSINESS.googleReviewCount} Google reviews
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
              Direct Contact
            </p>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-1 inline-block text-base sm:text-lg font-bold text-[#E50914] hover:text-[#A80000] transition-colors tabular-nums"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
