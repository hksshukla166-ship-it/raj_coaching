import type { Timestamp } from 'firebase/firestore';

export type EnquiryStatus = 'new' | 'contacted' | 'closed';

export interface CourseRecord {
  id: string;
  title: string;
  description: string;
  subjects: string;
  duration: string;
  classLevel: string;
  order: number;
  published: boolean;
  authorId: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface CourseInput {
  title: string;
  description: string;
  subjects: string;
  duration: string;
  classLevel: string;
  order: number;
  published: boolean;
}

export interface EnquiryRecord {
  id: string;
  studentName: string;
  phone: string;
  courseInterested: string;
  message: string;
  status: EnquiryStatus;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface EnquiryInput {
  studentName: string;
  phone: string;
  courseInterested: string;
  message: string;
}

export interface SiteConfigRecord {
  coursesBannerText: string;
  businessHoursNote: string;
  updatedBy: string;
  updatedAt: Timestamp | null;
}
