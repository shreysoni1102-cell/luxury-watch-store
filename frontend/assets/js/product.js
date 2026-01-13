/* CHRONOS — product.js */
const watchId = parseInt(new URLSearchParams(window.location.search).get('id'));

function dialLabel(c) {
  const m = { '#111':'Black','#111111':'Black','#f5f5f5':'White/Silver','#e8e8e8':'Silver Pearl','#1a3a5c':'Deep Blue','#4a5568':'Slate Grey' };
  return m[c] || c;
}

async function loadProduct() {
  if (!watchId) { location.href='collections.html'; return; }
  const mainEl = document.getElementById('product-main');
  try {
    const { watch: w, related } = await api.getWatch(watchId);
    document.title = `${w.brand} ${w.name} — CHRONOS`;
    document.getElementById('product-breadcrumb')?.insertAdjacentHTML('beforeend',`<span class="text-gray-600 mx-2">/</span><span class="text-gray-400">${w.brand}</span><span class="text-gray-600 mx-2">/</span><span class="text-yellow-600">${w.name}</span>`);

    // Watch Image
    const imgEl = document.getElementById('product-watch-img');
    if (imgEl) imgEl.innerHTML = watchImageOrSVG(w, '260px', '340px');
    
    // Thumbnails (same watch, just 3 angles for demo)
    const thumbEl = document.getElementById('product-thumbs');
    if (thumbEl) {
      if (w.image) {
        thumbEl.innerHTML = `
          <div onclick="document.getElementById('product-watch-img').innerHTML=watchImageOrSVG({image:'${w.image}', brand:'${w.brand}', name:'${w.name}'}, '260px', '340px')"
            class="w-16 h-20 rounded-xl border border-yellow-600 bg-[#0a0a0a] cursor-pointer hover:border-yellow-600 transition-colors overflow-hidden flex items-center justify-center p-1">
            <img src="${w.image}" class="object-cover w-full h-full rounded-lg">
          </div>
        `;
      } else {
        thumbEl.innerHTML = [w.dialColor,'#1a1a1a','#2a2a1a'].map((c,i)=>`
          <div onclick="document.getElementById('product-watch-img').innerHTML='<div style=\\'width:260px;height:340px;margin:auto\\'>${watchSVG(w.brand,c,'#d4af37',w.category).replace(/'/g,"\\'")}</div>'"
            class="w-16 h-20 rounded-xl border ${i===0?'border-yellow-600':'border-[#222]'} bg-[#0a0a0a] cursor-pointer hover:border-yellow-600 transition-colors overflow-hidden flex items-center justify-center p-1">
            <div style="width:48px;height:62px">${watchSVG(w.brand,c,'#d4af37',w.category)}</div>
          </div>`).join('');
      }
    }

    // Info
    document.getElementById('product-brand').textContent = w.brand;
    document.getElementById('product-name').textContent  = w.name;
    document.getElementById('product-model').textContent = w.model;
    document.getElementById('product-rating').innerHTML  = starsHTML(w.rating)+`<span class="text-gray-500 text-sm ml-2">${w.rating} · ${w.reviews.toLocaleString()} reviews</span>`;
    
    // Reviews Summary Header
    document.getElementById('reviews-avg-rating')&&(document.getElementById('reviews-avg-rating').textContent = w.rating);
    document.getElementById('reviews-stars')&&(document.getElementById('reviews-stars').innerHTML = starsHTML(w.rating));
    document.getElementById('reviews-count-lbl')&&(document.getElementById('reviews-count-lbl').textContent = `Based on ${w.reviews.toLocaleString()} review${w.reviews !== 1 ? 's' : ''}`);
    document.getElementById('product-price').textContent = fmtPrice(w.price);
    const op=document.getElementById('product-orig'); if(op&&w.originalPrice){ op.textContent=fmtPrice(w.originalPrice); op.classList.remove('hidden'); }
    const dp=document.getElementById('product-disc'); if(dp&&w.originalPrice){ dp.textContent=`-${Math.round((1-w.price/w.originalPrice)*100)}%`; dp.classList.remove('hidden'); }
    document.getElementById('product-desc').textContent = w.description;
    const bg=document.getElementById('product-badge'); if(bg&&w.badge){ bg.textContent=w.badge; bg.classList.remove('hidden'); }

    // Stock
    const stockEl=document.getElementById('stock-status');
    const cartBtn=document.getElementById('add-cart-btn');
    if (!w.inStock) {
      if(stockEl){stockEl.textContent='● Out of Stock';stockEl.className='text-red-400 text-sm font-medium';}
      if(cartBtn){cartBtn.disabled=true;cartBtn.textContent='Out of Stock';cartBtn.classList.add('opacity-50','cursor-not-allowed');}
    } else {
      if(stockEl){stockEl.textContent='● In Stock – Ready to Ship';stockEl.className='text-green-400 text-sm font-medium';}
    }

    // Features
    const fl=document.getElementById('features-list');
    if(fl) fl.innerHTML=w.features.map(f=>`<li class="flex items-start gap-3 py-1.5"><span class="text-yellow-500 text-lg leading-tight">✦</span><span class="text-gray-300 text-sm">${f}</span></li>`).join('');

    // Specs table
    const st=document.getElementById('spec-table');
    if(st) st.innerHTML=[
      ['Brand',w.brand],['Model',w.model],['Case Size',`${w.caseDiameter}mm`],
      ['Material',w.material],['Dial Color',dialLabel(w.dialColor)],['Movement',w.movement],
      ['Water Resistance',`${w.waterResistance}m`],['Power Reserve',w.powerReserve],
      ['Crystal',w.crystal],['Gender',w.gender],['Category',w.category]
    ].map(([k,v])=>`<div class="flex justify-between items-center py-3 border-b border-[#1a1a1a] last:border-none">
      <span class="text-gray-500 text-sm">${k}</span>
      <span class="text-white text-sm font-medium text-right max-w-[55%]">${v}</span></div>`).join('');

    const wb=document.getElementById('wishlist-btn');
    if(wb){ const isW=wishlist.has(w.id); wb.textContent=isW?'♥ Wishlisted':'♡ Wishlist'; if(isW) wb.classList.add('text-red-400');
      wb.addEventListener('click',()=>{ const a=wishlist.toggle(w.id); wb.textContent=a?'♥ Wishlisted':'♡ Wishlist'; wb.classList.toggle('text-red-400',a); showToast(a?'❤️ Added to wishlist':'Removed from wishlist'); if(window.updateWishlistBadge) window.updateWishlistBadge(); });
    }


    // Qty + Cart
    const qi=document.getElementById('qty-inp');
    document.getElementById('qty-minus')?.addEventListener('click',()=>{ if(qi&&+qi.value>1) qi.value=+qi.value-1; });
    document.getElementById('qty-plus')?.addEventListener('click',()=>{ if(qi&&+qi.value<10) qi.value=+qi.value+1; });
    if(cartBtn&&w.inStock) {
      cartBtn.addEventListener('click', async()=>{
        const qty=+(qi?.value||1); cartBtn.disabled=true; cartBtn.textContent='Adding...';
        try{ await api.addToCart(w.id,qty); cartBtn.textContent='✓ Added!'; cartBtn.style.background='#10b981'; showToast('Added to cart!','success'); updateCartBadge();
          setTimeout(()=>{ cartBtn.textContent='Add to Cart'; cartBtn.style.background=''; cartBtn.disabled=false; },2500);
        }catch(e){ showToast('Error adding to cart','error'); cartBtn.textContent='Add to Cart'; cartBtn.disabled=false; }
      });
    }

    // Related
    const rg=document.getElementById('related-grid');
    if(rg&&related.length) rg.innerHTML=related.slice(0,4).map(r=>`
      <a href="product.html?id=${r.id}" class="watch-card reveal block group">
        <div class="watch-img-wrap">${watchImageOrSVG(r, '110px', '145px')}</div>
        <div class="p-4">
          <p class="text-yellow-600 text-xs font-bold uppercase tracking-widest mb-1">${r.brand}</p>
          <h4 class="text-white text-sm font-semibold mb-2 group-hover:text-yellow-400 transition-colors">${r.name}</h4>
          <p class="text-yellow-500 font-bold">${fmtPrice(r.price)}</p>
        </div></a>`).join('');

    // Load reviews
    await loadReviews();

  } catch(e) {
    if(mainEl) mainEl.innerHTML=`<div class="col-span-2 text-center py-20 text-red-400">⚠ Could not load watch — ensure backend is running on port 5000.</div>`;
  }
}

