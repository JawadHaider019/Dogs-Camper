# Dog-Camper.de Redesign

Split into two standalone applications:

- **`frontend/`**: Next.js 15 App Router public website + German `/admin` interface.
- **`backend/`**: Express + PostgreSQL (`pg`) API, session authentication, CMS persistence, and WebP image compression (`sharp`).

---

## 1. Backend Setup (`backend/`)

1. Create a PostgreSQL database (e.g. `dogcamper`).
2. Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL`:
   ```env
   PORT=4000
   DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/dogcamper
   ALLOWED_ORIGINS=http://localhost:3000
   DEFAULT_ADMIN_EMAIL=admin@dog-camper.de
   DEFAULT_ADMIN_PASSWORD=DogCamper2027!
   ```
3. Install dependencies and start the API (migrations and initial Dog-Camper seed data run automatically on boot):
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Optional commands:
   - `npm run migrate` — run PostgreSQL migrations explicitly
   - `npm run create-admin -- admin@dog-camper.de NewSecurePassword123` — create or update an admin user
   - `npm run create-user -- blog@dog-camper.de NewSecurePassword123 editor` — create or update a Ratgeber-only login

### Ports

The backend starts at `PORT` (4000 by default) and, if that port is in use,
takes the next free one — a leftover process no longer blocks a start. It logs
the port it actually bound, and warns when that differs from the configured
one, because the frontend reads the API address from `NEXT_PUBLIC_API_URL` /
`API_URL` and will otherwise keep calling the old port.

Set `PORT_STRICT=true` wherever the host assigns the port and routes traffic
only there (Heroku, Railway, Render, a systemd socket); a clash then fails
loudly instead of moving somewhere unreachable. `PORT_SEARCH_LIMIT` (20) caps
how many ports are tried.

The frontend takes its port from Next.js: `npm run start -- -p 3000`, or the
`PORT` variable in its own environment.

### Roles

Every login has a role:

| Role | May do |
| --- | --- |
| `admin` | Everything: page content, vehicles, pricing, reviews, Ratgeber, restore points, managing logins |
| `editor` | The Ratgeber (blog) only — writing, publishing and image uploads. No page content, no pricing, no restore, no login management |

The API enforces this, not just the UI: a `PUT /api/cms` from an editor keeps
only `blogPosts` and ignores every other key, and the admin-only routes answer
403. Admins can also add and remove logins under **Zugänge** in the CMS.
   - `npm run smoke` — verify `/api/health` (DB connection) and `/api/cms`

---

## 2. Frontend Setup (`frontend/`)

1. Copy `frontend/.env.example` to `frontend/.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000
   API_URL=http://localhost:4000
   NEXT_PUBLIC_SITE_NOINDEX=false
   ```
2. Install dependencies and start Next.js:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Production build & run:
   ```bash
   npm run build
   npm run start
   ```
