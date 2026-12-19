// ===== 1. PRODUCT DATA — each imgs entry matches its color in col / cn =====
const P = [
    { id: 15, n: "Embroidered Tommy Logo Hoodie", c: "Hoodies", p: 95, b: "New", col: ["#d9c6a9", "#222222", "#9b9b97", "#182b47", "#a92b32", "#f4f2ee"], cn: ["Beige", "Black", "Grey Heather", "Navy Blue", "Red", "White"], imgs: ["./img/Embroidered Tommy Logo Hoodie beige.webp", "./img/Embroidered Tommy Logo Hoodie black.webp", "./img/Embroidered Tommy Logo Hoodie grey heather.webp", "./img/Embroidered Tommy Logo Hoodie navy blue.webp", "./img/Embroidered Tommy Logo Hoodie red.webp", "./img/Embroidered Tommy Logo Hoodie white.webp"], d: "Soft fleece pullover hoodie with embroidered chest logo, drawcord hood and kangaroo pocket.", s: "tee" },
    { id: 16, n: "Essential V-Neck Sweater", c: "Knitwear", p: 110, b: "", col: ["#4d657b", "#d6c5a6", "#222222", "#929391", "#172b45"], cn: ["Anchor Blue", "Beige", "Black", "Medium Grey Heather", "Navy Blue"], imgs: ["./img/Essential V-Neck Sweater anchor blue.webp", "./img/Essential V-Neck Sweater beige.webp", "./img/Essential V-Neck Sweater black.webp", "./img/Essential V-Neck Sweater medium grey heather.webp", "./img/Essential V-Neck Sweater navy blue.webp"], d: "A versatile V-neck sweater with a soft, comfortable knit.", s: "tee" },
    { id: 17, n: "Essential Zip Hoodie", c: "Hoodies", p: 110, b: "", col: ["#222222", "#888888", "#1c2b43", "#bdb8ab", "#555b46"], cn: ["Black", "Grey", "Navy", "Sugarcane Heather", "Utility Olive"], imgs: ["./img/Essential Zip Hoodie black.webp", "./img/Essential Zip Hoodie grey.webp", "./img/Essential Zip Hoodie navy.webp", "./img/Essential Zip Hoodie sugarcane heather.webp", "./img/Essential Zip Hoodie utility olive.webp"], d: "Full-zip fleece hoodie with front pockets and a comfortable everyday fit.", s: "jacket" },
    { id: 18, n: "Everyday Pocket T-Shirt", c: "T-Shirts", p: 55, b: "", col: ["#68718b", "#c3a676", "#1f2c42", "#f6f4ee", "#282827"], cn: ["Faded Indigo", "Golden Sandstone", "Navy", "Optic White", "Washed Black"], imgs: ["./img/Everyday Pocket T-Shirt faded indigo.webp", "./img/Everyday Pocket T-Shirt golden sandstone.webp", "./img/Everyday Pocket T-Shirt navy.webp", "./img/Everyday Pocket T-Shirt optic white.webp", "./img/Everyday Pocket T-Shirt washed black.webp"], d: "Easy crew-neck tee with a chest pocket, made for everyday wear.", s: "tee" },
    { id: 19, n: "Everyday T-Shirt", c: "T-Shirts", p: 45, b: "", col: ["#252525", "#2e5e9d", "#e3c64f", "#bcbdb9", "#f5f4ef", "#ba2d37"], cn: ["Black", "Cobalt", "Countryside Yellow", "Light Grey Heather", "Optic White", "Primary Red"], imgs: ["./img/Everyday T-Shirt black.webp", "./img/Everyday T-Shirt Cobalt.webp", "./img/Everyday T-Shirt countryside yellow.webp", "./img/Everyday T-Shirt light grey heather.webp", "./img/Everyday T-Shirt optic white.webp", "./img/Everyday T-Shirt primary red.webp"], d: "A straightforward crew-neck cotton T-shirt for daily rotation.", s: "tee" },
    { id: 20, n: "Georgia Long Sleeve T-Shirt", c: "T-Shirts", p: 65, b: "", col: ["#211f22", "#27364a", "#b3664b", "#f5f4ef"], cn: ["Black", "Blue Night", "Pottery", "White"], imgs: ["./img/Georgia Long Sleeve T-Shirt black.webp", "./img/Georgia Long Sleeve T-Shirt blue night.webp", "./img/Georgia Long Sleeve T-Shirt pottery.webp", "./img/Georgia Long Sleeve T-Shirt white.webp"], d: "Clean long-sleeve crew with a ribbed collar and easy everyday fit.", s: "tee" },
    { id: 21, n: "Men's Stretch Piqué Striped Collar T-Shirt", c: "T-Shirts", p: 80, b: "Limited", col: ["#d2b798", "#222222", "#674a3b", "#172944", "#f5f4ef"], cn: ["Beige", "Black", "Brown", "Navy", "White"], imgs: ["./img/Men's Stretch Piqué Striped Collar T-Shirt beige.webp", "./img/Men's Stretch Piqué Striped Collar T-Shirt black.webp", "./img/Men's Stretch Piqué Striped Collar T-Shirt brown.webp", "./img/Men's Stretch Piqué Striped Collar T-Shirt navy.webp", "./img/Men's Stretch Piqué Striped Collar T-Shirt white.webp"], d: "Stretch piqué tee with a tipped contrast collar and tonal chest logo.", s: "tee" },
    { id: 22, n: "Trefoil Essentials T-Shirt", c: "T-Shirts", p: 45, b: "", col: ["#262626", "#92b5c5", "#aa9d79", "#999a97", "#f4f3ef"], cn: ["Black", "Clear Sky", "Khaki Three", "Medium Grey Heather", "White"], imgs: ["./img/TREFOIL ESSENTIALS T-SHIRT black.webp", "./img/TREFOIL ESSENTIALS T-SHIRT clear sky.webp", "./img/TREFOIL ESSENTIALS T-SHIRT khaki three.webp", "./img/TREFOIL ESSENTIALS T-SHIRT medium grey heather.webp", "./img/TREFOIL ESSENTIALS T-SHIRT white.webp"], d: "Everyday cotton tee with a small embroidered logo on the chest.", s: "tee" }
];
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
const pic = (p, i = 0, eager) => p.imgs && p.imgs[i] ? `<img src="${p.imgs[i]}" alt="${p.n} — ${p.cn[i]}"${eager ? "" : ' loading="lazy"'} draggable="false">` : svg(p.s, p.col[i]);

