const formatPrice = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
const getCart = () => JSON.parse(localStorage.getItem('orangecart_cart') || '[]');
const getWishlist = () => JSON.parse(localStorage.getItem('orangecart_wishlist') || '[]');
const saveCart = cart => { localStorage.setItem('orangecart_cart', JSON.stringify(cart)); updateCounters(); };
const saveWishlist = list => { localStorage.setItem('orangecart_wishlist', JSON.stringify(list)); updateCounters(); };

function showToast(message, icon = 'fa-circle-check') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateCounters() {
  const cartCount = getCart().reduce((sum, item) => sum + item.qty, 0);
  const wishCount = getWishlist().length;
  document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = cartCount);
  document.querySelectorAll('[data-wish-count]').forEach(el => el.textContent = wishCount);
}

function injectLayout() {
  const current = location.pathname.split('/').pop() || 'index.html';
  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');
  if (header) {
    header.innerHTML = `
      <div class="top-strip"><div class="container"><span>Free shipping on orders above ₹999</span><span>Easy returns · Secure payments · 24/7 support</span></div></div>
      <header class="header"><div class="container navbar">
        <a href="index.html" class="logo"><span class="logo-mark"><i class="fa-solid fa-bag-shopping"></i></span><span>Orange<span>Cart</span></span></a>
        <nav class="nav-links" id="navLinks">
          <a href="index.html" class="${current === 'index.html' ? 'active' : ''}">Home</a>
          <a href="shop.html" class="${['shop.html','product.html'].includes(current) ? 'active' : ''}">Shop</a>
          <a href="wishlist.html" class="${current === 'wishlist.html' ? 'active' : ''}">Wishlist</a>
          <a href="dashboard.html" class="${current === 'dashboard.html' ? 'active' : ''}">My Account</a>
          <a href="admin.html" class="${current === 'admin.html' ? 'active' : ''}">Admin</a>
        </nav>
        <div class="nav-actions">
          <button class="icon-btn" id="themeToggle" aria-label="Toggle theme"><i class="fa-solid fa-moon"></i></button>
          <a class="icon-btn" href="wishlist.html" aria-label="Wishlist"><i class="fa-regular fa-heart"></i><span class="counter" data-wish-count>0</span></a>
          <a class="icon-btn" href="cart.html" aria-label="Cart"><i class="fa-solid fa-cart-shopping"></i><span class="counter" data-cart-count>0</span></a>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
        </div>
      </div></header>`;
  }
  if (footer) {
    footer.innerHTML = `
      <footer class="footer"><div class="container">
        <div class="footer-grid">
          <div><a href="index.html" class="logo"><span class="logo-mark"><i class="fa-solid fa-bag-shopping"></i></span><span>Orange<span>Cart</span></span></a><p style="margin-top:16px;max-width:320px">A modern front-end e-commerce experience built using HTML, CSS and JavaScript.</p><div class="socials"><a href="#"><i class="fa-brands fa-instagram"></i></a><a href="#"><i class="fa-brands fa-facebook-f"></i></a><a href="#"><i class="fa-brands fa-x-twitter"></i></a></div></div>
          <div><h4>Shop</h4><div class="footer-links"><a href="shop.html">All products</a><a href="shop.html?category=Electronics">Electronics</a><a href="shop.html?category=Fashion">Fashion</a><a href="shop.html?category=Home">Home</a></div></div>
          <div><h4>Account</h4><div class="footer-links"><a href="dashboard.html">My dashboard</a><a href="cart.html">Cart</a><a href="wishlist.html">Wishlist</a><a href="checkout.html">Checkout</a></div></div>
          <div><h4>Support</h4><div class="footer-links"><a href="#">Help centre</a><a href="#">Shipping policy</a><a href="#">Returns</a><a href="#">Privacy policy</a></div></div>
        </div>
        <div class="footer-bottom"><span>© 2026 OrangeCart. Demo project.</span><span>Built with HTML · CSS · JavaScript</span></div>
      </div></footer>`;
  }

  const theme = localStorage.getItem('orangecart_theme') || 'light';
  document.documentElement.dataset.theme = theme;
  const themeToggle = document.getElementById('themeToggle');
  const syncThemeIcon = () => {
    if (themeToggle) themeToggle.innerHTML = `<i class="fa-solid ${document.documentElement.dataset.theme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>`;
  };
  syncThemeIcon();
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('orangecart_theme', next);
    syncThemeIcon();
  });
  document.getElementById('menuBtn')?.addEventListener('click', () => document.getElementById('navLinks')?.classList.toggle('open'));
  updateCounters();
}

