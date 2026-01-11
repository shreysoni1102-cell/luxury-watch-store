/* CHRONOS — collections.js */
let currentFilters = { brand:'', category:'', gender:'', movement:'', min_price:'', max_price:'', sort:'featured', search:'' };
let currentPage = 1, totalPages = 1;

function readURLParams() {
  const p = new URLSearchParams(window.location.search);
  ['brand','category','search','gender'].forEach(k => { if (p.get(k)) currentFilters[k] = p.get(k); });
}

async function loadWatches(page = 1) {
  currentPage = page;
  const grid    = document.getElementById('watches-grid');
  const countEl = document.getElementById('results-count');
  const paginEl = document.getElementById('pagination');
  grid.innerHTML = Array(9).fill().map(()=>`
    <div class="watch-card"><div class="skeleton" style="aspect-ratio:1"></div>
    <div class="p-5 space-y-3"><div class="skeleton h-3 w-20 rounded"></div>
    <div class="skeleton h-5 w-40 rounded"></div><div class="skeleton h-8 w-28 rounded"></div></div></div>`).join('');
  try {
    const res = await api.getWatches({ ...currentFilters, page, per_page: 12 });
    totalPages = res.total_pages;
    if (countEl) countEl.textContent = `${res.total} timepieces found`;
    if (!res.watches.length) {
      grid.innerHTML = `<div class="col-span-full text-center py-24">
        <div style="font-size:72px;opacity:0.3">⌚</div>
        <h3 class="text-white text-xl font-semibold mt-4 mb-2">No watches found</h3>
        <p class="text-gray-500 mb-6">Try adjusting your filters or search term</p>
        <button onclick="clearAllFilters()" class="btn-gold px-8 py-2.5 rounded-full text-sm">Clear All Filters</button></div>`;
      if (paginEl) paginEl.innerHTML = '';
      return;
    }
    grid.innerHTML = res.watches.map(w => cardHTML(w)).join('');
    renderPagination(paginEl, page, totalPages);
    bindCardEvents();
    initReveal();
  } catch(e) {
    grid.innerHTML = `<div class="col-span-full text-center py-20 text-red-400">
      <p class="text-lg">⚠ Backend not connected</p>
      <p class="text-sm mt-2 text-gray-500">Run: <code class="bg-[#1a1a1a] px-2 py-1 rounded">cd backend && python app.py</code></p></div>`;
  }
}

function cardHTML(w) {
  const disc = w.originalPrice ? Math.round((1-w.price/w.originalPrice)*100) : 0;
  const wish = wishlist.has(w.id);
  return `<div class="watch-card reveal cursor-pointer" onclick="location.href='product.html?id=${w.id}'">
  <div class="watch-img-wrap relative" style="position:relative">
    <button class="btn-wish absolute top-2 right-2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 flex items-center justify-center text-lg transition-all ${wish?'text-red-400':'text-gray-600 hover:text-red-400'}" data-id="${w.id}" onclick="event.stopPropagation()">♥</button>
    ${w.badge?`<span class="badge-gold absolute top-3 left-3 z-10 uppercase text-xs">${w.badge}</span>`:''}
    ${disc>5?`<span class="absolute bottom-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">−${disc}%</span>`:''}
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
        ${w.originalPrice?`<span class="text-gray-600 text-xs line-through ml-2">${fmtPrice(w.originalPrice)}</span>`:''}
      </div>
      <button class="btn-addcart w-9 h-9 rounded-full border border-[#333] text-base flex items-center justify-center hover:bg-yellow-600 hover:border-yellow-600 hover:text-black transition-all text-gray-400" data-id="${w.id}" onclick="event.stopPropagation()" ${w.inStock?'':'disabled style="opacity:0.35;cursor:not-allowed"'}>+</button>
    </div>
    ${!w.inStock?'<p class="text-red-400 text-xs mt-1.5">· Out of stock</p>':'<p class="text-green-500 text-xs mt-1.5">· In stock</p>'}
  </div></div>`;
}

