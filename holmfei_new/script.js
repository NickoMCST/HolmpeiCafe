// ─────────────────────────────────────────
//  HOLMFEI CAFÉ — JavaScript
//  Canada (Toronto) · Currency: CAD ($)
// ─────────────────────────────────────────

const LOGO_SRC       = "483351728_2997914380374165_3700486748158127643_n.jpg";
const ADMIN_PASSWORD = 'holmfei2025';

// ── MENU DATA (CAD pricing) ──
const menuData = {
  coffee: [
    { name: 'Signature Latte',    desc: 'Our house blend with velvety micro-foam and a hint of vanilla',  price: '$7.50',  id: 'c1', emoji: '☕' },
    { name: 'Holmfei Cold Brew',  desc: 'Steeped 18 hours, served over hand-carved ice',                  price: '$8.25',  id: 'c2', emoji: '🧊' },
    { name: 'Cortado',            desc: 'Equal parts espresso and warm oat milk',                         price: '$6.75',  id: 'c3', emoji: '☕' },
    { name: 'Matcha Mist',        desc: 'Ceremonial grade matcha, light coconut milk',                    price: '$7.25',  id: 'c4', emoji: '🍵' },
    { name: 'Seasonal Blend',     desc: "Ask your server for today's rotating single origin",             price: '$7.75',  id: 'c5', emoji: '🫘' },
    { name: 'Sparkling Tea',      desc: 'House-brewed jasmine with sparkling water and citrus',           price: '$6.50',  id: 'c6', emoji: '🫧' },
  ],
  food: [
    { name: 'Avocado Toast',   desc: 'Sourdough, whipped ricotta, microgreens, sea salt flakes',  price: '$14.00', id: 'f1', emoji: '🥑' },
    { name: 'Shakshuka',       desc: 'Spiced tomato, two eggs, feta, served with warm pita',      price: '$16.50', id: 'f2', emoji: '🍳' },
    { name: 'Grain Bowl',      desc: 'Farro, roasted roots, tahini dressing, soft egg',           price: '$15.75', id: 'f3', emoji: '🥗' },
    { name: 'Grilled Cheese',  desc: 'Aged cheddar, brioche, caramelised onion jam',              price: '$13.50', id: 'f4', emoji: '🧀' },
  ],
  pastries: [
    { name: 'Kouign-Amann',     desc: 'Caramelised Breton pastry, crisp and buttery',   price: '$5.50',  id: 'p1', emoji: '🥐' },
    { name: 'Cardamom Roll',    desc: 'Slow-risen dough, brown butter glaze',           price: '$5.75',  id: 'p2', emoji: '🌀' },
    { name: 'Almond Croissant', desc: 'Double-baked, filled with frangipane',           price: '$6.25',  id: 'p3', emoji: '🥐' },
    { name: 'Tart du Jour',     desc: "Ask for today's pastry chef selection",          price: '$6.00',  id: 'p4', emoji: '🍰' },
  ],
  specials: [
    { name: 'Weekend Brunch Set',    desc: 'Drink + food of your choice, every Saturday & Sunday',   price: '$22.00', id: 's1', emoji: '🍽️' },
    { name: 'Holmfei Affogato',      desc: 'Double espresso over house-made vanilla bean ice cream', price: '$9.50',  id: 's2', emoji: '🍦' },
    { name: 'Honey Lavender Latte',  desc: 'Rotating seasonal special, ask for availability',        price: '$8.50',  id: 's3', emoji: '💜' },
  ],
};

let activeTab  = 'coffee';
const menuImages = {};

// ─────────────────────────────────────────
//  INITIALIZATION
// ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#nav-logo-img, #hero-logo-img').forEach(el => {
    el.src = LOGO_SRC;
  });
  renderMenu();
  buildAdmin();
  initScrollReveal();
  initNav();
  initHamburger();
});

// ─────────────────────────────────────────
//  NAV
// ─────────────────────────────────────────
function initNav() {
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}

function initHamburger() {
  const btn        = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!btn || !mobileMenu) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ─────────────────────────────────────────
