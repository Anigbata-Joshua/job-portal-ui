# Job Portal API — Documentation

A REST API for a job portal platform: employers post and manage job openings, job
seekers discover, apply for, and track applications, with role-based access and a
structured hiring workflow (application → interview → offer).

## Base URL

```
http://localhost:5000/api
```

(Adjust the host/port to match your deployment — see your `.env`'s `PORT`.)

## Authentication

Most endpoints require a JWT access token, sent as a Bearer token:

```
Authorization: Bearer <accessToken>
```

Access tokens expire after **45 minutes** by default. Use `POST /auth/refresh` with a
valid refresh token to get a new one without re-authenticating. Tokens are also set as
`httpOnly` cookies on login/register/refresh, so browser-based clients can rely on
cookies instead of manually managing the header.

## Roles

| Role | Description |
|---|---|
| `job_seeker` | Default role on registration. Applies to jobs, manages resumes. |
| `employer` | Created by creating a company. Posts jobs, manages applicants. |
| `recruiter` | Created only by an employer inviting an existing user to their company. Cannot be self-assigned at registration. |
| `admin` | Platform moderation — verifies companies, views platform-wide reports. Never self-assignable; must be set directly in the database or via seeding. |

## Response format

**Success:**
```json
{ "success": true, "...": "..." }
```

**Error:**
```json
{ "success": false, "message": "Human-readable error message" }
```
(In development, error responses also include a `stack` field — omitted in production.)

## Common status codes

| Code | Meaning |
|---|---|
| `200` | OK |
| `201` | Created |
| `400` | Bad request — validation failure or malformed input |
| `401` | Not authenticated — missing, invalid, or expired token |
| `403` | Authenticated, but not permitted to perform this action (wrong role or not the resource owner) |
| `404` | Resource not found |
| `409` | Conflict — e.g. duplicate application, duplicate save, email already registered |
| `429` | Too many requests — rate limit exceeded |
| `500` | Server error |

## Rate limiting

| Scope | Limit |
|---|---|
| General (`/api/*`) | 300 requests / 15 minutes per IP |
| Auth (`/api/auth/*`) | 100 requests / 15 minutes per IP |
| Resume upload (`POST /api/resumes`) | 10 requests / 15 minutes per IP |

Exceeding a limit returns `429` with:
```json
{ "success": false, "message": "Too many requests from this IP, please try again later." }
```

---

## Health

### `GET /health`
No auth required.

**Response `200`:**
```json
{ "status": "OK", "message": "Job Portal API is running!", "environment": "development", "isProduction": false }
```

---

## Auth — `/auth`

### `POST /auth/register`
No auth required.

**Body:**
```json
{ "name": "Ada Lovelace", "email": "ada@test.com", "password": "Valid123!", "role": "job_seeker" }
```
- `role` — only `job_seeker` or `employer` accepted; anything else (including `admin`, `recruiter`) is silently downgraded to `job_seeker`.
- `password` — must contain at least one uppercase letter, one digit, and one special character.

**Response `201`:**
```json
{
  "success": true,
  "user": { "_id": "...", "name": "...", "email": "...", "role": "job_seeker", "companyId": null, "createdAt": "...", "updatedAt": "..." },
  "accessToken": "...",
  "refreshToken": "..."
}
```

**Errors:** `400` invalid input · `409` email already registered

### `POST /auth/login`
No auth required.

**Body:** `{ "email": "...", "password": "..." }`

**Response `200`:** same shape as register.

**Errors:** `401` invalid email or password (generic message either way, to avoid revealing which emails are registered)

### `POST /auth/refresh`
No auth required (uses the refresh token itself, not an access token).

**Body:** `{ "refreshToken": "..." }` (or omit if relying on the `httpOnly` cookie)

**Response `200`:** new `accessToken` and `refreshToken` (refresh tokens rotate on every use; reuse of an old, already-rotated token invalidates the whole session as a compromise precaution).

---

## Admin — `/admin`
All routes require `admin` role.

### `GET /admin/companies/pending`
Lists companies awaiting verification (`isVerified: false`).

**Response `200`:** `{ "success": true, "count": 2, "companies": [ { ...company, "createdBy": { "name": "...", "email": "..." } } ] }`

### `PATCH /admin/companies/:id/verify`
Marks a company as verified. No body required.

**Response `200`:** `{ "success": true, "company": { ..., "isVerified": true, "verifiedAt": "...", "verifiedBy": "<admin userId>" } }`

**Errors:** `404` company not found

---

## Companies — `/companies`

### `GET /companies/:id`
No auth required.

**Response `200`:** the company document, including `isVerified`, `owners`, `recruiters`.

### `POST /companies`
Requires auth (any logged-in user). Creating a company automatically upgrades the
creator's role to `employer` and links `companyId` on their user record.

**Body:**
```json
{ "name": "Acme Corp", "description": "We build things", "industry": "Technology", "size": "11-50", "website": "https://acme.com" }
```
`size` — one of `1-10`, `11-50`, `51-200`, `201-500`, `500+`.

**Response `201`:** the created company, `isVerified: false` by default — a job cannot be posted until an admin verifies it.

**Errors:** `400` validation · `400`/`409` user already associated with a company

### `PATCH /companies/:id`
Requires auth + must be a listed owner of the company. All fields optional (partial
update). Cannot touch `isVerified`, `owners`, `recruiters`, or `createdBy` — those
only change through their own dedicated flows.

**Body (any subset):** `{ "name": "...", "description": "...", "website": "...", "industry": "...", "size": "...", "logo": "..." }`

**Errors:** `403` not an owner · `404` not found

### `POST /companies/:id/recruiters`
Requires auth + must be a listed owner. Invites an existing user as a recruiter —
this is the only way a user's role becomes `recruiter`.

**Body:** `{ "userId": "<existing user's _id>" }`

**Response `200`:** updated company with the new recruiter added.

**Errors:** `403` not an owner · `404` company or user not found · `409` already a recruiter

---

## Jobs — `/jobs`

### `GET /jobs`
No auth required. Only returns jobs with `status: "open"`.

**Query params (all optional):** `search`, `location`, `workMode`, `employmentType`, `experienceLevel`

**Response `200`:** `{ "success": true, "count": N, "jobs": [ ...jobs with populated company info ] }`

### `GET /jobs/my`
Requires auth, `employer` or `recruiter` role. Returns **all** jobs (any status —
`open`, `closed`, `draft`) belonging to the caller's company.

**Response `200`:** `{ "success": true, "count": N, "jobs": [...] }`

### `GET /jobs/:id`
No auth required.

### `POST /jobs`
Requires auth, `employer` or `recruiter` role, **and the caller's company must be
verified** (`isVerified: true`) — otherwise `403`.

**Body:**
```json
{
  "title": "Backend Developer",
  "description": "Build and maintain our API",
  "location": "Lagos, Nigeria",
  "workMode": "hybrid",
  "employmentType": "full-time",
  "experienceLevel": "mid",
  "status": "open",
  "salaryMin": 400000,
  "salaryMax": 700000,
  "currency": "NGN",
  "skills": ["Node.js", "MongoDB"],
  "requirements": [],
  "responsibilities": []
}
```
- `workMode` — `on-site` | `remote` | `hybrid`
- `employmentType` — `full-time` | `part-time` | `contract` | `internship` | `temporary`
- `experienceLevel` — `entry` | `mid` | `senior` | `lead` | `executive`
- `currency` — `NGN` | `USD` (default `NGN`)
- `status` — `open` | `closed` | `draft` (default `draft`)

**Errors:** `400` validation · `403` company not verified · `403` wrong role

### `PATCH /jobs/:id`
Requires auth, `employer`/`recruiter`, and must belong to the job's company.

**Errors:** `403` wrong role or different company · `404` not found

### `DELETE /jobs/:id`
Same access rules as `PATCH`.

---

## Resumes — `/resumes`

### `POST /resumes`
Requires auth, `job_seeker` role. `multipart/form-data`, not JSON.
Rate limited to 10 requests / 15 min per IP.

**Form fields:**
| Field | Type | Notes |
|---|---|---|
| `resume` | File | PDF, DOC, or DOCX. Max 5MB. |
| `title` | Text | Required. |
| `summary` | Text | Optional. |
| `skills` | Text | Optional, comma-separated (e.g. `Node.js,Express,MongoDB`). |
| `isDefault` | Text | Optional, `"true"`/`"false"`. The first resume a user uploads is always made default regardless of this value. |

**Response `201`:** the created resume, with `fileUrl` pointing to the hosted file.

**Errors:** `400` missing title / disallowed file type

### `GET /resumes/my`
Requires auth, `job_seeker` role.

### `PATCH /resumes/:id/default`
Requires auth, must be the resume's owner. Unsets `isDefault` on the user's other
resumes.

**Errors:** `403` not the owner · `404` not found

### `DELETE /resumes/:id`
Requires auth, must be the owner. If the deleted resume was the default, the most
recently created remaining resume is automatically promoted to default.

---

## Job Applications — `/applications`

### `POST /applications`
Requires auth, `job_seeker` role.

**Body:**
```json
{ "jobId": "<jobId>", "resumeId": "<resumeId>", "coverLetter": "..." }
```
`resumeId` must belong to the requesting user. A user can only apply once per job
(enforced by a database-level unique index in addition to an application-level check).

**Response `201`:** the application, `status: "applied"`, with a `statusHistory`
entry recording the initial state.

**Errors:** `400` job not open / invalid ID format · `404` job or resume not found · `409` already applied

### `GET /applications/my`
Requires auth, `job_seeker` role. Returns the caller's own applications, with job and
company details populated.

### `PATCH /applications/:id/withdraw`
Requires auth, must be the application's owner.

### `GET /applications/job/:jobId`
Requires auth, `employer`/`recruiter`, must belong to the job's company. Lists
applicants for one job, with applicant and resume details populated.

### `PATCH /applications/:id/status`
Requires auth, `employer`/`recruiter`, must belong to the application's company.

**Body:**
```json
{ "status": "shortlisted", "note": "Strong technical background" }
```
`status` — one of `applied`, `under_review`, `shortlisted`, `interview`, `offered`,
`rejected`, `withdrawn`. Every change is appended to `statusHistory` and triggers a
notification to the applicant.

**Errors:** `400` invalid status value · `403` wrong company

---

## Interviews — `/interviews`

### `POST /interviews`
Requires auth, `employer`/`recruiter`, must belong to the application's company.
Automatically advances the linked application's status to `interview` and notifies
the candidate.

**Body:**
```json
{
  "applicationId": "<applicationId>",
  "scheduledAt": "2026-09-15T10:00:00.000Z",
  "duration": 45,
  "mode": "video",
  "location": "https://meet.google.com/xyz",
  "round": "screening",
  "interviewers": []
}
```
- `mode` — `in-person` | `video` | `phone`
- `round` — `screening` | `technical` | `hr` | `final`
- `scheduledAt` — must be a future date/time.
- Only one **active** (`status: "scheduled"`) interview is allowed per
  `{application, round}` combination — scheduling a second one for the same round
  while the first is still active returns `409`. Cancelled/completed interviews
  don't block a new one for the same round.

**Errors:** `400` past date / validation · `403` wrong company · `409` duplicate active interview for this round

### `GET /interviews/my`
Requires auth, `job_seeker` role. The caller's own upcoming/past interviews.

### `GET /interviews/company`
Requires auth, `employer`/`recruiter`. All interviews for the caller's company.

### `PATCH /interviews/:id/status`
Requires auth, `employer`/`recruiter`, must belong to the interview's company.

**Body:** `{ "status": "completed" }` — one of `scheduled`, `completed`, `cancelled`, `rescheduled`, `no_show`.

### `PATCH /interviews/:id/feedback`
Same access rules. Submitting feedback auto-marks a `scheduled` interview as `completed`.

**Body:**
```json
{ "rating": 4, "comments": "Strong on system design", "recommendation": "proceed" }
```
`recommendation` — `proceed` | `reject` | `hold`.

---

## Saved Jobs — `/saved-jobs`

### `POST /saved-jobs`
Requires auth, `job_seeker` role.

**Body:** `{ "jobId": "<jobId>" }`

**Errors:** `404` job not found · `409` already saved

### `GET /saved-jobs`
Requires auth, `job_seeker` role. Returns bookmarked jobs with nested job + company details.

### `DELETE /saved-jobs/:jobId`
Requires auth, `job_seeker` role. Keyed by the **job's** ID, not the saved-job
record's own ID.

**Errors:** `404` not currently saved

---

## Notifications — `/notifications`

Notifications are system-generated (triggered by application status changes and
interview scheduling) — there is no endpoint to manually create one.

### `GET /notifications`
Requires auth (any role). Returns the caller's own notifications, newest first.

**Response `200`:**
```json
{ "success": true, "count": 3, "unreadCount": 1, "notifications": [...] }
```

### `PATCH /notifications/:id/read`
Requires auth, must be the notification's owner.

**Errors:** `400` malformed ID · `403` not the owner · `404` not found

### `PATCH /notifications/read-all`
Requires auth (any role). Marks every unread notification as read.

### `DELETE /notifications/:id`
Requires auth, must be the owner.

---

## Reports — `/reports`

### `GET /reports/seeker`
Requires auth, `job_seeker` role.

```json
{
  "success": true,
  "data": {
    "totalApplications": 4,
    "applicationsBreakdown": [ { "status": "applied", "count": 3 }, { "status": "interview", "count": 1 } ],
    "upcomingInterviews": 1,
    "savedJobsCount": 2
  }
}
```

### `GET /reports/employer`
Requires auth, `employer`/`recruiter` role. Scoped to the caller's company.

```json
{
  "success": true,
  "data": {
    "jobsCount": 3,
    "totalApplications": 12,
    "applicationsBreakdown": [ { "status": "under_review", "count": 5 }, ... ],
    "upcomingInterviews": 2
  }
}
```

### `GET /reports/admin`
Requires auth, `admin` role. Platform-wide, unscoped.

```json
{
  "success": true,
  "data": {
    "totalUsers": 40,
    "usersByRole": [ { "role": "job_seeker", "count": 30 }, { "role": "employer", "count": 8 }, ... ],
    "totalCompanies": 10,
    "companiesVerification": [ { "isVerified": true, "count": 7 }, { "isVerified": false, "count": 3 } ],
    "totalJobs": 25,
    "jobsByStatus": [ { "status": "open", "count": 18 }, ... ],
    "totalApplications": 120
  }
}
```

---

## Known scope limitations

- A user may create/own only one company (MVP simplification).
- Rate limiting uses a fixed window, not a sliding window — a client could
  theoretically send a burst at the boundary between two windows.
- Company verification is a manual admin action; there's no automated business
  identity check.