// Smooth cross-fade: preloads the new image, then fades it in over the old one (fast clicks are safe)
function swapPic(box, html) {
    if (!box) return;
    const tk = box._tk = (box._tk || 0) + 1, t = document.createElement("template"); t.innerHTML = html.trim();
    const nw = t.content.firstElementChild; if (!nw) return;
    const run = () => {
        if (tk !== box._tk) return;
        const olds = [...box.querySelectorAll(":scope > img, :scope > svg")];
        nw.classList.add("sw-new"); olds.length ? olds[olds.length - 1].after(nw) : box.prepend(nw);
        const an = olds.length && olds[olds.length - 1].getAnimations ? olds[olds.length - 1].getAnimations()[0] : null; if (an) nw.style.animationDelay = `-${an.currentTime}ms`;
        void nw.offsetWidth; nw.classList.add("show"); olds.forEach(o => o.classList.add("sw-old"));
        setTimeout(() => { if (tk !== box._tk) return; olds.forEach(o => o.remove()); nw.classList.remove("sw-new", "show") }, 520)
    };
    nw.tagName === "IMG" ? nw.decode().then(run, run) : run()
}
// ===== 3. HELPERS & STATE =====
// cat/sort/q = active filter, size/ci/cur = quick view selection, cart = bag items (saved in localStorage)
const $ = id => document.getElementById(id);
let cat = "all", sort = "featured", q = "", size = "M", ci = 0, cur = null, cart = [];
try { cart = JSON.parse(localStorage.getItem("av_cart") || "[]") || [] } catch (e) { cart = [] }
cart = cart.filter(x => P.some(p => p.id === x.id)); // drops items of removed products (e.g. Poplin Studio Overshirt) from old saved bags
// 🔗 ORDER FORM LINK — change this if the two files live in different folders (e.g. "../orderform/telegram-order-form.html")
const ORDER_FORM = "clothingorder.html";
// Scroll reveal: rv(elements) fades them up once they enter the screen (stagger = delay by position)
const revealIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target) } }), { threshold: .1, rootMargin: "0px 0px -40px 0px" }) : null;
const rv = (els, stagger = true) => els.forEach((el, i) => { el.classList.add("rv"); el.style.setProperty("--i", stagger ? i % 8 : 0); revealIO ? revealIO.observe(el) : el.classList.add("in") });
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
    $("grid").innerHTML = a.length ? a.map(p => `<article class="card" data-ci="0"><div class="media" data-v="${p.id}">${pic(p, 0)}${p.b ? `<span class="badge">${p.b}</span>` : ""}<button class="qa" data-a="${p.id}">Add to Card</button></div>
<div class="pm"><span>${p.n}</span><span>$${p.p}</span></div><div class="cat">${p.c}</div><div class="sw">${p.col.map((c, i) => `<button type="button" class="dot${i === 0 ? " on" : ""}" data-g="${p.id}" data-ci="${i}" aria-label="${p.cn[i]}" title="${p.cn[i]}" style="background:${c}"></button>`).join("")}<span class="cl">${p.cn[0]}</span></div></article>`).join("") : '<div class="empty">No products match your search.</div>';
    rv([...$("grid").querySelectorAll(".card")])
}
$("grid").onclick = e => {
    // colour dot: swap the card image to that colour
    const g = e.target.closest("[data-g]");
    if (g) {
        e.stopPropagation();
        const p = P.find(x => x.id == g.dataset.g), i = +g.dataset.ci, card = g.closest(".card"), m = card.querySelector(".media");
        card.dataset.ci = i;
        card.querySelectorAll("[data-g]").forEach(x => x.classList.toggle("on", x === g));
        swapPic(m, pic(p, i, 1));
        const cl = card.querySelector(".cl"); if (cl) { cl.classList.add("chg"); setTimeout(() => { cl.textContent = p.cn[i]; cl.classList.remove("chg") }, 160) }
        return
    }
    const sel = el => +(el.closest(".card").dataset.ci || 0);
    const a = e.target.closest("[data-a]"); if (a) { e.stopPropagation(); const p = P.find(x => x.id == a.dataset.a); add(p, "M", p.cn[sel(a)]); return }
    const v = e.target.closest("[data-v]"); if (v) openView(+v.dataset.v, sel(v))
};

