const products=[
{id:1,name:"The Form Watch",category:"Accessories",price:589000,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"},
{id:2,name:"Everyday Carry Tote",category:"Lifestyle",price:249000,tag:"NEW",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85"},
{id:3,name:"The Daily Bottle",category:"Lifestyle",price:179000,tag:"",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85"},
{id:4,name:"Classic Frame",category:"Accessories",price:329000,tag:"LIMITED",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85"}
];
let cart=JSON.parse(localStorage.getItem("ryzee-cart")||"[]"),filter="All";
const rupiah=n=>"Rp"+n.toLocaleString("id-ID");
const grid=document.querySelector("#product-grid");
function renderProducts(){let list=products.filter(p=>filter==="All"||p.category===filter);const sort=document.querySelector("#sort").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-meta"><strong>${p.name}</strong><span>${rupiah(p.price)}</span></div><div class="product-category">${p.category}</div></article>`).join("");}
function save(){localStorage.setItem("ryzee-cart",JSON.stringify(cart));renderCart();}
function add(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();toast("Added to your bag");}
function change(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<1)cart=cart.filter(x=>x.id!==id);save();}
function renderCart(){const count=cart.reduce((s,x)=>s+x.qty,0);document.querySelector("#cart-count").textContent=count;document.querySelector("#drawer-count").textContent=`(${count})`;const items=document.querySelector("#cart-items");if(!cart.length){items.innerHTML='<p class="empty-cart">Your bag is waiting for something good.</p>';}else{items.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${rupiah(p.price)}</small><div class="qty"><button data-change="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-change="${p.id}" data-delta="1">+</button></div></div><button class="remove" data-remove="${p.id}">Remove</button></div>`}).join("");}document.querySelector("#subtotal").textContent=rupiah(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));}
function toast(msg){const t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800);}
function openCart(){document.querySelector("#cart-drawer").classList.add("open");document.querySelector("#overlay").classList.add("open");document.querySelector("#cart-drawer").setAttribute("aria-hidden","false");}
function closeCart(){document.querySelector("#cart-drawer").classList.remove("open");document.querySelector("#overlay").classList.remove("open");document.querySelector("#cart-drawer").setAttribute("aria-hidden","true");}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(Number(b.dataset.add));});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");filter=b.dataset.filter;renderProducts();}));
document.querySelector("#sort").addEventListener("change",renderProducts);
document.querySelector(".cart-trigger").addEventListener("click",openCart);document.querySelector("#close-cart").addEventListener("click",closeCart);document.querySelector("#overlay").addEventListener("click",closeCart);
document.querySelector("#cart-items").addEventListener("click",e=>{const c=e.target.closest("[data-change]"),r=e.target.closest("[data-remove]");if(c)change(Number(c.dataset.change),Number(c.dataset.delta));if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));save();}});
document.querySelector("#checkout").addEventListener("click",()=>toast("Checkout setup is needed before accepting payments."));
document.querySelector("#newsletter-form").addEventListener("submit",e=>{e.preventDefault();document.querySelector("#newsletter-message").textContent="Thanks for joining — newsletter signup needs an email service connection.";e.target.reset();});
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("show"));
document.querySelector(".search-toggle").addEventListener("click",()=>{const q=prompt("Search RYZEE products:");if(q){const found=products.find(p=>p.name.toLowerCase().includes(q.toLowerCase()));if(found){filter="All";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));renderProducts();toast("Found: "+found.name);}else toast("No matching products found.");}});
document.querySelector("#year").textContent=new Date().getFullYear();renderProducts();renderCart();
