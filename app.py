import json
import os
import random
import sqlite3
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "database", "velvet_scoop.db")
SCHEMA_PATH = os.path.join(BASE_DIR, "database", "schema.sql")

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    if not os.path.exists(SCHEMA_PATH):
        print(f"Warning: {SCHEMA_PATH} not found. Skipping schema setup.")
        return
    with get_db() as conn:
        with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
            conn.executescript(f.read())
        conn.commit()

@app.route("/")
def home():
    return render_template("index.html", active_page="home")

@app.route("/flavours")
def flavours_page():
    return render_template("flavours.html", active_page="flavours")

@app.route("/party-packs")
def party_packs_page():
    return render_template("party-packs.html", active_page="party")

@app.route("/custom-sundae")
def custom_sundae_page():
    return render_template("custom-sundae.html", active_page="sundae")

@app.route("/catering")
def catering_page():
    return render_template("catering.html", active_page="catering")

@app.route("/our-story")
def our_story_page():
    return render_template("our-story.html", active_page="story")

@app.route("/contact")
def contact_page():
    return render_template("contact.html", active_page="contact")

@app.route("/admin")
def admin_page():
    with get_db() as conn:
        orders = conn.execute("SELECT * FROM orders ORDER BY created_at DESC").fetchall()
        bookings = conn.execute("SELECT * FROM catering_bookings ORDER BY created_at DESC").fetchall()
        enquiries = conn.execute("SELECT * FROM enquiries ORDER BY created_at DESC").fetchall()
        total = conn.execute("SELECT COALESCE(SUM(total_amount),0) as t FROM orders").fetchone()["t"]
        Orders= []
        for o in orders:
            d= dict(o)
            try:
                items =json.loads(d['items_json'])
                d["items_display"] = ",".join([f"{it.get('name', 'Unknown')} ({it.get('qty', 0)})" for it in items])
            except:
                d["items_display"] = d.get("items_json", "")
                items = []
            Orders.append(d)
    return render_template(
        "admin.html",
        active_page="admin",
        orders=Orders,
        bookings=bookings,
        enquiries=enquiries,
        total_amount=total,
    )

@app.route("/api/flavours", methods=["GET"])
def api_get_flavours():
    category = request.args.get("category", "all")
    featured = request.args.get("featured")
    with get_db() as conn:
        if featured == "1":
            rows = conn.execute("SELECT * FROM flavours WHERE is_featured = 1").fetchall()
        elif category != "all":
            rows = conn.execute("SELECT * FROM flavours WHERE category = ?", (category,)).fetchall()
        else:
            rows = conn.execute("SELECT * FROM flavours").fetchall()
    return jsonify([dict(r) for r in rows])

@app.route("/api/orders", methods=["POST"])
def api_create_order():
    data = request.get_json(force=True)
    items = data.get("items", [])
    if not items:
        return jsonify({"error": "Cart is empty"}), 400
    order_code = f"VS{random.randint(100000, 999999)}"
    customer_name = data.get("customer_name", "Walk-in / Online Customer")
    customer_phone = data.get("customer_phone", "Not provided")
    payment_method = data.get("payment_method", "UPI")
    total_amount = sum(int(i["price"]) * int(i["qty"]) for i in items)
    with get_db() as conn:
        conn.execute(
            '''INSERT INTO orders (order_code, customer_name, customer_phone, items_json, total_amount, payment_method)
            VALUES (?, ?, ?, ?, ?, ?)''',
            (order_code, customer_name, customer_phone, json.dumps(items), total_amount, payment_method),
        )
        conn.commit()
    return jsonify({"status": "success", "order_code": order_code, "total_amount": total_amount}), 201

@app.route("/api/catering", methods=["POST"])
def api_create_catering():
    data = request.get_json(force=True)
    with get_db() as conn:
        conn.execute(
            '''INSERT INTO catering_bookings (name, phone, event_type, event_date, guest_count, package_name, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?)''',
            (
                data.get("name", ""),
                data.get("phone", ""),
                data.get("event_type", ""),
                data.get("event_date", ""),
                int(data.get("guest_count", 50)),
                data.get("package_name", "Classic Counter"),
                data.get("notes", ""),
            ),
        )
        conn.commit()
    return jsonify({"status": "success", "message": "Catering booking saved!"}), 201

@app.route("/api/enquiries", methods=["POST"])
def api_create_enquiry():
    data = request.get_json(force=True)
    with get_db() as conn:
        conn.execute(
            "INSERT INTO enquiries (name, phone, message) VALUES (?, ?, ?)",
            (data.get("name", ""), data.get("phone", ""), data.get("message", "")),
        )
        conn.commit()
    return jsonify({"status": "success", "message": "Enquiry saved!"}), 201

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=5000, debug=True)