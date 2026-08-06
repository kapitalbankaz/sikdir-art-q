/* ============================================================
   SushiOki – Main App JS
   ============================================================ */
'use strict';

// ============================================================
// DATA
// ============================================================
const WHATSAPP_NUMBER = '994559406018';

const MENU_DATA = {
  rolls: {
    label: 'Rolls',
    items: [
      {
        id: 'r1', name: 'Philadelphia Roll',
        desc: 'Klassik Philadelphia rolu – qırmızı balıq, krem pendir, avokado, xiyar.',
        fullDesc: 'Philadelphia rolu Amerikanın ən məşhur sushi növüdür. Təzə somon balığı, kremli Philadelphia pendir, yetişmiş avokado və xırtıldayan xiyarın mükəmməl uyumu. Nori yarpağına sarılaraq hazırlanır.',
        price: 12.50,
        tags: ['🐟 Somon', '🥑 Avokado', '🧀 Krem Pendir'],
        badge: 'Popular'
      }
    ]
  },
  luxury: {
    label: 'Luxury Rolls',
    items: [
      {
        id: 'lx1', name: 'Dragon Roll',
        desc: 'Üstündə nazik avokado dilimləri olan premium roll. İçi – karides tempura, xiyar.',
        fullDesc: 'Dragon Roll – əjdahaya bənzəyən görünüşü ilə diqqət çəkən premium roll. Üzəri avtentik avokado dilimləri ilə örtülür. İçərisindəki karides tempura xırtıldayan bir toxuma verir. Unagi sousu ilə servis edilir.',
        price: 18.90,
        tags: ['🦐 Karides', '🥑 Avokado', '🐟 Unagi Sous'],
        badge: 'Premium'
      }
    ]
  },
  hot: {
    label: 'Hot Rolls',
    items: [
      {
        id: 'h1', name: 'Spicy Tuna Roll',
        desc: 'Isti, cəsur lezzet – ton balığı, spicy mayo, xiyar, fıstıq.',
        fullDesc: 'Spicy Tuna Roll – güclü dad axtaranlar üçün ideal seçim. Əsas ingredient olan ton balığı əl ilə doğranır və özəl spicy mayo sousu ilə qarışdırılır. Üstü sriracha ilə bəzədilir. Həqiqi sushi sevgililəri üçün!',
        price: 14.00,
        tags: ['🐟 Ton Balığı', '🌶 Spicy Mayo', '🥒 Xiyar'],
        badge: '🔥 Hot'
      }
    ]
  },
  maki: {
    label: 'Maki Rolls',
    items: [
      {
        id: 'm1', name: 'Cucumber Maki',
        desc: 'Klassik Yapon makisi – sadə, təmiz lezzet. Xiyar və pirinc.',
        fullDesc: 'Cucumber Maki – Yapon mətbəxinin ən klassik forması. Sadəliyi ilə büyüləyir. Nori yarpağına bükülmüş xırtıldayan xiyar və yapışqan Yapon pirinci. Soya sousu və vasabi ilə servis edilir. Vegetarian dostlar üçün ideal.',
        price: 8.50,
        tags: ['🥒 Xiyar', '🍚 Yapon Pirinci', '🌿 Nori'],
        badge: 'Vegan'
      }
    ]
  },
  baked: {
    label: 'Baked Rolls',
    items: [
      {
        id: 'b1', name: 'Baked Salmon Roll',
        desc: 'Fırında bişirilmiş somon roll. Üstü qızardılmış tobiko kürü ilə.',
        fullDesc: 'Baked Salmon Roll – isti və kremli bir sushi təcrübəsi. Somon balığı krem pendir ilə qarışdırılır, roll halına gətirilir və fırında altın rənginə qədər qızardılır. Üstü tobiko kürü və spicy mayo ilə bəzədilir.',
        price: 16.50,
        tags: ['🐟 Somon', '🔥 Fırında', '🧀 Krem Pendir'],
        badge: 'Baked'
      }
    ]
  },
  sets: {
    label: 'Sets',
    items: [
      {
        id: 's1', name: 'Mix Set 32',
        desc: '32 ədəd müxtəlif roll dəsti – yığıncaq süfrəsi üçün ideal seçim.',
        fullDesc: 'Mix Set 32 – SushiOkinin ən populyar dəsti. 32 ədəd müxtəlif roll birləşmə halındadır: Philadelphia, California, Spicy Tuna, Baked Salmon. Qohumlarınızla və ya iş yoldaşlarınızla bölüşmək üçün mükəmməl.',
        price: 42.00,
        tags: ['32 ədəd', '4 növ roll', '👨‍👩‍👧 2-4 nəfər'],
        badge: 'Bestseller'
      }
    ]
  },
  nigiri: {
    label: 'Nigiri',
    items: [
      {
        id: 'n1', name: 'Somon Nigiri',
        desc: 'Klassik Yapon nigiris – əl ilə şəkilləndirən pirinc üzərindəki təzə somon.',
        fullDesc: 'Nigiri sushinin ən saf formasıdır – əl ilə şəkillendirilmiş Yapon pirinci üzərinə diqqətlə yerləşdirilmiş təzə somon dilimi. Heç bir əlavə olmadan balığın əsl lezzetini hiss etmək üçün ideal. Vasabi ilə daxildir.',
        price: 9.50,
        tags: ['🐟 Somon', '🍚 Yapon Pirinci', '✋ Əl ilə'],
        badge: 'Traditional'
      }
    ]
  }
};

