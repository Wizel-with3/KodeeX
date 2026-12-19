try {
  const savedTheme = localStorage.getItem("site-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch (error) {
  console.warn("Could not read the saved theme.", error);
}

document.addEventListener("DOMContentLoaded", () => {
  renderTwoHGameItems();
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function setTheme(theme, save = false) {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", "Toggle light and dark theme");
    themeToggle.setAttribute("title", "Toggle light and dark theme");
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeColorMeta.content = theme === "dark" ? "#090b10" : "#f6f5f0";

    if (save) {
      try {
        localStorage.setItem("site-theme", theme);
      } catch (error) {
        console.warn("Could not save the selected theme.", error);
      }
    }
  }

  setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    const rect = themeToggle.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const apply = () => setTheme(nextTheme, true);
    if (typeof document.startViewTransition === "function") {
      document.documentElement.style.setProperty("--theme-origin-x", `${x}px`);
      document.documentElement.style.setProperty("--theme-origin-y", `${y}px`);
      document.startViewTransition(apply);
    } else {
      apply();
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "site-theme") {
      setTheme(event.newValue === "dark" ? "dark" : "light");
    }
  });
}, { once: true });

const digitalProducts = [
  { name: "Canva Pro", image: "canva.webp", category: "Design & video" },
  { name: "CapCut Pro", image: "capcut.webp", category: "Design & video" },
  { name: "Alight Motion", image: "alight_motion.webp", category: "Design & video" },
  { name: "ChatGPT Plus", image: "chatgpt.webp", category: "AI & writing" },
  { name: "Duolingo Super", image: "duolingo.webp", category: "Learning" },
  { name: "Coursera Plus", image: "coursera.webp", category: "Learning" },
  { name: "ELSA Speak Premium", image: "elsaspeak.webp", category: "Learning" },
  { name: "edX Learning Pass", image: "edx.webp", category: "Learning" },
  { name: "ExpressVPN", image: "express_vpn.webp", category: "Privacy" },
  { name: "Happ VPN", image: "happ_vpn.webp", category: "Privacy" },
  { name: "Figma Professional", image: "figma.webp", category: "Design & video" },
  { name: "Google Gemini Advanced", image: "gemini.webp", category: "AI & writing" },
  { name: "Leonardo AI", image: "leonardo_ai.webp", category: "AI & writing" },
  { name: "Meitu VIP", image: "meitu.webp", category: "Design & video" },
  { name: "Muse AI", image: "muse_ai.webp", category: "AI & writing" },
  { name: "QuillBot Premium", image: "quillbot.webp", category: "AI & writing" },
  { name: "Netflix", image: "netflix.webp", category: "Entertainment" },
  { name: "NordVPN", image: "nordvpn.webp", category: "Privacy" },
  { name: "Microsoft 365 Personal", image: "office365.webp", category: "Productivity" },
  { name: "VS Code Starter Kit", image: "vs_code.webp", category: "Developer tools" },
  { name: "GitHub Copilot", image: "github_copilot.webp", category: "Developer tools" },
  { name: "Snapchat+", image: "snapchat.webp", category: "Social" },
  { name: "Spotify Premium", image: "spotify.webp", category: "Entertainment" },
  { name: "Surfshark One", image: "surfshark.webp", category: "Privacy" },
  { name: "SuperGrok", image: "super_grok_ai.webp", category: "AI & writing" },
  { name: "Telegram Premium", image: "telegram.webp", category: "Social" },
  { name: "Viber Plus", image: "viber.webp", category: "Social" },
  { name: "Zoom Workplace Pro", image: "zoom.webp", category: "Productivity" },
  { name: "YouTube Premium", image: "youtube.webp", category: "Entertainment" }
].map((product) => ({
  ...product,
  imagePath: `./RDS/img/${product.image}`,
  href: "./RDS/rdsindex.html#shop",
  source: "rds"
}));

