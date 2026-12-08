# Our Blooms

A small florist website built with React. The pages follow the Our Blooms design: a home page, an about page, a gallery, and email/password accounts (sign up, log in, forgot password, reset password, account).

Sign-up is wired to Supabase. The other account functions are left for you to finish. See **Your TODOs** below.

## Run it

You need [Node.js](https://nodejs.org/) (this project was built with Node 22).

```bash
npm install
cp .env.example .env.local
```

Put your Supabase project URL and publishable key in `.env.local`. The app will not start until both values are set.

```bash
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Other commands:

```bash
npm run build     # make the production files in dist/
npm run preview   # serve that production build locally
```

## Your TODOs

These two files are starters. The pages already call them. You write the Supabase parts.

1. `src/services/auth.js` — `signUp` is done. Finish `logIn`, `sendPasswordReset`, `updatePassword`, and `logOut`. Each one must `return { data, error }`. The hint is in a comment on that function. Pages never call `supabase.auth` themselves.
2. `src/context/AuthContext.jsx` — inside `useEffect`, do the three numbered steps: read the current session, subscribe to auth changes, and unsubscribe when the component goes away. Then delete the placeholder `setLoading(false)` line.

Check your work with the table in `TESTING.md` (T1–T11).

## Folder tour

```
index.html              The one HTML page. React draws into <div id="root">.
vite.config.js          Dev server and build settings.
.env.example            The two variable names Supabase needs. Copy to .env.local.
src/main.jsx            Starts React.
src/App.jsx             Routes, wrapped in AuthProvider.
src/supabaseClient.js   The one Supabase client.
src/services/auth.js    Account functions. Finish the TODOs here.
src/context/AuthContext.jsx  Shares the signed-in user. Finish the TODOs here.
src/index.css           Shared colors, type, and layout.
src/utils/formChecks.js  An optional stricter email check. The forms only require "@".
src/data/arrangements.js  Gallery products (name, price, image).
src/assets/             Photos and icons from the design.
src/components/         Pieces used on more than one page.
  Nav.jsx               Brand and links. Shows Log in / Sign up, or Account / Log out.
  Footer.jsx            Tulip photo, "OB.", Miami, contact email.
  SiteLayout.jsx        Nav + page + footer for Home, About, Gallery.
  AuthLayout.jsx        Grey card and tulips for the account forms.
  PasswordField.jsx     Password box with Show / Hide.
  YellowButton.jsx      The small yellow "About us" button.
  WorkWithUs.jsx        The closing headline on Home and Gallery.
  ScrollToTop.jsx       Jumps to the top when you change pages.
src/pages/              One file per screen.
  Home.jsx  About.jsx  Gallery.jsx  NotFound.jsx
  Signup.jsx  Login.jsx  ForgotPassword.jsx  ResetPassword.jsx  Account.jsx
docs/screenshots/       Desktop pictures of the original six design pages.
```

Each page component has a matching `.css` file. The account forms share `src/pages/auth.css`.

## Project layout

- `src/pages` — one file per page
- `src/components` — reusable pieces like the nav and footer
- `src/services` — talks to Supabase
- `src/context` — shares who is logged in
- `src/assets` — images
- `src/data` — the gallery list (name, price, and photo)
- `src/utils` — small helpers, such as the email check
- `public` — files the site serves as-is, like the favicon
- `docs` — screenshots of the design
- `old-work` — your earlier starter project, kept for class

## React ideas in this project

- **Components** are functions that return JSX (HTML-like markup). `Home` and `Nav` are components.
- **Props** are inputs to a component. See `YellowButton`: `to` is the link, `children` is the label. `PasswordField` takes `value` and `onChange`.
- **State** is data that can change. `useState` in `Signup.jsx` stores what you type. The mobile menu in `Nav.jsx` uses it too. `AuthContext` holds `user` and `loading`.
- **Controlled inputs** read their text from state and update state on every keystroke.
- **Routing** is in `App.jsx`. `react-router-dom` picks a page from the URL.
- **Context** lets the navbar and the account page read the same `user` through `useAuth()`.
- **Mapping** is in `Gallery.jsx`. `arrangements.map(...)` turns the product array into one card each.

## Pages

| Route | What you see |
| --- | --- |
| `/` | Wordmark, hero, offer sticker, photo row, three services, footer |
| `/about` | Lily Smith's story and a link to book a consultation |
| `/gallery` | Nine arrangements and three services |
| `/signup` | Full name, email, password, confirm password |
| `/login` | Email and password |
| `/forgot-password` | Email for a reset link |
| `/reset-password` | New password, after you open the email link |
| `/account` | Welcome and your email, or a redirect to log in |

The nav brand goes home. **Gallery** and **About** change pages. **Contact** scrolls to the footer. **About us** opens the about page. **Book a consultation** scrolls to the footer on the about page. Unknown addresses show the "Page not found" screen.

# Our-Bloom
