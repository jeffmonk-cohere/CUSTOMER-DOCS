const STORAGE_KEY = "customer-document-hub-v1";
const LEGACY_KEY = "opportunity-desk-data-v2";
const documentTypes = ["doc", "deck", "sheet", "pdf", "folder", "link"];

const sampleCustomers = [
  {
    id: crypto.randomUUID(),
    name: "Kress Event Center",
    type: "customer",
    priority: "key",
    contact: "Megan Ruiz, Events Director",
    email: "megan@kressevents.example",
    phone: "(555) 214-0188",
    tags: ["venue", "events"],
    notes: "Strong relationship. Prefers concise follow-ups with date options and room layout details.",
  },
  {
    id: crypto.randomUUID(),
    name: "North Systems",
    type: "prospect",
    priority: "standard",
    contact: "Dana Lee, IT Operations",
    email: "dana@northsystems.example",
    phone: "",
    tags: ["poc", "security"],
    notes: "Security review is the main dependency. Keep implementation details crisp.",
  },
  {
    id: crypto.randomUUID(),
    name: "Riverline Utilities",
    type: "prospect",
    priority: "watch",
    contact: "Owen Pierce, Procurement",
    email: "owen@riverline.example",
    phone: "(555) 910-3371",
    tags: ["utilities", "directory"],
    notes: "Procurement-led process. Needs business case and integration timeline.",
  },
];

const sampleDocuments = [
  {
    id: crypto.randomUUID(),
    customerId: sampleCustomers[0].id,
    title: "Booking deck",
    url: "/Users/jeff.monk/Documents/New project/Kress_Event_Center_Booking_Deck.pptx",
    type: "deck",
    category: "Proposal",
    owner: "Jeff Monk",
    updated: todayString(),
    favorite: true,
    notes: "Current proposal deck for event center conversations.",
  },
  {
    id: crypto.randomUUID(),
    customerId: sampleCustomers[0].id,
    title: "Booking contact directory",
    url: "/Users/jeff.monk/Documents/New project/Kress_Booking_Contact_Directory.xlsx",
    type: "sheet",
    category: "Contacts",
    owner: "Jeff Monk",
    updated: todayString(),
    favorite: false,
    notes: "Working contact list for venue booking follow-up.",
  },
  {
    id: crypto.randomUUID(),
    customerId: sampleCustomers[1].id,
    title: "On-prem POC questionnaire",
    url: "/Users/jeff.monk/Documents/New project/outputs/north_poc_questionnaire/North_OnPrem_POC_Questionnaire.xlsx",
    type: "sheet",
    category: "Security",
    owner: "Dana Lee",
    updated: todayString(),
    favorite: true,
    notes: "Security and POC questionnaire for North Systems.",
  },
];

const starterDocumentTemplates = [
  {
    customerName: "Kress Event Center",
    title: "Booking deck",
    url: "/Users/jeff.monk/Documents/New project/Kress_Event_Center_Booking_Deck.pptx",
    type: "deck",
    category: "Proposal",
    owner: "Jeff Monk",
    favorite: true,
    notes: "Current proposal deck for event center conversations.",
  },
  {
    customerName: "Kress Event Center",
    title: "Booking contact directory",
    url: "/Users/jeff.monk/Documents/New project/Kress_Booking_Contact_Directory.xlsx",
    type: "sheet",
    category: "Contacts",
    owner: "Jeff Monk",
    favorite: false,
    notes: "Working contact list for venue booking follow-up.",
  },
  {
    customerName: "North Systems",
    title: "On-prem POC questionnaire",
    url: "/Users/jeff.monk/Documents/New project/outputs/north_poc_questionnaire/North_OnPrem_POC_Questionnaire.xlsx",
    type: "sheet",
    category: "Security",
    owner: "Dana Lee",
    favorite: true,
    notes: "Security and POC questionnaire for North Systems.",
  },
];

const state = {
  customers: [],
  documents: [],
  activeCustomerId: null,
  activeDocumentId: null,
  editingCustomerId: null,
  editingDocumentId: null,
  customerQuery: "",
  documentQuery: "",
  categoryFilter: "all",
  view: "customer",
};

