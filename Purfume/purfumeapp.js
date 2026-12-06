const products = [
  { file: "VERSACE EROS EDP.webp", name: "VERSACE EROS EDP", description: "A bold, fresh fragrance with mint, green apple and tonka bean. Energizing, confident and ideal for evening wear.", suitableFor: "Men seeking a confident, energetic scent for dates, parties and evenings out.", descriptionMy: "ပူဒီနာရွက်၊ အစိမ်းရောင်ပန်းသီးနဲ့ တုံကာစေ့တို့ရဲ့ ရနံ့ကို ပေါင်းစပ်ထားပါတယ်။ လန်းဆန်းရဲရင့်တဲ့ ဒီရေမွှေးက ညနေဘက်သုံးဖို့ သင့်တော်ပါတယ်။", suitableForMy: "ချိန်းတွေ့ချိန်၊ ပါတီပွဲနဲ့ ညဘက်အပြင်ထွက်ချိန်တွေမှာ တက်ကြွယုံကြည်မှုရှိတဲ့ ရနံ့ကို နှစ်သက်တဲ့ အမျိုးသားများအတွက်ပါ။" },
  { file: "VERSACE EROS FLAME EDP.webp", name: "VERSACE EROS FLAME", description: "A warm and vibrant fragrance blending citrus, pepper and woods for a powerful, long-lasting impression.", suitableFor: "Confident men who prefer warm, spicy fragrances for cool evenings, special occasions and nightlife.", descriptionMy: "လိမ္မော်သီး၊ ငရုတ်ကောင်းနဲ့ သစ်သားရနံ့တို့ကို ပေါင်းစပ်ထားတဲ့ နွေးထွေးတက်ကြွသော ရေမွှေးပါ။ ရနံ့ကြာရှည်ခံပြီး အေးမြတဲ့ညနေခင်းတွေမှာ သုံးဖို့ သင့်တော်ပါတယ်။", suitableForMy: "အေးမြတဲ့ညတွေ၊ အထူးပွဲတွေနဲ့ ညဘက်အပြင်ထွက်ချိန်တွေမှာ နွေးထွေးတဲ့ အမွှေးအကြိုင်ရနံ့ကို နှစ်သက်တဲ့ အမျိုးသားများအတွက်ပါ။" },
  { file: "VERSACE EROS NAJIM PARFUM.webp", name: "VERSACE EROS NAJIM", description: "A rich amber scent combining luminous citrus, aromatic spices and deep woody notes for refined intensity.", suitableFor: "Men who enjoy luxurious, strong fragrances for formal events and evening occasions.", descriptionMy: "တောက်ပတဲ့ လိမ္မော်ရနံ့၊ မွှေးကြိုင်တဲ့ အမွှေးအကြိုင်နဲ့ နက်ရှိုင်းတဲ့ သစ်သားနံ့တို့ကို ပေါင်းစပ်ထားတဲ့ ခမ်းနားကြွယ်ဝသော ရနံ့ပါ။", suitableForMy: "တရားဝင်အခမ်းအနားတွေနဲ့ ညနေခင်းပွဲတွေမှာ ထင်ရှားပြီး ခမ်းနားတဲ့ ရနံ့ကို နှစ်သက်တဲ့ အမျိုးသားများအတွက်ပါ။" },
  { file: "BORN IN ROMA DONNA EAU DE PARFUM.webp", name: "BORN IN ROMA DONNA", description: "An elegant floral fragrance with jasmine, vanilla and soft woods. Modern, feminine and effortlessly sophisticated.", suitableFor: "Women who enjoy elegant floral scents for romantic dinners, office wear and special occasions.", descriptionMy: "စံပယ်ပန်း၊ ဗနီလာနဲ့ နူးညံ့တဲ့ သစ်သားရနံ့တို့ ပါဝင်တဲ့ ကြော့ရှင်းလှပသော ပန်းရနံ့ပါ။ ခေတ်မီပြီး သပ်ရပ်လှပတဲ့ ရနံ့လေးဖြစ်ပါတယ်။", suitableForMy: "ကြော့ရှင်းတဲ့ ပန်းရနံ့ကို နှစ်သက်တဲ့ အမျိုးသမီးများအတွက်ပါ။ ညစာစားပွဲ၊ ရုံးသွားချိန်နဲ့ အထူးပွဲတွေမှာ သုံးဖို့ သင့်တော်ပါတယ်။" },
  { file: "Born in Roma Donna Green Stravaganza.webp", name: "BORN IN ROMA DONNA GREEN STRAVAGANZA", description: "A bright, playful fragrance inspired by Italian green gardens, blending juicy fruits, jasmine and creamy woods.", suitableFor: "Women who prefer fresh, playful and floral scents for spring, daytime outings and vacations.", descriptionMy: "အီတလီဥယျာဉ်စိမ်းတွေကို စိတ်ကူးယူဖန်တီးထားတဲ့ ဒီရေမွှေးမှာ သစ်သီး၊ စံပယ်ပန်းနဲ့ နူးညံ့တဲ့ သစ်သားရနံ့တို့ ပေါင်းစပ်ထားပါတယ်။ လန်းဆန်းပေါ့ပါးတဲ့ ရနံ့ပါ။", suitableForMy: "နွေဦးရာသီ၊ နေ့ခင်းအပြင်ထွက်ချိန်နဲ့ အပန်းဖြေခရီးတွေမှာ လန်းဆန်းပေါ့ပါးတဲ့ ပန်းရနံ့ကို နှစ်သက်တဲ့ အမျိုးသမီးများအတွက်ပါ။" },
  { file: "Born in Roma Uomo Eau de Toilette.webp", name: "BORN IN ROMA UOMO", description: "A contemporary woody aroma with mineral freshness, aromatic sage and warm smoky undertones.", suitableFor: "Men who want a modern woody scent for work, casual occasions and evening social events.", descriptionMy: "လန်းဆန်းတဲ့ ရနံ့၊ မွှေးကြိုင်တဲ့ ဆေးပင်ရနံ့နဲ့ နွေးထွေးတဲ့ မီးခိုးနံ့အနည်းငယ်တို့ ပေါင်းစပ်ထားတဲ့ ခေတ်မီသစ်သားရနံ့ပါ။", suitableForMy: "အလုပ်သွားချိန်၊ ပေါ့ပေါ့ပါးပါး အပြင်ထွက်ချိန်နဲ့ ညနေခင်းတွေ့ဆုံပွဲတွေမှာ သုံးဖို့ သင့်တော်ပါတယ်။" },
  { file: "Born in Roma Uomo Yellow Dream Eau de Toilette.webp", name: "BORN IN ROMA UOMO YELLOW DREAM", description: "A sunny and uplifting scent featuring vibrant citrus, soft spices and elegant cedarwood.", suitableFor: "Men who enjoy bright, cheerful fragrances for daytime wear, warm weather and casual outings.", descriptionMy: "တောက်ပတဲ့ လိမ္မော်ရနံ့၊ နူးညံ့တဲ့ အမွှေးအကြိုင်နဲ့ ဆီဒါသစ်သားရနံ့တို့ ပါဝင်တဲ့ လန်းဆန်းတက်ကြွသော ရနံ့ပါ။", suitableForMy: "နေ့ခင်းဘက်၊ ပူနွေးတဲ့ရာသီဥတုနဲ့ ပေါ့ပေါ့ပါးပါး အပြင်ထွက်ချိန်တွေမှာ တောက်ပလန်းဆန်းတဲ့ ရနံ့ကို နှစ်သက်တဲ့ အမျိုးသားများအတွက်ပါ။" },
  { file: "VENDETTA DONNA EAU DE PARFUM.webp", name: "VENDETTA DONNA", description: "A glamorous floral composition with bright fruits and soft musk, created for a confident, memorable presence.", suitableFor: "Women who want a glamorous, noticeable fragrance for parties, celebrations and evening events.", descriptionMy: "သစ်သီးရနံ့နဲ့ နူးညံ့တဲ့ မတ်စ်ရနံ့ကို ပေါင်းစပ်ထားတဲ့ ဆွဲဆောင်မှုရှိပြီး မှတ်မိလွယ်သော ပန်းရနံ့ပါ။", suitableForMy: "ပါတီပွဲ၊ အောင်ပွဲအခမ်းအနားနဲ့ ညနေခင်းပွဲတွေမှာ ထင်ရှားတဲ့ ရနံ့ကို နှစ်သက်တဲ့ အမျိုးသမီးများအတွက်ပါ။" },
  { file: "VENDETTA UOMO EAU DE PARFUM.webp", name: "VENDETTA UOMO", description: "A striking masculine fragrance with aromatic herbs, warm spices and deep woody accords.", suitableFor: "Men who prefer bold, spicy and long-lasting scents for nights out and formal occasions.", descriptionMy: "မွှေးကြိုင်တဲ့ ဆေးပင်နံ့၊ နွေးထွေးတဲ့ အမွှေးအကြိုင်နဲ့ သစ်သားနံ့တို့ ပေါင်းစပ်ထားတဲ့ ထင်ရှားပြင်းထန်သော အမျိုးသားသုံးရေမွှေးပါ။", suitableForMy: "ညဘက်အပြင်ထွက်ချိန်နဲ့ တရားဝင်ပွဲတွေမှာ ရဲရင့်ထင်ရှားပြီး ကြာရှည်ခံတဲ့ ရနံ့ကို နှစ်သက်တဲ့ အမျိုးသားများအတွက်ပါ။" }
];

