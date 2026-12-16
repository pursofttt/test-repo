# Non-Functional Requirements (NFR)

## Overview
Cross-cutting quality requirements for Connoisseur Audio that apply across all features, rather than defining a specific behavior.

## Performance
- NFR-P1: Core pages (home, products, product detail) render within 2 seconds on a typical connection.
- NFR-P2: API list endpoints respond within 500 ms for the sample data set.
- NFR-P3: No synchronous blocking work in request handlers that scales with data size.

## Security
- NFR-S1: The Flask `secret_key` is loaded from the environment, never hardcoded in source.
- NFR-S2: Passwords (admin and customer) are stored as one-way hashes.
- NFR-S3: All form input is validated on the server before being persisted or rendered.
- NFR-S4: All user-supplied data rendered in templates is escaped to prevent XSS.
- NFR-S5: State-changing form routes (POST/PUT/DELETE) are protected with CSRF tokens.
- NFR-S6: Role-gated routes are enforced server-side, not only hidden in the UI.
- NFR-S7: Sensitive configuration (credentials, keys) is never committed to the repository.

## Reliability and Data Integrity
- NFR-R1: A product write either fully succeeds or fully fails; no partial writes.
- NFR-R2: Deleting a product removes all dependent records (cart, wishlist references, reviews).
- NFR-R3: The data store tolerates concurrent reads; concurrent writes do not silently lose data.

## Usability and Accessibility
- NFR-U1: The app is usable on mobile, tablet, and desktop viewports.
- NFR-U2: Interactive controls are reachable and operable by keyboard alone.
- NFR-U3: Interactive elements expose appropriate ARIA labels and roles.
- NFR-U4: Meaningful status changes (errors, successes) are conveyed beyond color alone.
- (See `Accessibility and Usability Requirements.md` for the full checklist.)

## Maintainability
- NFR-M1: Routes are organized so a single file does not hold all endpoint logic (blueprints as the app grows).
- NFR-M2: Configuration (thresholds, categories, secrets) lives in one place.
- NFR-M3: The codebase follows a single, documented coding style.

## Compatibility
- NFR-C1: Supports current versions of the major evergreen browsers (Chrome, Edge, Firefox, Safari).
- NFR-C2: No browser-only storage (e.g. `localStorage`) is a hard dependency for core functionality.

## Testability
- NFR-T1: API endpoints are covered by automated tests for the happy path and primary error cases.
- NFR-T2: Feature requirements are written to be individually verifiable (see each feature doc's acceptance criteria).

## Acceptance Criteria (high level)
- [ ] `secret_key` and credentials are not present in the repository
- [ ] State-changing routes reject requests missing a valid CSRF token
- [ ] Unauthenticated / non-admin users cannot reach protected routes
- [ ] Server-side validation rejects malformed product input
- [ ] Automated tests pass for the documented API endpoints

## Related Documents
- Every feature document in this folder is subject to these NFRs.