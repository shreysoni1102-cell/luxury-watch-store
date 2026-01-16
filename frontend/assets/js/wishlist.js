/* CHRONOS — wishlist.js */

async function loadWishlist() {
  const grid = document.getElementById('wishlist-grid');
  const countEl = document.getElementById('wishlist-count-lbl');
  const emptyEl = document.getElementById('wishlist-empty');

  const items = wishlist.get();
  if (countEl) countEl.textContent = `${items.length} item${items.length !== 1 ? 's' : ''} saved`;

  if (!items.length) {
    emptyEl?.classList.remove('hidden');
    grid?.classList.add('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');
  grid?.classList.remove('hidden');

  if (grid) {
    grid.innerHTML = Array(items.length).fill().map(() => `
      <div class="watch-card"><div class="skeleton" style="aspect-ratio:1"></div>
      <div class="p-5 space-y-3"><div class="skeleton h-3 w-20 rounded"></div>
      <div class="skeleton h-5 w-40 rounded"></div><div class="skeleton h-8 w-28 rounded"></div></div></div>`).join('');
  }

  try {
    // Fetch all watches and filter to show only liked ones
    const res = await api.getWatches({ per_page: 100 });
    const likedWatches = res.watches.filter(w => items.includes(w.id));

    if (!likedWatches.length) {
      emptyEl?.classList.remove('hidden');
      grid?.classList.add('hidden');
      return;
    }

    grid.innerHTML = likedWatches.map(w => cardHTML(w)).join('');
    bindWishlistEvents();
    initReveal();
  } catch (e) {
    if (grid) {
      grid.innerHTML = `<div class="col-span-full text-center py-20 text-red-400">
        <p class="text-lg">⚠ Backend not connected</p>
        <p class="text-sm mt-2 text-gray-500">Run: <code class="bg-[#1a1a1a] px-2 py-1 rounded">cd backend && python app.py</code></p></div>`;
    }
  }
}

function cardHTML(w) {
  const disc = w.originalPrice ? Math.round((1 - w.price / w.originalPrice) * 100) : 0;
  return `<div class="watch-card reveal cursor-pointer" onclick="location.href='product.html?id=${w.id}'">
  <div class="watch-img-wrap relative">
    <button class="btn-remove-wish absolute top-2 right-2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 flex items-center justify-center text-lg text-red-400 transition-all" data-id="${w.id}" onclick="event.stopPropagation()">♥</button>
    ${w.badge ? `<span class="badge-gold absolute top-3 left-3 z-10 uppercase text-xs">${w.badge}</span>` : ''}
    ${disc > 5 ? `<span class="absolute bottom-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">−${disc}%</span>` : ''}
    ${watchImageOrSVG(w, '140px', '185px')}
  </div>
  <div class="p-4">
    <p class="text-yellow-600 text-xs font-bold uppercase tracking-widest mb-1">${w.brand}</p>
    <h3 class="text-white font-semibold text-base leading-tight mb-0.5">${w.name}</h3>
    <p class="text-gray-600 text-xs mb-2">${w.model}</p>
    <div class="flex items-center gap-1 mb-3">${starsHTML(w.rating)}<span class="text-gray-600 text-xs ml-1">(${w.reviews.toLocaleString()})</span></div>
    <div class="flex items-center justify-between">
      <div>
        <span class="text-yellow-500 font-bold text-lg">${fmtPrice(w.price)}</span>
        ${w.originalPrice ? `<span class="text-gray-600 text-xs line-through ml-2">${fmtPrice(w.originalPrice)}</span>` : ''}
      </div>
      <button class="btn-addcart-wish w-9 h-9 rounded-full border border-[#333] text-base flex items-center justify-center hover:bg-yellow-600 hover:border-yellow-600 hover:text-black transition-all text-gray-400" data-id="${w.id}" onclick="event.stopPropagation()" ${w.inStock ? '' : 'disabled style="opacity:0.35;cursor:not-allowed"'}>+</button>
    </div>
    ${!w.inStock ? '<p class="text-red-400 text-xs mt-1.5">· Out of stock</p>' : '<p class="text-green-500 text-xs mt-1.5">· In stock</p>'}
  </div></div>`;
}

function bindWishlistEvents() {
  document.querySelectorAll('.btn-remove-wish').forEach(b => {
    b.addEventListener('click', e => {
      e.stopPropagation();
      const id = +b.dataset.id;
      wishlist.toggle(id); // removes from wishlist
      showToast('Removed from wishlist', 'info');
      
      // Update global badges
      if (window.updateWishlistBadge) window.updateWishlistBadge();
      
      // Reload UI
      loadWishlist();
    });
  });

  document.querySelectorAll('.btn-addcart-wish').forEach(b => {
    b.addEventListener('click', async e => {
      e.stopPropagation();
      const id = +b.dataset.id;
      try {
        b.disabled = true;
        b.textContent = '…';
        await api.addToCart(id, 1);
        b.textContent = '✓';
        b.style.background = '#10b981';
        b.style.border = '#10b981';
        showToast('Added to cart!', 'success');
        updateCartBadge();
        setTimeout(() => {
          b.textContent = '+';
          b.style.background = '';
          b.style.border = '';
          b.disabled = false;
        }, 2000);
      } catch (err) {
        showToast('Failed to add', 'error');
        b.textContent = '+';
        b.disabled = false;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadWishlist();
});