const els = {
  customerFormTitle: document.querySelector("#customerFormTitle"),
  customerNameInput: document.querySelector("#customerNameInput"),
  customerTypeInput: document.querySelector("#customerTypeInput"),
  customerPriorityInput: document.querySelector("#customerPriorityInput"),
  contactInput: document.querySelector("#contactInput"),
  emailInput: document.querySelector("#emailInput"),
  phoneInput: document.querySelector("#phoneInput"),
  customerTagsInput: document.querySelector("#customerTagsInput"),
  customerNotesInput: document.querySelector("#customerNotesInput"),
  saveCustomerButton: document.querySelector("#saveCustomerButton"),
  deleteCustomerButton: document.querySelector("#deleteCustomerButton"),
  resetCustomerButton: document.querySelector("#resetCustomerButton"),
  newCustomerButton: document.querySelector("#newCustomerButton"),
  showAllCustomersButton: document.querySelector("#showAllCustomersButton"),
  customerSearchInput: document.querySelector("#customerSearchInput"),
  customerList: document.querySelector("#customerList"),
  workspaceEyebrow: document.querySelector("#workspaceEyebrow"),
  workspaceTitle: document.querySelector("#workspaceTitle"),
  totalCustomers: document.querySelector("#totalCustomers"),
  totalDocuments: document.querySelector("#totalDocuments"),
  totalCategories: document.querySelector("#totalCategories"),
  favoriteDocuments: document.querySelector("#favoriteDocuments"),
  newDocumentButton: document.querySelector("#newDocumentButton"),
  exportButton: document.querySelector("#exportButton"),
  importInput: document.querySelector("#importInput"),
  tabs: document.querySelectorAll(".tab"),
  documentSearchInput: document.querySelector("#documentSearchInput"),
  categoryFilter: document.querySelector("#categoryFilter"),
  customerView: document.querySelector("#customerView"),
  libraryView: document.querySelector("#libraryView"),
  favoritesView: document.querySelector("#favoritesView"),
  documentFormTitle: document.querySelector("#documentFormTitle"),
  documentCustomerInput: document.querySelector("#documentCustomerInput"),
  documentTitleInput: document.querySelector("#documentTitleInput"),
  documentUrlInput: document.querySelector("#documentUrlInput"),
  documentCategoryInput: document.querySelector("#documentCategoryInput"),
  documentTypeInput: document.querySelector("#documentTypeInput"),
  documentOwnerInput: document.querySelector("#documentOwnerInput"),
  documentUpdatedInput: document.querySelector("#documentUpdatedInput"),
  documentFavoriteInput: document.querySelector("#documentFavoriteInput"),
  documentNotesInput: document.querySelector("#documentNotesInput"),
  saveDocumentButton: document.querySelector("#saveDocumentButton"),
  deleteDocumentButton: document.querySelector("#deleteDocumentButton"),
  resetDocumentButton: document.querySelector("#resetDocumentButton"),
  emptyDetail: document.querySelector("#emptyDetail"),
  detailBody: document.querySelector("#detailBody"),
  detailEyebrow: document.querySelector("#detailEyebrow"),
  detailTitle: document.querySelector("#detailTitle"),
  detailPill: document.querySelector("#detailPill"),
  detailMetaOneLabel: document.querySelector("#detailMetaOneLabel"),
  detailMetaOne: document.querySelector("#detailMetaOne"),
  detailMetaTwoLabel: document.querySelector("#detailMetaTwoLabel"),
  detailMetaTwo: document.querySelector("#detailMetaTwo"),
  detailLink: document.querySelector("#detailLink"),
  detailNotes: document.querySelector("#detailNotes"),
  copyLinkButton: document.querySelector("#copyLinkButton"),
  toast: document.querySelector("#toast"),
};

function init() {
  load();
  bindEvents();
  resetCustomerForm();
  resetDocumentForm();
  render();
}

function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state.customers = (parsed.customers || []).map(normalizeCustomer);
      const parsedDocuments = (parsed.documents || []).map(normalizeDocument);
      state.documents = parsedDocuments.filter(hasCustomer);
      if (parsedDocuments.length && !state.documents.length) state.documents = starterDocumentsFor(state.customers);
      state.activeCustomerId = state.customers.some((customer) => customer.id === parsed.activeCustomerId) ? parsed.activeCustomerId : null;
      state.activeDocumentId = state.documents.some((document) => document.id === parsed.activeDocumentId)
        ? parsed.activeDocumentId
        : state.documents[0]?.id || null;
      return;
    } catch {
      seedSamples();
      return;
    }
  }

  const legacy = localStorage.getItem(LEGACY_KEY);
  if (legacy) {
    try {
      migrateLegacy(JSON.parse(legacy));
      persist();
      return;
    } catch {
      seedSamples();
      return;
    }
  }

  seedSamples();
}

