# Cynbit project brief builder

A prototype improvement for [cynbit.in](https://www.cynbit.in): a guided, three-step form that replaces the free-text message box on the Contact page with a structured project brief.

- Live prototype: (https://cynbit-website-improvement.onrender.com)
- Technical report: [docs/REPORT.md](docs/REPORT.md)

## What it does

1. **Service**: the visitor picks one of four service areas taken from Cynbit's Services page (AI automation, software, cloud, marketing/SEO).
2. **Scope**: they select the specific items they need, a target timeline and a budget range.
3. **Details**: they describe the goal and leave contact details.

A summary panel updates as they go and shows an indicative effort range (weeks). The estimate is computed by the server from simple rules and is not a quote. On submit, the brief is validated, saved in MongoDB and the visitor gets a reference ID.

## Stack

React (Vite) · Node.js + Express · MongoDB (Mongoose). In production, Express also serves the built React app, so one deployment handles frontend and API.

## Run locally

Requirements: Node.js 18+ and a MongoDB instance (local or Atlas).

```bash
git clone <repo-url> && cd cynbit-website-improvement

# backend
cd server
cp .env.example .env        # then edit MONGODB_URI and ADMIN_KEY
npm install
npm run dev                 # http://localhost:5000

# frontend (second terminal)
cd client
npm install
npm run dev                 # http://localhost:5173 (proxies /api to :5000)
```

Run the unit tests (no database needed): `cd server && npm test`

## Environment variables (`server/.env`)

| Name | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `PORT` | Server port (default 5000) |
| `CLIENT_ORIGIN` | Allowed CORS origins in development |
| `ADMIN_KEY` | Secret for `GET /api/inquiries`. If empty, that endpoint is disabled |

## API

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Server and database status |
| GET | `/api/options` | Services, scope items, timelines and budget ranges used by the form |
| POST | `/api/estimate` | Body `{ service, features[], timeline }`. Returns `{ minWeeks, maxWeeks, tier, timelineTight }` |
| POST | `/api/inquiries` | Validates and saves a brief. `201` with `{ reference, estimate }`, or `400` with `{ message, errors: { field: message } }` |
| GET | `/api/inquiries` | Latest 50 briefs. Requires header `x-admin-key` |

Example:

```bash
curl -X POST http://localhost:5000/api/inquiries -H "Content-Type: application/json" -d '{
  "name":"Asha Verma","email":"asha@example.com","service":"software",
  "features":["web-app","dashboard"],"timeline":"1-2-months","budget":"1l-5l",
  "description":"Internal dashboard to track field visits and approvals."}'
```

## Deploy (Render + MongoDB Atlas)

1. Create a free MongoDB Atlas cluster, a database user, and allow network access from anywhere (`0.0.0.0/0`) for the demo. Copy the connection string.
2. On Render, create a **Web Service** from this repo (root directory: repo root).
   - Build command: `npm run build`
   - Start command: `npm start`
   - Environment: `NODE_ENV=production`, `MONGODB_URI=<atlas string>`, `ADMIN_KEY=<random secret>`
3. Open `<service-url>/api/health`. It should return `{"status":"ok","db":"connected"}`.

The free Render tier sleeps when idle, so the first request after a pause can take about a minute.

## Folder structure

```
client/   React app (components, steps, API helper, validation)
server/   Express API (routes, controllers, model, validation, estimate logic, tests)
docs/     Technical report
```

## Known limitations

- Submitted briefs are stored but no email notification is sent; they are read through the admin endpoint or the database.
- The estimate uses fixed rules and is only a planning aid.
- This is a standalone prototype, not integrated into the live cynbit.in codebase.
