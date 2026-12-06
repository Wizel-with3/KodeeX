const products = [
  { id: "canva", name: "Canva Pro", category: "design", categoryName: "Design & video", price: 7.99, priceList: [{ label: "Canva Business, 1 year (full warranty)", amount: 35000 }], image: "canva.webp", description: "Design social posts, presentations, and polished visuals.", tag: "DESIGN" },
  { id: "capcut", name: "CapCut Pro", category: "design", categoryName: "Design & video", price: 6.99, image: "capcut.webp", description: "Edit short-form videos with a versatile creator toolkit.", tag: "VIDEO" },
  { id: "alight-motion", name: "Alight Motion", category: "design", categoryName: "Design & video", price: 4.99, image: "alight_motion.webp", description: "Make motion graphics, animated designs, and mobile videos.", tag: "MOTION DESIGN" },
  { id: "chatgpt", name: "ChatGPT Plus", category: "ai", categoryName: "AI & writing", price: 19.99, priceList: [{ label: "Share", amount: 30000 }, { label: "Private (no warranty)", amount: 65000 }, { label: "Private (full warranty)", amount: 115000 }, { label: "Own Mail", amount: 135000 }], image: "chatgpt.webp", description: "An AI assistant for writing, research, and everyday ideas.", tag: "AI ASSISTANT" },
  { id: "duolingo", name: "Duolingo Super", category: "learning", categoryName: "Learning", price: 9.99, image: "duolingo.webp", description: "Build a daily language-learning habit at your own pace.", tag: "LANGUAGES" },
  { id: "coursera", name: "Coursera Plus", category: "learning", categoryName: "Learning", price: 59.99, image: "coursera.webp", description: "Explore online courses and professional learning paths.", tag: "ONLINE LEARNING" },
  { id: "elsa-speak", name: "ELSA Speak Premium", category: "learning", categoryName: "Learning", price: 11.99, image: "elsaspeak.webp", description: "Practice English pronunciation with guided speaking lessons.", tag: "LANGUAGES" },
  { id: "edx", name: "edX Learning Pass", category: "learning", categoryName: "Learning", price: 29.99, image: "edx.webp", description: "Explore online courses and new subjects from anywhere.", tag: "ONLINE LEARNING" },
  { id: "express-vpn", name: "ExpressVPN", category: "privacy", categoryName: "Privacy", price: 12.99, image: "express_vpn.webp", description: "A VPN service for private browsing across your devices.", tag: "VPN" },
  { id: "happ-vpn", name: "Happ VPN", category: "privacy", categoryName: "Privacy", price: 5.99, image: "happ_vpn.webp", description: "A VPN app listing for private browsing on your devices.", tag: "VPN" },
  { id: "figma", name: "Figma Professional", category: "design", categoryName: "Design & video", price: 15, priceList: [{ label: "2-year plan (1 year full warranty)", amount: 48500 }], image: "figma.webp", description: "Design and collaborate on interface projects together.", tag: "DESIGN" },
  { id: "gemini", name: "Google Gemini Advanced", category: "ai", categoryName: "AI & writing", price: 19.99, priceList: [{ label: "1 month", amount: 15000 }, { label: "3 months", amount: 25000 }, { label: "6 months", amount: 44000 }, { label: "1 year", amount: 65000 }, { label: "18 months (Family Manager account)", amount: 95000 }], image: "gemini.webp", description: "Explore an AI assistant for creative and productivity tasks.", tag: "AI ASSISTANT" },
  { id: "leonardo-ai", name: "Leonardo AI", category: "ai", categoryName: "AI & writing", price: 12, priceList: [{ label: "Essential, 1 month (full warranty)", amount: 16500 }], image: "leonardo_ai.webp", description: "Generate and refine visual ideas with creative AI tools.", tag: "GENERATIVE AI" },
  { id: "meitu", name: "Meitu VIP", category: "design", categoryName: "Design & video", price: 6.99, image: "meitu.webp", description: "Edit photos and videos with creative tools and effects.", tag: "PHOTO & VIDEO" },
  { id: "muse-ai", name: "Muse AI", category: "ai", categoryName: "AI & writing", price: 9.99, priceList: [{ label: "1 billion tokens (no warranty)", amount: 25000 }], image: "muse_ai.webp", description: "A creative AI workspace for inspiration and idea-making.", tag: "GENERATIVE AI" },
  { id: "quillbot", name: "QuillBot Premium", category: "ai", categoryName: "AI & writing", price: 9.95, image: "quillbot.webp", description: "Writing and editing tools to help refine your words.", tag: "WRITING" },
  { id: "netflix", name: "Netflix", category: "entertainment", categoryName: "Entertainment", price: 15.49, priceList: [{ label: "Share plan (1 device)", amount: 20000 }, { label: "Own profile (private, 2 devices)", amount: 35000 }], image: "netflix.webp", description: "Browse a world of series, films, and entertainment.", tag: "STREAMING" },
  { id: "nordvpn", name: "NordVPN", category: "privacy", categoryName: "Privacy", price: 11.99, priceList: [{ label: "3-month coupon", amount: 25500 }], image: "nordvpn.webp", description: "A VPN service with tools for everyday online privacy.", tag: "VPN" },
  { id: "office365", name: "Microsoft 365 Personal", category: "productivity", categoryName: "Productivity", price: 9.99, image: "office365.webp", description: "A familiar suite for documents, spreadsheets, and work.", tag: "WORK & STUDY" },
  { id: "vs-code-kit", name: "VS Code Starter Kit", category: "development", categoryName: "Developer tools", price: 12, priceUnit: " / one-time", image: "vs_code.webp", description: "A sample digital bundle of editor settings, shortcuts, and project-start templates.", tag: "CODE STARTER", badge: "SAMPLE DOWNLOAD" },
  { id: "github-copilot", name: "GitHub Copilot", category: "development", categoryName: "Developer tools", price: 10, image: "github_copilot.webp", description: "AI coding assistance for completing code and exploring ideas.", tag: "AI CODING" },
  { id: "snapchat", name: "Snapchat+", category: "social", categoryName: "Social", price: 3.99, priceList: [{ label: "1 month", amount: 28500 }, { label: "3 months", amount: 52000 }, { label: "6 months (full warranty)", amount: 113000 }], image: "snapchat.webp", description: "Extra features for connecting and sharing on Snapchat.", tag: "SOCIAL" },
  { id: "spotify", name: "Spotify Premium", category: "entertainment", categoryName: "Entertainment", price: 11.99, image: "spotify.webp", description: "Listen to music and podcasts across your favorite devices.", tag: "MUSIC" },
  { id: "surfshark", name: "Surfshark One", category: "privacy", categoryName: "Privacy", price: 8.29, priceList: [{ label: "2-month plan (full warranty)", amount: 22000 }], image: "surfshark.webp", description: "A VPN service with additional online security features.", tag: "VPN" },
  { id: "super-grok", name: "SuperGrok", category: "ai", categoryName: "AI & writing", price: 30, image: "super_grok_ai.webp", description: "Explore an AI assistant for questions, research, and ideas.", tag: "AI ASSISTANT" },
  { id: "telegram", name: "Telegram Premium", category: "social", categoryName: "Social", price: 4.99, image: "telegram.webp", description: "Extra messaging features for chats and communities.", tag: "MESSAGING" },
  { id: "viber", name: "Viber Plus", category: "social", categoryName: "Social", price: 2.99, image: "viber.webp", description: "Explore extra features for calls, chats, and communities.", tag: "MESSAGING" },
  { id: "zoom", name: "Zoom Workplace Pro", category: "productivity", categoryName: "Productivity", price: 15.99, priceList: [{ label: "1 month (owner plan)", amount: 30000 }, { label: "4 months (owner plan)", amount: 110000 }], image: "zoom.webp", description: "Video meetings and collaboration for work or study.", tag: "MEETINGS" },
  { id: "youtube", name: "YouTube Premium", category: "entertainment", categoryName: "Entertainment", price: 13.99, image: "youtube.webp", description: "Enjoy videos, music, and creator content across devices.", tag: "VIDEO" }
];