async function loadReviews() {
  const rc = document.getElementById('reviews-container');
  if (!rc) return;
  try {
    const { reviews } = await api.getReviews(watchId);
    if (!reviews || reviews.length === 0) {
      rc.innerHTML = `<p class="text-gray-500 text-sm">No reviews yet. Be the first to write a review!</p>`;
      return;
    }
    rc.innerHTML = reviews.map(r => `
      <div class="glass rounded-2xl p-6 border border-[#1a1a1a] hover:border-yellow-600/20 transition-all duration-300">
        <div class="flex gap-4 items-start">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#222] to-[#111] border border-[#2a2a2a] flex items-center justify-center text-yellow-500 font-bold text-sm flex-shrink-0">
            ${r.author ? r.author[0].toUpperCase() : 'A'}
          </div>
          <div class="flex-1">
            <div class="flex justify-between items-center mb-1">
              <h4 class="text-white font-bold text-sm">${r.author}</h4>
              <span class="text-gray-600 text-xs">${r.date}</span>
            </div>
            <div class="flex items-center gap-1 mb-2">${starsHTML(r.rating)}</div>
            <p class="text-gray-400 text-sm leading-relaxed">${r.comment}</p>
          </div>
        </div>
      </div>
    `).join('');
  } catch(e) {
    rc.innerHTML = `<p class="text-red-400 text-sm">⚠ Failed to load reviews.</p>`;
  }
}

