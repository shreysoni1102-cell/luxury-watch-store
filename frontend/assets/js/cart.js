/* CHRONOS — cart.js */

async function loadCart() {
  const tbody=document.getElementById('cart-items'), emptyEl=document.getElementById('cart-empty'), mainEl=document.getElementById('cart-main');
  try {
    const { cart, total, count } = await api.getCart();
    document.getElementById('cart-count-lbl')?.textContent===''|| (document.getElementById('cart-count-lbl')?document.getElementById('cart-count-lbl').textContent=`${count} item${count!==1?'s':''}`:null);
    if (!cart.length) { emptyEl?.classList.remove('hidden'); mainEl?.classList.add('hidden'); return; }
    emptyEl?.classList.add('hidden'); mainEl?.classList.remove('hidden');

    if (tbody) tbody.innerHTML = cart.map(item => `
      <tr class="border-b border-[#1a1a1a] group hover:bg-[#0f0f0f] transition-colors">
        <td class="py-5 px-4 md:px-6">
          <div class="flex items-center gap-4">
            <div class="flex-shrink-0 w-14 h-18 rounded-lg overflow-hidden" style="width:56px;height:72px">${item.image ? `<img src="${item.image}" alt="${item.name}" class="object-cover w-full h-full">` : watchSVG('',item.dialColor||'#111','#d4af37',item.category)}</div>
            <div>
              <p class="text-yellow-600 text-xs font-bold uppercase tracking-wider mb-0.5">${item.brand}</p>
              <p class="text-white font-semibold text-sm leading-tight">${item.name}</p>
              <p class="text-gray-500 text-xs mt-1">${fmtPrice(item.price)} each</p>
            </div>
          </div>
        </td>
        <td class="py-5 px-4 md:px-6">
          <div class="flex items-center gap-2">
            <button onclick="changeQty(${item.watch_id},${item.quantity-1})" class="w-7 h-7 rounded-lg border border-[#333] text-gray-400 hover:border-yellow-600 hover:text-yellow-500 flex items-center justify-center transition-colors">−</button>
            <span id="qty-${item.watch_id}" class="text-white text-sm w-7 text-center font-semibold">${item.quantity}</span>
            <button onclick="changeQty(${item.watch_id},${item.quantity+1})" class="w-7 h-7 rounded-lg border border-[#333] text-gray-400 hover:border-yellow-600 hover:text-yellow-500 flex items-center justify-center transition-colors">+</button>
          </div>
        </td>
        <td class="py-5 px-4 md:px-6 text-right">
          <span class="text-yellow-500 font-bold text-base">${fmtPrice(item.price*item.quantity)}</span>
        </td>
        <td class="py-5 px-2 md:px-4 text-right">
          <button onclick="removeItem(${item.watch_id})" class="w-7 h-7 rounded-full text-gray-600 hover:text-red-400 hover:bg-[#1a1a1a] transition-colors flex items-center justify-center text-sm">✕</button>
        </td>
      </tr>`).join('');

    updateSummary(total);
  } catch(e) {
    if(tbody) tbody.innerHTML=`<tr><td colspan="4" class="text-center py-16 text-red-400">⚠ Backend not connected. Run <code class="bg-[#1a1a1a] px-2 rounded">python app.py</code></td></tr>`;
  }
}

function updateSummary(subtotal) {
  const tax = subtotal * 0.10;
  const shipping = subtotal > 10000 ? 0 : 299;
  const grand = subtotal + tax + shipping;
  const s=id=>document.getElementById(id);
  if(s('subtotal')) s('subtotal').textContent = fmtPrice(subtotal);
  if(s('tax-amt'))  s('tax-amt').textContent  = fmtPrice(tax);
  if(s('ship-amt')) s('ship-amt').textContent = shipping === 0 ? 'FREE 🎁' : fmtPrice(shipping);
  if(s('grand-total')) s('grand-total').textContent = fmtPrice(grand);
  if(s('ship-note')) s('ship-note').textContent = subtotal > 10000 ? '✓ Free shipping applied!' : `Add ${fmtPrice(10000-subtotal)} more for free shipping`;
}

async function changeQty(id, qty) {
  if (qty < 1) { removeItem(id); return; }
  if (qty > 10) { showToast('Maximum 10 per item','info'); return; }
  try { await api.updateCart(id, qty); loadCart(); updateCartBadge(); }
  catch(e) { showToast('Error updating quantity','error'); }
}

async function removeItem(id) {
  try { await api.removeFromCart(id); showToast('Item removed','info'); loadCart(); updateCartBadge(); }
  catch(e) { showToast('Error removing item','error'); }
}

async function clearAll() {
  if (!confirm('Clear your entire cart?')) return;
  try { await api.clearCart(); showToast('Cart cleared','info'); loadCart(); updateCartBadge(); }
  catch(e) { showToast('Error','error'); }
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  document.getElementById('clear-cart-btn')?.addEventListener('click', clearAll);
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    location.href = 'checkout.html';
  });
  document.getElementById('continue-btn')?.addEventListener('click', () => location.href='collections.html');
});

window.changeQty=changeQty; window.removeItem=removeItem;
