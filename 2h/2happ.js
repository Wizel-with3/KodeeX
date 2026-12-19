const offers = [];

const categoryLabels = {
  skins: "Skins",
  "game-currency": "Game currency",
  mounts: "Mounts",
  "crafting-items": "Crafting items"
};
const offerGrid = document.querySelector("#offerGrid");
const emptyState = document.querySelector("#emptyState");
const sortOffers = document.querySelector("#sortOffers");
const searchForm = document.querySelector("#searchForm");
const heroSearch = document.querySelector("#heroSearch");
const offersSection = document.querySelector("#offers");
const offerDialog = document.querySelector("#offerDialog");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogDescription = document.querySelector("#dialogDescription");
const dialogDelivery = document.querySelector("#dialogDelivery");
const infoDialog = document.querySelector("#infoDialog");
const infoDialogTitle = document.querySelector("#infoDialogTitle");
const infoDialogMessage = document.querySelector("#infoDialogMessage");
const USD_TO_MMK = 2093.7;
let activeCategory = "all";
let activeSearchTerm = "";
const savedOffers = new Set();
const gameGrid = document.querySelector(".game-grid");
const albionItemsSection = document.querySelector("#albion-items");
const filters = document.querySelector(".filters");
const hasOffersUI = Boolean(filters && offerGrid && emptyState && sortOffers && offersSection);

