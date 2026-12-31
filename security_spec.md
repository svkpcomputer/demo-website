# SVKP Institute Firestore Security Specification

## 1. Data Invariants
1. Public institutional catalogs (`siteConfig`, `courses`, `departments`, `faculty`, `notices`, `newsEvents`, `gallery`) are publicly readable, and writable **only** by verified administrators (`isAdmin()`).
2. Student PII collections (`enquiries`, `contactMessages`) allow validated public `create` (strictly locked to initial statuses `'New'` / `'Unread'` and server `request.time`), and **strictly block** public `get`, `list`, `update`, and `delete` — only verified administrators can read, query, update status, or delete PII.
3. No client may self-assign admin privileges (`/admins/{uid}` is writable only by an existing admin).
4. Bootstrapped admin email `svkpcomputer@gmail.com` requires `request.auth.token.email_verified == true`.
5. Every document ID matches `^[a-zA-Z0-9_-]+$` (`<= 128` chars), and every string and array field has explicit size constraints.
6. All `create` operations enforce `keys().hasAll(...)` and `keys().hasOnly(...)` to block shadow fields.
7. All `update` operations validate `isValid[Entity](incoming())` and `affectedKeys().hasOnly(...)`, preserving immutable `createdAt`.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated write to `/courses/course-x`
2. Authenticated non-admin write to `/siteConfig/hero`
3. Email spoof: `email == "svkpcomputer@gmail.com"` with `email_verified == false` reading `/enquiries`
4. Public `list` or `get` on `/enquiries` or `/contactMessages`
5. Admission enquiry created with forged `status: "Closed"` instead of `"New"`
6. Admission enquiry created with client-spoofed `createdAt` (not `request.time`)
7. Shadow field injection: `isVerified: true` on `/enquiries/{id}` create
8. Self-escalation write to `/admins/{myUid}` by non-admin
9.oversized string (`> 2000` chars) in `contactMessages.message`
10. Invalid document ID poisoning (`id = "bad/../id"` or 200-char ID)
11. Mutating `createdAt` on `/enquiries/{id}` update by admin
12. Deleting `/courses/course-auto` as signed-in non-admin user