function initializeStore(products) {
const productsById = new Map(products.map((product) => [product.id, product]));
const backButton = document.querySelector("#backButton");
const themeToggle = document.querySelector("#themeToggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const themeStorageKey = "rds-theme";

function setTheme(theme, save = false) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeToggle.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeColorMeta.content = isDark ? "#0d0b12" : "#faf9fc";

  if (save) {
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      console.warn("Could not save the selected theme.", error);
    }
  }
}

let savedTheme = "dark";
try {
  const storedTheme = localStorage.getItem(themeStorageKey);
  if (storedTheme === "light" || storedTheme === "dark") savedTheme = storedTheme;
} catch (error) {
  console.warn("Could not read the saved theme.", error);
}

setTheme(savedTheme);
let themeTransitionPending = false;

function clearThemeReveal() {
  const root = document.documentElement;
  root.style.removeProperty("--theme-origin-x");
  root.style.removeProperty("--theme-origin-y");
  root.style.removeProperty("--theme-reveal-radius");
  themeTransitionPending = false;
}

themeToggle.addEventListener("click", () => {
  if (themeTransitionPending) return;

  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  const applyTheme = () => setTheme(nextTheme, true);

  if (
    typeof document.startViewTransition !== "function" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.visibilityState !== "visible"
  ) {
    applyTheme();
    return;
  }

  const bounds = themeToggle.getBoundingClientRect();
  const originX = bounds.left + bounds.width / 2;
  const originY = bounds.top + bounds.height / 2;
  const revealRadius = Math.hypot(
    Math.max(originX, window.innerWidth - originX),
    Math.max(originY, window.innerHeight - originY)
  );
  const root = document.documentElement;

  root.style.setProperty("--theme-origin-x", `${originX}px`);
  root.style.setProperty("--theme-origin-y", `${originY}px`);
  root.style.setProperty("--theme-reveal-radius", `${revealRadius}px`);

  let transition;
  try {
    transition = document.startViewTransition(applyTheme);
  } catch (error) {
    console.warn("Could not animate the theme change.", error);
    applyTheme();
    clearThemeReveal();
    return;
  }

  themeTransitionPending = true;
  transition.ready.catch((error) => {
    console.warn("Theme reveal was skipped.", error);
    applyTheme();
    clearThemeReveal();
  });
  transition.finished.then(clearThemeReveal, (error) => {
    console.warn("Theme transition was interrupted.", error);
    applyTheme();
    clearThemeReveal();
  });
});

