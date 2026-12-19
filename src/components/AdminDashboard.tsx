import React, { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Inbox,
  LogOut,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
  Save,
  Settings,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppLink, BUSINESS } from '../data/business';
import { auth, googleProvider } from '../lib/firebase';
import {
  checkIsAdminUser,
  createCourse,
  fetchAllCoursesForAdmin,
  fetchEnquiriesForAdmin,
  removeCourse,
  removeEnquiry,
  saveSiteConfig,
  updateCourse,
  updateEnquiryStatus,
  validateCourseInput,
} from '../lib/firestoreService';
import type {
  CourseInput,
  CourseRecord,
  EnquiryRecord,
  EnquiryStatus,
} from '../types/models';

interface AdminDashboardProps {
  open: boolean;
  user: User | null;
  authReady: boolean;
  currentBannerText: string;
  currentHoursNote: string;
  onClose: () => void;
  onDataChanged: () => void;
}

type AdminTab = 'courses' | 'enquiries' | 'settings';

const EMPTY_COURSE: CourseInput = {
  title: '',
  description: '',
  subjects: '',
  duration: '',
  classLevel: '',
  order: 0,
  published: true,
};

function formatDate(ts: EnquiryRecord['createdAt']): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  try {
    return ts.toDate().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Recent';
  }
}

