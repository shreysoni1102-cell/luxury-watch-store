# ⌚ CHRONOS — Luxury Watch Store

> A full-stack luxury watch e-commerce website built with **Tailwind CSS** + **Python Flask**

---

## 🗂 Project Structure

```
FSD projects/
├── backend/
│   ├── app.py            ← Flask REST API (all endpoints)
│   ├── data.py           ← 32 watches × 17 brands database
│   └── requirements.txt  ← Flask + Flask-CORS
│
└── frontend/
    ├── index.html         ← 🏠 Home (Hero, Featured, Brands)
    ├── collections.html   ← 🔍 All Watches + Filters + Search
    ├── brands.html        ← 🏷 All 17 Brands Showcase
    ├── product.html       ← 📋 Watch Detail + Add to Cart
    ├── cart.html          ← 🛒 Shopping Cart + Order Summary
    ├── contact.html       ← 📩 Contact Form + FAQ
    └── assets/
        ├── css/custom.css    ← Gold theme, animations, glassmorphism
        └── js/
            ├── api.js         ← All API calls + Wishlist helper
            ├── main.js        ← Shared: NavBar, Search, SVG Watch, Toast
            ├── collections.js ← Filter, Sort, Paginate watches
            ├── product.js     ← Product detail + Add to cart
            └── cart.js        ← Cart CRUD + Order summary
```

---

## 🚀 How to Run

### Step 1 — Install Python dependencies
```bash
cd backend
pip install -r requirements.txt
```

### Step 2 — Start the Flask backend
```bash
python app.py
```
> API will run at **http://localhost:5000**

### Step 3 — Open the frontend
Open `frontend/index.html` in your browser  
*(Use VS Code Live Server or just double-click the file)*

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/watches` | All watches (filter, sort, paginate) |
| GET | `/api/watches/<id>` | Single watch + related |
| GET | `/api/featured` | Featured watches |
| GET | `/api/new-arrivals` | New arrivals |
| GET | `/api/search/suggestions?q=` | Live search suggestions |
| GET | `/api/brands` | All brands |
| GET | `/api/brands/<id>` | Single brand + its watches |
| GET | `/api/cart` | View cart |
| POST | `/api/cart/add` | Add to cart |
| POST | `/api/cart/update` | Update quantity |
| POST | `/api/cart/remove` | Remove item |
| POST | `/api/cart/clear` | Clear cart |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/stats` | Site statistics |

### Filter Parameters for `/api/watches`
```
?brand=Rolex
?category=Dive
?gender=Men
?movement=Automatic
?search=submariner
?min_price=5000&max_price=20000
?sort=price_asc | price_desc | rating | newest | featured
?page=1&per_page=12
```

---

## ✨ Features (Resume-Worthy)

- ✅ **32 watches** from **17 premium brands** (Rolex → Hamilton)
- ✅ **Multi-parameter REST API** with filtering, sorting, pagination
- ✅ **Real-time debounced search** with live dropdown suggestions
- ✅ **Flask session-based cart** (server-side persistence)
- ✅ **localStorage Wishlist** (client-side persistence)
- ✅ **Dynamic watch SVG placeholders** (pure code, no images needed)
- ✅ **Scroll-reveal animations** via IntersectionObserver
- ✅ **Responsive design** — Mobile + Tablet + Desktop
- ✅ **Glassmorphism UI** with gold luxury theme
- ✅ **Animated hero section** with floating watch display
- ✅ **Brand tier filtering** (Ultra Luxury → Performance)
- ✅ **Toast notifications** for all user actions
- ✅ **FAQ accordion** on Contact page
- ✅ **Order summary** with auto tax + free shipping logic
- ✅ **CORS-enabled API** for frontend↔backend separation

---

## 🎨 Design System

- **Background:** `#070707` (near pure black)
- **Gold Primary:** `#d4af37`
- **Fonts:** Playfair Display (headings) + Inter (body)
- **Cards:** Glassmorphism with gold glow on hover
- **Animations:** fadeInUp, float, gradient-shift, scroll-reveal

---

## 🏷 Watch Brands Included

| Ultra Luxury | Luxury | Premium | Accessible |
|---|---|---|---|
| Rolex | TAG Heuer | Seiko | Tissot |
| Patek Philippe | Breitling | Grand Seiko | Hamilton |
| Audemars Piguet | IWC | Longines | — |
| Hublot | Cartier | — | — |
| Jaeger-LeCoultre | Tudor | — | — |
| — | Omega | — | — |
| — | G-Shock | — | — |

---

*Built with ❤️ for the love of horology*


<!-- Dev checkpoint: docs: document luxury watch store system architecture in README (2026-01-06 18:15:00) -->