const productGrid = document.querySelector("#productGrid");

productGrid.innerHTML = products.map((product) => `
  <article class="product-card" data-category="${product.category}" data-name="${product.name} ${product.categoryName} ${product.description}">
    <div class="product-image-wrap">
      <span class="product-tag">${product.tag}</span>
      <img class="product-image" src="./img/${product.image}" alt="${product.name} app icon" loading="lazy">
      <span class="product-period">${product.badge || "SAMPLE PLAN"}</span>
    </div>
    <div class="product-info">
      <div class="product-title-wrap"><p class="product-type">${product.categoryName}</p><h3>${product.name}</h3></div>
      <div class="product-buy">
        ${product.priceList ? "" : `<span class="price">${formatPrice(product.price)}<small>${product.priceUnit || " / mo"}</small></span>`}
        <div class="product-actions">
          <button class="direct-order-button" type="button" data-direct-order="${product.id}" ${product.priceList && product.priceList.length > 1 ? "disabled" : ""}>Order</button>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart" ${product.priceList && product.priceList.length > 1 ? "disabled" : ""}>Add to cart</button>
        </div>
      </div>
    </div>
    <p class="product-description">${product.description}</p>
    ${product.priceList ? `<div class="product-price-list"><div class="product-price-list-heading"><strong>Plans &amp; prices</strong><span>MMK</span></div><div class="product-price-options" role="group" aria-label="Choose a plan for ${product.name}">${product.priceList.map((item, index) => `<label class="product-price-option"><input type="radio" name="plan-${product.id}" value="${index}" data-plan-select="${product.id}" ${product.priceList.length === 1 && index === 0 ? "checked" : ""}><span class="product-price-option-content"><span>${item.label}</span><strong>${item.amount.toLocaleString("en-US")} MMK</strong></span></label>`).join("")}</div></div>` : ""}
  </article>
`).join("");
document.querySelector('[data-category="all"] span').textContent = String(products.length).padStart(2, "0");

const cart = new Map();
const selectedCartItems = new Set();
const cartCount = document.querySelector("#cartCount");
const cartOpen = document.querySelector("#cartOpen");
const cartClose = document.querySelector("#cartClose");
const cartDrawer = document.querySelector("#cartDrawer");
const drawerBackdrop = document.querySelector("#drawerBackdrop");
const cartItems = document.querySelector("#cartItems");
const drawerCount = document.querySelector("#drawerCount");
const drawerFooter = document.querySelector("#drawerFooter");
const cartSubtotal = document.querySelector("#cartSubtotal");
const cartSelectionBar = document.querySelector("#cartSelectionBar");
const selectAllCartItems = document.querySelector("#selectAllCartItems");
const selectedItemCount = document.querySelector("#selectedItemCount");
const removeSelectedCartItems = document.querySelector("#removeSelectedCartItems");
const checkoutButton = document.querySelector("#checkoutButton");
const toast = document.querySelector("#toast");
let toastTimer;
let lastFocusedElement;

