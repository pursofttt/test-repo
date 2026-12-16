# Shopping Cart and Checkout Requirements

## Overview
Requirements for a demonstration shopping cart and checkout flow for Connoisseur Audio. This is a **demo flow** — no real payment processing.

## Scope
- Add items to a cart
- View and adjust the cart
- A mock checkout that produces a confirmation

## Functional Requirements

### Cart
- FR-1: Users can add an in-stock product to the cart from its detail page.
- FR-2: The cart persists across page navigation for the current browser session.
- FR-3: The cart badge in the navbar shows the total number of items.
- FR-4: Users can adjust the quantity of a cart item (subject to available stock).
- FR-5: Users can remove an item from the cart.
- FR-6: Adding an out-of-stock item is blocked with a clear message.
- FR-7: Cart stores: product id, name, unit price, quantity, line total.

### Checkout
- FR-8: A checkout page shows cart items, line totals, and grand total.
- FR-9: Checkout collects a minimal mock shipping form (name, address, email).
- FR-10: Submitting checkout shows a mock confirmation screen with an order number.
- FR-11: After checkout, the cart is cleared.
- FR-12: No real payment is taken; the flow explicitly states it is a demo.

### Edge Cases
- FR-13: If a cart item's stock drops below the cart quantity before checkout, cap the quantity at available stock and notify.
- FR-14: The cart and wishlist are independent features (a product can be in both).

## Out of Scope
- Real payment gateways, tax calculation, order management, and order history persistence.
- Shipping cost calculation.

## Acceptance Criteria
- [ ] Adding two different products shows a cart badge of 2
- [ ] Adjusting quantity recalculates line and grand totals
- [ ] Completing a mock checkout shows an order confirmation and clears the cart
- [ ] An out-of-stock item cannot be added to the cart
- [ ] Cart survives a page refresh in the same browser

## Related Documents
- `Inventory Management Requirements.md` — stock constraints
- `Sample App Requirements.md` — product detail page