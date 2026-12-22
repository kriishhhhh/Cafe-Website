// Update these sample details before publishing the site.
const cafeConfig = {
  name: "The Coffee Story",
  phone: "+91 74055 95735",
  whatsapp: "917405595735",
  address: "Shop No. 11, Akanksha, Savvy Swaraaj, Vandematram Road, near Godrej Garden City Road, Gota, Ahmedabad 382470",
  menu: {
    coffee: [
      { name: "House Filter Coffee", description: "Smooth, rich and made for slow mornings.", price: 120 },
      { name: "Classic Cappuccino", description: "A comforting cup with a soft foam top.", price: 150 },
      { name: "Iced Jaggery Latte", description: "Espresso, chilled milk and a little sweetness.", price: 180 },
      { name: "Masala Chai", description: "A warming house blend, brewed fresh.", price: 90 }
    ],
    snacks: [
      { name: "Garden Veggie Toastie", description: "Seasonal vegetables, greens and toasted sourdough.", price: 190 },
      { name: "Paneer Tikka Sandwich", description: "Spiced paneer, mint chutney and crisp lettuce.", price: 220 },
      { name: "Herb Potato Wedges", description: "Golden, gently spiced and served with house dip.", price: 150 },
      { name: "Hummus & Garden Toast", description: "Creamy hummus, crunchy vegetables and herbs.", price: 200 }
    ],
    desserts: [
      { name: "Warm Brownie", description: "A soft-centered chocolate treat.", price: 160 },
      { name: "Seasonal Fruit Tart", description: "A buttery shell with fresh fruit and cream.", price: 190 },
      { name: "Saffron Milk Cake", description: "A little cardamom, saffron and sweetness.", price: 170 },
      { name: "Daily Bake", description: "Ask us what came out of the oven today.", price: 140 }
    ]
  }
};

const categoryLabels = {
  coffee: "Coffee",
  snacks: "Snacks",
  desserts: "Desserts"
};

const menuPanel = document.querySelector("#menu-panel");
const menuItems = document.querySelector("#menu-items");
const menuTabs = [...document.querySelectorAll(".menu-tab")];

function renderMenu(category) {
  const items = cafeConfig.menu[category];
  if (!items) return;

  menuItems.replaceChildren(...items.map((item, index) => {
    const article = document.createElement("article");
    article.className = "menu-item";
    article.style.animationDelay = `${index * 45}ms`;

    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = item.name;
    const description = document.createElement("p");
    description.textContent = item.description;
    const price = document.createElement("span");
    price.className = "menu-price";
    price.textContent = `₹${item.price}`;

    details.append(name, description);
    article.append(details, price);
    return article;
  }));
}

function selectMenuTab(tab, focus = false) {
  const category = tab.dataset.category;
  menuTabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  menuPanel.setAttribute("aria-labelledby", tab.id);
  renderMenu(category);
  if (focus) tab.focus();
}

menuTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectMenuTab(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % menuTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + menuTabs.length) % menuTabs.length;
    if (nextIndex !== undefined) {
      event.preventDefault();
      selectMenuTab(menuTabs[nextIndex], true);
    }
  });
});
renderMenu("coffee");

document.querySelectorAll("[data-cafe-name]").forEach((element) => {
  element.textContent = cafeConfig.name;
});
document.querySelectorAll("[data-address]").forEach((element) => {
  element.textContent = cafeConfig.address;
});

const phoneLink = document.querySelector("[data-phone]");
const callButton = document.querySelector("[data-call]");
const phoneDigits = cafeConfig.phone.replace(/[^\d+]/g, "");
if (phoneDigits.length >= 10) {
  phoneLink.textContent = cafeConfig.phone;
  phoneLink.href = `tel:${phoneDigits}`;
  callButton.href = `tel:${phoneDigits}`;
} else {
  phoneLink.removeAttribute("href");
  callButton.removeAttribute("href");
}

const mapLink = document.querySelector("#map-link");
mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cafeConfig.name}, ${cafeConfig.address}`)}`;

const dateInput = document.querySelector("#visit-date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;

const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  if (!/^\d{10,15}$/.test(cafeConfig.whatsapp)) {
    formStatus.textContent = "Please add your WhatsApp number in script.js before using table requests.";
    return;
  }

  const formData = new FormData(bookingForm);
  const message = [
    `Hello ${cafeConfig.name}! I'd like to request a table.`,
    `Name: ${formData.get("name")}`,
    `Guests: ${formData.get("guests")}`,
    `Date: ${formData.get("date")}`,
    `Preferred time: ${formData.get("time")}`,
    formData.get("note") ? `Note: ${formData.get("note")}` : ""
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${cafeConfig.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});
primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
    menuToggle.focus();
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(".about-grid, .about-footnote, .menu-heading, .menu-tabs, .menu-panel, .gallery-heading, .gallery-card, .reserve-card, .visit-intro, .visit-details");
if ("IntersectionObserver" in window && !reducedMotion) {
  document.documentElement.classList.add("reveal-ready");
  revealTargets.forEach((element) => element.classList.add("reveal"));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
}