const $ = (id) => document.getElementById(id);
const image = $("productImage");
const productLabel = $("productLabel");
const sizeButton = $("sizeButton");
const addToCartButton = $("addToCart");
const yourCartButton = $("yourCartButton");
const cartCountLabel = $("cartCount");
const cartStatus = $("cartStatus");
const orderButton = $("orderButton");
const dialogOrderButton = $("dialogOrderButton");
const cartDialog = $("cartDialog");
const cartItems = $("cartItems");
const categoryButton = $("categoryButton");
const dropdown = $("productDropdown");
const productWrap = document.querySelector(".product-wrap");
const sizeDropdown = $("sizeDropdown");
const sizeText = $("sizeText");
const productDialog = $("productDialog");
const closeProductDialog = $("closeProductDialog");
const productDialogImage = $("productDialogImage");
const productDialogTitle = $("productDialogTitle");
const productDialogDescription = $("productDialogDescription");
const productDialogSuitableFor = $("productDialogSuitableFor");
const languageButton = $("languageButton");
const backButton = $("backButton");
const perfumeCatalog = $("perfumeCatalog");

const sizes = ["Size", "100 ml", "50 ml", "10 ml"];
const imageDirectory = "./img/";
const STORAGE_KEY = "perfume-cart";
const cart = new Map();
let current = 0;
let sizeIndex = 0;
let productTimer = 0;
let toastTimer = 0;

