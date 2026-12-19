import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  GraduationCap,
  MessageCircle,
  Phone,
  Settings2,
} from 'lucide-react';
import { buildWhatsAppLink, BUSINESS } from '../data/business';
import type { CourseRecord } from '../types/models';

interface CoursesSectionProps {
  courses: CourseRecord[];
  loading: boolean;
  error: string | null;
  emptyNoticeText: string;
  onEnquireForCourse: (courseName: string) => void;
  onOpenAdmin: () => void;
}

export function CoursesSection({
  courses,
  loading,
  error,
  emptyNoticeText,
  onEnquireForCourse,
  onOpenAdmin,
}: CoursesSectionProps) {
  return (
    <section id="courses" className="py-20 sm:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.16em] uppercase text-[#E50914] mb-4">
              Courses &amp; Batches
            </p>
            <h2
              className="font-display font-extrabold uppercase text-[#171717] leading-[0.96] tracking-[-0.015em] headline-balance"
              style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.3rem)' }}
            >
              Find Your Path to Success.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 rounded-xl border border-neutral-200 text-sm font-semibold text-neutral-700 hover:border-[#E50914] hover:text-[#E50914] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Settings2 className="w-4 h-4" />
            Manage Courses
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((key) => (
              <div
                key={key}
                className="h-72 rounded-3xl bg-[#FAFAFA] border border-neutral-200 animate-pulse p-8"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-neutral-200 bg-[#FAFAFA] p-8 sm:p-12 text-center">
            <h3 className="font-display text-3xl font-bold text-[#171717]">
              Unable to Load Published Courses Right Now
            </h3>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto">
              Please reach out directly to {BUSINESS.name} for current batch and
              subject details.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E50914] text-white font-bold hover:bg-[#A80000] transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onEnquireForCourse('')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-neutral-300 text-[#171717] font-bold hover:border-[#171717] transition-colors cursor-pointer"
              >
                Send Enquiry
              </button>
            </div>
          </div>
        ) : courses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-[#FAFAFA] border border-neutral-200 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E50914] mb-3">
                Direct Admissions Enquiry
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-[#171717] leading-[1.02]">
                Contact Us for Available Courses &amp; Batch Details.
              </h3>
              <p className="mt-5 text-lg text-neutral-600 leading-relaxed max-w-2xl">
                {emptyNoticeText}
              </p>
              <p className="mt-4 text-sm text-neutral-500">
                Course names, subjects, durations, and class levels are managed
                directly from the admin dashboard and published here once updated.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3.5">
              <button
                type="button"
                onClick={() => onEnquireForCourse('General Course Enquiry')}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#E50914] text-white text-base font-bold hover:bg-[#A80000] active:scale-[0.98] transition-all cursor-pointer"
              >
                Submit Course Enquiry
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#171717] text-white text-base font-bold hover:bg-neutral-800 transition-colors tabular-nums"
              >
                <Phone className="w-5 h-5" />
                Call {BUSINESS.phoneDisplay}
              </a>

              <a
                href={buildWhatsAppLink(
                  'Hello Raj Coaching, please share details about your available courses and timings in Budhapara, Raipur.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white border-2 border-neutral-200 text-[#171717] text-base font-bold hover:border-[#E50914] hover:text-[#E50914] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map((course, idx) => (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-3xl bg-[#FAFAFA] border border-neutral-200 p-8 hover:border-[#E50914] transition-colors duration-200"
              >
                <div>
                  {(course.classLevel || course.duration) && (
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#E50914] mb-4">
                      {course.classLevel && <span>{course.classLevel}</span>}
                      {course.classLevel && course.duration && (
                        <span aria-hidden="true" className="text-neutral-300">
                          ·
                        </span>
                      )}
                      {course.duration && (
                        <span className="inline-flex items-center gap-1 text-neutral-600">
                          <Clock className="w-3.5 h-3.5" />
                          {course.duration}
                        </span>
                      )}
                    </div>
                  )}

                  <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#171717] group-hover:text-[#E50914] transition-colors">
                    {course.title}
                  </h3>

                  <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                    {course.description}
                  </p>

                  {course.subjects && (
                    <div className="mt-6 pt-5 border-t border-neutral-200">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-[#E50914]" />
                        Subjects
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-[#171717] leading-relaxed">
                        {course.subjects}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onEnquireForCourse(course.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#171717] text-white text-sm font-bold hover:bg-[#E50914] transition-colors cursor-pointer"
                  >
                    Enquire Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
