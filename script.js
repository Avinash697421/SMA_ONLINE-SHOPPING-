const products = [
 {id:1,name:"SoundBeat Wireless Headphones",category:"Electronics",price:3499,oldPrice:5999,rating:4.6,reviews:1284,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30b?w=600&auto=format&fit=crop&q=80",tag:"Bestseller",description:"Immerse yourself in rich, balanced sound with comfortable ear cushions, deep bass and long-lasting battery life."},
 {id:2,name:"Nova X Smartphone 5G",category:"Mobiles",price:18999,oldPrice:24999,rating:4.5,reviews:892,image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",tag:"Hot deal",description:"A sleek 5G smartphone experience with a vivid display, versatile camera and all-day performance."},
 {id:3,name:"Everyday Classic Sneakers",category:"Shoes",price:1299,oldPrice:2599,rating:4.4,reviews:654,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",tag:"Trending",description:"Lightweight everyday sneakers designed for comfort, movement and effortless style."},
 {id:4,name:"Minimalist Smart Watch",category:"Watches",price:2199,oldPrice:4999,rating:4.3,reviews:437,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",tag:"Great value",description:"Track your day in style with useful wellness features, smart notifications and a clean modern design."},
 {id:5,name:"ProBook Slim Laptop",category:"Laptops",price:48999,oldPrice:64999,rating:4.7,reviews:321,image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80",tag:"Top rated",description:"A capable everyday laptop for work, study and creativity, with a crisp display and slim profile."},
 {id:6,name:"Urban Everyday Backpack",category:"Accessories",price:899,oldPrice:1799,rating:4.2,reviews:506,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",tag:"60% off",description:"A versatile backpack with organized storage and a comfortable fit for daily commutes and travel."},
 {id:7,name:"Glow Care Beauty Set",category:"Beauty",price:749,oldPrice:1299,rating:4.5,reviews:763,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&auto=format&fit=crop&q=80",tag:"Popular",description:"A feel-good beauty care set for your everyday self-care routine."},
 {id:8,name:"Cotton Comfort T-Shirt",category:"Fashion",price:499,oldPrice:999,rating:4.1,reviews:298,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=80",tag:"Budget pick",description:"A soft, breathable wardrobe essential with an easy fit for everyday wear."},
 {id:9,name:"HomeChef Mixer Grinder",category:"Home Appliances",price:2799,oldPrice:4299,rating:4.4,reviews:415,image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&auto=format&fit=crop&q=80",tag:"Kitchen deal",description:"A practical kitchen companion built to make daily food preparation simpler."},
 {id:10,name:"Polarized Sunglasses",category:"Accessories",price:599,oldPrice:1499,rating:4.2,reviews:189,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80",tag:"Deal of day",description:"A timeless pair of sunglasses to finish your look on sunny days."},
 {id:11,name:"Men's Casual Shirt",category:"Men's Clothing",price:899,oldPrice:1799,rating:4.3,reviews:274,image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",tag:"50% off",description:"A versatile casual shirt made for easy styling from weekdays to weekends."},
 {id:12,name:"Women's Everyday Tote",category:"Women's Clothing",price:1199,oldPrice:1999,rating:4.6,reviews:342,image:"https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&auto=format&fit=crop&q=80",tag:"Editor's pick",description:"A stylish everyday tote with room for all your daily essentials."}
];
const categories=[["Electronics","🎧","#eeeaff"],["Mobiles","📱","#e8f5ff"],["Laptops","💻","#e9f7f1"],["Fashion","👕","#fff0e8"],["Men's Clothing","👔","#eef1ff"],["Women's Clothing","👜","#fff0f5"],["Shoes","👟","#fff5df"],["Home Appliances","🏠","#eaf6ff"],["Beauty","💄","#ffedf2"],["Grocery","🛒","#eaf8e9"],["Accessories","🎒","#f1edff"],["Watches","⌚","#f0f1f5"]];
const money=n=>"₹"+Math.round(n).toLocaleString("en-IN");
let cart=JSON.parse(localStorage.getItem("dealdash-cart")||"[]"),wishlist=JSON.parse(localStorage.getItem("dealdash-wishlist")||"[]");
let activeCategory="All",searchTerm="",detailQty=1,couponApplied=false,toastTimer;
const $=s=>document.querySelector(s);
const discount=p=>Math.round((1-p.price/p.oldPrice)*100);
function save(){localStorage.setItem("dealdash-cart",JSON.stringify(cart));localStorage.setItem("dealdash-wishlist",JSON.stringify(wishlist))}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300)}
function renderCategories(){
 $("#categoryGrid").innerHTML=categories.map(([name,icon,tint])=>`<button class="category-card" data-category="${name}" style="--tint:${tint}"><span class="category-icon">${icon}</span><strong>${name}</strong><small>Explore deals →</small></button>`).join("");
 $("#filterCategories").innerHTML=['All',...categories.map(c=>c[0])].map(c=>`<button class="filter-chip ${c===activeCategory?'selected':''}" data-category="${c}">${c}</button>`).join("");
}
function productCard(p){return `<article class="product-card"><div class="product-image" data-detail="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/500x400/f2f0fa/6c4cf1?text=DealDash'"><span class="discount-badge">${discount(p)}% OFF</span><button class="wish-btn ${wishlist.includes(p.id)?'active':''}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?'♥':'♡'}</button></div><div class="product-info"><span class="product-category">${p.category}</span><h3 data-detail="${p.id}">${p.name}</h3><div class="rating">★ ${p.rating} <span>(${p.reviews.toLocaleString("en-IN")} reviews)</span></div><div class="price-line"><strong class="current-price">${money(p.price)}</strong><del class="old-price">${money(p.oldPrice)}</del></div><div class="product-actions"><button class="add-btn" data-add="${p.id}">＋ Add to cart</button><button class="buy-btn" data-buy="${p.id}">Buy now</button></div></div></article>`}
function renderProducts(){
 let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category}`.toLowerCase().includes(searchTerm)));
 const pr=$("#priceFilter").value,di=+$("#discountFilter").value,ra=+$("#ratingFilter").value,so=$("#sortFilter").value;
 if(pr!=="all"){const [a,b]=pr.split("-").map(Number);list=list.filter(p=>p.price>=a&&p.price<=b)}
 list=list.filter(p=>discount(p)>=di&&p.rating>=ra);
 if(so==="low")list.sort((a,b)=>a.price-b.price);if(so==="high")list.sort((a,b)=>b.price-a.price);if(so==="discount")list.sort((a,b)=>discount(b)-discount(a));if(so==="rating")list.sort((a,b)=>b.rating-a.rating);
 $("#productGrid").innerHTML=list.map(productCard).join("");$("#emptyState").classList.toggle("hidden",list.length>0);
}
function updateCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0);$("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;
 if(!cart.length){$("#cartItems").innerHTML='<div class="cart-empty"><span>🛍️</span><h4>Your cart is waiting</h4><p>Add something lovely to get started.</p></div>'}
 else $("#cartItems").innerHTML=cart.map(i=>{const p=products.find(p=>p.id===i.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><strong>${money(p.price)}</strong><div class="qty-control"><button data-qty="${p.id}" data-change="-1">−</button><span>${i.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove item">×</button></div>`}).join("");
 const subtotal=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).oldPrice*i.qty,0),pay=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);
 $("#cartSubtotal").textContent=money(subtotal);$("#cartDiscount").textContent="−"+money(subtotal-pay);$("#cartTotal").textContent=money(pay);$("#deliveryFee").textContent=pay>=999||pay===0?"FREE":"₹49";
 $("#cartSummary").style.display=cart.length?"block":"none";$("#checkoutTotal").textContent=money(pay+(pay>0&&pay<999?49:0)-(couponApplied?Math.round(pay*.1):0));save();
}
function addToCart(id,qty=1){const found=cart.find(i=>i.id===id);if(found)found.qty+=qty;else cart.push({id,qty});updateCart();toast("Added to your cart ✓")}
function showOverlay(){ $("#overlay").classList.add("show")}
function hidePanels(){ $("#overlay").classList.remove("show");$("#cartDrawer").classList.remove("open");document.querySelectorAll(".modal").forEach(m=>m.classList.remove("open"))}
function openCart(){hidePanels();showOverlay();$("#cartDrawer").classList.add("open")}
function openModal(id){hidePanels();showOverlay();$("#"+id).classList.add("open")}
function openAuth(register=false){$("#authTitle").textContent=register?"Create your account":"Welcome back!";$("#authSubtitle").textContent=register?"Join DealDash and start saving.":"Sign in to continue to your account.";$("#nameField").classList.toggle("hidden",!register);$("#authName").required=register;$("#authSubmit").textContent=register?"Create account →":"Sign in →";$("#authSwitch").innerHTML=register?'Already a member? <button type="button" id="switchAuth">Sign in</button>':'New to DealDash? <button type="button" id="switchAuth">Create an account</button>';openModal("authModal")}
function openDetail(id){const p=products.find(p=>p.id===id);detailQty=1;$("#productDetail").innerHTML=`<div class="detail-layout"><img src="${p.image}" alt="${p.name}"><div><span class="eyebrow">${p.category} · ${discount(p)}% OFF</span><h2>${p.name}</h2><div class="rating">★ ${p.rating} <span>(${p.reviews} reviews)</span></div><p>${p.description}</p><div class="detail-price">${money(p.price)} <del>${money(p.oldPrice)}</del></div><div class="detail-qty">Quantity <button id="detailMinus">−</button><strong id="detailQty">1</strong><button id="detailPlus">+</button></div><button class="btn btn-primary full-width" id="detailAdd">Add to cart →</button></div></div>`;openModal("productModal");$("#detailMinus").onclick=()=>{detailQty=Math.max(1,detailQty-1);$("#detailQty").textContent=detailQty};$("#detailPlus").onclick=()=>{detailQty++;$("#detailQty").textContent=detailQty};$("#detailAdd").onclick=()=>{addToCart(id,detailQty);hidePanels();openCart()}}
function checkout(){if(!cart.length){toast("Your cart is empty");return}couponApplied=false;$("#couponMessage").textContent="";$("#couponInput").value="";updateCart();hidePanels();openModal("checkoutModal")}
function applyFilters(){renderProducts()}
document.addEventListener("click",e=>{
 const cat=e.target.closest("[data-category]");if(cat){activeCategory=cat.dataset.category;$("#filterCategories").querySelectorAll("button").forEach(b=>b.classList.toggle("selected",b.dataset.category===activeCategory));renderProducts();$("#products").scrollIntoView({behavior:"smooth"})}
 const add=e.target.closest("[data-add]");if(add)addToCart(+add.dataset.add);
 const buy=e.target.closest("[data-buy]");if(buy){addToCart(+buy.dataset.buy);checkout()}
 const wish=e.target.closest("[data-wish]");if(wish){const id=+wish.dataset.wish;wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderProducts();toast(wishlist.includes(id)?"Saved to wishlist ♡":"Removed from wishlist")}
 const detail=e.target.closest("[data-detail]");if(detail)openDetail(+detail.dataset.detail);
 const qty=e.target.closest("[data-qty]");if(qty){const item=cart.find(i=>i.id===+qty.dataset.qty);item.qty+=+qty.dataset.change;if(item.qty<=0)cart=cart.filter(i=>i.id!==item.id);updateCart()}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(i=>i.id!==+remove.dataset.remove);updateCart()}
 if(e.target.matches("[data-close]")||e.target===$("#overlay"))hidePanels();
});
$("#cartOpen").onclick=openCart;$("#loginOpen").onclick=()=>openAuth(false);$("#wishlistOpen").onclick=()=>{activeCategory="All";searchTerm="";$("#searchInput").value="";renderProducts();$("#products").scrollIntoView({behavior:"smooth"});toast(wishlist.length?`You have ${wishlist.length} saved item(s). Tap ♥ to view them.`:"Your wishlist is empty")};
$("#checkoutOpen").onclick=checkout;$("#menuToggle").onclick=()=>$("#mainNav").classList.toggle("open");
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=$("#searchInput").value.trim().toLowerCase();activeCategory="All";renderCategories();renderProducts();$("#products").scrollIntoView({behavior:"smooth"})});
$("#searchInput").addEventListener("input",()=>{if(!$("#searchInput").value){searchTerm="";renderProducts()}});
["priceFilter","discountFilter","ratingFilter","sortFilter"].forEach(id=>$("#"+id).addEventListener("change",applyFilters));
$("#clearFilters").onclick=()=>{$("#priceFilter").value="all";$("#discountFilter").value="0";$("#ratingFilter").value="0";$("#sortFilter").value="featured";$("#searchInput").value="";searchTerm="";activeCategory="All";renderCategories();renderProducts()};
$("#switchAuth").onclick=()=>openAuth($("#nameField").classList.contains("hidden"));
$("#authForm").addEventListener("submit",e=>{e.preventDefault();const email=$("#authEmail").value.trim(),pass=$("#authPassword").value;if(pass.length<6){toast("Password must be at least 6 characters");return}toast($("#nameField").classList.contains("hidden")?"Demo sign-in successful ✓":"Account created for this demo ✓");hidePanels();e.target.reset()});
$("#applyCoupon").onclick=()=>{if($("#couponInput").value.trim().toUpperCase()==="DEAL10"){couponApplied=true;$("#couponMessage").textContent="Coupon applied! 10% extra discount.";$("#couponMessage").style.color="var(--green)"}else{$("#couponMessage").textContent="Invalid code. Try DEAL10." ;$("#couponMessage").style.color="#d65c4c"}updateCart()};
$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){toast("Your cart is empty");return}const order="DD"+Math.floor(100000+Math.random()*900000);cart=[];couponApplied=false;updateCart();hidePanels();e.target.reset();alert(`Thank you for shopping with DealDash!\\nYour demo order ${order} has been placed.\\nThis frontend demo does not process real payments.`)});
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();toast("You're on the list. Welcome! ✨");e.target.reset()});
$("#year").textContent=new Date().getFullYear();
let seconds=8*60*60+24*60+35;function tick(){const h=Math.floor(seconds/3600),m=Math.floor(seconds%3600/60),s=seconds%60;$("#countdown").innerHTML=`<b>${String(h).padStart(2,"0")}</b><i>:</i><b>${String(m).padStart(2,"0")}</b><i>:</i><b>${String(s).padStart(2,"0")}</b>`;seconds=seconds>0?seconds-1:8*60*60+24*60+35}tick();setInterval(tick,1000);
renderCategories();renderProducts();updateCart();
