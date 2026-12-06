try {
  const savedTheme = localStorage.getItem("site-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch (error) {
  console.warn("Could not read the saved theme.", error);
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function setTheme(theme, save = false) {
    document.documentElement.dataset.theme = theme;
    const nextTheme = theme === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeToggle.setAttribute("title", `Switch to ${nextTheme} theme`);
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggleIcon.classList.toggle("fa-sun", theme === "dark");
    themeToggleIcon.classList.toggle("fa-moon", theme !== "dark");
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
    setTheme(nextTheme, true);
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
  { name: "VERSACE EROS EDP", image: "VERSACE EROS EDP.webp" },
  { name: "VERSACE EROS FLAME", image: "VERSACE EROS FLAME EDP.webp" },
  { name: "VERSACE EROS NAJIM", image: "VERSACE EROS NAJIM PARFUM.webp" },
  { name: "BORN IN ROMA DONNA", image: "BORN IN ROMA DONNA EAU DE PARFUM.webp" },
  { name: "BORN IN ROMA DONNA GREEN STRAVAGANZA", image: "Born in Roma Donna Green Stravaganza.webp" },
  { name: "BORN IN ROMA UOMO", image: "Born in Roma Uomo Eau de Toilette.webp" },
  { name: "BORN IN ROMA UOMO YELLOW DREAM", image: "Born in Roma Uomo Yellow Dream Eau de Toilette.webp" },
  { name: "VENDETTA DONNA", image: "VENDETTA DONNA EAU DE PARFUM.webp" },
  { name: "VENDETTA UOMO", image: "VENDETTA UOMO EAU DE PARFUM.webp" }
].map((product) => ({
  ...product,
  category: "Perfume",
  imagePath: `./Purfume/img/${encodeURIComponent(product.image)}`,
  href: "./Purfume/purfumeindex.html#collection",
  source: "perfume"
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
  image.alt = product.source === "perfume" ? `${product.name} perfume bottle` : `${product.name} app icon`;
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
  arrow.textContent = "↗";
  info.append(details, arrow);

  card.append(imageWrap, info);
  return card;
}

function createTopSalePerfumeCard(product) {
  const card = document.createElement("a");
  card.className = "category-card category-fresh category-perfume";
  card.href = product.href;

  const image = document.createElement("img");
  image.src = product.imagePath;
  image.alt = `${product.name} perfume bottle`;
  image.loading = "lazy";

  const brand = document.createElement("span");
  brand.className = "category-brand-name";
  brand.textContent = "KodeX Perfume";

  const copy = document.createElement("span");
  copy.className = "category-copy";
  const category = document.createElement("span");
  category.textContent = "Perfume";
  const name = document.createElement("strong");
  name.textContent = product.name;
  copy.append(category, name);

  const arrow = document.createElement("span");
  arrow.className = "circle-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  card.append(image, brand, copy, arrow);
  return card;
}

document.addEventListener("DOMContentLoaded", () => {
  const featuredProducts = document.querySelector("#featuredProducts");
  const categoryFilter = document.querySelector("#productCategoryFilter");
  if (featuredProducts) {
    const pagination = document.querySelector("#productPagination");
    const fullSelection = getRandomProducts([...perfumeProducts, ...digitalProducts], perfumeProducts.length + digitalProducts.length);
    let visibleProducts = fullSelection;
    let currentPage = 1;
    const mobileLayout = window.matchMedia("(max-width: 620px)");
    const tabletLayout = window.matchMedia("(max-width: 900px)");
    const getItemsPerPage = () => mobileLayout.matches ? 4 : tabletLayout.matches ? 6 : 8;
    let itemsPerPage = getItemsPerPage();
    let pageCount = Math.ceil(visibleProducts.length / itemsPerPage);

    const renderProducts = (products, page = 1) => {
      const start = (page - 1) * itemsPerPage;
      featuredProducts.replaceChildren(...products
        .slice(start, start + itemsPerPage)
        .map((product, index) => {
          const card = createFeaturedProductCard(product);
          card.style.animationDelay = `${index * 24}ms`;
          return card;
        }));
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

      for (let page = 1; page <= pageCount; page += 1) {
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
        visibleProducts = fullSelection.filter((product) => product.source === categoryFilter.value);
        currentPage = 1;
        pageCount = Math.ceil(visibleProducts.length / itemsPerPage);
        renderProducts(visibleProducts, currentPage);
        renderPagination();
      });
    }

    const updateItemsPerPage = () => {
      const nextItemsPerPage = getItemsPerPage();
      if (nextItemsPerPage === itemsPerPage) return;

      itemsPerPage = nextItemsPerPage;
      currentPage = 1;
      pageCount = Math.ceil(visibleProducts.length / itemsPerPage);
      renderProducts(visibleProducts, currentPage);
      renderPagination();
    };
    mobileLayout.addEventListener("change", updateItemsPerPage);
    tabletLayout.addEventListener("change", updateItemsPerPage);

    renderProducts(visibleProducts, currentPage);
    renderPagination();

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
      updatePaginationState();
      renderProducts(visibleProducts, currentPage);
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
    topSaleSet.append(...perfumeProducts.map(createTopSalePerfumeCard));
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