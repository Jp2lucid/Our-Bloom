# Account checks

Work through these after you finish the TODOs in `src/services/auth.js` and `src/context/AuthContext.jsx`, and Supabase is running in your Codespace.

Studio is on port **54323**. Mailpit (the inbox for reset emails) is on port **54324**.

| Test | Steps | Expected | Pass? |
| --- | --- | --- | --- |
| T1 | Sign up with a new email and a matching password of at least 8 characters. | You land on `/account` and see `Welcome` plus your name. The new user is in Studio (port 54323). | |
| T2 | Sign up again, but type two different passwords. | The page shows `Passwords do not match`. `signUp` is not called. | |
| T3 | Sign up with an email that already has an account. | An error message is shown on the form. | |
| T4 | Log out, then log in with the same email and password. | You land on `/account`. | |
| T5 | Log in with the wrong password. | The page shows `Incorrect email or password`. | |
| T6 | On Forgot password, submit an email that has an account. | You see `If that email has an account, we sent a reset link. Check your inbox.` The message is in Mailpit (port 54324). | |
| T7 | Submit Forgot password with an email that has no account. | You see the same sentence as T6. | |
| T8 | Open the reset link from Mailpit, set a new password, then try both passwords. | The page shows `Password updated`. The new password logs you in. The old password does not. | |
| T9 | While logged out, open `/account`. | You are sent to `/login`. | |
| T10 | Log in, open `/account`, then refresh the page. | You stay on `/account`. | |
| T11 | Look at the navbar logged out, then logged in. | Logged out: `Log in` and `Sign up`. Logged in: `Account` and `Log out`. | |