const uiTranslations = {
  en: {
    pageTitle: "KodeX Perfume",
    perfume: "Perfume",
    collection: "Collection",
    heroEyebrow: "THE ART OF A LASTING IMPRESSION",
    heroTitleLine1: "A fragrance",
    heroTitleLine2: "for every moment.",
    heroDescription: "Explore a considered collection of iconic scents. Find the one that feels unmistakably yours.",
    shopCollection: "Explore the collection",
    highlightSelection: "A curated scent selection",
    highlightSizes: "Three bottle sizes",
    highlightOrder: "Price confirmed by the team",
    collectionEyebrow: "THE COLLECTION",
    collectionTitleLine1: "Find your next",
    collectionTitleLine2: "favorite scent.",
    collectionDescription: "Choose a fragrance and bottle size to preview your order. This demo does not send requests.",
    priceOnRequest: "Price confirmed by the team",
    viewScent: "View scent",
    selectScent: (name) => `View ${name}`,
    primaryNavigation: "Primary navigation",
    languageTitle: "English / Myanmar",
    goBack: "Go back",
    size: "Size",
    sizeOptions: "Bottle size",
    chooseSize: "Choose size",
    choosePerfume: "Choose perfume",
    perfumeItems: "Perfume items",
    showcase: "Perfume showcase",
    changeLanguage: "Change language",
    yourCart: "Your Cart",
    cartCount: (count) => `Your cart, ${count} ${count === 1 ? "item" : "items"}`,
    itemCountLabel: (count) => `${count} ${count === 1 ? "item" : "items"} in cart`,
    order: "Order preview",
    addToCart: "Add to Cart",
    closeCart: "Close cart",
    continueShopping: "Continue shopping",
    remove: "Remove",
    removeItem: (name, size) => `Remove ${name}, ${size}`,
    emptyCart: "Your cart is empty.",
    chooseSizeFirst: "Choose a size first.",
    itemAdded: (name) => `${name} added to cart.`,
    itemAddedNotSaved: (name) => `${name} added, but the cart could not be saved in this browser.`,
    cartTitle: "Your Cart",
    viewDetails: "View perfume details",
    closeDetails: "Close perfume details",
    perfumeDetails: "Perfume Details",
    perfumeBottle: (name) => `${name} perfume bottle`,
    contact: "Contact",
    contactOptions: "Contact options",
    callNow: "Call Now",
    developer: "Developer",
    adminTeam: "Admin Team",
    teamOptions: "Developer and admin team",
    teamButton: "Developer & Admin Team",
    previous: "Previous perfume",
    next: "Next perfume",
  },
  my: {
    pageTitle: "KodeX ရေမွှေး",
    perfume: "ရေမွှေး",
    collection: "ရေမွှေးများ",
    heroEyebrow: "ရနံ့တစ်ခု၊ ထာဝရအမှတ်တရတစ်ခု",
    heroTitleLine1: "သင့်ရဲ့ရနံ့",
    heroTitleLine2: "အခိုက်အတန့်တိုင်းအတွက်။",
    heroDescription: "ထင်ရှားကျော်ကြားတဲ့ ရေမွှေးရနံ့တွေထဲက သင်နဲ့လိုက်ဖက်မယ့် ရနံ့ကို ရှာဖွေလိုက်ပါ။",
    shopCollection: "ရေမွှေးများကို ကြည့်ရန်",
    highlightSelection: "ရွေးချယ်ထားသော ရနံ့များ",
    highlightSizes: "ပုလင်းအရွယ်အစား ၃ မျိုး",
    highlightOrder: "ဈေးနှုန်းကို အဖွဲ့မှ အတည်ပြုပေးမည်",
    collectionEyebrow: "ရေမွှေးစုစည်းမှု",
    collectionTitleLine1: "သင်နှစ်သက်မယ့်",
    collectionTitleLine2: "ရနံ့ကို ရွေးချယ်ပါ။",
    collectionDescription: "ရနံ့နှင့် ပုလင်းအရွယ်အစားကို ရွေးပြီး အော်ဒါအကြိုကြည့်ရှုပါ။ ဤနမူနာမှ အော်ဒါတောင်းဆိုချက် မပို့ပါ။",
    priceOnRequest: "ဈေးနှုန်းကို အဖွဲ့မှ အတည်ပြုပေးမည်",
    viewScent: "ရနံ့ကိုကြည့်ရန်",
    selectScent: (name) => `${name} ရနံ့ကိုကြည့်ရန်`,
    primaryNavigation: "အဓိက လမ်းညွှန်",
    languageTitle: "အင်္ဂလိပ် / မြန်မာ",
    goBack: "နောက်သို့ ပြန်သွားရန်",
    size: "အရွယ်အစား",
    sizeOptions: "ပုလင်းအရွယ်အစားများ",
    chooseSize: "ပုလင်းအရွယ်အစား ရွေးပါ",
    choosePerfume: "ရေမွှေးရွေးချယ်ရန်",
    perfumeItems: "ရေမွှေးအမျိုးအစားများ",
    showcase: "ရေမွှေးပြသမှု",
    changeLanguage: "ဘာသာစကား ပြောင်းရန်",
    yourCart: "ဈေးဝယ်ခြင်းတောင်း",
    cartCount: (count) => `ဈေးဝယ်ခြင်းတောင်းထဲတွင် ပစ္စည်း ${count} ခု ရှိသည်`,
    itemCountLabel: (count) => `ဈေးဝယ်ခြင်းတောင်းထဲရှိ ပစ္စည်း ${count} ခု`,
    order: "အော်ဒါအကြိုကြည့်ရန်",
    addToCart: "ခြင်းတောင်းထဲ ထည့်ရန်",
    closeCart: "ခြင်းတောင်း ပိတ်ရန်",
    continueShopping: "ဆက်လက် ဈေးဝယ်ရန်",
    remove: "ဖယ်ရှားရန်",
    removeItem: (name, size) => `${name} (${size}) ကို ခြင်းတောင်းထဲမှ ဖယ်ရှားရန်`,
    emptyCart: "ဈေးဝယ်ခြင်းတောင်းထဲတွင် ပစ္စည်းမရှိသေးပါ။",
    chooseSizeFirst: "ပထမဦးစွာ ပုလင်းအရွယ်အစားကို ရွေးပါ။",
    itemAdded: (name) => `${name} ကို ဈေးဝယ်ခြင်းတောင်းထဲ ထည့်ပြီးပါပြီ။`,
    itemAddedNotSaved: (name) => `${name} ကို ခြင်းတောင်းထဲ ထည့်ထားသော်လည်း ဘရောက်ဇာတွင် မသိမ်းဆည်းနိုင်ခဲ့ပါ။`,
    cartTitle: "သင့်ဈေးဝယ်ခြင်းတောင်း",
    viewDetails: "ရေမွှေးအသေးစိတ် ကြည့်ရန်",
    closeDetails: "အသေးစိတ် ပိတ်ရန်",
    perfumeDetails: "ရေမွှေးအကြောင်း",
    perfumeBottle: (name) => `${name} ရေမွှေးပုလင်း`,
    contact: "ဆက်သွယ်ရန်",
    contactOptions: "ဆက်သွယ်ရန် နည်းလမ်းများ",
    callNow: "ဖုန်းခေါ်ရန်",
    developer: "ဝဘ်ဆိုက် ဖန်တီးသူ",
    adminTeam: "စီမံခန့်ခွဲသူအဖွဲ့",
    teamOptions: "ဝဘ်ဆိုက်ဖန်တီးသူနှင့် စီမံခန့်ခွဲသူအဖွဲ့",
    teamButton: "ဝဘ်ဆိုက် ဖန်တီးသူနှင့် စီမံခန့်ခွဲသူအဖွဲ့",
    previous: "ယခင်ရေမွှေး",
    next: "နောက်ရေမွှေး",
  }
};

