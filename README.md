# Sample App - Connoisseur Audio

A sample Flask web application for managing audio equipment products. This serves as a reference implementation for the actual app development.

## Features

- **Create**: Add new audio equipment products
- **Read**: View all products or individual product details
- **Update**: Edit existing product information
- **Delete**: Remove products from the catalog

## Tech Stack

- **Backend**: Python 3 + Flask
- **Frontend**: HTML, CSS, JavaScript
- **Data Storage**: JSON file

## Project Structure

```
sample-app/
├── app.py              # Flask application
├── products.json       # Product data storage
├── requirements.txt    # Python dependencies
├── static/
│   ├── style.css       # Styles
│   └── app.js          # Frontend JavaScript
├── templates/
│   ├── base.html       # Base template
│   ├── index.html      # Products listing
│   ├── new_product.html # Add product form
│   ├── view_product.html # Product detail view
│   └── edit_product.html # Edit product form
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

## Getting Started

1. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

2. Run the application:
   ```
   python app.py
   ```

3. Open your browser and navigate to `http://localhost:5001`

## Purpose

This sample app demonstrates:
- Project structure and organization
- CRUD operations with Flask
- Frontend-backend integration
- Coding conventions to follow in the actual app

---
*This is a sample reference app for the Capstone project.*