function seedSamples() {
  state.customers = sampleCustomers;
  state.documents = sampleDocuments;
  state.activeCustomerId = null;
  state.activeDocumentId = sampleDocuments[0].id;
  persist();
}

function migrateLegacy(parsed) {
  state.customers = (parsed.customers || []).map(normalizeCustomer);
  const documents = [];
  (parsed.opportunities || []).forEach((opportunity) => {
    (opportunity.documents || []).forEach((document) => {
      documents.push(
        normalizeDocument({
          ...document,
          customerId: opportunity.customerId,
          category: document.type ? capitalize(document.type) : "Opportunity",
          owner: "",
          updated: opportunity.closeDate || todayString(),
          notes: [document.note, opportunity.name].filter(Boolean).join(" | "),
        })
      );
    });
  });
  state.documents = documents.filter(hasCustomer);
  if (!state.documents.length) state.documents = starterDocumentsFor(state.customers);
  state.activeCustomerId = null;
  state.activeDocumentId = state.documents[0]?.id || null;
}

function persist() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      customers: state.customers,
      documents: state.documents,
      activeCustomerId: state.activeCustomerId,
      activeDocumentId: state.activeDocumentId,
    })
  );
}

function starterDocumentsFor(customers) {
  return starterDocumentTemplates
    .map((template) => {
      const customer = customers.find((item) => item.name === template.customerName) || customers[0];
      if (!customer) return null;
      return normalizeDocument({
        ...template,
        id: crypto.randomUUID(),
        customerId: customer.id,
        updated: todayString(),
      });
    })
    .filter(Boolean);
}

function bindEvents() {
  els.saveCustomerButton.addEventListener("click", saveCustomer);
  els.deleteCustomerButton.addEventListener("click", deleteCustomer);
  els.resetCustomerButton.addEventListener("click", resetCustomerForm);
  els.newCustomerButton.addEventListener("click", () => {
    resetCustomerForm();
    els.customerNameInput.focus();
  });
  els.showAllCustomersButton.addEventListener("click", () => {
    state.activeCustomerId = null;
    state.activeDocumentId = state.documents[0]?.id || null;
    resetCustomerForm();
    resetDocumentForm();
    persist();
    render();
  });
  els.customerSearchInput.addEventListener("input", () => {
    state.customerQuery = els.customerSearchInput.value.trim().toLowerCase();
    renderCustomers();
  });

  els.newDocumentButton.addEventListener("click", () => {
    resetDocumentForm();
    els.documentTitleInput.focus();
  });
  els.saveDocumentButton.addEventListener("click", saveDocument);
  els.deleteDocumentButton.addEventListener("click", deleteDocument);
  els.resetDocumentButton.addEventListener("click", resetDocumentForm);
  els.documentCustomerInput.addEventListener("change", () => {
    if (!state.editingDocumentId) state.activeCustomerId = els.documentCustomerInput.value;
    renderWorkspaceHeading();
  });

  els.documentSearchInput.addEventListener("input", () => {
    state.documentQuery = els.documentSearchInput.value.trim().toLowerCase();
    renderViews();
  });
  els.categoryFilter.addEventListener("change", () => {
    state.categoryFilter = els.categoryFilter.value;
    renderViews();
  });
  els.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.view = tab.dataset.view;
      renderViews();
    });
  });

  els.copyLinkButton.addEventListener("click", copyActiveLink);
  els.exportButton.addEventListener("click", exportData);
  els.importInput.addEventListener("change", importData);
}

function normalizeCustomer(customer) {
  return {
    id: customer.id || crypto.randomUUID(),
    name: customer.name || "Untitled customer",
    type: ["customer", "prospect", "partner", "vendor"].includes(customer.type) ? customer.type : "customer",
    priority: ["key", "standard", "watch"].includes(customer.priority) ? customer.priority : customer.health === "hot" ? "key" : "standard",
    contact: customer.contact || "",
    email: customer.email || "",
    phone: customer.phone || "",
    tags: Array.isArray(customer.tags) ? customer.tags : splitTags(customer.tags || ""),
    notes: customer.notes || "",
  };
}

