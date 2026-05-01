"use strict";

const defaultFishProducts = [
  {
    name: "Bangus (Milkfish)",
    category: "freshwater",
    price: "PHP 220 / kg",
    status: "In Stock",
    image:
      "https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Tilapia",
    category: "freshwater",
    price: "PHP 180 / kg",
    status: "Limited",
    image:
      "https://images.pexels.com/photos/262945/pexels-photo-262945.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Galunggong",
    category: "saltwater",
    price: "PHP 170 / kg",
    status: "In Stock",
    image:
      "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Lapu-Lapu",
    category: "premium",
    price: "PHP 480 / kg",
    status: "Limited",
    image:
      "https://images.pexels.com/photos/3296279/pexels-photo-3296279.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Salmon Fillet",
    category: "premium",
    price: "PHP 890 / kg",
    status: "In Stock",
    image:
      "https://images.pexels.com/photos/3296266/pexels-photo-3296266.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Tuna",
    category: "saltwater",
    price: "PHP 350 / kg",
    status: "Out of Stock",
    image:
      "https://images.pexels.com/photos/3296637/pexels-photo-3296637.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];
const defaultCategories = [
  { id: "freshwater", name: "Freshwater" },
  { id: "saltwater", name: "Saltwater" },
  { id: "premium", name: "Premium Cuts" },
];

// Replace with your actual Google Maps embed link.
const STORE_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Pasil,Cebu%20City&z=15&output=embed";
const PRODUCTS_STORAGE_KEY = "alonaJackProducts";
const CATEGORIES_STORAGE_KEY = "alonaJackCategories";
const CONTACT_STORAGE_KEY = "alonaJackContactSettings";
const ADMIN_SESSION_KEY = "alonaJackAdminSession";
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "fish123",
};
const DEFAULT_CONTACT_SETTINGS = {
  phone: "09657064832",
  email: "alonajackfishretail@gmail.com",
};

let fishProducts = loadProducts();
let fishCategories = loadCategories();
let contactSettings = loadContactSettings();
normalizeProductsAgainstCategories();

const productsGrid = document.getElementById("productsGrid");
const productStatus = document.getElementById("productStatus");
const productsLoading = document.getElementById("productsLoading");
const productsError = document.getElementById("productsError");
const filtersContainer = document.getElementById("filtersContainer");
let activeFilter = "all";

const storeModal = document.getElementById("storeModal");
const visitStoreBtn = document.getElementById("visitStoreBtn");
const visitStoreHeroBtn = document.getElementById("visitStoreHeroBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const storeMapFrame = document.getElementById("storeMapFrame");
const mapLoading = document.getElementById("mapLoading");
const mapError = document.getElementById("mapError");
const availableFishList = document.getElementById("availableFishList");

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLoginModalBtn = document.getElementById("closeLoginModalBtn");
const loginForm = document.getElementById("loginForm");
const loginFeedback = document.getElementById("loginFeedback");
const adminPanel = document.getElementById("adminPanel");
const adminProductEditor = document.getElementById("adminProductEditor");
const adminNavLink = document.getElementById("adminNavLink");
const logoutBtn = document.getElementById("logoutBtn");
const addProductForm = document.getElementById("addProductForm");
const addProductFeedback = document.getElementById("addProductFeedback");
const newProductCategory = document.getElementById("newProductCategory");
const addCategoryForm = document.getElementById("addCategoryForm");
const newCategoryName = document.getElementById("newCategoryName");
const categoryFeedback = document.getElementById("categoryFeedback");
const categoryEditor = document.getElementById("categoryEditor");
const contactSettingsForm = document.getElementById("contactSettingsForm");
const adminPhoneInput = document.getElementById("adminPhoneInput");
const adminEmailInput = document.getElementById("adminEmailInput");
const contactSettingsFeedback = document.getElementById("contactSettingsFeedback");

const deliveryCallLink = document.getElementById("deliveryCallLink");
const deliveryWhatsappLink = document.getElementById("deliveryWhatsappLink");
const footerPhoneText = document.getElementById("footerPhoneText");
const footerEmailText = document.getElementById("footerEmailText");
const modalPhoneText = document.getElementById("modalPhoneText");
const modalEmailText = document.getElementById("modalEmailText");

function loadProducts() {
  try {
    const cached = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!cached) return [...defaultFishProducts];

    const parsed = JSON.parse(cached);
    if (!Array.isArray(parsed) || parsed.length === 0) return [...defaultFishProducts];
    return parsed;
  } catch (error) {
    console.error("Failed to load saved products:", error);
    return [...defaultFishProducts];
  }
}

function loadCategories() {
  try {
    const cached = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!cached) return [...defaultCategories];

    const parsed = JSON.parse(cached);
    if (!Array.isArray(parsed) || parsed.length === 0) return [...defaultCategories];
    return parsed;
  } catch (error) {
    console.error("Failed to load saved categories:", error);
    return [...defaultCategories];
  }
}

