import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import type {
  CourseInput,
  CourseRecord,
  EnquiryInput,
  EnquiryRecord,
  EnquiryStatus,
  SiteConfigRecord,
} from '../types/models';

export const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/;

function generateDocId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

function mapCourse(id: string, data: DocumentData): CourseRecord {
  return {
    id,
    title: typeof data.title === 'string' ? data.title : '',
    description: typeof data.description === 'string' ? data.description : '',
    subjects: typeof data.subjects === 'string' ? data.subjects : '',
    duration: typeof data.duration === 'string' ? data.duration : '',
    classLevel: typeof data.classLevel === 'string' ? data.classLevel : '',
    order: typeof data.order === 'number' ? data.order : 0,
    published: Boolean(data.published),
    authorId: typeof data.authorId === 'string' ? data.authorId : '',
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
  };
}

function mapEnquiry(id: string, data: DocumentData): EnquiryRecord {
  const status: EnquiryStatus =
    data.status === 'contacted' || data.status === 'closed' ? data.status : 'new';
  return {
    id,
    studentName: typeof data.studentName === 'string' ? data.studentName : '',
    phone: typeof data.phone === 'string' ? data.phone : '',
    courseInterested: typeof data.courseInterested === 'string' ? data.courseInterested : '',
    message: typeof data.message === 'string' ? data.message : '',
    status,
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
  };
}

export function sanitizeCourseInput(input: CourseInput): CourseInput {
  const orderNum = Number.isFinite(input.order) ? Math.round(input.order) : 0;
  return {
    title: input.title.trim().slice(0, 100),
    description: input.description.trim().slice(0, 800),
    subjects: input.subjects.trim().slice(0, 300),
    duration: input.duration.trim().slice(0, 100),
    classLevel: input.classLevel.trim().slice(0, 100),
    order: Math.max(0, Math.min(1000, orderNum)),
    published: Boolean(input.published),
  };
}

export function validateCourseInput(input: CourseInput): string | null {
  if (input.title.trim().length < 2) return 'Course name must be at least 2 characters.';
  if (input.title.trim().length > 100) return 'Course name must be 100 characters or fewer.';
  if (input.description.trim().length < 5) return 'Description must be at least 5 characters.';
  if (input.description.trim().length > 800) return 'Description must be 800 characters or fewer.';
  if (input.subjects.trim().length > 300) return 'Subjects must be 300 characters or fewer.';
  if (input.duration.trim().length > 100) return 'Duration must be 100 characters or fewer.';
  if (input.classLevel.trim().length > 100) return 'Class level must be 100 characters or fewer.';
  return null;
}

export function sanitizeEnquiryInput(input: EnquiryInput): EnquiryInput {
  return {
    studentName: input.studentName.trim().slice(0, 100),
    phone: input.phone.trim().slice(0, 20),
    courseInterested: input.courseInterested.trim().slice(0, 120),
    message: input.message.trim().slice(0, 1200),
  };
}

export function validateEnquiryInput(input: EnquiryInput): string | null {
  const clean = sanitizeEnquiryInput(input);
  if (clean.studentName.length < 2) return 'Please enter the student name (at least 2 characters).';
  if (!PHONE_PATTERN.test(clean.phone)) return 'Please enter a valid contact phone number.';
  if (clean.message.length < 3) return 'Please enter a brief message about your enquiry.';
  return null;
}

export async function fetchPublishedCourses(): Promise<CourseRecord[]> {
  const path = 'courses';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCourse(d.id, d.data()))
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllCoursesForAdmin(): Promise<CourseRecord[]> {
  const path = 'courses';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCourse(d.id, d.data()))
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createCourse(input: CourseInput): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in as an administrator first.');
  const clean = sanitizeCourseInput(input);
  const id = generateDocId('course');
  const path = `courses/${id}`;
  try {
    await setDoc(doc(db, 'courses', id), {
      ...clean,
      authorId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCourse(courseId: string, input: CourseInput): Promise<void> {
  const clean = sanitizeCourseInput(input);
  const path = `courses/${courseId}`;
  try {
    await updateDoc(doc(db, 'courses', courseId), {
      title: clean.title,
      description: clean.description,
      subjects: clean.subjects,
      duration: clean.duration,
      classLevel: clean.classLevel,
      order: clean.order,
      published: clean.published,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeCourse(courseId: string): Promise<void> {
  const path = `courses/${courseId}`;
  try {
    await deleteDoc(doc(db, 'courses', courseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitEnquiry(input: EnquiryInput): Promise<string> {
  const clean = sanitizeEnquiryInput(input);
  const id = generateDocId('enq');
  const path = `enquiries/${id}`;
  try {
    await setDoc(doc(db, 'enquiries', id), {
      studentName: clean.studentName,
      phone: clean.phone,
      courseInterested: clean.courseInterested,
      message: clean.message,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchEnquiriesForAdmin(): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapEnquiry(d.id, d.data()))
      .sort((a, b) => {
        const at = a.createdAt?.toMillis?.() ?? 0;
        const bt = b.createdAt?.toMillis?.() ?? 0;
        return bt - at;
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatus(
  enquiryId: string,
  status: EnquiryStatus,
): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeEnquiry(enquiryId: string): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await deleteDoc(doc(db, 'enquiries', enquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchSiteConfig(): Promise<SiteConfigRecord | null> {
  const path = 'site_config/main';
  try {
    const snap = await getDoc(doc(db, 'site_config', 'main'));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      coursesBannerText:
        typeof data.coursesBannerText === 'string' ? data.coursesBannerText : '',
      businessHoursNote:
        typeof data.businessHoursNote === 'string' ? data.businessHoursNote : '',
      updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : '',
      updatedAt: data.updatedAt ?? null,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSiteConfig(input: {
  coursesBannerText: string;
  businessHoursNote: string;
}): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in as an administrator first.');
  const path = 'site_config/main';
  const cleanBanner = input.coursesBannerText.trim().slice(0, 400);
  const cleanHours = input.businessHoursNote.trim().slice(0, 160);
  try {
    await setDoc(doc(db, 'site_config', 'main'), {
      coursesBannerText: cleanBanner,
      businessHoursNote: cleanHours,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function checkIsAdminUser(uid: string, email: string | null, verified: boolean): Promise<boolean> {
  if (!verified) return false;
  if (email === 'hksshukla166@gmail.com') return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}
