# Sample App - Connoisseur Audio

## Overview
This document outlines the requirements for the **Connoisseur Audio** sample application, which serves as a reference blueprint for the actual app development.

## Project Title
Connoisseur Audio - Premium Audio Equipment Management System

## Purpose
The sample app demonstrates:
- Project structure and organization
- Coding conventions and patterns
- Architecture decisions (Flask backend, React-ready frontend)
- Best practices to apply in the actual app development

## Sample App Description

**Name:** Connoisseur Audio

**What it does:** A web application for managing premium audio equipment products. It provides a product catalog grouped by category with search and advanced filtering, a wishlist for browsing customers, and an admin panel for managing products (add, edit, delete).

## Features

### 1. Product Catalog (Public)
- Home page with category cards linking to each category section
- Products page grouping products by category, sorted alphabetically within each category
- Search products by name, brand, or category (case-insensitive)
- Advanced filtering:
  - Filter by brand (dropdown populated from product data)
  - Filter by price range (min / max)
  - Combined filters apply together; "Clear" button resets all
- Category sections auto-hide when all their products are filtered out
- View product details page

### 2. Wishlist (Public)
- Heart icon on each product card (visible to non-admin users only)
- Toggle add/remove with instant visual feedback
- Wishlist badge in the navbar showing live item count
- Dedicated `/wishlist` page displaying saved products in a grid
- Empty state with a call-to-action to browse products
- Persisted in browser `localStorage` (no server-side storage or login required)

### 3. Theme Toggle (All Users)
- Dark theme by default, light theme optional
- Moon/sun toggle button in the navbar
- Preference persisted in `localStorage`
- Applied before first paint to prevent flash of the wrong theme

### 4. Admin Panel (Protected)
- Admin login with username/password authentication
- Add new products via modal form
- Edit existing products
- Delete products with confirmation dialog
- Role-based UI (admin buttons only visible when logged in)

### 5. Static Pages
- About page - Company information
- Contact page - Contact details and message form

## Technical Stack

| Component | Technology |
|-----------|-----------|
| Backend | Python 3 + Flask |
| Frontend | HTML, CSS, JavaScript (vanilla, no framework) |
| Data Storage | JSON file (`products.json`) |
| Client-side Persistence | `localStorage` (theme, wishlist) |
| Authentication | Flask sessions |

## Project Structure

```
sample-app/
├── app.py                  # Flask application with routes
├── products.json           # Product data storage
├── requirements.txt        # Python dependencies
├── static/
│   ├── style.css           # Styles (CSS variables for theming)
│   └── app.js              # Frontend JavaScript
├── templates/
│   ├── base.html           # Base template (navbar, footer, theme toggle)
│   ├── index.html          # Home page with category cards
│   ├── categories.html     # Products page grouped by category
│   ├── wishlist.html       # Wishlist page
│   ├── view_product.html   # Product detail view
│   ├── edit_product.html   # Edit product form
│   ├── new_product.html    # Add product form
│   ├── about.html          # About page
│   ├── contact.html        # Contact page
│   └── login.html          # Admin login page
├── docs/
│   └── Sample App Requirements.md
├── .gitignore
└── README.md
```

## API Endpoints

### Page Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Home page with category cards |
| GET | `/products` | Products listing grouped by category |
| GET | `/wishlist` | Wishlist page (client-side data) |
| GET | `/about` | About page |
| GET | `/contact` | Contact page |
| GET | `/login` | Admin login page |
| POST | `/login` | Admin login submit |
| GET | `/logout` | Admin logout |

### Product Routes (Form-based)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/product` | Redirect to products listing |
| GET | `/product/new` | Display add product form |
| POST | `/product` | Create a new product |
| GET | `/product/<id>` | View product details |
| GET | `/product/<id>/edit` | Display edit form |
| PUT | `/product/<id>` | Update product |
| DELETE | `/product/<id>` | Delete product |

### JSON API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products as JSON |
| GET | `/api/products/<id>` | Get single product as JSON |
| PUT | `/api/products/<id>` | Update product |
| DELETE | `/api/products/<id>` | Delete product |

## Admin Authentication

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `admin123` |

Admin status is determined by `is_admin()` and injected into all templates via a context processor, so any template can branch on role.

## Acceptance Criteria

- [x] Products display grouped by category, sorted alphabetically
- [x] Search functionality works (case-insensitive)
- [x] Brand filter works
- [x] Price range filter works (min and max, combined with other filters)
- [x] Clear button resets all filters
- [x] Theme toggle switches between dark and light, persists across sessions
- [x] Wishlist can be added to and removed from product cards
- [x] Wishlist count updates live in the navbar
- [x] Wishlist page shows saved items or an empty state
- [x] Admin login/logout works
- [x] Admin-only buttons (Add, Edit, Delete) only visible when logged in
- [x] Wishlist buttons only visible to non-admin users
- [x] Toast notifications for user actions
- [x] Responsive design

## Known Limitations

- Wishlist and theme are stored in `localStorage`, so they are per-browser and not synced across devices or shared between users.
- No user accounts for customers — only the admin role exists.
- Admin credentials are hardcoded in `app.py` (acceptable for a sample app; not for production).
- Password reset / email flows are intentionally out of scope.

## Link to Sample App Repository

- **Repo:** https://github.com/pursofttt/test-repo
- **Branch:** master
- **Local Path:** `C:\Users\d1346695\sample-app`

## Link to Actual App

- **Project:** Agentic AI for Automated Gap Detection
- **Requirement Doc:** This document
- **Location:** Obsidian vault

---
*Last updated: 2026-12-14*