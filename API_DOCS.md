# REST API Documentation

Base URL:
- Local: `http://localhost:5000/api`
- Production: `https://<your-backend-domain>/api`

All responses are JSON and follow `{ success: boolean, ... }`.

## Endpoints

### `GET /api/health`
Returns server status, MongoDB connection state, and whether SMTP email credentials are configured (booleans only, never exposes secrets).

```json
{
  "success": true,
  "status": "ok",
  "timestamp": "2026-12-19T02:50:00.000Z",
  "database": "connected",
  "mailConfigured": false
}
```

### `GET /api/profile`
Returns the primary `Profile` document containing name, headline, role titles, bio, journeys, photo/resume paths, email, and social links.

### `GET /api/skills`
Returns all `Skill` documents sorted by `order` and `name`, plus a `grouped` array organized by category (`Programming Languages`, `Frontend`, `Backend`, `Database`, `AI & Data Science`, `SAP`, `Tools`).

### `GET /api/projects`
Returns all `Project` documents sorted by `order`. Supports optional `?featured=true`.

### `GET /api/projects/:slug`
Returns a single `Project` document matching the given slug (e.g. `jananetra-ai`, `saathi-ai-hub`, `vidyodaya-ai`). Returns `404` if not found.

### `GET /api/certifications`
Returns all `Certification` documents sorted by `order`.

### `GET /api/experiences`
Returns all `Experience` documents (internships) sorted by `order`.

### `GET /api/achievements`
Returns all `Achievement` documents sorted by `order`.

### `GET /api/education`
Returns all `Education` documents sorted by `order`.

### `POST /api/contact`
Rate-limited (8 requests per 15 minutes per IP) and validated with Zod. Includes a hidden `website` honeypot field for basic spam prevention.

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Collaboration Inquiry",
  "message": "Hi Shaik, I would love to discuss an AI engineering project.",
  "website": ""
}
```

**Flow:**
1. Validates fields via Zod (`400` with `details[]` if invalid).
2. Checks MongoDB connectivity (`503` if database is unavailable — never simulates success).
3. Stores message in `messages` collection (stores hashed IP prefix instead of raw IP).
4. Attempts email notification via Nodemailer if SMTP env vars are configured.
5. Returns `201` with `data.saved: true`, `data.emailSent`, and `data.emailStatus` (`"sent"`, `"not_configured"`, or `"delivery_failed"`).

## Error Responses
| Status | Meaning |
| --- | --- |
| `400` | Validation error or invalid identifier |
| `404` | Route or resource not found |
| `409` | Duplicate unique field |
| `429` | Rate limit exceeded |
| `503` | MongoDB connection not active |
| `500` | Unexpected server error |