let currentLanguage = localStorage.getItem("site-language") === "my" ? "my" : "en";

function applyLanguage() {
  const t = uiTranslations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = t.pageTitle;
  $("collectionNavLink").textContent = t.collection;
  $("heroEyebrow").textContent = t.heroEyebrow;
  $("heroTitleLine1").textContent = t.heroTitleLine1;
  $("heroTitleLine2").textContent = t.heroTitleLine2;
  $("heroDescription").textContent = t.heroDescription;
  $("shopCollectionLabel").textContent = t.shopCollection;
  $("highlightSelection").textContent = t.highlightSelection;
  $("highlightSizes").textContent = t.highlightSizes;
  $("highlightOrder").textContent = t.highlightOrder;
  $("collectionEyebrow").textContent = t.collectionEyebrow;
  $("collectionTitleLine1").textContent = t.collectionTitleLine1;
  $("collectionTitleLine2").textContent = t.collectionTitleLine2;
  $("collectionDescription").textContent = t.collectionDescription;
  perfumeCatalog.querySelectorAll(".price-on-request").forEach((label) => {
    label.textContent = t.priceOnRequest;
  });
  perfumeCatalog.querySelectorAll(".view-scent-label").forEach((label) => {
    label.textContent = t.viewScent;
  });
  perfumeCatalog.querySelectorAll("[data-product-index]").forEach((button) => {
    const product = products[Number(button.dataset.productIndex)];
    button.setAttribute("aria-label", t.selectScent(product.name));
  });
  languageButton.textContent = currentLanguage === "en" ? "EN" : "MM";
  languageButton.title = t.languageTitle;
  languageButton.setAttribute("aria-label", t.changeLanguage);
  backButton.title = t.goBack;
  backButton.setAttribute("aria-label", t.goBack);
  $("primaryNavigation").setAttribute("aria-label", t.primaryNavigation);
  document.querySelector(".brand em").textContent = t.perfume;

  sizeText.textContent = sizeIndex === 0 ? t.size : sizes[sizeIndex];
  sizeButton.classList.toggle("has-size", sizeIndex !== 0);
  sizeButton.setAttribute("aria-label", t.chooseSize);
  sizeButton.title = t.chooseSize;
  sizeDropdown.setAttribute("aria-label", t.sizeOptions);
  categoryButton.setAttribute("aria-label", t.choosePerfume);
  categoryButton.title = t.choosePerfume;
  $("categoryText").textContent = t.perfume;
  dropdown.setAttribute("aria-label", t.perfumeItems);
  $("productShowcase").setAttribute("aria-label", t.showcase);
  image.alt = t.perfumeBottle(products[current].name);
  cartCountLabel.setAttribute("aria-label", t.itemCountLabel(Number(cartCountLabel.textContent) || 0));
  yourCartButton.querySelector("span").textContent = t.yourCart;
  yourCartButton.setAttribute("aria-label", t.cartCount(Number(cartCountLabel.textContent) || 0));
  yourCartButton.title = t.yourCart;
  $("orderButton").setAttribute("aria-label", t.order);
  $("orderButton").title = t.order;
  $("addToCart").setAttribute("aria-label", t.addToCart);
  $("addToCart").title = t.addToCart;
  $("previous").setAttribute("aria-label", t.previous);
  $("next").setAttribute("aria-label", t.next);
  image.setAttribute("aria-label", t.viewDetails);
  $("cartTitle").textContent = t.cartTitle;
  $("closeCartIcon").setAttribute("aria-label", t.closeCart);
  $("closeCart").setAttribute("aria-label", t.continueShopping);
  $("closeCart").querySelector("span").textContent = t.continueShopping;
  $("dialogOrderButton").setAttribute("aria-label", t.order);
  $("dialogOrderButton").querySelector("span").textContent = t.order;
  closeProductDialog.setAttribute("aria-label", t.closeDetails);
  closeProductDialog.title = t.closeDetails;
  $("productDialogKicker").textContent = t.perfumeDetails;
  $("contactButton").setAttribute("aria-label", t.contact);
  $("contactButton").title = t.contact;
  $("contactPanel").setAttribute("aria-label", t.contactOptions);
  $("callNowLabel").textContent = t.callNow;
  $("teamButton").setAttribute("aria-label", t.teamButton);
  $("teamButton").title = t.teamButton;
  $("teamPanel").setAttribute("aria-label", t.teamOptions);
  $("developerLabel").textContent = t.developer;
  $("adminTeamLabel").textContent = t.adminTeam;
  if (productDialog.open) updateProductDialog();
  if (cartDialog.open) renderCart();
  window.clearTimeout(toastTimer);
  const toast = productWrap.querySelector(".toast");
  if (toast) toast.remove();
  cartStatus.textContent = "";
}