function loadContactSettings() {
  try {
    const cached = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (!cached) return { ...DEFAULT_CONTACT_SETTINGS };

    const parsed = JSON.parse(cached);
    return {
      phone: parsed?.phone || DEFAULT_CONTACT_SETTINGS.phone,
      email: parsed?.email || DEFAULT_CONTACT_SETTINGS.email,
    };
  } catch (error) {
    console.error("Failed to load contact settings:", error);
    return { ...DEFAULT_CONTACT_SETTINGS };
  }
}

function saveProducts() {
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(fishProducts));
}

function saveCategories() {
  localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(fishCategories));
}

function saveContactSettings() {
  localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(contactSettings));
}

function isAdminLoggedIn() {
  return localStorage.getItem(ADMIN_SESSION_KEY) === "true";
}

function normalizeProductsAgainstCategories() {
  const validCategoryIds = new Set(fishCategories.map((cat) => cat.id));
  const fallbackCategoryId = fishCategories[0]?.id || "general";

  fishProducts = fishProducts.map((product) => {
    if (validCategoryIds.has(product.category)) return product;
    return { ...product, category: fallbackCategoryId };
  });
}

function categoryLabelById(categoryId) {
  return fishCategories.find((cat) => cat.id === categoryId)?.name || "Uncategorized";
}

function makeSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function phoneToTel(phone) {
  const digitsOnly = phone.replace(/[^0-9+]/g, "");
  if (digitsOnly.startsWith("+")) return digitsOnly;
  if (digitsOnly.startsWith("0")) return `+63${digitsOnly.slice(1)}`;
  if (digitsOnly.startsWith("63")) return `+${digitsOnly}`;
  return digitsOnly || phone;
}

function phoneToWhatsapp(phone) {
  const digitsOnly = phone.replace(/[^0-9]/g, "");
  if (digitsOnly.startsWith("0")) return `63${digitsOnly.slice(1)}`;
  if (digitsOnly.startsWith("63")) return digitsOnly;
  return digitsOnly;
}

function renderContactSettings() {
  const telPhone = phoneToTel(contactSettings.phone);
  const whatsappPhone = phoneToWhatsapp(contactSettings.phone);

  deliveryCallLink.href = `tel:${telPhone}`;
  deliveryCallLink.textContent = `Call: ${contactSettings.phone}`;
  deliveryWhatsappLink.href = `https://wa.me/${whatsappPhone}`;

  footerPhoneText.textContent = `Phone: ${contactSettings.phone}`;
  footerEmailText.textContent = `Email: ${contactSettings.email}`;
  modalPhoneText.textContent = `Phone: ${contactSettings.phone}`;
  modalEmailText.textContent = `Email: ${contactSettings.email}`;

  adminPhoneInput.value = contactSettings.phone;
  adminEmailInput.value = contactSettings.email;
}

function statusClass(status) {
  if (status === "In Stock") return "in-stock";
  if (status === "Limited") return "limited";
  return "out-of-stock";
}