export function AdminDashboard({
  open,
  user,
  authReady,
  currentBannerText,
  currentHoursNote,
  onClose,
  onDataChanged,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('courses');
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [checkingRole, setCheckingRole] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [courseForm, setCourseForm] = useState<CourseInput>(EMPTY_COURSE);
  const [savingCourse, setSavingCourse] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [bannerText, setBannerText] = useState(currentBannerText);
  const [hoursNote, setHoursNote] = useState(currentHoursNote);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setBannerText(currentBannerText);
    setHoursNote(currentHoursNote);
  }, [currentBannerText, currentHoursNote]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    let active = true;
    if (!open || !authReady) return;
    if (!user) {
      setIsAdmin(false);
      setCourses([]);
      setEnquiries([]);
      return;
    }

    setCheckingRole(true);
    checkIsAdminUser(user.uid, user.email, user.emailVerified)
      .then((allowed) => {
        if (!active) return;
        setIsAdmin(allowed);
      })
      .finally(() => {
        if (active) setCheckingRole(false);
      });

    return () => {
      active = false;
    };
  }, [open, authReady, user]);

  const loadAdminData = async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    setActionError(null);
    try {
      const [allCourses, allEnquiries] = await Promise.all([
        fetchAllCoursesForAdmin(),
        fetchEnquiriesForAdmin(),
      ]);
      setCourses(allCourses);
      setEnquiries(allEnquiries);
    } catch (err) {
      console.error('Admin load error:', err);
      setActionError('Could not load dashboard records. Please verify your admin permissions.');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (open && isAdmin) {
      void loadAdminData();
    }
  }, [open, isAdmin]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Sign in failed:', err);
      setAuthError('Google sign-in was cancelled or failed. Please try again.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAdmin(false);
    setActionMsg(null);
  };

  const startNewCourse = () => {
    setEditingId(null);
    setCourseForm({ ...EMPTY_COURSE, order: courses.length });
    setShowForm(true);
    setActionError(null);
    setActionMsg(null);
  };

  const startEditCourse = (c: CourseRecord) => {
    setEditingId(c.id);
    setCourseForm({
      title: c.title,
      description: c.description,
      subjects: c.subjects,
      duration: c.duration,
      classLevel: c.classLevel,
      order: c.order,
      published: c.published,
    });
    setShowForm(true);
    setActionError(null);
    setActionMsg(null);
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setActionMsg(null);
    const err = validateCourseInput(courseForm);
    if (err) {
      setActionError(err);
      return;
    }

    setSavingCourse(true);
    try {
      if (editingId) {
        await updateCourse(editingId, courseForm);
        setActionMsg('Course updated.');
      } else {
        await createCourse(courseForm);
        setActionMsg('Course added.');
      }
      setShowForm(false);
      setEditingId(null);
      setCourseForm(EMPTY_COURSE);
      await loadAdminData();
      onDataChanged();
    } catch (error) {
      console.error('Save course failed:', error);
      setActionError('Unable to save course. Please check fields and try again.');
    } finally {
      setSavingCourse(false);
    }
  };

  const handleDeleteCourse = async (id: string) => {
    setActionError(null);
    setActionMsg(null);
    try {
      await removeCourse(id);
      setActionMsg('Course deleted.');
      await loadAdminData();
      onDataChanged();
    } catch (error) {
      console.error('Delete course failed:', error);
      setActionError('Unable to delete course.');
    }
  };

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    setActionError(null);
    try {
      await updateEnquiryStatus(id, status);
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item)),
      );
    } catch (error) {
      console.error('Status update failed:', error);
      setActionError('Unable to update enquiry status.');
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    setActionError(null);
    try {
      await removeEnquiry(id);
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error('Delete enquiry failed:', error);
      setActionError('Unable to delete enquiry.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setActionMsg(null);
    if (bannerText.trim().length < 5) {
      setActionError('Courses enquiry notice must be at least 5 characters.');
      return;
    }
    if (hoursNote.trim().length < 3) {
      setActionError('Business hours note must be at least 3 characters.');
      return;
    }
    setSavingSettings(true);
    try {
      await saveSiteConfig({
        coursesBannerText: bannerText,
        businessHoursNote: hoursNote,
      });
      setActionMsg('Site notice updated.');
      onDataChanged();
    } catch (error) {
      console.error('Settings save failed:', error);
      setActionError('Unable to save settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#171717]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-neutral-200 flex items-center justify-between gap-4 bg-[#FAFAFA]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E50914]">
                  Raj Coaching Admin
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#171717]">
                  Courses &amp; Enquiries Dashboard
                </h2>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {user && (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-neutral-200 text-xs font-bold text-neutral-700 hover:border-[#E50914] hover:text-[#E50914] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close admin dashboard"
                  className="w-10 h-10 rounded-xl border border-neutral-200 flex items-center justify-center text-[#171717] hover:border-[#E50914] hover:text-[#E50914] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              {!authReady || checkingRole ? (
                <div className="py-16 text-center text-neutral-500 font-medium">
                  Checking account status...
                </div>
              ) : !user ? (
                <div className="py-12 max-w-md mx-auto text-center">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#E50914] flex items-center justify-center mx-auto mb-5">
                    <Settings className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-3xl font-extrabold uppercase text-[#171717]">
                    Administrator Sign-In
                  </h3>
                  <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                    Sign in with the institute&apos;s Google account to add or edit
                    courses, update the enquiry message, and review student enquiries.
                  </p>
                  {authError && (
                    <p className="mt-4 text-sm font-medium text-[#E50914]">{authError}</p>
                  )}
                  <button
                    type="button"
                    onClick={handleSignIn}
                    className="mt-7 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#E50914] text-white text-base font-bold hover:bg-[#A80000] transition-colors cursor-pointer"
                  >
                    Sign In with Google
                  </button>
                </div>
              ) : !isAdmin ? (
                <div className="py-12 max-w-md mx-auto text-center">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#E50914] flex items-center justify-center mx-auto mb-5">
                    <ShieldAlert className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-3xl font-extrabold uppercase text-[#171717]">
                    Admin Access Required
                  </h3>
                  <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                    Signed in as <span className="font-semibold text-[#171717]">{user.email}</span>.
                    Only verified administrator accounts can edit courses or view
                    student enquiries.
                  </p>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="mt-7 px-6 py-3 rounded-xl bg-[#171717] text-white font-bold hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Switch Account
                  </button>
                </div>
              ) : (
                <div>
                  {/* Segmented tabs */}
                  <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FAFAFA] border border-neutral-200 rounded-xl mb-6 w-fit">
                    <button
                      type="button"
                      onClick={() => {
                        setTab('courses');
                        setActionMsg(null);
                        setActionError(null);
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        tab === 'courses'
                          ? 'bg-[#E50914] text-white'
                          : 'text-neutral-700 hover:text-[#171717]'
                      }`}
                    >
                      Courses ({courses.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTab('enquiries');
                        setActionMsg(null);
                        setActionError(null);
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        tab === 'enquiries'
                          ? 'bg-[#E50914] text-white'
                          : 'text-neutral-700 hover:text-[#171717]'
                      }`}
                    >
                      Enquiries ({enquiries.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTab('settings');
                        setActionMsg(null);
                        setActionError(null);
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        tab === 'settings'
                          ? 'bg-[#E50914] text-white'
                          : 'text-neutral-700 hover:text-[#171717]'
                      }`}
                    >
                      Site Notice
                    </button>
                  </div>

                  {actionMsg && (
                    <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-900 flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      {actionMsg}
                    </div>
                  )}
                  {actionError && (
                    <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-semibold text-[#A80000]">
                      {actionError}
                    </div>
                  )}

                  {tab === 'courses' && (
                    <div>
                      {!showForm ? (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                            <p className="text-sm text-neutral-600">
                              Published courses appear immediately on the public website.
                            </p>
                            <button
                              type="button"
                              onClick={startNewCourse}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E50914] text-white text-sm font-bold hover:bg-[#A80000] transition-colors cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              Add Course
                            </button>
                          </div>

                          {loadingData ? (
                            <p className="py-10 text-center text-neutral-500">
                              Loading courses...
                            </p>
                          ) : courses.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
                              <p className="font-bold text-[#171717] text-lg">
                                No courses added yet
                              </p>
                              <p className="mt-2 text-sm text-neutral-600">
                                Until you add real course details, the website displays
                                your enquiry notice to visitors.
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              {courses.map((course) => (
                                <div
                                  key={course.id}
                                  className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                                >
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-neutral-500">
                                      <span
                                        className={
                                          course.published
                                            ? 'text-emerald-700'
                                            : 'text-amber-700'
                                        }
                                      >
                                        {course.published ? 'Published' : 'Draft'}
                                      </span>
                                      {course.classLevel && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span>{course.classLevel}</span>
                                        </>
                                      )}
                                      {course.duration && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span>{course.duration}</span>
                                        </>
                                      )}
                                    </div>
                                    <h4 className="font-display text-2xl font-bold text-[#171717] mt-1">
                                      {course.title}
                                    </h4>
                                    <p className="text-sm text-neutral-600 mt-1 line-clamp-2">
                                      {course.description}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => startEditCourse(course)}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-neutral-200 text-xs font-bold text-[#171717] hover:border-[#E50914] hover:text-[#E50914] cursor-pointer"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                      Edit
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteCourse(course.id)}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-neutral-200 text-xs font-bold text-neutral-600 hover:border-red-500 hover:text-[#E50914] cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                      Delete
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <form onSubmit={handleSaveCourse} className="space-y-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-display text-2xl font-bold uppercase text-[#171717]">
                              {editingId ? 'Edit Course' : 'Add New Course'}
                            </h3>
                            <button
                              type="button"
                              onClick={() => setShowForm(false)}
                              className="text-sm font-semibold text-neutral-600 hover:text-[#171717] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                              <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                                Course Name *
                              </label>
                              <input
                                type="text"
                                required
                                maxLength={100}
                                value={courseForm.title}
                                onChange={(e) =>
                                  setCourseForm((p) => ({ ...p, title: e.target.value }))
                                }
                                placeholder="Enter actual course name"
                                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-[#E50914] focus:outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                                Class Level
                              </label>
                              <input
                                type="text"
                                maxLength={100}
                                value={courseForm.classLevel}
                                onChange={(e) =>
                                  setCourseForm((p) => ({
                                    ...p,
                                    classLevel: e.target.value,
                                  }))
                                }
                                placeholder="Optional class level"
                                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-[#E50914] focus:outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                                Duration
                              </label>
                              <input
                                type="text"
                                maxLength={100}
                                value={courseForm.duration}
                                onChange={(e) =>
                                  setCourseForm((p) => ({
                                    ...p,
                                    duration: e.target.value,
                                  }))
                                }
                                placeholder="Optional duration"
                                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-[#E50914] focus:outline-none"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                                Subjects
                              </label>
                              <input
                                type="text"
                                maxLength={300}
                                value={courseForm.subjects}
                                onChange={(e) =>
                                  setCourseForm((p) => ({
                                    ...p,
                                    subjects: e.target.value,
                                  }))
                                }
                                placeholder="Comma-separated subjects"
                                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-[#E50914] focus:outline-none"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                                Description *
                              </label>
                              <textarea
                                required
                                rows={3}
                                maxLength={800}
                                value={courseForm.description}
                                onChange={(e) =>
                                  setCourseForm((p) => ({
                                    ...p,
                                    description: e.target.value,
                                  }))
                                }
                                placeholder="Describe what students will learn"
                                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-[#E50914] focus:outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                                Display Order
                              </label>
                              <input
                                type="number"
                                min={0}
                                max={1000}
                                value={courseForm.order}
                                onChange={(e) =>
                                  setCourseForm((p) => ({
                                    ...p,
                                    order: Number(e.target.value) || 0,
                                  }))
                                }
                                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm tabular-nums focus:border-[#E50914] focus:outline-none"
                              />
                            </div>

                            <div className="flex items-end pb-2">
                              <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#171717] cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={courseForm.published}
                                  onChange={(e) =>
                                    setCourseForm((p) => ({
                                      ...p,
                                      published: e.target.checked,
                                    }))
                                  }
                                  className="w-4 h-4 accent-[#E50914]"
                                />
                                Visible on public website
                              </label>
                            </div>
                          </div>

                          <div className="pt-3 flex items-center gap-3">
                            <button
                              type="submit"
                              disabled={savingCourse}
                              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E50914] text-white text-sm font-bold hover:bg-[#A80000] disabled:opacity-60 cursor-pointer"
                            >
                              <Save className="w-4 h-4" />
                              {savingCourse ? 'Saving...' : 'Save Course'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowForm(false)}
                              className="px-5 py-3 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 hover:border-[#171717] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}

                  {tab === 'enquiries' && (
                    <div>
                      {loadingData ? (
                        <p className="py-10 text-center text-neutral-500">
                          Loading enquiries...
                        </p>
                      ) : enquiries.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
                          <Inbox className="w-8 h-8 text-neutral-400 mx-auto mb-3" />
                          <p className="font-bold text-[#171717] text-lg">
                            No enquiries yet
                          </p>
                          <p className="mt-1 text-sm text-neutral-600">
                            Submissions from the website contact form will appear here.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {enquiries.map((item) => (
                            <article
                              key={item.id}
                              className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-5"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                  <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-neutral-500">
                                    <span>{formatDate(item.createdAt)}</span>
                                    {item.courseInterested && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="text-[#E50914]">
                                          {item.courseInterested}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                  <h4 className="text-lg font-bold text-[#171717] mt-1">
                                    {item.studentName}
                                  </h4>
                                  <p className="text-sm text-neutral-700 mt-2 leading-relaxed">
                                    {item.message}
                                  </p>
                                </div>

                                <div className="flex items-center gap-2">
                                  <select
                                    aria-label={`Status for ${item.studentName}`}
                                    value={item.status}
                                    onChange={(e) =>
                                      handleStatusChange(
                                        item.id,
                                        e.target.value as EnquiryStatus,
                                      )
                                    }
                                    className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold text-[#171717] focus:border-[#E50914] focus:outline-none"
                                  >
                                    <option value="new">New</option>
                                    <option value="contacted">Contacted</option>
                                    <option value="closed">Closed</option>
                                  </select>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteEnquiry(item.id)}
                                    aria-label={`Delete enquiry from ${item.studentName}`}
                                    className="p-2 rounded-lg border border-neutral-200 bg-white text-neutral-600 hover:border-red-500 hover:text-[#E50914] cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              <div className="mt-4 pt-3 border-t border-neutral-200 flex flex-wrap items-center gap-4 text-sm font-semibold">
                                <a
                                  href={`tel:${item.phone.replace(/\s+/g, '')}`}
                                  className="inline-flex items-center gap-1.5 text-[#E50914] hover:text-[#A80000] tabular-nums"
                                >
                                  <Phone className="w-4 h-4" />
                                  {item.phone}
                                </a>
                                <a
                                  href={buildWhatsAppLink(
                                    `Hello ${item.studentName}, thank you for contacting Raj Coaching in Budhapara, Raipur regarding your enquiry.`,
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-[#171717] hover:text-[#E50914]"
                                >
                                  <MessageCircle className="w-4 h-4" />
                                  Reply on WhatsApp
                                </a>
                              </div>
                            </article>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {tab === 'settings' && (
                    <form onSubmit={handleSaveSettings} className="space-y-5 max-w-2xl">
                      <div>
                        <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                          Courses Enquiry Notice
                        </label>
                        <textarea
                          rows={4}
                          maxLength={400}
                          value={bannerText}
                          onChange={(e) => setBannerText(e.target.value)}
                          placeholder={BUSINESS.defaultCoursesNotice}
                          className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-[#E50914] focus:outline-none"
                        />
                        <p className="mt-1.5 text-xs text-neutral-500">
                          Shown in the Courses section when no published courses exist.
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#171717] mb-1.5">
                          Business Hours Note
                        </label>
                        <input
                          type="text"
                          maxLength={160}
                          value={hoursNote}
                          onChange={(e) => setHoursNote(e.target.value)}
                          placeholder={BUSINESS.hoursNote}
                          className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-[#E50914] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={savingSettings}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E50914] text-white text-sm font-bold hover:bg-[#A80000] disabled:opacity-60 cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        {savingSettings ? 'Saving...' : 'Save Site Notice'}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
