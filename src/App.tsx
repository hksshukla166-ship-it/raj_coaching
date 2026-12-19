import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AboutSection } from './components/AboutSection';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactSection } from './components/ContactSection';
import { CoursesSection } from './components/CoursesSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { BUSINESS } from './data/business';
import { auth } from './lib/firebase';
import { fetchPublishedCourses, fetchSiteConfig } from './lib/firestoreService';
import type { CourseRecord } from './types/models';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState<string | null>(null);

  const [bannerText, setBannerText] = useState<string>(BUSINESS.defaultCoursesNotice);
  const [hoursNote, setHoursNote] = useState<string>(BUSINESS.hoursNote);

  const [selectedCourse, setSelectedCourse] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadPublicContent = useCallback(async () => {
    setCoursesLoading(true);
    setCoursesError(null);
    try {
      const [publishedCourses, config] = await Promise.all([
        fetchPublishedCourses(),
        fetchSiteConfig().catch(() => null),
      ]);
      setCourses(publishedCourses);
      if (config?.coursesBannerText) setBannerText(config.coursesBannerText);
      if (config?.businessHoursNote) setHoursNote(config.businessHoursNote);
    } catch (error) {
      console.error('Failed to fetch published content:', error);
      setCoursesError('Unable to load courses right now.');
    } finally {
      setCoursesLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPublicContent();
  }, [loadPublicContent]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnquireForCourse = (courseName: string) => {
    if (courseName) setSelectedCourse(courseName);
    scrollToSection('#contact');
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#171717]">
        <Navbar onEnquireClick={() => scrollToSection('#contact')} />

        <main className="flex-1">
          <HeroSection
            hoursText={BUSINESS.hoursSummary}
            onExploreClick={() => scrollToSection('#courses')}
            onContactClick={() => scrollToSection('#contact')}
          />

          <AboutSection onContactClick={() => scrollToSection('#contact')} />

          <WhyChooseSection />

          <CoursesSection
            courses={courses}
            loading={coursesLoading}
            error={coursesError}
            emptyNoticeText={bannerText}
            onEnquireForCourse={handleEnquireForCourse}
            onOpenAdmin={() => setAdminOpen(true)}
          />

          <ReviewsSection />

          <ContactSection selectedCourse={selectedCourse} hoursNote={hoursNote} />
        </main>

        <Footer onOpenAdmin={() => setAdminOpen(true)} />

        <AdminDashboard
          open={adminOpen}
          user={user}
          authReady={authReady}
          currentBannerText={bannerText}
          currentHoursNote={hoursNote}
          onClose={() => setAdminOpen(false)}
          onDataChanged={() => void loadPublicContent()}
        />
      </div>
    </ErrorBoundary>
  );
}
