/* =========================================================
   MyStore — Cart, Delivery Calculation & Order State Engine
   Handles localStorage persistence, ₹449 free delivery & COD/UPI
   ========================================================= */

window.MyStoreState = (function () {
  const CART_KEY = "mystore_cart_v1";
  const ORDERS_KEY = "mystore_orders_v1";
  const FREE_MIN = (window.MYSTORE_CONFIG && window.MYSTORE_CONFIG.freeDeliveryMin) || 449;
  const DELIVERY_FEE = (window.MYSTORE_CONFIG && window.MYSTORE_CONFIG.deliveryCharge) || 25;

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent("mystore:cartUpdated"));
  }

  function getQty(productId) {
    const cart = loadCart();
    return Number(cart[String(productId)] || 0);
  }

  function addItem(productId) {
    const cart = loadCart();
    const key = String(productId);
    cart[key] = (cart[key] || 0) + 1;
    saveCart(cart);
    return cart[key];
  }

  function removeItem(productId) {
    const cart = loadCart();
    const key = String(productId);
    if (!cart[key]) return 0;
    if (cart[key] <= 1) {
      delete cart[key];
      saveCart(cart);
      return 0;
    }
    cart[key] -= 1;
    saveCart(cart);
    return cart[key];
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);
    window.dispatchEvent(new CustomEvent("mystore:cartUpdated"));
  }

  function getCartItemsDetailed() {
    const cart = loadCart();
    const products = window.MYSTORE_PRODUCTS || [];
    const items = [];

    Object.keys(cart).forEach((idStr) => {
      const qty = Number(cart[idStr]);
      if (qty <= 0) return;
      const product = products.find((p) => String(p.id) === idStr);
      if (product) {
        items.push({
          ...product,
          qty,
          lineTotal: product.price * qty,
          lineMrp: product.mrp * qty
        });
      }
    });
    return items;
  }

  function getSummary() {
    const items = getCartItemsDetailed();
    const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
    const subTotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    const mrpTotal = items.reduce((sum, i) => sum + i.lineMrp, 0);
    const savings = Math.max(0, mrpTotal - subTotal);
    const isFreeDelivery = subTotal >= FREE_MIN || subTotal === 0;
    const deliveryFee = isFreeDelivery ? 0 : DELIVERY_FEE;
    const grandTotal = subTotal + deliveryFee;
    const remainingForFree = Math.max(0, FREE_MIN - subTotal);

    return {
      items,
      itemCount,
      subTotal,
      mrpTotal,
      savings,
      isFreeDelivery,
      deliveryFee,
      grandTotal,
      remainingForFree,
      freeDeliveryMin: FREE_MIN
    };
  }

  // Orders History (Phase 1 local demo — Phase 2 me api/orders.php se judega)
  function getOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function placeOrder(details) {
    const summary = getSummary();
    if (summary.itemCount === 0) return null;

    const orders = getOrders();
    const order = {
      id: "MS" + Date.now().toString().slice(-6),
      createdAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      status: "Order Placed",
      eta: "10–15 mins",
      customerName: details.name,
      phone: details.phone,
      address: details.address,
      pincode: details.pincode || "844503",
      paymentMethod: details.paymentMethod || "COD",
      items: summary.items,
      subTotal: summary.subTotal,
      deliveryFee: summary.deliveryFee,
      grandTotal: summary.grandTotal
    };

    orders.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    clearCart();
    return order;
  }

  return {
    getQty,
    addItem,
    removeItem,
    clearCart,
    getCartItemsDetailed,
    getSummary,
    getOrders,
    placeOrder
  };
})();