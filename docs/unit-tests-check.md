# Unit Test Coverage Check

## Status: PASS — unit tests are present and configured correctly

## Test infrastructure

- **Runner**: Vitest 3 (`vitest.config.ts`, jsdom environment, React plugin, `@` alias to `./src`)
- **Unit command**: `npm test` / `npm run test:unit` → `vitest run`
- **Include pattern**: `src/**/*.{test,spec}.{ts,tsx}` (excludes `tests/` integration/e2e)
- **Setup**: `src/tests/setup.ts` (loads `@testing-library/jest-dom`)
- **Dependencies present**: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `@testing-library/jest-dom`, `@vitejs/plugin-react`

## Unit test files (src/tests)

| File | Area covered |
| --- | --- |
| `scheduling.test.ts` | Slot generation engine (time zones, DST, exceptions, lead time) |
| `reservation-policy.test.ts` | Booking/cancellation policy rules |
| `booking-api.test.ts` | Booking API request handling |
| `booking-timezone.test.ts` | Time-zone conversion in booking flow |
| `booking-flow.test.tsx` | Client booking UI flow (rendering, component) |
| `email-templates.test.ts` | Confirmation/cancellation email templates |
| `dashboard-render.test.tsx` | Client/coach dashboard rendering |
| `home-page.test.tsx` | Landing page rendering |
| `auth-guards.test.ts` | Server-side role guards |
| `auth-redirect.test.ts` | Sign-in redirect behavior |
| `auth-roles.test.ts` | Role-based authorization |
| `validations.test.ts` | Zod schemas (reservations, availability) |
| `rate-limit.test.ts` | Abuse/abuse-prevention limits |
| `observability.test.ts` | Diagnostics/logging without sensitive data |
| `security.test.ts` | Security hardening checks |

## Separate suites (not unit)

- Integration: `tests/integration/reservations.test.ts` via `vitest.integration.config.ts` (`npm run test:integration`, needs DB)
- E2E: `tests/e2e/scheduling.spec.ts` via Playwright (`npm run test:e2e`)

## Verification performed

- All unit tests are under `src/tests/` and matched by the vitest include pattern
- `setup.ts` exists and is referenced by the config
- All test tooling is declared in `package.json` devDependencies
- Unit suite does not require a database or network (integration/e2e are isolated in `tests/`)
