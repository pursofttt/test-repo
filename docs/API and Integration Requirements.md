# API and Integration Requirements

## Overview
Requirements for the HTTP API surface of Connoisseur Audio, covering conventions, existing endpoints, and planned endpoints. The API is the contract between the frontend and backend, and the integration point for the capstone agent.

## Scope
- Endpoint conventions and conventions for responses
- The existing product JSON API
- Planned endpoints (specs, dashboard data)

## Conventions
- API-1: All JSON API routes live under `/api`.
- API-2: Success responses return a consistent JSON envelope (e.g. `{"data": ...}` or `{"message": ..., "data": ...}`).
- API-3: Errors return an appropriate HTTP status and a JSON body with a `message` field.
- API-4: `404` for unknown ids, `400` for invalid input, `401`/`403` for auth/permission problems, `500` for unexpected failures.
- API-5: Numeric fields (id, price, stock) are returned as numbers, never strings.
- API-6: Mutating endpoints (POST/PUT/DELETE) require the actor to have permission.

## Existing Endpoints
| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| GET | `/api/products` | List all products | Implemented |
| GET | `/api/products/<id>` | Get one product | Implemented |
| PUT | `/api/products/<id>` | Update a product | Implemented |
| DELETE | `/api/products/<id>` | Delete a product | Implemented |

## Planned Endpoints
| Method | Endpoint | Description | Depends on |
|--------|----------|-------------|-----------|
| GET | `/api/products/<id>/specs` | Structured specs for a product | Product Specifications |
| GET | `/api/spec-catalog` | Known spec keys, types, units | Product Specifications |
| GET | `/api/dashboard/summary` | Admin metrics payload | Admin Dashboard |

## Integration Notes (Capstone)
- INT-1: The structured spec endpoints are the intended "source" artifact for the automated gap-detection agent.
- INT-2: API responses must be stable enough for the agent to parse without scraping HTML.
- INT-3: Document each endpoint's request/response shape so the agent can be built against a contract.

## Out of Scope
- Webhooks, third-party service integration, and OAuth-protected external APIs.

## Acceptance Criteria
- [ ] All JSON endpoints return the documented envelope shape
- [ ] An unknown product id returns `404` with a JSON message, not an HTML error page
- [ ] Invalid product input returns `400`, not `500`
- [ ] Unauthenticated mutating requests are rejected with `401`/`403`
- [ ] `price` and `id` are returned as JSON numbers

## Related Documents
- `Product Specifications and Structured Data Requirements.md`
- `Non-Functional Requirements.md` — error handling and testability
- `Sample App Requirements.md` — current endpoint list