const perfumeProducts = [
  { name: "BURBERRY HER EDP", image: "Burberry her EDP.webp" },
  { name: "COACH FOR MAN EDT", image: "Coach for man EDT.webp" },
  { name: "D&G L'IMPERATRICE EDT", image: "D&G L'imperatrice EDT.webp" },
  { name: "D&G LIGHT BLUE INTENSE WOMEN", image: "D&G light blue intense for women.webp" },
  { name: "D&G LIGHT BLUE WOMEN EDT", image: "D&G light blue for women EDT.webp" },
  { name: "D&G LIGHT BLUE WOMEN EDP", image: "D&G light blue for women EDP.webp" },
  { name: "D&G THE ONE EDP", image: "D&G The One EDP.webp" },
  { name: "JPG LE MALE LE PARFUM", image: "JPG Le Male Le Parfum.webp" },
  { name: "JPG ULTRA MALE", image: "JPG ultra male.webp" },
  { name: "MONTBLANC EXPLORER EDP", image: "Montblanc explorer EDP.webp" },
  { name: "MONTBLANC LEGEND EDP", image: "Montblanc Legend Edp.webp" },
  { name: "STRONGER WITH YOU INTENSELY", image: "Stronger With you intensely.webp" },
  { name: "VERSACE DYLAN BLUE", image: "Versace Dylan blue.webp" },
  { name: "VERSACE MAN EAU FRAICHE EDT", image: "Versace Man Eau Fraiche EDT.webp" },
  { name: "VERSACE MAN EAU FRAICHE EXTREME", image: "Versace Man Eau Fraiche Extreme.webp" },
  { name: "VERSACE POUR HOMME EDT", image: "Versace Pour Homme EDT.webp" },
  { name: "YSL MYSELF L'ABSOLU", image: "YSL Myself L'absolu.webp" }
].map((product) => ({
  ...product,
  category: "Perfume",
  imagePath: `./Perfume/stperfume/stimg/${encodeURIComponent(product.image)}`,
  href: "./Perfume/stperfume/stperfumeindex.html",
  source: "perfume"
}));

const clothingProducts = [
  { name: "Embroidered Tommy Logo Hoodie", image: "Embroidered Tommy Logo Hoodie beige.webp", category: "Hoodie" },
  { name: "Essential V-Neck Sweater", image: "Essential V-Neck Sweater anchor blue.webp", category: "Knitwear" },
  { name: "Essential Zip Hoodie", image: "Essential Zip Hoodie black.webp", category: "Hoodie" },
  { name: "Everyday Pocket T-Shirt", image: "Everyday Pocket T-Shirt faded indigo.webp", category: "T-Shirt" },
  { name: "Everyday T-Shirt", image: "Everyday T-Shirt black.webp", category: "T-Shirt" },
  { name: "Georgia Long Sleeve T-Shirt", image: "Georgia Long Sleeve T-Shirt black.webp", category: "T-Shirt" },
  { name: "Men's Stretch Piqué Striped Collar T-Shirt", image: "Men's Stretch Piqué Striped Collar T-Shirt beige.webp", category: "Piqué T-Shirt" },
  { name: "Trefoil Essentials T-Shirt", image: "TREFOIL ESSENTIALS T-SHIRT black.webp", category: "T-Shirt" }
].map((product) => ({
  ...product,
  imagePath: product.image ? `./clothing/clothing-eg/img/${encodeURIComponent(product.image)}` : "",
  href: "./clothing/clothing-eg/clothingindex.html#collection",
  source: "clothing"
}));

const gameProducts = [
  { name: "Albion Silver", image: "albion-silver-coin.webp" },
  { name: "Albion Gold", image: "ablion-gold-coin.webp" },
  { name: "Albion Premium", image: "albion-premium.webp" }
].map((product) => ({
  ...product,
  category: "Albion Online",
  imagePath: `./2h/img/${product.image}`,
  href: "./2h/2hindex.html#albion-items",
  source: "game"
}));

function getRandomProducts(products, count) {
  const shuffled = [...products];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, count);
}