function normalizeDocument(document) {
  return {
    id: document.id || crypto.randomUUID(),
    customerId: document.customerId || state.customers[0]?.id || "",
    title: document.title || "Untitled document",
    url: document.url || "",
    type: documentTypes.includes(document.type) ? document.type : "link",
    category: document.category || capitalize(document.type || "Document"),
    owner: document.owner || "",
    updated: document.updated || todayString(),
    favorite: Boolean(document.favorite),
    notes: document.notes || document.note || "",
  };
}

function saveCustomer() {
  const name = els.customerNameInput.value.trim();
  if (!name) {
    showToast("Add a customer name first.");
    els.customerNameInput.focus();
    return;
  }

  const customer = normalizeCustomer({
    id: state.editingCustomerId || crypto.randomUUID(),
    name,
    type: els.customerTypeInput.value,
    priority: els.customerPriorityInput.value,
    contact: els.contactInput.value.trim(),
    email: els.emailInput.value.trim(),
    phone: els.phoneInput.value.trim(),
    tags: splitTags(els.customerTagsInput.value),
    notes: els.customerNotesInput.value.trim(),
  });

  const index = state.customers.findIndex((item) => item.id === customer.id);
  if (index >= 0) state.customers[index] = customer;
  else state.customers.unshift(customer);

  state.activeCustomerId = customer.id;
  state.editingCustomerId = customer.id;
  persist();
  render();
  populateCustomerForm(customer);
  showToast("Customer saved.");
}

function deleteCustomer() {
  const customer = state.customers.find((item) => item.id === state.editingCustomerId);
  if (!customer) return;
  if (!window.confirm(`Delete "${customer.name}" and its document links?`)) return;

  state.customers = state.customers.filter((item) => item.id !== customer.id);
  state.documents = state.documents.filter((item) => item.customerId !== customer.id);
  state.activeCustomerId = null;
  state.activeDocumentId = state.documents[0]?.id || null;
  resetCustomerForm();
  resetDocumentForm();
  persist();
  render();
  showToast("Customer deleted.");
}

function resetCustomerForm() {
  state.editingCustomerId = null;
  els.customerFormTitle.textContent = "New Customer";
  els.customerNameInput.value = "";
  els.customerTypeInput.value = "customer";
  els.customerPriorityInput.value = "standard";
  els.contactInput.value = "";
  els.emailInput.value = "";
  els.phoneInput.value = "";
  els.customerTagsInput.value = "";
  els.customerNotesInput.value = "";
  els.deleteCustomerButton.disabled = true;
}

function populateCustomerForm(customer) {
  state.editingCustomerId = customer.id;
  els.customerFormTitle.textContent = "Edit Customer";
  els.customerNameInput.value = customer.name;
  els.customerTypeInput.value = customer.type;
  els.customerPriorityInput.value = customer.priority;
  els.contactInput.value = customer.contact;
  els.emailInput.value = customer.email;
  els.phoneInput.value = customer.phone;
  els.customerTagsInput.value = customer.tags.join(", ");
  els.customerNotesInput.value = customer.notes;
  els.deleteCustomerButton.disabled = false;
}

function saveDocument() {
  const title = els.documentTitleInput.value.trim();
  const url = els.documentUrlInput.value.trim();
  const customerId = els.documentCustomerInput.value;
  if (!customerId) {
    showToast("Add a customer before adding documents.");
    return;
  }
  if (!title || !url) {
    showToast("Add a document title and location.");
    return;
  }

  const existing = state.documents.find((item) => item.id === state.editingDocumentId);
  const document = normalizeDocument({
    id: state.editingDocumentId || crypto.randomUUID(),
    customerId,
    title,
    url,
    type: els.documentTypeInput.value,
    category: els.documentCategoryInput.value.trim() || "General",
    owner: els.documentOwnerInput.value.trim(),
    updated: els.documentUpdatedInput.value,
    favorite: els.documentFavoriteInput.checked,
    notes: els.documentNotesInput.value.trim(),
  });
  if (existing && !document.updated) document.updated = existing.updated;

  const index = state.documents.findIndex((item) => item.id === document.id);
  if (index >= 0) state.documents[index] = document;
  else state.documents.unshift(document);

  state.activeCustomerId = document.customerId;
  state.activeDocumentId = document.id;
  state.editingDocumentId = document.id;
  persist();
  render();
  populateDocumentForm(document);
  showToast("Document saved.");
}

