# 🎬 Online Movie Ticket Booking System

A front-end-only movie ticket booking website built with **HTML, CSS, and Vanilla JavaScript**, redesigned with a shared **Generative Design UI** (procedural flow-field artwork, hairline plotter panels, registration marks, signal-lime / electric-cyan / ultraviolet / coral accents, Space Grotesk + JetBrains Mono typography, consistent header/footer on every page).  
Users can register/login, browse movies, pick a show (date, time, theater), select seats, and pay with a simulated KPay / Wave Pay / CB Pay form. After payment, a **Ticket ID** (booking reference) is shown in the confirmation dialog and saved to **My bookings**.

Everything is stored in the browser using `localStorage` and `sessionStorage` — **no backend or database is required**.

**Live Demo:** https://satayaprakash720.github.io/online-movie-ticket-booking-system/  
**Repository:** https://github.com/satayaprakash720/online-movie-ticket-booking-system

---

## ✨ Features

- 🍿 **Home page** with an auto-sliding hero slider and movie cards (each with **Book** + **Details** buttons)
- 🔍 **Movies page** with search filtering by title or genre
- 🎞️ **8 movie detail pages** with poster, genre, cast, synopsis, and a YouTube trailer modal (`movie1.html` – `movie8.html`)
- 🔐 **Register / Login** system with validation (accounts saved in `localStorage`)
- 📅 **Booking page** with next 7 days, 4 showtimes, and 3 theaters
- 💺 **Interactive seat map** (100 seats)
  - Normal seats `A–C` — 3,000 MMK
  - Standard seats `D–F` — 4,000 MMK
  - Premium seats `G–I` — 5,000 MMK
  - Couple seats `J–K` — 15,000 MMK (sold as pairs, e.g. `J1-2`)
- 💳 **Payment page** with KPay / Wave Pay / CB Pay tabs, QR codes, transaction number validation, and payment proof upload — a **Ticket ID** (e.g. `OID-AB12CD`) is shown when payment succeeds
- 🎟️ **My bookings page** listing every confirmed booking (Ticket ID, show details, seats, amount and payment method) saved in this browser
- 🔒 **Double-booking protection** — seats are re-checked when confirming and again when paying, with live cross-tab sync
- 🧭 **Auth-aware shared header/footer** — guest shows *Log in / Sign up*, signed-in users get an account dropdown with *My bookings* and *Log out*
- 🎨 **Generative Design UI on every page** — a deterministic procedural flow-field canvas backdrop, dark hairline plotter panels with registration marks, signal-lime / cyan / ultraviolet / coral accents and gradient headings, monospace metadata, and shared styling across the hero slider, movie details, seat map, checkout, auth screens, About and Contact
- 📱 **Responsive layout** — fluid breakpoints for 17-inch desktop monitors, laptops, tablets and phones, with a compact mobile seat map, a two-column movie grid on phones, mobile navigation and animated reveal sections on every page
- 🛡️ **Tamper resistance** — prices are recalculated from seats, and show details are validated

---

## 🗂️ Project Structure

```text
Online-Movie-Ticket-Booking-System/
├── index.html          # Home page
├── Movies.html         # Movie listing + search
├── movie1.html         # Movie detail pages
├── movie2.html
├── movie3.html
├── movie4.html
├── movie5.html
├── movie6.html
├── movie7.html
├── movie8.html
├── book.html           # Date / time / theater / seat selection
├── payment.html        # Payment + booking confirmation
├── login.html          # Login
├── register.html       # Create account
├── About.html          # About Us + image carousel
├── Contact.html        # Contact info, form + participating cinemas
├── my-bookings.html    # Saved bookings / Ticket IDs for the signed-in user
├── assets/
│   ├── css/
│   │   ├── base.css    # Design tokens, header/footer, buttons, forms, utilities
│   │   ├── pages.css   # Home, Movies, movie details, auth, About, Contact
│   │   ├── booking.css # Booking, payment and my-bookings pages
│   │   ├── site.css    # Static-site add-ons (auth blocks, modals, seat map extras)
│   │   └── generative.css # Generative Design UI theme layer (algorithmic tokens, hairline surfaces, plotter details)
│   ├── js/
│   │   ├── app.js      # Shared UI behaviour (nav, dropdown, slider, reveal, password toggle)
│   │   ├── auth.js     # Auth-aware header/footer + logout
│   │   └── generative.js # Deterministic flow-field canvas backdrop (respects reduced motion)
│   └── img/
│       └── favicon.svg
├── css/
│   ├── movides.css     # Legacy movie detail styles (no longer linked)
│   └── style.css       # Legacy stylesheet (no longer linked)
└── poster/             # Movie posters, cast photos, payment QR codes, hall images, banners
```

