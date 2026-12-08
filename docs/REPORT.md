# Technical Report: Guided Project Brief Builder for cynbit.in

**Role:** Full Stack Developer Intern assessment, Cynbit Technologies
**Author:** Harshita Tilokani

## 1. Project Overview

The prototype is a three-step guided form that lets a visitor describe a project to Cynbit in a structured way. It replaces the single free-text message box on the Contact page. The visitor selects a service, the items they need, a timeline and a budget range, then adds a description and contact details. The server validates the brief, stores it in MongoDB and returns a reference ID.

## 2. Problem Statement

I reviewed the home, Services and Contact pages of cynbit.in. The Services page presents four areas (AI automation, custom IT and cloud, digital marketing, plus a technology list) with an "Inquire" button for each. The Contact page, where those buttons lead, has a form with name, email, optional company, optional industry and a free-text message. It says the team will "analyze your requirements and prepare a tailored strategic overview", and the FAQ says a discovery call follows first contact.

The opportunity: a free-text message gives the team little to work with. It does not capture which service, what scope, how soon or what budget range, and the visitor gets no sense of what to write. Every inquiry therefore needs a follow-up conversation just to collect basics. Visitors are mostly small and mid-sized business owners and startup founders who know their goal but not how to describe it technically.

I did not test how many visitors abandon the current form, so I make no claim about conversion figures.

## 3. Proposed Solution

The form asks for the same information a discovery call would start with, in a guided order:

1. **Service**: four options mirroring the Services page.
2. **Scope**: items specific to the chosen service, a timeline and a budget range.
3. **Details**: project description, name, email, optional company.

A summary panel stays visible and shows the selections and an indicative effort range in weeks. If the chosen timeline is shorter than the minimum estimate, a note says the team may suggest phased delivery. After submission the visitor sees a reference ID.

## 4. Technology Stack

| Layer | Choice | Reason |
|---|---|---|
| Frontend | React with Vite | Component-based multi-step UI; I already use React |
| Backend | Node.js, Express | Small REST API; familiar stack |
| Database | MongoDB with Mongoose | Briefs are single documents with a list of selected items, which fits a document store; schema validation in Mongoose |
| Styling | Plain CSS with variables | No extra dependency; colours can be switched in one place |
| Hosting | Render (one web service) and MongoDB Atlas | Express serves the built React app, so no CORS setup or second deployment is needed in production |

Server dependencies: express, mongoose, cors, dotenv, express-rate-limit.

## 5. Implementation Details

**Architecture.** `client/` holds the React app and `server/` the API. In development Vite proxies `/api` to Express. In production Express serves `client/dist` and the API from one origin.

**Single source of truth.** `server/src/data/options.js` defines services, scope items (with their effort in weeks), timelines and budgets. The frontend fetches them from `GET /api/options` and the server validates against the same data, so the two cannot drift apart.

**Frontend.** `App.jsx` holds the form state and step number. Each step is its own component (`ServiceStep`, `ScopeStep`, `ContactStep`). Options are native radio and checkbox inputs styled as cards, which keeps keyboard and screen-reader support. Each step is validated before the user can continue, and the server repeats the validation on submit.

**Estimate.** `utils/estimate.js` adds the service's base weeks and the weeks for each selected item. The upper bound is 50% above the lower one. The frontend calls `POST /api/estimate` when service, scope or timeline change, so the rules live in one place.

**API.**

| Endpoint | Purpose |
|---|---|
| `GET /api/health` | Status and database connection state |
| `GET /api/options` | Form choices |
| `POST /api/estimate` | Effort range for the live summary |
| `POST /api/inquiries` | Validate and save a brief (`201`, or `400` with per-field errors) |
| `GET /api/inquiries` | Latest 50 briefs, protected by an `x-admin-key` header |

**Database.** One collection, `inquiries`: reference (unique), name, email, company, service, features[], timeline, budget, description, estimate, status (`new` by default) and timestamps.

**Validation and errors.** The server checks name and description length, email format, that the service, timeline and budget exist, and that every selected item belongs to the chosen service. Non-string input is ignored rather than trusted. Invalid input returns `400` with a message per field. Unexpected failures return a generic `500` message and are logged. The frontend shows server errors and keeps the entered data, and never shows a success screen unless the API returned `201`. The API is rate limited and the JSON body is capped at 20 KB.

## 6. Testing and Results

**Performed during development (sandbox):**

- Unit tests for the validation and estimate logic using Node's built-in test runner: 9 tests, 9 passed. Covered: valid input and email normalisation, empty body, bad email, an item from the wrong service, short description, non-string input, estimate arithmetic, the tight-timeline flag and an unknown service.

**Not performed in the sandbox:** the sandbox had no network access, so dependencies could not be installed and the API, database, frontend build and deployment could not be run there. These must be tested on a real machine before submission. Fill in the Result column from your own run:

| Check | Result |
|---|---|
| Full journey: choose service, scope, details, submit, see reference ID | |
| Document appears in MongoDB with the expected fields | |
| Empty required fields blocked on each step | |
| Invalid email blocked | |
| Changing service clears the selected scope items | |
| Tight-timeline note appears (e.g. asap with mobile app and web app) | |
| `POST /api/inquiries` with invalid body returns `400` and field errors | |
| `GET /api/inquiries` without key returns `401`; with key returns data | |
| Backend stopped: form shows an error and keeps entered data | |
| Layout at about 375 px, 768 px and 1280 px widths | |
| No browser console errors | |
| Deployed `/api/health` shows `db: connected` | |
| Same journey repeated on the deployed URL | |

Screenshots: `<add screenshots of each step, the success screen and a validation error>`

**Known limitations**

- No email notification is sent; briefs are read from the database or the admin endpoint.
- The estimate is rule-based and only indicative.
- The visual theme uses placeholder colours and a system font, not Cynbit's exact brand styling.
- Standalone prototype; not integrated into the live site.
- The free Render tier sleeps when idle, so the first load can be slow.

## 7. Future Improvements

- Email notification to the team (for example through Nodemailer) when a brief arrives.
- A small protected admin page to view briefs and change their status.
- Match the live site's exact design tokens and embed the form on the Contact page.
- Pre-select the service when a visitor arrives from one of the "Inquire" buttons on the Services page.

## 8. Links

- GitHub repository: `<add URL>`
- Live prototype: `<add URL>`
