/* ==========================================================================
   CÉYLUNE — Botanical Skincare for Slower Rituals
   Interactive Storefront, Scroll Choreography & Motion Engine
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PRODUCT CATALOG DATA (Matches video lineup + rebranded CÉYLUNE items)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'body-oil',
      shortName: 'Cold-Pressed Body Oil',
      badge: 'Promotion',
      image: 'assets/images/prod-body-oil.png',
      description: 'Cold-pressed body oil for skin that drinks it in.',
      price: 42.0,
      variants: [
        { label: 'Neroli', color: '#B67E47', price: 42.0 },
        { label: 'Wild Fig', color: '#6D3846', price: 42.0 },
        { label: 'Hinoki', color: '#7B8267', price: 42.0 }
      ],
      selectedVariant: 0
    },
    {
      id: 'rosehip-serum',
      shortName: 'Rosehip Serum',
      badge: 'New',
      image: 'assets/images/prod-rosehip-serum.png',
      description: 'Rosehip & sea-buckthorn overnight serum.',
      price: 38.5,
      variants: [
        { label: '30 ml', color: '#A85D3C', price: 38.5 },
        { label: '50 ml', color: '#4B2431', price: 38.5 }
      ],
      selectedVariant: 0
    },
    {
      id: 'oat-fluid',
      shortName: 'Oat Milk Day Fluid',
      badge: 'Customer favorite',
      image: 'assets/images/prod-oat-fluid.png',
      description: 'Oat milk day fluid in a refillable airless pump.',
      price: 29.0,
      variants: [
        { label: 'Dewy', color: '#DFD6CA', price: 29.0 },
        { label: 'Sheer', color: '#C4B29D', price: 29.0 },
        { label: 'Warm', color: '#D39B83', price: 29.0 }
      ],
      selectedVariant: 0
    },
    {
      id: 'calendula-balm',
      shortName: 'Calendula Repair Balm',
      badge: 'New',
      image: 'assets/images/prod-calendula-balm.png',
      description: 'Calendula repair balm in reusable glass.',
      price: 24.0,
      variants: [
        { label: 'Calendula', color: '#D5C756', price: 24.0 },
        { label: 'Chamomile', color: '#96A778', price: 24.0 }
      ],
      selectedVariant: 0
    },
    {
      id: 'saffron-drops',
      shortName: 'Saffron Glow Drops',
      badge: 'New Arrival',
      image: 'assets/images/new-arrival-saffron.png',
      description: 'Featherweight facial oil with bakuchiol and saffron.',
      price: 46.0,
      variants: [
        { label: '30 ml', color: '#C58A3E', price: 46.0 },
        { label: 'Refill 30 ml', color: '#6E493A', price: 39.0 }
      ],
      selectedVariant: 0
    },
    {
      id: 'olive-trio',
      shortName: 'Olive Glass Ritual Trio',
      badge: 'Bestseller',
      image: 'assets/images/bestsellers-trio.png',
      description: 'Cleansing gel, botanical toner and calming body milk.',
      price: 84.0,
      variants: [
        { label: '3 × 200 ml', color: '#393B2A', price: 84.0 },
        { label: 'Refill Pouches', color: '#8F7E68', price: 68.0 }
      ],
      selectedVariant: 0
    }
  ];

  // Shopping Bag State
  const bag = [];

  const formatPrice = (num) => `$${num.toFixed(2)}`;

  /* ------------------------------------------------------------------------
     2. PRELOADER & HERO COUNTER CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderPercent = document.getElementById('preloader-percent');
  const heroStatCounter = document.getElementById('hero-stat-counter');

  function animateValue(el, from, to, duration, formatter) {
    if (!el) return;
    const start = performance.now();
    function tick(now) {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
      const current = from + (to - from) * eased;
      el.textContent = formatter(current);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function runPreloader() {
    const duration = 850;
    const start = performance.now();

    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(eased * 100);
      if (preloaderPercent) preloaderPercent.textContent = `${val}%`;

      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          if (preloader) preloader.classList.add('is-done');
          document.body.classList.remove('is-loading');
          document.body.classList.add('is-ready');
          // Animate Hero frosted glass stat from 72% -> 98% (matches frame_02 -> frame_04)
          animateValue(heroStatCounter, 72, 98, 1300, (v) => `${Math.round(v)}%`);
        }, 120);
      }
    }

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     3. RENDER PRODUCTS & INTERACTIVE SWATCHES
     ------------------------------------------------------------------------ */
  const productsTrack = document.getElementById('products-track');
  const prodPrevBtn = document.getElementById('prod-prev');
  const prodNextBtn = document.getElementById('prod-next');
  const prodProgressBar = document.getElementById('prod-progress-bar');

  function renderProducts() {
    if (!productsTrack) return;
    productsTrack.innerHTML = PRODUCTS.map((prod) => {
      const activeVar = prod.variants[prod.selectedVariant];
      const swatchesHtml = prod.variants
        .map(
          (v, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === prod.selectedVariant ? 'is-active' : ''}"
            style="--swatch: ${v.color}"
            data-product-id="${prod.id}"
            data-variant-idx="${idx}"
            aria-label="Select ${v.label} for ${prod.shortName}"
            title="${v.label}"
          ></button>`
        )
        .join('');

      return `
        <article class="product-card" data-card-id="${prod.id}">
          <div class="product-card__media">
            <span class="product-card__badge">${prod.badge}</span>
            <img src="${prod.image}" alt="CÉYLUNE ${prod.shortName}" class="product-card__img" loading="lazy" />
          </div>
          <div class="product-card__body">
            <div class="product-card__variants">
              ${swatchesHtml}
              <span class="product-card__variant-label" data-variant-label="${prod.id}">${activeVar.label}</span>
            </div>
            <p class="product-card__desc">${prod.description}</p>
            <div class="product-card__footer">
              <span class="product-card__price" data-price-label="${prod.id}">${formatPrice(activeVar.price)}</span>
              <button type="button" class="add-cart-btn" data-add-product="${prod.id}">+ Cart</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function handleProductsClick(e) {
    const swatchBtn = e.target.closest('.swatch-btn');
    if (swatchBtn) {
      const prodId = swatchBtn.dataset.productId;
      const idx = Number(swatchBtn.dataset.variantIdx);
      const prod = PRODUCTS.find((p) => p.id === prodId);
      if (!prod) return;
      prod.selectedVariant = idx;
      const card = swatchBtn.closest('.product-card');
      card.querySelectorAll('.swatch-btn').forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
      });
      const labelEl = card.querySelector(`[data-variant-label="${prodId}"]`);
      const priceEl = card.querySelector(`[data-price-label="${prodId}"]`);
      if (labelEl) labelEl.textContent = prod.variants[idx].label;
      if (priceEl) priceEl.textContent = formatPrice(prod.variants[idx].price);
      return;
    }

    const addBtn = e.target.closest('[data-add-product]');
    if (addBtn) {
      const prodId = addBtn.dataset.addProduct;
      addToBag(prodId);
      addBtn.classList.add('is-added');
      setTimeout(() => addBtn.classList.remove('is-added'), 650);
    }
  }

  function updateCarouselProgress() {
    if (!productsTrack || !prodProgressBar) return;
    const maxScroll = productsTrack.scrollWidth - productsTrack.clientWidth;
    if (maxScroll <= 2) {
      prodProgressBar.style.width = '100%';
      prodProgressBar.style.transform = 'translateX(0)';
      return;
    }
    const visibleRatio = productsTrack.clientWidth / productsTrack.scrollWidth;
    const progress = productsTrack.scrollLeft / maxScroll;
    const barWidthPct = Math.max(32, visibleRatio * 100);
    const maxTranslatePct = ((100 - barWidthPct) / barWidthPct) * 100;
    prodProgressBar.style.width = `${barWidthPct}%`;
    prodProgressBar.style.transform = `translateX(${progress * maxTranslatePct}%)`;

    if (prodPrevBtn) prodPrevBtn.disabled = productsTrack.scrollLeft <= 4;
    if (prodNextBtn) prodNextBtn.disabled = productsTrack.scrollLeft >= maxScroll - 4;
  }

  /* ------------------------------------------------------------------------
     4. SHOPPING BAG DRAWER & TOAST NOTIFICATION
     ------------------------------------------------------------------------ */
  const cartBadge = document.getElementById('cart-badge');
  const cartDrawer = document.getElementById('cart-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const cartOpenBtn = document.getElementById('cart-open-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartItemsEl = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const checkoutBtn = document.getElementById('checkout-btn');
  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add('is-visible'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      setTimeout(() => {
        toastEl.hidden = true;
      }, 340);
    }, 2600);
  }

  function addToBag(productId) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    const variant = prod.variants[prod.selectedVariant];
    const key = `${prod.id}::${variant.label}`;
    const existing = bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({
        key,
        id: prod.id,
        title: prod.shortName,
        variant: variant.label,
        price: variant.price,
        image: prod.image,
        qty: 1
      });
    }
    renderBag();
    showToast(`${prod.shortName} added to your bag`);
  }

  function renderBag() {
    const totalQty = bag.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = bag.reduce((sum, i) => sum + i.price * i.qty, 0);

    if (cartBadge) {
      if (totalQty > 0) {
        cartBadge.hidden = false;
        cartBadge.textContent = String(totalQty);
        cartBadge.style.animation = 'none';
        // Retrigger spring pop
        void cartBadge.offsetWidth;
        cartBadge.style.animation = '';
      } else {
        cartBadge.hidden = true;
      }
    }

    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = formatPrice(subtotal);
    }

    if (!cartItemsEl) return;
    if (bag.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p class="serif-italic" style="font-size: 1.35rem; color: var(--ink-primary);">Your bag is calm &amp; empty</p>
          <span>Add a small-batch botanical formula to begin your ritual.</span>
        </div>
      `;
      return;
    }

    cartItemsEl.innerHTML = bag
      .map(
        (item) => `
        <div class="cart-item" data-bag-key="${item.key}">
          <img src="${item.image}" alt="${item.title}" class="cart-item__img" />
          <div class="cart-item__info">
            <div class="cart-item__title">${item.title}</div>
            <div class="cart-item__meta">${item.variant} &middot; ${formatPrice(item.price)}</div>
          </div>
          <div class="cart-item__qty">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-key="${item.key}" aria-label="Decrease quantity">&minus;</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-key="${item.key}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  function openBag() {
    if (!cartDrawer || !drawerBackdrop) return;
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('is-open');
      cartDrawer.classList.add('is-open');
      cartDrawer.setAttribute('aria-hidden', 'false');
    });
  }

  function closeBag() {
    if (!cartDrawer || !drawerBackdrop) return;
    drawerBackdrop.classList.remove('is-open');
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      drawerBackdrop.hidden = true;
    }, 380);
  }

  /* ------------------------------------------------------------------------
     5. LIVE PRODUCT SEARCH
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById('product-search');
  const searchDropdown = document.getElementById('search-dropdown');

  function setupSearch() {
    if (!searchInput || !searchDropdown) return;

    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchDropdown.hidden = true;
        return;
      }
      const matches = PRODUCTS.filter(
        (p) =>
          p.shortName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.variants.some((v) => v.label.toLowerCase().includes(q))
      );

      if (matches.length === 0) {
        searchDropdown.innerHTML = `<div style="padding:10px 12px;font-size:0.8rem;color:var(--ink-muted);">No matching CÉYLUNE rituals found.</div>`;
      } else {
        searchDropdown.innerHTML = matches
          .map(
            (m) => `
            <button type="button" class="search-result-item" data-search-pick="${m.id}">
              <img src="${m.image}" alt="${m.shortName}" />
              <span class="search-result-item__meta">
                <span class="search-result-item__name">${m.shortName}</span>
                <span class="search-result-item__price">${formatPrice(m.price)} &middot; Add or view</span>
              </span>
            </button>
          `
          )
          .join('');
      }
      searchDropdown.hidden = false;
    });

    searchDropdown.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-search-pick]');
      if (!btn) return;
      const id = btn.dataset.searchPick;
      searchDropdown.hidden = true;
      searchInput.value = '';
      const card = document.querySelector(`[data-card-id="${id}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
      addToBag(id);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar__search-wrap')) {
        searchDropdown.hidden = true;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. MANIFESTO WORD-BY-WORD SPLIT & SCROLL-SCRUBBED REVEAL + CARD EXPAND
     ------------------------------------------------------------------------ */
  const apothecaryCard = document.getElementById('apothecary-card');
  const manifestoText = document.getElementById('manifesto-text');
  let manifestoWords = [];

  function splitManifestoWords() {
    if (!manifestoText) return;
    const nodes = Array.from(manifestoText.childNodes);
    const frag = document.createDocumentFragment();

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'manifesto-word';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const words = node.textContent.trim().split(/\s+/);
        words.forEach((w, idx) => {
          const span = document.createElement('span');
          span.className = `${node.className} manifesto-word`;
          span.textContent = w;
          frag.appendChild(span);
          if (idx < words.length - 1) {
            frag.appendChild(document.createTextNode(' '));
          }
        });
      }
    });

    manifestoText.innerHTML = '';
    manifestoText.appendChild(frag);
    manifestoWords = Array.from(manifestoText.querySelectorAll('.manifesto-word'));
  }

  /* ------------------------------------------------------------------------
     7. SCROLL HANDLER: NAVBAR THEME, HERO PARALLAX & APOTHECARY SCRUB
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('hero');
  const heroImg = document.getElementById('hero-img');

  function onScrollFrame() {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;

    // 1. Adaptive Floating Pill Navbar
    if (navbar && heroSection) {
      const heroBottom = heroSection.offsetHeight - 80;
      const pastHero = scrollY > heroBottom;
      navbar.classList.toggle('navbar--scrolled', pastHero);
      navbar.classList.toggle('navbar--hero', !pastHero);
    }

    // 2. Subtle Hero Parallax
    if (heroImg && scrollY < vh) {
      heroImg.style.transform = `scale(1.03) translateY(${scrollY * 0.14}px)`;
    }

    // 3. Apothecary Card Width Expansion + Word-by-Word Scroll Lighting
    if (apothecaryCard && manifestoWords.length > 0) {
      const rect = apothecaryCard.getBoundingClientRect();
      // Expand progress: starts when top enters 92% vh, completes around 35% vh
      const expandProgress = Math.max(0, Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.58)));
      const widthPct = 68 + expandProgress * 32; // 68% -> 100%
      apothecaryCard.style.setProperty('--expand-width', `${widthPct.toFixed(2)}%`);

      // Word lighting progress: starts when top reaches 75% vh, finishes when top reaches 10% vh
      const wordProgress = Math.max(0, Math.min(1, (vh * 0.78 - rect.top) / (vh * 0.68)));
      const litCount = Math.floor(wordProgress * (manifestoWords.length + 2));
      manifestoWords.forEach((wordEl, idx) => {
        wordEl.classList.toggle('is-lit', idx < litCount);
      });
    }
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          onScrollFrame();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     8. INTERSECTION OBSERVERS: REVEALS, CURTAINS, COUNTERS & FANNED DECK
     ------------------------------------------------------------------------ */
  function setupObservers() {
    // General reveal-up & staggered ritual cards
    const revealEls = document.querySelectorAll('.reveal-up, .ritual-card');
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    // Plum Curtain Wipe Reveals (Best sellers & New Arrival)
    const curtainEls = document.querySelectorAll('[data-curtain]');
    const curtainObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            curtainObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.22 }
    );
    curtainEls.forEach((el) => curtainObs.observe(el));

    // Reviews Rating Counter (0.0 -> 4.9 and 0 -> 24,000)
    const reviewsPanel = document.getElementById('reviews-panel');
    const ratingCounter = document.getElementById('rating-counter');
    const reviewsCount = document.getElementById('reviews-count');
    if (reviewsPanel) {
      const ratingObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            animateValue(ratingCounter, 0.0, 4.9, 1550, (v) => v.toFixed(1));
            animateValue(reviewsCount, 0, 24000, 1550, (v) => Math.round(v).toLocaleString('en-US'));
            ratingObs.disconnect();
          }
        },
        { threshold: 0.28 }
      );
      ratingObs.observe(reviewsPanel);
    }

    // Fanned Commitment Cards Deck
    const fanDeck = document.getElementById('fan-deck');
    if (fanDeck) {
      const fanObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fanDeck.classList.add('is-fanned');
            fanObs.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      fanObs.observe(fanDeck);
    }
  }

  /* ------------------------------------------------------------------------
     9. CAROUSEL CONTROLS, QUICK-ADD BUTTONS & NEWSLETTER
     ------------------------------------------------------------------------ */
  function setupControls() {
    if (productsTrack) {
      productsTrack.addEventListener('click', handleProductsClick);
      productsTrack.addEventListener('scroll', updateCarouselProgress, { passive: true });
      window.addEventListener('resize', updateCarouselProgress);
    }

    if (prodPrevBtn && productsTrack) {
      prodPrevBtn.addEventListener('click', () => {
        productsTrack.scrollBy({ left: -productsTrack.clientWidth * 0.52, behavior: 'smooth' });
      });
    }
    if (prodNextBtn && productsTrack) {
      prodNextBtn.addEventListener('click', () => {
        productsTrack.scrollBy({ left: productsTrack.clientWidth * 0.52, behavior: 'smooth' });
      });
    }

    // Gallery buttons
    const galleryStrip = document.getElementById('gallery-strip');
    const galPrev = document.getElementById('gallery-prev');
    const galNext = document.getElementById('gallery-next');
    if (galleryStrip && galPrev && galNext) {
      galPrev.addEventListener('click', () => galleryStrip.scrollBy({ left: -320, behavior: 'smooth' }));
      galNext.addEventListener('click', () => galleryStrip.scrollBy({ left: 320, behavior: 'smooth' }));
    }

    // Bag Drawer events
    if (cartOpenBtn) cartOpenBtn.addEventListener('click', openBag);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeBag);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeBag);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeBag();
    });

    if (cartItemsEl) {
      cartItemsEl.addEventListener('click', (e) => {
        const qtyBtn = e.target.closest('.qty-btn');
        if (!qtyBtn) return;
        const key = qtyBtn.dataset.key;
        const delta = Number(qtyBtn.dataset.qtyDelta);
        const idx = bag.findIndex((i) => i.key === key);
        if (idx === -1) return;
        bag[idx].qty += delta;
        if (bag[idx].qty <= 0) bag.splice(idx, 1);
        renderBag();
      });
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (bag.length === 0) {
          showToast('Add a CÉYLUNE botanical ritual to your bag first');
          return;
        }
        closeBag();
        showToast('Thank you — preparing your CÉYLUNE small-batch order');
      });
    }

    // Feature "Shop now" & Ritual "Shop ->" buttons
    document.querySelectorAll('[data-add-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToBag(btn.dataset.addId);
        openBag();
      });
    });

    document.querySelectorAll('[data-quick-add]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const id = link.dataset.quickAdd;
        addToBag(id);
        const targetCard = document.querySelector(`[data-card-id="${id}"]`);
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
      });
    });

    // Account & Help buttons
    const accountBtn = document.getElementById('account-btn');
    if (accountBtn) {
      accountBtn.addEventListener('click', () => {
        showToast('CÉYLUNE Refill Club — member portal coming soon');
      });
    }

    document.querySelectorAll('[data-info-modal]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const kind = link.dataset.infoModal;
        const messages = {
          shipping: 'Complimentary carbon-neutral shipping on orders over $50',
          returns: '30-day gentle skin guarantee & free glass bottle return refills',
          contact: 'Apothecary concierge: hello@ceylune-botanicals.com'
        };
        showToast(messages[kind] || 'CÉYLUNE Apothecary Support');
      });
    });

    // Newsletter subscription
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterFeedback = document.getElementById('newsletter-feedback');
    if (newsletterForm && newsletterEmail && newsletterFeedback) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterEmail.value.trim();
        if (!email) return;
        newsletterFeedback.textContent = `Welcome to CÉYLUNE slow notes — subscribed as ${email}.`;
        newsletterFeedback.hidden = false;
        newsletterForm.reset();
        showToast('Subscribed to CÉYLUNE monthly slow notes');
      });
    }
  }

  /* ------------------------------------------------------------------------
     INITIALIZE
     ------------------------------------------------------------------------ */
  renderProducts();
  renderBag();
  splitManifestoWords();
  setupSearch();
  setupControls();
  setupObservers();
  updateCarouselProgress();
  onScrollFrame();
  runPreloader();
})();