/* ---------- cart storage ---------- */

function cartToArray() {
  return Array.from(cart.entries(), ([key, item]) => [

    key,
    { name: item.name, size: item.size, quantity: item.quantity, price: null }
  ]);
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartToArray()));
    return true;
  } catch (error) {
    console.warn("Could not save the perfume cart.", error);
    return false;
  }
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return;
    saved.forEach(([key, item]) => {
      if (item
        && typeof item.name === "string"
        && item.name !== "HAWAS ICE"
        && Number.isInteger(item.quantity)
        && item.quantity > 0) {
        cart.set(String(key), { name: item.name, size: String(item.size), quantity: item.quantity });
      }
    });
  } catch (error) {
    console.warn("Could not read the saved cart.", error);
  }
}

function updateCart() {
  let itemCount = 0;
  cart.forEach((item) => { itemCount += item.quantity; });
  cartCountLabel.textContent = String(itemCount);
  cartCountLabel.setAttribute("aria-label", uiTranslations[currentLanguage].itemCountLabel(itemCount));
  yourCartButton.setAttribute("aria-label", uiTranslations[currentLanguage].cartCount(itemCount));
  yourCartButton.disabled = itemCount === 0;
  return saveCart();
}

/* ---------- feedback ---------- */

function showToast(message) {
  let toast = productWrap.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("aria-hidden", "true");
    productWrap.prepend(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
  cartStatus.textContent = message;
}

/* ---------- product display ---------- */

function updateSelectedOption() {
  dropdown.querySelectorAll(".product-option").forEach((option, index) => {
    option.setAttribute("aria-pressed", String(index === current));
  });
  perfumeCatalog.querySelectorAll("[data-product-index]").forEach((option) => {
    option.setAttribute("aria-pressed", String(Number(option.dataset.productIndex) === current));
  });
}

function renderPerfumeCatalog() {
  perfumeCatalog.replaceChildren(...products.map((product, index) => {
    const card = document.createElement("article");
    const button = document.createElement("button");
    const imageWrap = document.createElement("span");
    const thumbnail = document.createElement("img");
    const content = document.createElement("span");
    const name = document.createElement("strong");
    const footer = document.createElement("span");
    const priceNote = document.createElement("span");
    const viewLabel = document.createElement("span");

    card.className = "perfume-card";
    button.className = "perfume-card-button";
    button.type = "button";
    button.dataset.productIndex = String(index);
    button.setAttribute("aria-pressed", String(index === current));
    button.setAttribute("aria-label", uiTranslations[currentLanguage].selectScent(product.name));
    imageWrap.className = "perfume-card-image";
    thumbnail.src = imageDirectory + encodeURI(product.file);
    thumbnail.alt = "";
    thumbnail.loading = "lazy";
    content.className = "perfume-card-content";
    name.className = "perfume-card-name";
    name.textContent = product.name;
    footer.className = "perfume-card-footer";
    priceNote.className = "price-on-request";
    priceNote.textContent = uiTranslations[currentLanguage].priceOnRequest;
    viewLabel.className = "view-scent-label";
    viewLabel.textContent = uiTranslations[currentLanguage].viewScent;

    imageWrap.append(thumbnail);
    footer.append(priceNote, viewLabel);
    content.append(name, footer);
    button.append(imageWrap, content);
    button.addEventListener("click", () => {
      showProduct(index);
      $("productShowcase").scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center"
      });
    });
    card.append(button);
    return card;
  }));
}

