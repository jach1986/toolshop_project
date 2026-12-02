# Best practices: Playwright + TypeScript + POM

Reference file for the `qatechlead` code review skill. Every rule can be checked as **Pass / Fail / N/A**.

## How to use this file (for the reviewer)
- Evaluate each rule against the files in scope. Cite the rule ID (for example `BP-11`) in every finding, plus `file:line`.
- The **Severity** of a rule is the default. Raise or lower it only with a reason, and say why.
- **Check** gives a quick way to find violations (patterns for ripgrep/Grep). A match is only a *candidate*: read the code before reporting it.
- Do not report an exception (see the end of the file).
- Rules marked **(team convention)** are proposals. If the project already follows another consistent convention, do not report it, and mention it as a suggestion at most.

Severity: **Blocker** (wrong, leaks a secret or breaks the pipeline) · **Major** (flakiness or high maintenance risk) · **Minor** (readability or consistency) · **Suggestion** (optional).

---

## 1. Architecture and code design

### BP-01 UI interactions live in Page Objects
- **Severity:** Major
- **Rule:** Locators and multi-step UI flows (3 or more actions) belong in `pages/`. Spec files call page object methods and make assertions.
- **Check:** `\.(getBy\w+|locator)\(` inside `tests/**/*.spec.ts` (ignore API and mocking specs).
- **Bad:** a spec that calls `page.getByLabel('Email address').fill(...)` several times.
- **Good:** `await loginPage.login(user, pass);`
- **Why:** if the UI changes, you fix one file instead of many specs.

### BP-02 No assertions inside Page Objects
- **Severity:** Major
- **Rule:** Page objects expose actions and locators. `expect` belongs in the spec.
- **Check:** `expect\(` inside `pages/`.
- **Why:** assertions in page objects hide what the test verifies and make reuse harder.

### BP-03 Page Object structure
- **Severity:** Minor
- **Rule:** One class per page, named `<Name>Page`. It has `readonly page: Page`, locators declared as `readonly x: Locator` and assigned in the constructor, and actions as `async` methods that are awaited.
- **Check:** each file in `pages/` has `constructor(page: Page)` and `this.page = page`.
- **Why:** a predictable structure is easy to read, review and extend.

### BP-04 Strict typing
- **Severity:** Major
- **Rule:** No `any`. API responses and test data have an `interface` or `type`.
- **Check:** `:\s*any\b|as any|<any>` in `tests/` and `pages/`.
- **Bad:** `const body: any = await response.json();`
- **Good:** `const body: UserResponse = await response.json();`
- **Why:** TypeScript catches wrong property names before running the test.

### BP-05 Naming conventions (team convention)
- **Severity:** Minor
- **Rule:** spec files in `kebab-case.spec.ts`, page objects in `PascalCasePage.ts`, test titles describe behavior ("User can add a product to the cart"), no numbering or vague names ("Test 1", "login_3").
- **Check:** list files in `tests/` and `pages/`; read test titles.
- **Why:** a failure in the report must tell what broke without opening the code.

## 2. Fixtures, state and locators

### BP-06 Reuse authentication with `storageState`
- **Severity:** Major
- **Rule:** Login through the UI happens once, in a setup project that saves `storageState`. Other specs must not log in again. Only tests that verify the login itself may use the UI login.
- **Check:** `\.login\(` in `tests/**/*.spec.ts`; `storageState` in `playwright.config.ts`.
- **Why:** repeating the login slows the suite and adds failure points.

### BP-07 Custom fixtures for page objects
- **Severity:** Suggestion
- **Rule:** If `new <X>Page(page)` appears in 3 or more tests, create a custom fixture.
- **Check:** count of `new \w+Page\(page\)`.
- **Why:** removes repeated setup code.

### BP-08 User-facing locators first
- **Severity:** Major
- **Rule:** Priority: `getByRole` > `getByLabel` > `getByPlaceholder` > `getByText` > `getByTestId`. CSS or XPath only if nothing else works, and with a comment. Avoid `nth()`, `first()` and `last()` without a reason.
- **Check:** `locator\(['"\`](//|\.|#|css=|xpath=)`, `\.nth\(`.
- **Why:** these locators survive layout changes and reflect what the user sees.

### BP-09 Isolated tests
- **Severity:** Major
- **Rule:** Each test creates its own data and passes alone, in any order and in parallel. No shared mutable state, and no `test.describe.serial` without a documented reason.
- **Check:** `describe\.serial`, top-level `let` in spec files, tests that read data created by another test.
- **Why:** the config uses `fullyParallel: true`, so hidden dependencies cause random failures.

### BP-10 No hardcoded environment data
- **Severity:** Blocker if a secret, Major otherwise
- **Rule:** No credentials, API keys or full URLs written inside tests. Use `process.env` (loaded from `.env`) and `baseURL` in the config.
- **Check:** `https?://` in `tests/` and `pages/`, `(?i)(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*['"]`.
- **Good:** `await page.fill(..., process.env.TOOLSHOP_USER_PASSWORD!)` and `request.get(`${process.env.TOOLSHOP_API_URL}/products`)`
- **Why:** secrets must not enter the repository, and changing environment must not require editing tests.

## 3. Stability and assertions

### BP-11 No fixed waits
- **Severity:** Major
- **Rule:** No `waitForTimeout`, `setTimeout` or `sleep`. Use auto-waiting and web-first assertions.
- **Check:** `waitForTimeout|setTimeout|sleep\(`.
- **Why:** fixed waits are slow when the app is fast and fail when it is slow.

