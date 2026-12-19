import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppLink, BUSINESS } from '../data/business';
import { submitEnquiry, validateEnquiryInput } from '../lib/firestoreService';

interface ContactSectionProps {
  selectedCourse: string;
  hoursNote: string;
}

export function ContactSection({ selectedCourse, hoursNote }: ContactSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseInterested, setCourseInterested] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (selectedCourse) {
      setCourseInterested(selectedCourse);
      setSubmittedSuccess(false);
    }
  }, [selectedCourse]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedSuccess(false);

    const validationError = validateEnquiryInput({
      studentName,
      phone,
      courseInterested,
      message,
    });

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      await submitEnquiry({
        studentName,
        phone,
        courseInterested,
        message,
      });
      setStudentName('');
      setPhone('');
      setCourseInterested('');
      setMessage('');
      setSubmittedSuccess(true);
    } catch (err) {
      console.error('Failed to submit enquiry:', err);
      setFormError(
        `We could not send your enquiry right now. Please call ${BUSINESS.phoneDisplay} or reach us on WhatsApp.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-sm font-bold tracking-[0.16em] uppercase text-[#E50914] mb-4">
            Contact Raj Coaching
          </p>
          <h2
            className="font-display font-extrabold uppercase text-[#171717] leading-[0.96] tracking-[-0.015em] headline-balance"
            style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.3rem)' }}
          >
            Let&apos;s Start Your Learning Journey.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: business details + actions + embedded map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="rounded-3xl bg-[#FAFAFA] border border-neutral-200 p-8 sm:p-10">
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#171717]">
                {BUSINESS.nameUpper}
              </h3>

              <div className="mt-7 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-[#E50914] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
                      Address
                    </p>
                    <p className="mt-1 text-base sm:text-lg font-semibold text-[#171717] leading-snug">
                      {BUSINESS.addressLine1}
                      <br />
                      {BUSINESS.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-[#E50914] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
                      Phone
                    </p>
                    <a
                      href={`tel:${BUSINESS.phoneTel}`}
                      className="mt-1 inline-block text-xl font-bold text-[#171717] hover:text-[#E50914] transition-colors tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-[#E50914] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
                      Business Hours
                    </p>
                    <p className="mt-1 text-base sm:text-lg font-semibold text-[#171717]">
                      {hoursNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#E50914] text-white text-sm font-bold hover:bg-[#A80000] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#171717] text-white text-sm font-bold hover:bg-neutral-800 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-neutral-100">
              <div className="aspect-[16/10] w-full">
                <iframe
                  title="Raj Coaching location map in Budhapara, Raipur"
                  src={BUSINESS.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="bg-[#FAFAFA] border-t border-neutral-200 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#171717]">
                  Budhapara, Raipur, Chhattisgarh 492001
                </p>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E50914] hover:text-[#A80000] transition-colors whitespace-nowrap"
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: validated enquiry form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-3xl bg-[#171717] text-white p-8 sm:p-10 lg:p-12"
          >
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
              Send an Enquiry
            </h3>
            <p className="mt-2.5 text-base text-neutral-300 leading-relaxed">
              Fill in your details and Raj Coaching will get back to you with batch
              and guidance information.
            </p>

            {submittedSuccess && (
              <div
                role="status"
                className="mt-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Enquiry received</p>
                  <p className="mt-1 text-sm text-neutral-200 leading-relaxed">
                    Thank you for contacting Raj Coaching. We have saved your message
                    and you can also call {BUSINESS.phoneDisplay} for a quick response.
                  </p>
                </div>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="mt-6 rounded-2xl bg-red-950/70 border border-red-400/50 p-4 text-sm font-medium text-red-100"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="studentName"
                  className="block text-sm font-semibold text-neutral-200 mb-2"
                >
                  Student Name <span className="text-[#E50914]">*</span>
                </label>
                <input
                  id="studentName"
                  name="studentName"
                  type="text"
                  required
                  maxLength={100}
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter student's full name"
                  className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-base text-white placeholder:text-neutral-400 focus:border-[#E50914] focus:bg-white/15 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-neutral-200 mb-2"
                >
                  Phone Number <span className="text-[#E50914]">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 099770 45133"
                  className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-base text-white placeholder:text-neutral-400 focus:border-[#E50914] focus:bg-white/15 focus:outline-none transition-colors tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="courseInterested"
                  className="block text-sm font-semibold text-neutral-200 mb-2"
                >
                  Course Interested In
                </label>
                <input
                  id="courseInterested"
                  name="courseInterested"
                  type="text"
                  maxLength={120}
                  value={courseInterested}
                  onChange={(e) => setCourseInterested(e.target.value)}
                  placeholder="Class level, subject, or general enquiry"
                  className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-base text-white placeholder:text-neutral-400 focus:border-[#E50914] focus:bg-white/15 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-neutral-200 mb-2"
                >
                  Message <span className="text-[#E50914]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  maxLength={1200}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your questions about timings, classes, or guidance..."
                  className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-base text-white placeholder:text-neutral-400 focus:border-[#E50914] focus:bg-white/15 focus:outline-none transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#E50914] text-white text-base font-bold hover:bg-[#A80000] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
