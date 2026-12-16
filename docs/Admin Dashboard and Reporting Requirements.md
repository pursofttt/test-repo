# Admin Dashboard and Reporting Requirements

## Overview
Requirements for an admin-only dashboard that surfaces key product and inventory metrics for Connoisseur Audio.

## Scope
- A dashboard page at `/admin` restricted to admins
- Summary metrics and simple breakdowns computed from product data

## Functional Requirements

### Access
- FR-1: The dashboard is only reachable by users with the `admin` role.
- FR-2: Non-admin users hitting `/admin` are redirected to the login page.

### Metrics
- FR-3: Total number of products.
- FR-4: Total inventory value (sum of `price × stock` across all products).
- FR-5: Count of products that are in stock, low stock, and out of stock.
- FR-6: Product count grouped by category.
- FR-7: List of the most recently added products.

### Presentation
- FR-8: Metrics are displayed as cards or a small table at a glance.
- FR-9: The dashboard links through to the relevant product or category page.
- FR-10: All metrics are computed from the product data source; no external analytics service.

### Refresh
- FR-11: The dashboard reflects the current product data on every page load.

## Out of Scope
- Time-series sales analytics, charts libraries, scheduled reports, or export to CSV/PDF.
- User activity or login logs (covered under Non-Functional if needed).

## Acceptance Criteria
- [ ] An admin can reach `/admin`; a customer cannot
- [ ] Total inventory value matches the manual sum of price × stock
- [ ] Stock status counts add up to the total product count
- [ ] The recent products list is ordered by most recently added
- [ ] After adding a product, the dashboard counts update on reload

## Related Documents
- `Inventory Management Requirements.md` — stock status definitions
- `User Accounts and Authentication Requirements.md` — roles