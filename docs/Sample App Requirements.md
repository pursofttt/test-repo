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

**What it does:** A web application for managing premium audio equipment products. It provides a product catalog with search and filtering capabilities, and an admin panel for managing products (add, edit, delete).

## Features

### 1. Product Catalog (Public)
- Display all products in a grid layout
- Search products by name, brand, or category
- Filter products by category (Amplifiers, Headphones, Speakers, Turntables)
- View product details page

### 2. Admin Panel (Protected)
- Admin login with username/password authentication
- Add new products
- Edit existing products
- Delete products
- Role-based UI (admin buttons only visible when logged in)

### 3. Static Pages
- About page - Company information
- Contact page - Contact details and message form

## Technical Stack

| Component | Technology |
|-----------|-----------|
| Backend | Python 3 + Flask |
| Frontend | HTML, CSS, JavaScript |
| Data Storage | JSON file |
| Authentication | Flask sessions |

## Project Structure

```
sample-app/
├── app.py              # Flask application with routes
├── products.json       # Product data storage
├── requirements.txt    # Python dependencies
├── static/
│   ├── style.css       # Styles
│   └── app.js          # Frontend JavaScript
├── templates/
│   ├── base.html       # Base template
│   ├── index.html      # Products listing
│   ├── view_product.html # Product detail view
│   ├── edit_product.html # Edit product form
│   ├── new_product.html  # Add product form
│   ├── about.html      # About page
│   ├── contact.html    # Contact page
│   └── login.html      # Admin login page
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Display products listing |
| GET | `/product/new` | Display add product form |
| POST | `/product` | Create a new product |
| GET | `/product/<id>` | View product details |
| GET | `/product/<id>/edit` | Display edit form |
| PUT | `/product/<id>` | Update product |
| DELETE | `/product/<id>` | Delete product |
| GET | `/api/products` | Get all products as JSON |
| GET | `/api/products/<id>` | Get single product as JSON |
| POST | `/login` | Admin login |
| GET | `/logout` | Admin logout |
| GET | `/about` | About page |
| GET | `/contact` | Contact page |

## Admin Authentication

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `admin123` |

## Acceptance Criteria

- [x] Products display in a grid layout
- [x] Search functionality works (case-insensitive)
- [x] Category filter works
- [x] Admin login/logout works
- [x] Admin-only buttons (Add, Edit, Delete) only visible when logged in
- [x] Toast notifications for user actions
- [x] Responsive design

## Link to Sample App Repository

- **Repo:** [Your GitHub repo URL]
- **Branch:** main
- **Local Path:** `C:\Users\d1346695\sample-app`

## Link to Actual App

- **Project:** [Your actual project name]
- **Requirement Doc:** This document
- **Location:** [Your Obsidian vault path]

---
*Last updated: 2026-11-27*