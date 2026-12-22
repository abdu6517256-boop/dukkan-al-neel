/* ==========================================================================
   دكان النيل — Dukkan Al-Neel Storefront Logic (Vanilla JS, Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* Currency rates relative to base EGP prices */
  const CURRENCIES = {
    EGP: { symbol: 'ج.م', rate: 1, decimals: 0 },
    SDG: { symbol: 'ج.س', rate: 12, decimals: 0 },
    SAR: { symbol: 'ر.س', rate: 0.075, decimals: 1 },
  };

  const FREE_SHIPPING_BASE = 500; // EGP
  const SHIPPING_FEE_BASE = 45;   // EGP
  const PROMO_CODES = { NEEL10: 0.1 };

  /* Curated Sudanese-inspired Catalog */
  const PRODUCTS = [
    {
      id: 'jebena-coffee',
      title: 'بن جبنة محمص بالهيل والزنجبيل',
      category: 'drinks',
      categoryLabel: 'قهوة ومشروبات',
      origin: 'تحميص منزلي طازج',
      badge: 'الأكثر مبيعاً',
      badgeTone: 'accent',
      rating: 4.9,
      reviews: 128,
      image: 'assets/coffee.jpg',
      description: 'حبوب بن أرابيكا محمصة بعناية على نار هادئة مع لمسة متوازنة من الهيل الأخضر والزنجبيل الجاف لنكهة جبنة سودانية أصيلة.',
      tip: 'أضف ملعقة ممتلئة لكل فنجان ماء مغلي، واتركها تغلي لدقيقتين ثم اسكبها في الفناجين ببطء.',
      variants: [
        { id: '250g', label: '250 جم', price: 185 },
        { id: '500g', label: '500 جم', price: 345 },
      ],
    },
    {
      id: 'kordofan-hibiscus',
      title: 'كركديه كردفان فاخر',
      category: 'drinks',
      categoryLabel: 'قهوة ومشروبات',
      origin: 'حصاد شمال كردفان',
      badge: 'موسمي',
      badgeTone: 'default',
      rating: 4.9,
      reviews: 94,
      image: 'assets/hibiscus.jpg',
      description: 'بتلات كركديه كاملة زاهية اللون وغنية بالحموضة المنعشة، منتقاة يدوياً وتُحفظ بعيداً عن الرطوبة لتعطي لوناً ياقوتياً رائعاً.',
      tip: 'للشراب البارد المنعش، انقعه في ماء بارد 6 ساعات ثم صفِّه وحلِّه حسب ذوقك مع رشة نعناع.',
      variants: [
        { id: '250g', label: '250 جم', price: 120 },
        { id: '500g', label: '500 جم', price: 220 },
      ],
    },
    {
      id: 'tabaldi-baobab',
      title: 'باوباب (تبلدي) طبيعي',
      category: 'pantry',
      categoryLabel: 'خيرات طبيعية',
      origin: 'جبال النوبة وكردفان',
      badge: 'طبيعي 100%',
      badgeTone: 'nile',
      rating: 4.8,
      reviews: 67,
      image: 'assets/tabaldi.jpg',
      description: 'ثمر التبلدي المجفف طبيعياً بطعمه الحامض اللطيف الغني بفيتامين C والألياف، مناسب للعصائر الباردة أو إضافته للسموذي والزبادي.',
      tip: 'انقع القطع في ماء فاتر وافركها برفق ثم صفِّ العصير وقدّمه بارداً مع مكعبات الثلج.',
      variants: [
        { id: '250g', label: '250 جم', price: 150 },
        { id: '500g', label: '500 جم', price: 280 },
      ],
    },
    {
      id: 'gedaref-sesame',
      title: 'سمسم القضارف الأبيض المحمص',
      category: 'pantry',
      categoryLabel: 'خيرات طبيعية',
      origin: 'سهول القضارف',
      badge: '',
      badgeTone: 'default',
      rating: 4.8,
      reviews: 51,
      image: 'assets/sesame.jpg',
      description: 'سمسم أبيض ممتلئ الحبة محمص بدرجة ذهبية خفيفة لإبراز رائحته الغنية، مثالي للمخبوزات والسلطات والطحينة المنزلية.',
      tip: 'رُشّ ملعقة منه فوق المخبوزات أو السلطة الساخنة لتمنحها قرمشة دافئة ورائحة زكية.',
      variants: [
        { id: '300g', label: '300 جم', price: 110 },
        { id: '600g', label: '600 جم', price: 205 },
      ],
    },
    {
      id: 'sandalwood-bakhoor',
      title: 'بخور صندل سوداني أصلي',
      category: 'hospitality',
      categoryLabel: 'بخور وضيافة',
      origin: 'عتاقة وتوليفة تقليدية',
      badge: 'إصدار خاص',
      badgeTone: 'accent',
      rating: 5.0,
      reviews: 82,
      image: 'assets/bakhoor.jpg',
      description: 'رقائق صندل عطرة منقوعة بخلطة دافئة وناعمة تمنح المكان هدوءاً وترحيباً سودانياً خفيفاً يثبت لساعات طويلة.',
      tip: 'ضَع قطعة صغيرة على جمر هادئ مكسو بالرماد الخفيف لتفوح الرائحة بنعومة دون احتراق سريع.',
      variants: [
        { id: '50g', label: '50 جم', price: 240 },
        { id: '100g', label: '100 جم', price: 450 },
      ],
    },
    {
      id: 'hospitality-bundle',
      title: 'صندوق الضيافة السودانية',
      category: 'hospitality',
      categoryLabel: 'بخور وضيافة',
      origin: 'تشكيلة دكان النيل',
      badge: 'توفير 15%',
      badgeTone: 'nile',
      rating: 4.9,
      reviews: 43,
      image: 'assets/hero.jpg',
      description: 'هدية متكاملة تضم عبوة بن جبنة بالهيل (250 جم) مع كركديه كردفان (250 جم) وعلبة صندل صغيرة (30 جم) في تغليف أنيق جاهز للإهداء.',
      tip: 'خيار مناسب جداً لهدايا الزيارات العائلية أو لتجربة أبرز نكهات الدكان في طلب واحد.',
      variants: [
        { id: 'standard', label: 'صندوق قياسي', price: 390 },
        { id: 'deluxe', label: 'صندوق كبير', price: 590 },
      ],
    },
  ];

  /* Storage Keys */
  const STORE_KEYS = {
    cart: 'dukkan_neel_cart_v1',
    orders: 'dukkan_neel_orders_v1',
    currency: 'dukkan_neel_currency_v1',
  };

  /* App State */
  const state = {
    category: 'all',
    search: '',
    currency: loadJSON(STORE_KEYS.currency, 'EGP'),
    promoCode: '',
    cart: loadJSON(STORE_KEYS.cart, []),
    orders: loadJSON(STORE_KEYS.orders, []),
    selectedVariants: {},
    qvVariantId: null,
  };

  if (!CURRENCIES[state.currency]) state.currency = 'EGP';
  PRODUCTS.forEach((p) => {
    state.selectedVariants[p.id] = p.variants[0].id;
  });

  /* Helpers */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Ignore storage quota errors */
    }
  }

  function formatPrice(baseEgp) {
    const cfg = CURRENCIES[state.currency] || CURRENCIES.EGP;
    const val = baseEgp * cfg.rate;
    const rounded = cfg.decimals === 0 ? Math.round(val) : Number(val.toFixed(cfg.decimals));
    const formatted = rounded.toLocaleString('en-US', {
      minimumFractionDigits: cfg.decimals,
      maximumFractionDigits: cfg.decimals,
    });
    return `${formatted} ${cfg.symbol}`;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getVariant(product, variantId) {
    return product.variants.find((v) => v.id === variantId) || product.variants[0];
  }

  function getCartTotals() {
    let subtotal = 0;
    let count = 0;
    for (const item of state.cart) {
      const product = getProduct(item.productId);
      if (!product) continue;
      const variant = getVariant(product, item.variantId);
      subtotal += variant.price * item.qty;
      count += item.qty;
    }
    const discountRate = PROMO_CODES[state.promoCode] || 0;
    const discount = Math.round(subtotal * discountRate);
    const afterDiscount = subtotal - discount;
    const shipping = count === 0 ? 0 : afterDiscount >= FREE_SHIPPING_BASE ? 0 : SHIPPING_FEE_BASE;
    const total = afterDiscount + shipping;
    return { subtotal, discount, shipping, total, count };
  }

  /* DOM References */
  const el = {
    productGrid: document.getElementById('productGrid'),
    resultsCount: document.getElementById('resultsCount'),
    searchInput: document.getElementById('searchInput'),
    currencySelect: document.getElementById('currencySelect'),
    cartCount: document.getElementById('cartCount'),
    cartToggleBtn: document.getElementById('cartToggleBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartItems: document.getElementById('cartItems'),
    drawerFooter: document.getElementById('drawerFooter'),
    shippingText: document.getElementById('shippingText'),
    progressFill: document.getElementById('progressFill'),
    promoForm: document.getElementById('promoForm'),
    promoInput: document.getElementById('promoInput'),
    promoMsg: document.getElementById('promoMsg'),
    subtotalText: document.getElementById('subtotalText'),
    discountLine: document.getElementById('discountLine'),
    discountText: document.getElementById('discountText'),
    shippingFeeText: document.getElementById('shippingFeeText'),
    totalText: document.getElementById('totalText'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutTotalText: document.getElementById('checkoutTotalText'),
    productModal: document.getElementById('productModal'),
    productModalBody: document.getElementById('productModalBody'),
    checkoutModal: document.getElementById('checkoutModal'),
    confirmModal: document.getElementById('confirmModal'),
    confirmModalBody: document.getElementById('confirmModalBody'),
    ordersBtn: document.getElementById('ordersBtn'),
    ordersModal: document.getElementById('ordersModal'),
    ordersModalBody: document.getElementById('ordersModalBody'),
    bundleQuickBtn: document.getElementById('bundleQuickBtn'),
    footerCartLink: document.getElementById('footerCartLink'),
    footerOrdersLink: document.getElementById('footerOrdersLink'),
    overlay: document.getElementById('overlay'),
    toast: document.getElementById('toast'),
  };

  /* Toast */
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2400);
  }

  /* Overlay / Drawer / Modal Controls */
  function closeAllLayers() {
    el.cartDrawer.classList.remove('open');
    document.querySelectorAll('.modal.open').forEach((m) => m.classList.remove('open'));
    el.overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function openCart() {
    closeAllLayers();
    el.cartDrawer.classList.add('open');
    el.overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openModal(modalEl) {
    closeAllLayers();
    modalEl.classList.add('open');
    el.overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* Render Products Grid */
  function renderProducts() {
    const query = state.search.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const catOk = state.category === 'all' || p.category === state.category;
      const searchOk =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.origin.toLowerCase().includes(query);
      return catOk && searchOk;
    });

    const countLabel =
      filtered.length === 0
        ? 'لا توجد نتائج مطابقة'
        : filtered.length === 1
          ? 'منتج واحد متوفر'
          : `${filtered.length} منتجات متوفرة`;
    el.resultsCount.textContent = countLabel;

    if (filtered.length === 0) {
      el.productGrid.innerHTML = `
        <div class="empty-state">
          <h3>ما لقينا منتج مطابق لبحثك</h3>
          <p>جرّب كلمة أخرى مثل «جبنة»، «كركديه»، أو «صندل».</p>
          <button type="button" class="btn btn-secondary" id="resetFiltersBtn">عرض جميع المنتجات</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'all';
          state.search = '';
          el.searchInput.value = '';
          document.querySelectorAll('.filter-pill').forEach((btn) => {
            const active = btn.dataset.category === 'all';
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
          });
          renderProducts();
        });
      }
      return;
    }

    el.productGrid.innerHTML = filtered
      .map((product) => {
        const selectedId = state.selectedVariants[product.id] || product.variants[0].id;
        const variant = getVariant(product, selectedId);
        const badgeClass =
          product.badgeTone === 'accent'
            ? 'product-badge accent'
            : product.badgeTone === 'nile'
              ? 'product-badge nile'
              : 'product-badge';

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media" data-action="quick-view" data-id="${product.id}">
              <img src="${product.image}" alt="${escapeHtml(product.title)}" loading="lazy" />
              ${product.badge ? `<span class="${badgeClass}">${escapeHtml(product.badge)}</span>` : ''}
              <span class="quick-view-hint">معاينة التفاصيل</span>
            </div>

            <div class="product-body">
              <div class="product-meta">
                <span>${escapeHtml(product.categoryLabel)}</span>
                <span class="product-rating" aria-label="التقييم ${product.rating} من 5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                  </svg>
                  ${product.rating} (${product.reviews})
                </span>
              </div>

              <h3 class="product-title" data-action="quick-view" data-id="${product.id}">${escapeHtml(product.title)}</h3>
              <p class="product-desc">${escapeHtml(product.description)}</p>

              <div class="variant-row" role="group" aria-label="اختيار الحجم">
                ${product.variants
                  .map(
                    (v) => `
                  <button
                    type="button"
                    class="variant-chip ${v.id === variant.id ? 'active' : ''}"
                    data-action="select-variant"
                    data-id="${product.id}"
                    data-variant="${v.id}"
                  >${escapeHtml(v.label)}</button>
                `
                  )
                  .join('')}
              </div>

              <div class="product-footer">
                <div class="price-block">
                  <span class="price-value">${formatPrice(variant.price)}</span>
                  <span class="price-note">${escapeHtml(variant.label)}</span>
                </div>
                <button
                  type="button"
                  class="add-btn"
                  data-action="add-to-cart"
                  data-id="${product.id}"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  أضف للسلة
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* Add Item to Cart */
  function addToCart(productId, variantId, triggerBtn) {
    const product = getProduct(productId);
    if (!product) return;
    const variant = getVariant(product, variantId);

    const existing = state.cart.find((i) => i.productId === productId && i.variantId === variant.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ productId, variantId: variant.id, qty: 1 });
    }
    saveJSON(STORE_KEYS.cart, state.cart);
    renderCart();

    el.cartCount.classList.remove('bump');
    void el.cartCount.offsetWidth;
    el.cartCount.classList.add('bump');

    if (triggerBtn) {
      const original = triggerBtn.innerHTML;
      triggerBtn.classList.add('added');
      triggerBtn.textContent = 'تمت الإضافة ✓';
      setTimeout(() => {
        triggerBtn.classList.remove('added');
        triggerBtn.innerHTML = original;
      }, 950);
    }

    showToast(`أضفنا «${product.title}» (${variant.label}) إلى السلة`);
  }

  /* Update Cart Quantity */
  function updateCartQty(productId, variantId, delta) {
    const idx = state.cart.findIndex((i) => i.productId === productId && i.variantId === variantId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveJSON(STORE_KEYS.cart, state.cart);
    renderCart();
  }

  /* Render Cart Drawer */
  function renderCart() {
    const { subtotal, discount, shipping, total, count } = getCartTotals();
    el.cartCount.textContent = String(count);

    // Shipping progress
    const afterDiscount = subtotal - discount;
    const remaining = Math.max(0, FREE_SHIPPING_BASE - afterDiscount);
    const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_BASE) * 100);
    el.progressFill.style.width = `${pct}%`;

    if (count === 0) {
      el.shippingText.textContent = `شحن مجاني للطلبات فوق ${formatPrice(FREE_SHIPPING_BASE)}`;
    } else if (remaining > 0) {
      el.shippingText.textContent = `باقي ${formatPrice(remaining)} وتحصّل على شحن مجاني!`;
    } else {
      el.shippingText.textContent = 'مبروك! طلبك مؤهّل للشحن المجاني';
    }

    if (count === 0) {
      el.drawerFooter.hidden = true;
      el.cartItems.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </div>
          <h4>سلتك فاضية حالياً</h4>
          <p>تصفّح خيرات دكان النيل وأضف ما يعجبك.</p>
        </div>
      `;
      return;
    }

    el.drawerFooter.hidden = false;
    el.cartItems.innerHTML = state.cart
      .map((item) => {
        const product = getProduct(item.productId);
        if (!product) return '';
        const variant = getVariant(product, item.variantId);
        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${escapeHtml(product.title)}" />
            <div>
              <div class="cart-item-top">
                <div>
                  <div class="cart-item-title">${escapeHtml(product.title)}</div>
                  <div class="cart-item-variant">${escapeHtml(variant.label)}</div>
                </div>
                <button
                  type="button"
                  class="remove-btn"
                  data-action="remove-item"
                  data-id="${product.id}"
                  data-variant="${variant.id}"
                  aria-label="إزالة المنتج"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-control" aria-label="الكمية">
                  <button type="button" data-action="qty-dec" data-id="${product.id}" data-variant="${variant.id}" aria-label="إنقاص">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-action="qty-inc" data-id="${product.id}" data-variant="${variant.id}" aria-label="زيادة">+</button>
                </div>
                <span class="cart-item-price">${formatPrice(variant.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    el.subtotalText.textContent = formatPrice(subtotal);
    el.discountLine.hidden = discount <= 0;
    el.discountText.textContent = `− ${formatPrice(discount)}`;
    el.shippingFeeText.textContent = shipping === 0 ? 'مجاني' : formatPrice(shipping);
    el.totalText.textContent = formatPrice(total);
    el.checkoutTotalText.textContent = formatPrice(total);
  }

  /* Quick-View Product Modal */
  function openQuickView(productId) {
    const product = getProduct(productId);
    if (!product) return;
    state.qvVariantId = state.selectedVariants[product.id] || product.variants[0].id;
    renderQuickViewBody(product);
    openModal(el.productModal);
  }

  function renderQuickViewBody(product) {
    const variant = getVariant(product, state.qvVariantId);
    el.productModalBody.innerHTML = `
      <div class="qv-grid">
        <img src="${product.image}" alt="${escapeHtml(product.title)}" class="qv-image" />
        <div>
          <p class="qv-origin">${escapeHtml(product.origin)} · ${escapeHtml(product.categoryLabel)}</p>
          <h2 id="qvTitle" class="qv-title">${escapeHtml(product.title)}</h2>
          <p class="qv-desc">${escapeHtml(product.description)}</p>
          <div class="qv-tip">
            <strong>طريقة التقديم المقترحة</strong>
            ${escapeHtml(product.tip)}
          </div>
          <span class="qv-label">اختر الحجم:</span>
          <div class="variant-row">
            ${product.variants
              .map(
                (v) => `
              <button
                type="button"
                class="variant-chip ${v.id === variant.id ? 'active' : ''}"
                data-qv-variant="${v.id}"
              >${escapeHtml(v.label)}</button>
            `
              )
              .join('')}
          </div>
          <div class="qv-price-row">
            <span class="qv-price">${formatPrice(variant.price)}</span>
            <button type="button" class="btn btn-primary" id="qvAddBtn">أضف إلى السلة</button>
          </div>
        </div>
      </div>
    `;

    el.productModalBody.querySelectorAll('[data-qv-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.qvVariantId = btn.dataset.qvVariant;
        state.selectedVariants[product.id] = state.qvVariantId;
        renderProducts();
        renderQuickViewBody(product);
      });
    });

    const addBtn = document.getElementById('qvAddBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToCart(product.id, state.qvVariantId);
        closeAllLayers();
        openCart();
      });
    }
  }

  /* Orders History Modal */
  function openOrdersModal() {
    if (state.orders.length === 0) {
      el.ordersModalBody.innerHTML = `
        <div class="cart-empty">
          <h4>لا توجد طلبات مسجّلة بعد</h4>
          <p>عند إتمام أي طلب تجريبي ستجد تفاصيله محفوظة هنا.</p>
        </div>
      `;
    } else {
      el.ordersModalBody.innerHTML = state.orders
        .slice()
        .reverse()
        .map(
          (order) => `
          <div class="order-card">
            <div class="order-card-head">
              <strong>طلب <span dir="ltr" style="unicode-bidi:isolate;">#${escapeHtml(order.code)}</span></strong>
              <span style="font-weight:700; color: var(--accent);">${formatPrice(order.totalBase)}</span>
            </div>
            <div class="order-card-meta">
              ${escapeHtml(order.date)} · ${escapeHtml(order.payment)} · ${order.itemCount} قطعة
            </div>
            <div class="order-card-meta" style="margin-top:4px;">
              ${escapeHtml(order.customer)} — ${escapeHtml(order.city)}
            </div>
          </div>
        `
        )
        .join('');
    }
    openModal(el.ordersModal);
  }

  /* Event Bindings */
  el.currencySelect.value = state.currency;
  el.currencySelect.addEventListener('change', (e) => {
    state.currency = e.target.value;
    saveJSON(STORE_KEYS.currency, state.currency);
    renderProducts();
    renderCart();
  });

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.category = pill.dataset.category;
      document.querySelectorAll('.filter-pill').forEach((p) => {
        const active = p === pill;
        p.classList.toggle('active', active);
        p.setAttribute('aria-selected', String(active));
      });
      renderProducts();
    });
  });

  el.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  el.productGrid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const { action, id, variant } = target.dataset;

    if (action === 'select-variant') {
      state.selectedVariants[id] = variant;
      renderProducts();
    } else if (action === 'add-to-cart') {
      addToCart(id, state.selectedVariants[id], target);
    } else if (action === 'quick-view') {
      openQuickView(id);
    }
  });

  el.cartItems.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const { action, id, variant } = target.dataset;
    if (action === 'qty-inc') updateCartQty(id, variant, 1);
    else if (action === 'qty-dec') updateCartQty(id, variant, -1);
    else if (action === 'remove-item') updateCartQty(id, variant, -999);
  });

  el.promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = el.promoInput.value.trim().toUpperCase();
    el.promoMsg.hidden = false;
    if (!code) {
      state.promoCode = '';
      el.promoMsg.hidden = true;
      renderCart();
      return;
    }
    if (PROMO_CODES[code]) {
      state.promoCode = code;
      el.promoMsg.className = 'promo-msg ok';
      el.promoMsg.textContent = `تم تطبيق الكود ${code} (خصم 10%)`;
      showToast('تم تطبيق كود الخصم بنجاح');
    } else {
      state.promoCode = '';
      el.promoMsg.className = 'promo-msg err';
      el.promoMsg.textContent = 'الكود غير صحيح. جرّب NEEL10';
    }
    renderCart();
  });

  el.cartToggleBtn.addEventListener('click', openCart);
  el.closeCartBtn.addEventListener('click', closeAllLayers);
  el.ordersBtn.addEventListener('click', openOrdersModal);
  el.overlay.addEventListener('click', closeAllLayers);

  el.bundleQuickBtn.addEventListener('click', () => openQuickView('hospitality-bundle'));
  el.footerCartLink.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
  });
  el.footerOrdersLink.addEventListener('click', (e) => {
    e.preventDefault();
    openOrdersModal();
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllLayers);
  });

  el.checkoutBtn.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    const { total } = getCartTotals();
    el.checkoutTotalText.textContent = formatPrice(total);
    openModal(el.checkoutModal);
  });

  el.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(el.checkoutForm);
    const { total, count } = getCartTotals();
    const code = `NL-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    const newOrder = {
      code,
      date: now,
      customer: String(formData.get('name') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      city: String(formData.get('city') || '').trim(),
      address: String(formData.get('address') || '').trim(),
      payment: String(formData.get('payment') || 'الدفع عند الاستلام'),
      itemCount: count,
      totalBase: total,
    };

    state.orders.push(newOrder);
    saveJSON(STORE_KEYS.orders, state.orders);

    state.cart = [];
    state.promoCode = '';
    el.promoInput.value = '';
    el.promoMsg.hidden = true;
    saveJSON(STORE_KEYS.cart, state.cart);
    el.checkoutForm.reset();
    renderCart();

    el.confirmModalBody.innerHTML = `
      <div class="confirm-box">
        <div class="confirm-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3>حبابك! تم تسجيل طلبك بنجاح</h3>
        <p>هذا نموذج تجريبي — بيانات طلبك محفوظة في سجل «طلباتي» على جهازك.</p>
        <div class="order-code">#${escapeHtml(code)}</div>
        <div style="font-size:0.9rem; color: var(--ink-secondary); margin-bottom:22px;">
          الإجمالي: <strong>${formatPrice(total)}</strong> · ${escapeHtml(newOrder.payment)}
        </div>
        <button type="button" class="btn btn-primary btn-block" id="doneConfirmBtn">متابعة التسوق</button>
      </div>
    `;
    openModal(el.confirmModal);
    document.getElementById('doneConfirmBtn').addEventListener('click', closeAllLayers);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllLayers();
  });

  /* Initial Render */
  renderProducts();
  renderCart();
})();
