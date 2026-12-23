/* =========================================================
   BAZAARO / MyStore — Shared UI Renderer & Interactions
   Header, Product Cards, Floating Cart Bar, Bottom Nav
   ========================================================= */

window.MyStoreUI = (function () {
  const cfg = window.MYSTORE_CONFIG || {
    appName: "BAZAARO",
    location: "Bidupur, Vaishali, Bihar",
    pincode: "844503",
    deliveryEta: "10–15 mins",
    timing: "6 AM – 9 PM Daily",
    freeDeliveryMin: 449
  };

  // Safe HTML escaping (Fixed single-quote syntax)
  function esc(str) {
    return String(str)
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, """)
      .replace(/'/g, "'");
  }

  // Render Top Header (Yellow-to-White)
  function renderHeader(options = {}) {
    const showSearch = options.showSearch !== false;
    const searchQuery = options.searchQuery || "";
    const isSearchPage = Boolean(options.isSearchPage);

    return `
      <header class="top-header">
        <div class="header-meta">
          <div class="delivery-info">
            <div class="delivery-eta">
              ${esc(cfg.deliveryEta)}
              <span class="brand-pill">${esc(cfg.appName)}</span>
            </div>
            <div class="delivery-location">📍 ${esc(cfg.location)} – ${esc(cfg.pincode)}</div>
          </div>
          <div class="header-timing">
            <a href="profile.html" class="profile-btn" title="Account">👤</a>
          </div>
        </div>
        ${
          showSearch
            ? `
          <form class="search-bar-wrap" action="search.html" method="GET" ${isSearchPage ? 'id="searchForm"' : ""}>
            <span class="search-icon">🔍</span>
            <input
              type="text"
              name="q"
              id="globalSearchInput"
              value="${esc(searchQuery)}"
              placeholder="Search atta, rice, oil, snacks, milk..."
              autocomplete="off"
              ${!isSearchPage ? 'readonly onclick="window.location.href=\'search.html\'"' : ""}
            />
          </form>
        `
            : ""
        }
      </header>
      <div class="offer-strip">
        🚚 Free Delivery above ₹${cfg.freeDeliveryMin} • ⏰ ${esc(cfg.timing)} • 💵 COD & UPI
      </div>
    `;
  }

  // Render Product Card (3-Column Grid Style)
  function renderProductCard(product) {
    const qty = window.MyStoreState ? window.MyStoreState.getQty(product.id) : 0;

    return `
      <article class="product-card" data-product-id="${product.id}">
        ${product.badge ? `<span class="discount-badge">${esc(product.badge)}</span>` : ""}
        <a href="product.html?id=${product.id}" class="product-img-wrap" aria-label="${esc(product.name)}">
          <span>${product.icon || "🛒"}</span>
        </a>
        <div class="product-unit">${esc(product.unit)}</div>
        <a href="product.html?id=${product.id}" class="product-name">${esc(product.name)}</a>
        <div class="product-footer">
          <div class="price-row">
            <span class="price-now">₹${product.price}</span>
            ${product.mrp > product.price ? `<span class="price-mrp">₹${product.mrp}</span>` : ""}
          </div>
          <div class="cart-action-slot" data-slot-id="${product.id}">
            ${renderActionControl(product.id, qty)}
          </div>
        </div>
      </article>
    `;
  }

  // Green ADD button OR - 1 + Quantity Pill
  function renderActionControl(productId, qty) {
    if (qty > 0) {
      return `
        <div class="qty-pill">
          <button type="button" class="qty-btn" data-action="dec" data-id="${productId}" aria-label="Decrease">−</button>
          <span>${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${productId}" aria-label="Increase">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="btn-add" data-action="add" data-id="${productId}">ADD</button>
    `;
  }

  // Render Floating Cart Bar
  function renderFloatingCartBar() {
    const summary = window.MyStoreState
      ? window.MyStoreState.getSummary()
      : { itemCount: 0, grandTotal: 0 };
    const hiddenClass = summary.itemCount === 0 ? "hidden" : "";
    return `
      <a href="cart.html" id="floatingCartBar" class="floating-cart-bar ${hiddenClass}">
        <div class="fcb-left">
          <span class="fcb-count">${summary.itemCount} item${summary.itemCount > 1 ? "s" : ""}</span>
          <span class="fcb-total">₹${summary.grandTotal}</span>
        </div>
        <div class="fcb-cta">View Cart →</div>
      </a>
    `;
  }

  // Render Fixed Bottom Navigation (Home, Categories, Credit, More)
  function renderBottomNav(activeKey) {
    const items = [
      { key: "home", label: "Home", icon: "🏠", href: "index.html" },
      { key: "categories", label: "Categories", icon: "🗂️", href: "categories.html" },
      { key: "credit", label: "Credit", icon: "💳", href: "credit.html" },
      { key: "more", label: "More", icon: "☰", href: "profile.html" }
    ];

    return `
      <nav class="bottom-nav" aria-label="Bottom Navigation">
        ${items
          .map(
            (item) => `
          <a href="${item.href}" class="nav-item ${activeKey === item.key ? "active" : ""}">
            <span class="nav-icon">${item.icon}</span>
            <span>${item.label}</span>
          </a>
        `
          )
          .join("")}
      </nav>
    `;
  }

  // Refresh all ADD / - 1 + slots & Floating Cart Bar on screen
  function syncCartUI() {
    if (!window.MyStoreState) return;
    document.querySelectorAll(".cart-action-slot").forEach((slot) => {
      const id = slot.getAttribute("data-slot-id");
      const qty = window.MyStoreState.getQty(id);
      slot.innerHTML = renderActionControl(id, qty);
    });

    const bar = document.getElementById("floatingCartBar");
    if (bar) {
      const summary = window.MyStoreState.getSummary();
      if (summary.itemCount === 0) {
        bar.classList.add("hidden");
      } else {
        bar.classList.remove("hidden");
        const countEl = bar.querySelector(".fcb-count");
        const totalEl = bar.querySelector(".fcb-total");
        if (countEl) countEl.textContent = `${summary.itemCount} item${summary.itemCount > 1 ? "s" : ""}`;
        if (totalEl) totalEl.textContent = `₹${summary.grandTotal}`;
      }
    }
  }

  // Global click delegation for ADD, +, - buttons
  function bindGlobalEvents() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn || !window.MyStoreState) return;

      const action = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id");
      if (!id) return;

      if (action === "add" || action === "inc") {
        window.MyStoreState.addItem(id);
      } else if (action === "dec") {
        window.MyStoreState.removeItem(id);
      }
    });

    window.addEventListener("mystore:cartUpdated", syncCartUI);
  }

  bindGlobalEvents();

  return {
    esc,
    renderHeader,
    renderProductCard,
    renderActionControl,
    renderFloatingCartBar,
    renderBottomNav,
    syncCartUI
  };
})();