function deleteDocument() {
  const document = state.documents.find((item) => item.id === state.editingDocumentId);
  if (!document) return;
  if (!window.confirm(`Delete "${document.title}"?`)) return;

  state.documents = state.documents.filter((item) => item.id !== document.id);
  state.activeDocumentId = documentsForCustomer(state.activeCustomerId)[0]?.id || state.documents[0]?.id || null;
  resetDocumentForm();
  persist();
  render();
  showToast("Document deleted.");
}

function resetDocumentForm() {
  state.editingDocumentId = null;
  els.documentFormTitle.textContent = "New Document Link";
  els.documentCustomerInput.value = state.activeCustomerId || state.customers[0]?.id || "";
  els.documentTitleInput.value = "";
  els.documentUrlInput.value = "";
  els.documentCategoryInput.value = "";
  els.documentTypeInput.value = "doc";
  els.documentOwnerInput.value = "";
  els.documentUpdatedInput.value = todayString();
  els.documentFavoriteInput.checked = false;
  els.documentNotesInput.value = "";
  els.deleteDocumentButton.disabled = true;
}

function populateDocumentForm(document) {
  state.editingDocumentId = document.id;
  els.documentFormTitle.textContent = "Edit Document";
  els.documentCustomerInput.value = document.customerId;
  els.documentTitleInput.value = document.title;
  els.documentUrlInput.value = document.url;
  els.documentCategoryInput.value = document.category;
  els.documentTypeInput.value = document.type;
  els.documentOwnerInput.value = document.owner;
  els.documentUpdatedInput.value = document.updated;
  els.documentFavoriteInput.checked = document.favorite;
  els.documentNotesInput.value = document.notes;
  els.deleteDocumentButton.disabled = false;
}

function selectCustomer(id) {
  const customer = customerById(id);
  if (!customer) return;
  state.activeCustomerId = id;
  state.activeDocumentId = documentsForCustomer(id)[0]?.id || null;
  populateCustomerForm(customer);
  resetDocumentForm();
  persist();
  render();
}

function selectDocument(id) {
  const document = documentById(id);
  if (!document) return;
  state.activeDocumentId = id;
  state.activeCustomerId = document.customerId;
  populateCustomerForm(customerById(document.customerId));
  populateDocumentForm(document);
  persist();
  render();
}

function render() {
  renderCustomerOptions();
  renderCategoryOptions();
  renderCustomers();
  renderSummary();
  renderWorkspaceHeading();
  renderViews();
  renderDetails();
}

function renderCustomerOptions() {
  els.documentCustomerInput.replaceChildren(
    ...state.customers.map((customer) => {
      const option = element("option", "", customer.name);
      option.value = customer.id;
      return option;
    })
  );
  els.documentCustomerInput.value = state.editingDocumentId
    ? documentById(state.editingDocumentId)?.customerId || state.customers[0]?.id || ""
    : state.activeCustomerId || state.customers[0]?.id || "";
}

function renderCategoryOptions() {
  const current = state.categoryFilter;
  const categories = [...new Set(state.documents.map((document) => document.category).filter(Boolean))].sort();
  els.categoryFilter.replaceChildren(element("option", "", "All categories"));
  els.categoryFilter.firstChild.value = "all";
  categories.forEach((category) => {
    const option = element("option", "", category);
    option.value = category;
    els.categoryFilter.append(option);
  });
  els.categoryFilter.value = categories.includes(current) ? current : "all";
  state.categoryFilter = els.categoryFilter.value;
}

function renderCustomers() {
  const customers = state.customers
    .filter((customer) => {
      const haystack = [customer.name, customer.contact, customer.email, customer.phone, customer.notes, customer.tags.join(" ")]
        .join(" ")
        .toLowerCase();
      return !state.customerQuery || haystack.includes(state.customerQuery);
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  if (!customers.length) {
    els.customerList.replaceChildren(emptyState("No customers match that search."));
    return;
  }

  els.customerList.replaceChildren(...customers.map(customerRow));
}

function renderSummary() {
  const scoped = scopedDocuments(false);
  els.totalCustomers.textContent = state.activeCustomerId ? "1" : state.customers.length;
  els.totalDocuments.textContent = scoped.length;
  els.totalCategories.textContent = new Set(scoped.map((document) => document.category).filter(Boolean)).size;
  els.favoriteDocuments.textContent = scoped.filter((document) => document.favorite).length;
}

function renderWorkspaceHeading() {
  const customer = customerById(state.activeCustomerId);
  els.workspaceEyebrow.textContent = customer ? customer.name : "All Customers";
  els.workspaceTitle.textContent = customer ? "Customer document repository" : "Centralized document repository";
}

function renderViews() {
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === state.view));
  els.customerView.classList.toggle("hidden", state.view !== "customer");
  els.libraryView.classList.toggle("hidden", state.view !== "library");
  els.favoritesView.classList.toggle("hidden", state.view !== "favorites");
  renderCustomerView();
  renderLibraryView();
  renderFavoritesView();
}