// ===== 5. QUICK VIEW MODAL =====
// Quick view
// 🖼️ [ပုံချိတ်ရန် ၄] quick view ပုံ - body() ထဲက class="mm" ထဲက ${pic(p,ci)} ပါ။ အရောင်စက်ဝိုင်းနှိပ်ရင် ci ပြောင်းပြီး ပုံအရောင်ပါ လိုက်ပြောင်းပါတယ်။
function openView(id, c = 0) { cur = P.find(p => p.id === id); size = "M"; ci = c; body(); $("modal").classList.add("open"); $("ov").classList.add("open") }
function body() {
    const p = cur; $("mbody").innerHTML = `<div class="mm">${pic(p, ci)}</div><div class="mi">
<div class="row"><span class="eyebrow" style="margin:0">${p.c}</span><button class="x" data-x aria-label="Close">×</button></div>
<h3>${p.n}</h3><div style="color:var(--muted);font-size:1.1rem">$${p.p}</div><p style="color:var(--muted);font-size:.9rem">${p.d}</p>
<div class="lbl">Color: <strong>${p.cn[ci]}</strong></div>
<div class="sw">${p.col.map((c, i) => `<button class="dot" data-ci="${i}" aria-label="${p.cn[i]}" style="width:24px;height:24px;background:${c};outline:2px solid ${i === ci ? "var(--text)" : "transparent"};outline-offset:2px"></button>`).join("")}</div>
<div class="lbl">Size</div><div class="sizes">${["XS", "S", "M", "L", "XL"].map(s => `<button class="sz${s === size ? " on" : ""}" data-sz="${s}">${s}</button>`).join("")}</div>
<button class="btn" data-add style="margin-top:auto">Add to Bag — $${p.p}</button></div>`
}
$("mbody").onclick = e => {
    const t = e.target; if (t.closest("[data-x]")) return closeAll();
    if (t.dataset.ci) {
        ci = +t.dataset.ci; const mb = $("mbody");
        swapPic(mb.querySelector(".mm"), pic(cur, ci, 1)); mb.querySelector(".lbl strong").textContent = cur.cn[ci];
        mb.querySelectorAll("[data-ci]").forEach(b => b.style.outlineColor = +b.dataset.ci === ci ? "var(--text)" : "transparent")
    } else if (t.dataset.sz) { size = t.dataset.sz; body() } else if (t.closest("[data-add]")) { add(cur, size, cur.cn[ci]); closeAll() }
};

