// ===== 1. PRODUCT DATA — add / edit products here =====
// n=name, c=category, p=price, b=badge text, col=color hex list, cn=color names, d=description, s=shape name (see SH below)
// 🖼️ [ပုံချိတ်ရန် ၁] ★ ကုန်ပစ္စည်းပုံ ထည့်ရမယ့်နေရာ ★
//    ကုန်ပစ္စည်းတစ်ခုချင်းစီမှာ imgs:[...] ဆိုတဲ့ field ထည့်ပါ။ ပုံလမ်းကြောင်းကို col / cn (အရောင်) အစီအစဉ်အတိုင်း တစ်ပုံချင်းစီ ရေးပါ။
//      ဥပမာ - col:["#eee6dd","#f2f1f3"], cn:["Beige","White"], imgs:["./img/a-beige.webp","./img/a-white.webp"]
//    အရောင်တစ်မျိုးတည်းဆိုရင်လည်း imgs:["./img/a.webp"] လို့ ရေးပါ။ ပုံ file တွေကို ./img/ folder ထဲ ထည့်ထားပါ။
//    imgs မထည့်ရသေးတဲ့ ကုန်ပစ္စည်းတွေက SVG အဝတ်ပုံပဲ ဆက်ပြပါမယ် (error မတက်ပါ)။
const P = [
    // 👇 ပုံအစစ် စမ်းချိတ်ထားတဲ့ ကုန်ပစ္စည်း ၆ ခု (ပုံ ၇ ပုံ)။ နာမည်၊ ဈေး၊ ဖော်ပြချက်တွေက ယာယီသာ ဖြစ်လို့ ကိုယ့်ဟာကိုယ် ပြင်ပါ။ တစ်ခုကို ကူးပြီး အသစ်ထပ်ထည့်နိုင်ပါတယ်။
    { id: 9, n: "Embroidered Tommy Logo Hoodie Beige", c: "Essentials", p: 95, b: "New", col: ["#eee6dd", "#f2f1f3"], cn: ["Beige", "White"], imgs: ["./img/Everyday T-Shirt light grey heather.webp", "./img/hoodie-white.webp"], d: "Soft fleece pullover hoodie with embroidered chest logo, drawcord hood and kangaroo pocket.", s: "tee" },
    { id: 10, n: "Essential Zip Hoodie Black", c: "Outerwear", p: 110, b: "", col: ["#222222"], cn: ["Black"], imgs: ["./img/Essential Zip Hoodie Black.webp"], d: "Full-zip fleece hoodie with front pockets, ribbed hem and a small chest flag.", s: "jacket" },
    { id: 11, n: "Everyday Pocket T-Shirt Faded Indigo", c: "Essentials", p: 55, b: "", col: ["#5e6998"], cn: ["Faded Indigo"], imgs: ["./img/Everyday Pocket T-Shirt Faded Indigo.webp"], d: "Easy crew-neck tee in a faded indigo wash with a chest pocket.", s: "tee" },
    { id: 12, n: "Georgia Long Sleeve T-Shirt Black", c: "Essentials", p: 65, b: "", col: ["#211f22"], cn: ["Black"], imgs: ["./img/Georgia Long Sleeve T-Shirt Black.webp"], d: "Clean long-sleeve crew with a ribbed collar and small side vents.", s: "tee" },
    { id: 13, n: "Stretch Piqué Striped Collar T-Shirt Beige", c: "Essentials", p: 80, b: "Limited", col: ["#d7b897"], cn: ["Beige"], imgs: ["./img/Men's Stretch Piqué Striped Collar T-Shirt Beige.webp"], d: "Stretch piqué tee with a tipped contrast collar and tonal chest logo.", s: "tee" },
    { id: 14, n: "Trefoil Essentials T-Shirt Black", c: "Essentials", p: 45, b: "", col: ["#2d2b30"], cn: ["Black"], imgs: ["./img/Trefoil Essentials T-Shirt Black.webp"], d: "Everyday cotton tee with a small embroidered logo on the chest.", s: "tee" },
    // 👇 အောက်က ကုန်ပစ္စည်း ၈ ခုက ပုံမထည့်ရသေးလို့ SVG အဝတ်ပုံ ပြနေတာပါ။ imgs ထည့်လိုက်ရင် ပုံအစစ်ပြောင်းသွားပါမယ်။
    // { id: 1, n: "Structured Wool Overcoat", c: "Outerwear", p: 420, b: "Signature", col: ["#2b2824", "#7a6f62"], cn: ["Espresso", "Taupe"], d: "Double-faced Italian virgin wool with horn buttons and relaxed raglan sleeves.", s: "coat" },
    // { id: 2, n: "Brushed Merino Crewneck", c: "Knitwear", p: 215, b: "New", col: ["#dfd7cb", "#3a403d"], cn: ["Oatmeal", "Pine Slate"], d: "Lofty extra-fine merino knit, brushed for warmth without weight.", s: "sweater" },
    // { id: 3, n: "Wide-Pleat Wool Trousers", c: "Bottoms", p: 245, b: "", col: ["#1f1e1c", "#6c675f"], cn: ["Obsidian", "Stone"], d: "High-waisted double-pleated trousers in crisp tropical-weight wool.", s: "trousers" },
    // { id: 4, n: "Heavyweight Organic Tee", c: "Essentials", p: 85, b: "Restocked", col: ["#f4f1eb", "#232220", "#8e8476"], cn: ["Chalk", "Charcoal", "Sand"], d: "320gsm Portuguese organic cotton jersey with a ribbed collar.", s: "tee" },
    // { id: 5, n: "Cropped Waxed Field Jacket", c: "Outerwear", p: 360, b: "Limited", col: ["#4a4d3f", "#272523"], cn: ["Olive Moss", "Ink"], d: "Water-repellent Scottish waxed cotton with corduroy collar.", s: "jacket" },
    // { id: 6, n: "Cashmere Ribbed Cardigan", c: "Knitwear", p: 290, b: "", col: ["#b9aa97", "#2c2925"], cn: ["Camel", "Espresso"], d: "Relaxed V-neck cardigan in recycled Mongolian cashmere.", s: "cardigan" },
    // { id: 7, n: "Selvedge Relaxed Denim", c: "Bottoms", p: 210, b: "New", col: ["#26303d", "#dbd7cf"], cn: ["Raw Indigo", "Ecru"], d: "13.5oz Japanese selvedge denim with a straight, slightly tapered leg.", s: "trousers" },
    { id: 8, n: "Poplin Studio Overshirt", c: "Essentials", p: 165, b: "", col: ["#e8e3da", "#5a636a"], cn: ["Bone", "Slate Blue"], d: "Crisp organic cotton poplin with oversized utility pockets.", s: "shirt" }];