// Bind reviews form
document.addEventListener('DOMContentLoaded', () => {
  const rf = document.getElementById('review-form');
  if (rf) {
    rf.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('rv-btn');
      const nameVal = document.getElementById('rv-name').value.trim();
      const ratingVal = parseInt(document.getElementById('rv-rating').value);
      const commentVal = document.getElementById('rv-comment').value.trim();
      
      if (!nameVal || !commentVal) {
        showToast('Name and comment are required', 'error');
        return;
      }
      
      btn.disabled = true;
      btn.textContent = 'Submitting...';
      
      try {
        const res = await api.postReview(watchId, {
          author: nameVal,
          rating: ratingVal,
          comment: commentVal
        });
        
        showToast('Review submitted successfully!', 'success');
        rf.reset();
        
        // Update product rating header dynamically
        const pr = document.getElementById('product-rating');
        if (pr) {
          pr.innerHTML = starsHTML(res.rating) + 
            `<span class="text-gray-500 text-sm ml-2">${res.rating} · ${res.reviews.toLocaleString()} reviews</span>`;
        }
        
        // Update reviews summary header dynamically
        document.getElementById('reviews-avg-rating')&&(document.getElementById('reviews-avg-rating').textContent = res.rating);
        document.getElementById('reviews-stars')&&(document.getElementById('reviews-stars').innerHTML = starsHTML(res.rating));
        document.getElementById('reviews-count-lbl')&&(document.getElementById('reviews-count-lbl').textContent = `Based on ${res.reviews.toLocaleString()} review${res.reviews !== 1 ? 's' : ''}`);
        
        // Reload reviews list
        await loadReviews();
      } catch(err) {
        showToast('Failed to submit review', 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Submit Review';
      }
    });
  }
});

document.addEventListener('DOMContentLoaded', loadProduct);


// Dev checkpoint: feat: implement dynamic reviews list and rating summary panels (2026-01-13 11:45:00)