function productCardTemplate(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/800x600/0b5c8c/ffffff?text=Fish+Image+Unavailable';" />
      <div class="product-content">
        <div class="product-top">
          <div>
            <h3>${product.name}</h3>
            <p class="price">${product.price}</p>
          </div>
          <span class="badge ${statusClass(product.status)}">${product.status}</span>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(filter = "all") {
  const hasFilter = filter === "all" || fishCategories.some((cat) => cat.id === filter);
  if (!hasFilter) {
    activeFilter = "all";
  } else {
    activeFilter = filter;
  }

  renderCategoryFilters();
  productsLoading.classList.remove("hidden");
  productsError.classList.add("hidden");

  window.setTimeout(() => {
    try {
      const filtered =
        activeFilter === "all"
          ? fishProducts
          : fishProducts.filter((item) => item.category === activeFilter);

      productsGrid.innerHTML = filtered.map(productCardTemplate).join("");
      productStatus.textContent = `${filtered.length} product(s) shown`;
      productsLoading.classList.add("hidden");
    } catch (error) {
      productsLoading.classList.add("hidden");
      productsError.classList.remove("hidden");
      productStatus.textContent = "";
      console.error(error);
    }
  }, 350);
}

function renderCategoryFilters() {
  const filterButtons = [
    `<button class="filter-btn ${activeFilter === "all" ? "active" : ""}" data-filter="all" type="button">All</button>`,
    ...fishCategories.map(
      (category) =>
        `<button class="filter-btn ${activeFilter === category.id ? "active" : ""}" data-filter="${category.id}" type="button">${category.name}</button>`
    ),
  ];

  filtersContainer.innerHTML = filterButtons.join("");
}

function renderCategoryOptions(selectElement, selectedValue = "") {
  if (!selectElement) return;

  selectElement.innerHTML = fishCategories
    .map(
      (category) =>
        `<option value="${category.id}" ${
          category.id === selectedValue ? "selected" : ""
        }>${category.name}</option>`
    )
    .join("");
}

function populateAvailableFishList() {
  const formatted = fishProducts.map((item) => `${item.name} - ${item.status}`);
  availableFishList.innerHTML = formatted
    .map((item) => `<li>${item}</li>`)
    .join("");
}

function openStoreModal() {
  if (!storeModal) return;

  mapLoading.classList.remove("hidden");
  mapError.classList.add("hidden");

  storeMapFrame.onload = () => {
    mapLoading.classList.add("hidden");
  };

  storeMapFrame.onerror = () => {
    mapLoading.classList.add("hidden");
    mapError.classList.remove("hidden");
  };

  storeMapFrame.src = STORE_MAP_EMBED_URL;
  populateAvailableFishList();
  storeModal.showModal();
}

function closeStoreModal() {
  storeModal.close();
}

function renderAdminEditor() {
  if (!isAdminLoggedIn()) {
    adminProductEditor.innerHTML = "";
    return;
  }

  adminProductEditor.innerHTML = fishProducts
    .map(
      (product, index) => `
      <article class="admin-card">
        <h3>${product.name}</h3>

        <label class="field-label" for="name-${index}">Product Name</label>
        <input id="name-${index}" data-field="name" data-index="${index}" type="text" value="${product.name}" />

        <label class="field-label" for="price-${index}">Price</label>
        <input id="price-${index}" data-field="price" data-index="${index}" type="text" value="${product.price}" />

        <label class="field-label" for="category-${index}">Category</label>
        <select id="category-${index}" data-field="category" data-index="${index}"></select>

        <label class="field-label" for="status-${index}">Availability</label>
        <select id="status-${index}" data-field="status" data-index="${index}">
          <option value="In Stock" ${
            product.status === "In Stock" ? "selected" : ""
          }>In Stock</option>
          <option value="Limited" ${product.status === "Limited" ? "selected" : ""}>Limited</option>
          <option value="Out of Stock" ${
            product.status === "Out of Stock" ? "selected" : ""
          }>Out of Stock</option>
        </select>

        <label class="field-label" for="image-${index}">Image URL</label>
        <input id="image-${index}" data-field="image" data-index="${index}" type="url" value="${product.image}" />

        <button class="btn btn-primary save-product-btn" data-index="${index}" type="button">Save Changes</button>
        <button class="btn btn-secondary delete-product-btn" data-index="${index}" type="button">Delete Product</button>
      </article>
    `
    )
    .join("");

  fishProducts.forEach((product, index) => {
    const categorySelect = document.getElementById(`category-${index}`);
    renderCategoryOptions(categorySelect, product.category);
  });
}

function renderCategoryEditor() {
  if (!isAdminLoggedIn()) {
    categoryEditor.innerHTML = "";
    return;
  }

  categoryEditor.innerHTML = fishCategories
    .map(
      (category) => `
      <article class="category-item">
        <input id="category-name-${category.id}" type="text" value="${category.name}" />
        <div class="category-actions">
          <button class="btn btn-primary save-category-btn" data-category-id="${category.id}" type="button">Save</button>
          <button class="btn btn-secondary delete-category-btn" data-category-id="${category.id}" type="button">Delete</button>
        </div>
      </article>
    `
    )
    .join("");
}

function setAdminUIState() {
  const loggedIn = isAdminLoggedIn();
  adminPanel.classList.toggle("hidden", !loggedIn);
  adminNavLink.classList.toggle("hidden", !loggedIn);
  loginBtn.textContent = loggedIn ? "Admin Logged In" : "Login";
  loginBtn.classList.toggle("btn-primary", loggedIn);
  loginBtn.classList.toggle("btn-secondary", !loggedIn);
  document.body.classList.toggle("admin-only-mode", loggedIn);

  if (loggedIn && storeModal?.open) {
    closeStoreModal();
  }

  renderCategoryOptions(newProductCategory);
  renderCategoryEditor();
  renderAdminEditor();
}

function closeLoginModal() {
  loginModal.close();
  loginForm.reset();
  loginFeedback.textContent = "";
  loginFeedback.classList.remove("success", "error");
}

function validateContactForm(formData) {
  const name = formData.get("name")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const address = formData.get("address")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !phone || !address || !message) {
    return "Please complete all fields before sending.";
  }

  const phonePattern = /^[0-9+\s-]{7,15}$/;
  if (!phonePattern.test(phone)) {
    return "Please enter a valid phone number.";
  }

  return null;
}

