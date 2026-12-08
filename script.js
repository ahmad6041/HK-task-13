document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('footer-year').textContent = new Date().getFullYear();

      /* ----------------------------------------------------------------------
         1. Multi-Currency Rates Relative to Base PKR (1 PKR -> Target)
         ---------------------------------------------------------------------- */
      const CURRENCIES = {
        PKR: { code: 'PKR', symbol: 'Rs. ', rate: 1, decimals: 0, label: 'PKR (Rs.)' },
        USD: { code: 'USD', symbol: '$', rate: 1 / 278.5, decimals: 2, label: 'USD ($)' },
        EUR: { code: 'EUR', symbol: '€', rate: 1 / 302.0, decimals: 2, label: 'EUR (€)' },
        GBP: { code: 'GBP', symbol: '£', rate: 1 / 354.0, decimals: 2, label: 'GBP (£)' },
        AED: { code: 'AED', symbol: 'AED ', rate: 1 / 75.8, decimals: 2, label: 'AED (AED)' }
      };

      const FREE_SHIPPING_THRESHOLD_PKR = 20000;
      const FLAT_SHIPPING_FEE_PKR = 500;

      /* ----------------------------------------------------------------------
         2. 8 Curated Tech & Lifestyle Products (Base Prices in PKR + Inline SVGs)
         ---------------------------------------------------------------------- */
      const PRODUCTS = [
        {
          id: 'prod-headphones',
          name: 'Wireless Noise-Canceling Headphones',
          category: 'Audio',
          pricePKR: 24500,
          description: 'Hybrid active noise cancellation with 40-hour battery life and spatial studio drivers.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 66V58C24 38.118 40.118 22 60 22C79.882 22 96 38.118 96 58V66" stroke="#00B4D8" stroke-width="8" stroke-linecap="round"/>
                  <rect x="16" y="58" width="20" height="36" rx="10" fill="#E0F7FA" stroke="#0077B6" stroke-width="4"/>
                  <rect x="84" y="58" width="20" height="36" rx="10" fill="#E0F7FA" stroke="#0077B6" stroke-width="4"/>
                  <path d="M44 24C54 21 66 21 76 24" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
                </svg>`
        },
        {
          id: 'prod-keyboard',
          name: 'Mechanical RGB Keyboard',
          category: 'Workspace',
          pricePKR: 16800,
          description: 'Hot-swappable tactile switches, CNC aluminum frame, and per-key cyan backlighting.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="12" y="34" width="96" height="52" rx="10" fill="#103559" stroke="#00B4D8" stroke-width="4"/>
                  <rect x="22" y="44" width="12" height="10" rx="2.5" fill="#00B4D8"/>
                  <rect x="38" y="44" width="12" height="10" rx="2.5" fill="#E0F7FA"/>
                  <rect x="54" y="44" width="12" height="10" rx="2.5" fill="#E0F7FA"/>
                  <rect x="70" y="44" width="12" height="10" rx="2.5" fill="#E0F7FA"/>
                  <rect x="86" y="44" width="12" height="10" rx="2.5" fill="#00B4D8"/>
                  <rect x="22" y="58" width="16" height="10" rx="2.5" fill="#E0F7FA"/>
                  <rect x="42" y="58" width="12" height="10" rx="2.5" fill="#E0F7FA"/>
                  <rect x="58" y="58" width="12" height="10" rx="2.5" fill="#E0F7FA"/>
                  <rect x="74" y="58" width="24" height="10" rx="2.5" fill="#00B4D8"/>
                  <rect x="34" y="72" width="52" height="8" rx="3" fill="#00B4D8"/>
                </svg>`
        },
        {
          id: 'prod-mouse',
          name: 'Ergonomic Wireless Mouse',
          category: 'Workspace',
          pricePKR: 8500,
          description: '26,000 DPI optical sensor, ultra-light 58g shell, and dual Bluetooth / 2.4GHz wireless.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="36" y="18" width="48" height="84" rx="24" fill="#E0F7FA" stroke="#00B4D8" stroke-width="5"/>
                  <line x1="60" y1="18" x2="60" y2="52" stroke="#0077B6" stroke-width="3.5"/>
                  <line x1="36" y1="52" x2="84" y2="52" stroke="#0077B6" stroke-width="3.5"/>
                  <rect x="56" y="30" width="8" height="14" rx="4" fill="#0077B6"/>
                </svg>`
        },
        {
          id: 'prod-watch',
          name: 'Smart Fitness Watch Pro',
          category: 'Wearables',
          pricePKR: 32000,
          description: 'AMOLED sapphire display, dual-band GPS, heart-rate & SpO2 telemetry, 14-day endurance.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="44" y="12" width="32" height="22" rx="6" fill="#0077B6"/>
                  <rect x="44" y="86" width="32" height="22" rx="6" fill="#0077B6"/>
                  <rect x="32" y="30" width="56" height="60" rx="16" fill="#051526" stroke="#00B4D8" stroke-width="5"/>
                  <circle cx="60" cy="60" r="18" stroke="#00B4D8" stroke-width="3.5" stroke-dasharray="78 24"/>
                  <polyline points="60 49 60 60 68 65" stroke="#E0F7FA" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>`
        },
        {
          id: 'prod-hub',
          name: 'USB-C 7-in-1 Hub Adapter',
          category: 'Workspace',
          pricePKR: 6200,
          description: '4K 60Hz HDMI output, 100W Power Delivery pass-through, Gigabit Ethernet, and SD card slots.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 60H36" stroke="#00B4D8" stroke-width="6" stroke-linecap="round"/>
                  <rect x="10" y="52" width="12" height="16" rx="3" fill="#E0F7FA"/>
                  <rect x="36" y="36" width="72" height="48" rx="10" fill="#103559" stroke="#00B4D8" stroke-width="4"/>
                  <rect x="48" y="48" width="16" height="8" rx="2" fill="#00B4D8"/>
                  <rect x="70" y="48" width="16" height="8" rx="2" fill="#00B4D8"/>
                  <rect x="48" y="64" width="22" height="8" rx="2" fill="#E0F7FA"/>
                  <circle cx="86" cy="68" r="4" fill="#10B981"/>
                </svg>`
        },
        {
          id: 'prod-mic',
          name: 'Studio Condenser Microphone',
          category: 'Audio',
          pricePKR: 19500,
          description: 'Cardioid broadcast capsule, zero-latency headphone monitor jack, and shock-mount stand.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="46" y="20" width="28" height="48" rx="14" fill="#E0F7FA" stroke="#00B4D8" stroke-width="4"/>
                  <line x1="46" y1="36" x2="74" y2="36" stroke="#0077B6" stroke-width="3"/>
                  <line x1="46" y1="46" x2="74" y2="46" stroke="#0077B6" stroke-width="3"/>
                  <path d="M34 52C34 66.359 45.641 78 60 78C74.359 78 86 66.359 86 52" stroke="#00B4D8" stroke-width="4.5" stroke-linecap="round"/>
                  <line x1="60" y1="78" x2="60" y2="98" stroke="#00B4D8" stroke-width="4.5"/>
                  <line x1="40" y1="98" x2="80" y2="98" stroke="#E0F7FA" stroke-width="5" stroke-linecap="round"/>
                </svg>`
        },
        {
          id: 'prod-ssd',
          name: 'Portable SSD 1TB NVMe',
          category: 'Workspace',
          pricePKR: 28000,
          description: '1,050 MB/s read speeds, IP65 drop-resistant anodized body, and USB 3.2 Gen 2 Type-C cable.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="34" y="18" width="52" height="84" rx="12" fill="#103559" stroke="#00B4D8" stroke-width="4.5"/>
                  <path d="M46 36H74M46 48H66" stroke="#E0F7FA" stroke-width="4" stroke-linecap="round"/>
                  <circle cx="60" cy="78" r="7" fill="#00B4D8"/>
                  <rect x="52" y="102" width="16" height="6" rx="2" fill="#E0F7FA"/>
                </svg>`
        },
        {
          id: 'prod-stand',
          name: 'Aluminum Laptop Stand',
          category: 'Workspace',
          pricePKR: 5400,
          description: 'Ergonomic 18-degree elevation, open-air thermal ventilation, and anti-slip silicone pads.',
          svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 86H98" stroke="#00B4D8" stroke-width="6" stroke-linecap="round"/>
                  <path d="M30 86L84 42" stroke="#E0F7FA" stroke-width="6" stroke-linecap="round"/>
                  <path d="M74 50V86" stroke="#0077B6" stroke-width="5" stroke-linecap="round"/>
                  <path d="M24 38L86 38" stroke="#00B4D8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
                </svg>`
        }
      ];

      /* ----------------------------------------------------------------------
         3. LocalStorage Persistence Keys & Initial State
         ---------------------------------------------------------------------- */
      const STORAGE_CART_KEY = 'apexgear_cart_items_v1';
      const STORAGE_CURRENCY_KEY = 'apexgear_selected_currency_v1';

      let selectedCategory = 'All';
      let currentCurrency = 'PKR';
      let cart = []; // Array of { id: string, quantity: number }

      function loadPersistedState() {
        try {
          const savedCurrency = localStorage.getItem(STORAGE_CURRENCY_KEY);
          if (savedCurrency && CURRENCIES[savedCurrency]) {
            currentCurrency = savedCurrency;
          }

          const savedCart = JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || '[]');
          if (Array.isArray(savedCart)) {
            cart = savedCart.filter(
              (entry) =>
                entry &&
                typeof entry.id === 'string' &&
                Number.isInteger(entry.quantity) &&
                entry.quantity >= 1 &&
                PRODUCTS.some((p) => p.id === entry.id)
            );
          }
        } catch (err) {
          cart = [];
          currentCurrency = 'PKR';
        }
      }

      function saveCartState() {
        try {
          localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
        } catch (err) {
          // Ignore storage quota errors in sandboxed iframes
        }
      }

      function saveCurrencyState() {
        try {
          localStorage.setItem(STORAGE_CURRENCY_KEY, currentCurrency);
        } catch (err) {
          // Ignore storage errors
        }
      }

      /* ----------------------------------------------------------------------
         4. Currency Conversion & Formatting Helper
         ---------------------------------------------------------------------- */
      function formatPriceFromPKR(amountInPKR) {
        const cfg = CURRENCIES[currentCurrency] || CURRENCIES.PKR;
        const converted = amountInPKR * cfg.rate;
        const formattedNumber = converted.toLocaleString('en-US', {
          minimumFractionDigits: cfg.decimals,
          maximumFractionDigits: cfg.decimals
        });
        return `${cfg.symbol}${formattedNumber}`;
      }

      /* ----------------------------------------------------------------------
         5. DOM Element References
         ---------------------------------------------------------------------- */
      const productGrid = document.getElementById('product-grid');
      const categoryButtons = document.querySelectorAll('.cat-pill');
      const currencySelect = document.getElementById('currency-select');
      const rateInfoText = document.getElementById('rate-info-text');

      const headerCartBadge = document.getElementById('header-cart-badge');
      const sidebarItemCount = document.getElementById('sidebar-item-count');
      const cartToggleBtn = document.getElementById('cart-toggle-btn');
      const cartSidebar = document.getElementById('cart-sidebar');
      const cartBackdrop = document.getElementById('cart-backdrop');
      const mobileCloseCartBtn = document.getElementById('mobile-close-cart');

      const clearCartBtn = document.getElementById('clear-cart-btn');
      const shippingBanner = document.getElementById('shipping-banner');
      const cartItemsList = document.getElementById('cart-items-list');
      const summaryTotalItems = document.getElementById('summary-total-items');
      const summarySubtotal = document.getElementById('summary-subtotal');
      const summaryShipping = document.getElementById('summary-shipping');
      const summaryGrandTotal = document.getElementById('summary-grand-total');
      const checkoutBtn = document.getElementById('checkout-btn');

      // Checkout Modal References
      const checkoutModalBackdrop = document.getElementById('checkout-modal-backdrop');
      const modalCloseBtn = document.getElementById('modal-close-btn');
      const modalCancelBtn = document.getElementById('modal-cancel-btn');
      const modalConfirmBtn = document.getElementById('modal-confirm-btn');
      const modalOrderId = document.getElementById('modal-order-id');
      const modalCurrencyLabel = document.getElementById('modal-currency-label');
      const modalOrderItems = document.getElementById('modal-order-items');
      const modalSubtotal = document.getElementById('modal-subtotal');
      const modalShipping = document.getElementById('modal-shipping');
      const modalGrandTotal = document.getElementById('modal-grand-total');
      const orderSuccessBanner = document.getElementById('order-success-banner');

      /* ----------------------------------------------------------------------
         6. Render Product Catalog
         ---------------------------------------------------------------------- */
      function renderProducts() {
        const visibleProducts =
          selectedCategory === 'All'
            ? PRODUCTS
            : PRODUCTS.filter((product) => product.category === selectedCategory);

        productGrid.innerHTML = visibleProducts
          .map(
            (product) => `
            <article class="product-card" data-product-id="${product.id}">
              <div class="product-visual">
                <span class="product-cat-badge">${product.category}</span>
                ${product.svg}
              </div>
              <div class="product-body">
                <h2 class="product-title">${product.name}</h2>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                  <span class="product-price">${formatPriceFromPKR(product.pricePKR)}</span>
                  <button
                    type="button"
                    class="add-to-cart-btn"
                    data-add-id="${product.id}"
                    aria-label="Add ${product.name} to cart"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </article>
          `
          )
          .join('');
      }

      /* ----------------------------------------------------------------------
         7. Calculate Totals & Render Shopping Cart
         ---------------------------------------------------------------------- */
      function calculateCartMetrics() {
        const detailedItems = cart
          .map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.id);
            if (!product) return null;
            return {
              ...product,
              quantity: item.quantity,
              subtotalPKR: product.pricePKR * item.quantity
            };
          })
          .filter(Boolean);

        const totalQuantity = detailedItems.reduce((sum, item) => sum + item.quantity, 0);
        const subtotalPKR = detailedItems.reduce((sum, item) => sum + item.subtotalPKR, 0);
        const shippingPKR =
          subtotalPKR === 0 || subtotalPKR >= FREE_SHIPPING_THRESHOLD_PKR
            ? 0
            : FLAT_SHIPPING_FEE_PKR;
        const grandTotalPKR = subtotalPKR + shippingPKR;

        return {
          detailedItems,
          totalQuantity,
          subtotalPKR,
          shippingPKR,
          grandTotalPKR
        };
      }

      function renderCart() {
        const { detailedItems, totalQuantity, subtotalPKR, shippingPKR, grandTotalPKR } =
          calculateCartMetrics();

        // Update Header & Sidebar Counts
        headerCartBadge.textContent = totalQuantity;
        sidebarItemCount.textContent = totalQuantity;
        summaryTotalItems.textContent = totalQuantity;

        // Enable / Disable Clear & Checkout Buttons
        const hasItems = detailedItems.length > 0;
        clearCartBtn.disabled = !hasItems;
        checkoutBtn.disabled = !hasItems;

        // Update Free Shipping Banner
        if (!hasItems) {
          shippingBanner.classList.remove('is-unlocked');
          shippingBanner.textContent = `Free Express Delivery on orders above ${formatPriceFromPKR(FREE_SHIPPING_THRESHOLD_PKR)}`;
        } else if (subtotalPKR >= FREE_SHIPPING_THRESHOLD_PKR) {
          shippingBanner.classList.add('is-unlocked');
          shippingBanner.textContent = '✓ You unlocked Free Express Delivery!';
        } else {
          const remainingPKR = FREE_SHIPPING_THRESHOLD_PKR - subtotalPKR;
          shippingBanner.classList.remove('is-unlocked');
          shippingBanner.textContent = `Add ${formatPriceFromPKR(remainingPKR)} more for Free Express Delivery!`;
        }

        // Render Empty State or Cart Line Items
        if (!hasItems) {
          cartItemsList.innerHTML = `
            <div class="empty-cart-box">
              <div class="empty-cart-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
              </div>
              <h3 class="empty-cart-title">Your cart is empty</h3>
              <p class="empty-cart-text">Add items from the catalog to get started.</p>
            </div>
          `;
        } else {
          cartItemsList.innerHTML = detailedItems
            .map(
              (item) => `
              <div class="cart-item" data-cart-id="${item.id}">
                <div class="cart-thumb" aria-hidden="true">${item.svg}</div>
                <div class="cart-item-details">
                  <div class="cart-item-top">
                    <div>
                      <div class="cart-item-name">${item.name}</div>
                      <div class="cart-unit-price">${formatPriceFromPKR(item.pricePKR)} each</div>
                    </div>
                    <button
                      type="button"
                      class="remove-item-btn"
                      data-remove-id="${item.id}"
                      aria-label="Remove ${item.name} from cart"
                      title="Remove item"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>

                  <div class="cart-item-bottom">
                    <div class="qty-stepper" role="group" aria-label="Quantity for ${item.name}">
                      <button
                        type="button"
                        class="qty-btn"
                        data-qty-action="decrease"
                        data-id="${item.id}"
                        aria-label="Decrease quantity"
                        ${item.quantity <= 1 ? 'disabled' : ''}
                      >&minus;</button>
                      <span class="qty-value">${item.quantity}</span>
                      <button
                        type="button"
                        class="qty-btn"
                        data-qty-action="increase"
                        data-id="${item.id}"
                        aria-label="Increase quantity"
                      >+</button>
                    </div>
                    <span class="cart-item-subtotal">${formatPriceFromPKR(item.subtotalPKR)}</span>
                  </div>
                </div>
              </div>
            `
            )
            .join('');
        }

        // Update Summary Totals
        summarySubtotal.textContent = formatPriceFromPKR(subtotalPKR);
        summaryShipping.textContent =
          hasItems && shippingPKR === 0 ? 'FREE' : formatPriceFromPKR(shippingPKR);
        summaryGrandTotal.textContent = formatPriceFromPKR(grandTotalPKR);
      }

      /* ----------------------------------------------------------------------
         8. Cart Operations (Add, Update Quantity, Remove, Clear)
         ---------------------------------------------------------------------- */
      function pulseCartBadge() {
        headerCartBadge.classList.remove('is-pop');
        void headerCartBadge.offsetWidth;
        headerCartBadge.classList.add('is-pop');
        setTimeout(() => headerCartBadge.classList.remove('is-pop'), 260);
      }

      function addToCart(productId, triggerBtn = null) {
        const existingItem = cart.find((item) => item.id === productId);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({ id: productId, quantity: 1 });
        }

        saveCartState();
        renderCart();
        pulseCartBadge();

        // Instant Button Feedback ('Added ✓')
        if (triggerBtn) {
          const originalHTML = triggerBtn.innerHTML;
          triggerBtn.classList.add('is-added');
          triggerBtn.innerHTML = `<span>Added &check;</span>`;
          setTimeout(() => {
            triggerBtn.classList.remove('is-added');
            triggerBtn.innerHTML = originalHTML;
          }, 850);
        }
      }

      function updateItemQuantity(productId, delta) {
        const item = cart.find((entry) => entry.id === productId);
        if (!item) return;

        // Prevent quantity from going below 1
        const nextQuantity = Math.max(1, item.quantity + delta);
        if (nextQuantity === item.quantity) return;

        item.quantity = nextQuantity;
        saveCartState();
        renderCart();
      }

      function removeCartItem(productId) {
        cart = cart.filter((entry) => entry.id !== productId);
        saveCartState();
        renderCart();
      }

      function clearAllCartItems() {
        cart = [];
        saveCartState();
        renderCart();
      }

      /* ----------------------------------------------------------------------
         9. Currency Switcher & Category Filter Event Handlers
         ---------------------------------------------------------------------- */
      function updateCurrencyIndicator() {
        const cfg = CURRENCIES[currentCurrency];
        if (currentCurrency === 'PKR') {
          rateInfoText.textContent = 'Base Currency: PKR (Rs.)';
        } else {
          const oneUnitInPKR = Math.round(1 / cfg.rate);
          rateInfoText.textContent = `Active Currency: ${cfg.label} • 1 ${cfg.code} ≈ Rs. ${oneUnitInPKR}`;
        }
      }

      currencySelect.addEventListener('change', (e) => {
        const nextCurrency = e.target.value;
        if (!CURRENCIES[nextCurrency]) return;
        currentCurrency = nextCurrency;
        saveCurrencyState();
        updateCurrencyIndicator();
        renderProducts();
        renderCart();
      });

      categoryButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.category;
          if (cat === selectedCategory) return;
          selectedCategory = cat;

          categoryButtons.forEach((pill) => {
            const active = pill.dataset.category === selectedCategory;
            pill.classList.toggle('is-active', active);
            pill.setAttribute('aria-pressed', String(active));
          });

          renderProducts();
        });
      });

      // Delegate Add to Cart Clicks
      productGrid.addEventListener('click', (e) => {
        const addBtn = e.target.closest('[data-add-id]');
        if (addBtn) {
          addToCart(addBtn.dataset.addId, addBtn);
        }
      });

      // Delegate Quantity (+/-) and Remove Item Clicks inside Cart
      cartItemsList.addEventListener('click', (e) => {
        const qtyBtn = e.target.closest('[data-qty-action]');
        if (qtyBtn) {
          const delta = qtyBtn.dataset.qtyAction === 'increase' ? 1 : -1;
          updateItemQuantity(qtyBtn.dataset.id, delta);
          return;
        }

        const removeBtn = e.target.closest('[data-remove-id]');
        if (removeBtn) {
          removeCartItem(removeBtn.dataset.removeId);
        }
      });

      clearCartBtn.addEventListener('click', clearAllCartItems);

      /* ----------------------------------------------------------------------
         10. Mobile Slide-Over Cart Drawer Controls
         ---------------------------------------------------------------------- */
      function openMobileCartDrawer() {
        cartSidebar.classList.add('is-drawer-open');
        cartBackdrop.classList.add('is-visible');
        document.body.style.overflow = 'hidden';
      }

      function closeMobileCartDrawer() {
        cartSidebar.classList.remove('is-drawer-open');
        cartBackdrop.classList.remove('is-visible');
        document.body.style.overflow = '';
      }

      cartToggleBtn.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          openMobileCartDrawer();
        } else {
          cartSidebar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });

      mobileCloseCartBtn.addEventListener('click', closeMobileCartDrawer);
      cartBackdrop.addEventListener('click', closeMobileCartDrawer);

      /* ----------------------------------------------------------------------
         11. Checkout Order Summary Modal
         ---------------------------------------------------------------------- */
      function openCheckoutModal() {
        const { detailedItems, subtotalPKR, shippingPKR, grandTotalPKR } = calculateCartMetrics();
        if (detailedItems.length === 0) return;

        closeMobileCartDrawer();

        const randomOrderNum = Math.floor(10000 + Math.random() * 90000);
        modalOrderId.textContent = `#APX-${randomOrderNum}`;
        modalCurrencyLabel.textContent = CURRENCIES[currentCurrency].label;

        modalOrderItems.innerHTML = detailedItems
          .map(
            (item) => `
            <div class="order-row">
              <div>
                <div class="order-row-title">${item.name}</div>
                <div class="order-row-qty">Qty: ${item.quantity} &times; ${formatPriceFromPKR(item.pricePKR)}</div>
              </div>
              <div class="order-row-price">${formatPriceFromPKR(item.subtotalPKR)}</div>
            </div>
          `
          )
          .join('');

        modalSubtotal.textContent = formatPriceFromPKR(subtotalPKR);
        modalShipping.textContent = shippingPKR === 0 ? 'FREE' : formatPriceFromPKR(shippingPKR);
        modalGrandTotal.textContent = formatPriceFromPKR(grandTotalPKR);

        orderSuccessBanner.classList.remove('is-visible');
        modalConfirmBtn.disabled = false;
        modalConfirmBtn.textContent = 'Confirm Order';

        checkoutModalBackdrop.hidden = false;
        void checkoutModalBackdrop.offsetWidth;
        checkoutModalBackdrop.classList.add('is-open');
        modalConfirmBtn.focus();
      }

      function closeCheckoutModal() {
        checkoutModalBackdrop.classList.remove('is-open');
        setTimeout(() => {
          checkoutModalBackdrop.hidden = true;
        }, 240);
      }

      checkoutBtn.addEventListener('click', openCheckoutModal);
      modalCloseBtn.addEventListener('click', closeCheckoutModal);
      modalCancelBtn.addEventListener('click', closeCheckoutModal);

      checkoutModalBackdrop.addEventListener('click', (e) => {
        if (e.target === checkoutModalBackdrop) {
          closeCheckoutModal();
        }
      });

      modalConfirmBtn.addEventListener('click', () => {
        orderSuccessBanner.classList.add('is-visible');
        modalConfirmBtn.disabled = true;
        modalConfirmBtn.textContent = 'Order Placed ✓';
        clearAllCartItems();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (!checkoutModalBackdrop.hidden) {
            closeCheckoutModal();
          } else if (cartSidebar.classList.contains('is-drawer-open')) {
            closeMobileCartDrawer();
          }
        }
      });

      /* ----------------------------------------------------------------------
         12. Initialize Storefront
         ---------------------------------------------------------------------- */
      loadPersistedState();
      currencySelect.value = currentCurrency;
      updateCurrencyIndicator();
      renderProducts();
      renderCart();
    });
  