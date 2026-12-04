# PULSE FITNESS — Midterm 2

A four-page fitness website developed from the Midterm 1 project. The original HTML layout, Tailwind CSS, images and membership prices are retained. All new interactive behavior uses vanilla JavaScript.

## Run the website

Open `project web/index.html` with VS Code Live Server (or another local HTTP server). Do not double-click the HTML file: the JSON request needs HTTP rather than `file://`. On GitHub Pages, use the existing published website URL. No backend or dependencies need to be installed.

## Midterm 2 features

Replace the role labels in the Owner column with the real team members' names before submission. Each member owns exactly two features.

| Owner | Feature | Page | Source |
|---|---|---|---|
| Home owner | R1 — Burger menu (opens, closes and closes on link click) | All pages | `js/common.js` |
| Home owner | Image slider (previous/next, keyboard arrows, looping) | Home | `js/home.js` |
| Memberships owner | R3 — Eight cards loaded from JSON, search, category filter, empty/loading/error states | Memberships | `js/memberships.js`, `data/items.json` |
| Memberships owner | Membership calculator (plan × months, updates on input) | Memberships | `js/memberships.js` |
| Contact owner | R4 — Form validation (required fields, email format, non-past training date, reset after success) | Contact | `js/contact.js` |
| Contact owner | Character counter (300-character limit and warning at 270) | Contact | `js/contact.js` |
| First Visit owner | R2 — Dark/light theme saved in localStorage | All pages | `js/common.js`, `css/theme.css` |
| First Visit owner | Scroll-to-top button | First Visit | `js/first-visit.js` |

**Bonus:** `fetch()` with `async/await` loads `data/items.json` instead of `data.js`. The contact form is a front-end demonstration; it does not send or store personal information.

## Project structure

```text
project web/
  index.html
  memberships.html
  contact.html
  first-visit.html
  images/             # original assets
  css/theme.css       # light-theme overrides, validation feedback
  data/items.json     # eight training program objects
  js/tailwind.js      # existing Tailwind library, unchanged
  js/common.js        # burger and theme
  js/home.js          # slider
  js/memberships.js   # cards and calculator
  js/contact.js       # validation and character counter
  js/first-visit.js   # scroll-to-top
```

## Before submitting

- Confirm the four new program names and descriptions; they currently reuse the existing relevant training photos.
- Apply any remaining lecturer feedback from Midterm 1.
- Test every feature at 375px and 1280px with the browser console open, including the live GitHub Pages version.
- Each member must implement/review their assigned features, explain the code and make at least three meaningful JavaScript commits from their own account. The ZIP does not include Git history.
- Update the owner names in the table and submit the existing GitHub Pages link.