//  MENU
// ─────────────────────────────────────────
function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  const grid = document.getElementById('menu-grid');
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';
  setTimeout(() => {
    renderMenu();
    grid.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 180);
}

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;
  const items = menuData[activeTab];
  grid.innerHTML = items.map(item => {
    const src = menuImages[item.id];
    return `
      <div class="menu-card" onclick="openLightbox('${item.id}')">
        ${src
          ? `<div class="menu-card-img-wrap">
               <img src="${src}" alt="${item.name}">
             </div>`
          : `<div class="menu-card-img-placeholder">
               <span class="menu-card-emoji">${item.emoji}</span>
             </div>`}
        <div class="menu-card-body">
          <div class="menu-item-name">${item.name}</div>
          <div class="menu-item-desc">${item.desc}</div>
          <span class="menu-item-price">${item.price} CAD</span>
        </div>
      </div>`;
  }).join('');
}

// ─────────────────────────────────────────
//  LIGHTBOX
// ─────────────────────────────────────────
function ensureLightbox() {
  if (document.getElementById('menu-lightbox')) return;
  const lb = document.createElement('div');
  lb.id = 'menu-lightbox';
  lb.innerHTML = `
    <div class="lb-backdrop" onclick="closeLightbox()"></div>
    <div class="lb-panel">
      <button class="lb-close" onclick="closeLightbox()">✕</button>
      <div class="lb-img-side">
        <img id="lb-img" src="" alt="">
      </div>
      <div class="lb-info-side">
        <span class="lb-category-tag" id="lb-tag"></span>
        <div class="lb-name" id="lb-name"></div>
        <div class="lb-divider"></div>
        <div class="lb-desc" id="lb-desc"></div>
        <div>
          <span class="lb-price-label">Price</span>
          <div class="lb-price" id="lb-price"></div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(lb);

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}

function openLightbox(id) {
  // Find item across all categories
  let item = null;
  let categoryLabel = '';
  const catLabels = { coffee: 'Coffee & Drinks', food: 'Food', pastries: 'Pastries', specials: 'Specials' };
  for (const [cat, items] of Object.entries(menuData)) {
    const found = items.find(i => i.id === id);
    if (found) { item = found; categoryLabel = catLabels[cat] || cat; break; }
  }
  if (!item) return;

  const src = menuImages[id];
  // If no photo, don't open lightbox — nothing visual to show
  if (!src) return;

  ensureLightbox();

  document.getElementById('lb-img').src = src;
  document.getElementById('lb-img').alt = item.name;
  document.getElementById('lb-tag').textContent = categoryLabel;
  document.getElementById('lb-name').textContent = item.name;
  document.getElementById('lb-desc').textContent = item.desc;
  document.getElementById('lb-price').textContent = item.price + ' CAD';

  const lb = document.getElementById('menu-lightbox');
  lb.classList.add('lb-open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('menu-lightbox');
  if (!lb) return;
  lb.classList.remove('lb-open');
  document.body.style.overflow = '';
}

function toggleOverlay() {} // kept for safety, no longer used
function closeOverlay() {}

// ─────────────────────────────────────────
//  ADMIN — BUILD PANEL
// ─────────────────────────────────────────
const aboutSlots = [
  { id: 'about-img-1', label: 'About — Large Left' },
  { id: 'about-img-2', label: 'About — Top Right'  },
  { id: 'about-img-3', label: 'About — Bottom Right' },
];

function buildAdmin() {
  buildAdminMenuSection();
  buildAdminPhotoSection();
}

// ─────────────────────────────────────────
//  ADMIN — ADD NEW MENU ITEM
// ─────────────────────────────────────────
let newItemCounter = 0;

function addMenuItem() {
  const category = document.getElementById('new-category').value;
  const name     = document.getElementById('new-name').value.trim();
  const price    = document.getElementById('new-price').value.trim();
  const desc     = document.getElementById('new-desc').value.trim();
  const feedback = document.getElementById('add-feedback');

  if (!name || !price) {
    feedback.textContent = 'Name and price are required.';
    feedback.className = 'admin-add-feedback error';
    setTimeout(() => { feedback.textContent = ''; feedback.className = 'admin-add-feedback'; }, 2500);
    return;
  }

  newItemCounter++;
  const id = `custom-${newItemCounter}`;
  const categoryEmojis = { coffee: '☕', food: '🍽️', pastries: '🥐', specials: '✨' };

  menuData[category].push({ name, desc: desc || '—', price, id, emoji: categoryEmojis[category] });

  document.getElementById('new-name').value  = '';
  document.getElementById('new-price').value = '';
  document.getElementById('new-desc').value  = '';

  buildAdmin();
  switchAdminTab(category);

  setTimeout(() => {
    const newCard = document.getElementById(`admin-item-${id}`);
    if (newCard) newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);

  feedback.textContent = `"${name}" added to ${category}.`;
  feedback.className = 'admin-add-feedback success';
  setTimeout(() => { feedback.textContent = ''; feedback.className = 'admin-add-feedback'; }, 3000);

  renderMenu();
}

function buildAdminMenuSection() {
  const container = document.getElementById('admin-menu-editor');
  if (!container) return;

  const tabs = Object.keys(menuData);
  container.innerHTML = `
    <div class="admin-menu-tabs">
      ${tabs.map((t, i) => `
        <button class="admin-tab-btn ${i === 0 ? 'active' : ''}"
          data-tab="${t}" onclick="switchAdminTab('${t}')">
          ${t.charAt(0).toUpperCase() + t.slice(1)}
        </button>`).join('')}
    </div>
    ${tabs.map((t, i) => `
      <div class="admin-tab-panel ${i === 0 ? 'active' : ''}" id="admin-panel-${t}">
        <div class="admin-items-grid" id="admin-items-${t}">
          ${menuData[t].map(item => buildItemCard(item)).join('')}
        </div>
      </div>`).join('')}
  `;
}

function buildItemCard(item) {
  return `
    <div class="admin-item-card" id="admin-item-${item.id}">
      <div class="admin-item-header">
        <span class="admin-item-category-tag">${getCategoryLabel(item.id)}</span>
        <button class="admin-item-delete" onclick="deleteMenuItem('${item.id}')" title="Remove item">Remove</button>
      </div>
      <div class="admin-field-group">
        <label class="admin-field-label">Item Name</label>
        <input class="admin-field-input" type="text"
          id="edit-name-${item.id}" value="${item.name}"
          oninput="liveUpdate('${item.id}', 'name', this.value)">
      </div>
      <div class="admin-field-group">
        <label class="admin-field-label">Description</label>
        <textarea class="admin-field-input admin-field-textarea"
          id="edit-desc-${item.id}"
          oninput="liveUpdate('${item.id}', 'desc', this.value)">${item.desc}</textarea>
      </div>
      <div class="admin-field-group">
        <label class="admin-field-label">Price (CAD)</label>
        <input class="admin-field-input admin-price-input" type="text"
          id="edit-price-${item.id}" value="${item.price}"
          placeholder="e.g. $7.50"
          oninput="liveUpdate('${item.id}', 'price', this.value)">
      </div>
      <div class="admin-item-updated" id="updated-${item.id}"></div>
    </div>`;
}

function getCategoryLabel(id) {
  if (id.startsWith('c')) return 'Coffee & Drinks';
  if (id.startsWith('f')) return 'Food';
  if (id.startsWith('p')) return 'Pastries';
  if (id.startsWith('s')) return 'Specials';
  return 'Custom';
}

function deleteMenuItem(id) {
  for (const cat of Object.keys(menuData)) {
    const idx = menuData[cat].findIndex(i => i.id === id);
    if (idx !== -1) { menuData[cat].splice(idx, 1); break; }
  }
  buildAdmin();
  renderMenu();
}

function switchAdminTab(tab) {
  document.querySelectorAll('.admin-tab-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.admin-tab-panel').forEach(p =>
    p.classList.toggle('active', p.id === `admin-panel-${tab}`));
}

function liveUpdate(id, field, value) {
  for (const cat of Object.values(menuData)) {
    const item = cat.find(i => i.id === id);
    if (item) { item[field] = value; break; }
  }
  renderMenu();

  const indicator = document.getElementById(`updated-${id}`);
  if (indicator) {
    indicator.textContent = '✓ Live updated';
    indicator.style.opacity = '1';
    clearTimeout(indicator._timer);
    indicator._timer = setTimeout(() => { indicator.style.opacity = '0'; }, 1800);
  }
}

function buildAdminPhotoSection() {
  const grid = document.getElementById('admin-grid');
  if (!grid) return;

  const allItems = Object.values(menuData).flat();
  const allSlots = [
    ...allItems.map(i => ({ id: i.id, label: i.name })),
    ...aboutSlots,
    { id: 'hero-img', label: 'Hero Logo / Visual' },
  ];

  grid.innerHTML = allSlots.map(slot => {
    const src = menuImages[slot.id];
    return `
      <div class="admin-card">
        <div class="admin-card-img-wrap" id="admin-wrap-${slot.id}">
          ${src ? `<img src="${src}" alt="${slot.label}">` : `<span class="no-img">No image</span>`}
        </div>
        <label title="${slot.label}">${slot.label}</label>
        <input type="file" accept="image/*" class="admin-file-input" id="file-${slot.id}"
          onchange="handleUpload('${slot.id}', this)">
        <button class="admin-upload-btn" onclick="document.getElementById('file-${slot.id}').click()">
          ${src ? '↺ Replace Photo' : '+ Upload Photo'}
        </button>
      </div>`;
  }).join('');
}

function handleUpload(id, input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const src = e.target.result;
    menuImages[id] = src;

    const wrap = document.getElementById('admin-wrap-' + id);
    if (wrap) {
      wrap.innerHTML = `<img src="${src}" alt="">`;
      const uploadBtn = wrap.parentElement.querySelector('.admin-upload-btn');
      if (uploadBtn) uploadBtn.textContent = '↺ Replace Photo';
    }

    const aboutEl = document.getElementById(id);
    if (aboutEl) {
      aboutEl.innerHTML = `<img src="${src}" alt="${id}" style="width:100%;height:100%;object-fit:cover;">`;
    }

    renderMenu();
  };
  reader.readAsDataURL(file);
}

function adminSave() {
  const msg = document.getElementById('admin-success');
  msg.textContent = '✓  All changes saved and applied to the page.';
  msg.style.display = 'block';
  setTimeout(() => { msg.style.display = 'none'; }, 3500);
}

// ─────────────────────────────────────────
//  RESERVATION FORM
// ─────────────────────────────────────────
function submitAppt() {
  const name  = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const date  = document.getElementById('f-date').value;
  const time  = document.getElementById('f-time').value;

  if (!name || !email || !date || !time) {
    const btn = document.querySelector('.btn-appt');
    btn.style.animation = 'none';
    btn.offsetHeight;
    btn.style.animation = 'shakeBtn 0.4s ease';
    return;
  }

  const msg = document.getElementById('success-msg');
  msg.style.display = 'block';
  document.querySelectorAll('#appointment input, #appointment select, #appointment textarea')
    .forEach(el => el.value = '');
  setTimeout(() => { msg.style.display = 'none'; }, 5500);
}

// ─────────────────────────────────────────
//  ADMIN GATE
// ─────────────────────────────────────────
let triggerClicks = 0;
let triggerTimer  = null;

function triggerCount() {
  triggerClicks++;
  clearTimeout(triggerTimer);
  if (triggerClicks >= 3) {
    triggerClicks = 0;
    openAdminGate();
  } else {
    triggerTimer = setTimeout(() => { triggerClicks = 0; }, 800);
  }
}

function openAdminGate() {
  const gate = document.getElementById('admin-gate');
  gate.style.display = 'block';
  document.getElementById('admin-lock').style.display = 'block';
  document.getElementById('admin').style.display = 'none';
  document.getElementById('admin-pw-input').value = '';
  document.getElementById('pw-error').style.display = 'none';
  gate.scrollIntoView({ behavior: 'smooth' });
}

function checkAdminPw() {
  const val = document.getElementById('admin-pw-input').value;
  if (val === ADMIN_PASSWORD) {
    document.getElementById('admin-lock').style.display = 'none';
    document.getElementById('admin').style.display = 'block';
    buildAdmin();
    document.getElementById('admin').scrollIntoView({ behavior: 'smooth' });
  } else {
    document.getElementById('pw-error').style.display = 'block';
    document.getElementById('admin-pw-input').value = '';
    document.getElementById('admin-pw-input').focus();
  }
}

function lockAdmin() {
  document.getElementById('admin-gate').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─────────────────────────────────────────
//  SCROLL REVEAL
// ─────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}