const VACANCIES_DATA = [
  {
    id: 'v1',
    title: 'Sushi Aşpazı',
    type: 'full-time',
    typeLabel: 'Tam ştat',
    department: 'Mətbəx',
    salary: '600–900 AZN',
    requirements: ['Sushi hazırlama təcrübəsi (minimum 1 il)', 'Yapon mətbəxi bilgisi', 'Gigiyena normalarına riayət', 'Komanda ilə işləmə qabiliyyəti'],
    responsibilities: ['Sushi rollərinin hazırlanması', 'İnqrediyentlərin keyfiyyətinin yoxlanması', 'İş yerinin səliqəli saxlanması', 'Sifarişlərin vaxtında hazırlanması'],
    benefits: ['Korporativ yemək', 'Stabil maaş', 'Peşəkar inkişaf imkanı'],
    icon: 'fa-utensils',
    desc: 'Sushi rollər hazırlamaqda təcrübəli aşpaz axtarılır.'
  },
  {
    id: 'v2',
    title: 'Ofisiant',
    type: 'part-time',
    typeLabel: 'Part-time',
    department: 'Xidmət',
    salary: '400–600 AZN',
    requirements: ['Xidmət sahəsində təcrübə arzulanır', 'Azərbaycan və Rus dili', 'Gülərüz və ünsiyyətcil', 'Müştəri məmnuniyyəti prinsipi'],
    responsibilities: ['Müştəriləri qarşılamaq', 'Sifarişləri qəbul etmək', 'Masaları hazırlamaq', 'Ödəniş əməliyyatları'],
    benefits: ['Çevik iş qrafiki', 'Çaylar sizin', 'Korporativ forma'],
    icon: 'fa-concierge-bell',
    desc: 'Gülərüz və işgüzar ofisiant axtarılır.'
  },
  {
    id: 'v3',
    title: 'Kuryər',
    type: 'part-time',
    typeLabel: 'Part-time',
    department: 'Çatdırılma',
    salary: '500–750 AZN',
    requirements: ['Sürücülük vəsiqəsi (B kateqoriya)', 'Bakı küçələrini bilmək', 'Məsuliyyətli olmaq', 'Fiziki yük qaldırma bacarığı'],
    responsibilities: ['Sifarişləri müştəriyə çatdırmaq', 'Çatdırılma marşrutlarını optimallaşdırmaq', 'Paketlərin bütövlüyünü qorumaq', 'Müştəri ilə nəzakətli davranmaq'],
    benefits: ['Yanacaq xərci ödənilir', 'Çevik qrafik', 'Bonus sistem'],
    icon: 'fa-motorcycle',
    desc: 'Sürücülük vəsiqəsi olan kuryər axtarılır.'
  },
  {
    id: 'v4',
    title: 'Kassa Operatoru',
    type: 'full-time',
    typeLabel: 'Tam ştat',
    department: 'Satış',
    salary: '450–550 AZN',
    requirements: ['Kassa təcrübəsi arzulanır', 'Riyazi düşüncə', 'Diqqətlilik', 'Stressə davamlılıq'],
    responsibilities: ['Ödənişləri qəbul etmək', 'Gündəlik hesabatlar', 'Online sifarişləri idarə etmək', 'Stok izləmək'],
    benefits: ['Sabit maaş', 'Korporativ yemək', 'Sosial paket'],
    icon: 'fa-cash-register',
    desc: 'Sürətli və dəqiq kassa operatoru axtarılır.'
  }
];

// ============================================================
// STATE
// ============================================================
let currentPage = 'home';
let previousPage = 'home';
let pageScrollPositions = {};
let cart = [];
let currentCategory = 'rolls';
let currentProductForModal = null;

// ============================================================
// PAGE ROUTING
// ============================================================
function navigateTo(page, saveScroll = true) {
  if (page === currentPage) return;

  // Save scroll position of current page
  if (saveScroll) {
    pageScrollPositions[currentPage] = window.scrollY;
  }

  previousPage = currentPage;

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
  }

  currentPage = page;

  // Restore scroll position
  const savedScroll = pageScrollPositions[page];
  window.scrollTo(0, savedScroll || 0);

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Close mobile menu
  closeMobileMenu();

  // Render page-specific content
  if (page === 'menu') renderMenu(currentCategory);
  if (page === 'vacancies') renderVacancies();
}