function productCard(product) {
  const wish = getWishlist().includes(product.id);
  return `<article class="product-card">
    <div class="product-media">
      <span class="product-badge">${product.badge}</span>
      <button class="wish-btn ${wish ? 'active' : ''}" data-wish="${product.id}" aria-label="Wishlist"><i class="${wish ? 'fa-solid' : 'fa-regular'} fa-heart"></i></button>
      <a href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.name}"></a>
    </div>
    <div class="product-body">
      <div class="product-category">${product.category}</div>
      <a href="product.html?id=${product.id}"><h3 class="product-title">${product.name}</h3></a>
      <div class="rating"><i class="fa-solid fa-star"></i> ${product.rating} <span>(${Math.floor(product.rating * 37)} reviews)</span></div>
      <div class="product-bottom"><div><span class="price">${formatPrice(product.price)}</span><span class="old-price">${formatPrice(product.oldPrice)}</span></div><button class="add-btn" data-add="${product.id}" aria-label="Add to cart"><i class="fa-solid fa-plus"></i></button></div>
    </div>
  </article>`;
}

function bindProductActions(root = document) {
  root.querySelectorAll('[data-add]').forEach(btn => btn.addEventListener('click', () => addToCart(Number(btn.dataset.add))));
  root.querySelectorAll('[data-wish]').forEach(btn => btn.addEventListener('click', () => {
    toggleWishlist(Number(btn.dataset.wish));
    const active = getWishlist().includes(Number(btn.dataset.wish));
    btn.classList.toggle('active', active);
    btn.innerHTML = `<i class="${active ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  }));
}

function addToCart(id, qty = 1) {
  const products = getProducts();
  if (!products.some(p => p.id === id)) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += qty; else cart.push({ id, qty });
  saveCart(cart);
  showToast('Product added to cart');
}

function toggleWishlist(id) {
  const list = getWishlist();
  const index = list.indexOf(id);
  if (index >= 0) { list.splice(index, 1); showToast('Removed from wishlist', 'fa-heart-crack'); }
  else { list.push(id); showToast('Added to wishlist', 'fa-heart'); }
  saveWishlist(list);
}

function renderFeatured() {
  const wrap = document.getElementById('featuredProducts');
  if (!wrap) return;
  wrap.innerHTML = getProducts().slice(0, 8).map(productCard).join('');
  bindProductActions(wrap);
}

function initShop() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;
  const search = document.getElementById('shopSearch');
  const sort = document.getElementById('sortProducts');
  const checks = [...document.querySelectorAll('[name="category"]')];
  const params = new URLSearchParams(location.search);
  const initialCategory = params.get('category');
  if (initialCategory) checks.find(c => c.value === initialCategory)?.setAttribute('checked', 'checked');

  function render() {
    let products = [...getProducts()];
    const term = search.value.toLowerCase().trim();
    const selected = checks.filter(c => c.checked).map(c => c.value);
    if (term) products = products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(term));
    if (selected.length) products = products.filter(p => selected.includes(p.category));
    if (sort.value === 'low') products.sort((a,b) => a.price-b.price);
    if (sort.value === 'high') products.sort((a,b) => b.price-a.price);
    if (sort.value === 'rating') products.sort((a,b) => b.rating-a.rating);
    document.getElementById('resultCount').textContent = `${products.length} products`;
    grid.innerHTML = products.length ? products.map(productCard).join('') : `<div class="empty-state card-shell" style="grid-column:1/-1"><i class="fa-solid fa-box-open"></i><h3>No products found</h3><p>Try changing your filters or search phrase.</p></div>`;
    bindProductActions(grid);
  }
  [search, sort, ...checks].forEach(el => el.addEventListener(el === search ? 'input' : 'change', render));
  render();
}

function initProductDetail() {
  const target = document.getElementById('productDetail');
  if (!target) return;
  const id = Number(new URLSearchParams(location.search).get('id')) || 1;
  const product = getProducts().find(p => p.id === id) || getProducts()[0];
  target.innerHTML = `<div class="detail-image"><img src="${product.image}" alt="${product.name}"></div>
    <div class="detail-copy"><div class="label">${product.category}</div><h1>${product.name}</h1><div class="rating"><i class="fa-solid fa-star"></i> ${product.rating} · ${Math.floor(product.rating*37)} verified reviews</div><div class="detail-price">${formatPrice(product.price)} <span class="old-price" style="font-size:1rem">${formatPrice(product.oldPrice)}</span></div><p>${product.description}</p><ul class="feature-list">${product.features.map(f => `<li><i class="fa-solid fa-circle-check"></i>${f}</li>`).join('')}</ul><span class="stock"><i class="fa-solid fa-circle"></i> In stock · ${product.stock} available</span><div class="purchase-row"><div class="qty"><button id="qtyMinus">−</button><input id="productQty" value="1" readonly><button id="qtyPlus">+</button></div><button class="btn btn-primary" id="detailAdd"><i class="fa-solid fa-cart-plus"></i> Add to cart</button><button class="btn btn-outline" id="detailWish"><i class="fa-regular fa-heart"></i></button></div></div>`;
  let qty = 1;
  const qtyInput = document.getElementById('productQty');
  document.getElementById('qtyMinus').onclick = () => { qty = Math.max(1, qty-1); qtyInput.value = qty; };
  document.getElementById('qtyPlus').onclick = () => { qty = Math.min(product.stock, qty+1); qtyInput.value = qty; };
  document.getElementById('detailAdd').onclick = () => addToCart(product.id, qty);
  document.getElementById('detailWish').onclick = () => { toggleWishlist(product.id); document.getElementById('detailWish').innerHTML = `<i class="${getWishlist().includes(product.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`; };
}

function initCart() {
  const list = document.getElementById('cartItems');
  if (!list) return;
  const products = getProducts();
  function render() {
    const cart = getCart();
    if (!cart.length) {
      list.innerHTML = `<div class="empty-state"><i class="fa-solid fa-cart-shopping"></i><h3>Your cart is empty</h3><p>Add some products to continue shopping.</p><a class="btn btn-primary" href="shop.html">Browse products</a></div>`;
      document.getElementById('cartSummary').classList.add('hidden');
      return;
    }
    document.getElementById('cartSummary').classList.remove('hidden');
    list.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id); if (!p) return '';
      return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><div class="muted">${p.category}</div><strong>${formatPrice(p.price)}</strong></div><div class="qty"><button data-minus="${p.id}">−</button><input value="${item.qty}" readonly><button data-plus="${p.id}">+</button></div><button class="remove-btn" data-remove="${p.id}"><i class="fa-solid fa-trash"></i></button></div>`;
    }).join('');
    const subtotal = cart.reduce((sum,item) => { const p=products.find(x=>x.id===item.id); return sum+(p?.price||0)*item.qty; },0);
    const shipping = subtotal >= 999 ? 0 : 99;
    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('shipping').textContent = shipping ? formatPrice(shipping) : 'Free';
    document.getElementById('total').textContent = formatPrice(subtotal+shipping);
    list.querySelectorAll('[data-plus]').forEach(b => b.onclick = () => changeQty(Number(b.dataset.plus),1));
    list.querySelectorAll('[data-minus]').forEach(b => b.onclick = () => changeQty(Number(b.dataset.minus),-1));
    list.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => { saveCart(getCart().filter(i=>i.id!==Number(b.dataset.remove))); render(); showToast('Product removed','fa-trash'); });
  }
  function changeQty(id, delta) {
    const cart=getCart(); const item=cart.find(i=>i.id===id); if(!item)return; item.qty=Math.max(1,item.qty+delta); saveCart(cart); render();
  }
  render();
}

function initWishlist() {
  const grid = document.getElementById('wishlistGrid');
  if (!grid) return;
  const render = () => {
    const list = getWishlist();
    const products = getProducts().filter(p => list.includes(p.id));
    grid.innerHTML = products.length ? products.map(productCard).join('') : `<div class="empty-state card-shell" style="grid-column:1/-1"><i class="fa-regular fa-heart"></i><h3>Your wishlist is empty</h3><p>Save products you love and find them here.</p><a class="btn btn-primary" href="shop.html">Explore products</a></div>`;
    bindProductActions(grid);
    grid.querySelectorAll('[data-wish]').forEach(btn => btn.addEventListener('click', () => setTimeout(render, 10), { once: true }));
  };
  render();
}

function initCheckout() {
  const summary = document.getElementById('checkoutSummary');
  if (!summary) return;
  const cart = getCart(); const products = getProducts();
  if (!cart.length) { location.href='cart.html'; return; }
  const subtotal=cart.reduce((s,i)=>s+(products.find(p=>p.id===i.id)?.price||0)*i.qty,0); const shipping=subtotal>=999?0:99;
  summary.innerHTML = cart.map(i=>{const p=products.find(x=>x.id===i.id);return `<div class="summary-row"><span>${p.name} × ${i.qty}</span><strong>${formatPrice(p.price*i.qty)}</strong></div>`}).join('')+`<div class="summary-row"><span>Shipping</span><strong>${shipping?formatPrice(shipping):'Free'}</strong></div><div class="summary-row summary-total"><span>Total</span><span>${formatPrice(subtotal+shipping)}</span></div>`;
  document.getElementById('checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    const orders=JSON.parse(localStorage.getItem('orangecart_orders')||'[]');
    orders.unshift({id:'#OC'+Math.floor(100000+Math.random()*899999),date:new Date().toLocaleDateString('en-IN'),total:subtotal+shipping,status:'Processing'});
    localStorage.setItem('orangecart_orders',JSON.stringify(orders)); saveCart([]);
    document.getElementById('checkoutContent').innerHTML=`<div class="card-shell empty-state" style="grid-column:1/-1"><i class="fa-solid fa-circle-check" style="color:var(--success)"></i><h2>Order placed successfully!</h2><p>Your demo order has been saved in the user dashboard.</p><a href="dashboard.html" class="btn btn-primary">View order</a></div>`;
  });
}

function initDashboard() {
  const tbody=document.getElementById('ordersTable'); if(!tbody)return;
  const saved=JSON.parse(localStorage.getItem('orangecart_orders')||'[]');
  const orders=[...saved,{id:'#OC104221',date:'10 Jul 2026',total:4999,status:'Delivered'},{id:'#OC102874',date:'28 Jun 2026',total:3598,status:'Delivered'}];
  tbody.innerHTML=orders.map(o=>`<tr><td><strong>${o.id}</strong></td><td>${o.date}</td><td>${formatPrice(o.total)}</td><td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td><td><a class="text-link" href="#">View</a></td></tr>`).join('');
  document.getElementById('orderCount').textContent=orders.length;
  document.getElementById('wishStat').textContent=getWishlist().length;
}

function initAdmin() {
  const tbody=document.getElementById('adminProducts'); if(!tbody)return;
  const render=()=>{const products=getProducts(); tbody.innerHTML=products.map(p=>`<tr><td><strong>${p.name}</strong><div class="muted">${p.category}</div></td><td>${formatPrice(p.price)}</td><td>${p.stock}</td><td><span class="status delivered">Active</span></td></tr>`).join(''); document.getElementById('adminProductCount').textContent=products.length;};
  render();
  document.getElementById('addProductForm').addEventListener('submit',e=>{
    e.preventDefault(); const f=new FormData(e.target); const custom=JSON.parse(localStorage.getItem('orangecart_custom_products')||'[]');
    custom.push({id:Date.now(),name:f.get('name'),category:f.get('category'),price:Number(f.get('price')),oldPrice:Number(f.get('price'))+500,rating:4.5,stock:Number(f.get('stock')),badge:'New',image:'assets/box.svg',description:'Custom product added from the demo admin dashboard.',features:['Demo catalogue item','LocalStorage powered','Editable front-end data','Responsive product card']});
    localStorage.setItem('orangecart_custom_products',JSON.stringify(custom)); e.target.reset(); render(); showToast('Product added successfully');
  });
}

function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();form.reset();showToast('Subscribed successfully');}));
}

document.addEventListener('DOMContentLoaded', () => {
  injectLayout(); renderFeatured(); initShop(); initProductDetail(); initCart(); initWishlist(); initCheckout(); initDashboard(); initAdmin(); initNewsletter();
});