// ===== 2. GARMENT SHAPES (SVG paths) — shape names used by 's' above =====
const SH = {
    // coat: '<path d="M90 55 L125 40 Q150 52 175 40 L210 55 L245 115 L218 128 L205 92 L212 310 L88 310 L95 92 L82 128 L55 115 Z"/>',
    // jacket: '<path d="M85 65 L122 50 Q150 62 178 50 L215 65 L245 125 L215 138 L202 100 L205 245 L95 245 L98 100 L85 138 L55 125 Z"/>',
    // sweater: '<path d="M88 68 L122 54 Q150 68 178 54 L212 68 L242 135 L214 146 L198 105 L198 255 L102 255 L102 105 L86 146 L58 135 Z"/>',
    // cardigan: '<path d="M88 68 L122 54 L150 120 L178 54 L212 68 L242 135 L214 146 L198 105 L198 260 L102 260 L102 105 L86 146 L58 135 Z"/>',
    // tee: '<path d="M90 65 L124 52 Q150 66 176 52 L210 65 L238 112 L212 126 L196 102 L196 250 L104 250 L104 102 L88 126 L62 112 Z"/>',
    // shirt: '<path d="M90 62 L124 48 Q150 62 176 48 L210 62 L242 132 L216 142 L198 100 L198 258 L102 258 L102 100 L84 142 L58 132 Z"/>',
    // trousers: '<path d="M102 52 L198 52 L208 295 L164 295 L150 138 L136 295 L92 295 Z"/>'
};
// Draws a garment SVG from a shape name and a color
const svg = (s, c) => `<svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="${c}" stroke="rgba(128,128,128,.35)" stroke-width="1">${SH[s] || SH.tee}</g></svg>`;
// 🖼️ [ပုံချိတ်ရန် ၂] pic(p,i) - ပုံပြတဲ့ function တစ်ခုတည်း။ ကုန်ပစ္စည်း p ရဲ့ အရောင်နံပါတ် i ပုံ (p.imgs[i]) ရှိရင် <img> ပြမယ်၊ မရှိရင် အပေါ်က svg() ကို ပြန်သုံးမယ်။
//    ပုံပြတဲ့နေရာ ၄ ခု (grid၊ quick view၊ cart၊ hero) အားလုံး ဒီ function ကိုပဲ ခေါ်ပါတယ်။ ပုံပြပုံ ပြင်ချင်ရင် (ဥပမာ lazy loading၊ alt စာသား) ဒီမှာပဲ ပြင်ပါ။
const pic = (p, i = 0) => p.imgs && p.imgs[i] ? `<img src="${p.imgs[i]}" alt="${p.n} — ${p.cn[i]}" loading="lazy" draggable="false">` : svg(p.s, p.col[i]);
// ===== 3. HELPERS & STATE =====
// cat/sort/q = active filter, size/ci/cur = quick view selection, cart = bag items (saved in localStorage)
const $ = id => document.getElementById(id);
let cat = "all", sort = "featured", q = "", size = "M", ci = 0, cur = null, cart = [];
try { cart = JSON.parse(localStorage.getItem("av_cart") || "[]") || [] } catch (e) { cart = [] }
// Save the bag (safe if storage is blocked) and redraw it
const save = () => { try { localStorage.setItem("av_cart", JSON.stringify(cart)) } catch (e) { } render() };