adminProductEditor?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const index = Number(target.dataset.index);
  if (!Number.isInteger(index)) return;
  if (index < 0 || index >= fishProducts.length) return;

  if (target.classList.contains("delete-product-btn")) {
    if (fishProducts.length <= 1) {
      alert("You must keep at least one product.");
      return;
    }

    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    fishProducts.splice(index, 1);
    saveProducts();
    renderCategoryFilters();
    renderProducts(activeFilter);
    renderAdminEditor();
    return;
  }

  if (!target.classList.contains("save-product-btn")) return;

  const updatedName = document.getElementById(`name-${index}`)?.value?.trim();
  const updatedPrice = document.getElementById(`price-${index}`)?.value?.trim();
  const updatedCategory = document.getElementById(`category-${index}`)?.value;
  const updatedStatus = document.getElementById(`status-${index}`)?.value;
  const updatedImage = document.getElementById(`image-${index}`)?.value?.trim();

  if (!updatedName || !updatedPrice || !updatedCategory || !updatedStatus || !updatedImage) {
    alert("Please complete all fields before saving.");
    return;
  }

  const confirmSave = window.confirm("Save changes to this product?");
  if (!confirmSave) return;

  fishProducts[index] = {
    ...fishProducts[index],
    name: updatedName,
    price: updatedPrice,
    category: updatedCategory,
    status: updatedStatus,
    image: updatedImage,
  };

  saveProducts();
  renderCategoryFilters();
  renderProducts(activeFilter);
  renderAdminEditor();
});

