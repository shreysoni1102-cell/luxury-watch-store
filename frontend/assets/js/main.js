/* ═══════════════════════════════════════════
   CHRONOS — main.js (Shared)
═══════════════════════════════════════════ */

// ── Watch SVG Placeholder ──
function watchSVG(brand = '', dialColor = '#111111', accent = '#d4af37', category = 'Dress') {
  const cat = (category || '').toLowerCase();
  
  // Common parts (Strap/Bracelet)
  let strap = `<rect x="44" y="2" width="32" height="28" rx="7" fill="#1c1c1c" stroke="${accent}" stroke-width="0.8"/>
    <rect x="44" y="26" width="32" height="5" fill="${accent}" opacity="0.15"/>
    <rect x="44" y="136" width="32" height="27" rx="7" fill="#1c1c1c" stroke="${accent}" stroke-width="0.8"/>
    <rect x="44" y="136" width="32" height="5" fill="${accent}" opacity="0.15"/>`;

  let caseHtml = '';
  let crownHtml = '';
  let dialHtml = '';
  let handsHtml = '';

  // Crown
  if (cat === 'pilot') {
    // Diamond oversized pilot crown
    crownHtml = `<polygon points="108,74 116,77 118,81 116,85 108,88" fill="${accent}" stroke="#333" stroke-width="0.5"/>`;
  } else if (cat === 'chronograph') {
    // Crown + 2 pusher buttons
    crownHtml = `
      <rect x="108" y="73" width="8" height="16" rx="2" fill="#222" stroke="#333" stroke-width="0.5"/>
      <rect x="106" y="55" width="8" height="8" rx="1" fill="#333" stroke="#444" stroke-width="0.5"/>
      <rect x="106" y="99" width="8" height="8" rx="1" fill="#333" stroke="#444" stroke-width="0.5"/>
    `;
  } else {
    // Standard crown
    crownHtml = `<rect x="108" y="72" width="10" height="18" rx="3" fill="#222" stroke="#333" stroke-width="0.5"/>`;
  }

  // Case Shape and Outer Bezel
  if (cat === 'sports') {
    // Octagonal Luxury Case (Royal Oak style)
    caseHtml = `
      <polygon points="22,28 98,28 112,42 112,120 98,134 22,134 8,120 8,42" fill="#0d0d0d" stroke="${accent}" stroke-width="1.8"/>
      <!-- Bezel screws -->
      <circle cx="25" cy="31" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <circle cx="95" cy="31" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <circle cx="109" cy="45" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <circle cx="109" cy="117" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <circle cx="95" cy="131" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <circle cx="25" cy="131" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <circle cx="11" cy="117" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <circle cx="11" cy="45" r="1.5" fill="#555" stroke="#333" stroke-width="0.3"/>
      <rect x="18" y="38" width="84" height="88" rx="15" fill="${dialColor}" stroke="#222" stroke-width="0.8"/>
    `;
  } else if (cat === 'dive') {
    // Round Heavy Dive Case with rotating bezel markers
    caseHtml = `
      <circle cx="60" cy="82" r="54" fill="#0c0c0c" stroke="${accent}" stroke-width="2.2"/>
      <circle cx="60" cy="82" r="46" fill="#151515" stroke="#222" stroke-width="1"/>
      <!-- Bezel Ticks -->
      <polygon points="60,29 57,34 63,34" fill="red"/>
      <line x1="113" y1="82" x2="108" y2="82" stroke="white" stroke-width="1"/>
      <line x1="60" y1="135" x2="60" y2="130" stroke="white" stroke-width="1"/>
      <line x1="7" y1="82" x2="12" y2="82" stroke="white" stroke-width="1"/>
      <circle cx="85" cy="44" r="1" fill="white" opacity="0.7"/>
      <circle cx="103" cy="62" r="1" fill="white" opacity="0.7"/>
      <circle cx="103" cy="102" r="1" fill="white" opacity="0.7"/>
      <circle cx="85" cy="120" r="1" fill="white" opacity="0.7"/>
      <circle cx="35" cy="120" r="1" fill="white" opacity="0.7"/>
      <circle cx="17" cy="102" r="1" fill="white" opacity="0.7"/>
      <circle cx="17" cy="62" r="1" fill="white" opacity="0.7"/>
      <circle cx="35" cy="44" r="1" fill="white" opacity="0.7"/>
      <circle cx="60" cy="82" r="40" fill="${dialColor}" stroke="#111" stroke-width="0.8"/>
    `;
  } else {
    // Classic/Dress/Pilot round rectangular profile
    caseHtml = `
      <rect x="8" y="28" width="104" height="108" rx="22" fill="#0c0c0c" stroke="${accent}" stroke-width="1.8"/>
      <rect x="16" y="36" width="88" height="92" rx="18" fill="${dialColor}" stroke="#2a2a2a" stroke-width="0.8"/>
    `;
  }

  // Dial Index Markers & Inner Details
  if (cat === 'dive') {
    // Luminous dots and triangles
    dialHtml = `
      <!-- 12 o'clock triangle -->
      <polygon points="60,46 54,54 66,54" fill="#a7f3d0" stroke="${accent}" stroke-width="0.5"/>
      <!-- 3, 6, 9 rects -->
      <rect x="91" y="79" width="7" height="6" rx="1" fill="#a7f3d0" stroke="${accent}" stroke-width="0.5"/>
      <rect x="57" y="112" width="6" height="7" rx="1" fill="#a7f3d0" stroke="${accent}" stroke-width="0.5"/>
      <rect x="22" y="79" width="7" height="6" rx="1" fill="#a7f3d0" stroke="${accent}" stroke-width="0.5"/>
      <!-- Luminous dots elsewhere -->
      <circle cx="78" cy="51" r="2.5" fill="#a7f3d0"/>
      <circle cx="92" cy="65" r="2.5" fill="#a7f3d0"/>
      <circle cx="92" cy="99" r="2.5" fill="#a7f3d0"/>
      <circle cx="78" cy="113" r="2.5" fill="#a7f3d0"/>
      <circle cx="42" cy="113" r="2.5" fill="#a7f3d0"/>
      <circle cx="28" cy="99" r="2.5" fill="#a7f3d0"/>
      <circle cx="28" cy="65" r="2.5" fill="#a7f3d0"/>
      <circle cx="42" cy="51" r="2.5" fill="#a7f3d0"/>
    `;
    
    // Bold dive hands
    handsHtml = `
      <!-- Bold sword hour hand -->
      <polygon points="60,82 57,75 57,66 63,66 63,75" fill="#a7f3d0" stroke="white" stroke-width="1"/>
      <!-- Arrow minute hand -->
      <line x1="60" y1="82" x2="78" y2="68" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="78,68 73,66 76,72" fill="#a7f3d0"/>
      <!-- Lollipop second hand -->
      <line x1="60" y1="82" x2="48" y2="105" stroke="${accent}" stroke-width="1.2"/>
      <circle cx="50" cy="101" r="2" fill="#a7f3d0" stroke="${accent}" stroke-width="0.5"/>
    `;
  } else if (cat === 'chronograph') {
    // 3 sub-dials
    dialHtml = `
      <!-- Hour Indices -->
      <line x1="60" y1="40" x2="60" y2="44" stroke="${accent}" stroke-width="2"/>
      <line x1="96" y1="82" x2="100" y2="82" stroke="${accent}" stroke-width="2"/>
      <line x1="60" y1="120" x2="60" y2="124" stroke="${accent}" stroke-width="2"/>
      <line x1="20" y1="82" x2="24" y2="82" stroke="${accent}" stroke-width="2"/>
      <!-- Small ticks around -->
      <circle cx="78" cy="48" r="0.8" fill="white" opacity="0.4"/>
      <circle cx="92" cy="62" r="0.8" fill="white" opacity="0.4"/>
      <circle cx="92" cy="102" r="0.8" fill="white" opacity="0.4"/>
      <circle cx="78" cy="116" r="0.8" fill="white" opacity="0.4"/>
      <circle cx="42" cy="116" r="0.8" fill="white" opacity="0.4"/>
      <circle cx="28" cy="102" r="0.8" fill="white" opacity="0.4"/>
      <circle cx="28" cy="62" r="0.8" fill="white" opacity="0.4"/>
      <circle cx="42" cy="48" r="0.8" fill="white" opacity="0.4"/>

      <!-- 3 Subdials -->
      <circle cx="44" cy="82" r="10" fill="none" stroke="${accent}" stroke-width="0.5" opacity="0.5"/>
      <line x1="44" y1="82" x2="40" y2="78" stroke="${accent}" stroke-width="0.6"/>
      <circle cx="76" cy="82" r="10" fill="none" stroke="${accent}" stroke-width="0.5" opacity="0.5"/>
      <line x1="76" y1="82" x2="80" y2="85" stroke="${accent}" stroke-width="0.6"/>
      <circle cx="60" cy="100" r="10" fill="none" stroke="${accent}" stroke-width="0.5" opacity="0.5"/>
      <line x1="60" y1="100" x2="60" y2="94" stroke="${accent}" stroke-width="0.6"/>
    `;

    // Chrono hands
    handsHtml = `
      <line x1="60" y1="82" x2="60" y2="58" stroke="white" stroke-width="2" stroke-linecap="round"/>
      <line x1="60" y1="82" x2="78" y2="74" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="60" y1="82" x2="48" y2="108" stroke="#ef4444" stroke-width="1"/>
    `;
  } else if (cat === 'pilot') {
    // Flight instruments - Bold Arabic numerals and triangle at 12
    dialHtml = `
      <polygon points="60,44 55,51 65,51" fill="white" stroke="${accent}" stroke-width="0.5"/>
      <circle cx="51" cy="48" r="1" fill="white"/>
      <circle cx="69" cy="48" r="1" fill="white"/>
      
      <text x="89" y="86" fill="white" font-size="8" font-family="sans-serif" font-weight="bold" text-anchor="middle">3</text>
      <text x="60" y="117" fill="white" font-size="8" font-family="sans-serif" font-weight="bold" text-anchor="middle">6</text>
      <text x="31" y="86" fill="white" font-size="8" font-family="sans-serif" font-weight="bold" text-anchor="middle">9</text>
      
      <text x="81" y="60" fill="white" font-size="5" font-family="sans-serif" opacity="0.6" text-anchor="middle">2</text>
      <text x="91" y="72" fill="white" font-size="5" font-family="sans-serif" opacity="0.6" text-anchor="middle">4</text>
      <text x="81" y="106" fill="white" font-size="5" font-family="sans-serif" opacity="0.6" text-anchor="middle">5</text>
      <text x="39" y="106" fill="white" font-size="5" font-family="sans-serif" opacity="0.6" text-anchor="middle">7</text>
      <text x="29" y="72" fill="white" font-size="5" font-family="sans-serif" opacity="0.6" text-anchor="middle">10</text>
      <text x="39" y="60" fill="white" font-size="5" font-family="sans-serif" opacity="0.6" text-anchor="middle">11</text>
    `;

    // Cathedral pilot hands
    handsHtml = `
      <polygon points="60,82 58,74 56,60 60,54 64,60 62,74" fill="white" stroke="${accent}" stroke-width="0.8"/>
      <polygon points="60,82 62,80 72,76 76,73 73,70 65,76" fill="white" stroke="${accent}" stroke-width="0.8"/>
      <line x1="60" y1="82" x2="48" y2="104" stroke="${accent}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  } else if (cat === 'sports' || cat === 'field') {
    // Rugged sports watch design, large numerals
    dialHtml = `
      <text x="60" y="58" fill="white" font-size="11" font-family="Impact, sans-serif" text-anchor="middle">12</text>
      <text x="90" y="87" fill="white" font-size="11" font-family="Impact, sans-serif" text-anchor="middle">3</text>
      <text x="60" y="115" fill="white" font-size="11" font-family="Impact, sans-serif" text-anchor="middle">6</text>
      <text x="30" y="87" fill="white" font-size="11" font-family="Impact, sans-serif" text-anchor="middle">9</text>
      
      <rect x="73" y="50" width="2" height="6" rx="0.5" fill="${accent}" opacity="0.7"/>
      <rect x="88" y="62" width="6" height="2" rx="0.5" fill="${accent}" opacity="0.7"/>
      <rect x="88" y="98" width="6" height="2" rx="0.5" fill="${accent}" opacity="0.7"/>
      <rect x="73" y="108" width="2" height="6" rx="0.5" fill="${accent}" opacity="0.7"/>
      <rect x="45" y="108" width="2" height="6" rx="0.5" fill="${accent}" opacity="0.7"/>
      <rect x="26" y="98" width="6" height="2" rx="0.5" fill="${accent}" opacity="0.7"/>
      <rect x="26" y="62" width="6" height="2" rx="0.5" fill="${accent}" opacity="0.7"/>
      <rect x="45" y="50" width="2" height="6" rx="0.5" fill="${accent}" opacity="0.7"/>
    `;

    handsHtml = `
      <rect x="58.5" y="60" width="3" height="22" rx="1.5" fill="white" stroke="${accent}" stroke-width="0.8"/>
      <rect x="60" y="80.5" width="20" height="3" rx="1.5" fill="white" stroke="${accent}" stroke-width="0.8" transform="rotate(-15 60 82)"/>
      <line x1="60" y1="82" x2="52" y2="105" stroke="${accent}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  } else {
    // Dress Watch - Roman numerals
    dialHtml = `
      <text x="60" y="54" fill="${accent}" font-size="7" font-family="Georgia, serif" text-anchor="middle" font-weight="600">XII</text>
      <text x="91" y="84" fill="${accent}" font-size="7" font-family="Georgia, serif" text-anchor="middle" font-weight="600">III</text>
      <text x="60" y="114" fill="${accent}" font-size="7" font-family="Georgia, serif" text-anchor="middle" font-weight="600">VI</text>
      <text x="29" y="84" fill="${accent}" font-size="7" font-family="Georgia, serif" text-anchor="middle" font-weight="600">IX</text>
      
      <line x1="75" y1="52" x2="73" y2="55" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
      <line x1="86" y1="63" x2="83" y2="65" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
      <line x1="86" y1="99" x2="83" y2="97" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
      <line x1="75" y1="110" x2="73" y2="107" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
      <line x1="45" y1="110" x2="47" y2="107" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
      <line x1="34" y1="99" x2="37" y2="97" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
      <line x1="34" y1="63" x2="37" y2="65" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
      <line x1="45" y1="52" x2="47" y2="55" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
    `;

    handsHtml = `
      <polygon points="60,82 58.5,74 58.5,60 60,56 61.5,60 61.5,74" fill="white" stroke="${accent}" stroke-width="0.5"/>
      <polygon points="60,82 61.5,80.5 70,72.5 73,70 71.5,68.5 63,76.5" fill="white" stroke="${accent}" stroke-width="0.5"/>
      <line x1="60" y1="82" x2="50" y2="100" stroke="${accent}" stroke-width="1.2" stroke-linecap="round"/>
    `;
  }

  // Draw final layout
  return `<svg viewBox="0 0 120 165" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;max-height:220px">
    ${strap}
    ${crownHtml}
    ${caseHtml}
    ${dialHtml}
    ${handsHtml}
    <circle cx="60" cy="82" r="3.5" fill="${accent}"/>
    <circle cx="60" cy="82" r="1.5" fill="white"/>
    <text x="60" y="93" text-anchor="middle" fill="${accent}" font-size="4.5" font-family="Georgia,serif" font-weight="bold" opacity="0.5">${brand.toUpperCase()}</text>
  </svg>`;
}

