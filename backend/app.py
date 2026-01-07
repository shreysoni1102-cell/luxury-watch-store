from flask import Flask, jsonify, request, session, send_from_directory
from flask_cors import CORS
import os
import json

WATCHES_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'watches.json')
BRANDS_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'brands.json')

# Load or initialize watches
if os.path.exists(WATCHES_FILE):
    try:
        with open(WATCHES_FILE, 'r', encoding='utf-8') as f:
            watches_db = json.load(f)
    except Exception:
        from data import watches_db
else:
    from data import watches_db
    try:
        with open(WATCHES_FILE, 'w', encoding='utf-8') as f:
            json.dump(watches_db, f, indent=2, ensure_ascii=False)
    except Exception as e:
        print(f"Error initializing watches.json: {e}")
        
# Load or initialize brands
if os.path.exists(BRANDS_FILE):
    try:
        with open(BRANDS_FILE, 'r', encoding='utf-8') as f:
            brands_db = json.load(f)
    except Exception:
        from data import brands_db
else:
    from data import brands_db
    try:
        with open(BRANDS_FILE, 'w', encoding='utf-8') as f:
            json.dump(brands_db, f, indent=2, ensure_ascii=False)
    except Exception as e:
        print(f"Error initializing brands.json: {e}")

def save_watches():
    try:
        with open(WATCHES_FILE, 'w', encoding='utf-8') as f:
            json.dump(watches_db, f, indent=2, ensure_ascii=False)
    except Exception as e:
        print(f"Error saving watches: {e}")

FRONTEND_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'frontend')

app = Flask(__name__, static_folder=FRONTEND_DIR, static_url_path='')
app.secret_key = 'chronos_luxury_2026_secret'
CORS(app, supports_credentials=True, origins=["*"])

# ─── SERVE FRONTEND ───────────────────────────────────────────────────────────

