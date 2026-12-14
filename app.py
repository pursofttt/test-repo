import json
import os
from pathlib import Path
from flask import Flask, jsonify, render_template, request, redirect, url_for, session, flash, session

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-this'

# Simple admin credentials (in production, use a database)
ADMIN_USERS = {
    'admin': 'admin123'
}

DATA_FILE = Path(__file__).parent / "products.json"


def load_products():
    if DATA_FILE.exists():
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []


def save_products(products):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(products, f, indent=2)


def generate_id(products):
    if not products:
        return 1
    return max(p["id"] for p in products) + 1


@app.route("/")
def index():
    products = load_products()
    return render_template("index.html", products=products)


@app.route("/about")
@app.route("/About")
def about():
    return render_template("about.html")


@app.route("/contact")
@app.route("/Contact")
def contact():
    return render_template("contact.html")


@app.route("/products")
@app.route("/Products")
def products_page():
    products = load_products()
    category_order = ['amplifiers', 'headphones', 'speakers', 'turntables']
    grouped = {}
    for cat in category_order:
        grouped[cat] = sorted(
            [p for p in products if p["category"].lower() == cat],
            key=lambda x: x["name"]
        )
    all_brands = sorted(set(p["brand"] for p in products))
    return render_template("categories.html", grouped=grouped, category_order=category_order, all_brands=all_brands)


@app.route("/wishlist")
def wishlist_page():
    return render_template("wishlist.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username", "")
        password = request.form.get("password", "")
        
        if username in ADMIN_USERS and ADMIN_USERS[username] == password:
            session["admin"] = True
            session["username"] = username
            return redirect(url_for("index"))
        else:
            return render_template("login.html", error="Invalid username or password")
    
    return render_template("login.html")


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("index"))


def is_admin():
    return session.get("admin", False)


@app.context_processor
def inject_is_admin():
    return dict(is_admin=is_admin)


@app.route("/product", methods=["GET"])
def product_index():
    return redirect(url_for("index"))


@app.route("/product/new")
def new_product():
    return render_template("new_product.html")


@app.route("/product", methods=["POST"])
def create_product():
    products = load_products()
    name = request.form.get("name", "").strip()
    price = request.form.get("price", "").strip()
    description = request.form.get("description", "").strip()
    category = request.form.get("category", "").strip()
    brand = request.form.get("brand", "").strip()

    if not name or not price:
        return jsonify({"error": "Name and price are required"}), 400

    product = {
        "id": generate_id(products),
        "name": name,
        "price": float(price),
        "description": description,
        "category": category,
        "brand": brand,
    }
    products.append(product)
    save_products(products)
    return redirect(url_for("products_page"))


@app.route("/product/<int:product_id>")
def view_product(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404
    return render_template("view_product.html", product=product)


@app.route("/product/<int:product_id>/edit")
def edit_product(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404
    return render_template("edit_product.html", product=product)


@app.route("/product/<int:product_id>", methods=["PUT"])
def update_product(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    data = request.get_json(silent=True) or {}
    if data.get("name"):
        product["name"] = data["name"]
    if data.get("price"):
        product["price"] = data["price"]
    if data.get("description") is not None:
        product["description"] = data["description"]
    if data.get("category"):
        product["category"] = data["category"]
    if data.get("brand"):
        product["brand"] = data["brand"]

    save_products(products)
    return jsonify({"message": "Product updated", "product": product})


@app.route("/product/<int:product_id>", methods=["DELETE"])
def delete_product(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    products = [p for p in products if p["id"] != product_id]
    save_products(products)
    return jsonify({"message": "Product deleted"})


@app.route("/api/products")
def api_products():
    products = load_products()
    return jsonify({"products": products})


@app.route("/api/products/<int:product_id>")
def api_product_detail(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404
    return jsonify(product)


@app.route("/api/products/<int:product_id>", methods=["PUT"])
def api_update_product(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    data = request.get_json(silent=True) or {}
    if data.get("name"):
        product["name"] = data["name"]
    if data.get("price"):
        product["price"] = data["price"]
    if data.get("description") is not None:
        product["description"] = data["description"]
    if data.get("category"):
        product["category"] = data["category"]
    if data.get("brand"):
        product["brand"] = data["brand"]

    save_products(products)
    return jsonify({"message": "Product updated", "product": product})


@app.route("/api/products/<int:product_id>", methods=["DELETE"])
def api_delete_product(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    products = [p for p in products if p["id"] != product_id]
    save_products(products)
    return jsonify({"message": "Product deleted"})


if __name__ == "__main__":
    app.run(debug=True, port=5001)