// ── Stars ──
function starsHTML(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const filled = i <= Math.floor(rating);
    const half   = !filled && i - 0.5 <= rating;
    html += `<span style="color:${filled || half ? '#d4af37' : '#333'}">${filled ? '★' : half ? '⯨' : '☆'}</span>`;
  }
  return `<span class="stars">${html}</span>`;
}

// ── Price Format ──
function fmtPrice(p) { return '$' + p.toLocaleString('en-US'); }

// ── Toast ──
function showToast(msg, type = 'success') {
  const existing = document.getElementById('toast-msg');
  if (existing) existing.remove();
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const t = document.createElement('div');
  t.id = 'toast-msg';
  t.className = `toast ${type}`;
  t.innerHTML = `<span style="color:${type==='success'?'#10b981':type==='error'?'#ef4444':'#d4af37'};font-size:18px">${icons[type]||'✓'}</span><span>${msg}</span>`;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transform='translateY(20px)'; t.style.transition='all 0.4s'; setTimeout(()=>t.remove(),400); }, 3000);
}

// ── Debounce ──
function debounce(fn, delay) {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// ── Scroll Reveal ──
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ── Cart Count Badge ──
async function updateCartBadge() {
  try {
    const d = await api.getCart();
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
      b.textContent = d.count;
      b.style.display = d.count > 0 ? 'flex' : 'none';
    });
    cartCache.set(d.count);
  } catch(e) {
    const c = cartCache.get();
    document.querySelectorAll('.cart-badge').forEach(b => { b.textContent = c; b.style.display = c > 0 ? 'flex' : 'none'; });
  }
}