function showProduct(index) {
  current = (index + products.length) % products.length;
  const product = products[current];
  image.classList.add("switching");
  window.clearTimeout(productTimer);

  productTimer = window.setTimeout(() => {
    image.alt = uiTranslations[currentLanguage].perfumeBottle(product.name);
    image.src = imageDirectory + encodeURI(product.file);
    productLabel.textContent = product.name;
    updateSelectedOption();
  }, 180);
}

// Fade back in only once the new image has loaded (or failed), so the old bottle never flashes.
image.addEventListener("load", () => image.classList.remove("switching"));
image.addEventListener("error", () => {
  image.classList.remove("switching");
  console.warn("Image not found:", image.src);
});

function updateProductDialog() {
  const product = products[current];
  productDialogImage.src = imageDirectory + encodeURI(product.file);
  productDialogImage.alt = uiTranslations[currentLanguage].perfumeBottle(product.name);
  productDialogTitle.textContent = product.name;
  productDialogDescription.textContent = currentLanguage === "my" ? product.descriptionMy : product.description;
  productDialogSuitableFor.textContent = currentLanguage === "my" ? product.suitableForMy : product.suitableFor;
}

function openProductDetails() {
  updateProductDialog();
  if (!productDialog.open) productDialog.showModal();
}

image.addEventListener("click", openProductDetails);
image.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openProductDetails();
  }
});