function bindCardEvents() {
  document.querySelectorAll('.btn-wish').forEach(b => {
    b.addEventListener('click', e => { e.stopPropagation(); const id=+b.dataset.id; const added=wishlist.toggle(id); b.classList.toggle('text-red-400',added); b.classList.toggle('text-gray-600',!added); showToast(added?'❤️ Added to wishlist':'Removed from wishlist'); if(window.updateWishlistBadge) window.updateWishlistBadge(); });
  });
  document.querySelectorAll('.btn-addcart').forEach(b => {
    b.addEventListener('click', async e => { e.stopPropagation(); const id=+b.dataset.id; try { b.disabled=true; b.textContent='…'; await api.addToCart(id,1); b.textContent='✓'; b.style.background='#10b981'; b.style.border='#10b981'; showToast('Added to cart!','success'); updateCartBadge(); setTimeout(()=>{b.textContent='+'; b.style.background=''; b.style.border=''; b.disabled=false;},2000); } catch(err){ showToast('Failed to add','error'); b.textContent='+'; b.disabled=false; } });
  });
}

function renderPagination(el, page, total) {
  if (!el || total <= 1) { if(el) el.innerHTML=''; return; }
  let h = '<div class="flex items-center gap-2 justify-center mt-12">';
  if (page>1) h+=`<button onclick="loadWatches(${page-1})" class="px-4 py-2 rounded-xl border border-[#222] text-gray-400 hover:border-yellow-600 hover:text-yellow-500 text-sm transition-colors">← Prev</button>`;
  for (let i=1;i<=total;i++) h+=`<button onclick="loadWatches(${i})" class="w-10 h-10 rounded-xl text-sm font-medium ${i===page?'bg-yellow-600 text-black':'border border-[#222] text-gray-400 hover:border-yellow-600 hover:text-yellow-500'} transition-colors">${i}</button>`;
  if (page<total) h+=`<button onclick="loadWatches(${page+1})" class="px-4 py-2 rounded-xl border border-[#222] text-gray-400 hover:border-yellow-600 hover:text-yellow-500 text-sm transition-colors">Next →</button>`;
  el.innerHTML = h + '</div>';
}

function clearAllFilters() {
  currentFilters = { brand:'',category:'',gender:'',movement:'',min_price:'',max_price:'',sort:'featured',search:'' };
  document.querySelectorAll('.fcb').forEach(cb=>cb.checked=false);
  const mn=document.getElementById('price-min'), mx=document.getElementById('price-max');
  if(mn){mn.value=mn.min; document.getElementById('pmin-lbl').textContent='$0';}
  if(mx){mx.value=mx.max; document.getElementById('pmax-lbl').textContent='$100,000+';}
  const s=document.getElementById('search-col'); if(s) s.value='';
  loadWatches(1);
}

function initFilters() {
  document.querySelectorAll('.fcb').forEach(cb => {
    const type=cb.dataset.type, val=cb.value;
    if (currentFilters[type] && currentFilters[type].toLowerCase()===val.toLowerCase()) cb.checked=true;
    cb.addEventListener('change', () => {
      const checked=[...document.querySelectorAll(`.fcb[data-type="${type}"]:checked`)];
      currentFilters[type] = checked.length===1 ? checked[0].value : '';
      loadWatches(1);
    });
  });
  const ss=document.getElementById('sort-sel'); if(ss) ss.addEventListener('change',()=>{currentFilters.sort=ss.value;loadWatches(1);});
  const sc=document.getElementById('search-col'); if(sc){ sc.value=currentFilters.search; sc.addEventListener('input',debounce(e=>{currentFilters.search=e.target.value;loadWatches(1);},400)); }
  const mn=document.getElementById('price-min'), mx=document.getElementById('price-max');
  if(mn&&mx){
    const upd=debounce(()=>{ currentFilters.min_price=mn.value; currentFilters.max_price=mx.value; document.getElementById('pmin-lbl').textContent='$'+parseInt(mn.value).toLocaleString(); document.getElementById('pmax-lbl').textContent='$'+parseInt(mx.value).toLocaleString(); loadWatches(1); },600);
    mn.addEventListener('input',upd); mx.addEventListener('input',upd);
  }
  document.getElementById('clear-filters-btn')?.addEventListener('click',clearAllFilters);
  const ft=document.getElementById('filter-toggle'), fs=document.getElementById('filter-sidebar');
  if(ft&&fs) ft.addEventListener('click',()=>fs.classList.toggle('hidden'));
}

document.addEventListener('DOMContentLoaded',()=>{ readURLParams(); initFilters(); loadWatches(1); });
window.loadWatches=loadWatches; window.clearAllFilters=clearAllFilters;