backButton.addEventListener("click", () => {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.assign("../index.html");
  }
});

function formatPrice(amount) {
  return `$${amount.toFixed(2).replace(/\.00$/, "")}`;
}

function formatAmount(amount, currency) {
  return currency === "MMK" ? `${amount.toLocaleString("en-US")} MMK` : formatPrice(amount);
}

function getSelectedPlan(productId) {
  const selectedPlan = productGrid.querySelector(`[data-plan-select="${productId}"]:checked`);
  if (!selectedPlan) return null;

  const product = productsById.get(productId);
  return product && product.priceList ? product.priceList[Number(selectedPlan.value)] : null;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function updateCartSummary() {
  let itemCount = 0;
  let selectedCount = 0;
  const selectedSubtotals = new Map();

  cart.forEach((cartItem, cartKey) => {
    itemCount += cartItem.quantity;
    if (selectedCartItems.has(cartKey)) {
      selectedCount += 1;
      const product = productsById.get(cartItem.productId);
      const plan = cartItem.planIndex === null ? null : product.priceList[cartItem.planIndex];
      const currency = plan ? "MMK" : "USD";
      const amount = plan ? plan.amount : product.price;
      selectedSubtotals.set(currency, (selectedSubtotals.get(currency) || 0) + amount * cartItem.quantity);
    }
  });

  cartCount.textContent = itemCount;
  cartOpen.setAttribute("aria-label", `Open shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
  drawerCount.textContent = `(${itemCount})`;
  cartSubtotal.textContent = selectedSubtotals.size
    ? [...selectedSubtotals].map(([currency, amount]) => formatAmount(amount, currency)).join(" · ")
    : formatPrice(0);
  drawerFooter.hidden = itemCount === 0;
  cartSelectionBar.hidden = itemCount === 0;
  selectedItemCount.textContent = `${selectedCount} selected`;
  selectAllCartItems.checked = cart.size > 0 && selectedCount === cart.size;
  selectAllCartItems.indeterminate = selectedCount > 0 && selectedCount < cart.size;
  removeSelectedCartItems.hidden = selectedCount === 0;
  removeSelectedCartItems.textContent = selectedCount === cart.size ? "Remove all" : "Remove selected";
  checkoutButton.disabled = selectedCount === 0;
}

function renderCart() {
  cartItems.replaceChildren();

  cart.forEach((cartItem, cartKey) => {
    const { productId, planIndex, quantity } = cartItem;
    const product = productsById.get(productId);
    const plan = planIndex === null ? null : product.priceList[planIndex];

    const line = document.createElement("div");
    line.className = "cart-line";

    const selectionLabel = document.createElement("label");
    selectionLabel.className = "custom-select cart-item-selector";
    const selectionCheckbox = document.createElement("input");
    selectionCheckbox.type = "checkbox";
    selectionCheckbox.checked = selectedCartItems.has(cartKey);
    selectionCheckbox.dataset.selectItem = cartKey;
    selectionCheckbox.setAttribute("aria-label", `Select ${product.name}${plan ? `, ${plan.label}` : ""} for checkout`);
    const selectionMark = document.createElement("span");
    selectionMark.className = "custom-checkbox-mark";
    selectionMark.setAttribute("aria-hidden", "true");
    selectionLabel.append(selectionCheckbox, selectionMark);

    const art = document.createElement("img");
    art.className = "cart-line-art";
    art.src = `./img/${product.image}`;
    art.alt = "";

    const copy = document.createElement("div");
    copy.className = "cart-line-copy";
    const name = document.createElement("strong");
    name.textContent = product.name;
    copy.append(name);
    if (plan) {
      const planLabel = document.createElement("small");
      planLabel.textContent = plan.label;
      copy.append(planLabel);
    }
    const quantityControl = document.createElement("div");
    quantityControl.className = "quantity-control";
    quantityControl.setAttribute("aria-label", `Quantity for ${product.name}${plan ? `, ${plan.label}` : ""}`);
    const quantityLabel = document.createElement("span");
    quantityLabel.className = "quantity-label";
    quantityLabel.textContent = "Qty";
    const decreaseButton = document.createElement("button");
    decreaseButton.className = "quantity-step";
    decreaseButton.type = "button";
    decreaseButton.dataset.cartKey = cartKey;
    decreaseButton.dataset.quantityChange = "-1";
    decreaseButton.setAttribute("aria-label", `Decrease ${product.name} quantity`);
    decreaseButton.disabled = quantity <= 1;
    decreaseButton.textContent = "−";
    const quantityValue = document.createElement("output");
    quantityValue.className = "quantity-value";
    quantityValue.value = String(quantity);
    quantityValue.textContent = String(quantity);
    const increaseButton = document.createElement("button");
    increaseButton.className = "quantity-step";
    increaseButton.type = "button";
    increaseButton.dataset.cartKey = cartKey;
    increaseButton.dataset.quantityChange = "1";
    increaseButton.setAttribute("aria-label", `Increase ${product.name} quantity`);
    increaseButton.textContent = "+";
    quantityControl.append(quantityLabel, decreaseButton, quantityValue, increaseButton);
    const removeButton = document.createElement("button");
    removeButton.className = "cart-remove";
    removeButton.type = "button";
    removeButton.dataset.remove = cartKey;
    removeButton.textContent = "Remove";
    copy.append(quantityControl, removeButton);

    const price = document.createElement("span");
    price.className = "cart-line-price";
    price.textContent = formatAmount((plan ? plan.amount : product.price) * quantity, plan ? "MMK" : "USD");
    line.append(selectionLabel, art, copy, price);
    cartItems.append(line);
  });

  if (cart.size === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "cart-empty";
    emptyMessage.append("Your bag's feeling a little light.");
    emptyMessage.append(document.createElement("br"));
    const shopLink = document.createElement("a");
    shopLink.href = "#shop";
    shopLink.id = "continueShopping";
    shopLink.textContent = "Find something good ↗";
    emptyMessage.append(shopLink);
    cartItems.append(emptyMessage);
  }

  updateCartSummary();
}

function openCart() {
  if (cartDrawer.classList.contains("is-open")) return;
  lastFocusedElement = document.activeElement;
  drawerBackdrop.hidden = false;
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOpen.setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-open");
  requestAnimationFrame(() => {
    drawerBackdrop.classList.add("is-visible");
    cartDrawer.classList.add("is-open");
    cartClose.focus();
  });
}

function closeCart() {
  if (!cartDrawer.classList.contains("is-open")) return;
  drawerBackdrop.classList.remove("is-visible");
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOpen.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");
  window.setTimeout(() => {
    drawerBackdrop.hidden = true;
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }, 280);
}

function addToCart(product, plan) {
  const planIndex = plan ? product.priceList.indexOf(plan) : null;
  const cartKey = plan ? `${product.id}::plan-${planIndex}` : product.id;
  const cartItem = cart.get(cartKey);
  if (!cartItem) selectedCartItems.add(cartKey);
  cart.set(cartKey, {
    productId: product.id,
    planIndex,
    quantity: (cartItem ? cartItem.quantity : 0) + 1,
  });
  renderCart();
  showToast(`${product.name}${plan ? ` — ${plan.label}` : ""} added to your bag`);
}

productGrid.addEventListener("change", (event) => {
  const planInput = event.target.closest("[data-plan-select]");
  if (!planInput) return;

  const card = planInput.closest(".product-card");
  card.querySelectorAll("[data-add], [data-direct-order]").forEach((button) => {
    button.disabled = !card.querySelector("[data-plan-select]:checked");
  });
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (!addButton) return;

  const product = productsById.get(addButton.dataset.add);
  const plan = product.priceList ? getSelectedPlan(product.id) : null;
  if (product.priceList && !plan) {
    showToast("Choose a plan first.");
    return;
  }
  addToCart(product, plan);
});

function openOrderForm(items) {
  const params = new URLSearchParams({ rdsCart: JSON.stringify(items) });
  window.location.assign(`./orderform/form.html?${params}`);
}

document.querySelectorAll("[data-direct-order]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = productsById.get(button.dataset.directOrder);
    if (!product) {
      showToast("This product could not be found.");
      return;
    }

    const plan = product.priceList ? getSelectedPlan(product.id) : null;
    if (product.priceList && !plan) {
      showToast("Choose a plan first.");
      return;
    }

    openOrderForm([{
      id: product.id,
      name: product.name,
      plan: plan ? plan.label : "",
      price: plan ? plan.amount : product.price,
      currency: plan ? "MMK" : "USD",
      quantity: 1,
    }]);
  });
});

cartOpen.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity-change]");
  if (quantityButton) {
    const cartKey = quantityButton.dataset.cartKey;
    const cartItem = cart.get(cartKey);
    if (cartItem) {
      const nextQuantity = cartItem.quantity + Number(quantityButton.dataset.quantityChange);
      if (nextQuantity >= 1) {
        cart.set(cartKey, { ...cartItem, quantity: nextQuantity });
        renderCart();
        let nextButton = cartItems.querySelector(`[data-cart-key="${cartKey}"][data-quantity-change="${quantityButton.dataset.quantityChange}"]`);
        if (!nextButton || nextButton.disabled) {
          nextButton = cartItems.querySelector(`[data-cart-key="${cartKey}"][data-quantity-change="1"]`);
        }
        if (nextButton) nextButton.focus();
      }
    }
    return;
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    selectedCartItems.delete(removeButton.dataset.remove);
    renderCart();
    return;
  }

  if (event.target.closest("#continueShopping")) closeCart();
});

cartItems.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-select-item]");
  if (!checkbox) return;

  if (checkbox.checked) selectedCartItems.add(checkbox.dataset.selectItem);
  else selectedCartItems.delete(checkbox.dataset.selectItem);
  updateCartSummary();
});

selectAllCartItems.addEventListener("change", () => {
  cart.forEach((cartItem, cartKey) => {
    if (selectAllCartItems.checked) selectedCartItems.add(cartKey);
    else selectedCartItems.delete(cartKey);
  });
  cartItems.querySelectorAll("[data-select-item]").forEach((checkbox) => {
    checkbox.checked = selectAllCartItems.checked;
  });
  updateCartSummary();
});

removeSelectedCartItems.addEventListener("click", () => {
  const selectedIds = [...selectedCartItems].filter((id) => cart.has(id));
  selectedIds.forEach((id) => {
    cart.delete(id);
    selectedCartItems.delete(id);
  });
  renderCart();
});

checkoutButton.addEventListener("click", () => {
  const items = [...cart]
    .filter(([cartKey]) => selectedCartItems.has(cartKey))
    .map(([, cartItem]) => {
      const product = productsById.get(cartItem.productId);
      const plan = cartItem.planIndex === null ? null : product.priceList[cartItem.planIndex];
      return {
        id: product.id,
        name: product.name,
        plan: plan ? plan.label : "",
        price: plan ? plan.amount : product.price,
        currency: plan ? "MMK" : "USD",
        quantity: cartItem.quantity,
      };
    });

  if (items.length === 0) {
    showToast("Select at least one item to continue.");
    return;
  }

  openOrderForm(items);
});

const productSearch = document.querySelector("#productSearch");
const productCards = [...productGrid.querySelectorAll(".product-card")];
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const emptyState = document.querySelector("#emptyState");
const resultsSummary = document.querySelector("#resultsSummary");
let activeCategory = "all";

function filterProducts() {
  const query = productSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = card.dataset.name.toLowerCase().includes(query);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
  resultsSummary.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "app" : "apps"}`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    filterProducts();
  });
});

productSearch.addEventListener("input", filterProducts);
document.querySelector(".search-toggle").addEventListener("click", () => {
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => productSearch.focus(), 350);
});

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  mainNav.classList.toggle("is-open", isOpen);
});
mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) closeCart();
  if (event.key === "Tab" && cartDrawer.classList.contains("is-open")) {
    const focusable = [...cartDrawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      cartDrawer.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const focusIsInside = cartDrawer.contains(document.activeElement);
    if (!focusIsInside) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && (document.activeElement === first || document.activeElement === cartDrawer)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
}

if (Array.isArray(products) && products.length > 0) {
  initializeStore(products);
} else {
  console.error("The local RDS product catalog is missing or invalid.");
  const resultsSummary = document.querySelector("#resultsSummary");
  const emptyState = document.querySelector("#emptyState");
  resultsSummary.textContent = "The catalog is unavailable.";
  emptyState.textContent = "The local catalog could not be loaded.";
  emptyState.hidden = false;
}