// ===== 4. COLLECTION: FILTER / SEARCH / SORT / GRID =====
// Category chips
$("chips").innerHTML = ["all", ...new Set(P.map(p => p.c))].map(c => `<button class="chip${c === "all" ? " on" : ""}" data-c="${c}">${c === "all" ? "All" : c}</button>`).join("");
$("chips").onclick = e => { const b = e.target.closest(".chip"); if (!b) return; cat = b.dataset.c; document.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b)); list() };
$("sort").onchange = e => { sort = e.target.value; list() };
$("search").oninput = e => { q = e.target.value.trim().toLowerCase(); list() };

// Redraws the product grid using current category, search and sort
// 🖼️ [ပုံချိတ်ရန် ၃] grid card ပုံ - အောက်က class="media" ထဲက ${pic(p,0)} က ပထမအရောင်ပုံ (imgs[0]) ကို ပြပါတယ်။
function list() {
    let a = P.filter(p => (cat === "all" || p.c === cat) && (!q || (p.n + p.c + p.cn.join(" ")).toLowerCase().includes(q)));
    if (sort === "asc") a.sort((x, y) => x.p - y.p); if (sort === "desc") a.sort((x, y) => y.p - x.p);
    $("result").textContent = a.length + " item" + (a.length === 1 ? "" : "s");
    $("grid").innerHTML = a.length ? a.map(p => `<article class="card"><div class="media" data-v="${p.id}">${pic(p, 0)}${p.b ? `<span class="badge">${p.b}</span>` : ""}<button class="qa" data-a="${p.id}">Quick add — M</button></div>
<div class="pm"><span>${p.n}</span><span>$${p.p}</span></div><div class="cat">${p.c}</div><div class="sw">${p.col.map(c => `<span class="dot" style="background:${c}"></span>`).join("")}</div></article>`).join("") : '<div class="empty">No products match your search.</div>'
}
$("grid").onclick = e => { const a = e.target.closest("[data-a]"); if (a) { e.stopPropagation(); const p = P.find(x => x.id == a.dataset.a); add(p, "M", p.cn[0]); return } const v = e.target.closest("[data-v]"); if (v) openView(+v.dataset.v) };

// ===== 5. QUICK VIEW MODAL =====
// Quick view
// 🖼️ [ပုံချိတ်ရန် ၄] quick view ပုံ - body() ထဲက class="mm" ထဲက ${pic(p,ci)} ပါ။ အရောင်စက်ဝိုင်းနှိပ်ရင် ci ပြောင်းပြီး ပုံအရောင်ပါ လိုက်ပြောင်းပါတယ်။
function openView(id) { cur = P.find(p => p.id === id); size = "M"; ci = 0; body(); $("modal").classList.add("open"); $("ov").classList.add("open") }
function body() {
    const p = cur; $("mbody").innerHTML = `<div class="mm">${pic(p, ci)}</div><div class="mi">
<div class="row"><span class="eyebrow" style="margin:0">${p.c}</span><button class="x" data-x aria-label="Close">×</button></div>
<h3>${p.n}</h3><div style="color:var(--muted);font-size:1.1rem">$${p.p}</div><p style="color:var(--muted);font-size:.9rem">${p.d}</p>
<div class="lbl">Color: <strong>${p.cn[ci]}</strong></div>
<div class="sw">${p.col.map((c, i) => `<button class="dot" data-ci="${i}" aria-label="${p.cn[i]}" style="width:24px;height:24px;background:${c};outline:${i === ci ? "2px solid var(--text)" : "none"};outline-offset:2px"></button>`).join("")}</div>
<div class="lbl">Size</div><div class="sizes">${["XS", "S", "M", "L", "XL"].map(s => `<button class="sz${s === size ? " on" : ""}" data-sz="${s}">${s}</button>`).join("")}</div>
<button class="btn" data-add style="margin-top:auto">Add to Bag — $${p.p}</button></div>`
}
$("mbody").onclick = e => {
    const t = e.target; if (t.closest("[data-x]")) return closeAll();
    if (t.dataset.ci) { ci = +t.dataset.ci; body() } else if (t.dataset.sz) { size = t.dataset.sz; body() } else if (t.closest("[data-add]")) { add(cur, size, cur.cn[ci]); closeAll() }
};

