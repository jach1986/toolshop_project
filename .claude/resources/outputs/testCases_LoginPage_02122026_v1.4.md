# Test Cases: Login Page

- **URL:** https://practicesoftwaretesting.com/auth/login
- **Date:** 02-12-2026
- **Version:** v1.4 (same as `scenariosListFor_LoginPage_02122026_v1.4.md`)
- **Total:** 27 test cases, one per scenario (TC-0NN covers SC-0NN)
- **Conventions:** UI texts are quoted as shown by the application (Spanish interface). Credentials are never written in this file: `<registered email>` and `<valid password>` come from the environment variables of the test account. Cases marked **(to be verified)** have an expected result that was deduced and not yet observed.

---

# Test Case: TC-001 - Registered user logs in with valid credentials

- **Scenario:** SC-001
- **Feature / Module:** Login
- **Type:** Happy path
- **Tags / Layer:** `@smoke` `@ui`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
A registered customer account exists. The user is logged out and on `/auth/login`.

## Scenario
- **Given:** the login page is displayed
- **When:** the user enters `<registered email>` and `<valid password>` and clicks "Iniciar sesión"
- **Then:** the user is redirected to `/account` **And** the account page is shown

## Test Data
Email: `<registered email>`. Password: `<valid password>`.

---

# Test Case: TC-002 - Login page shows all its elements

- **Scenario:** SC-002
- **Feature / Module:** Login
- **Type:** Happy path
- **Tags / Layer:** `@smoke` `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is logged out.

## Scenario
- **Given:** the user opens `/auth/login`
- **When:** the page finishes loading
- **Then:** the heading "Iniciar sesión", the "Sign in with Google" button, the fields "Dirección de correo electrónico *" and "Contraseña *", the show/hide password button, the submit button "Iniciar sesión" and the links "Registra tu cuenta" and "¿Olvidaste tu contraseña?" are visible

## Test Data
None.

---

# Test Case: TC-003 - Form is submitted with the Enter key

- **Scenario:** SC-003
- **Feature / Module:** Login
- **Type:** Positive
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Low
- **Automation Status:** To Automate

## Background / Preconditions
The user is logged out and on `/auth/login`.

## Scenario
- **Given:** the user typed `<registered email>` and `<valid password>`
- **When:** the user presses Enter while the focus is in the password field
- **Then:** the form is submitted **And** the user is redirected to `/account` (to be verified; with empty or invalid data, Enter was observed to trigger the validation messages)

## Test Data
Email: `<registered email>`. Password: `<valid password>`.

---

# Test Case: TC-004 - Show/hide button toggles the password visibility

- **Scenario:** SC-004
- **Feature / Module:** Login
- **Type:** Positive
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Low
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login` and typed a password.

## Scenario
- **Given:** the password is masked
- **When:** the user clicks the show/hide button once, and then clicks it again
- **Then:** after the first click the password is shown as plain text **And** after the second click it is masked again (second click to be verified)

## Test Data
Password: `Sample123!`.

---

# Test Case: TC-005 - "Forgot your password" link opens its page

- **Scenario:** SC-005
- **Feature / Module:** Login
- **Type:** Positive
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the link "¿Olvidaste tu contraseña?" is visible
- **When:** the user clicks it
- **Then:** the URL is `/auth/forgot-password` **And** the page title is "Forgot Password - Practice Software Testing - Toolshop - v5.0"

## Test Data
None.

---

# Test Case: TC-006 - "Register your account" link opens the registration page

- **Scenario:** SC-006
- **Feature / Module:** Login
- **Type:** Positive
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the link "Registra tu cuenta" is visible and its `href` is `/auth/register`
- **When:** the user clicks it
- **Then:** the URL is `/auth/register` **(to be verified)**

## Test Data
None. **Note:** with the automation browser tool the click did not change the URL (twice). Confirm manually before automating.

---

# Test Case: TC-007 - "Sign in with Google" starts the Google flow

- **Scenario:** SC-007
- **Feature / Module:** Login
- **Type:** Positive
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Low
- **Automation Status:** Manual

## Background / Preconditions
The user is logged out and on `/auth/login`. A Google test account is available.

## Scenario
- **Given:** the "Sign in with Google" button is visible
- **When:** the user clicks it
- **Then:** the Google sign-in dialog or page is opened **(to be verified)**

## Test Data
Google test account (not stored in this file). External flow: not suitable for automation.

---

# Test Case: TC-008 - Empty form shows required messages for both fields

- **Scenario:** SC-008
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@smoke` `@ui`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login` with both fields empty.

## Scenario
- **Given:** both fields are empty
- **When:** the user clicks "Iniciar sesión"
- **Then:** the message "El correo electrónico es obligatorio" is shown under the email field **And** the message "La contraseña es obligatoria" is shown under the password field **And** the user stays on `/auth/login`

## Test Data
Email: empty. Password: empty.

---

# Test Case: TC-009 - Only the email is empty