function createFeaturedProductCard(product) {
  const card = document.createElement("a");
  card.className = "product-card";
  card.href = product.href;
  card.dataset.source = product.source;

  const imageWrap = document.createElement("span");
  imageWrap.className = `product-image product-violet${product.source === "perfume" ? " product-perfume" : ""}`;
  const image = document.createElement("img");
  image.src = product.imagePath;
  image.alt = product.source === "perfume"
    ? `${product.name} perfume bottle`
    : product.source === "clothing"
      ? `${product.name} clothing`
      : product.source === "game"
        ? `${product.name} game item`
        : `${product.name} app icon`;
  image.loading = "lazy";
  imageWrap.append(image);

  const info = document.createElement("span");
  info.className = "product-info";
  const details = document.createElement("span");
  const name = document.createElement("strong");
  name.textContent = product.name;
  const category = document.createElement("small");
  category.textContent = product.category;
  details.append(name, category);
  const arrow = document.createElement("span");
  arrow.className = "product-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "";
  info.append(details, arrow);

  card.append(imageWrap, info);
  return card;
}

function renderTwoHGameItems() {
  const grid = document.querySelector(".game-item-grid");
  if (!grid) return;
  const items = [
    { name: "Silver", type: "In-game currency", image: "./2h/img/albion-silver-coin.webp", description: "Silver coins for Albion Online." },
    { name: "Gold", type: "In-game currency", image: "./2h/img/ablion-gold-coin.webp", description: "Gold currency for Albion Online." },
    { name: "Premium", type: "Membership", image: "./2h/img/albion-premium.webp", description: "Premium status for Albion Online." }
  ];
  grid.replaceChildren(...items.map((item) => {
    const card = document.createElement("a");
    card.className = "game-item-card";
    card.href = "./2h/2hindex.html#albion-items";
    card.innerHTML = `
      <span class="game-item-art" aria-hidden="true">
        <span class="game-item-type">${item.type}</span>
        <img src="${item.image}" alt="" loading="lazy">
      </span>
      <span class="game-item-info">
        <span class="game-item-game">Albion Online</span>
        <strong>${item.name}</strong>
        <small>${item.description}</small>
        <span class="game-item-bottom"><span>Available now</span><strong>On request</strong></span>
      </span>`;
    return card;
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  const featuredProducts = document.querySelector("#featuredProducts");
  const categoryFilter = document.querySelector("#productCategoryFilter");
  if (featuredProducts) {
    const pagination = document.querySelector("#productPagination");
    const allProducts = [...perfumeProducts, ...clothingProducts, ...gameProducts];
    const fullSelection = getRandomProducts(allProducts, allProducts.length);
    let visibleProducts = fullSelection;
    let currentPage = 1;
    // Items per page follows the grid columns so the last row is always full
    const getItemsPerPage = () => {
      const width = window.innerWidth;
      if (width >= 1500) return 12; // 6 columns x 2 rows
      if (width >= 1024) return 10; // 5 columns x 2 rows
      if (width >= 621) return 8;   // 4 columns x 2 rows
      return 6;                     // 2 columns x 3 rows (mobile)
    };
    let itemsPerPage = getItemsPerPage();
    let pageCount = Math.ceil(visibleProducts.length / itemsPerPage);

    const renderProducts = (products, page = 1) => {
      const start = (page - 1) * itemsPerPage;
      const slice = products.slice(start, start + itemsPerPage);
      const cards = slice.map((product, index) => {
        try {
          const card = createFeaturedProductCard(product);
          card.style.animationDelay = `${index * 24}ms`;
          return card;
        } catch (error) {
          console.warn("Could not create product card.", error);
          return null;
        }
      }).filter(Boolean);
      featuredProducts.replaceChildren(...cards);
    };

    const updatePaginationState = () => {
      pagination.querySelectorAll("[data-page]").forEach((pageButton) => {
        if (Number(pageButton.dataset.page) === currentPage) {
          pageButton.setAttribute("aria-current", "page");
        } else {
          pageButton.removeAttribute("aria-current");
        }
      });
      pagination.querySelector('[data-action="previous"]').disabled = currentPage === 1;
      pagination.querySelector('[data-action="next"]').disabled = currentPage === pageCount;
    };

    const renderPagination = () => {
      pagination.replaceChildren();
      pagination.hidden = pageCount <= 1;
      if (pagination.hidden) return;

      const previousButton = document.createElement("button");
      previousButton.type = "button";
      previousButton.dataset.action = "previous";
      previousButton.setAttribute("aria-label", "Previous page");
      previousButton.textContent = "←";
      pagination.append(previousButton);

      const visiblePageCount = Math.min(5, pageCount);
      const firstVisiblePage = Math.max(1, Math.min(currentPage - 2, pageCount - visiblePageCount + 1));
      const lastVisiblePage = firstVisiblePage + visiblePageCount - 1;
      for (let page = firstVisiblePage; page <= lastVisiblePage; page += 1) {
        const pageButton = document.createElement("button");
        pageButton.type = "button";
        pageButton.dataset.page = String(page);
        pageButton.setAttribute("aria-label", `Page ${page}`);
        pageButton.textContent = String(page);
        pagination.append(pageButton);
      }

      const nextButton = document.createElement("button");
      nextButton.type = "button";
      nextButton.dataset.action = "next";
      nextButton.setAttribute("aria-label", "Next page");
      nextButton.textContent = "→";
      pagination.append(nextButton);
      updatePaginationState();
    };

    if (categoryFilter) {
      categoryFilter.addEventListener("change", () => {
        visibleProducts = categoryFilter.value ? fullSelection.filter((product) => product.source === categoryFilter.value) : fullSelection;
        currentPage = 1;
        pageCount = Math.ceil(visibleProducts.length / itemsPerPage);
        renderProducts(visibleProducts, currentPage);
        renderPagination();
        categoryTabs.forEach((tab) => {
          const isActive = tab.dataset.category === categoryFilter.value;
          tab.classList.toggle("is-active", isActive);
          tab.setAttribute("aria-pressed", String(isActive));
        });
      });
    }

    const categoryTabs = [...document.querySelectorAll(".catalog-tab")];
    categoryTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        if (!categoryFilter) return;
        categoryFilter.value = tab.dataset.category;
        categoryFilter.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });

    renderProducts(visibleProducts, currentPage);
    renderPagination();

    window.addEventListener("resize", () => {
      const nextSize = getItemsPerPage();
      if (nextSize === itemsPerPage) return;
      const firstItemIndex = (currentPage - 1) * itemsPerPage;
      itemsPerPage = nextSize;
      pageCount = Math.max(1, Math.ceil(visibleProducts.length / itemsPerPage));
      currentPage = Math.min(pageCount, Math.floor(firstItemIndex / itemsPerPage) + 1);
      renderProducts(visibleProducts, currentPage);
      renderPagination();
    });

    pagination.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button || button.disabled) return;

      const nextPage = button.dataset.action === "previous"
        ? currentPage - 1
        : button.dataset.action === "next"
          ? currentPage + 1
          : Number(button.dataset.page);
      if (nextPage < 1 || nextPage > pageCount || nextPage === currentPage) return;

      currentPage = nextPage;
      renderProducts(visibleProducts, currentPage);
      renderPagination();
      pagination.querySelector('[aria-current="page"]').focus();
    });
  }

  const track = document.querySelector(".top-sale-track");
  const topSaleSet = track && track.querySelector(".top-sale-set");
  const topSaleViewport = document.querySelector("#topSaleMarquee");
  const topSalePrevious = document.querySelector("#topSalePrevious");
  const topSaleNext = document.querySelector("#topSaleNext");
  const topSalePosition = document.querySelector("#topSalePosition");
  const topSaleToggle = document.querySelector("#topSaleToggle");
  if (track && topSaleSet && topSaleViewport && topSalePrevious && topSaleNext && topSalePosition && topSaleToggle) {
    const topSaleCards = [...topSaleSet.querySelectorAll(".category-card")];
    const itemsPerView = 2;
    const cloneCard = (card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.dataset.clone = "true";
      clone.tabIndex = -1;
      return clone;
    };
    const firstClones = topSaleCards.slice(0, itemsPerView).map(cloneCard);
    const lastClones = topSaleCards.slice(-itemsPerView).map(cloneCard);
    topSaleSet.append(...firstClones);
    topSaleSet.prepend(...lastClones);
    let activeTopSaleIndex = 0;
    let pendingResetIndex = null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isPaused = reduceMotion.matches;

    const updateTopSaleControls = () => {
      topSalePrevious.disabled = false;
      topSaleNext.disabled = false;
      const visibleIndexes = new Set(
        Array.from(
          { length: Math.min(itemsPerView, topSaleCards.length - activeTopSaleIndex) },
          (_, offset) => activeTopSaleIndex + offset
        )
      );
      topSaleCards.forEach((card, index) => {
        const isVisible = visibleIndexes.has(index);
        card.setAttribute("aria-hidden", String(!isVisible));
        card.tabIndex = isVisible ? 0 : -1;
      });
      topSalePosition.textContent = `${Math.floor(activeTopSaleIndex / itemsPerView) + 1} / ${Math.ceil(topSaleCards.length / itemsPerView)}`;
      topSaleToggle.textContent = isPaused ? "Play" : "Pause";
      topSaleToggle.setAttribute("aria-label", `${isPaused ? "Play" : "Pause"} Top Sale animation`);
      topSaleToggle.setAttribute("aria-pressed", String(isPaused));
    };

    const moveTopSale = (direction) => {
      const nextIndex = (activeTopSaleIndex + direction + topSaleCards.length) % topSaleCards.length;
      let trackIndex = nextIndex + itemsPerView;
      pendingResetIndex = null;

      if (direction > 0 && activeTopSaleIndex === topSaleCards.length - 1) {
        trackIndex = topSaleCards.length + itemsPerView;
        pendingResetIndex = itemsPerView;
      } else if (direction < 0 && activeTopSaleIndex === 0) {
        trackIndex = 0;
        pendingResetIndex = topSaleCards.length;
      }

      activeTopSaleIndex = nextIndex;
      topSaleSet.style.transform = `translateX(-${trackIndex * 50}%)`;
      updateTopSaleControls();
    };

    topSaleSet.style.transition = "none";
    topSaleSet.style.transform = `translateX(-${itemsPerView * 50}%)`;
    topSaleSet.getBoundingClientRect();
    topSaleSet.style.removeProperty("transition");

    topSalePrevious.addEventListener("click", () => moveTopSale(-1));
    topSaleNext.addEventListener("click", () => moveTopSale(1));
    topSaleViewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveTopSale(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveTopSale(1);
      }
    });
    topSaleToggle.addEventListener("click", () => {
      isPaused = !isPaused;
      updateTopSaleControls();
      if (!isPaused) moveTopSale(1);
    });
    topSaleSet.addEventListener("transitionend", (event) => {
      if (event.propertyName !== "transform") return;
      if (pendingResetIndex !== null) {
        topSaleSet.style.transition = "none";
        topSaleSet.style.transform = `translateX(-${pendingResetIndex * 50}%)`;
        topSaleSet.getBoundingClientRect();
        topSaleSet.style.removeProperty("transition");
        pendingResetIndex = null;
      }
      if (!isPaused) moveTopSale(1);
    });
    reduceMotion.addEventListener("change", (event) => {
      isPaused = event.matches;
      updateTopSaleControls();
      if (!isPaused) moveTopSale(1);
    });
    updateTopSaleControls();
    if (!isPaused) window.setTimeout(() => moveTopSale(1), 3000);
  }
}, { once: true });

document.addEventListener("DOMContentLoaded", () => {
  const filter = document.querySelector(".category-filter");
  const headerActions = document.querySelector(".header-actions");
  if (!filter || !headerActions) return;
  headerActions.append(filter);
}, { once: true });

const clock = document.getElementById("clock");
if (clock) {
  const updateClock = () => {
    clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  };
  updateClock();
  setInterval(updateClock, 1000);
}
