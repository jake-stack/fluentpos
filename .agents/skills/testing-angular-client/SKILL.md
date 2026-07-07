---
name: testing-angular-client
description: Build, unit-test, and smoke-test the fluentpos Angular frontend (src/client). Use when verifying Angular upgrades or frontend changes.
---

# Testing the fluentpos Angular client

The Angular app lives in `src/client`. The repo also has an ASP.NET backend (`src/`), but the
frontend can be smoke-tested on its own.

## Install / build
```
cd src/client
npm install --legacy-peer-deps   # older peer deps conflict under npm >=7; CI uses Node 14 + npm 6 which is lenient
npm run build
```
Build warnings about deprecated `~` tilde SCSS imports are expected (harmless until Angular 15+).

## Unit tests (Karma)
Karma needs a real Chrome binary and `--no-sandbox` in this sandbox. A `ChromeHeadlessNoSandbox`
custom launcher is defined in `karma.conf.js`. Run:
```
cd src/client
CHROME_BIN=$(ls /opt/.devin/chrome/chrome/linux-*/chrome-linux64/chrome | head -1) \
  npx ng test --watch=false --browsers=ChromeHeadlessNoSandbox
```
Note: `/home/ubuntu/.local/bin/google-chrome` is NOT a real Chrome — it's a CDP helper that opens
URLs in the already-running desktop Chrome, so it can't be used as `CHROME_BIN`. Use the
`/opt/.devin/chrome/...` binary path instead (path/version may change over time).

The checked-in `.spec.ts` files are mostly default CLI scaffolds; if they fail to compile/run after
an upgrade it's usually missing DI providers (e.g. dialogs need `MatDialogRef` + `MAT_DIALOG_DATA`)
or a missing `TranslateModule.forRoot()` / `NO_ERRORS_SCHEMA`, not a real regression.

## Smoke test (no backend)
The backend API is expected at `https://localhost:5001` and usually isn't running. You can still
verify the app boots:
```
cd src/client && npx ng serve --host 0.0.0.0 --port 4200
```
Then open http://localhost:4200 — `AuthGuard` redirects an unauthenticated user to `/login`.
Good backend-free checks on the login screen (`src/app/modules/auth/login`):
- "superadmin credentials" / "staff credentials" buttons fill the reactive form and enable Sign In.
- Typing an invalid email surfaces the Material `mat-error` and disables Sign In.
Actual login (POST to the API) and post-login navigation require the backend and can't be tested
frontend-only.

## CI note
GitHub Actions may not run in this fork (0 runs historically). If PR checks never appear, verify
build/tests locally rather than waiting on CI.

## Devin Secrets Needed
None for frontend build/unit/smoke testing. Real end-to-end login would require the running
ASP.NET backend + database (not currently provisioned).
