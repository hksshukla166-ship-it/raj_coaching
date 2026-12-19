import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/business';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onContactClick: () => void;
}

const APPROACH_ITEMS = [
  {
    index: '01',
    title: 'Learning Environment',
    detail:
      'A calm, welcoming classroom setting in Budhapara designed to help students stay focused and ask questions comfortably.',
  },
  {
    index: '02',
    title: 'Personal Guidance',
    detail:
      'Supportive, attentive mentorship centered around each student’s understanding rather than rushing through lessons.',
  },
  {
    index: '03',
    title: 'Student-Focused Approach',
    detail:
      'Described in Google reviews as cooperative, friendly, and humble — putting student confidence at the heart of every session.',
  },
];

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left media composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="rounded-3xl overflow-hidden bg-white border border-neutral-200 aspect-[4/3]">
              <SafeImage
                src={IMAGES.aboutMentorship}
                alt="Teacher providing personal academic guidance to a student"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
              <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-neutral-200 bg-white aspect-[16/10] sm:aspect-auto">
                <SafeImage
                  src={IMAGES.learningEnvironment}
                  alt="Clean, sunlit classroom space at Raj Coaching"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 rounded-2xl bg-[#171717] text-white p-6 flex flex-col justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-400">
                  Teacher Introduction
                </p>
                <div className="mt-6">
                  <p className="font-display text-3xl font-extrabold leading-none">
                    {BUSINESS.teacher}
                  </p>
                  <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                    Guiding students at Raj Coaching, Budhapara, Raipur.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right editorial copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-bold tracking-[0.16em] uppercase text-[#E50914] mb-4">
              About Raj Coaching
            </p>
            <h2
              className="font-display font-extrabold uppercase text-[#171717] leading-[0.98] tracking-[-0.015em] headline-balance"
              style={{ fontSize: 'clamp(2.6rem, 4.6vw, 4.2rem)' }}
            >
              More Than Just a Coaching Centre.
            </h2>

            <p className="mt-6 text-lg sm:text-xl text-neutral-700 leading-relaxed">
              At Raj Coaching, we believe that the right guidance and a supportive
              learning environment can make a meaningful difference in every
              student&apos;s academic journey.
            </p>

            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Located in Budhapara, Raipur, Raj Coaching is led by{' '}
              <span className="font-semibold text-[#171717]">{BUSINESS.teacher}</span>.
              Students who visit value the approachable, respectful, and cooperative
              style of teaching that makes asking doubts simple and learning steady.
            </p>

            <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
              {APPROACH_ITEMS.map((item) => (
                <div key={item.index} className="py-6 flex items-start gap-5">
                  <span className="font-display text-3xl font-extrabold text-[#E50914] leading-none tabular-nums shrink-0 pt-0.5">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-base text-neutral-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 text-base font-bold text-[#E50914] hover:text-[#A80000] transition-colors cursor-pointer group"
              >
                Speak with Raj Coaching directly
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