// ===== 6. SHOPPING BAG: add, quantity, subtotal, checkout =====
// Cart
// 🖼️ [ပုံချိတ်ရန် ၅] cart ထဲ item သိမ်းတဲ့အခါ ရွေးထားတဲ့ အရောင်ရဲ့ ပုံလမ်းကြောင်း (img) ကိုပါ အောက်က cart.push({...}) ထဲမှာ သိမ်းပါတယ်။
function add(p, s, cn) {
    const i = p.cn.indexOf(cn), k = cart.find(x => x.id === p.id && x.s === s && x.cn === cn);
    k ? k.q++ : cart.push({ id: p.id, n: p.n, p: p.p, sil: p.s, s, cn, hex: p.col[i < 0 ? 0 : i], img: p.imgs ? p.imgs[i < 0 ? 0 : i] : "", q: 1 }); save(); toast(p.n + " (" + s + ") added to bag")
}
// 🖼️ [ပုံချိတ်ရန် ၆] cart thumbnail - အောက်က render() ထဲက class="th" မှာ x.img ရှိရင် ပုံအစစ်၊ မရှိရင် SVG ပြပါတယ်။ (ပုံမပါတဲ့ cart အဟောင်းတွေလည်း error မတက်ပါ)
function render() {
    const n = cart.reduce((a, x) => a + x.q, 0), t = cart.reduce((a, x) => a + x.q * x.p, 0);
    const cn = $("cnt"); if (cn.textContent != n) { cn.classList.remove("bump"); void cn.offsetWidth; cn.classList.add("bump") } cn.textContent = n; $("sub").textContent = "$" + t;
    $("items").innerHTML = cart.length ? cart.map((x, i) => `<div class="it" style="--i:${i}"><div class="th">${x.img ? `<img src="${x.img}" alt="${x.n}">` : svg(x.sil, x.hex)}</div><div>
<div class="row"><strong style="font-weight:500">${x.n}</strong><span>$${x.p * x.q}</span></div>
<div class="cat">${x.cn} · Size ${x.s}</div>
<div class="row"><div class="q"><button data-d="${i}" data-n="-1" aria-label="Decrease">−</button><span>${x.q}</span><button data-d="${i}" data-n="1" aria-label="Increase">+</button></div><button class="rm" data-d="${i}" data-n="-99">Remove</button></div></div></div>`).join("") : '<p class="empty">Your bag is empty.</p>'
}
$("items").onclick = e => { const b = e.target.closest("[data-d]"); if (!b) return; const i = +b.dataset.d; cart[i].q += +b.dataset.n; if (cart[i].q <= 0) cart.splice(i, 1); save() };
// 🔗 Sends the customer to telegram-order-form.html (page fades out first). Bag checkout = mode "cart", hero Order Now = mode "product"
function toForm(extra) {
    const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches, u = new URL(ORDER_FORM, window.location.href);
    Object.entries({ source: "clothing", currency: "USD", theme: dark ? "dark" : "light", return: new URL("clothingindex.html", window.location.href).href, ...extra }).forEach(([k, v]) => u.searchParams.set(k, v));
    $("checkout").classList.add("busy"); document.body.classList.add("leaving");
    setTimeout(() => { window.location.href = u.href }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 260)
}
$("checkout").onclick = () => {
    if (!cart.length) return toast("Your bag is empty");
    toForm({ mode: "cart", cart: JSON.stringify(cart.map(x => ({ name: x.n, color: x.cn, size: x.s, quantity: x.q, price: x.p }))) })
};