if (gameGrid && albionItemsSection) {
  gameGrid.addEventListener("click", (event) => {
    const gameCard = event.target.closest(".game-albion");
    if (!gameCard || !window.matchMedia("(max-width: 720px)").matches) return;

    event.preventDefault();
    albionItemsSection.classList.add("is-selected");
    albionItemsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function parseAmountValue(value) {
  const text = String(value || "").trim().toLowerCase().replace(/,/g, "");
  if (!text) return 0;
  const multiplier = text.includes("m") ? 1000000 : text.includes("k") ? 1000 : 1;
  const numeric = Number(text.replace(/[km]/g, ""));
  return Number.isFinite(numeric) ? numeric * multiplier : 0;
}

function trimAmountNumber(value) {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function formatAmountValue(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num === 0) return "";
  const abs = Math.abs(num);
  if (abs >= 1000000) return `${trimAmountNumber(num / 1000000)}m`;
  if (abs >= 1000) return `${trimAmountNumber(num / 1000)}k`;
  return trimAmountNumber(num);
}

document.querySelectorAll(".albion-item-amount").forEach((input) => {
  input.addEventListener("input", () => {
    const prevDisplay = input.dataset.displayValue || "";
    const prevRaw = input.dataset.rawAmount ? Number(input.dataset.rawAmount) : 0;
    let parsed;
    if (prevRaw > 0 && prevDisplay && input.value.startsWith(prevDisplay)) {
      const extraDigits = input.value.slice(prevDisplay.length).replace(/[^0-9.]/g, "");
      parsed = extraDigits ? Number(String(prevRaw) + extraDigits) : parseAmountValue(input.value);
    } else {
      parsed = parseAmountValue(input.value);
    }
    input.dataset.rawAmount = parsed > 0 ? String(parsed) : "";
    input.value = parsed > 0 ? formatAmountValue(parsed) : input.value;
    input.dataset.displayValue = input.value;
  });
});

document.querySelectorAll("[data-item]").forEach((button) => {
  button.addEventListener("click", () => {
    const itemName = button.dataset.item;
    const action = button.dataset.action || "buy";
    const amountInput = button.closest(".albion-item-content").querySelector(".albion-item-amount");
    const rawAmount = amountInput?.dataset.rawAmount ? Number(amountInput.dataset.rawAmount) : parseAmountValue(amountInput?.value);
    const amount = rawAmount > 0 ? String(rawAmount) : (amountInput?.value.trim() || "");
    const name = amount ? `${itemName} - ${amount}` : itemName;
    const params = new URLSearchParams({
      mode: "product",
      source: "2h",
      action,
      name,
      size: "One item",
      return: new URL("2hindex.html", window.location.href).href
    });
    const card = button.closest(".albion-item-card");
    const unitPrice = Number(action === "sell" ? card?.dataset.sellPrice : card?.dataset.buyPrice) || 0;
    const quantity = Number(amount);
    if (unitPrice > 0 && quantity > 0) params.set("price", String(Math.round(unitPrice * quantity / 1000000))); // price is per 1m amount
    window.location.href = `${action === "sell" ? "2hsellorder.html" : "2hbuyorder.html"}?${params.toString()}`;
  });
});

function formatMMK(usdAmount) {
  const amount = Math.round((usdAmount * USD_TO_MMK) / 100) * 100;
  return `${amount.toLocaleString("en-US")} MMK`;
}

function createOfferCard(offer) {
  const isSaved = savedOffers.has(offer.id);
  const card = document.createElement("article");
  card.className = "offer-card";
  card.dataset.category = offer.category;
  card.innerHTML = `
    <div class="offer-art art-${offer.category}" role="img" aria-label="${offer.name} item artwork">
      <span class="offer-kind">${categoryLabels[offer.category]}</span>
      <button class="favorite-button${isSaved ? " is-saved" : ""}" type="button" data-favorite="${offer.id}" aria-label="${isSaved ? "Remove" : "Save"} ${offer.name}${isSaved ? " from" : " to"} saved offers" aria-pressed="${isSaved}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.9c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z"></path></svg>
      </button>
      ${offer.art}
    </div>
    <div class="offer-content">
      <p class="game-name">${offer.game}</p>
      <h3 class="offer-title" title="${offer.name}">${offer.name}</h3>
      <p class="offer-subtitle">${offer.subtitle}</p>
      <div class="offer-meta">
        <span class="meta-line">
          <svg class="rating-star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"></path></svg>
          <strong>${offer.rating.toFixed(1)}</strong><span class="meta-divider">·</span><span>${offer.seller}</span>
        </span>
        <span class="meta-line">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7v5l3 2"></path></svg>
          <span>${offer.delivery}</span>
        </span>
      </div>
      <div class="offer-bottom">
        <strong class="offer-price">${formatMMK(offer.price)}</strong>
        <button class="view-offer" type="button" data-view="${offer.id}">
          View offer
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
        </button>
      </div>
    </div>`;
  return card;
}

function getVisibleOffers() {
  const visibleOffers = offers.filter((offer) => {
    const matchesCategory = activeCategory === "all" || offer.category === activeCategory;
    const searchText = `${offer.game} ${offer.name} ${offer.subtitle} ${categoryLabels[offer.category]}`.toLowerCase();
    return matchesCategory && searchText.includes(activeSearchTerm);
  });
  const sortMode = sortOffers.value;

  if (sortMode === "price-low") visibleOffers.sort((a, b) => a.price - b.price);
  else if (sortMode === "price-high") visibleOffers.sort((a, b) => b.price - a.price);
  else if (sortMode === "rating") visibleOffers.sort((a, b) => b.rating - a.rating);
  else visibleOffers.sort((a, b) => b.popularity - a.popularity);

  return visibleOffers;
}

function renderOffers() {
  const visibleOffers = getVisibleOffers();
  offerGrid.replaceChildren(...visibleOffers.map(createOfferCard));
  emptyState.hidden = visibleOffers.length > 0;
}

if (hasOffersUI) {
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    activeSearchTerm = "";
    if (heroSearch) heroSearch.value = "";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const isActive = chip === button;
      chip.classList.toggle("is-active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });
    renderOffers();
  });
}

function searchOffers(term) {
  activeSearchTerm = term.trim().toLowerCase();
  activeCategory = "all";
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const isActive = chip.dataset.category === "all";
    chip.classList.toggle("is-active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderOffers();
  offersSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

if (hasOffersUI && searchForm && heroSearch) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchOffers(heroSearch.value);
  });
}

if (hasOffersUI && heroSearch) {
  document.querySelectorAll("[data-search-term]").forEach((button) => {
    button.addEventListener("click", () => {
      heroSearch.value = button.dataset.searchTerm;
      searchOffers(button.dataset.searchTerm);
    });
  });
}

if (hasOffersUI) sortOffers.addEventListener("change", renderOffers);

if (offerGrid) offerGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const isSaved = favoriteButton.getAttribute("aria-pressed") !== "true";
    const offer = offers.find((item) => item.id === favoriteButton.dataset.favorite);
    if (!offer) return;
    if (isSaved) savedOffers.add(offer.id);
    else savedOffers.delete(offer.id);
    favoriteButton.setAttribute("aria-pressed", String(isSaved));
    favoriteButton.setAttribute("aria-label", `${isSaved ? "Remove" : "Save"} ${offer.name} ${isSaved ? "from" : "to"} saved offers`);
    favoriteButton.classList.toggle("is-saved", isSaved);
    return;
  }

  const viewButton = event.target.closest("[data-view]");
  if (!viewButton) return;

  const offer = offers.find((item) => item.id === viewButton.dataset.view);
  if (!offer) return;
  dialogTitle.textContent = offer.name;
  dialogDescription.textContent = `${offer.game} · ${offer.subtitle} · ${formatMMK(offer.price)}`;
  dialogDelivery.textContent = offer.delivery;
  offerDialog.showModal();
});

if (offerDialog) {
  document.querySelector("#closeDialog")?.addEventListener("click", () => offerDialog.close());
  offerDialog.addEventListener("click", (event) => {
    if (event.target === offerDialog) offerDialog.close();
  });
}

function openInfoDialog(title, message) {
  infoDialogTitle.textContent = title;
  infoDialogMessage.textContent = message;
  infoDialog.showModal();
}

const signInButton = document.querySelector("#signInButton");
if (signInButton) {
  signInButton.addEventListener("click", () => {
    openInfoDialog("Sign in", "Account sign-in is not connected in this marketplace preview.");
  });
}
const priceCheckButton = document.querySelector("#priceCheckButton");
if (priceCheckButton) {
  priceCheckButton.addEventListener("click", () => {
    if (!albionItemsSection) return;
    albionItemsSection.classList.add("is-selected");
    albionItemsSection.classList.add("is-price-checked");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    albionItemsSection.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => albionItemsSection.classList.remove("is-price-checked"), 2400);
  });
}
if (infoDialog) {
  document.querySelector("#closeInfoDialog")?.addEventListener("click", () => infoDialog.close());
  infoDialog.addEventListener("click", (event) => {
    if (event.target === infoDialog) infoDialog.close();
  });
}

if (hasOffersUI) renderOffers();