- **Scenario:** SC-009
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the email is empty and the password is filled
- **When:** the user clicks "Iniciar sesión"
- **Then:** the message "El correo electrónico es obligatorio" is shown **And** no password message is shown **And** the user stays on `/auth/login` **(to be verified)**

## Test Data
Email: empty. Password: `Sample123!`.

---

# Test Case: TC-010 - Only the password is empty

- **Scenario:** SC-010
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the email is filled and the password is empty
- **When:** the user clicks "Iniciar sesión"
- **Then:** the message "La contraseña es obligatoria" is shown **And** no email message is shown **And** the user stays on `/auth/login` **(to be verified)**

## Test Data
Email: `qa.user@example.com`. Password: empty.

---

# Test Case: TC-011 - Invalid email format is rejected

- **Scenario:** SC-011
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@smoke` `@ui`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the user typed an email without the `@` format
- **When:** the user clicks "Iniciar sesión"
- **Then:** the message "El formato del correo electrónico no es válido" is shown **And** the email field is marked as invalid **And** the user stays on `/auth/login`

## Test Data
Email: `not-an-email`. Password: `abc`.

---

# Test Case: TC-012 - Unregistered email with any password is rejected

- **Scenario:** SC-012
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@smoke` `@ui` `@api`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
The email below does not belong to any registered account.

## Scenario
- **Given:** the user is on `/auth/login`
- **When:** the user submits a well-formed unregistered email and a password
- **Then:** an alert with "Invalid email or password" is shown **And** the user stays on `/auth/login` **And** no session is created

## Test Data
Email: `qa.nonexistent.user@example.com`. Password: `WrongPass123!`.

---

# Test Case: TC-013 - Registered email with a wrong password is rejected

- **Scenario:** SC-013
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@smoke` `@ui` `@api`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
A registered account exists. Run this case only once per run to avoid a lockout (see TC-024).

## Scenario
- **Given:** the user is on `/auth/login`
- **When:** the user submits `<registered email>` with a wrong password
- **Then:** an alert with "Invalid email or password" is shown **And** the user stays on `/auth/login` **And** the message is the same as in TC-012, so it does not reveal whether the email exists

## Test Data
Email: `<registered email>`. Password: `WrongPass123!`.

---

# Test Case: TC-014 - SQL injection string in the email field is rejected

- **Scenario:** SC-014
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@ui`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the user typed an SQL injection string in both fields
- **When:** the user presses Enter
- **Then:** the message "El formato del correo electrónico no es válido" is shown **And** the user stays on `/auth/login` **And** no session is created

## Test Data
Email: `' OR '1'='1`. Password: `' OR '1'='1`.

---

# Test Case: TC-015 - SQL injection string in the password field is rejected

- **Scenario:** SC-015
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@api` `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The email below is well-formed.

## Scenario
- **Given:** the user typed a well-formed email and an SQL injection string as password
- **When:** the user clicks "Iniciar sesión"
- **Then:** an alert with "Invalid email or password" is shown **And** no session is created **And** no server error is shown **(to be verified)**

## Test Data
Email: `qa.nonexistent.user@example.com`. Password: `' OR '1'='1`.

---

# Test Case: TC-016 - Script payload is not executed

- **Scenario:** SC-016
- **Feature / Module:** Login
- **Type:** Negative
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the user typed a script payload in the fields
- **When:** the user clicks "Iniciar sesión"
- **Then:** no JavaScript dialog appears **And** the payload is not rendered as HTML in any message **And** a validation message or "Invalid email or password" is shown **(to be verified)**

## Test Data
Email: `<script>alert(1)</script>@example.com`. Password: `<script>alert(1)</script>`.

---

# Test Case: TC-017 - A short password is not rejected by the client

- **Scenario:** SC-017
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Low
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the user typed a 3-character password
- **When:** the user leaves the password field and clicks "Iniciar sesión"
- **Then:** no minimum length message is shown for the password **And** the credentials are checked by the server (alert "Invalid email or password" with a well-formed email)

## Test Data
Email: `qa.nonexistent.user@example.com`. Password: `abc`. **Note:** observed behavior. Confirm with the product team that no client-side length rule is expected.

---

# Test Case: TC-018 - Old server alert disappears when a new validation error appears

- **Scenario:** SC-018
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login` and already got the alert "Invalid email or password" (see TC-012).

## Scenario
- **Given:** the alert "Invalid email or password" is visible
- **When:** the user changes the email to an invalid format and presses Enter
- **Then:** the message "El formato del correo electrónico no es válido" is shown **And** the previous alert "Invalid email or password" is no longer visible

## Test Data
Step 1: `qa.nonexistent.user@example.com` / `WrongPass123!`. Step 2: email `not-an-email`. **Note:** observed behavior is that BOTH messages are visible at the same time (possible defect). This case is expected to fail until it is fixed.

---

# Test Case: TC-019 - Login error message uses the interface language

- **Scenario:** SC-019
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The interface language is Spanish (ES).

## Scenario
- **Given:** the user is on `/auth/login` with the Spanish interface
- **When:** the user submits wrong credentials
- **Then:** the error alert is shown in Spanish

## Test Data
Email: `qa.nonexistent.user@example.com`. Password: `WrongPass123!`. **Note:** observed text is "Invalid email or password" (English). This case is expected to fail until it is translated (possible defect).

---

# Test Case: TC-020 - Email with leading or trailing spaces

- **Scenario:** SC-020
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
A registered account exists. The user is on `/auth/login`.

## Scenario
- **Given:** the user typed the registered email with a space before and after it
- **When:** the user enters the valid password and clicks "Iniciar sesión"
- **Then:** the spaces are ignored and the user is redirected to `/account`, or a clear validation message is shown **(to be verified: define the expected behavior with the product team)**

## Test Data
Email: ` <registered email> ` (with spaces). Password: `<valid password>`.

---

# Test Case: TC-021 - Very long email and password values

- **Scenario:** SC-021
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui` `@api`
- **Priority / Risk:** Low
- **Automation Status:** To Automate

