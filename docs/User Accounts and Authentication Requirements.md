# User Accounts and Authentication Requirements

## Overview
Requirements for customer accounts and authentication for Connoisseur Audio. Currently only a hardcoded admin role exists; this document defines customer accounts as a target.

## Scope
- Customer registration and login
- Server-side persistence of wishlist and orders
- Role-based access (customer vs admin)

## Functional Requirements

### Registration
- FR-1: A customer can register with email, password, and optional full name.
- FR-2: Email must be unique and validly formatted.
- FR-3: Password must meet a minimum length (e.g. 8 characters).
- FR-4: Passwords are stored using a one-way hash (e.g. `werkzeug.security`), never plaintext.
- FR-5: Duplicate email registration is rejected with a clear message.

### Login / Session
- FR-6: A registered customer can log in and out.
- FR-7: Sessions use a server-side secret key loaded from the environment, not hardcoded.
- FR-8: Login rate-limiting to deter brute-force attempts (e.g. lockout after N failures).

### Roles
- FR-9: Two roles exist — `customer` and `admin`.
- FR-10: Admins can do everything customers can, plus manage products and view the dashboard.
- FR-11: Role-gated routes redirect unauthorized users to the login page.
- FR-12: The existing admin account migrates to the role system; admin credentials are no longer plaintext in source.

### Account-Linked Data
- FR-13: When logged in, the wishlist is stored server-side and synced.
- FR-14: When logged out, the wishlist falls back to local (browser) storage.
- FR-15: Logged-in customers can view their past demo orders.

## Out of Scope
- OAuth / social login, multi-factor authentication, and email verification flows.
- Password recovery via email (no SMTP in scope).

## Acceptance Criteria
- [ ] A new customer can register and log in
- [ ] A plaintext password never appears in the stored data
- [ ] A customer cannot access admin routes
- [ ] A logged-in customer's wishlist is retained across devices (same account)
- [ ] Exceeding the login failure threshold triggers a lockout message

## Related Documents
- `Sample App Requirements.md` — current admin authentication
- `Non-Functional Requirements.md` — security controls