function renderCustomerView() {
  const customers = state.activeCustomerId ? [customerById(state.activeCustomerId)].filter(Boolean) : state.customers;
  const groups = customers
    .map((customer) => ({ customer, documents: filteredDocuments().filter((document) => document.customerId === customer.id) }))
    .filter((group) => group.documents.length || !state.documentQuery);

  if (!groups.length) {
    els.customerView.replaceChildren(emptyState("No documents match the current filters."));
    return;
  }

  els.customerView.replaceChildren(
    ...groups.map((group) => {
      const section = element("article", "customer-group");
      section.append(
        element("div", "customer-group-heading", [
          element("button", "customer-group-title", [
            element("strong", "", group.customer.name),
            element("span", "", `${group.documents.length} documents`),
          ]),
          element("span", `health ${group.customer.priority}`, capitalize(group.customer.priority)),
        ]),
        element("div", "document-grid", group.documents.map(documentCard))
      );
      section.querySelector(".customer-group-title").addEventListener("click", () => selectCustomer(group.customer.id));
      return section;
    })
  );
}

function renderLibraryView() {
  const documents = filteredDocuments();
  if (!documents.length) {
    els.libraryView.replaceChildren(emptyState("No documents match the current filters."));
    return;
  }
  els.libraryView.replaceChildren(...documents.map(documentRow));
}

function renderFavoritesView() {
  const documents = filteredDocuments().filter((document) => document.favorite);
  if (!documents.length) {
    els.favoritesView.replaceChildren(emptyState("No favorite documents yet."));
    return;
  }
  els.favoritesView.replaceChildren(...documents.map(documentRow));
}

function renderDetails() {
  const document = documentById(state.activeDocumentId);
  const customer = document ? customerById(document.customerId) : customerById(state.activeCustomerId);
  els.emptyDetail.classList.toggle("hidden", Boolean(customer || document));
  els.detailBody.classList.toggle("hidden", !customer && !document);
  if (!customer && !document) return;

  if (document) {
    els.detailEyebrow.textContent = customer?.name || "Document";
    els.detailTitle.textContent = document.title;
    els.detailPill.textContent = document.type;
    els.detailPill.className = `status-pill ${document.type}`;
    els.detailMetaOneLabel.textContent = "Category";
    els.detailMetaOne.textContent = document.category || "General";
    els.detailMetaTwoLabel.textContent = "Updated";
    els.detailMetaTwo.textContent = formatDate(document.updated) || "No date";
    els.detailLink.textContent = document.url;
    els.detailLink.href = linkHref(document.url);
    els.detailLink.title = document.url;
    els.detailNotes.textContent = document.notes || "No notes yet.";
    return;
  }

  els.detailEyebrow.textContent = "Customer";
  els.detailTitle.textContent = customer.name;
  els.detailPill.textContent = capitalize(customer.priority);
  els.detailPill.className = `status-pill ${customer.priority}`;
  els.detailMetaOneLabel.textContent = "Contact";
  els.detailMetaOne.textContent = customer.contact || "No contact";
  els.detailMetaTwoLabel.textContent = "Documents";
  els.detailMetaTwo.textContent = documentsForCustomer(customer.id).length;
  els.detailLink.textContent = customer.email || "No primary email";
  els.detailLink.href = customer.email ? `mailto:${customer.email}` : "";
  els.detailNotes.textContent = customer.notes || "No notes yet.";
}

function customerRow(customer) {
  const documents = documentsForCustomer(customer.id);
  const row = element("button", `customer-row ${customer.id === state.activeCustomerId ? "active" : ""}`);
  row.type = "button";
  row.addEventListener("click", () => selectCustomer(customer.id));
  row.append(
    element("div", "", [
      element("strong", "", customer.name),
      element("span", "", customer.contact || customer.email || "No contact"),
    ]),
    element("div", "customer-row-meta", [
      element("span", `health ${customer.priority}`, capitalize(customer.priority)),
      element("small", "", `${documents.length} docs`),
    ])
  );
  return row;
}

