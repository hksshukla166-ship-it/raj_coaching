import React from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck, Compass, Target, Users } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/business';

const ICON_MAP = {
  compass: Compass,
  users: Users,
  book: BookOpenCheck,
  target: Target,
} as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="py-20 sm:py-28 bg-[#E50914] text-white relative overflow-hidden"
    >
      {/* Clean geometric tonal plane for editorial depth */}
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#A80000]/45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#A80000]/35 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.16em] uppercase text-white/85 mb-4">
              Why Choose Raj Coaching
            </p>
            <h2
              className="font-display font-extrabold uppercase text-white leading-[0.96] tracking-[-0.015em] headline-balance"
              style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.3rem)' }}
            >
              Built Around Student Confidence & Clarity.
            </h2>
          </div>
          <p className="text-lg text-white/90 max-w-md leading-relaxed">
            Four straightforward principles reflected in how students experience
            learning at our Budhapara coaching centre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey];
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-white text-[#171717] rounded-3xl p-8 sm:p-10 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between min-h-[250px]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-5xl sm:text-6xl font-extrabold text-[#E50914] leading-none tabular-nums">
                    {item.number}
                  </span>
                  <div className="w-13 h-13 rounded-2xl bg-red-50 text-[#E50914] flex items-center justify-center shrink-0 group-hover:bg-[#E50914] group-hover:text-white transition-colors duration-200">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-lg text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
