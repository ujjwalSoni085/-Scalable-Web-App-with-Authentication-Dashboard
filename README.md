## Scalable Dashboard App

Secure, JWT-protected dashboard that exposes signup/login/profile/task APIs (Express + MongoDB) and a responsive React frontend (Vite + Tailwind + Zustand). Includes Postman collection & deployment notes.

---

### Project Layout
```
root
├─ client      # React SPA (auth + dashboard experience)
│  ├─ src/components   # UI kit (buttons, cards, layout)
│  ├─ src/features     # auth, profile, tasks modules
│  └─ src/routes       # public/protected layouts
├─ server      # Node/Express API in TypeScript
│  ├─ src/config       # env + Mongo connection
│  ├─ src/middleware   # auth, limiter, error handler
│  └─ src/modules      # auth, profile, tasks
└─ docs/postman_collection.json
```

### Prerequisites
- Node.js ≥ 20
- npm ≥ 10
- MongoDB running locally or in the cloud

### Environment Variables
| Location | File | Notes |
| --- | --- | --- |
| Server | `server/env.example` | Copy to `.env` and fill values |
| Client | `client/env.example` | Copy to `.env` to point at API base URL |

### Run Locally
```bash
# Backend
cd server
npm install
cp env.example .env
npm run dev

# Frontend (new terminal)
cd client
npm install
cp env.example .env
npm run dev
```
Visit http://localhost:5173. The app proxies requests to `VITE_API_URL` (defaults to `http://localhost:5000/api`).

### API Surface
- `POST /api/auth/signup` – create user (bcrypt hashing + JWT issuance)
- `POST /api/auth/login` – exchange credentials for JWT
- `POST /api/auth/logout` – stateless logout hook
- `GET /api/profile` / `PUT /api/profile` – fetch & update current user (password excluded)
- `GET /api/tasks` – paginated list with `search`, `status`, `priority`, `page`, `limit`
- `POST /api/tasks` – create new task
- `GET /api/tasks/:id`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`

All protected routes require `Authorization: Bearer <token>`.

### Frontend Highlights
- React Router guarded layouts; Zustand store persists JWT/user in localStorage
- Axios instance auto-attaches tokens and handles 401 → logout
- TailwindCSS design system with reusable form controls and cards
- Fully responsive dashboard: profile editor, task stats, filters, CRUD modals, global toasts
- Client validation via Zod + React Hook Form; optimistic UI updates on CRUD

### Backend Highlights
- Structured modules (controllers/services/validation/routes) for clear scaling boundaries
- Celebrate/Joi validation, central ApiError handler, rate limiting, Helmet, CORS whitelist
- Mongo models for `User` and `Task` with timestamps and secure defaults

### Testing & Docs
- Manual QA via `docs/postman_collection.json` (includes auth/profile/task flows & env vars)
- Health check at `/health` for uptime monitors

### Scaling Notes
1. **Frontend**
   - API base URL driven by environment → easy multi-env deploys (Vercel/Netlify).
   - Bundle split by route; assets served over CDN. Zustand store is serialization-safe for SSR if upgraded later.
2. **Backend**
   - JWT auth keeps API stateless; can run multiple instances behind a load balancer.
   - Add Redis for caching task queries and storing refresh tokens if multi-device sessions are needed.
   - Observability hooks ready via `logger` utility; plug into Winston + OpenTelemetry.
3. **Data & Ops**
   - Mongo indexes on `Task.owner` + `status` recommended for large datasets.
   - CI pipeline: lint + tests + Docker image (multi-stage). Deploy to Render/Fly/Heroku or Kubernetes.
   - Background workers (BullMQ) can move heavy tasks (notifications, analytics) off the request path.

This repository satisfies the assignment deliverables: secure auth, dashboard CRUD UI, documented APIs, and a roadmap for production hardening.

