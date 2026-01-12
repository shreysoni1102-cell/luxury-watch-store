/* ═══════════════════════════════════════════
   CHRONOS — API Helper
   All backend calls centralized here
═══════════════════════════════════════════ */

// Auto-detect: use relative path when served from Flask, absolute when opening file directly
const API_BASE = (window.location.protocol === 'file:')
  ? 'http://localhost:5000/api'
  : '/api';

const api = {
  _url(endpoint) {
    const base = (window.location.protocol === 'file:') ? 'http://localhost:5000' : window.location.origin;
    return new URL(API_BASE + endpoint, base);
  },

  async get(endpoint, params = {}) {
    const url = this._url(endpoint);
    Object.entries(params).forEach(([k, v]) => { if (v !== '' && v !== null && v !== undefined) url.searchParams.set(k, v); });
    const res = await fetch(url.href, { credentials: 'include' });
    if (!res.ok) throw new Error(`API Error: ${res.status}`);
    return res.json();
  },

  async post(endpoint, data = {}) {
    const url = this._url(endpoint);
    const res = await fetch(url.href, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data)
    });
    if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Request failed'); }
    return res.json();
  },

  // Watches
  getWatches:      (params) => api.get('/watches', params),
  getWatch:        (id)     => api.get(`/watches/${id}`),
  getFeatured:     ()       => api.get('/featured'),
  getNewArrivals:  ()       => api.get('/new-arrivals'),
  getSuggestions:  (q)      => api.get('/search/suggestions', { q }),
  getStats:        ()       => api.get('/stats'),
  getReviews:      (id)     => api.get(`/watches/${id}/reviews`),
  postReview:      (id, d)  => api.post(`/watches/${id}/reviews`, d),

  // Brands
  getBrands:       ()       => api.get('/brands'),
  getBrand:        (id)     => api.get(`/brands/${id}`),

  // Cart
  getCart:         ()       => api.get('/cart'),
  addToCart:       (id, qty=1) => api.post('/cart/add', { watch_id: id, quantity: qty }),
  updateCart:      (id, qty)   => api.post('/cart/update', { watch_id: id, quantity: qty }),
  removeFromCart:  (id)        => api.post('/cart/remove', { watch_id: id }),
  clearCart:       ()          => api.post('/cart/clear'),

  // Contact
  sendContact: (data) => api.post('/contact', data),
};

// ── Wishlist (localStorage) ──
const wishlist = {
  get()          { return JSON.parse(localStorage.getItem('chronos_wishlist') || '[]'); },
  has(id)        { return this.get().includes(id); },
  toggle(id)     {
    const list = this.get();
    const idx = list.indexOf(id);
    if (idx === -1) list.push(id); else list.splice(idx, 1);
    localStorage.setItem('chronos_wishlist', JSON.stringify(list));
    return idx === -1; // true = added
  },
  count()        { return this.get().length; }
};

// ── Cart Count (sessionStorage cache) ──
const cartCache = {
  get()    { return parseInt(sessionStorage.getItem('cart_count') || '0'); },
  set(n)   { sessionStorage.setItem('cart_count', n); },
};

window.api = api;
window.wishlist = wishlist;
window.cartCache = cartCache;


// Dev checkpoint: refactor: simplify fetch requests error handling in api.js (2026-01-12 18:00:00)