filtersContainer?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (!target.classList.contains("filter-btn")) return;
  renderProducts(target.dataset.filter || "all");
});

visitStoreBtn?.addEventListener("click", openStoreModal);
visitStoreHeroBtn?.addEventListener("click", openStoreModal);
closeModalBtn?.addEventListener("click", closeStoreModal);

loginBtn?.addEventListener("click", () => {
  if (isAdminLoggedIn()) {
    adminPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  loginModal.showModal();
});

closeLoginModalBtn?.addEventListener("click", closeLoginModal);

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const username = formData.get("username")?.toString().trim();
  const password = formData.get("password")?.toString().trim();

  loginFeedback.classList.remove("success", "error");

  if (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  ) {
    localStorage.setItem(ADMIN_SESSION_KEY, "true");
    loginFeedback.textContent = "Login successful.";
    loginFeedback.classList.add("success");
    setAdminUIState();
    window.setTimeout(closeLoginModal, 450);
    return;
  }

  loginFeedback.textContent = "Invalid username or password.";
  loginFeedback.classList.add("error");
});

logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem(ADMIN_SESSION_KEY);
  setAdminUIState();
});

addProductForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(addProductForm);
  const name = formData.get("name")?.toString().trim();
  const price = formData.get("price")?.toString().trim();
  const category = formData.get("category")?.toString().trim();
  const status = formData.get("status")?.toString().trim();
  const image = formData.get("image")?.toString().trim();

  addProductFeedback.classList.remove("success", "error");

  if (!name || !price || !category || !status || !image) {
    addProductFeedback.textContent = "Please complete all fields to add a product.";
    addProductFeedback.classList.add("error");
    return;
  }

  const confirmAdd = window.confirm("Add this new product?");
  if (!confirmAdd) return;

  fishProducts.push({
    name,
    category,
    price,
    status,
    image,
  });

  saveProducts();
  addProductForm.reset();
  addProductFeedback.textContent = "Product added successfully.";
  addProductFeedback.classList.add("success");
  renderCategoryFilters();
  renderProducts(activeFilter);
  renderAdminEditor();
});

addCategoryForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const rawName = newCategoryName.value.trim();
  categoryFeedback.classList.remove("success", "error");

  if (!rawName) {
    categoryFeedback.textContent = "Please enter a category name.";
    categoryFeedback.classList.add("error");
    return;
  }

  const existingName = fishCategories.some(
    (category) => category.name.toLowerCase() === rawName.toLowerCase()
  );
  if (existingName) {
    categoryFeedback.textContent = "Category already exists.";
    categoryFeedback.classList.add("error");
    return;
  }

  const baseId = makeSlug(rawName) || "category";
  let nextId = baseId;
  let suffix = 1;
  while (fishCategories.some((category) => category.id === nextId)) {
    nextId = `${baseId}-${suffix}`;
    suffix += 1;
  }

  const confirmed = window.confirm(`Add category "${rawName}"?`);
  if (!confirmed) return;

  fishCategories.push({ id: nextId, name: rawName });
  saveCategories();
  renderCategoryFilters();
  renderCategoryOptions(newProductCategory, nextId);
  renderCategoryEditor();
  renderAdminEditor();
  newCategoryName.value = "";
  categoryFeedback.textContent = "Category added successfully.";
  categoryFeedback.classList.add("success");
});

