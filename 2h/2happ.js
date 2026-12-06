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

document.querySelector("#closeDialog").addEventListener("click", () => offerDialog.close());
offerDialog.addEventListener("click", (event) => {
  if (event.target === offerDialog) offerDialog.close();
});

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
const sellerButton = document.querySelector("#sellerButton");
if (sellerButton) {
  sellerButton.addEventListener("click", () => {
    openInfoDialog("Become a seller", "Seller registration is not connected in this marketplace preview.");
  });
}
document.querySelector("#closeInfoDialog").addEventListener("click", () => infoDialog.close());
infoDialog.addEventListener("click", (event) => {
  if (event.target === infoDialog) infoDialog.close();
});

if (hasOffersUI) renderOffers();