# Follow-ups for the API repo

This UI redesign task did not have access to the backend repository, so the
items below are flagged here rather than silently skipped. They are all
companion-server changes that pair with what's now in this UI repo.

## 1. Dedicated rate limiter for `GET /jobs`

The brief asks for a dedicated limiter on the most-hit public route. The
backend repo currently has:

- `generalLimiter` — 300 req / 15 min, applied to `/api/*`
- `authLimiter` — 100 req / 15 min, applied to `/api/auth/*`
- `resumeUploadLimiter` — 10 req / 15 min, applied to `POST /api/resumes`

`GET /jobs` is unauthenticated, used by the public homepage's featured list,
the public job board, and the category row — so it gets hammered by every
visitor without any per-user throttling. Recommended add:

```javascript
// routes/job.route.js
import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

const jobSearchLimiter = rateLimit({
  windowMs: env.rateLimit,        // match the existing 15-min window
  max: 150,                       // 150 req / 15 min per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please slow down.' },
});

router.get('/', jobSearchLimiter, getJobs);
```

The UI repo's `staleTime: 30_000` on `useJobs` is the matching client-side
mitigation, but the server is the right place to enforce the upper bound.

## 2. Other observed API gaps (already handled in the UI)

These were caught while building the redesigned pages; the UI handles them
without fabricating data, per brief section 2:

- **No `/companies` listing endpoint.** The "Top hiring companies" grid on
  the homepage derives verified companies from open jobs (each job's
  `company` field is populated). See `features/home/CompanyGrid.jsx`.
- **No view-tracking field on `Job`.** The employer dashboard intentionally
  omits a "Job Views" tile rather than inventing a counter.
- **No weekly applications time-series.** `GET /reports/employer` returns
  status-bucketed counts only. The dashboard's "Applications this week"
  chart derives from per-job applicants and `createdAt` — see
  `features/reports/WeeklyApplicationsChart.jsx` for the inline comment.
- **No chat/messaging.** The nav slot is "Notifications", backed by the
  real `/notifications` endpoints.
