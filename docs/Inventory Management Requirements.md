# Inventory Management Requirements

## Overview
Requirements for tracking and managing stock levels for Connoisseur Audio products. Extends the core product model (see `Sample App Requirements.md`).

## Scope
- Add stock quantity to the product model
- Derive and display stock status
- Let admins adjust stock
- Highlight low and out-of-stock situations

## Functional Requirements

### Product Model
- FR-1: Every product has a non-negative integer `stock` field.
- FR-2: Products created without a stock value default to `stock = 0`.
- FR-3: `stock` must be a non-negative integer; reject negative or non-numeric input.

### Stock Status
- FR-4: Each product derives one of three statuses from `stock`:
  - `In stock` — `stock > LOW_STOCK_THRESHOLD`
  - `Low stock` — `0 < stock <= LOW_STOCK_THRESHOLD`
  - `Out of stock` — `stock == 0`
- FR-5: `LOW_STOCK_THRESHOLD` is defined once as a constant (default `5`), not hardcoded in templates or JS.
- FR-6: Stock status is displayed as a badge on both product cards and the product detail page.

### Admin Controls
- FR-7: The add-product and edit-product forms include a stock field.
- FR-8: Changing a product's stock is saved via the existing update flow.

### Visibility
- FR-9: Out-of-stock products remain visible in listings but are visually distinguished.
- FR-10: Stock status is visible to all users, not just admins.

## Out of Scope
- Automated restocking, supplier integration, or inventory forecasting.
- Per-location / multi-warehouse stock.

## Acceptance Criteria
- [ ] Creating a product with `stock = 3` shows a "Low stock" badge
- [ ] Creating a product with `stock = 0` shows "Out of stock"
- [ ] Changing a product from in-stock to zero immediately updates the badge
- [ ] Negative stock input is rejected with a validation message
- [ ] Low-stock threshold change in the constant updates all badges without template edits

## Related Documents
- `Sample App Requirements.md` — core product model
- `Admin Dashboard and Reporting Requirements.md` — inventory metrics