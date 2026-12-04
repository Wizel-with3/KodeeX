const offers = [
  {
    id: "awp-atheris",
    category: "skins",
    categoryLabel: "Skin",
    game: "Counter-Strike 2",
    name: "AWP | Atheris",
    subtitle: "Field-tested skin",
    rating: 4.9,
    seller: "SkinVault",
    delivery: "10-20 min",
    price: 12.40,
    popularity: 98,
    art: `<svg class="item-art" viewBox="0 0 240 140" aria-hidden="true">
      <defs>
        <linearGradient id="rifle" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#98d4a0"/><stop offset=".48" stop-color="#276951"/><stop offset="1" stop-color="#132f2b"/></linearGradient>
        <linearGradient id="metal" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#d8e2d4"/><stop offset="1" stop-color="#546a62"/></linearGradient>
      </defs>
      <g transform="rotate(-13 120 70)" stroke="#101b1d" stroke-width="3" stroke-linejoin="round">
        <path fill="url(#rifle)" d="M24 64h52l21-10h53l13 7h44v13h-48l-14 8h-39l-10 23H78l8-26H62L48 91H30l8-22H24z"/>
        <path fill="url(#metal)" d="M112 48h39v7h-39zM165 58h38v5h-38z"/>
        <path fill="#192b27" d="M92 79h18l-7 31H91zM118 81h12l-2 17h-10z"/>
        <path fill="#314c40" d="M54 62l12-12 10 3-7 12zM178 57l11-8 12 3-7 8z"/>
        <path fill="#8dc78e" d="M49 73h19l-8 7H45zM140 61l16-4 9 6-14 4z"/>
        <circle cx="116" cy="65" r="3" fill="#d0dfc8" stroke="none"/>
      </g>
    </svg>`
  },
  {
    id: "vial-sands",
    category: "mounts",
    categoryLabel: "Mount",
    game: "World of Warcraft",
    name: "Vial of the Sands",
    subtitle: "Dragon mount",
    rating: 4.9,
    seller: "AzerothSupply",
    delivery: "30-60 min",
    price: 39.90,
    popularity: 93,
    art: `<svg class="item-art" viewBox="0 0 240 140" aria-hidden="true">
      <defs>
        <linearGradient id="glass" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f8d48a"/><stop offset=".45" stop-color="#c47535"/><stop offset="1" stop-color="#642f26"/></linearGradient>
        <linearGradient id="potion" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffcf63"/><stop offset="1" stop-color="#b44e26"/></linearGradient>
        <radialGradient id="glow"><stop stop-color="#ffe8aa" stop-opacity=".85"/><stop offset="1" stop-color="#e38b38" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="120" cy="119" rx="43" ry="9" fill="#e58a39" opacity=".2"/>
      <circle cx="120" cy="76" r="50" fill="url(#glow)"/>
      <path d="M106 27h28v18l15 13q7 6 7 15v31q0 11-11 11h-50q-11 0-11-11V73q0-9 7-15l15-13z" fill="url(#glass)" stroke="#f4d493" stroke-width="3"/>
      <path d="M91 80q29-8 58 0v24q0 7-8 7H99q-8 0-8-7z" fill="url(#potion)"/>
      <path d="M106 26h28v10h-28z" fill="#e6c27b" stroke="#573a2b" stroke-width="3"/>
      <path d="M99 62q13-11 25-5" fill="none" stroke="#fff0bd" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <circle cx="111" cy="88" r="4" fill="#ffe5a0"/><circle cx="132" cy="98" r="3" fill="#ffe5a0" opacity=".8"/>
      <path d="M152 63l12-8-3 15" fill="#bd7939" stroke="#f4d493" stroke-width="2"/>
    </svg>`
  },
  {
    id: "diablo-gold",
    category: "game-currency",
    categoryLabel: "Currency",
    game: "Diablo IV",
    name: "100 million Gold",
    subtitle: "Seasonal currency",
    rating: 4.8,
    seller: "SanctuaryTrade",
    delivery: "5-15 min",
    price: 4.85,
    popularity: 89,
    art: `<svg class="item-art" viewBox="0 0 240 140" aria-hidden="true">
      <defs>
        <linearGradient id="coin" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffe59a"/><stop offset=".42" stop-color="#d9a83b"/><stop offset="1" stop-color="#8f571d"/></linearGradient>
        <linearGradient id="coinSide" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ad7625"/><stop offset="1" stop-color="#694319"/></linearGradient>
      </defs>
      <g stroke="#66441d" stroke-width="2">
        <g transform="translate(49 61)"><path fill="url(#coinSide)" d="M0 16h42v22q-21 17-42 0z"/><ellipse cx="21" cy="16" rx="21" ry="11" fill="url(#coin)"/><ellipse cx="21" cy="16" rx="13" ry="6" fill="none" stroke="#f8df91"/></g>
        <g transform="translate(94 75)"><path fill="url(#coinSide)" d="M0 12h46v25q-23 17-46 0z"/><ellipse cx="23" cy="12" rx="23" ry="12" fill="url(#coin)"/><ellipse cx="23" cy="12" rx="14" ry="6" fill="none" stroke="#f8df91"/></g>
        <g transform="translate(144 56)"><path fill="url(#coinSide)" d="M0 18h40v25q-20 15-40 0z"/><ellipse cx="20" cy="18" rx="20" ry="11" fill="url(#coin)"/><ellipse cx="20" cy="18" rx="12" ry="6" fill="none" stroke="#f8df91"/></g>
        <g transform="translate(82 42)"><path fill="url(#coinSide)" d="M0 15h44v22q-22 16-44 0z"/><ellipse cx="22" cy="15" rx="22" ry="12" fill="url(#coin)"/><ellipse cx="22" cy="15" rx="13" ry="7" fill="none" stroke="#fff0b5"/></g>
      </g>
      <path d="M112 52l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff0b5" opacity=".8"/>
    </svg>`
  },
  {
    id: "divine-orbs",
    category: "crafting-items",
    categoryLabel: "Crafting",
    game: "Path of Exile 2",
    name: "Divine Orb ×10",
    subtitle: "Crafting currency",
    rating: 5.0,
    seller: "ExileExchange",
    delivery: "5-15 min",
    price: 8.20,
    popularity: 96,
    art: `<svg class="item-art" viewBox="0 0 240 140" aria-hidden="true">
      <defs>
        <radialGradient id="orb" cx=".35" cy=".28" r=".75"><stop stop-color="#f0d7ff"/><stop offset=".23" stop-color="#bd83ec"/><stop offset=".65" stop-color="#7141ad"/><stop offset="1" stop-color="#291d4b"/></radialGradient>
        <linearGradient id="ring" x1="0" x2="1"><stop stop-color="#f0d99b"/><stop offset=".5" stop-color="#b28b4d"/><stop offset="1" stop-color="#f4ddb0"/></linearGradient>
      </defs>
      <ellipse cx="120" cy="112" rx="40" ry="8" fill="#a76bda" opacity=".2"/>
      <circle cx="120" cy="68" r="39" fill="url(#orb)" stroke="#d6b1f1" stroke-width="2"/>
      <ellipse cx="120" cy="68" rx="53" ry="18" fill="none" stroke="url(#ring)" stroke-width="4" transform="rotate(-28 120 68)"/>
      <ellipse cx="120" cy="68" rx="50" ry="15" fill="none" stroke="#8e68b0" stroke-width="2" transform="rotate(42 120 68)"/>
      <path d="M120 43l5 16 15 9-15 8-5 17-6-17-14-8 14-9z" fill="#f3dcff" opacity=".8"/>
      <circle cx="107" cy="53" r="6" fill="#fff" opacity=".7"/>
      <circle cx="152" cy="51" r="3" fill="#f8dba4"/><circle cx="83" cy="82" r="2.5" fill="#f8dba4"/>
    </svg>`
  }
];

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
let activeCategory = "all";
let activeSearchTerm = "";
const savedOffers = new Set();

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
        <strong class="offer-price"><small>$</small>${offer.price.toFixed(2)}</strong>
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

document.querySelector(".filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  activeSearchTerm = "";
  heroSearch.value = "";
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const isActive = chip === button;
    chip.classList.toggle("is-active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderOffers();
});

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

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchOffers(heroSearch.value);
});

document.querySelectorAll("[data-search-term]").forEach((button) => {
  button.addEventListener("click", () => {
    heroSearch.value = button.dataset.searchTerm;
    searchOffers(button.dataset.searchTerm);
  });
});

sortOffers.addEventListener("change", renderOffers);

offerGrid.addEventListener("click", (event) => {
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
  dialogDescription.textContent = `${offer.game} · ${offer.subtitle} · $${offer.price.toFixed(2)}`;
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

document.querySelector("#signInButton").addEventListener("click", () => {
  openInfoDialog("Sign in", "Account sign-in is not connected in this marketplace preview.");
});
document.querySelector("#sellerButton").addEventListener("click", () => {
  openInfoDialog("Become a seller", "Seller registration is not connected in this marketplace preview.");
});
document.querySelector("#closeInfoDialog").addEventListener("click", () => infoDialog.close());
infoDialog.addEventListener("click", (event) => {
  if (event.target === infoDialog) infoDialog.close();
});

renderOffers();