// ===== 7. OPEN / CLOSE DRAWER & MODAL (Esc key also closes) =====
// Overlays
const openBag = () => { $("drawer").classList.add("open"); $("ov").classList.add("open"); $("items").classList.add("stag"); setTimeout(() => $("items").classList.remove("stag"), 900) };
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
let hi = 0, hz = "M", hc = 0, tx = 0, pt;
const HN = P.length, hv = $("heroArt");
// 🖼️ [ပုံချိတ်ရန် ၇] hero slider ပုံ - အောက်က class="it2" button တစ်ခုချင်းစီထဲက ${pic(p,0)} ပါ။ အလယ်ပုံ၊ ဘေးပုံ အားလုံး ပထမအရောင်ပုံကို သုံးပါတယ်။
hv.innerHTML = `<div class="ptxt pname" id="pn"></div><div class="ptxt pbrand" id="pb"></div><div class="dots" id="hd">${P.map((p, i) => `<button data-i="${i}" aria-label="Show ${p.n}"></button>`).join("")}</div><aside class="pnl pl" id="pl" aria-live="polite"></aside>${P.map((p, i) => `<button class="it2" data-k="${i}" aria-label="${p.n}">${pic(p, 0, 1)}</button>`).join("")}<aside class="pnl pr" id="pr"></aside>`;
// Fills the LEFT box (name, brand, price, size) and RIGHT box (price, Order Now, Add to Cart)
function paint() {
    const p = P[hi];
    $("pl").innerHTML = `<div class="kv"><span>Price</span><strong>$${p.p}</strong></div><div class="kv" style="flex-direction:column;gap:.4rem"><span>Size</span><div class="sizes">${["XS", "S", "M", "L", "XL"].map(s => `<button class="sz${s === hz ? " on" : ""}" data-z="${s}">${s}</button>`).join("")}</div></div><div class="kv" style="flex-direction:column;gap:.45rem"><span>Color — <b id="hcn" style="font-weight:500;color:var(--text)">${p.cn[hc]}</b></span><div class="sw">${p.col.map((c, i) => `<button type="button" class="dot${i === hc ? " on" : ""}" data-hc="${i}" aria-label="${p.cn[i]}" title="${p.cn[i]}" style="background:${c}"></button>`).join("")}</div></div>`;
    $("pr").innerHTML = `<div class="eyebrow" id="hce" style="margin-bottom:.2rem">${p.c} · ${p.cn[hc]}</div><p style="color:var(--muted);font-size:.78rem">Size ${hz}</p><button class="btn" data-o>Order Now</button><button class="btn o" data-c>Add to Cart</button>`
}
// Moves the slider to product i: sets center / side / hidden positions, then re-plays the drop-box animation
function go(i) {
    const prev = hi; hi = (i + HN) % HN; hz = "M"; const h = Math.floor(HN / 2);
    if (hc && prev !== hi) swapPic(hv.querySelector(`.it2[data-k="${prev}"]`), pic(P[prev], 0, 1)); hc = 0;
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
    const hb = e.target.closest("[data-hc]");
    if (hb) {
        const n = +hb.dataset.hc, p0 = P[hi]; if (n === hc) return; hc = n;
        swapPic(hv.querySelector(`.it2[data-k="${hi}"]`), pic(p0, n, 1));
        $("pl").querySelectorAll("[data-hc]").forEach(b => b.classList.toggle("on", +b.dataset.hc === n));
        $("hcn").textContent = p0.cn[n]; $("hce").textContent = p0.c + " · " + p0.cn[n]; return
    }
    const k = e.target.closest("[data-k]"); if (k) { const n = +k.dataset.k; n === hi ? openView(P[hi].id, hc) : go(n); return }
    const d = e.target.closest("[data-i]"); if (d) { go(+d.dataset.i); return }
    const p = P[hi];
    if (e.target.closest("[data-c]")) add(p, hz, p.cn[hc]);
    if (e.target.closest("[data-o]")) toForm({ mode: "product", name: p.n, color: p.cn[hc], size: hz, price: p.p })
};
// Swipe on touch screens + ←/→ keyboard keys
hv.addEventListener("touchstart", e => { tx = e.touches[0].clientX }, { passive: true });
hv.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) go(hi + (d < 0 ? 1 : -1)) });
hv.tabIndex = 0; hv.addEventListener("keydown", e => { if (e.target !== hv) return; if (e.key === "ArrowRight") go(hi + 1); if (e.key === "ArrowLeft") go(hi - 1) });
// START: show first hero product, draw the grid and the bag
go(0);
list(); render();
// Header gets a soft shadow once the page is scrolled
const hdr = document.querySelector("header"), onScroll = () => hdr.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
// Page sections fade in as they scroll into view
rv([...document.querySelectorAll(".sh,.tools,#about,.fg")], false);
// Back from the order form (back button / cache): undo the fade-out
addEventListener("pageshow", () => { document.body.classList.remove("leaving"); $("checkout").classList.remove("busy") });
// Order finished on the form page → empty the bag and say thanks
if (new URLSearchParams(location.search).has("ordered")) { cart = []; save(); history.replaceState(null, "", location.pathname + location.hash); setTimeout(() => toast("Order sent — thank you! ✓"), 600) }