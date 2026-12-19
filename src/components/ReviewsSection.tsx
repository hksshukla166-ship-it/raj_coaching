import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Quote } from 'lucide-react';
import { BUSINESS, IMAGES, VERIFIED_REVIEWS } from '../data/business';
import { SafeImage } from './SafeImage';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#FAFAFA] border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.16em] uppercase text-[#E50914] mb-4">
              Google Reviews
            </p>
            <h2
              className="font-display font-extrabold uppercase text-[#171717] leading-[0.96] tracking-[-0.015em] headline-balance"
              style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.3rem)' }}
            >
              Trust Built Through Learning.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="font-display text-5xl font-extrabold text-[#E50914] leading-none tabular-nums">
                {BUSINESS.googleReviewCount}
              </p>
              <p className="mt-1 text-sm font-semibold text-neutral-600">
                Google reviews
              </p>
            </div>
            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E50914] text-white text-sm font-bold uppercase tracking-wide hover:bg-[#A80000] transition-colors whitespace-nowrap shrink-0"
            >
              Read Google Reviews
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-7 justify-between">
            {VERIFIED_REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex-1 rounded-3xl bg-white border border-neutral-200 p-8 sm:p-10 flex flex-col justify-between hover:border-[#E50914]/50 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-[#E50914] flex items-center justify-center mb-6">
                    <Quote className="w-5 h-5" />
                  </div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#171717] leading-[1.12] tracking-[-0.01em]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-8 pt-5 border-t border-neutral-100 flex items-center justify-between gap-4 text-sm">
                  <span className="font-semibold text-[#171717]">
                    {review.attribution}
                  </span>
                  <span className="text-neutral-500">{review.source}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-3xl overflow-hidden bg-white border border-neutral-200 relative aspect-[3/4] lg:aspect-auto lg:min-h-[480px]"
          >
            <SafeImage
              src={IMAGES.studentFocus}
              alt="Students studying attentively at a desk"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                Verified Google Listing
              </p>
              <p className="mt-1 font-display text-3xl font-bold leading-tight">
                Read all {BUSINESS.googleReviewCount} student reviews directly on Google.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
