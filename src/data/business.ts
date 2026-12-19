export const BUSINESS = {
  name: 'Raj Coaching',
  nameUpper: 'RAJ COACHING',
  category: 'Coaching Center',
  teacher: 'Raj Dewangan Sir',
  addressLine1: 'Unnamed Road, Budhapara',
  addressLine2: 'Raipur, Chhattisgarh 492001, India',
  fullAddress: 'Unnamed Road, Budhapara, Raipur, Chhattisgarh 492001, India',
  phoneDisplay: '099770 45133',
  phoneTel: '+919977045133',
  whatsappNumber: '919977045133',
  hoursSummary: 'Open until 8 PM',
  hoursNote: 'Open until 8 PM (as per provided Google listing).',
  googleReviewCount: 16,
  googleReviewsUrl:
    'https://www.google.com/search?q=Raj+Coaching+Budhapara+Raipur+Chhattisgarh+reviews',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Raj+Coaching+Budhapara+Raipur+Chhattisgarh+492001',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Budhapara%2C%20Raipur%2C%20Chhattisgarh%20492001%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  defaultCoursesNotice:
    'Course schedules, subjects, and batch details are updated directly by Raj Coaching. Contact Raj Dewangan Sir by phone, WhatsApp, or the enquiry form below for current admissions information.',
  adminEmailHint: 'hksshukla166@gmail.com',
} as const;

export const VERIFIED_REVIEWS = [
  {
    id: 'review-1',
    quote: 'Raj dewangan sir is very great, humble, and very good teacher.',
    source: 'Google review',
    attribution: 'Student / Parent feedback',
  },
  {
    id: 'review-2',
    quote: 'Very Cooperative and Friendly Teacher.',
    source: 'Google review',
    attribution: 'Student / Parent feedback',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Personal Guidance',
    description: 'A supportive approach towards students and their learning journey.',
    iconKey: 'compass',
  },
  {
    number: '02',
    title: 'Friendly Environment',
    description: 'A welcoming and cooperative atmosphere.',
    iconKey: 'users',
  },
  {
    number: '03',
    title: 'Teacher Support',
    description: 'Learn with guidance from Raj Dewangan Sir.',
    iconKey: 'book',
  },
  {
    number: '04',
    title: 'Student Focus',
    description: 'Encouraging students to develop confidence and improve their understanding.',
    iconKey: 'target',
  },
] as const;

export const IMAGES = {
  heroClassroom: '/src/assets/images/hero_raj_classroom_1797669517039.jpg',
  aboutMentorship: '/src/assets/images/about_mentorship_1797669520509.jpg',
  learningEnvironment: '/src/assets/images/learning_environment_1797669520383.jpg',
  studentFocus: '/src/assets/images/student_focus_study_1797669520130.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export function buildWhatsAppLink(message?: string): string {
  const defaultMsg =
    'Hello Raj Coaching, I would like to enquire about coaching details in Budhapara, Raipur.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}