function documentCard(document) {
  const card = element("button", `opportunity-card ${document.id === state.activeDocumentId ? "active" : ""}`);
  card.type = "button";
  card.addEventListener("click", () => selectDocument(document.id));
  card.append(
    element("div", "card-top", [
      element("span", `document-type ${document.type}`, document.type),
      element("span", "favorite-mark", document.favorite ? "Favorite" : document.category || "General"),
    ]),
    element("h4", "", document.title),
    element("p", "", customerById(document.customerId)?.name || "Unknown customer"),
    element("p", "", document.notes || document.url),
    element("div", "card-bottom", [
      element("strong", "", document.category || "General"),
      element("span", "", formatDate(document.updated) || "No date"),
    ])
  );
  return card;
}

function documentRow(document) {
  const row = element("button", `document-library-row ${document.id === state.activeDocumentId ? "active" : ""}`);
  row.type = "button";
  row.addEventListener("click", () => selectDocument(document.id));
  row.append(
    element("span", `document-type ${document.type}`, document.type),
    element("div", "", [
      element("strong", "", document.title),
      element("span", "", `${customerById(document.customerId)?.name || "Unknown customer"} | ${document.category || "General"}`),
    ]),
    element("small", "", formatDate(document.updated) || "No date")
  );
  return row;
}

function filteredDocuments() {
  return scopedDocuments(true).filter((document) => {
    const customer = customerById(document.customerId);
    const haystack = [
      document.title,
      document.url,
      document.type,
      document.category,
      document.owner,
      document.notes,
      customer?.name,
      customer?.contact,
      customer?.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !state.documentQuery || haystack.includes(state.documentQuery);
    const matchesCategory = state.categoryFilter === "all" || document.category === state.categoryFilter;
    return matchesQuery && matchesCategory;
  });
}

function scopedDocuments(sort = true) {
  const documents = state.activeCustomerId ? state.documents.filter((document) => document.customerId === state.activeCustomerId) : state.documents;
  if (!sort) return documents;
  return [...documents].sort((a, b) => dateValue(b.updated) - dateValue(a.updated) || a.title.localeCompare(b.title));
}

async function copyActiveLink() {
  const document = documentById(state.activeDocumentId);
  if (!document?.url) return;
  await navigator.clipboard.writeText(document.url);
  showToast("Document location copied.");
}

function exportData() {
  const blob = new Blob([JSON.stringify({ customers: state.customers, documents: state.documents }, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `customer-document-hub-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Export started.");
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state.customers = (parsed.customers || []).map(normalizeCustomer);
      state.documents = (parsed.documents || []).map(normalizeDocument).filter(hasCustomer);
      if (!state.customers.length) throw new Error("No customers");
      state.activeCustomerId = null;
      state.activeDocumentId = state.documents[0]?.id || null;
      resetCustomerForm();
      resetDocumentForm();
      persist();
      render();
      showToast("Repository imported.");
    } catch {
      showToast("That file was not a valid repository export.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function documentsForCustomer(customerId) {
  return state.documents.filter((document) => document.customerId === customerId);
}

function customerById(id) {
  return state.customers.find((customer) => customer.id === id);
}

function documentById(id) {
  return state.documents.find((document) => document.id === id);
}

function hasCustomer(document) {
  return state.customers.some((customer) => customer.id === document.customerId);
}

function splitTags(value) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 10);
}

function linkHref(url) {
  if (/^(https?:|mailto:|file:)/i.test(url)) return url;
  if (url.startsWith("/")) return `file://${encodeURI(url)}`;
  return url;
}

function formatDate(date) {
  if (!date) return "";
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function dateValue(date) {
  return date ? new Date(`${date}T00:00:00`).getTime() : 0;
}

function capitalize(value) {
  if (!value) return "";
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}

function emptyState(text) {
  return element("div", "empty-state", text);
}

function element(tag, className = "", content = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof content === "string") {
    node.textContent = content;
  } else if (Array.isArray(content)) {
    node.append(...content);
  }
  return node;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => els.toast.classList.remove("show"), 2200);
}

init();
