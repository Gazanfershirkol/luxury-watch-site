/* ============================================================
   AUREX WATCHES — app.js
   Complete frontend logic: data, cart, pages, interactions
   ============================================================ */

'use strict';

/* ---- PRODUCT DATABASE ---- */
// To use your own images: replace the `images` array URLs with your image paths.
const PRODUCTS = [
  {
    id: 1, name: 'Heritage Tourbillon I', collection: 'heritage',
    price: 28500, badge: 'Iconic',
    desc: 'Our flagship complication. A hand-wound tourbillon with 72-hour power reserve, set in an 18K rose-gold case with a hand-guilloché dial.',
    images: [
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Manual Tourbillon', Case:'18K Rose Gold 42mm', 'Water Resistance':'50m', Crystal:'Sapphire, AR-coated', 'Power Reserve':'72 hours', Warranty:'Lifetime' },
    movement:'manual', material:'gold', featured:true, isNew:false
  },
  {
    id: 2, name: 'Midnight Calibre 8', collection: 'heritage',
    price: 14200, badge: 'Bestseller',
    desc: 'A symphony of movement: the open-worked midnight-blue dial reveals our in-house AX-8 automatic calibre, visible through every passing second.',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Automatic AX-8', Case:'Stainless Steel 40mm', 'Water Resistance':'100m', Crystal:'Sapphire', 'Power Reserve':'48 hours', Warranty:'Lifetime' },
    movement:'automatic', material:'steel', featured:true, isNew:false
  },
  {
    id: 3, name: 'Royal Moonphase', collection: 'heritage',
    price: 19800, badge: 'Limited',
    desc: 'A poetic interpretation of celestial mechanics. The moonphase display is accurate to one day in 122 years, set against a meteor stone dial.',
    images: [
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Automatic AX-12', Case:'18K White Gold 39mm', 'Water Resistance':'30m', Crystal:'Sapphire', 'Power Reserve':'60 hours', Warranty:'Lifetime' },
    movement:'automatic', material:'gold', featured:true, isNew:false
  },
  {
    id: 4, name: 'Veloce Chronograph', collection: 'sport',
    price: 8900, badge: 'New',
    desc: 'Born on the track, perfected for the wrist. The Veloce packs a column-wheel chronograph with 1/4-second precision into a 44mm titanium case.',
    images: [
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Automatic Chronograph', Case:'Titanium 44mm', 'Water Resistance':'200m', Crystal:'Sapphire, domed', 'Power Reserve':'56 hours', Warranty:'Lifetime' },
    movement:'automatic', material:'titanium', featured:true, isNew:true
  },
  {
    id: 5, name: 'Aqua Diver 300', collection: 'sport',
    price: 6400, badge: 'New',
    desc: 'Engineered for the deep. Unidirectional ceramic bezel, helium escape valve, and luminescent hands readable at 300 metres depth.',
    images: [
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Automatic', Case:'PVD Steel 42mm', 'Water Resistance':'300m', Crystal:'Sapphire, flat', 'Power Reserve':'48 hours', Warranty:'Lifetime' },
    movement:'automatic', material:'ceramic', featured:false, isNew:true
  },
  {
    id: 6, name: 'Aero GMT', collection: 'sport',
    price: 7600, badge: null,
    desc: 'Two time zones at a glance. The Aero GMT features an independently adjustable 24-hour hand and a colour-coded day/night bezel in lightweight titanium.',
    images: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Automatic GMT', Case:'Titanium 41mm', 'Water Resistance':'150m', Crystal:'Sapphire', 'Power Reserve':'52 hours', Warranty:'Lifetime' },
    movement:'automatic', material:'titanium', featured:false, isNew:false
  },
  {
    id: 7, name: 'Élance Slim', collection: 'dress',
    price: 5200, badge: null,
    desc: 'At just 6.4mm thin, the Élance Slim is the definitive dress watch. Ultra-thin automatic movement and a lacquered silver dial with applied hour markers.',
    images: [
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Automatic Ultra-thin', Case:'18K Gold 38mm', 'Water Resistance':'30m', Crystal:'Sapphire, AR-coated', 'Power Reserve':'40 hours', Warranty:'Lifetime' },
    movement:'automatic', material:'gold', featured:true, isNew:false
  },
  {
    id: 8, name: 'Classique Date', collection: 'dress',
    price: 3800, badge: null,
    desc: 'Timeless dress watch with a sunburst white dial, date display, and premium Italian leather strap. The perfect companion for every formal occasion.',
    images: [
      'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Swiss Quartz', Case:'Stainless Steel 37mm', 'Water Resistance':'50m', Crystal:'Sapphire', 'Power Reserve':'Quartz', Warranty:'5 Years' },
    movement:'quartz', material:'steel', featured:false, isNew:false
  },
  {
    id: 9, name: 'Grand Complication I', collection: 'complication',
    price: 48000, badge: 'Rare',
    desc: 'The pinnacle of AUREX watchmaking. Perpetual calendar, minute repeater, and split-seconds chronograph in a single in-house movement with 800 parts.',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Manual Grand Complication', Case:'Platinum 42mm', 'Water Resistance':'30m', Crystal:'Sapphire, domed', 'Power Reserve':'50 hours', Warranty:'Lifetime' },
    movement:'manual', material:'gold', featured:false, isNew:false
  },
  {
    id: 10, name: 'Noir Edition I', collection: 'limited',
    price: 22000, badge: 'Limited — 50pcs',
    desc: 'Fifty pieces only. All-black DLC case, black-lacquered skeleton dial, and manual winding movement with solid gold bridges.',
    images: [
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=700&q=80&fit=crop',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Manual Skeleton', Case:'DLC Steel 41mm', 'Water Resistance':'50m', Crystal:'Sapphire', 'Power Reserve':'68 hours', Warranty:'Lifetime' },
    movement:'manual', material:'ceramic', featured:true, isNew:false
  },
  {
    id: 11, name: 'Soleil Rose', collection: 'limited',
    price: 31000, badge: 'Limited — 25pcs',
    desc: 'Inspired by sunrise over the Alps. A one-of-twenty-five rose gold piece with a gradient enamel dial fired seven times by hand.',
    images: [
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Automatic AX-8', Case:'18K Rose Gold 40mm', 'Water Resistance':'50m', Crystal:'Sapphire', 'Power Reserve':'48 hours', Warranty:'Lifetime' },
    movement:'automatic', material:'gold', featured:false, isNew:false
  },
  {
    id: 12, name: 'Classique Manual', collection: 'dress',
    price: 4400, badge: null,
    desc: 'Manual-winding elegance at its purest. A sector dial with a small seconds subdial and hand-polished stainless case make this a collector\'s joy.',
    images: [
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=700&q=80&fit=crop'
    ],
    specs: { Movement:'Manual Winding', Case:'Stainless Steel 36mm', 'Water Resistance':'30m', Crystal:'Sapphire mineral', 'Power Reserve':'45 hours', Warranty:'5 Years' },
    movement:'manual', material:'steel', featured:false, isNew:true
  }
];

const COLLECTIONS_DATA = [
  { id:'heritage', name:'Heritage', label:'Classic Mastery', count:3,
    image:'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&q=80&fit=crop' },
  { id:'sport', name:'Sport Precision', label:'Engineering Extreme', count:3,
    image:'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=700&q=80&fit=crop' },
  { id:'dress', name:'Dress Series', label:'Understated Elegance', count:3,
    image:'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=700&q=80&fit=crop' },
  { id:'limited', name:'Limited Edition', label:'Rare & Extraordinary', count:2,
    image:'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700&q=80&fit=crop' }
];

const PROMO_CODES = { 'AUREX10':'10', 'LUXURY15':'15', 'FIRST20':'20' };
const TAX_RATE = 0.08;

/* ---- CART ENGINE ---- */
const Cart = {
  get() {
    try { return JSON.parse(localStorage.getItem('aurex_cart') || '[]'); }
    catch { return []; }
  },
  save(items) { localStorage.setItem('aurex_cart', JSON.stringify(items)); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },

  add(productId, qty = 1) {
    const items = this.get();
    const idx = items.findIndex(i => i.id === productId);
    if (idx > -1) items[idx].qty = Math.min(items[idx].qty + qty, 10);
    else items.push({ id: productId, qty });
    this.save(items);
    updateCartBadge();
    showToast(`Added to cart — ${PRODUCTS.find(p=>p.id===productId)?.name}`, 'success');
  },

  remove(productId) {
    this.save(this.get().filter(i => i.id !== productId));
    updateCartBadge();
  },

  updateQty(productId, qty) {
    if (qty < 1) { this.remove(productId); return; }
    const items = this.get();
    const idx = items.findIndex(i => i.id === productId);
    if (idx > -1) { items[idx].qty = Math.min(qty, 10); this.save(items); }
  },

  clear() { localStorage.removeItem('aurex_cart'); updateCartBadge(); },

  getSubtotal() {
    return this.get().reduce((sum, item) => {
      const p = PRODUCTS.find(p => p.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }
};

/* ---- HELPERS ---- */
function fmt(n) { return '$' + n.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2}); }

function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'toast show' + (type ? ' ' + type : '');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.className = 'toast'; }, 3200);
}

function updateCartBadge() {
  const count = Cart.count();
  document.querySelectorAll('#cartCount, #mobileCartCount').forEach(el => {
    el.textContent = count;
    if (el.id === 'cartCount') el.classList.toggle('visible', count > 0);
  });
}

function buildProductCard(product, cardWidth = 280) {
  const img = product.images[0];
  const badgeHtml = product.badge
    ? `<div class="card-badge${product.isNew ? ' new' : ''}">${product.badge}</div>` : '';
  return `
    <article class="product-card" role="listitem" data-id="${product.id}" style="width:${cardWidth}px" tabindex="0" aria-label="${product.name}, ${fmt(product.price)}">
      <div class="card-image-wrap">
        <img src="${img}" alt="${product.name}" loading="lazy" />
        ${badgeHtml}
        <button class="card-quick-view" data-id="${product.id}" aria-label="Quick view ${product.name}">Quick View</button>
      </div>
      <div class="card-body">
        <div class="card-collection">${product.collection.charAt(0).toUpperCase()+product.collection.slice(1)}</div>
        <h3 class="card-name">${product.name}</h3>
        <p class="card-desc">${product.desc}</p>
        <div class="card-footer">
          <span class="card-price">${fmt(product.price)}</span>
          <button class="card-add" data-id="${product.id}" aria-label="Add ${product.name} to cart" title="Add to cart">+</button>
        </div>
      </div>
    </article>`;
}

/* ---- MODAL ---- */
let currentModalProduct = null, modalQty = 1;

function openModal(product) {
  currentModalProduct = product; modalQty = 1;
  const m = document.getElementById('productModal');
  if (!m) return;

  document.getElementById('modalProductName').textContent = product.name;
  document.getElementById('modalCollection').textContent = product.collection.charAt(0).toUpperCase() + product.collection.slice(1) + ' Collection';
  document.getElementById('modalPrice').textContent = fmt(product.price);
  document.getElementById('modalDescription').textContent = product.desc;
  document.getElementById('modalBadge').textContent = product.badge || '';
  document.getElementById('modalBadge').style.display = product.badge ? 'inline-block' : 'none';
  document.getElementById('modalImage').src = product.images[0];
  document.getElementById('modalImage').alt = product.name;
  document.getElementById('qtyValue').textContent = '1';

  const specs = document.getElementById('modalSpecs');
  specs.innerHTML = Object.entries(product.specs).map(([k,v]) =>
    `<div class="spec-item"><span class="spec-label">${k}</span><span class="spec-value">${v}</span></div>`).join('');

  const thumbs = document.getElementById('modalThumbnails');
  thumbs.innerHTML = product.images.map((src,i) =>
    `<div class="modal-thumb${i===0?' active':''}" data-src="${src}"><img src="${src}" alt="View ${i+1}" loading="lazy"></div>`).join('');

  thumbs.querySelectorAll('.modal-thumb').forEach(th => {
    th.addEventListener('click', () => {
      document.getElementById('modalImage').src = th.dataset.src;
      thumbs.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
      th.classList.add('active');
    });
  });

  m.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  m.focus?.();
}

function closeModal() {
  const m = document.getElementById('productModal');
  if (m) { m.setAttribute('hidden',''); document.body.style.overflow = ''; }
  currentModalProduct = null;
}

function initModal() {
  const m = document.getElementById('productModal');
  if (!m) return;
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  m.addEventListener('click', e => { if (e.target === m) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.getElementById('qtyMinus')?.addEventListener('click', () => {
    if (modalQty > 1) { modalQty--; document.getElementById('qtyValue').textContent = modalQty; }
  });
  document.getElementById('qtyPlus')?.addEventListener('click', () => {
    if (modalQty < 10) { modalQty++; document.getElementById('qtyValue').textContent = modalQty; }
  });
  document.getElementById('modalAddToCart')?.addEventListener('click', () => {
    if (currentModalProduct) { Cart.add(currentModalProduct.id, modalQty); closeModal(); }
  });
}

/* ---- GLOBAL NAV INIT ---- */
function initNav() {
  const header = document.getElementById('siteHeader');
  const notifBar = document.getElementById('notificationBar');

  // Scroll-based header style
  if (header && !header.classList.contains('scrolled')) {
    const onScroll = () => {
      const scrolled = window.scrollY > 60;
      header.classList.toggle('scrolled', scrolled);
      if (scrolled && notifBar) {
        notifBar.style.display = 'none';
        header.style.top = '0';
      } else if (notifBar && !notifBar.classList.contains('hidden')) {
        notifBar.style.display = '';
        header.style.top = '';
      }
    };
    window.addEventListener('scroll', onScroll, {passive:true});
  }

  // Notification bar close
  document.getElementById('notifClose')?.addEventListener('click', () => {
    const bar = document.getElementById('notificationBar');
    if (bar) { bar.style.display = 'none'; bar.classList.add('hidden'); if (header) header.style.top = '0'; }
  });

  // Hamburger / mobile menu
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  ham?.addEventListener('click', () => {
    const open = mob?.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', String(open));
    mob?.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mob?.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mob.classList.remove('open');
      ham?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Search overlay
  const overlay = document.getElementById('searchOverlay');
  document.getElementById('searchToggle')?.addEventListener('click', () => {
    overlay?.classList.add('open');
    document.getElementById('searchInput')?.focus();
  });
  document.getElementById('searchClose')?.addEventListener('click', () => overlay?.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') overlay?.classList.remove('open'); });

  // Search submit (redirect to watches page)
  document.getElementById('searchInput')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) window.location.href = `watches.html?search=${encodeURIComponent(q)}`;
    }
  });

  updateCartBadge();
}

/* ====================================================
   HOME PAGE
   ==================================================== */
function initHomePage() {
  // Hero particles
  const container = document.getElementById('heroParticles');
  if (container) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--dur:${4+Math.random()*6}s;--delay:${Math.random()*4}s`;
      container.appendChild(p);
    }
  }
  document.querySelector('.hero')?.classList.add('loaded');

  // Carousel
  const featured = PRODUCTS.filter(p => p.featured);
  const track = document.getElementById('carouselTrack');
  if (track) {
    track.innerHTML = featured.map(p => buildProductCard(p, 300)).join('');
    bindProductCardEvents(track);
  }

  // Carousel navigation
  let carouselIndex = 0;
  const itemW = 324; // card + gap
  const visibleCount = () => Math.floor((document.querySelector('.carousel-track-container')?.offsetWidth || 900) / itemW);

  function updateCarousel(idx) {
    carouselIndex = Math.max(0, Math.min(idx, featured.length - visibleCount()));
    if (track) track.style.transform = `translateX(-${carouselIndex * itemW}px)`;
    updateDots();
  }

  function updateDots() {
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((d,i) => d.classList.toggle('active', i === carouselIndex));
  }

  document.getElementById('carouselPrev')?.addEventListener('click', () => updateCarousel(carouselIndex - 1));
  document.getElementById('carouselNext')?.addEventListener('click', () => updateCarousel(carouselIndex + 1));

  const dotsContainer = document.getElementById('carouselDots');
  if (dotsContainer) {
    featured.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'carousel-dot' + (i===0?' active':'');
      d.setAttribute('role','tab');
      d.setAttribute('aria-label', `Go to watch ${i+1}`);
      d.addEventListener('click', () => updateCarousel(i));
      dotsContainer.appendChild(d);
    });
  }

  // Auto-advance carousel
  let autoTimer = setInterval(() => updateCarousel((carouselIndex + 1) % (featured.length - visibleCount() + 1)), 5000);
  track?.parentElement?.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track?.parentElement?.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => updateCarousel((carouselIndex + 1) % (featured.length - visibleCount() + 1)), 5000);
  });

  // Collections grid
  const grid = document.getElementById('collectionsGrid');
  if (grid) {
    grid.innerHTML = COLLECTIONS_DATA.map(c => `
      <a href="watches.html?filter=${c.id}" class="collection-card" aria-label="${c.name} collection">
        <div class="collection-card-img" style="background-image:url('${c.image}')"></div>
        <div class="collection-card-overlay"></div>
        <div class="collection-card-body">
          <div class="collection-card-label">${c.label}</div>
          <div class="collection-card-name">${c.name}</div>
          <div class="collection-card-count">${c.count} Timepieces</div>
        </div>
        <div class="collection-card-arrow" aria-hidden="true">→</div>
      </a>`).join('');
  }

  // Newsletter
  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail')?.value.trim();
    if (!email || !/\S+@\S+\.\S+/.test(email)) { showToast('Please enter a valid email address', 'error'); return; }
    showToast('Welcome to the AUREX Inner Circle!', 'success');
    e.target.reset();
  });

  // Intersection animations
  initScrollAnimations();
}

/* ====================================================
   WATCHES PAGE
   ==================================================== */
function initWatchesPage() {
  let activeFilters = { collections:[], movements:[], materials:[], priceMin:0, priceMax:50000 };
  let searchQuery = '';
  let sortBy = 'featured';
  let viewMode = 'grid';

  // Read URL params
  const params = new URLSearchParams(window.location.search);
  if (params.get('filter')) activeFilters.collections = [params.get('filter')];
  if (params.get('search')) searchQuery = params.get('search').toLowerCase();

  // Update filter checkboxes from URL
  if (activeFilters.collections.length) {
    const cb = document.getElementById('filter' + activeFilters.collections[0].charAt(0).toUpperCase() + activeFilters.collections[0].slice(1));
    if (cb) { cb.checked = true; document.getElementById('filterAll').checked = false; }
  }

  function getFiltered() {
    return PRODUCTS.filter(p => {
      if (activeFilters.collections.length && !activeFilters.collections.includes(p.collection)) return false;
      if (activeFilters.movements.length && !activeFilters.movements.includes(p.movement)) return false;
      if (activeFilters.materials.length && !activeFilters.materials.includes(p.material)) return false;
      if (p.price < activeFilters.priceMin || p.price > activeFilters.priceMax) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery) && !p.collection.toLowerCase().includes(searchQuery)) return false;
      return true;
    }).sort((a,b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'new') return (b.isNew?1:0) - (a.isNew?1:0);
      return (b.featured?1:0) - (a.featured?1:0);
    });
  }

  function renderProducts() {
    const filtered = getFiltered();
    const grid = document.getElementById('productGrid');
    const empty = document.getElementById('emptyState');
    const count = document.getElementById('resultsCount');

    if (!grid) return;
    count && (count.textContent = `${filtered.length} watch${filtered.length!==1?'es':''} found`);

    if (!filtered.length) {
      grid.innerHTML = '';
      empty?.removeAttribute('hidden');
      return;
    }
    empty?.setAttribute('hidden','');
    grid.className = 'product-grid' + (viewMode==='list'?' list-view':'');
    grid.innerHTML = filtered.map(p => buildProductCard(p, viewMode==='list'?'100%':260)).join('');

    // Remove inline style for list view to use grid
    if (viewMode === 'list') grid.querySelectorAll('.product-card').forEach(c => c.style.width='');

    bindProductCardEvents(grid);
    renderActiveFilterTags();

    // Update collection counts
    ['heritage','sport','dress','limited','complication'].forEach(c => {
      const el = document.getElementById('count' + c.charAt(0).toUpperCase() + c.slice(1));
      if (el) el.textContent = PRODUCTS.filter(p=>p.collection===c).length;
    });
    const allEl = document.getElementById('countAll');
    if (allEl) allEl.textContent = PRODUCTS.length;
  }

  function renderActiveFilterTags() {
    const container = document.getElementById('activeFilters');
    if (!container) return;
    const tags = [];
    activeFilters.collections.forEach(c => tags.push({label:c, remove:()=>{activeFilters.collections=activeFilters.collections.filter(x=>x!==c);renderProducts();}}));
    activeFilters.movements.forEach(m => tags.push({label:m, remove:()=>{activeFilters.movements=activeFilters.movements.filter(x=>x!==m);renderProducts();}}));
    activeFilters.materials.forEach(m => tags.push({label:m, remove:()=>{activeFilters.materials=activeFilters.materials.filter(x=>x!==m);renderProducts();}}));
    container.innerHTML = tags.map((t,i) =>
      `<div class="filter-tag">${t.label}<button class="filter-tag-remove" data-idx="${i}" aria-label="Remove ${t.label} filter">×</button></div>`).join('');
    container.querySelectorAll('.filter-tag-remove').forEach(btn => {
      btn.addEventListener('click', () => tags[parseInt(btn.dataset.idx)]?.remove());
    });
  }

  // Filter checkboxes
  document.querySelectorAll('input[name="collection"]').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.value === 'all') {
        activeFilters.collections = [];
        document.querySelectorAll('input[name="collection"]').forEach(c => { if(c.value!=='all') c.checked=false; });
      } else {
        document.getElementById('filterAll').checked = false;
        if (cb.checked) activeFilters.collections.push(cb.value);
        else activeFilters.collections = activeFilters.collections.filter(c => c !== cb.value);
      }
      renderProducts();
    });
  });
  document.querySelectorAll('input[name="movement"]').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.checked) activeFilters.movements.push(cb.value);
      else activeFilters.movements = activeFilters.movements.filter(m => m !== cb.value);
      renderProducts();
    });
  });
  document.querySelectorAll('input[name="material"]').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.checked) activeFilters.materials.push(cb.value);
      else activeFilters.materials = activeFilters.materials.filter(m => m !== cb.value);
      renderProducts();
    });
  });

  // Price range
  const priceMin = document.getElementById('priceRangeMin');
  const priceMax = document.getElementById('priceRangeMax');
  const updatePrice = () => {
    activeFilters.priceMin = parseInt(priceMin.value);
    activeFilters.priceMax = parseInt(priceMax.value);
    document.getElementById('priceMin').textContent = fmt(activeFilters.priceMin).replace('.00','');
    document.getElementById('priceMax').textContent = activeFilters.priceMax >= 50000 ? '$50,000+' : fmt(activeFilters.priceMax).replace('.00','');
    renderProducts();
  };
  priceMin?.addEventListener('input', updatePrice);
  priceMax?.addEventListener('input', updatePrice);

  // Sort
  document.getElementById('sortSelect')?.addEventListener('change', e => { sortBy = e.target.value; renderProducts(); });

  // View toggle
  document.getElementById('gridViewBtn')?.addEventListener('click', () => {
    viewMode = 'grid';
    document.getElementById('gridViewBtn').classList.add('active'); document.getElementById('gridViewBtn').setAttribute('aria-pressed','true');
    document.getElementById('listViewBtn').classList.remove('active'); document.getElementById('listViewBtn').setAttribute('aria-pressed','false');
    renderProducts();
  });
  document.getElementById('listViewBtn')?.addEventListener('click', () => {
    viewMode = 'list';
    document.getElementById('listViewBtn').classList.add('active'); document.getElementById('listViewBtn').setAttribute('aria-pressed','true');
    document.getElementById('gridViewBtn').classList.remove('active'); document.getElementById('gridViewBtn').setAttribute('aria-pressed','false');
    renderProducts();
  });

  // Clear filters
  const clearAll = () => {
    activeFilters = {collections:[],movements:[],materials:[],priceMin:0,priceMax:50000};
    document.querySelectorAll('.filters-sidebar input[type="checkbox"]').forEach(c => c.checked = c.id === 'filterAll');
    if(priceMin){priceMin.value=0;priceMax.value=50000;updatePrice();}
    renderProducts();
  };
  document.getElementById('filtersClear')?.addEventListener('click', clearAll);
  document.getElementById('emptyClear')?.addEventListener('click', clearAll);

  // Mobile filter toggle
  const sidebar = document.getElementById('filtersSidebar');
  document.getElementById('mobileFilterToggle')?.addEventListener('click', () => sidebar?.classList.toggle('open'));
  document.getElementById('mobileFilterApply')?.addEventListener('click', () => sidebar?.classList.remove('open'));

  renderProducts();
}

/* ====================================================
   CART PAGE
   ==================================================== */
function initCartPage() {
  let promoDiscount = 0;

  function getShipping(subtotal) { return subtotal >= 500 ? 0 : 35; }

  function renderCart() {
    const items = Cart.get();
    const list = document.getElementById('cartItemsList');
    const layout = document.getElementById('cartLayout');
    const emptyEl = document.getElementById('emptyCart');
    const alsoLike = document.getElementById('alsoLike');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (!items.length) {
      layout?.setAttribute('hidden','');
      emptyEl?.removeAttribute('hidden');
      alsoLike?.removeAttribute('hidden');
      renderAlsoLike([]);
      return;
    }

    layout?.removeAttribute('hidden');
    emptyEl?.setAttribute('hidden','');
    alsoLike?.removeAttribute('hidden');

    if (list) {
      list.innerHTML = items.map(item => {
        const p = PRODUCTS.find(p => p.id === item.id);
        if (!p) return '';
        const lineTotal = p.price * item.qty;
        return `
          <div class="cart-item" role="listitem" data-id="${p.id}">
            <div class="cart-item-product">
              <div class="cart-item-img"><img src="${p.images[0]}" alt="${p.name}" loading="lazy"></div>
              <div>
                <div class="cart-item-name">${p.name}</div>
                <div class="cart-item-meta">${p.collection.charAt(0).toUpperCase()+p.collection.slice(1)} · ${p.specs.Case}</div>
              </div>
            </div>
            <div class="cart-item-price">${fmt(p.price)}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" data-action="minus" data-id="${p.id}" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn" data-action="plus" data-id="${p.id}" aria-label="Increase quantity">+</button>
            </div>
            <div class="cart-item-total">${fmt(lineTotal)}</div>
            <button class="cart-item-remove" data-id="${p.id}" aria-label="Remove ${p.name} from cart">✕</button>
          </div>`;
      }).join('');

      list.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          const cur = Cart.get().find(i=>i.id===id)?.qty||0;
          Cart.updateQty(id, btn.dataset.action==='plus' ? cur+1 : cur-1);
          renderCart();
        });
      });
      list.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => { Cart.remove(parseInt(btn.dataset.id)); renderCart(); });
      });
    }

    updateSummary();
    renderAlsoLike(items.map(i=>i.id));
    if (checkoutBtn) checkoutBtn.href = items.length ? 'checkout.html' : '#';
  }

  function updateSummary() {
    const sub = Cart.getSubtotal();
    const ship = getShipping(sub);
    const discountedSub = sub * (1 - promoDiscount/100);
    const tax = discountedSub * TAX_RATE;
    const total = discountedSub + ship + tax;

    const set = (id, val) => { const el=document.getElementById(id); if(el) el.textContent=val; };
    set('summarySubtotal', fmt(sub));
    set('summaryShipping', ship===0 ? 'Free' : fmt(ship));
    set('summaryTax', fmt(tax));
    set('summaryTotal', fmt(total));
    const shipEl = document.getElementById('summaryShipping');
    if (shipEl) shipEl.className = ship===0? 'gold-text' : '';
  }

  function renderAlsoLike(excludeIds) {
    const grid = document.getElementById('alsoLikeGrid');
    if (!grid) return;
    const suggestions = PRODUCTS.filter(p=>!excludeIds.includes(p.id)).slice(0,4);
    grid.innerHTML = suggestions.map(p => buildProductCard(p, 260)).join('');
    bindProductCardEvents(grid);
  }

  // Promo
  document.getElementById('promoApply')?.addEventListener('click', () => {
    const code = document.getElementById('promoInput')?.value.trim().toUpperCase();
    const hint = document.getElementById('promoMessage');
    if (PROMO_CODES[code]) {
      promoDiscount = parseInt(PROMO_CODES[code]);
      if (hint) { hint.textContent = `✓ ${promoDiscount}% discount applied!`; hint.className='promo-hint success'; }
      updateSummary();
    } else {
      if (hint) { hint.textContent = 'Invalid promo code.'; hint.className='promo-hint error'; }
    }
  });

  renderCart();
}

/* ====================================================
   CHECKOUT PAGE
   ==================================================== */
function initCheckoutPage() {
  let step = 1;
  let shippingData = {};
  let paymentMethod = 'card';
  let shippingCost = 0;
  let promoDiscount = 0;

  // Populate order summary
  function populateSummary() {
    const items = Cart.get();
    const summaryEl = document.getElementById('checkoutSummaryItems');
    if (summaryEl) {
      summaryEl.innerHTML = items.map(item => {
        const p = PRODUCTS.find(p=>p.id===item.id);
        if (!p) return '';
        return `<div class="summary-item">
          <div class="summary-item-img"><img src="${p.images[0]}" alt="${p.name}" loading="lazy"></div>
          <div class="summary-item-info">
            <div class="summary-item-name">${p.name}</div>
            <div class="summary-item-detail">Qty: ${item.qty}</div>
          </div>
          <div class="summary-item-price">${fmt(p.price * item.qty)}</div>
        </div>`;
      }).join('');
    }
    updateCheckoutTotals();
  }

  function updateCheckoutTotals() {
    const sub = Cart.getSubtotal();
    const tax = sub * TAX_RATE;
    const cod = paymentMethod === 'cod' ? 25 : 0;
    const total = sub + shippingCost + tax + cod;
    const set = (id,v) => { const el=document.getElementById(id); if(el) el.textContent=v; };
    set('checkoutSubtotal', fmt(sub));
    set('checkoutShipping', shippingCost===0 ? 'Free' : fmt(shippingCost));
    set('checkoutTax', fmt(tax));
    set('checkoutTotal', fmt(total));
    const codLine = document.getElementById('codLine');
    if (codLine) codLine.style.display = cod ? '' : 'none';
  }

  // Go to step
  function goToStep(n) {
    step = n;
    [1,2,3].forEach(i => {
      const panel = document.getElementById(`panel${['Shipping','Payment','Review'][i-1]}`);
      if (panel) panel.classList.toggle('locked', i !== n);
    });
    // Update step indicators
    [1,2,3].forEach(i => {
      const ind = document.getElementById(`step${i}indicator`);
      if (ind) {
        ind.classList.toggle('active', i === n);
        ind.classList.toggle('completed', i < n);
      }
    });
    if (n === 3) buildReview();
    window.scrollTo({top:0,behavior:'smooth'});
  }

  function buildReview() {
    const el = document.getElementById('reviewContent');
    if (!el) return;
    const items = Cart.get();
    const itemsHtml = items.map(item => {
      const p = PRODUCTS.find(p=>p.id===item.id);
      return p ? `<div class="review-row"><span>${p.name} ×${item.qty}</span><strong>${fmt(p.price*item.qty)}</strong></div>` : '';
    }).join('');
    el.innerHTML = `
      <div class="review-section">
        <div class="review-section-title">Shipping To</div>
        <div class="review-row"><span>Name</span><strong>${shippingData.firstName} ${shippingData.lastName}</strong></div>
        <div class="review-row"><span>Address</span><strong>${shippingData.address}, ${shippingData.city} ${shippingData.zip}</strong></div>
        <div class="review-row"><span>Method</span><strong>${shippingData.method}</strong></div>
      </div>
      <div class="review-section">
        <div class="review-section-title">Payment</div>
        <div class="review-row"><span>Method</span><strong>${paymentMethod==='card'?'Credit / Debit Card':paymentMethod==='upi'?'UPI / Digital Wallet':'Cash on Delivery'}</strong></div>
        ${paymentMethod==='card' ? `<div class="review-row"><span>Card</span><strong>•••• •••• •••• ${document.getElementById('cardNumber')?.value.replace(/\s/g,'').slice(-4)||'XXXX'}</strong></div>` : ''}
      </div>
      <div class="review-section">
        <div class="review-section-title">Order Items</div>
        ${itemsHtml}
      </div>`;
  }

  // Validation helpers
  function validate(id, test, msg) {
    const el=document.getElementById(id), err=document.getElementById(id+'Error');
    const ok = el && test(el.value.trim());
    if (el) el.classList.toggle('error', !ok);
    if (err) err.textContent = ok ? '' : msg;
    return ok;
  }

  function validateShipping() {
    const ok = [
      validate('firstName', v=>v.length>0, 'Required'),
      validate('lastName',  v=>v.length>0, 'Required'),
      validate('email',     v=>/\S+@\S+\.\S+/.test(v), 'Valid email required'),
      validate('phone',     v=>v.length>6, 'Required'),
      validate('address',   v=>v.length>3, 'Required'),
      validate('city',      v=>v.length>0, 'Required'),
      validate('zip',       v=>v.length>2, 'Required'),
      validate('country',   v=>v.length>0, 'Please select a country')
    ];
    return ok.every(Boolean);
  }

  function validatePayment() {
    if (paymentMethod === 'card') {
      return [
        validate('cardNumber', v=>v.replace(/\s/g,'').length===16, 'Enter a valid 16-digit card number'),
        validate('cardHolder', v=>v.length>2, 'Required'),
        validate('cardExpiry', v=>/^\d{2}\/\d{2}$/.test(v), 'Use MM/YY format'),
        validate('cardCVV',    v=>v.length>=3, 'Required')
      ].every(Boolean);
    }
    if (paymentMethod === 'upi') {
      return validate('upiId', v=>v.includes('@'), 'Enter a valid UPI ID (e.g. name@upi)');
    }
    return true; // COD
  }

  // Shipping form submit
  document.getElementById('shippingForm')?.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateShipping()) return;
    const method = document.querySelector('input[name="shippingMethod"]:checked')?.value || 'standard';
    shippingCost = method==='express' ? 35 : method==='overnight' ? 120 : 0;
    shippingData = {
      firstName: document.getElementById('firstName').value,
      lastName:  document.getElementById('lastName').value,
      email:     document.getElementById('email').value,
      phone:     document.getElementById('phone').value,
      address:   document.getElementById('address').value,
      city:      document.getElementById('city').value,
      zip:       document.getElementById('zip').value,
      method:    method.charAt(0).toUpperCase() + method.slice(1) + ' Delivery'
    };
    updateCheckoutTotals();
    goToStep(2);
  });

  // Payment method tabs
  document.querySelectorAll('input[name="paymentMethod"]').forEach(r => {
    r.addEventListener('change', () => {
      paymentMethod = r.value;
      document.getElementById('cardPanel').style.display = r.value==='card' ? '' : 'none';
      document.getElementById('upiPanel').style.display  = r.value==='upi'  ? '' : 'none';
      document.getElementById('codPanel').style.display  = r.value==='cod'  ? '' : 'none';
      updateCheckoutTotals();
    });
  });

  // Live card preview
  document.getElementById('cardNumber')?.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g,'').slice(0,16);
    e.target.value = v.replace(/(.{4})/g,'$1 ').trim();
    const disp = v.padEnd(16,'•');
    document.getElementById('cardNumberDisplay').textContent = disp.replace(/(.{4})/g,'$1 ').trim();
  });
  document.getElementById('cardHolder')?.addEventListener('input', e => {
    document.getElementById('cardHolderDisplay').textContent = e.target.value.toUpperCase() || 'YOUR NAME';
  });
  document.getElementById('cardExpiry')?.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g,'');
    if (v.length>2) v = v.slice(0,2)+'/'+v.slice(2,4);
    e.target.value = v;
    document.getElementById('cardExpiryDisplay').textContent = v || 'MM/YY';
  });
  document.getElementById('cardCVV')?.addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g,'').slice(0,4);
  });

  // Payment form submit
  document.getElementById('paymentForm')?.addEventListener('submit', e => {
    e.preventDefault();
    if (!validatePayment()) return;
    goToStep(3);
  });

  // Back buttons
  document.getElementById('backToShipping')?.addEventListener('click', () => goToStep(1));
  document.getElementById('backToPayment')?.addEventListener('click', () => goToStep(2));

  // Place order
  document.getElementById('placeOrderBtn')?.addEventListener('click', () => {
    const termsEl = document.getElementById('termsAgree');
    const termsErr = document.getElementById('termsError');
    if (!termsEl?.checked) { if (termsErr) termsErr.textContent='Please agree to the terms'; return; }
    if (termsErr) termsErr.textContent = '';

    // Simulate placing order
    const layout = document.getElementById('checkoutLayout');
    const success = document.getElementById('successScreen');
    if (layout) layout.setAttribute('hidden','');
    if (success) success.removeAttribute('hidden');

    // Fill success screen
    const orderNum = '#AX-' + Math.floor(100000 + Math.random()*899999);
    const delivEl = document.getElementById('successDelivery');
    const delivery = shippingData.method?.includes('Overnight') ? '1 Business Day' :
                     shippingData.method?.includes('Express') ? '2–3 Business Days' : '5–7 Business Days';
    document.getElementById('successOrderNum').textContent = orderNum;
    if (delivEl) delivEl.textContent = delivery;
    document.getElementById('successEmail').textContent = shippingData.email || '—';

    const items = Cart.get();
    const succItems = document.getElementById('successItems');
    if (succItems) {
      succItems.innerHTML = `<div class="review-section" style="text-align:left;background:var(--dark2);border:1px solid rgba(201,168,76,.15);border-radius:12px;padding:20px;margin-bottom:24px">
        <div class="review-section-title" style="color:var(--gold);font-size:.7rem;letter-spacing:.15em;text-transform:uppercase;margin-bottom:12px">Your Order</div>
        ${items.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return p?`<div class="review-row" style="display:flex;justify-content:space-between;font-size:.85rem;margin-bottom:6px;color:var(--grey)"><span>${p.name} ×${i.qty}</span><strong style="color:var(--white)">${fmt(p.price*i.qty)}</strong></div>`:''}).join('')}
      </div>`;
    }

    Cart.clear();
    window.scrollTo({top:0,behavior:'smooth'});
  });

  // Shipping method changes update cost
  document.querySelectorAll('input[name="shippingMethod"]').forEach(r => {
    r.addEventListener('change', () => {
      shippingCost = r.value==='express' ? 35 : r.value==='overnight' ? 120 : 0;
      updateCheckoutTotals();
    });
  });

  populateSummary();
}

/* ---- BIND PRODUCT CARD EVENTS ---- */
function bindProductCardEvents(container) {
  container.querySelectorAll('.product-card').forEach(card => {
    const id = parseInt(card.dataset.id);
    card.addEventListener('click', e => {
      if (e.target.classList.contains('card-add') || e.target.closest('.card-add')) return;
      const p = PRODUCTS.find(p=>p.id===id);
      if (p) openModal(p);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const p = PRODUCTS.find(p=>p.id===id);
        if (p) openModal(p);
      }
    });
  });
  container.querySelectorAll('.card-add').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); Cart.add(parseInt(btn.dataset.id)); });
  });
  container.querySelectorAll('.card-quick-view').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const p = PRODUCTS.find(p=>p.id===parseInt(btn.dataset.id));
      if (p) openModal(p);
    });
  });
}

/* ---- SCROLL ANIMATIONS ---- */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; } });
  }, {threshold:0.1,rootMargin:'0px 0px -60px 0px'});

  document.querySelectorAll('.section-header,.story-content,.testimonial-card,.collection-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    obs.observe(el);
  });
}

/* ---- BOOT ---- */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initModal();

  const body = document.body;
  if (body.classList.contains('page-home'))     initHomePage();
  if (body.classList.contains('page-watches'))  initWatchesPage();
  if (body.classList.contains('page-cart'))     initCartPage();
  if (body.classList.contains('page-checkout')) initCheckoutPage();

  // If watches or cart page — no hero loaded class
  if (!body.classList.contains('page-home')) updateCartBadge();
});
