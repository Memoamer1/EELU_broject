// Navbar scroll
window.onscroll=()=>{const n=document.getElementById('navbar');if(n){n.classList.toggle('scrolled',scrollY>50)}};

// Filter products (shop page)
function filterProducts(c){document.querySelectorAll('.product-card').forEach(d=>{d.style.display=(c==='all'||d.dataset.category===c)?'block':'none'});document.querySelectorAll('.filter-btn').forEach(b=>{b.classList.toggle('active',c==='all'?b.textContent==='All':b.textContent.toLowerCase().includes(c))})}

// Size & quantity
function selectSize(b){document.querySelectorAll('.size-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active')}
function changeQty(d){const e=document.getElementById('qtyValue');if(e){let v=Math.min(10,Math.max(1,+e.textContent+d));e.textContent=v}}
function changeImage(s,t){const m=document.getElementById('productMainImg');if(m)m.src=s;document.querySelectorAll('.thumb').forEach(x=>x.classList.remove('active'));if(t)t.classList.add('active')}

// Product catalog
const P={tshirt:{id:'tshirt',title:'Classic T-Shirt',price:450,badge:'NEW ARRIVAL',desc:'Elevate your everyday look with our Classic T-Shirt. Made from 100% premium Egyptian cotton for unmatched softness and durability.',img:'tshirt.png',sizes:['S','M','L','XL','XXL'],cat:'T-Shirts',mat:'100% Egyptian Cotton',sku:'THR-TS-001'},hoodie:{id:'hoodie',title:'Premium Hoodie',price:850,badge:'BEST SELLER',desc:'Stay warm in style with our Premium Hoodie. Crafted from heavyweight cotton-blend fleece for ultimate comfort.',img:'hoodie.png',sizes:['S','M','L','XL','XXL'],cat:'Hoodies',mat:'Cotton-Blend Fleece',sku:'THR-HD-002'},cap:{id:'cap',title:'Signature Cap',price:250,badge:'LIMITED EDITION',desc:'Complete your look with our Signature Cap. Made from durable twill cotton with an embroidered Taher logo.',img:'cap.png',sizes:['One Size'],cat:'Caps',mat:'Twill Cotton',sku:'THR-CP-003'}};

// Load product page
document.addEventListener('DOMContentLoaded',()=>{
const t=document.getElementById('productTitle');
if(t){const p=P[new URLSearchParams(location.search).get('id')]||P.tshirt;document.title='Taher | '+p.title;t.textContent=p.title;document.getElementById('productPrice').textContent='EGP '+p.price;document.getElementById('productBadge').textContent=p.badge;document.getElementById('productDesc').textContent=p.desc;document.getElementById('productMainImg').src=p.img;document.getElementById('productThumbs').innerHTML=Object.values(P).map((x,i)=>`<div class="thumb${i===Object.keys(P).indexOf(p.id)?' active':''}" onclick="changeImage('${x.img}',this)"><img src="${x.img}" alt="${x.title}"></div>`).join('');document.getElementById('sizeSelector').innerHTML=p.sizes.map((s,i)=>`<button class="size-btn${i===(p.sizes.length>1?1:0)?' active':''}" onclick="selectSize(this)">${s}</button>`).join('');document.getElementById('productMeta').innerHTML=`<div class="meta-item"><span class="meta-label">Category:</span><span>${p.cat}</span></div><div class="meta-item"><span class="meta-label">Material:</span><span>${p.mat}</span></div><div class="meta-item"><span class="meta-label">SKU:</span><span>${p.sku}</span></div>`;const r=document.getElementById('relatedProducts');if(r)r.innerHTML=Object.values(P).filter(x=>x.id!==p.id).map(x=>`<div class="product-card"><div class="product-image"><img src="${x.img}" alt="${x.title}"></div><div class="product-info"><h3>${x.title}</h3><p class="product-price">EGP ${x.price}</p><a href="product.html?id=${x.id}" class="btn btn-sm">View Details</a></div></div>`).join('')}

// Cart
const ci=document.getElementById('cartItems');
if(ci){const cart=JSON.parse(localStorage.getItem('taherCart')||'[]');if(cart.length===0){document.getElementById('cartEmpty').style.display='block';document.getElementById('cartContent').style.display='none'}else{document.getElementById('cartEmpty').style.display='none';document.getElementById('cartContent').style.display='grid';let sub=0;ci.innerHTML=cart.map((item,i)=>{sub+=item.price*item.qty;return`<div class="cart-item"><div class="cart-item-image"><img src="${item.img}" alt="${item.title}"></div><div class="cart-item-details"><h3>${item.title}</h3><p class="item-size">Size: ${item.size}</p><p class="item-price">EGP ${item.price}</p></div><div class="cart-item-actions"><div class="cart-item-qty"><button onclick="updCart(${i},-1)">−</button><span>${item.qty}</span><button onclick="updCart(${i},1)">+</button></div><button class="remove-item" onclick="rmCart(${i})">Remove</button></div></div>`}).join('');document.getElementById('cartSubtotal').textContent='EGP '+sub;document.getElementById('cartShipping').textContent='EGP 50';document.getElementById('cartTotal').textContent='EGP '+(sub+50)}}
});

// Cart functions
function getCart(){return JSON.parse(localStorage.getItem('taherCart')||'[]')}
function addToCart(){const t=document.getElementById('productTitle')?.textContent||'',pr=parseInt(document.getElementById('productPrice')?.textContent.replace(/\D/g,''))||0,q=+(document.getElementById('qtyValue')?.textContent||1),s=document.querySelector('.size-btn.active')?.textContent||'M',img=document.getElementById('productMainImg')?.src||'';const c=getCart(),e=c.find(x=>x.title===t&&x.size===s);if(e)e.qty+=q;else c.push({title:t,price:pr,qty:q,size:s,img});localStorage.setItem('taherCart',JSON.stringify(c));const b=document.querySelector('.add-to-cart-btn');if(b){b.textContent='✓ Added!';b.style.background='#27ae60';setTimeout(()=>{b.textContent='Add to Cart';b.style.background=''},1500)}}
function updCart(i,d){const c=getCart();c[i].qty=Math.min(10,Math.max(1,c[i].qty+d));localStorage.setItem('taherCart',JSON.stringify(c));location.reload()}
function rmCart(i){const c=getCart();c.splice(i,1);localStorage.setItem('taherCart',JSON.stringify(c));location.reload()}

// Contact form
function handleContactSubmit(e){e.preventDefault();document.getElementById('contactForm').style.display='none';document.getElementById('formSuccess').style.display='block'}