// Bind all nav links
document.querySelectorAll('.nav-link, .back-btn, .btn-primary[data-page]').forEach(el => {
  el.addEventListener('click', function(e) {
    e.preventDefault();
    const pg = this.dataset.page;
    if (this.classList.contains('back-btn')) {
      navigateTo(previousPage === currentPage ? 'home' : previousPage);
    } else if (pg) {
      navigateTo(pg);
    }
  });
});

// Logo click → home
document.getElementById('go-home').addEventListener('click', () => navigateTo('home'));

// ============================================================
// HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
}

// ============================================================
// MENU RENDERING
// ============================================================
function renderMenu(cat) {
  currentCategory = cat;

  // Update tab states
  document.querySelectorAll('.cat-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });

  const grid = document.getElementById('products-grid');
  const catData = MENU_DATA[cat];
  if (!catData) return;

  grid.innerHTML = catData.items.map(item => `
    <div class="product-card" data-id="${item.id}" data-cat="${cat}">
      <div class="product-img-wrap">
        <img src="images/sushi-plate.jpg" alt="${item.name}" loading="lazy" />
        ${item.badge ? `<span class="product-badge">${item.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-name">${item.name}</div>
        <div class="product-desc">${item.desc}</div>
        <div class="product-footer">
          <span class="product-price">${item.price.toFixed(2)} AZN</span>
          <button class="add-btn" data-id="${item.id}" data-cat="${cat}" aria-label="Səbətə əlavə et">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Card click → modal
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function(e) {
      if (e.target.closest('.add-btn')) return;
      const id = this.dataset.id;
      const c = this.dataset.cat;
      openProductModal(id, c);
    });
  });

  // Add button
  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const cat = this.dataset.cat;
      const item = MENU_DATA[cat]?.items.find(i => i.id === id);
      if (item) addToCart(item, cat);
    });
  });
}

// Category tabs
document.querySelectorAll('.cat-tab').forEach(btn => {
  btn.addEventListener('click', function() {
    renderMenu(this.dataset.cat);
  });
});

// ============================================================
// PRODUCT MODAL
// ============================================================
function openProductModal(id, cat) {
  const item = MENU_DATA[cat]?.items.find(i => i.id === id);
  if (!item) return;

  currentProductForModal = { item, cat };

  document.getElementById('modal-img').src = 'images/sushi-plate.jpg';
  document.getElementById('modal-img').alt = item.name;
  document.getElementById('modal-cat').textContent = MENU_DATA[cat].label;
  document.getElementById('modal-name').textContent = item.name;
  document.getElementById('modal-price').textContent = item.price.toFixed(2) + ' AZN';

  const descEl = document.getElementById('modal-price').closest('.modal-price-row')?.previousElementSibling;
  document.querySelector('#product-modal .modal-body p').textContent = item.fullDesc || item.desc;

  const detailsEl = document.getElementById('modal-details');
  detailsEl.innerHTML = (item.tags || []).map(t => `<span class="modal-detail-tag">${t}</span>`).join('');

  document.getElementById('product-modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('modal-close').addEventListener('click', closeProductModal);
document.getElementById('product-modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeProductModal();
});
document.getElementById('modal-add-cart').addEventListener('click', function() {
  if (currentProductForModal) {
    addToCart(currentProductForModal.item, currentProductForModal.cat);
    closeProductModal();
  }
});

function closeProductModal() {
  document.getElementById('product-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ============================================================
// VACANCIES
// ============================================================
function renderVacancies() {
  const grid = document.getElementById('vacancies-grid');
  grid.innerHTML = VACANCIES_DATA.map(v => `
    <div class="vacancy-card" data-id="${v.id}">
      <div class="vacancy-header">
        <div class="vacancy-title">${v.title}</div>
        <span class="vacancy-type ${v.type === 'full-time' ? 'full-time' : 'part-time'}">${v.typeLabel}</span>
      </div>
      <div class="vacancy-info">
        <span><i class="fas fa-briefcase"></i> ${v.department}</span>
        <span><i class="fas fa-money-bill-wave"></i> ${v.salary}</span>
      </div>
      <div class="vacancy-desc">${v.desc}</div>
      <div class="vacancy-more"><i class="fas fa-info-circle"></i> Ətraflı bax</div>
    </div>
  `).join('');

  grid.querySelectorAll('.vacancy-card').forEach(card => {
    card.addEventListener('click', function() {
      openVacancyModal(this.dataset.id);
    });
  });
}

function openVacancyModal(id) {
  const v = VACANCIES_DATA.find(x => x.id === id);
  if (!v) return;

  const body = document.getElementById('vacancy-modal-body');
  body.innerHTML = `
    <div class="vm-top">
      <div class="vm-icon"><i class="fas ${v.icon}"></i></div>
      <div>
        <h3>${v.title}</h3>
        <span class="vacancy-type ${v.type === 'full-time' ? 'full-time' : 'part-time'}">${v.typeLabel}</span>
      </div>
    </div>
    <div class="vm-meta">
      <span class="vm-meta-item"><i class="fas fa-briefcase"></i> ${v.department}</span>
      <span class="vm-meta-item"><i class="fas fa-money-bill-wave"></i> ${v.salary}</span>
    </div>
    <div class="vm-section">
      <h4>Tələblər</h4>
      <ul>${v.requirements.map(r => `<li>${r}</li>`).join('')}</ul>
    </div>
    <div class="vm-section">
      <h4>Vəzifə Öhdəlikləri</h4>
      <ul>${v.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
    </div>
    <div class="vm-section">
      <h4>Təklif Etdiklərimiz</h4>
      <ul>${v.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
    </div>
    <button class="vm-apply-btn" onclick="applyVacancy('${v.title}')">
      <i class="fab fa-whatsapp"></i> Müraciət et – WhatsApp
    </button>
  `;

  document.getElementById('vacancy-modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('vacancy-modal-close').addEventListener('click', closeVacancyModal);
document.getElementById('vacancy-modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeVacancyModal();
});

function closeVacancyModal() {
  document.getElementById('vacancy-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function applyVacancy(title) {
  const msg = `Salam! SushiOki restoranının *${title}* vakansiyasına müraciət etmək istəyirəm. Daha ətraflı məlumat ala bilərəmmi?`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

// ============================================================
// CART
// ============================================================
function addToCart(item, cat) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, qty: 1, cat });
  }
  updateCartUI();
  showToast(`${item.name} səbətə əlavə edildi`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cart-badge');
  badge.textContent = totalItems;
  badge.classList.toggle('show', totalItems > 0);

  const itemsEl = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Səbət boşdur</p>';
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="images/sushi-plate.jpg" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} AZN</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}',-1)"><i class="fas fa-minus"></i></button>
        <span class="cart-qty">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}',1)"><i class="fas fa-plus"></i></button>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}')"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cart-total-price').textContent = total.toFixed(2);
}

