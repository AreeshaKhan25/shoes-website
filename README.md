# STRIDELAB — Shoes Website

A modern footwear storefront built with **HTML, CSS, JavaScript, Node.js, Express, and EJS** (`index.js` + `routes/`), using an in-memory data layer (no external database required).

**Live Demo (GitHub Pages):** [https://areeshakhan25.github.io/shoes-website/](https://areeshakhan25.github.io/shoes-website/)  
**GitHub Repository:** [https://github.com/AreeshaKhan25/shoes-website](https://github.com/AreeshaKhan25/shoes-website)

---

## Tech Stack

- **Backend:** Node.js, Express (`^4.21.2`), `express-session` (`^1.18.1`)
- **Templating:** EJS (`^3.1.10`) with shared header/footer partials
- **Frontend:** Semantic HTML5, custom responsive CSS3, Vanilla JavaScript (slider, interactive selectors, real-time form validation)
- **Data & Auth:** In-memory shoe catalog (`data/shoes.js`) and in-memory user store (`data/users.js`) using Node's built-in `crypto.scryptSync` salted password hashing

---

## Features

### 1. Header & Navigation (`views/partials/header.ejs`)
- **Brand Logo First:** Clicking the **STRIDELAB** logo on the left navigates back to the Landing Page (`/`).
- **Auth Action Buttons:** **Log In** and **Sign Up** buttons appear on the right across the landing, login, signup, and shoe detail pages. When signed in, displays the user's name pill and a **Log Out** button.

### 2. Landing Page (`views/landing.ejs`)
- **Hero Slider (`#heroSlider`):**
  - 3-slide interactive showcase highlighting each flagship shoe.
  - Supports Previous/Next arrow buttons, clickable dot pagination, slide counter (`01 / 03`), hover pause, keyboard arrow navigation, and 5-second auto-advance.
- **3-Shoe Listing Grid (`#collection`):**
  - Displays 3 shoes (`Aero Pulse X1`, `Urban Drift Low`, `Apex Trail GTX`).
  - Clicking anywhere on a shoe listing card opens its dedicated detail page (`/shoes/:slug`).

### 3. Shoe Detail Page (`views/shoe-detail.ejs`)
- Breadcrumb navigation back to the landing page (`/`).
- Studio product image, category, rating/reviews count, price, and description.
- Interactive **Colorway** selector and **US Shoe Size** selector (`7` through `12`).
- **Add to Bag** confirmation banner and **Technical Specifications** table.
- **More Shoes in the Collection** section linking to the remaining 2 shoes.

### 4. Sign Up & Log In Pages with Validation
- **Sign Up (`GET/POST /signup`, `views/signup.ejs`):**
  - Fields: **Full Name**, **Email**, **Phone Number**, **Password**, and **Confirm Password** (with show/hide password toggles).
  - **Client-side (`public/js/validation.js`) & Server-side (`routes/auth.js`) validation:**
    - **Full Name:** Required, at least 2 characters, letters/spaces/hyphens/apostrophes only.
    - **Email:** Required, valid email format, prevents duplicate registration.
    - **Phone Number:** Required, 10–15 digits (allows `+`, spaces, parentheses, hyphens).
    - **Password:** Required, minimum 8 characters, must contain uppercase, lowercase, and a number.
    - **Confirm Password:** Required, must match Password.
  - On success, creates the user account and redirects to the **Log In** page (`/login`) with a confirmation message.

- **Log In (`GET/POST /login`, `views/login.ejs`):**
  - Heading + **Email** and **Password** inputs with validation and show/hide toggle.
  - Pre-seeded demo credentials for quick testing:
    - **Email:** `demo@stridelab.com`
    - **Password:** `Stride123`
  - On success, signs the user in and redirects to the Landing Page (`/`).

- **Automatic Landing Page Redirects:**
  - Opening `/`, `/landing`, `/home`, `/index`, or any unmatched route lands on or redirects to `/`.

### 5. Footer (`views/partials/footer.ejs`)
- Brand summary, quick links, and **Follow us on** links with icons for **Instagram**, **Facebook**, and **YouTube**.

---

## Routes Reference

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Renders the Landing Page (slider + 3-shoe listing) |
| `GET` | `/landing`, `/home`, `/index` | Redirects (`302`) to `/` |
| `GET` | `/login` | Renders the Log In page |
| `POST` | `/login` | Validates credentials; sets session & redirects to `/` on success |
| `GET` | `/signup` | Renders the Sign Up page |
| `POST` | `/signup` | Validates all 5 fields; creates user & redirects to `/login` on success |
| `POST` | `/logout` | Destroys session and redirects to `/` |
| `GET` | `/shoes/:slug` | Renders the Shoe Detail page (`aero-pulse-x1`, `urban-drift-low`, `apex-trail-gtx`) |
| `ALL` | `*` | Redirects unknown routes to `/` |

---

## Shoe Catalog (`data/shoes.js`)

| Name | Slug | Category | Price | Image |
| :--- | :--- | :--- | :--- | :--- |
| **Aero Pulse X1** | `aero-pulse-x1` | Performance Running | `$165` | `public/images/shoe-aero-pulse.jpg` |
| **Urban Drift Low** | `urban-drift-low` | Everyday Court | `$140` | `public/images/shoe-urban-drift.jpg` |
| **Apex Trail GTX** | `apex-trail-gtx` | All-Terrain Trail | `$185` | `public/images/shoe-apex-trail.jpg` |

---

## Project Structure

```text
shoes-website/
├── .vscode/
│   ├── launch.json            # F5 debug/run configuration for Express
│   └── settings.json          # EJS -> HTML association & Emmet settings
├── data/
│   ├── shoes.js               # 3-shoe product catalog & lookup helpers
│   └── users.js               # In-memory user store & scrypt password helpers
├── public/
│   ├── css/
│   │   └── style.css          # Responsive layout, slider, cards, auth & footer styles
│   ├── images/
│   │   ├── shoe-aero-pulse.jpg
│   │   ├── shoe-apex-trail.jpg
│   │   └── shoe-urban-drift.jpg
│   └── js/
│       ├── main.js            # Hero slider, flash dismiss, detail page selectors
│       └── validation.js      # Client-side Sign Up & Log In validation + password toggle
├── routes/
│   ├── auth.js                # /login, /signup, /logout handlers & validation
│   ├── index.js               # Landing page & redirect aliases
│   └── shoes.js               # /shoes/:slug detail route
├── views/
│   ├── partials/
│   │   ├── header.ejs         # Sticky header with logo + Log In & Sign Up buttons
│   │   └── footer.ejs         # Footer with Follow us on Instagram, Facebook, YouTube
│   ├── landing.ejs            # Hero slider + 3-shoe listing page
│   ├── login.ejs              # Log In page
│   ├── shoe-detail.ejs        # Individual shoe detail page
│   └── signup.ejs             # Sign Up page
├── .gitignore
├── index.js                   # Express server entry point (default port 3000)
├── package.json
├── package-lock.json
└── README.md
```

---

## Setup & Run Locally

1. **Clone the repository** (if setting up on another machine):
   ```bash
   git clone https://github.com/AreeshaKhan25/shoes-website.git
   cd shoes-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   Or run with file-watch mode during development:
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   Visit [http://localhost:3000](http://localhost:3000) (or set a custom port with `PORT=4000 npm start`).

---

## Using in VS Code

1. Open the `shoes-website` folder in VS Code:
   ```bash
   code .
   ```
2. Press **`F5`** (or open **Run and Debug** -> **Run Shoes Website (Express)**) to launch `index.js` directly using `.vscode/launch.json`.
3. `.vscode/settings.json` automatically enables HTML syntax highlighting and Emmet completions inside `.ejs` files.

---

## GitHub Pages Deployment (Static Version)

GitHub Pages only hosts static HTML/CSS/JS files and does not execute a Node.js/Express backend. To keep the Express + EJS app intact on `main` while providing a live site on GitHub Pages:

- `scripts/build-pages.js` (`npm run build:pages`) renders the EJS templates into static HTML pages inside `dist-pages/` and includes `public/js/static-auth.js` so Sign Up (`signup.html` → `login.html`), Log In (`login.html` → `index.html`), and session state work in the browser via `localStorage`.
- The generated `dist-pages/` output is published to the **`gh-pages`** branch and served at [https://areeshakhan25.github.io/shoes-website/](https://areeshakhan25.github.io/shoes-website/).
