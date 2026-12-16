# Accessibility and Usability Requirements

## Overview
Requirements to make Connoisseur Audio usable by as many people as possible, including with keyboard-only and assistive technology. This is a checklist-driven document.

## Scope
- Keyboard operability
- Screen reader semantics (ARIA)
- Visual usability (contrast, focus, feedback)
- Responsive behavior

## Keyboard Operability
- A11Y-1: All interactive elements (links, buttons, inputs, the theme toggle, wishlist hearts, modal) are reachable with the Tab key.
- A11Y-2: The product-add/edit modal traps focus while open and returns focus to the trigger on close.
- A11Y-3: The modal can be dismissed with the Escape key.
- A11Y-4: Delete actions are not triggered by accidental Enter on a focused card.

## Screen Reader Semantics
- A11Y-5: Buttons carry accessible names (e.g. "Add ATMA-Sphere MA-3 to wishlist"), not just an icon glyph.
- A11Y-6: The wishlist count is announced as a live region when it changes.
- A11Y-7: Toast notifications are exposed via `role="status"` / `aria-live` so they are read out.
- A11Y-8: The search input and each filter control has an associated label (visible or `aria-label`).
- A11Y-9: Product cards that act as buttons are announced as buttons, with a clear name.

## Visual Usability
- A11Y-10: Text meets WCAG AA contrast in both dark and light themes.
- A11Y-11: Focus is always visible (a clear focus indicator on the active element).
- A11Y-12: States (active wishlist, selected filter, hover) are distinguishable by more than color alone.
- A11Y-13: Success and error states use both color and an icon or text label.
- A11Y-14: Touch targets are at least 44×44 px on mobile.

## Responsive Behavior
- A11Y-15: The layout is usable at mobile, tablet, and desktop widths.
- A11Y-16: Product grids collapse to a single column on narrow screens without horizontal scrolling.
- A11Y-17: Body text does not require zoom to read (minimum readable font size on small screens).

## Usability (non-technical)
- A11Y-18: Users get immediate feedback for every action (add, edit, delete, toggle).
- A11Y-19: Destructive actions (delete) require confirmation.
- A11Y-20: Empty states (no products, empty wishlist) explain what to do next.

## Acceptance Criteria
- [ ] A keyboard-only user can add a product to the wishlist and view it on the wishlist page
- [ ] A screen reader announces the wishlist button's accessible name and the live count change
- [ ] Opening the modal traps focus; Escape closes it and returns focus to the trigger
- [ ] Text contrast passes WCAG AA in both themes
- [ ] A visible focus indicator appears on every focused control
- [ ] The layout has no horizontal scroll at 360 px width

## Related Documents
- `Non-Functional Requirements.md` — usability NFRs
- `Sample App Requirements.md` — features these apply to