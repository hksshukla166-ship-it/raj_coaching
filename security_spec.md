# Security Specification — Raj Coaching Firestore Rules

## 1. Data Invariants
1. Public visitors can only read `/courses/{courseId}` where `published == true`, and read `/site_config/main`.
2. Public visitors can submit an enquiry to `/enquiries/{enquiryId}` only with `status == 'new'`, valid phone format, server timestamps, and zero extra fields.
3. Student enquiries contain PII (`studentName`, `phone`, `message`) and are strictly unreadable and unmodifiable by non-admin users.
4. Only verified administrators (`request.auth.token.email_verified == true` and either bootstrapped email `hksshukla166@gmail.com` or an existing `/admins/{uid}` document) can create/update/delete courses, list/read/update/delete enquiries, or update `/site_config/main`.
5. No client may create, edit, or delete `/admins/{userId}` documents.
6. Immutable fields (`createdAt`, `authorId` on courses, `studentName`/`phone`/`createdAt` on enquiries) cannot be modified after creation.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated course creation (`POST /courses/c1`).
2. Unverified admin email spoof creating a course (`email: hksshukla166@gmail.com`, `email_verified: false`).
3. Shadow field injection on course creation (`extraAdminFlag: true`).
4. Author ID spoofing on course creation (`authorId: "other-uid"`).
5. Unauthenticated `list` on `/courses` without `where('published', '==', true)`.
6. Public `get` on an unpublished draft course (`published: false`).
7. Unauthenticated `get` or `list` on `/enquiries` (PII scrape).
8. Enquiry creation with pre-set status (`status: "closed"` instead of `"new"`).
9. Enquiry creation with forged past timestamp (`createdAt: "2020-01-01"`).
10. Enquiry creation with invalid phone or 5KB message body (DoW payload).
11. Poisoned document ID (`courseId` containing spaces, slashes, or >128 chars).
12. Client self-promotion write to `/admins/{uid}` (`role: "admin"`).
