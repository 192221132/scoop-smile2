-- Velvet Scoop SQLite Database Schema

CREATE TABLE IF NOT EXISTS flavours (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    is_featured INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_code TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    items_json TEXT NOT NULL,
    total_amount INTEGER NOT NULL,
    payment_method TEXT DEFAULT 'UPI',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS catering_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    event_type TEXT NOT NULL,
    event_date TEXT NOT NULL,
    guest_count INTEGER NOT NULL,
    package_name TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Flavours
INSERT OR IGNORE INTO flavours (id, name, category, price, description, image_url, is_featured) VALUES
('belgian-choco', 'Belgian Dark Chocolate', 'classic', 150, 'Rich 70% dark cocoa churned into a velvety scoop.', 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80', 1),
('madagascar-vanilla', 'Madagascar Vanilla Bean', 'classic', 120, 'Pure vanilla pods steeped in slow-simmered cream.', 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=700&q=80', 1),
('alphonso-mango', 'Alphonso Mango Sorbet', 'fruity', 140, 'Sun-ripened Ratnagiri mangoes blended fresh.', 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=700&q=80', 1),
('berry-swirl', 'Strawberry Cheesecake', 'fruity', 160, 'Sweet Mahabaleshwar berries with biscuit crumble.', 'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=700&q=80', 1),
('kesar-pista', 'Royal Kesar Pista', 'indian', 170, 'Kashmiri saffron milk loaded with roasted pistachios.', 'https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&w=700&q=80', 0),
('filter-coffee', 'Madras Filter Kaapi', 'indian', 155, 'Aromatic South Indian decoction in creamy milk.', 'https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=700&q=80', 0),
('salted-caramel', 'Salted Butter Caramel', 'classic', 165, 'Slow-cooked amber caramel with flaky sea salt.', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80', 0),
('tender-coconut', 'Pollachi Tender Coconut', 'indian', 145, 'Fresh coconut malai folded into chilled cream.', 'https://images.unsplash.com/photo-1516559828984-fb3b99548b21?auto=format&fit=crop&w=700&q=80', 0);