// ── Nav Scroll Effect ──
function initNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(7,7,7,0.97)';
      nav.style.borderBottomColor = '#1f1f1f';
    } else {
      nav.style.background = 'rgba(7,7,7,0.8)';
      nav.style.borderBottomColor = '#111';
    }
  }, { passive: true });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
}

// ── Search Suggestions ──
function initSearch() {
  const input = document.getElementById('search-input');
  const dropdown = document.getElementById('search-dropdown');
  if (!input || !dropdown) return;

  const fetch_suggestions = debounce(async (q) => {
    if (q.length < 2) { dropdown.classList.add('hidden'); return; }
    try {
      const { suggestions } = await api.getSuggestions(q);
      if (!suggestions.length) { dropdown.classList.add('hidden'); return; }
      dropdown.innerHTML = suggestions.map(s => `
        <a href="product.html?id=${s.id}" class="flex items-center justify-between px-4 py-3 hover:bg-[#1a1a1a] transition-colors border-b border-[#1f1f1f] last:border-none">
          <div>
            <div class="text-white text-sm font-medium">${s.name}</div>
            <div class="text-gray-500 text-xs">${s.brand}</div>
          </div>
          <div class="text-yellow-600 text-sm font-bold">${fmtPrice(s.price)}</div>
        </a>`).join('');
      dropdown.classList.remove('hidden');
    } catch(e) { dropdown.classList.add('hidden'); }
  }, 300);

  input.addEventListener('input', e => fetch_suggestions(e.target.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && input.value.trim()) { window.location.href = `collections.html?search=${encodeURIComponent(input.value.trim())}`; }});
  document.addEventListener('click', e => { if (!input.contains(e.target) && !dropdown.contains(e.target)) dropdown.classList.add('hidden'); });
}