---

## 🚀 Run Locally

No installation or build step is needed.

**Option 1 — Open directly**
- Double-click `index.html` to open it in your browser.

**Option 2 — Local server (recommended)**
- With VS Code **Live Server**: right-click `index.html` → *Open with Live Server* (default port `5500`, e.g. `http://127.0.0.1:5500`).
- Or use Python:

```bash
python -m http.server 8000
```

Then visit: `http://localhost:8000`

> For the best experience, use a local server rather than `file://`.

---

## 🌐 Deploy on GitHub Pages

1. Create a new **public** repository on GitHub.
2. Upload **the contents of this folder** so that `index.html` is at the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)`
5. Click **Save** and wait 1–2 minutes.
6. Your site will be live at:

```text
https://satayaprakash720.github.io/online-movie-ticket-booking-system/
```

### Or deploy with Git

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/satayaprakash720/online-movie-ticket-booking-system.git
git push -u origin main
```

Then enable GitHub Pages as described above.

---

## 💾 How Data Is Stored (Browser Only)

### `localStorage` — persistent data

| Key | Description |
|-----|-------------|
| `users` | Array of registered users: `{ name, email, password }` |
| `bookedData` | Booked seats grouped by show. Key format: `encodeURIComponent(movie)\|date\|encodeURIComponent(time)\|encodeURIComponent(theater)` → array of seat IDs |
| `orders` | Array of confirmed bookings: `{ code, email, movie, poster, date, time, theater, seats, price, createdAt, method }` — `code` is the Ticket ID shown after payment (e.g. `OID-AB12CD`) |

### `sessionStorage` — temporary checkout/login flow

| Key | Description |
|-----|-------------|
| `isLoggedIn` | `"true"` after a successful login/register |
| `currentUser` | `{ name, email }` of the logged-in user |
| `pendingBooking` | Movie chosen before login, resumed afterwards |
| `pendingTicket` | Seat selection waiting for payment |
| `pendingRedirect` | Returns the user to the payment page after logging in |

### Booking flow

```text
Movie / Movies page
      │  (not logged in → login.html → back)
      ▼
book.html  ── select date, time, theater, seats
      │      saves pendingTicket + URL params
      ▼
payment.html  ── validates details, recalculates price
      │         checks bookedData again for seat conflicts
      ▼
Saves bookedData + orders in localStorage → shows Ticket ID (OID-XXXXXX)
      │
      ▼
"Back to Home" → index.html  (keep the Ticket ID for your records)
```

**Reset all data:** open DevTools Console and run:

```js
localStorage.clear();
sessionStorage.clear();
```

---

## 🧰 Tech Stack

- HTML5
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (ES6+)
- Browser Web Storage API (`localStorage`, `sessionStorage`)
- Google Fonts (Space Grotesk + JetBrains Mono), inline SVG icons
- YouTube iframe embeds for trailers

No frameworks, no bundler, no npm dependencies.

---

## ⚠️ Important Notes / Limitations

- **This is a school/demo project.** All data stays in the browser where it was created.
- Bookings, users, and seats are **not shared between devices or visitors**. A seat booked on one device will not appear booked to another visitor. Real multi-user booking would require a backend (Firebase, Supabase, Node/Express + database, etc.).
- Payment is **simulated** — no real transaction occurs, and the uploaded payment screenshot is validated only on the client and is not stored.
- Passwords are stored in plain text in `localStorage` for demonstration purposes only.
- Logging in uses `sessionStorage`, so you will be logged out when the browser/tab is closed (registered accounts and bookings remain in `localStorage`).
- An internet connection is needed for external resources (Google Fonts, YouTube trailers, and the About page carousel images). The site's own CSS, JS, icons, posters and QR images work offline.
- Clearing browser storage removes all accounts, bookings, and orders.
- **My bookings** lists the `orders` saved in this browser for the signed-in email — it is a local record only, not a server-side ticket lookup, so clearing site data (or switching devices) removes it.