// ===== 6. SHOPPING BAG: add, quantity, subtotal, free-shipping bar ($200 limit), checkout =====
// Cart
// 🖼️ [ပုံချိတ်ရန် ၅] cart ထဲ item သိမ်းတဲ့အခါ ရွေးထားတဲ့ အရောင်ရဲ့ ပုံလမ်းကြောင်း (img) ကိုပါ အောက်က cart.push({...}) ထဲမှာ သိမ်းပါတယ်။
function add(p, s, cn) {
    const i = p.cn.indexOf(cn), k = cart.find(x => x.id === p.id && x.s === s && x.cn === cn);
    k ? k.q++ : cart.push({ id: p.id, n: p.n, p: p.p, sil: p.s, s, cn, hex: p.col[i < 0 ? 0 : i], img: p.imgs ? p.imgs[i < 0 ? 0 : i] : "", q: 1 }); save(); toast(p.n + " (" + s + ") added to bag")
}
// 🖼️ [ပုံချိတ်ရန် ၆] cart thumbnail - အောက်က render() ထဲက class="th" မှာ x.img ရှိရင် ပုံအစစ်၊ မရှိရင် SVG ပြပါတယ်။ (ပုံမပါတဲ့ cart အဟောင်းတွေလည်း error မတက်ပါ)
function render() {
    const n = cart.reduce((a, x) => a + x.q, 0), t = cart.reduce((a, x) => a + x.q * x.p, 0);
    $("cnt").textContent = n; $("sub").textContent = "$" + t; $("bar").style.width = Math.min(100, t / 2) + "%";
    $("shipTxt").textContent = t >= 200 ? "You’ve unlocked free express shipping." : "Add $" + (200 - t) + " more for free express shipping";
    $("items").innerHTML = cart.length ? cart.map((x, i) => `<div class="it"><div class="th">${x.img ? `<img src="${x.img}" alt="${x.n}">` : svg(x.sil, x.hex)}</div><div>
<div class="row"><strong style="font-weight:500">${x.n}</strong><span>$${x.p * x.q}</span></div>
<div class="cat">${x.cn} · Size ${x.s}</div>
<div class="row"><div class="q"><button data-d="${i}" data-n="-1" aria-label="Decrease">−</button><span>${x.q}</span><button data-d="${i}" data-n="1" aria-label="Increase">+</button></div><button class="rm" data-d="${i}" data-n="-99">Remove</button></div></div></div>`).join("") : '<p class="empty">Your bag is empty.</p>'
}
$("items").onclick = e => { const b = e.target.closest("[data-d]"); if (!b) return; const i = +b.dataset.d; cart[i].q += +b.dataset.n; if (cart[i].q <= 0) cart.splice(i, 1); save() };
$("checkout").onclick = () => { if (!cart.length) return toast("Your bag is empty"); cart = []; save(); closeAll(); toast("Order confirmed — thank you for shopping Atelier Véra") };

// ===== 7. OPEN / CLOSE DRAWER & MODAL (Esc key also closes) =====
// Overlays
const openBag = () => { $("drawer").classList.add("open"); $("ov").classList.add("open") };
function closeAll() { ["drawer", "modal", "ov"].forEach(i => $(i).classList.remove("open")) }
$("bagBtn").onclick = openBag; $("closeBag").onclick = closeAll; $("ov").onclick = closeAll;
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll() });

// ===== 8. MOBILE MENU, THEME TOGGLE (circle-reveal from the button), TOAST =====
$("menuBtn").onclick = () => { const o = $("links").classList.toggle("open"); $("menuBtn").setAttribute("aria-expanded", o) };
$("links").onclick = e => { if (e.target.tagName === "A") $("links").classList.remove("open") };
$("themeBtn").onclick = e => {
    const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches, next = dark ? "light" : "dark", b = e.currentTarget.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), apply = () => { r.dataset.theme = next };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion:reduce)").matches) return apply();
    document.startViewTransition(apply).ready.then(() => r.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] }, { duration: 800, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }))
};

