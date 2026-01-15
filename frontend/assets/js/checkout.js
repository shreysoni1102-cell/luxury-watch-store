/* CHRONOS — checkout.js */

let cartData = null;
let discountApplied = 0.0;
let promoCode = '';

async function loadCheckout() {
  try {
    const data = await api.getCart();
    cartData = data;
    
    if (!data.cart || data.cart.length === 0) {
      showToast('Your cart is empty. Redirecting to collections...', 'info');
      setTimeout(() => {
        location.href = 'collections.html';
      }, 1500);
      return;
    }

    renderCheckoutItems(data.cart);
    calculateTotals();
  } catch (e) {
    showToast('Failed to load cart details', 'error');
  }
}

function renderCheckoutItems(items) {
  const container = document.getElementById('checkout-items-list');
  if (!container) return;

  container.innerHTML = items.map(item => `
    <div class="flex justify-between items-center text-sm border-b border-[#1a1a1a] pb-3 last:border-none last:pb-0">
      <div class="pr-3">
        <p class="text-white font-medium text-xs md:text-sm leading-tight">${item.name}</p>
        <p class="text-gray-500 text-xs mt-0.5">Qty: ${item.quantity} · ${fmtPrice(item.price)} each</p>
      </div>
      <span class="text-yellow-500 font-semibold text-sm whitespace-nowrap">${fmtPrice(item.price * item.quantity)}</span>
    </div>
  `).join('');
}

function calculateTotals() {
  if (!cartData) return;

  const subtotal = cartData.total;
  const discount = subtotal * discountApplied;
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.10;
  const shipping = taxableAmount > 10000 ? 0 : 299;
  const grandTotal = taxableAmount + tax + shipping;

  const s = id => document.getElementById(id);
  
  if (s('co-subtotal')) s('co-subtotal').textContent = fmtPrice(subtotal);
  
  if (discountApplied > 0) {
    if (s('co-discount-row')) s('co-discount-row').classList.remove('hidden');
    if (s('co-discount')) s('co-discount').textContent = `-${fmtPrice(discount)}`;
  } else {
    if (s('co-discount-row')) s('co-discount-row').classList.add('hidden');
  }

  if (s('co-tax')) s('co-tax').textContent = fmtPrice(tax);
  if (s('co-shipping')) s('co-shipping').textContent = shipping === 0 ? 'FREE 🎁' : fmtPrice(shipping);
  if (s('co-grand-total')) s('co-grand-total').textContent = fmtPrice(grandTotal);

  return { subtotal, discount, tax, shipping, grandTotal };
}

function initPaymentToggle() {
  const pmCard = document.querySelector('input[value="card"]');
  const pmUpi = document.querySelector('input[value="upi"]');
  
  const cardFields = document.getElementById('payment-card-fields');
  const upiFields = document.getElementById('payment-upi-fields');

  const pmCardLbl = document.getElementById('pm-card-lbl');
  const pmUpiLbl = document.getElementById('pm-upi-lbl');

  const cardInputs = cardFields.querySelectorAll('input');
  const upiInputs = upiFields.querySelectorAll('input');

  const toggle = (method) => {
    if (method === 'card') {
      cardFields.classList.remove('hidden');
      upiFields.classList.add('hidden');
      
      pmCardLbl.className = "border border-yellow-600/30 bg-yellow-600/5 rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-yellow-600 transition-colors";
      pmUpiLbl.className = "border border-[#222] rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-yellow-600 transition-colors";

      cardInputs.forEach(i => i.required = true);
      upiInputs.forEach(i => { i.required = false; i.value = ''; });
    } else {
      cardFields.classList.add('hidden');
      upiFields.classList.remove('hidden');

      pmCardLbl.className = "border border-[#222] rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-yellow-600 transition-colors";
      pmUpiLbl.className = "border border-yellow-600/30 bg-yellow-600/5 rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-yellow-600 transition-colors";

      cardInputs.forEach(i => { i.required = false; i.value = ''; });
      upiInputs.forEach(i => i.required = true);
    }
  };

  pmCard?.addEventListener('change', () => toggle('card'));
  pmUpi?.addEventListener('change', () => toggle('upi'));
  
  // Set default requirements
  toggle('card');
}

function initPromoCode() {
  const applyBtn = document.getElementById('promo-apply-btn');
  const promoInput = document.getElementById('promo-input');

  applyBtn?.addEventListener('click', () => {
    const val = promoInput.value.trim().toUpperCase();
    if (!val) return;

    if (val === 'GOLDEN20') {
      discountApplied = 0.20;
      promoCode = 'GOLDEN20';
      calculateTotals();
      showToast('🎉 Promo code applied! 20% discount added.', 'success');
      applyBtn.disabled = true;
      promoInput.disabled = true;
      applyBtn.textContent = 'Applied';
    } else {
      showToast('Invalid promo code', 'error');
    }
  });
}

async function initCheckoutForm() {
  const form = document.getElementById('checkout-form');
  const placeOrderBtn = document.getElementById('place-order-btn');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!cartData || cartData.cart.length === 0) {
      showToast('No items in cart to purchase.', 'error');
      return;
    }

    placeOrderBtn.disabled = true;
    placeOrderBtn.querySelector('span').textContent = 'Processing Securely...';

    const totals = calculateTotals();
    const pm = document.querySelector('input[name="payment-method"]:checked').value;

    const payload = {
      name: document.getElementById('co-name').value.trim(),
      email: document.getElementById('co-email').value.trim(),
      phone: document.getElementById('co-phone').value.trim(),
      address: document.getElementById('co-address').value.trim(),
      city: document.getElementById('co-city').value.trim(),
      zip: document.getElementById('co-zip').value.trim(),
      payment_method: pm,
      promo_code: promoCode,
      subtotal: totals.subtotal,
      discount: totals.discount,
      tax: totals.tax,
      shipping: totals.shipping,
      total_price: totals.grandTotal,
      items: cartData.cart
    };

    try {
      const orderRes = await api.post('/checkout', payload);
      
      // Clear Cart Session
      await api.clearCart();
      updateCartBadge();

      // Show Success Modal
      document.getElementById('succ-order-id').textContent = orderRes.order_id;
      document.getElementById('succ-amount').textContent = fmtPrice(totals.grandTotal);
      document.getElementById('succ-name').textContent = `${payload.name}, ${payload.city}`;
      
      document.getElementById('success-modal').classList.remove('hidden');
    } catch (err) {
      showToast(err.message || 'Payment processing failed. Please try again.', 'error');
      placeOrderBtn.disabled = false;
      placeOrderBtn.querySelector('span').textContent = 'Place Order';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadCheckout();
  initPaymentToggle();
  initPromoCode();
  initCheckoutForm();
});