closeProductDialog.addEventListener("click", () => productDialog.close());
productDialog.addEventListener("click", (event) => {
  if (event.target === productDialog) productDialog.close();
});

function setDropdownOpen(isOpen) {
  dropdown.classList.toggle("is-open", isOpen);
  dropdown.setAttribute("aria-hidden", String(!isOpen));
  dropdown.inert = !isOpen;
  categoryButton.setAttribute("aria-expanded", String(isOpen));
}

products.forEach((product, index) => {
  const option = document.createElement("button");
  const thumbnail = document.createElement("img");
  const label = document.createElement("span");

  option.className = "product-option";
  option.type = "button";
  option.setAttribute("aria-pressed", String(index === current));
  thumbnail.src = imageDirectory + encodeURI(product.file);
  thumbnail.alt = "";
  thumbnail.loading = "lazy";
  label.textContent = product.name;
  option.append(thumbnail, label);
  option.addEventListener("click", () => {
    showProduct(index);
    setDropdownOpen(false);
  });
  dropdown.append(option);
});

$("previous").addEventListener("click", () => showProduct(current - 1));
$("next").addEventListener("click", () => showProduct(current + 1));

categoryButton.addEventListener("click", () => {
  setDropdownOpen(!dropdown.classList.contains("is-open"));
  setSizeDropdownOpen(false);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".dropdown-wrap")) setDropdownOpen(false);
  if (!event.target.closest(".size-dropdown-wrap")) setSizeDropdownOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sizeDropdown.classList.contains("is-open")) {
    setSizeDropdownOpen(false);
    sizeButton.focus();
    return;
  }
  if (event.key === "Escape" && dropdown.classList.contains("is-open")) {
    setDropdownOpen(false);
    categoryButton.focus();
    return;
  }
  if (cartDialog.open || event.target.closest("input, textarea, select")) return;
  if (event.key === "ArrowLeft") showProduct(current - 1);
  if (event.key === "ArrowRight") showProduct(current + 1);
});

/* ---------- size + add to cart ---------- */

function setSizeDropdownOpen(isOpen) {
  sizeDropdown.classList.toggle("is-open", isOpen);
  sizeDropdown.setAttribute("aria-hidden", String(!isOpen));
  sizeDropdown.inert = !isOpen;
  sizeButton.setAttribute("aria-expanded", String(isOpen));
}

sizeButton.addEventListener("click", () => {
  setSizeDropdownOpen(!sizeDropdown.classList.contains("is-open"));
  setDropdownOpen(false);
});

