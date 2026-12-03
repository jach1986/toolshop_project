# Scenarios list: Login Page

- **URL:** https://practicesoftwaretesting.com/auth/login
- **Date:** 02-12-2026
- **Version:** v1.4 (previous: v1, v1.1, v1.2 and v1.3, kept as history)
- **Changes in v1.4:** SC-027 verified manually (another URL typed in the address bar does not keep the session); SC-025 and the related open question reworded: the session loss is not specific to the login page.
- **Changes in v1.3:** SC-026 verified manually (F5 keeps the session); new scenario SC-027 added; open question about SC-025 updated.
- **Changes in v1.2:** SC-001 and SC-025 were clarified by the QA Engineer; new scenario SC-026 added; open questions updated.
- **Changes in v1.1:** SC-001, SC-013 and SC-025 were verified manually by the QA Engineer and their status was updated.
- **App version seen:** Toolshop v2.5 (Angular 20.0.5), UI language: Spanish (ES)
- **Exploration status:** done with the browser tool (no credentials) plus manual checks by the QA Engineer. Scenarios marked *Not executed* were not verified.

## Page elements observed
- Heading "Iniciar sesión"
- Button "Sign in with Google"
- Field "Dirección de correo electrónico *" (placeholder "Tu correo electrónico")
- Field "Contraseña *" (placeholder "Tu contraseña") with a show/hide button
- Button "Iniciar sesión" (submit)
- Links "Registra tu cuenta" (`/auth/register`) and "¿Olvidaste tu contraseña?" (`/auth/forgot-password`)

## Happy path
| ID | Scenario | Status |
|----|----------|--------|
| SC-001 | A registered user logs in with a valid email and password and is redirected to their account | Observed (manual): redirected to `/account` |
| SC-002 | The login page shows its heading, both fields, the submit button, the Google button and both links | Observed |

## Positive
| ID | Scenario | Status |
|----|----------|--------|
| SC-003 | The form is submitted by pressing Enter in a field | Observed (triggers validation) |
| SC-004 | The show/hide button reveals the password as plain text | Observed (reveal); hide again not verified |
| SC-005 | The "forgot your password" link opens `/auth/forgot-password` | Observed |
| SC-006 | The "register your account" link opens `/auth/register` | Not confirmed (see open questions) |
| SC-007 | The "Sign in with Google" button starts the Google sign-in flow | Not executed (external flow) |

## Negative
| ID | Scenario | Status |
|----|----------|--------|
| SC-008 | Submit with both fields empty: "El correo electrónico es obligatorio" and "La contraseña es obligatoria" are shown | Observed |
| SC-009 | Submit with only the email empty | Not executed |
| SC-010 | Submit with only the password empty | Not executed |
| SC-011 | Submit with an invalid email format (`not-an-email`): "El formato del correo electrónico no es válido" is shown | Observed |
| SC-012 | Submit a well-formed email that is not registered with any password: alert "Invalid email or password" is shown, user stays on the page | Observed |
| SC-013 | Submit a registered email with a wrong password | Observed (manual): alert "Invalid email or password" |
| SC-014 | SQL injection string (`' OR '1'='1`) in the email field is rejected by the email format validation | Observed |
| SC-015 | SQL injection string in the password field with a valid email is rejected as invalid credentials | Not executed |
| SC-016 | Script payload (`<script>alert(1)</script>`) in the fields is not executed | Not executed |

## Edge
| ID | Scenario | Status |
|----|----------|--------|
| SC-017 | A very short password (3 characters) shows no client-side length error | Observed |
| SC-018 | The previous "Invalid email or password" alert stays visible when a new client-side validation error appears | Observed (possible defect) |
| SC-019 | The "Invalid email or password" alert is in English while the interface is in Spanish | Observed (possible defect) |
| SC-020 | Email with leading or trailing spaces | Not executed |
| SC-021 | Very long email and password values (more than 255 characters) | Not executed |
| SC-022 | Double click on the submit button does not send duplicate requests | Not executed |
| SC-023 | Browser back button after opening another page and returning to the login page | Not executed |
| SC-024 | Repeated failed attempts for a registered account (possible lockout) | Not executed |
| SC-025 | Opening the login page URL (typed or pasted in the address bar) while logged in at `/account` | Observed (manual): the login form is displayed and the session is lost; the user has to log in again. Same behavior as SC-027, so it is not specific to the login page (possible defect, see open questions) |
| SC-026 | Reloading the page (F5) while logged in at `/account` keeps the session | Observed (manual): the session is kept, no new login is needed |
| SC-027 | Opening another URL of the application (for example the home page) in the address bar while logged in keeps the session | Observed (manual): the session is NOT kept (possible defect, see open questions) |

## Open questions
1. **SC-025 / SC-026 / SC-027:** a reload (F5) on `/account` keeps the session, but typing any other URL of the application in the address bar (the login URL or another page) loses it. It is not known whether this is intended or why it happens (for example, a session kept only in the page and restored only on reload). It also matters for automation: Playwright's `page.goto()` is a full page load, so a test that reaches a page this way may lose the session. How the session is stored (cookie, `localStorage`, `sessionStorage`) has not been checked. The expected behavior for a logged-in user opening the login page is also undefined.
2. **SC-001:** the page after login is `/account`. The elements shown there (title, user name in the menu) were not reported and are needed to write precise expected results.
3. **Register link (SC-006):** its `href` is `/auth/register`, but clicking it twice with the automation tool did not change the URL. It needs a manual check.
4. **SC-004:** the second click on the show/hide button (hide again) was not verified.
5. **Console errors on page load:** an anonymous visit logs `401` errors from `GET /users/me`. It is unclear if this is expected behavior.
6. **Language selector (ES):** it is outside the login form and was not explored.
7. **SC-013:** it is not known whether repeated wrong attempts lock the account (see SC-024).
