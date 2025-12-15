/* script.js - client behavior for demo e-commerce */
let PRODUCTS = [];
const PAGE_SIZE = 6;

function fetchProducts(){
  // In real app, call API.getProducts()
  return API.getProducts();
}

function saveCart(cart){
  localStorage.setItem('se_cart', JSON.stringify(cart));
  updateCartCount();
}

function loadCart(){
  try{
    return JSON.parse(localStorage.getItem('se_cart')) || [];
  }catch(e){return [];}
}

function updateCartCount(){
  const c = loadCart().reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('#cart-count').forEach(el=>el.textContent=c);
}

async function initShop(){
  PRODUCTS = await fetchProducts();
  renderFeatured();
  attachHeaderHandlers();
  updateCartCount();
}

function attachHeaderHandlers(){
  const search = document.getElementById('searchBox');
  const sort = document.getElementById('sort');
  if(search) search.oninput = ()=> renderFiltered(PRODUCTS, search.value, sort?.value);
  if(sort) sort.onchange = ()=> renderFiltered(PRODUCTS, search?.value || '', sort.value);
}

function renderFeatured(){
  const container = document.getElementById('products');
  if(!container) return;
  const featured = PRODUCTS.slice(0,4);
  container.innerHTML = featured.map(p=>productCardHtml(p)).join('');
}

function productCardHtml(p){
  return `<article class="card" role="article" aria-labelledby="p-${p.id}">
    <img src="${p.image}" alt="${p.name}" />
    <h3 id="p-${p.id}">${p.name}</h3>
    <div class="muted">${p.small}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:.6rem">
      <div style="font-weight:700">₹${p.price}</div>
      <div>
        <button class="btn" onclick="openProduct(${p.id})">View</button>
        <button class="btn btn-primary" onclick="addToCart(${p.id})">Add</button>
      </div>
    </div>
  </article>`;
}

function renderFiltered(list, q='', sort='pop'){
  q = (q||'').toLowerCase();
  let out = list.filter(p=>p.name.toLowerCase().includes(q) || (p.small||'').toLowerCase().includes(q));
  if(sort==='low') out.sort((a,b)=>a.price-b.price);
  if(sort==='high') out.sort((a,b)=>b.price-a.price);
  if(sort==='pop') out.sort((a,b)=>b.pop-b.pop); // keep original
  const container = document.getElementById('products');
  if(container) container.innerHTML = out.map(p=>productCardHtml(p)).join('');
}

/* Products page */
async function initProductsPage(){
  PRODUCTS = await fetchProducts();
  updateCartCount();
  renderProductsPage(1);
  attachHeaderHandlers();
}

function renderProductsPage(page=1){
  const start = (page-1)*PAGE_SIZE;
  const pageItems = PRODUCTS.slice(start, start+PAGE_SIZE);
  const container = document.getElementById('products');
  container.innerHTML = pageItems.map(p=>productCardHtml(p)).join('');
  renderPagination(page, Math.ceil(PRODUCTS.length/PAGE_SIZE));
}

function renderPagination(current, total){
  const el = document.getElementById('pagination');
  if(!el) return;
  let html = '';
  for(let i=1;i<=total;i++){
    html += `<button class="btn ${i===current? 'btn-primary':''}" onclick="renderProductsPage(${i})">${i}</button>`;
  }
  el.innerHTML = html;
}

/* Product detail (client-side demo) */
async function initProductDetail(){
  PRODUCTS = await fetchProducts();
  const params = new URLSearchParams(location.search);
  const id = Number(params.get('id')) || PRODUCTS[0].id;
  const p = PRODUCTS.find(x=>x.id===id);
  const container = document.getElementById('product-detail');
  if(!p){container.innerHTML='<div class="card">Product not found</div>';return;}
  container.innerHTML = `<img src="${p.image}" alt="${p.name}"/>
    <div>
      <h1>${p.name}</h1>
      <p class="muted">${p.small}</p>
      <p style="font-weight:700;font-size:1.25rem">₹${p.price}</p>
      <p style="margin-top:.5rem">${p.desc}</p>
      <div style="margin-top:1rem">
        <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to cart</button>
      </div>
    </div>`;
  updateCartCount();
}

/* Cart functions */
function addToCart(id, qty=1){
  const cart = loadCart();
  const found = cart.find(i=>i.id===id);
  if(found){found.qty+=qty;} else {cart.push({id,qty})}
  saveCart(cart);
  showToast('Added to cart');
}

function showToast(msg){
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.position='fixed';t.style.right='16px';t.style.bottom='16px';t.style.background='#111';t.style.color='#fff';t.style.padding='8px 12px';t.style.borderRadius='8px';
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),2200);
}

function initCartPage(){
  PRODUCTS = PRODUCTS.length?PRODUCTS:[]; // will be fetched below
  API.getProducts().then(ps=>{
    PRODUCTS = ps;
    renderCart();
    updateCartCount();
  });
}

function renderCart(){
  const cart = loadCart();
  const container = document.getElementById('cart-items');
  if(!container) return;
  if(cart.length===0){container.innerHTML='<div class="card muted">Your cart is empty.</div>';document.getElementById('cart-summary').innerHTML=''; return;}
  let html='';
  let total=0;
  cart.forEach(item=>{
    const p = PRODUCTS.find(x=>x.id===item.id);
    const line = (p.price * item.qty);
    total += line;
    html += `<div class="cart-row card">
      <img src="${p.image}" alt="${p.name}" style="width:96px;height:64px;object-fit:cover;border-radius:8px"/>
      <div style="flex:1">
        <div style="font-weight:700">${p.name}</div>
        <div class="muted">₹${p.price} × ${item.qty} = ₹${line}</div>
        <div style="margin-top:.5rem">
          <button class="btn" onclick="changeQty(${item.id},-1)">−</button>
          <button class="btn" onclick="changeQty(${item.id},1)">＋</button>
          <button class="btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>`;
  });
  container.innerHTML = html;
  document.getElementById('cart-summary').innerHTML = `<div class="card"><strong>Subtotal: ₹${total}</strong></div>`;
}

function changeQty(id, delta){
  const cart = loadCart();
  const it = cart.find(i=>i.id===id);
  if(!it) return;
  it.qty += delta;
  if(it.qty<=0) removeFromCart(id);
  saveCart(cart);
  renderCart();
}

function removeFromCart(id){
  let cart = loadCart();
  cart = cart.filter(i=>i.id!==id);
  saveCart(cart);
  renderCart();
}

/* Checkout */
function initCheckoutPage(){
  API.getProducts().then(ps=>{PRODUCTS=ps;updateCartCount();});
  const form = document.getElementById('checkout-form');
  if(form) form.addEventListener('submit',async (e)=>{
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Processing...';
    const cart = loadCart();
    const data = Object.fromEntries(new FormData(form));
    const payload = {cart,customer:data};
    const res = await API.checkout(payload);
    document.getElementById('checkout-status').textContent = res.message || 'Order placed (demo)';
    if(res.status==='success'){ localStorage.removeItem('se_cart'); updateCartCount(); }
    btn.disabled = false; btn.textContent = 'Pay now';
  });
}

/* Helpers */
function openProduct(id){
  location.href = 'product.html?id=' + id;
}

/* Init: fallback fetch PRODUCTS for pages that don't call init functions explicitly */
API.getProducts().then(ps=>{ if(!PRODUCTS.length) PRODUCTS=ps; updateCartCount(); });

