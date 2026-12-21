# 🎬 Online Movie Ticket Booking System

A front-end-only movie ticket booking website built with **HTML, CSS, and Vanilla JavaScript**.  
Users can register/login, browse movies, pick a show (date, time, theater), select seats, and pay with a simulated KPay/Wave Pay form. After payment, a **Ticket ID** (booking reference) is shown in the confirmation dialog.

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
- 💳 **Payment page** with KPay / Wave Pay tabs, transaction number validation, and payment proof upload — a **Ticket ID** (e.g. `OID-AB12CD`) is shown when payment succeeds
- 🔒 **Double-booking protection** — seats are re-checked when confirming and again when paying, with live cross-tab sync
- 📱 **Responsive layout** with mobile hamburger navigation on every page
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
├── Contact.html        # Contact info + form
├── css/
│   ├── movides.css     # Movie detail page styles
│   └── style.css       # Legacy stylesheet (not linked)
└── poster/             # Movie posters, cast photos, payment logos, banners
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
- Font Awesome icons, Google Fonts
- Tailwind CSS CDN (About page only)
- YouTube iframe embeds for trailers

No frameworks, no bundler, no npm dependencies.

---

## ⚠️ Important Notes / Limitations

- **This is a school/demo project.** All data stays in the browser where it was created.
- Bookings, users, and seats are **not shared between devices or visitors**. A seat booked on one device will not appear booked to another visitor. Real multi-user booking would require a backend (Firebase, Supabase, Node/Express + database, etc.).
- Payment is **simulated** — no real transaction occurs, and the uploaded payment screenshot is validated only on the client and is not stored.
- Passwords are stored in plain text in `localStorage` for demonstration purposes only.
- Logging in uses `sessionStorage`, so you will be logged out when the browser/tab is closed (registered accounts and bookings remain in `localStorage`).
- An internet connection is needed for external resources (Font Awesome, Google Fonts, Tailwind CDN, YouTube trailers, and the About page carousel images).
- Clearing browser storage removes all accounts, bookings, and orders.
- There is **no online ticket lookup/tracking page** — the Ticket ID is displayed once in the confirmation dialog after payment, so save it if you need a record of the booking.

---

## 👥 Credits

Developed by **Cinema Team** as an educational project.