### BP-12 Web-first assertions
- **Severity:** Major
- **Rule:** Assert on the locator, not on a value read beforehand.
- **Check:** `expect\(await `.
- **Bad:** `expect(await title.isVisible()).toBe(true);`
- **Good:** `await expect(title).toBeVisible();`
- **Why:** web-first assertions retry until the condition is met. The bad version checks once and may fail by timing.

### BP-13 Every asynchronous call is awaited
- **Severity:** Blocker
- **Rule:** `goto`, `fill`, `click`, `response.json()` and web-first `expect(locator)` must have `await`.
- **Check:** lines that start with `page.`, `this.\w+\.(fill|click|check)` or `request.` without `await`; also `const \w+ = (response|page)\.\w+\(` for `json()`.
- **Suggestion:** add the ESLint rule `@typescript-eslint/no-floating-promises` to detect this automatically.
- **Why:** a missing `await` causes random failures or tests that pass without checking anything.

### BP-14 No `test.only` or undocumented `skip`
- **Severity:** Blocker for `.only`, Minor for `skip`/`fixme`
- **Rule:** `test.only` is never committed. `skip` and `fixme` need a comment with the reason or ticket.
- **Check:** `\.only\(`, `\.skip\(`, `\.fixme\(`.
- **Why:** `.only` silently disables the rest of the suite. The config already has `forbidOnly` for CI.

### BP-15 Every test makes meaningful assertions that really run
- **Severity:** Blocker
- **Rule:** Each test has at least one assertion that can fail and is reachable. Assertions or navigation must not live inside callbacks that may never run (for example inside a `page.route` handler). Avoid weak assertions (`toBeTruthy`, `toBeDefined`) when the real value can be compared.
- **Check:** tests with no `expect`; `expect` or `goto` inside `page.route(...)` callbacks.
- **Why:** a test that cannot fail gives false confidence.

### BP-16 API tests check status and body
- **Severity:** Major
- **Rule:** Use the `request` fixture. Check the status code **and** the body content (and structure when possible). Read the body with `await response.json()` (never `response.body`). Send keys from environment variables.
- **Check:** `request\.(get|post|put|patch|delete)` followed by assertions; `response\.body\b` without `()`.
- **Why:** a correct status code does not prove the data is right.

### BP-17 Mocking order
- **Severity:** Major
- **Rule:** Register `page.route` **before** `page.goto`. `goto` and assertions go outside the handler.
- **Check:** order of `page.route` and `page.goto` in mocking specs.
- **Why:** if the route is registered after navigation, the request has already happened.

### BP-18 One behavior per test, no debug leftovers
- **Severity:** Minor
- **Rule:** A test verifies one behavior. Remove `console.log` used for debugging, or use `test.step` / `testInfo.annotations`. Remove the default `example.spec.ts` if unused.
- **Check:** `console\.log`, file `tests/example.spec.ts`.
- **Why:** it keeps reports clean and tests easy to diagnose.

## 4. Configuration, CI/CD and repository

### BP-19 Config for diagnosis and CI
- **Severity:** Major
- **Rule:** In `playwright.config.ts`: `trace` set to `on-first-retry` or `retain-on-failure`; `screenshot: 'only-on-failure'`; `forbidOnly: !!process.env.CI`; `retries` and `workers` depend on `CI`; `baseURL` defined when the tests use one site.
- **Check:** read the `use` block and top-level options.
- **Why:** you need evidence to diagnose failures that happen only on the server.

### BP-20 Debug options disabled in CI
- **Severity:** Minor
- **Rule:** `slowMo`, `headed` and `pause()` must not apply in CI (for example `slowMo: process.env.CI ? 0 : 1000`).
- **Check:** `slowMo`, `headless: false`, `page\.pause\(`.
- **Why:** they make CI slower with no benefit.

### BP-21 CI workflow
- **Severity:** Major
- **Rule:** The workflow uses `npm ci`, sets `timeout-minutes`, passes secrets with `${{ secrets.NAME }}`, uploads the report with `if: ${{ !cancelled() }}`, and its triggers match the branching model.
- **Check:** read `.github/workflows/*.yml`.
- **Sharding:** recommend `--shard` only if the suite takes more than about 10 minutes. For small suites report it as N/A, not as a failure.
- **Why:** a predictable pipeline gives fast and reliable feedback.

### BP-22 Secrets and generated files out of Git
- **Severity:** Blocker
- **Rule:** `.env`, `playwright/.auth/`, `test-results/` and `playwright-report/` are in `.gitignore`. A `.env.example` exists with names and no values.
- **Check:** `git ls-files` must not list `.env` or `.auth`; read `.gitignore`.
- **Why:** a leaked key must be rotated, and a saved session can give access to an account.

### BP-23 Project hygiene
- **Severity:** Minor
- **Rule:** `@playwright/test`, `typescript` and `@types/node` are in `devDependencies`; `package-lock.json` is committed; `tsconfig.json` exists and includes `tests` and `pages`.
- **Check:** read `package.json`, `tsconfig.json`.
- **Why:** it guarantees the same result on every machine.

---

## Exceptions (do not report)
- `tests/setup/*.setup.ts` may log in through the UI (it is the purpose of the setup project).
- Tests whose goal is to verify the login itself may use the UI login (BP-06).
- Public demo credentials published by the Toolshop demo site itself are not sensitive, but still recommend environment variables (BP-10 as Minor, not Blocker).
- Assertions inside `test.step` are normal.