let tt; function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2600) }
// ===== 9. HERO SLIDER: side products act as prev/next, drop boxes slide in from left & right =====
// hi = current slide index, hz = size picked in hero (default M), tx = touch start x, pt = drop-box timer
let hi = 0, hz = "M", tx = 0, pt;
const HN = P.length, hv = $("heroArt");
// 🖼️ [ပုံချိတ်ရန် ၇] hero slider ပုံ - အောက်က class="it2" button တစ်ခုချင်းစီထဲက ${pic(p,0)} ပါ။ အလယ်ပုံ၊ ဘေးပုံ အားလုံး ပထမအရောင်ပုံကို သုံးပါတယ်။
hv.innerHTML = `<div class="ptxt pname" id="pn"></div><div class="ptxt pbrand" id="pb"></div><div class="dots" id="hd">${P.map((p, i) => `<button data-i="${i}" aria-label="Show ${p.n}"></button>`).join("")}</div><aside class="pnl pl" id="pl" aria-live="polite"></aside>${P.map((p, i) => `<button class="it2" data-k="${i}" aria-label="${p.n}">${pic(p, 0)}</button>`).join("")}<aside class="pnl pr" id="pr"></aside>`;
// Fills the LEFT box (name, brand, price, size) and RIGHT box (price, Order Now, Add to Cart)
function paint() {
    const p = P[hi];
    $("pl").innerHTML = `<div class="kv"><span>Price</span><strong>$${p.p}</strong></div><div class="kv" style="flex-direction:column;gap:.45rem"><span>Size</span><div class="sizes">${["XS", "S", "M", "L", "XL"].map(s => `<button class="sz${s === hz ? " on" : ""}" data-z="${s}">${s}</button>`).join("")}</div></div>`;
    $("pr").innerHTML = `<div class="eyebrow" style="margin-bottom:.2rem">${p.c} · ${p.cn[0]}</div><p style="color:var(--muted);font-size:.78rem">Size ${hz}</p><button class="btn" data-o>Order Now</button><button class="btn o" data-c>Add to Cart</button>`
}
// Moves the slider to product i: sets center / side / hidden positions, then re-plays the drop-box animation
function go(i) {
    hi = (i + HN) % HN; hz = "M"; const h = Math.floor(HN / 2);
    hv.querySelectorAll(".it2").forEach((el, k) => {
        const d = ((k - hi + HN + h) % HN) - h, dd = Math.max(-2, Math.min(2, d)), a = Math.abs(d);
        el.style.transform = `translate(calc(-50% + ${dd} * var(--dx)),-50%) scale(${a === 0 ? 1 : a === 1 ? .62 : .4})`;
        el.className = "it2 " + (a === 0 ? "c" : a === 1 ? "s" : "h"); el.style.zIndex = a === 0 ? 3 : 2; el.tabIndex = a > 1 ? -1 : 0
    });
    [...$("hd").children].forEach((b, k) => b.classList.toggle("on", k === hi));
    clearTimeout(pt);["pl", "pr", "pn", "pb"].forEach(i => $(i).classList.remove("in"));
    pt = setTimeout(() => { paint(); $("pn").textContent = P[hi].n; $("pb").textContent = "Atelier Véra";["pl", "pr", "pn", "pb"].forEach(i => $(i).classList.add("in")) }, 380)
}
// Hero clicks: size chip, product (side = move there, center = quick view), dots, Order Now, Add to Cart
hv.onclick = e => {
    const z = e.target.closest("[data-z]"); if (z) { hz = z.dataset.z; paint(); return }
    const k = e.target.closest("[data-k]"); if (k) { const n = +k.dataset.k; n === hi ? openView(P[hi].id) : go(n); return }
    const d = e.target.closest("[data-i]"); if (d) { go(+d.dataset.i); return }
    const p = P[hi];
    if (e.target.closest("[data-c]")) add(p, hz, p.cn[0]);
    if (e.target.closest("[data-o]")) { add(p, hz, p.cn[0]); openBag() }
};
// Swipe on touch screens + ←/→ keyboard keys
hv.addEventListener("touchstart", e => { tx = e.touches[0].clientX }, { passive: true });
hv.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) go(hi + (d < 0 ? 1 : -1)) });
hv.tabIndex = 0; hv.addEventListener("keydown", e => { if (e.target !== hv) return; if (e.key === "ArrowRight") go(hi + 1); if (e.key === "ArrowLeft") go(hi - 1) });
// START: show first hero product, draw the grid and the bag
go(0);
list(); render();