// ── Active Nav Link ──
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href && page.includes(href.replace('.html',''))) a.classList.add('active');
  });
}

// ── Wishlist Count Badge ──
function updateWishlistBadge() {
  const count = wishlist.get().length;
  document.querySelectorAll('.wishlist-badge').forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ── ON DOM READY ──
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initSearch();
  initReveal();
  setActiveNav();
  updateCartBadge();
  updateWishlistBadge();
});

// ── Watch Image or SVG Helper ──
function watchImageOrSVG(w, widthStyle = '140px', heightStyle = '185px', extraStyle = '') {
  if (w.image) {
    return `<img src="${w.image}" alt="${w.brand} ${w.name}" class="object-cover w-full h-full rounded-xl" style="${extraStyle}">`;
  }
  return `<div style="width:${widthStyle};height:${heightStyle};margin:auto;${extraStyle}">${watchSVG(w.brand, w.dialColor, '#d4af37', w.category)}</div>`;
}

window.watchSVG = watchSVG;
window.watchImageOrSVG = watchImageOrSVG;
window.starsHTML = starsHTML;
window.fmtPrice = fmtPrice;
window.showToast = showToast;
window.debounce = debounce;
window.updateCartBadge = updateCartBadge;
window.updateWishlistBadge = updateWishlistBadge;
