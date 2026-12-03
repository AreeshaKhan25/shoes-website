# STRIDELAB — Shoes Website

Modern footwear storefront built with **HTML, CSS, JavaScript, Node.js, Express, and EJS** (`index.js` + `routes/`), using clean in-memory data (no database required).

## Features

- **Header Navigation**: Brand logo on the left + **Log In** and **Sign Up** action buttons on the right.
- **Landing Page (`/`)**:
  - Interactive **3-slide Hero Slider** with autoplay, arrows, dots, and keyboard support.
  - **3-Shoe Listing Grid** showcasing flagship silhouettes (`Aero Pulse X1`, `Urban Drift Low`, `Apex Trail GTX`).
  - Clicking any shoe card opens its dedicated **Shoe Detail Page (`/shoes/:slug`)** with interactive colorway and US size selectors.
- **Sign Up (`/signup`) & Log In (`/login`)**:
  - Sign Up form with **Name**, **Email**, **Password**, **Confirm Password**, and **Phone Number** with both client-side and server-side validation.
  - Log In form with **Email** and **Password** validation (`demo@stridelab.com` / `Stride123` pre-seeded for instant testing).
  - Successful authentication and root/entry aliases redirect directly to the Landing Page (`/`).
- **Footer**: Quick links and **Follow us on** social links for **Instagram**, **Facebook**, and **YouTube**.

## Project Structure

```text
shoes-website/
├── index.js               # Express app entry point
├── package.json
├── data/
│   ├── shoes.js           # 3-shoe catalog data
│   └── users.js           # In-memory user store & scrypt auth helpers
├── routes/
│   ├── index.js           # Landing page & redirect aliases
│   ├── auth.js            # /login, /signup, /logout routes + validation
│   └── shoes.js           # /shoes/:slug detail route
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── landing.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   └── shoe-detail.ejs
└── public/
    ├── css/style.css
    ├── js/main.js
    ├── js/validation.js
    └── images/
```

## Run Locally

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).