@app.route('/')
def serve_index():
    return send_from_directory(FRONTEND_DIR, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    # Don't intercept API routes
    if path.startswith('api/'):
        return jsonify({'error': 'Not found'}), 404
    full_path = os.path.join(FRONTEND_DIR, path)
    if os.path.isfile(full_path):
        return send_from_directory(FRONTEND_DIR, path)
    # Fallback to index.html for any unknown route
    return send_from_directory(FRONTEND_DIR, 'index.html')


# ─── WATCHES ──────────────────────────────────────────────────────────────────

@app.route('/api/watches', methods=['GET'])
def get_watches():
    brand    = request.args.get('brand', '').lower()
    category = request.args.get('category', '').lower()
    gender   = request.args.get('gender', '').lower()
    movement = request.args.get('movement', '').lower()
    search   = request.args.get('search', '').lower()
    sort     = request.args.get('sort', 'featured')
    min_p    = request.args.get('min_price', 0,       type=float)
    max_p    = request.args.get('max_price', 9999999, type=float)
    page     = request.args.get('page', 1,  type=int)
    per_page = request.args.get('per_page', 12, type=int)

    f = watches_db[:]
    if brand:    f = [w for w in f if w['brand'].lower() == brand]
    if category: f = [w for w in f if w['category'].lower() == category]
    if gender:   f = [w for w in f if gender in w['gender'].lower()]
    if movement: f = [w for w in f if movement in w['movement'].lower()]
    if search:   f = [w for w in f if search in w['name'].lower() or search in w['brand'].lower() or search in w['model'].lower()]
    f = [w for w in f if min_p <= w['price'] <= max_p]

    if sort == 'price_asc':  f.sort(key=lambda x: x['price'])
    elif sort == 'price_desc': f.sort(key=lambda x: x['price'], reverse=True)
    elif sort == 'rating':   f.sort(key=lambda x: x['rating'], reverse=True)
    elif sort == 'newest':   f.sort(key=lambda x: x['isNew'], reverse=True)
    else:                    f.sort(key=lambda x: (x['isFeatured'], x['rating']), reverse=True)

    total = len(f)
    start = (page - 1) * per_page
    return jsonify({'watches': f[start:start+per_page], 'total': total,
                    'page': page, 'per_page': per_page,
                    'total_pages': max(1, (total + per_page - 1) // per_page)})


@app.route('/api/watches/<int:watch_id>', methods=['GET'])
def get_watch(watch_id):
    w = next((x for x in watches_db if x['id'] == watch_id), None)
    if not w: return jsonify({'error': 'Watch not found'}), 404
    related = [x for x in watches_db if x['brand'] == w['brand'] and x['id'] != watch_id][:4]
    if len(related) < 4:
        related += [x for x in watches_db if x['category'] == w['category'] and x['id'] != watch_id and x not in related][:4-len(related)]
    return jsonify({'watch': w, 'related': related})


@app.route('/api/watches/<int:watch_id>/reviews', methods=['GET', 'POST'])
def handle_reviews(watch_id):
    w = next((x for x in watches_db if x['id'] == watch_id), None)
    if not w: return jsonify({'error': 'Watch not found'}), 404
    
    if 'reviews_list' not in w:
        w['reviews_list'] = []
        
    if request.method == 'POST':
        d = request.get_json()
        author = d.get('author', '').strip() or 'Anonymous'
        rating = d.get('rating', 5)
        comment = d.get('comment', '').strip()
        
        if not comment:
            return jsonify({'error': 'Comment is required'}), 400
            
        import datetime
        new_review = {
            'author': author,
            'rating': rating,
            'comment': comment,
            'date': datetime.datetime.now().strftime('%Y-%m-%d')
        }
        
        w['reviews_list'].insert(0, new_review)
        
        total_rating = w['rating'] * w['reviews']
        new_count = w['reviews'] + 1
        new_rating = round((total_rating + rating) / new_count, 2)
        
        w['rating'] = new_rating
        w['reviews'] = new_count
        
        save_watches()
        return jsonify({'message': 'Review added', 'review': new_review, 'rating': new_rating, 'reviews': new_count})
        
    return jsonify({'reviews': w['reviews_list']})


@app.route('/api/featured', methods=['GET'])
def get_featured():
    return jsonify({'watches': [w for w in watches_db if w['isFeatured']][:8]})


@app.route('/api/new-arrivals', methods=['GET'])
def get_new_arrivals():
    return jsonify({'watches': [w for w in watches_db if w['isNew']][:6]})


@app.route('/api/search/suggestions', methods=['GET'])
def suggestions():
    q = request.args.get('q', '').lower()
    if len(q) < 2: return jsonify({'suggestions': []})
    found = []
    for w in watches_db:
        if q in w['name'].lower() or q in w['brand'].lower() or q in w['model'].lower():
            found.append({'id': w['id'], 'name': f"{w['brand']} {w['name']}", 'price': w['price'], 'brand': w['brand']})
        if len(found) >= 6: break
    return jsonify({'suggestions': found})


# ─── BRANDS ───────────────────────────────────────────────────────────────────

@app.route('/api/brands', methods=['GET'])
def get_brands():
    return jsonify({'brands': brands_db})


@app.route('/api/brands/<int:brand_id>', methods=['GET'])
def get_brand(brand_id):
    b = next((x for x in brands_db if x['id'] == brand_id), None)
    if not b: return jsonify({'error': 'Brand not found'}), 404
    watches = [w for w in watches_db if w['brand'].lower() == b['name'].lower()]
    return jsonify({'brand': b, 'watches': watches})


# ─── CART ─────────────────────────────────────────────────────────────────────

@app.route('/api/cart', methods=['GET'])
def get_cart():
    cart = session.get('cart', [])
    total = sum(i['price'] * i['quantity'] for i in cart)
    return jsonify({'cart': cart, 'total': round(total, 2), 'count': len(cart)})


@app.route('/api/cart/add', methods=['POST'])
def add_to_cart():
    data = request.get_json()
    wid = data.get('watch_id'); qty = data.get('quantity', 1)
    w = next((x for x in watches_db if x['id'] == wid), None)
    if not w: return jsonify({'error': 'Watch not found'}), 404
    cart = session.get('cart', [])
    existing = next((i for i in cart if i['watch_id'] == wid), None)
    if existing: existing['quantity'] += qty
    else: cart.append({'watch_id': wid, 'name': f"{w['brand']} {w['name']}", 'brand': w['brand'], 'price': w['price'], 'quantity': qty, 'dialColor': w['dialColor'], 'category': w['category'], 'image': w.get('image', '')})
    session['cart'] = cart; session.modified = True
    return jsonify({'message': 'Added to cart', 'count': len(cart)})


@app.route('/api/cart/update', methods=['POST'])
def update_cart():
    data = request.get_json(); wid = data.get('watch_id'); qty = data.get('quantity', 1)
    cart = session.get('cart', [])
    for i in cart:
        if i['watch_id'] == wid: i['quantity'] = max(1, qty)
    session['cart'] = cart; session.modified = True
    total = sum(i['price'] * i['quantity'] for i in cart)
    return jsonify({'cart': cart, 'total': round(total, 2)})


@app.route('/api/cart/remove', methods=['POST'])
def remove_from_cart():
    wid = request.get_json().get('watch_id')
    cart = [i for i in session.get('cart', []) if i['watch_id'] != wid]
    session['cart'] = cart; session.modified = True
    total = sum(i['price'] * i['quantity'] for i in cart)
    return jsonify({'cart': cart, 'total': round(total, 2), 'count': len(cart)})


@app.route('/api/cart/clear', methods=['POST'])
def clear_cart():
    session['cart'] = []; session.modified = True
    return jsonify({'message': 'Cart cleared'})


@app.route('/api/checkout', methods=['POST'])
def checkout():
    import json, random
    d = request.get_json()
    required = ['name', 'email', 'phone', 'address', 'city', 'zip', 'payment_method', 'total_price', 'items']
    if not d or not all(k in d for k in required):
        return jsonify({'error': 'Missing required checkout information'}), 400
    
    order_id = f"CH-{random.randint(10000, 99999)}"
    order_record = {
        'order_id': order_id,
        'name': d['name'],
        'email': d['email'],
        'phone': d['phone'],
        'address': d['address'],
        'city': d['city'],
        'zip': d['zip'],
        'payment_method': d['payment_method'],
        'promo_code': d.get('promo_code', ''),
        'subtotal': d.get('subtotal', 0),
        'discount': d.get('discount', 0),
        'tax': d.get('tax', 0),
        'shipping': d.get('shipping', 0),
        'total_price': d['total_price'],
        'items': d['items'],
        'status': 'Processing'
    }
    
    orders_file = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'orders.json')
    orders = []
    if os.path.exists(orders_file):
        try:
            with open(orders_file, 'r', encoding='utf-8') as f:
                orders = json.load(f)
        except Exception:
            orders = []
            
    orders.append(order_record)
    
    try:
        with open(orders_file, 'w', encoding='utf-8') as f:
            json.dump(orders, f, indent=2, ensure_ascii=False)
    except Exception as e:
        print(f"Error saving order: {e}")
        
    return jsonify({'message': 'Order processed successfully', 'order_id': order_id})


# ─── CONTACT ──────────────────────────────────────────────────────────────────

@app.route('/api/contact', methods=['POST'])
def contact():
    d = request.get_json()
    if not all([d.get('name'), d.get('email'), d.get('message')]):
        return jsonify({'error': 'Name, email and message are required'}), 400
    print(f"📩 Contact: {d['name']} <{d['email']}> — {d.get('subject','No subject')}\n{d['message']}")
    return jsonify({'message': 'Thank you! We will respond within 24 hours.'})


# ─── STATS ────────────────────────────────────────────────────────────────────

@app.route('/api/stats', methods=['GET'])
def stats():
    return jsonify({
        'total_watches': len(watches_db),
        'total_brands': len(brands_db),
        'categories': list(set(w['category'] for w in watches_db)),
        'price_range': {'min': min(w['price'] for w in watches_db),
                        'max': max(w['price'] for w in watches_db)}
    })


if __name__ == '__main__':
    import webbrowser
    import threading

    def open_browser():
        # Wait a second for the server to start
        threading.Timer(1.5, lambda: webbrowser.open('http://127.0.0.1:5000')).start()

    print("\nCHRONOS Luxury Watch Store - Backend API")
    print("=" * 45)
    print("Running at:  http://localhost:5000")
    print("API Prefix:  /api/")
    print("=" * 45 + "\n")

    # Check if we are in the main process (not the reloader) to avoid double opening
    if not os.environ.get('WERKZEUG_RUN_MAIN'):
        open_browser()

    app.run(debug=True, port=5000)


# Dev checkpoint: feat: initialize Flask app server structure app.py (2026-01-07 15:10:00)