categoryEditor?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const categoryId = target.dataset.categoryId;
  if (!categoryId) return;

  if (target.classList.contains("save-category-btn")) {
    const input = document.getElementById(`category-name-${categoryId}`);
    const nextName = input?.value?.trim();

    categoryFeedback.classList.remove("success", "error");
    if (!nextName) {
      categoryFeedback.textContent = "Category name cannot be empty.";
      categoryFeedback.classList.add("error");
      return;
    }

    const duplicate = fishCategories.some(
      (category) =>
        category.id !== categoryId && category.name.toLowerCase() === nextName.toLowerCase()
    );
    if (duplicate) {
      categoryFeedback.textContent = "Another category already uses this name.";
      categoryFeedback.classList.add("error");
      return;
    }

    const confirmed = window.confirm(`Save changes for category "${nextName}"?`);
    if (!confirmed) return;

    fishCategories = fishCategories.map((category) =>
      category.id === categoryId ? { ...category, name: nextName } : category
    );
    saveCategories();
    renderCategoryFilters();
    renderCategoryOptions(newProductCategory);
    renderCategoryEditor();
    renderAdminEditor();
    categoryFeedback.textContent = "Category updated successfully.";
    categoryFeedback.classList.add("success");
    return;
  }

  if (target.classList.contains("delete-category-btn")) {
    if (fishCategories.length <= 1) {
      categoryFeedback.classList.remove("success", "error");
      categoryFeedback.textContent = "You must keep at least one category.";
      categoryFeedback.classList.add("error");
      return;
    }

    const usedByProducts = fishProducts.some((product) => product.category === categoryId);
    if (usedByProducts) {
      categoryFeedback.classList.remove("success", "error");
      categoryFeedback.textContent =
        "This category is used by products. Reassign those products first.";
      categoryFeedback.classList.add("error");
      return;
    }

    const categoryName = categoryLabelById(categoryId);
    const confirmed = window.confirm(`Delete category "${categoryName}"?`);
    if (!confirmed) return;

    fishCategories = fishCategories.filter((category) => category.id !== categoryId);
    saveCategories();
    if (activeFilter === categoryId) activeFilter = "all";
    renderCategoryFilters();
    renderCategoryOptions(newProductCategory);
    renderCategoryEditor();
    renderAdminEditor();
    renderProducts(activeFilter);
    categoryFeedback.classList.remove("success", "error");
    categoryFeedback.textContent = "Category deleted successfully.";
    categoryFeedback.classList.add("success");
  }
});

loginModal?.addEventListener("click", (event) => {
  const modalDimensions = loginModal.getBoundingClientRect();
  const outsideClick =
    event.clientX < modalDimensions.left ||
    event.clientX > modalDimensions.right ||
    event.clientY < modalDimensions.top ||
    event.clientY > modalDimensions.bottom;

  if (outsideClick) closeLoginModal();
});

storeModal?.addEventListener("click", (event) => {
  const modalDimensions = storeModal.getBoundingClientRect();
  const outsideClick =
    event.clientX < modalDimensions.left ||
    event.clientX > modalDimensions.right ||
    event.clientY < modalDimensions.top ||
    event.clientY > modalDimensions.bottom;

  if (outsideClick) closeStoreModal();
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const errorMessage = validateContactForm(formData);

  formFeedback.classList.remove("success", "error");
  if (errorMessage) {
    formFeedback.textContent = errorMessage;
    formFeedback.classList.add("error");
    return;
  }

  formFeedback.textContent = "Request sent! We will contact you shortly.";
  formFeedback.classList.add("success");
  contactForm.reset();
});

contactSettingsForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactSettingsForm);
  const phone = formData.get("phone")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  contactSettingsFeedback.classList.remove("success", "error");

  if (!phone || !email) {
    contactSettingsFeedback.textContent = "Please enter both phone and email.";
    contactSettingsFeedback.classList.add("error");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    contactSettingsFeedback.textContent = "Please enter a valid email address.";
    contactSettingsFeedback.classList.add("error");
    return;
  }

  const confirmSave = window.confirm("Save contact details for delivery sections?");
  if (!confirmSave) return;

  contactSettings = { phone, email };
  saveContactSettings();
  renderContactSettings();
  contactSettingsFeedback.textContent = "Contact details updated successfully.";
  contactSettingsFeedback.classList.add("success");
});

setAdminUIState();
renderCategoryFilters();
renderContactSettings();
renderProducts();