// Cart toggle
document.getElementById('cart-toggle-btn').addEventListener('click', () => {
  document.getElementById('cart-sidebar').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
  document.body.style.overflow = document.getElementById('cart-sidebar').classList.contains('open') ? 'hidden' : '';
});
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Order via WhatsApp
document.getElementById('order-btn').addEventListener('click', () => {
  if (cart.length === 0) return;
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  let msg = '🍣 *SushiOki Sifarişim*\n\n';
  cart.forEach(item => {
    msg += `• ${item.name} x${item.qty} – ${(item.price * item.qty).toFixed(2)} AZN\n`;
  });
  msg += `\n💰 *Cəmi: ${total.toFixed(2)} AZN*\n\nÜnvanımı bildirəcəm.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

// ============================================================
// RESERVATION
// ============================================================
document.getElementById('reservation-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name  = document.getElementById('res-name').value.trim();
  const phone = document.getElementById('res-phone').value.trim();
  const guests = document.getElementById('res-guests').value;
  const date  = document.getElementById('res-date').value;
  const time  = document.getElementById('res-time').value;
  const note  = document.getElementById('res-note').value.trim();

  if (!name || !phone || !date) {
    showToast('Zəhmət olmasa bütün vacib sahələri doldurun', 'error');
    return;
  }

  let msg = `📅 *SushiOki Rezervasiya*\n\n`;
  msg += `👤 *Ad Soyad:* ${name}\n`;
  msg += `📞 *Telefon:* ${phone}\n`;
  msg += `👥 *Nəfər sayı:* ${guests}\n`;
  msg += `📆 *Tarix:* ${date}\n`;
  msg += `🕐 *Saat:* ${time}\n`;
  if (note) msg += `📝 *Qeyd:* ${note}\n`;
  msg += `\nRezervam üçün təşəkkür edirəm!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

// ============================================================
// FAQ ACCORDION
// ============================================================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', function() {
    const item = this.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    // Toggle clicked
    if (!isOpen) item.classList.add('open');
  });
});

// ============================================================
// TOAST
// ============================================================
let toastTimeout;
function showToast(msg, type = '') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  void toast.offsetWidth;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ============================================================
// SET MIN DATE FOR RESERVATION
// ============================================================
(function() {
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
})();

// ============================================================
// INIT
// ============================================================
renderMenu('rolls');
renderVacancies();
updateCartUI();