## Background / Preconditions
The user is on `/auth/login`.

## Scenario
- **Given:** the user pasted a 300-character email local part and a 300-character password
- **When:** the user clicks "Iniciar sesión"
- **Then:** the page does not break **And** a validation message or "Invalid email or password" is shown **And** no server error page appears **(to be verified)**

## Test Data
Email: 300 `a` characters followed by `@example.com`. Password: 300 `A` characters.

---

# Test Case: TC-022 - Double click on the submit button

- **Scenario:** SC-022
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui` `@api`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
A registered account exists. The user is on `/auth/login`.

## Scenario
- **Given:** the user typed valid credentials
- **When:** the user double-clicks "Iniciar sesión"
- **Then:** only one login request is sent **And** the user ends on `/account` with one active session **And** no error is shown **(to be verified)**

## Test Data
Email: `<registered email>`. Password: `<valid password>`. Check the number of login requests in the browser network tab.

---

# Test Case: TC-023 - Browser back button returns to the login page

- **Scenario:** SC-023
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui`
- **Priority / Risk:** Low
- **Automation Status:** To Automate

## Background / Preconditions
The user is logged out and on `/auth/login`.

## Scenario
- **Given:** the user clicked "¿Olvidaste tu contraseña?" and is on `/auth/forgot-password`
- **When:** the user clicks the browser back button
- **Then:** the user is on `/auth/login` **And** the login form is displayed and works normally **(to be verified)**

## Test Data
None. Related observation: the same navigation back was done once with the automation tool and the login page was shown.

---

# Test Case: TC-024 - Repeated failed attempts for a registered account

- **Scenario:** SC-024
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@api` `@security`
- **Priority / Risk:** Medium
- **Automation Status:** Manual

## Background / Preconditions
Use a **dedicated test account that can be locked**. Do not use the shared or personal account: the lockout rule is unknown.

## Scenario
- **Given:** a dedicated registered test account exists
- **When:** the user submits a wrong password several times in a row (5 attempts)
- **Then:** the application shows a lockout or throttling message after a number of attempts **And** a correct password is rejected while the account is locked **(to be verified: the lockout rule is not documented)**

## Test Data
Email: `<dedicated test account email>`. Password: `WrongPass123!` repeated.

---

# Test Case: TC-025 - Opening the login URL while logged in

- **Scenario:** SC-025
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
The user is logged in and on `/account`.

## Scenario
- **Given:** an active session at `/account`
- **When:** the user types or pastes `https://practicesoftwaretesting.com/auth/login` in the address bar and presses Enter
- **Then:** the session remains active **And** the user is redirected to `/account` (or the login page shows the user as logged in)

## Test Data
Email: `<registered email>`. Password: `<valid password>`. **Note:** observed behavior is that the login form is displayed and the session is lost (possible defect). The expected result is the usual behavior of similar applications and must be confirmed with the product team.

---

# Test Case: TC-026 - Reloading the page keeps the session

- **Scenario:** SC-026
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@smoke` `@ui`
- **Priority / Risk:** Medium
- **Automation Status:** To Automate

## Background / Preconditions
The user is logged in and on `/account`.

## Scenario
- **Given:** an active session at `/account`
- **When:** the user reloads the page with F5
- **Then:** the user stays on `/account` **And** no new login is required

## Test Data
Email: `<registered email>`. Password: `<valid password>`.

---

# Test Case: TC-027 - Opening another URL in the address bar keeps the session

- **Scenario:** SC-027
- **Feature / Module:** Login
- **Type:** Edge
- **Tags / Layer:** `@ui`
- **Priority / Risk:** High
- **Automation Status:** To Automate

## Background / Preconditions
The user is logged in and on `/account`.

## Scenario
- **Given:** an active session at `/account`
- **When:** the user types `https://practicesoftwaretesting.com/` in the address bar and presses Enter
- **Then:** the home page is displayed **And** the user is still logged in (the menu shows the user instead of "Iniciar sesión")

## Test Data
Email: `<registered email>`. Password: `<valid password>`. **Note:** observed behavior is that the session is NOT kept (possible defect). It affects automation: `page.goto()` is a full page load.
