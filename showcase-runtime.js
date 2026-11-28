(async () => {
  "use strict";
  const localProducts = Array.isArray(window.TENNISPRO_PRODUCTS) ? window.TENNISPRO_PRODUCTS : [];
  let allProducts = localProducts;
  try {
    const response = await fetch("/api/products", {cache:"no-store"});
    if (response.ok) {
      const serverProducts = await response.json();
      allProducts = serverProducts.map(product => {
        const local = localProducts.find(item => item.name === product.name) || localProducts.find(item => Number(item.id) === Number(product.id)) || {};
        return {...local, ...product, modelAsset: local.modelAsset || (String(product.model_url || "").toLowerCase().endsWith(".glb") ? product.model_url : null)};
      });
      window.TENNISPRO_PRODUCTS = allProducts;
    }
  } catch (_) { /* Static fallback remains available for a design-only preview. */ }
  const products = allProducts.filter(p => p.status === "approved");
  const CART_KEY = "tennispro_showcase_cart_v1";
  const ORDERS_KEY = "tennispro_showcase_orders_v1";
  const fa = value => Number(value || 0).toLocaleString("fa-IR");
  const money = value => `${fa(value)} تومان`;
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch (_) { return fallback; } };
  let cart = read(CART_KEY, []);
  if (!Array.isArray(cart)) cart = [];
  cart = cart.filter(item => item && Number.isInteger(Number(item.id)) && Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0).map(item => ({id:Number(item.id), quantity:Number(item.quantity)})).filter(item => products.some(p => p.id === item.id && p.stock > 0)).map(item => ({...item, quantity:Math.min(item.quantity, products.find(p => p.id === item.id).stock)}));
  let orders = read(ORDERS_KEY, []);
  if (!Array.isArray(orders)) orders = [];
  let selectedProduct = null;
  let activeCategory = "";
  let activeBrand = "";
  let searchTerm = "";
  let sortMode = "featured";

  function notify(message) {
    let toast = document.querySelector(".toast");
    if (!toast) { document.body.insertAdjacentHTML("beforeend", '<div class="toast" role="status" aria-live="polite"></div>'); toast = document.querySelector(".toast"); }
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => toast.classList.remove("show"), 2500);
  }
  function navigate(id) {
    document.querySelectorAll("main.content .view").forEach(view => view.classList.toggle("active", view.id === id));
    history.replaceState(null, "", `${location.pathname}#${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (id === "cart") renderCart();
    if (id === "checkout") renderCheckout();
    if (id === "orders") renderOrders();
  }
  window.go = navigate;
  window.msg = notify;

  function cartCount() { return cart.reduce((sum, item) => sum + item.quantity, 0); }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {} updateBadge(); }
  function updateBadge() {
    const badge = document.querySelector('.top [data-go="cart"] .badge');
    if (badge) badge.textContent = fa(cartCount());
  }
  function renderFilters() {
    const categories = [...new Set(products.map(p => p.category))].sort((a,b) => a.localeCompare(b,"fa"));
    const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].sort((a,b) => a.localeCompare(b));
    const categoryHost = document.getElementById("category-filters");
    const brandHost = document.getElementById("brand-filters");
    if (categoryHost) categoryHost.innerHTML = `<label class="filter-check"><input type="radio" name="category-filter" value="" ${!activeCategory?"checked":""}> همه دسته‌ها</label>` + categories.map(c => `<label class="filter-check"><input type="radio" name="category-filter" value="${escapeHtml(c)}" ${activeCategory===c?"checked":""}> ${escapeHtml(c)}</label>`).join("");
    if (brandHost) brandHost.innerHTML = `<label class="filter-check"><input type="radio" name="brand-filter" value="" ${!activeBrand?"checked":""}> همه برندها</label>` + brands.map(b => `<label class="filter-check"><input type="radio" name="brand-filter" value="${escapeHtml(b)}" ${activeBrand===b?"checked":""}> ${escapeHtml(b)}</label>`).join("");
  }
  function filteredProducts() {
    let result = products.filter(p => (!activeCategory || p.category === activeCategory) && (!activeBrand || p.brand === activeBrand));
    if (searchTerm) result = result.filter(p => `${p.name} ${p.brand} ${p.category}`.toLocaleLowerCase("fa").includes(searchTerm));
    if (sortMode === "price-asc") result.sort((a,b) => a.price-b.price);
    else if (sortMode === "price-desc") result.sort((a,b) => b.price-a.price);
    else if (sortMode === "name") result.sort((a,b) => a.name.localeCompare(b.name,"fa"));
    return result;
  }
  function renderProducts() {
    const grid = document.getElementById("showcase-product-grid");
    if (!grid) return;
    const list = filteredProducts();
    const count = document.getElementById("product-result-count");
    if (count) count.textContent = `${fa(list.length)} محصول از ${fa(products.length)} محصول تأییدشده`;
    grid.innerHTML = list.map(p => `<article class="product showcase-product-card"><img class="showcase-product-image" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy"><p>${escapeHtml(p.brand)}</p><h3>${escapeHtml(p.name)}</h3><span class="status ${p.stock > 4 ? "ok" : p.stock > 0 ? "wait" : "danger"}">${p.stock > 4 ? "موجود" : p.stock > 0 ? `${fa(p.stock)} عدد باقی‌مانده` : "ناموجود"}</span><div class="price">${money(p.price)}</div><button type="button" data-go="product" data-product-id="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>مشاهده جزئیات</button></article>`).join("") || `<div class="card empty-results"><h3>محصولی پیدا نشد</h3><p class="sub">فیلترها را تغییر دهید یا جست‌وجو را پاک کنید.</p></div>`;
  }
  const specsByCategory = {
    "راکت": ["مناسب تمرین و مسابقه", "انتخاب بر اساس سبک بازی", "مشخصات دقیق مدل در حال تکمیل"],
    "کفش": ["طراحی مخصوص تنیس", "مناسب تمرین و مسابقه", "انتخاب سایز مطابق راهنمای برند"],
    "توپ تنیس": ["مناسب تمرین و بازی", "بسته‌بندی مطابق عنوان محصول", "نگهداری در محیط خشک"],
    "پوشاک": ["مناسب تمرین و فعالیت ورزشی", "راحت و کاربردی", "انتخاب سایز مطابق برند"],
    "کیف": ["حمل تجهیزات تنیس", "مناسب تمرین و مسابقه", "فضای نگهداری لوازم"],
    "لوازم جانبی": ["مکمل تجهیزات تنیس", "مناسب استفاده روزمره و تمرین", "مشخصات مطابق مدل محصول"],
    "تجهیزات تمرین": ["مناسب تمرین مهارت و چابکی", "قابل استفاده در تمرین", "مناسب سطوح مختلف"]
  };
  function renderDetail(product) {
    selectedProduct = product;
    const host = document.querySelector("#product .detail");
    if (!host) return;
    const model = product.modelAsset;
    const racket = product.category === "راکت" && model;
    const details = (specsByCategory[product.category] || specsByCategory["لوازم جانبی"]).map(s => `<span>${escapeHtml(s)}</span>`).join("");
    const modelMarkup = racket ? `<div class="model is-racket-3d" data-product-id="${product.id}"><span class="label">تصویر محصول</span><img class="real-racket-photo" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"><model-viewer src="${escapeHtml(model)}" alt="مدل سه‌بعدی ${escapeHtml(product.name)}" camera-controls touch-action="pan-y" environment-image="neutral" shadow-intensity="0.45" camera-orbit="-4deg 78deg 140%" field-of-view="35deg"></model-viewer><button type="button" class="viewer-toggle">نمای سه‌بعدی</button><span class="local-render">در صورت بارگذاری مدل، آن را با ماوس یا لمس بچرخانید.</span></div>` : `<div class="model"><span class="label">تصویر محصول</span><img class="detail-product-photo" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"><span class="local-render">تصویر محصول در نسخه نمایشی</span></div>`;
    host.innerHTML = `${modelMarkup}<div class="detail-info"><p class="eyebrow">${escapeHtml(product.brand)} / ${escapeHtml(product.category)}</p><h1>${escapeHtml(product.name)}</h1><p class="sub">${escapeHtml(product.description || "اطلاعات تکمیلی این محصول در نسخه نمایشی در دسترس نیست.")}</p><h2 class="detail-price">${money(product.price)}</h2><span class="status ${product.stock > 4 ? "ok" : "wait"}">${product.stock > 4 ? "موجود در انبار" : `${fa(product.stock)} عدد باقی‌مانده`}</span><h3>ویژگی‌ها</h3><div class="specs">${details}</div><p class="demo-disclaimer">قیمت و موجودی، داده‌های نمونه‌کار هستند.</p><button type="button" class="primary lime" data-add-product="${product.id}" ${product.stock <= 0 ? "disabled" : ""}>افزودن به سبد خرید ←</button></div>`;
    const viewer = host.querySelector("model-viewer");
    const toggle = host.querySelector(".viewer-toggle");
    if (toggle && viewer) toggle.addEventListener("click", () => {
      const panel = toggle.closest(".model");
      const show = panel.classList.toggle("is-3d-view");
      if (show && !customElements.get("model-viewer")) { panel.classList.remove("is-3d-view"); notify("کتابخانه نمایش سه‌بعدی بارگذاری نشد؛ تصویر محصول همچنان در دسترس است."); return; }
      toggle.textContent = show ? "نمای عکس" : "نمای سه‌بعدی";
      panel.querySelector(".label").textContent = show ? "مدل سه‌بعدی" : "تصویر محصول";
      if (show) viewer.jumpCameraToGoal?.();
    });
  }
  function addToCart(productId) {
    const product = products.find(p => p.id === Number(productId));
    if (!product || product.stock <= 0) { notify("این محصول در نسخه نمایشی موجود نیست."); return; }
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) { notify("بیشتر از موجودی نمایشی نمی‌توانید اضافه کنید."); return; }
      existing.quantity += 1;
    } else cart.push({ id: product.id, quantity: 1 });
    saveCart();
    notify("محصول به سبد خرید نمایشی اضافه شد.");
    navigate("cart");
  }
  function renderCart() {
    const layout = document.querySelector("#cart .cart-layout");
    if (!layout) return;
    const lines = cart.map(item => ({...item, product: products.find(p => p.id === item.id)})).filter(x => x.product);
    const total = lines.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    layout.innerHTML = lines.length ? `<div class="card cart-items">${lines.map(({product,quantity}) => `<div class="cart-line"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"><div class="cart-line-info"><b>${escapeHtml(product.name)}</b><small>${escapeHtml(product.brand)} • ${escapeHtml(product.category)}</small><div class="cart-quantity"><button type="button" data-qty="${product.id}" data-step="1" aria-label="افزایش">+</button><span>${fa(quantity)}</span><button type="button" data-qty="${product.id}" data-step="-1" aria-label="کاهش">−</button></div></div><b>${money(product.price * quantity)}</b><button type="button" class="cart-remove" data-remove="${product.id}">حذف</button></div>`).join("")}<button type="button" class="outline cart-clear" id="clear-cart">خالی کردن سبد</button></div><aside class="card sum"><h2>خلاصه سبد خرید</h2><div><span>تعداد کالا</span><span>${fa(cartCount())}</span></div><div><span>جمع کالاها</span><span>${money(total)}</span></div><div><span>ارسال</span><span>نمایشی</span></div><div class="total"><span>مبلغ نهایی نمایشی</span><span>${money(total)}</span></div><button type="button" class="primary lime" style="width:100%" data-go="checkout">ادامه فرایند آزمایشی ←</button><p class="demo-disclaimer">هیچ پرداختی انجام نمی‌شود.</p></aside>` : `<div class="card empty-cart"><h2>سبد خرید شما خالی است</h2><p class="sub">برای افزودن کالا، از فروشگاه محصولی انتخاب کنید.</p><button type="button" class="primary lime" data-go="shop">مشاهده محصولات</button></div>`;
    updateBadge();
  }
  function renderCheckout() {
    const summary = document.getElementById("checkout-summary");
    const button = document.getElementById("demo-checkout-confirm");
    const total = cart.reduce((sum, item) => { const p = products.find(x => x.id === item.id); return sum + (p ? p.price * item.quantity : 0); }, 0);
    if (summary) summary.innerHTML = `<p>تعداد کالا: <b>${fa(cartCount())}</b></p><p>مبلغ نمایشی: <b>${money(total)}</b></p>`;
    if (button) button.disabled = !cart.length;
  }
  function renderOrders() {
    const host = document.getElementById("demo-orders-list");
    if (!host) return;
    host.innerHTML = orders.length ? `<div class="demo-orders">${orders.slice().reverse().map(order => `<article class="demo-order"><div><b>${escapeHtml(order.number)}</b><small>${new Date(order.createdAt).toLocaleString("fa-IR")}</small></div><b>${money(order.total)}</b><span class="status ok">تکمیل‌شده در حالت نمایشی</span></article>`).join("")}</div>` : `<p class="sub">هنوز سفارش نمایشی ثبت نشده است.</p>`;
  }
  function bind() {
    const search = document.getElementById("product-search");
    search?.addEventListener("input", () => { searchTerm = search.value.trim().toLocaleLowerCase("fa"); renderProducts(); });
    document.getElementById("category-filters")?.addEventListener("change", e => { if (e.target.name === "category-filter") { activeCategory = e.target.value; renderFilters(); renderProducts(); } });
    document.getElementById("brand-filters")?.addEventListener("change", e => { if (e.target.name === "brand-filter") { activeBrand = e.target.value; renderFilters(); renderProducts(); } });
    document.getElementById("product-sort")?.addEventListener("change", e => { sortMode = e.target.value; renderProducts(); });
    document.getElementById("clear-filters")?.addEventListener("click", () => { activeCategory = ""; activeBrand = ""; searchTerm = ""; sortMode = "featured"; if (search) search.value = ""; const sort = document.getElementById("product-sort"); if (sort) sort.value = "featured"; renderFilters(); renderProducts(); });
    document.addEventListener("click", event => {
      const open = event.target.closest("[data-product-id][data-go='product']");
      if (open) { const product = products.find(p => p.id === Number(open.dataset.productId)); if (product) renderDetail(product); }
      const add = event.target.closest("[data-add-product]");
      if (add) { event.preventDefault(); event.stopPropagation(); addToCart(add.dataset.addProduct); }
      const qty = event.target.closest("[data-qty]");
      if (qty) { const item = cart.find(x => x.id === Number(qty.dataset.qty)); if (item) { const p = products.find(x => x.id === item.id); item.quantity += Number(qty.dataset.step); if (item.quantity < 1) cart = cart.filter(x => x.id !== item.id); else if (p && item.quantity > p.stock) item.quantity = p.stock; saveCart(); renderCart(); } }
      const remove = event.target.closest("[data-remove]");
      if (remove) { cart = cart.filter(x => x.id !== Number(remove.dataset.remove)); saveCart(); renderCart(); }
      if (event.target.closest("#clear-cart")) { cart = []; saveCart(); renderCart(); }
      if (event.target.closest("#demo-checkout-confirm")) {
        event.preventDefault();
        if (!cart.length) { notify("سبد خرید خالی است."); return; }
        const total = cart.reduce((sum, item) => { const p = products.find(x => x.id === item.id); return sum + (p ? p.price * item.quantity : 0); }, 0);
        const number = `TP-DEMO-${String(Date.now()).slice(-7)}`;
        orders.push({ number, total, createdAt: new Date().toISOString(), items: cart.map(x => ({...x})) });
        try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch (_) {}
        cart = []; saveCart(); renderOrders();
        notify(`فرایند نمایشی با موفقیت پایان یافت. شماره آزمایشی: ${number}`);
        navigate("orders");
      }
      const contactAction = event.target.closest("#contact [data-msg]");
      if (contactAction) { event.preventDefault(); event.stopPropagation(); notify("این بخش نمایشی است؛ هیچ اطلاعاتی ارسال یا ذخیره نمی‌شود."); }
    }, true);
  }
  function init() {
    // Customer account is handled locally by auth-client.js; no backend is used.
    const nav = document.querySelector(".top nav");
    if (nav && !nav.querySelector('[data-go="services"]')) nav.insertAdjacentHTML("beforeend", '<button data-go="services">خدمات</button>');
    if (nav && !nav.querySelector('[data-go="orders"]')) nav.insertAdjacentHTML("beforeend", '<button data-go="orders">سفارش‌های نمایشی</button>');
    const cartButton = document.querySelector('.top [data-go="cart"]');
    if (cartButton) cartButton.innerHTML = `سبد خرید <span class="badge">${fa(cartCount())}</span>`;
    renderFilters(); renderProducts(); updateBadge(); bind();
    if (!document.querySelector(".toast")) document.body.insertAdjacentHTML("beforeend", '<div class="toast" role="status" aria-live="polite"></div>');
    const initial = location.hash.slice(1);
    const allowed = ["home","shop","product","cart","checkout","orders","profile","tennis","about","contact","services"];
    navigate(allowed.includes(initial) ? initial : "home");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true}); else init();
})();
