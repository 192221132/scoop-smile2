# Velvet Scoop — Artisanal Ice Cream Parlour Website

A multi-page artisanal ice cream website built with **HTML, CSS, JavaScript**, with both **GitHub Pages static support** (`https://192221137.github.io/scoop/`) and original **Python (Flask) + SQLite (`velvet_scoop.db`)** files included.

## Project Structure
```text
scoop/
├── .nojekyll                  # Ensures GitHub Pages serves all static files directly
├── index.html                 # Home page
├── flavours.html              # Full Flavour Menu
├── party-packs.html           # 4-Scoop Party Box Builder & Party Snacks
├── custom-sundae.html         # Custom Sundae & Waffle Lab
├── catering.html              # Live Counter & Event Catering Booking
├── our-story.html             # Brand Story
├── contact.html               # Clickable Call, WhatsApp, Gmail, Maps & Enquiry Form
├── admin.html                 # Admin-Only Parlour Dashboard (PIN: 2026)
├── admin/index.html           # Redirects /admin/ to ../admin.html
├── static/
│   ├── css/style.css          # Complete stylesheet
│   └── js/app.js              # Cart, Sundae Builder, Party Box, WhatsApp/Gmail & Admin sync
├── app.py                     # Original Flask backend (kept intact)
├── requirements.txt           # flask, gunicorn
├── Procfile                   # web: gunicorn app:app
└── database/
    ├── schema.sql             # SQL tables + initial flavour seed data
    └── velvet_scoop.db        # SQLite database (records pre-loaded into admin.html)
```