sizeDropdown.querySelectorAll(".size-option").forEach((option) => {
  option.addEventListener("click", () => {
    const selectedSize = option.dataset.size;
    sizeIndex = sizes.indexOf(selectedSize);
    sizeButton.classList.toggle("has-size", sizeIndex !== 0);
    sizeText.textContent = currentLanguage === "my" && selectedSize === "Size"
      ? uiTranslations.my.size
      : selectedSize;
    sizeDropdown.querySelectorAll(".size-option").forEach((sizeOption) => {
      sizeOption.setAttribute("aria-pressed", String(sizeOption === option));
    });
    setSizeDropdownOpen(false);
  });
});

addToCartButton.addEventListener("click", () => {
  if (sizeIndex === 0) {
    showToast(uiTranslations[currentLanguage].chooseSizeFirst);
    sizeButton.focus();
    return;
  }

  const product = products[current];
  const size = sizes[sizeIndex];
  const key = `${current}:${size}`;
  const item = cart.get(key);

  if (item) item.quantity += 1;
  else cart.set(key, { name: product.name, size, quantity: 1 });

  const saved = updateCart();
  const t = uiTranslations[currentLanguage];
  showToast(saved ? t.itemAdded(product.name) : t.itemAddedNotSaved(product.name));
});

/* ---------- cart dialog + order ---------- */

function renderCart() {
  cartItems.replaceChildren();
  const t = uiTranslations[currentLanguage];

  if (cart.size === 0) {
    const empty = document.createElement("li");
    empty.className = "cart-empty";
    empty.textContent = t.emptyCart;
    cartItems.append(empty);
  }

  cart.forEach((item, key) => {
    const row = document.createElement("li");
    const text = document.createElement("span");
    const remove = document.createElement("button");

    text.textContent = `${item.name} — ${item.size} × ${item.quantity}`;
    remove.type = "button";
    remove.className = "cart-remove";
    remove.innerHTML = `<i class="fa-solid fa-trash-can" aria-hidden="true"></i><span>${t.remove}</span>`;
    remove.setAttribute("aria-label", t.removeItem(item.name, item.size));
    remove.addEventListener("click", () => {
      cart.delete(key);
      updateCart();
      renderCart();
      if (cart.size === 0) cartDialog.close();
    });

    row.append(text, remove);
    cartItems.append(row);
  });
}

function openCartOrderForm() {
  const items = cartToArray();
  window.location.href = items.length > 0
    ? `./orderform/purfumeform.html?cart=${encodeURIComponent(JSON.stringify(items))}`
    : "./orderform/purfumeform.html";
}

function openProductOrderForm() {
  if (sizeIndex === 0) {
    showToast(uiTranslations[currentLanguage].chooseSizeFirst);
    sizeButton.focus();
    return;
  }

  const product = products[current];
  const params = new URLSearchParams({
    mode: "product",
    name: product.name,
    size: sizes[sizeIndex]
  });
  window.location.href = `./orderform/purfumeform.html?${params.toString()}`;
}

yourCartButton.addEventListener("click", () => {
  renderCart();
  cartDialog.showModal();
});

$("closeCart").addEventListener("click", () => cartDialog.close());
$("closeCartIcon").addEventListener("click", () => cartDialog.close());

// Click on the dimmed backdrop closes the dialog.
cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) cartDialog.close();
});

orderButton.addEventListener("click", openProductOrderForm);
dialogOrderButton.addEventListener("click", openCartOrderForm);

/* ---------- init ---------- */

loadCart();
updateCart();
renderPerfumeCatalog();

languageButton.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "my" : "en";
  localStorage.setItem("site-language", currentLanguage);
  applyLanguage();
});

applyLanguage();

backButton.addEventListener("click", () => {
  if (window.history.length > 1 && document.referrer) {
    window.history.back();
  } else {
    window.location.href = "../index.html";
  }
});

/* ---------- footer slide panels ---------- */

const footerPanelButtons = [
  { button: $("contactButton"), panel: $("contactPanel") },
  { button: $("teamButton"), panel: $("teamPanel") }
];

function setFooterPanel(activeButton, isOpen) {
  footerPanelButtons.forEach(({ button, panel }) => {
    const wrapper = button.closest(".footer-info");
    const open = button === activeButton ? isOpen : false;
    wrapper.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
  });
}

footerPanelButtons.forEach(({ button }) => {
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    setFooterPanel(button, !isOpen);
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".footer-info")) {
    setFooterPanel(null, false);
  }
});
