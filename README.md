# PULSE Fitness - Web Technologies Final

PULSE Fitness is a responsive fitness club website continued from the `abaygym` Midterm 2 project. Visitors explore training programs, compare membership plans and send a training request. A small staff page manages program cards and reviews requests. The final version uses vanilla HTML/CSS/JavaScript (existing Tailwind utilities), Node.js + Express and PostgreSQL. There are no customer accounts, payment processing, dashboard analytics or additional database tables.

## Team and responsibilities

Final-project responsibility areas (agree these as a team and record actual contributions in GitHub):

| Member | Responsibility | Files to review, test and commit |
|---|---|---|
| Ануарұлы Абай | Frontend layout, visual design, responsive pages and card appearance | `public/*.html`, `public/css/`, `public/images/` |
| Қарабай Аспандияр | Browser JavaScript, Fetch-based card loading, search/filter, calculator, navigation and theme | `public/js/common.js`, `public/js/home.js`, `public/js/memberships.js`, `public/js/first-visit.js` |
| Гуркин Алексей | Server and database integration, five REST API routes, SQL persistence, program CRUD and administrator access | `server.js`, `db.js`, `setup.js`, `database/`, `private/admin.html`, `public/js/admin.js` |
| Мелис Асанали | Contact form, browser validation, feedback fixes, functional testing and documentation | `public/contact.html`, `public/js/contact.js`, `validation.js`, `tests/`, `README.md`, `docs/` |

Shared responsibility: review the SQL schema and seed data together, test database integration and verify the end-to-end demo. These areas are assigned for the final; individual completed contributions should reflect the work actually performed. Each member commits their own work. Source attribution is recorded in `docs/SOURCES.md`.

## Fixes (Midterm feedback)

The actual lecturer's Midterm feedback was not supplied. The following are observed issues/improvements, not invented feedback. Replace or supplement this table with the actual feedback before submission. If there truly were no mistakes, state “No mistakes in the Midterm feedback”.

| Observed issue or change | What changed | File(s) |
|---|---|---|
| Stray `>` character above coach cards | Removed invalid stray text | `public/contact.html` |
| Membership page logo linked to memberships instead of home | Corrected the logo link | `public/memberships.html` |
| Card layout used fragile width calculations | Responsive 1/2/3/4-column grid; long text wraps | `public/memberships.html`, `public/js/memberships.js`, `public/css/theme.css` |
| Cards loaded from local JSON; form only simulated submission | Added real PostgreSQL-backed JSON routes and Fetch flows | `server.js`, `public/js/memberships.js`, `public/js/contact.js` |

## Run on a new Windows computer

1. Install **Node.js 22 LTS** and PostgreSQL with pgAdmin (if already installed, keep them).
2. In pgAdmin, connect to your existing PostgreSQL server. Right-click **Databases → Create → Database** and name a NEW empty database `pulse_web`. Do not reuse or delete `pulse_fitness` from the SQL course.
3. Extract the ZIP. Open the directory containing `package.json` in VS Code, or type `cmd` in File Explorer's address bar while inside that folder.
4. Run `npm install` (this also creates `package-lock.json`; commit the lockfile).
5. Run `copy .env.example .env` in Command Prompt (PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`). Open `.env` in a text editor and replace `PGPASSWORD` with your PostgreSQL password. Check `PGHOST`, `PGPORT`, `PGUSER` against pgAdmin. Replace `ADMIN_PASSWORD` with a new private password of 12+ characters. Do not commit `.env`.
6. Run `npm start`. It creates both tables, inserts ten cards on first launch and starts Express on port 3000. Later restarts preserve your data. Keep this terminal open.
7. Public site: <http://localhost:3000>. Staff page: <http://localhost:3000/admin.html>. Browser login: username `admin`, password from your own `.env` file. There are no individual accounts or auth tables.
8. To stop the server, press Ctrl+C. To start it again, run `npm start`.

If npm is not recognized, restart the terminal after installing Node.js. If PostgreSQL connection fails, check its Windows service, database name, port and password. If port 3000 is busy, change `PORT` in `.env` and use the new port in the browser. Use fictional contact details in this educational demo.

## API (JSON)

| Method | Route | Purpose | Status |
|---|---|---|---|
| GET | `/api/programs` | Load all training cards | 200 + array |
| POST | `/api/programs` | Add a program (admin) | 201 / 400 |
| DELETE | `/api/programs/:id` | Delete a program (admin) | 204 / 404 |
| POST | `/api/requests` | Save a visitor request | 201 / 400 |
| GET | `/api/requests` | List visitor requests (admin) | 200 + array |

All errors use JSON with an `error` message; unexpected errors are logged and return 500. HTTP 204 intentionally has no response body. Admin endpoints also return 401 without credentials. `req.body` contains the POST JSON and `req.params.id` is the DELETE path parameter. All queries containing input use PostgreSQL placeholders `$1`, `$2`, etc. The backend validates strings, categories, email, dates and lengths again. The frontend uses `textContent`, not visitor text inserted into `innerHTML`.

## Database (two tables)

| Table | Field | Type / rule |
|---|---|---|
| programs | id | SERIAL PRIMARY KEY |
| programs | name | VARCHAR(100), non-empty |
| programs | category | VARCHAR(20), CHECK (Strength, Cardio, Group, Personal) |
| programs | image | VARCHAR(200), NOT NULL (local image) |
| programs | alt | VARCHAR(150), NOT NULL |
| programs | description | VARCHAR(500), non-empty |
| programs | details | VARCHAR(120), non-empty |
| contact_requests | id | SERIAL PRIMARY KEY |
| contact_requests | name | VARCHAR(100), non-empty |
| contact_requests | email | VARCHAR(254), NOT NULL, basic CHECK |
| contact_requests | preferred_date | DATE, NOT NULL |
| contact_requests | message | VARCHAR(300), non-empty |
| contact_requests | created_at | TIMESTAMPTZ, default current time |

`database/schema.sql` creates both tables. `database/seed.sql` inserts ten real program descriptions. `setup.js` initializes an empty database in a transaction and skips seeding if the programs table already exists. The two tables do not need a foreign key because a contact request is not necessarily about a specific program. PostgreSQL, not JavaScript or JSON files, stores the live records.

## Files

```text
public/             # four existing Midterm pages, CSS, JS, images
private/admin.html  # protected staff page (not in public navigation)
server.js           # five API endpoints and static serving
validation.js       # POST validation
db.js              # PostgreSQL connection pool
setup.js            # first-run schema and seed
database/          # schema.sql and seed.sql
docs/              # presentation.pdf, editable PPTX and defense notes
tests/             # validation and API smoke tests
package.json       # dependencies and commands
.env.example       # sample settings, no real credentials
.gitignore         # secrets and dependencies excluded
render.yaml        # optional Render Blueprint configuration
```

## Test and demonstrate

- `npm test`: nine unit tests for server validation (no database needed).
- With `npm start` running in another terminal, `npm run test:api`: exercise all five endpoints with valid and invalid input, authentication, create/list/delete. Uses fictional values and cleans up its own rows; run against a local test database only.
- In the browser: 375px and desktop, burger menu, theme, slider, filters, calculator, contact form, First Visit scroll controls and admin. Use DevTools Console and Network.
- Submit the form incorrectly and then correctly; show the request in admin; add a card and reload the public page; delete the card; restart and confirm data persists. For persistence demonstration, keep a new card until after restart, then delete it.

