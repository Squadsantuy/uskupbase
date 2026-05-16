// ============================================================
// APP CONTROLLER - Router, UI, Admin CRUD
// ============================================================

const ADMIN_PASS = "katolik2026";

// ====== APP STATE ======
const AppState = {
    isAdmin: false,
    currentCountryId: null,
    currentDiocesesId: null,
    currentBishopId: null,
    currentSaintId: null,
    editTarget: null,
};

// ====== ICONS SVG ======
const Icon = {
    cross: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2v20M2 12h20" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24"><polyline points="15,18 9,12 15,6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    search: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35" stroke-linecap="round"/></svg>`,
    plus: `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/></svg>`,
    edit: `<svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke-width="1.5"/></svg>`,
    trash: `<svg viewBox="0 0 24 24"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke-width="1.5"/></svg>`,
    close: `<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    globe: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    church: `<svg viewBox="0 0 24 24"><path d="M3 22V9l9-7 9 7v13"/><path d="M12 2v6"/><path d="M9 8h6"/><rect x="9" y="15" width="6" height="7"/></svg>`,
    user: `<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    star: `<svg viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    map: `<svg viewBox="0 0 24 24"><polygon points="1,6 1,22 8,18 16,22 23,18 23,2 16,6 8,2"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
    book: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    image: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg>`,
    lock: `<svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    shield: `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    check: `<svg viewBox="0 0 24 24"><polyline points="20,6 9,17 4,12"/></svg>`,
};

// ====== TOAST ======
function showToast(msg, type = "success") {
    const c = document.getElementById("toastContainer");
    const t = document.createElement("div");
    t.className = `toast toast-${type}`;
    t.innerHTML = `${type === "success" ? Icon.check : Icon.close}<span>${msg}</span>`;
    c.appendChild(t);
    setTimeout(() => t.remove(), 3200);
}

// ====== MODAL HELPERS ======
function openModal(id) { document.getElementById(id).classList.add("open"); }

function closeModal(id) { document.getElementById(id).classList.remove("open"); }

// ====== PHOTO HELPERS ======
function initPhotoUpload(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (!input || !preview) return;
    input.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            preview.querySelector("img").src = ev.target.result;
            preview.classList.add("visible");
        };
        reader.readAsDataURL(file);
    });
}

function getPhotoFromInput(inputId) {
    const input = document.getElementById(inputId);
    return new Promise((resolve) => {
        if (!input || !input.files[0]) { resolve(null); return; }
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(input.files[0]);
    });
}

function resetPhotoInput(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (input) { input.value = ""; }
    if (preview) {
        preview.classList.remove("visible");
        const img = preview.querySelector("img");
        if (img) img.src = "";
    }
}

// ====== PHOTO DISPLAY ======
function photoEl(src, altName, className = "", large = false) {
    if (src) {
        return `<img src="${src}" alt="${altName}" class="${className}">`;
    }
    return ``;
}

function cardPhotoHtml(photo, icon, altName) {
    if (photo) {
        return `<img src="${photo}" alt="${altName}">`;
    }
    return `<div class="card-photo-placeholder">${icon}</div>`;
}

function personAvatarHtml(photo) {
    if (photo) return `<img src="${photo}" alt="foto">`;
    return Icon.user.replace('viewBox', 'style="width:28px;height:28px;fill:rgba(255,255,255,0.3)" viewBox');
}

function profilePhotoHtml(photo, icon) {
    if (photo) return `<img src="${photo}" alt="foto">`;
    return icon;
}

// ====== ROUTER ======
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const pg = document.getElementById(pageId);
    if (pg) {
        pg.classList.add("active");
        window.scrollTo(0, 0);
    }
}

// ====== RENDER HELPERS ======
function renderCountStats() {
    const countries = ClientAPI.getAllCountries();
    let dioceses = 0,
        bishops = 0,
        saints = 0;
    countries.forEach(c => {
        dioceses += c.dioceses.length;
        c.dioceses.forEach(d => {
            bishops += d.bishops.length;
            saints += d.saints.length;
        });
    });
    document.getElementById("statCountries").textContent = countries.length;
    document.getElementById("statDioceses").textContent = dioceses;
    document.getElementById("statBishops").textContent = bishops;
    document.getElementById("statSaints").textContent = saints;
}

// ====== HOME PAGE ======
function renderHome(filter = "", continent = "") {
    const countries = ClientAPI.getAllCountries();
    const list = document.getElementById("countryList");
    const filtered = countries.filter(c => {
        const matchName = c.name.toLowerCase().includes(filter.toLowerCase());
        const matchContinent = !continent || c.continent === continent;
        return matchName && matchContinent;
    });

    document.getElementById("countryCount").textContent = `${filtered.length} negara`;

    if (filtered.length === 0) {
        list.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      ${Icon.globe}<h3>Tidak ditemukan</h3><p>Coba kata kunci lain atau hapus filter.</p></div>`;
        return;
    }

    list.innerHTML = filtered.map(c => `
    <div class="card" onclick="goToCountry('${c.id}')">
      <div class="card-photo">
        ${c.photo ? `<img src="${c.photo}" alt="${c.name}">` : `<div class="card-photo-placeholder">${Icon.globe.replace('viewBox', 'style="width:52px;height:52px;fill:rgba(255,255,255,0.15)" viewBox')}</div>`}
        <span class="card-badge">${c.dioceses?.length || 0} Keuskupan</span>
      </div>
      <div class="card-body">
        <div class="card-eyebrow">${c.flag || ""} ${c.continent || "Dunia"}</div>
        <div class="card-title">${c.name}</div>
        <div class="card-desc">${c.description}</div>
        <span class="continent-chip">${c.continent || ""}</span>
      </div>
      <div class="card-footer">
        <div class="card-meta">${Icon.map}<span>Ibu Kota: ${c.capital}</span></div>
        <div class="card-arrow">${Icon.arrow}</div>
      </div>
    </div>
  `).join("");
}

// ====== COUNTRY PAGE ======
function goToCountry(countryId) {
  AppState.currentCountryId = countryId;
  const country = ClientAPI.getCountry(countryId);
  if (!country) return;

  // Breadcrumb
  document.getElementById("countryBreadcrumb").innerHTML = `
    <div class="breadcrumb-item"><a href="#" onclick="showPage('homePage');return false">Beranda</a>
    <svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-current">${country.name}</div>`;

  // Hero
  document.getElementById("countryPhotoEl").innerHTML = country.photo
    ? `<img src="${country.photo}" alt="${country.name}" style="width:100%;height:100%;object-fit:cover">`
    : profilePhotoHtml(null, Icon.globe.replace('viewBox', 'style="width:60px;height:60px;fill:rgba(255,255,255,0.2)" viewBox'));
  document.getElementById("countryNameEl").textContent = country.name;
  document.getElementById("countryFlagEl").textContent = country.flag || "";
  document.getElementById("countryCapitalEl").textContent = country.capital;
  document.getElementById("countryContinentEl").textContent = country.continent;
  document.getElementById("countryDescEl").textContent = country.description;

  // Admin panel
  const adminPanel = document.getElementById("countryAdminPanel");
  if (AppState.isAdmin) {
    adminPanel.classList.add("visible");
    document.getElementById("editCountryBtn").onclick = () => openEditCountry(country);
    document.getElementById("addDioceseBtn").onclick = () => openAddDiocese(countryId);
  } else {
    adminPanel.classList.remove("visible");
  }

  // Dioceses
  renderDioceseList(country);

  showPage("countryPage");
}

function renderDioceseList(country) {
  const list = document.getElementById("dioceseList");
  document.getElementById("dioceseCount").textContent = `${country.dioceses?.length || 0} keuskupan`;

  if (!country.dioceses || country.dioceses.length === 0) {
    list.innerHTML = `<div class="empty-state">${Icon.church}<h3>Belum ada keuskupan</h3><p>Tambahkan keuskupan pertama untuk negara ini.</p></div>`;
    return;
  }

  list.innerHTML = country.dioceses.map(d => `
    <div class="card" onclick="goToDiocese('${country.id}', '${d.id}')">
      <div class="card-photo">
        ${d.photo ? `<img src="${d.photo}" alt="${d.name}">` : `<div class="card-photo-placeholder">${Icon.church.replace('viewBox','style="width:48px;height:48px;stroke:rgba(255,255,255,0.2);fill:none" viewBox')}</div>`}
        <span class="card-badge">${d.rite || "Latin"}</span>
      </div>
      <div class="card-body">
        <div class="card-eyebrow">Keuskupan</div>
        <div class="card-title">${d.name}</div>
        <div class="card-desc">${d.description}</div>
      </div>
      <div class="card-footer">
        <div class="card-meta">${Icon.user}<span>${d.bishops?.length || 0} Uskup &bull; ${d.saints?.length || 0} Kudus</span></div>
        <div class="card-arrow">${Icon.arrow}</div>
      </div>
    </div>
  `).join("");
}

// ====== DIOCESE PAGE ======
function goToDiocese(countryId, dioceseId) {
  AppState.currentCountryId = countryId;
  AppState.currentDiocesesId = dioceseId;
  const country = ClientAPI.getCountry(countryId);
  const diocese = ClientAPI.getDiocese(countryId, dioceseId);
  if (!diocese) return;

  // Breadcrumb
  document.getElementById("dioceseBreadcrumb").innerHTML = `
    <div class="breadcrumb-item"><a href="#" onclick="showPage('homePage');return false">Beranda</a>
    <svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-item"><a href="#" onclick="goToCountry('${countryId}');return false">${country?.name}</a>
    <svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-current">${diocese.name}</div>`;

  // Header
  document.getElementById("diocesePhotoEl").innerHTML = diocese.photo
    ? `<img src="${diocese.photo}" alt="${diocese.name}" style="width:100%;height:100%;object-fit:cover">`
    : profilePhotoHtml(null, Icon.church.replace('viewBox', 'style="width:60px;height:60px;stroke:rgba(255,255,255,0.2);fill:none" viewBox'));
  document.getElementById("dioceseNameEl").textContent = diocese.name;
  document.getElementById("dioceseRiteEl").textContent = diocese.rite || "Latin";
  document.getElementById("dioceseCountryEl").textContent = country?.name || "";
  document.getElementById("dioceseDescEl").textContent = diocese.description;

  // Tab counts
  document.getElementById("bishopTabCount").textContent = diocese.bishops?.length || 0;
  document.getElementById("saintTabCount").textContent = diocese.saints?.length || 0;

  // Admin panel
  const adminPanel = document.getElementById("dioceseAdminPanel");
  if (AppState.isAdmin) {
    adminPanel.classList.add("visible");
    document.getElementById("editDioceseBtn").onclick = () => openEditDiocese(countryId, dioceseId, diocese);
    document.getElementById("addBishopBtn").onclick = () => openAddBishop(countryId, dioceseId);
    document.getElementById("addSaintBtn").onclick = () => openAddSaint(countryId, dioceseId);
    document.getElementById("deleteDioceseBtn").onclick = () => confirmDeleteDiocese(countryId, dioceseId);
  } else {
    adminPanel.classList.remove("visible");
  }

  renderBishopList(diocese, countryId, dioceseId);
  renderSaintList(diocese, countryId, dioceseId);
  switchTab("bishops");
  showPage("diocesePage");
}

function renderBishopList(diocese, countryId, dioceseId) {
  const list = document.getElementById("bishopList");
  if (!diocese.bishops || diocese.bishops.length === 0) {
    list.innerHTML = `<div class="empty-state">${Icon.user}<h3>Belum ada uskup</h3><p>Tambahkan data uskup di keuskupan ini.</p></div>`;
    return;
  }
  list.innerHTML = `<div class="person-list">` + diocese.bishops.map(b => `
    <div class="person-card" onclick="goToBishop('${countryId}','${dioceseId}','${b.id}')">
      <div class="person-avatar">${b.photo ? `<img src="${b.photo}" alt="${b.name}">` : Icon.user.replace('viewBox','style="width:28px;height:28px;stroke:rgba(255,255,255,0.4);fill:none" viewBox')}</div>
      <div class="person-info">
        <div class="person-role">${b.title || "Uskup"}</div>
        <div class="person-name">${b.name}</div>
        <div class="person-sub">Ditahbiskan: ${b.ordination || "-"}</div>
      </div>
      <div class="person-card-arrow">${Icon.arrow}</div>
    </div>
  `).join("") + `</div>`;
}

function renderSaintList(diocese, countryId, dioceseId) {
  const list = document.getElementById("saintList");
  if (!diocese.saints || diocese.saints.length === 0) {
    list.innerHTML = `<div class="empty-state">${Icon.star}<h3>Belum ada orang kudus</h3><p>Tambahkan data orang kudus di keuskupan ini.</p></div>`;
    return;
  }
  list.innerHTML = `<div class="person-list">` + diocese.saints.map(s => `
    <div class="person-card" onclick="goToSaint('${countryId}','${dioceseId}','${s.id}')">
      <div class="person-avatar">${s.photo ? `<img src="${s.photo}" alt="${s.name}">` : Icon.star.replace('viewBox','style="width:26px;height:26px;stroke:rgba(255,255,255,0.4);fill:none" viewBox')}</div>
      <div class="person-info">
        <div class="person-role">Orang Kudus</div>
        <div class="person-name">${s.name}</div>
        <div class="person-sub">Pesta: ${s.feastDay || "-"} &bull; Pelindung: ${s.patronOf || "-"}</div>
      </div>
      <div class="person-card-arrow">${Icon.arrow}</div>
    </div>
  `).join("") + `</div>`;
}

function switchTab(tab) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.toggle("active", c.id === tab + "Tab"));
}

// ====== BISHOP PROFILE ======
function goToBishop(countryId, dioceseId, bishopId) {
  AppState.currentCountryId = countryId;
  AppState.currentDiocesesId = dioceseId;
  AppState.currentBishopId = bishopId;
  const bishop = ClientAPI.getBishop(countryId, dioceseId, bishopId);
  const country = ClientAPI.getCountry(countryId);
  const diocese = ClientAPI.getDiocese(countryId, dioceseId);
  if (!bishop) return;

  document.getElementById("bishopBreadcrumb").innerHTML = `
    <div class="breadcrumb-item"><a href="#" onclick="showPage('homePage');return false">Beranda</a><svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-item"><a href="#" onclick="goToCountry('${countryId}');return false">${country?.name}</a><svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-item"><a href="#" onclick="goToDiocese('${countryId}','${dioceseId}');return false">${diocese?.name}</a><svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-current">${bishop.name}</div>`;

  document.getElementById("bishopPhotoEl").innerHTML = bishop.photo
    ? `<img src="${bishop.photo}" alt="${bishop.name}" style="width:100%;height:100%;object-fit:cover">`
    : profilePhotoHtml(null, Icon.user.replace('viewBox','style="width:60px;height:60px;stroke:rgba(255,255,255,0.2);fill:none" viewBox'));
  document.getElementById("bishopTitleEl").textContent = bishop.title || "Uskup";
  document.getElementById("bishopNameEl").textContent = bishop.name;
  document.getElementById("bishopDioceseTagEl").textContent = diocese?.name || bishop.diocese;
  document.getElementById("bishopDescEl").textContent = bishop.description;
  document.getElementById("bishopBioEl").textContent = bishop.biography || "Biografi belum tersedia.";
  document.getElementById("bishopBirthDate").textContent = bishop.birthDate || "-";
  document.getElementById("bishopBirthPlace").textContent = bishop.birthPlace || "-";
  document.getElementById("bishopOrdination").textContent = bishop.ordination || "-";
  document.getElementById("bishopConsecration").textContent = bishop.consecrationDate || "-";

  const adminPanel = document.getElementById("bishopAdminPanel");
  if (AppState.isAdmin) {
    adminPanel.classList.add("visible");
    document.getElementById("editBishopBtn").onclick = () => openEditBishop(countryId, dioceseId, bishopId, bishop);
    document.getElementById("deleteBishopBtn").onclick = () => confirmDeleteBishop(countryId, dioceseId, bishopId);
  } else {
    adminPanel.classList.remove("visible");
  }

  showPage("bishopPage");
}

// ====== SAINT PROFILE ======
function goToSaint(countryId, dioceseId, saintId) {
  AppState.currentCountryId = countryId;
  AppState.currentDiocesesId = dioceseId;
  AppState.currentSaintId = saintId;
  const saint = ClientAPI.getSaint(countryId, dioceseId, saintId);
  const country = ClientAPI.getCountry(countryId);
  const diocese = ClientAPI.getDiocese(countryId, dioceseId);
  if (!saint) return;

  document.getElementById("saintBreadcrumb").innerHTML = `
    <div class="breadcrumb-item"><a href="#" onclick="showPage('homePage');return false">Beranda</a><svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-item"><a href="#" onclick="goToCountry('${countryId}');return false">${country?.name}</a><svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-item"><a href="#" onclick="goToDiocese('${countryId}','${dioceseId}');return false">${diocese?.name}</a><svg class="breadcrumb-sep" viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div class="breadcrumb-current">${saint.name}</div>`;

  document.getElementById("saintPhotoEl").innerHTML = saint.photo
    ? `<img src="${saint.photo}" alt="${saint.name}" style="width:100%;height:100%;object-fit:cover">`
    : profilePhotoHtml(null, Icon.star.replace('viewBox','style="width:60px;height:60px;stroke:rgba(255,255,255,0.2);fill:none" viewBox'));
  document.getElementById("saintRoleEl").textContent = "Orang Kudus";
  document.getElementById("saintNameEl").textContent = saint.name;
  document.getElementById("saintFeastTagEl").textContent = `Pesta: ${saint.feastDay || "-"}`;
  document.getElementById("saintPatronTagEl").textContent = saint.patronOf || "";
  document.getElementById("saintDescEl").textContent = saint.description;
  document.getElementById("saintBioEl").textContent = saint.biography || "Biografi belum tersedia.";
  document.getElementById("saintBirthDate").textContent = saint.birthDate || "-";
  document.getElementById("saintBirthPlace").textContent = saint.birthPlace || "-";
  document.getElementById("saintDeathDate").textContent = saint.deathDate || "-";
  document.getElementById("saintFeastDay").textContent = saint.feastDay || "-";
  document.getElementById("saintCanonization").textContent = saint.canonizationDate || "-";
  document.getElementById("saintPatronOf").textContent = saint.patronOf || "-";

  const adminPanel = document.getElementById("saintAdminPanel");
  if (AppState.isAdmin) {
    adminPanel.classList.add("visible");
    document.getElementById("editSaintBtn").onclick = () => openEditSaint(countryId, dioceseId, saintId, saint);
    document.getElementById("deleteSaintBtn").onclick = () => confirmDeleteSaint(countryId, dioceseId, saintId);
  } else {
    adminPanel.classList.remove("visible");
  }

  showPage("saintPage");
}

// ====== ADMIN AUTH ======
function loginAdmin() {
  const pass = document.getElementById("adminPassInput").value;
  if (pass === ADMIN_PASS) {
    AppState.isAdmin = true;
    closeModal("authModal");
    document.getElementById("adminPassInput").value = "";
    document.getElementById("adminModeIndicator").style.display = "flex";
    showToast("Mode Admin aktif. Selamat datang!", "success");
  } else {
    showToast("Password salah!", "error");
  }
}

function logoutAdmin() {
  AppState.isAdmin = false;
  document.getElementById("adminModeIndicator").style.display = "none";
  showToast("Keluar dari mode admin.", "success");
  showPage("homePage");
}

// ====== CRUD OPENERS ======
// ADD COUNTRY
function openAddCountry() {
  document.getElementById("countryModalTitle").textContent = "Tambah Negara";
  document.getElementById("countryForm").reset();
  resetPhotoInput("countryPhotoInput", "countryPhotoPreview");
  AppState.editTarget = null;
  openModal("countryModal");
}
function openEditCountry(country) {
  document.getElementById("countryModalTitle").textContent = "Edit Negara";
  document.getElementById("cf_name").value = country.name;
  document.getElementById("cf_capital").value = country.capital;
  document.getElementById("cf_continent").value = country.continent;
  document.getElementById("cf_flag").value = country.flag;
  document.getElementById("cf_desc").value = country.description;
  if (country.photo) {
    const prev = document.getElementById("countryPhotoPreview");
    prev.querySelector("img").src = country.photo;
    prev.classList.add("visible");
  }
  AppState.editTarget = { type: "country", id: country.id };
  openModal("countryModal");
}

async function saveCountry() {
  const name = document.getElementById("cf_name").value.trim();
  const capital = document.getElementById("cf_capital").value.trim();
  const continent = document.getElementById("cf_continent").value.trim();
  const flag = document.getElementById("cf_flag").value.trim();
  const description = document.getElementById("cf_desc").value.trim();
  const photo = await getPhotoFromInput("countryPhotoInput");
  if (!name) { showToast("Nama negara wajib diisi!", "error"); return; }
  try {
    if (AppState.editTarget?.type === "country") {
      DB.updateCountry(AppState.editTarget.id, { name, capital, continent, flag, description, photo });
      showToast("Negara berhasil diperbarui!");
    } else {
      DB.addCountry({ name, capital, continent, flag, description, photo });
      showToast("Negara berhasil ditambahkan!");
    }
    closeModal("countryModal");
    renderHome();
    renderCountStats();
  } catch (e) { showToast(e.message, "error"); }
}

// ADD DIOCESE
function openAddDiocese(countryId) {
  document.getElementById("dioceseModalTitle").textContent = "Tambah Keuskupan";
  document.getElementById("dioceseForm").reset();
  resetPhotoInput("diocesePhotoInput", "diocesePhotoPreview");
  AppState.editTarget = { type: "diocese-add", countryId };
  openModal("dioceseModal");
}
function openEditDiocese(countryId, dioceseId, diocese) {
  document.getElementById("dioceseModalTitle").textContent = "Edit Keuskupan";
  document.getElementById("df_name").value = diocese.name;
  document.getElementById("df_rite").value = diocese.rite || "Latin";
  document.getElementById("df_desc").value = diocese.description;
  if (diocese.photo) {
    const prev = document.getElementById("diocesePhotoPreview");
    prev.querySelector("img").src = diocese.photo;
    prev.classList.add("visible");
  }
  AppState.editTarget = { type: "diocese-edit", countryId, dioceseId };
  openModal("dioceseModal");
}
async function saveDiocese() {
  const name = document.getElementById("df_name").value.trim();
  const rite = document.getElementById("df_rite").value;
  const description = document.getElementById("df_desc").value.trim();
  const photo = await getPhotoFromInput("diocesePhotoInput");
  if (!name) { showToast("Nama keuskupan wajib diisi!", "error"); return; }
  try {
    const et = AppState.editTarget;
    if (et.type === "diocese-edit") {
      DB.updateDiocese(et.countryId, et.dioceseId, { name, rite, description, photo });
      showToast("Keuskupan berhasil diperbarui!");
      closeModal("dioceseModal");
      goToCountry(et.countryId);
    } else {
      DB.addDiocese(et.countryId, { name, rite, description, photo, country: ClientAPI.getCountry(et.countryId)?.name });
      showToast("Keuskupan berhasil ditambahkan!");
      closeModal("dioceseModal");
      goToCountry(et.countryId);
    }
    renderCountStats();
  } catch (e) { showToast(e.message, "error"); }
}

// ADD BISHOP
function openAddBishop(countryId, dioceseId) {
  document.getElementById("bishopModalTitle").textContent = "Tambah Uskup";
  document.getElementById("bishopForm").reset();
  resetPhotoInput("bishopPhotoInput", "bishopPhotoPreview");
  AppState.editTarget = { type: "bishop-add", countryId, dioceseId };
  openModal("bishopModal");
}
function openEditBishop(countryId, dioceseId, bishopId, bishop) {
  document.getElementById("bishopModalTitle").textContent = "Edit Uskup";
  document.getElementById("bf_name").value = bishop.name;
  document.getElementById("bf_title").value = bishop.title || "Uskup";
  document.getElementById("bf_birthDate").value = bishop.birthDate;
  document.getElementById("bf_birthPlace").value = bishop.birthPlace;
  document.getElementById("bf_ordination").value = bishop.ordination;
  document.getElementById("bf_consecration").value = bishop.consecrationDate;
  document.getElementById("bf_desc").value = bishop.description;
  document.getElementById("bf_bio").value = bishop.biography;
  if (bishop.photo) {
    const prev = document.getElementById("bishopPhotoPreview");
    prev.querySelector("img").src = bishop.photo;
    prev.classList.add("visible");
  }
  AppState.editTarget = { type: "bishop-edit", countryId, dioceseId, bishopId };
  openModal("bishopModal");
}
async function saveBishop() {
  const name = document.getElementById("bf_name").value.trim();
  if (!name) { showToast("Nama uskup wajib diisi!", "error"); return; }
  const data = {
    name,
    title: document.getElementById("bf_title").value,
    birthDate: document.getElementById("bf_birthDate").value,
    birthPlace: document.getElementById("bf_birthPlace").value,
    ordination: document.getElementById("bf_ordination").value,
    consecrationDate: document.getElementById("bf_consecration").value,
    description: document.getElementById("bf_desc").value.trim(),
    biography: document.getElementById("bf_bio").value.trim(),
    photo: await getPhotoFromInput("bishopPhotoInput"),
  };
  try {
    const et = AppState.editTarget;
    if (et.type === "bishop-edit") {
      DB.updateBishop(et.countryId, et.dioceseId, et.bishopId, data);
      showToast("Uskup berhasil diperbarui!");
      closeModal("bishopModal");
      goToBishop(et.countryId, et.dioceseId, et.bishopId);
    } else {
      DB.addBishop(et.countryId, et.dioceseId, { ...data, diocese: ClientAPI.getDiocese(et.countryId, et.dioceseId)?.name });
      showToast("Uskup berhasil ditambahkan!");
      closeModal("bishopModal");
      goToDiocese(et.countryId, et.dioceseId);
    }
    renderCountStats();
  } catch (e) { showToast(e.message, "error"); }
}

// ADD SAINT
function openAddSaint(countryId, dioceseId) {
  document.getElementById("saintModalTitle").textContent = "Tambah Orang Kudus";
  document.getElementById("saintForm").reset();
  resetPhotoInput("saintPhotoInput", "saintPhotoPreview");
  AppState.editTarget = { type: "saint-add", countryId, dioceseId };
  openModal("saintModal");
}
function openEditSaint(countryId, dioceseId, saintId, saint) {
  document.getElementById("saintModalTitle").textContent = "Edit Orang Kudus";
  document.getElementById("sf_name").value = saint.name;
  document.getElementById("sf_feastDay").value = saint.feastDay;
  document.getElementById("sf_canonization").value = saint.canonizationDate;
  document.getElementById("sf_patronOf").value = saint.patronOf;
  document.getElementById("sf_birthDate").value = saint.birthDate;
  document.getElementById("sf_birthPlace").value = saint.birthPlace;
  document.getElementById("sf_deathDate").value = saint.deathDate;
  document.getElementById("sf_desc").value = saint.description;
  document.getElementById("sf_bio").value = saint.biography;
  if (saint.photo) {
    const prev = document.getElementById("saintPhotoPreview");
    prev.querySelector("img").src = saint.photo;
    prev.classList.add("visible");
  }
  AppState.editTarget = { type: "saint-edit", countryId, dioceseId, saintId };
  openModal("saintModal");
}
async function saveSaint() {
  const name = document.getElementById("sf_name").value.trim();
  if (!name) { showToast("Nama orang kudus wajib diisi!", "error"); return; }
  const data = {
    name,
    feastDay: document.getElementById("sf_feastDay").value,
    canonizationDate: document.getElementById("sf_canonization").value,
    patronOf: document.getElementById("sf_patronOf").value.trim(),
    birthDate: document.getElementById("sf_birthDate").value,
    birthPlace: document.getElementById("sf_birthPlace").value,
    deathDate: document.getElementById("sf_deathDate").value,
    description: document.getElementById("sf_desc").value.trim(),
    biography: document.getElementById("sf_bio").value.trim(),
    photo: await getPhotoFromInput("saintPhotoInput"),
  };
  try {
    const et = AppState.editTarget;
    if (et.type === "saint-edit") {
      DB.updateSaint(et.countryId, et.dioceseId, et.saintId, data);
      showToast("Orang Kudus berhasil diperbarui!");
      closeModal("saintModal");
      goToSaint(et.countryId, et.dioceseId, et.saintId);
    } else {
      DB.addSaint(et.countryId, et.dioceseId, data);
      showToast("Orang Kudus berhasil ditambahkan!");
      closeModal("saintModal");
      goToDiocese(et.countryId, et.dioceseId);
    }
    renderCountStats();
  } catch (e) { showToast(e.message, "error"); }
}

// ====== DELETE CONFIRMS ======
function confirmDeleteDiocese(cId, dId) {
  if (!confirm("Hapus keuskupan ini beserta semua uskup dan orang kudus di dalamnya?")) return;
  try {
    DB.deleteDiocese(cId, dId);
    showToast("Keuskupan dihapus.");
    goToCountry(cId);
    renderCountStats();
  } catch (e) { showToast(e.message, "error"); }
}
function confirmDeleteBishop(cId, dId, bId) {
  if (!confirm("Hapus uskup ini?")) return;
  try {
    DB.deleteBishop(cId, dId, bId);
    showToast("Uskup dihapus.");
    goToDiocese(cId, dId);
    renderCountStats();
  } catch (e) { showToast(e.message, "error"); }
}
function confirmDeleteSaint(cId, dId, sId) {
  if (!confirm("Hapus orang kudus ini?")) return;
  try {
    DB.deleteSaint(cId, dId, sId);
    showToast("Orang Kudus dihapus.");
    goToDiocese(cId, dId);
    renderCountStats();
  } catch (e) { showToast(e.message, "error"); }
}

// ====== INIT ======
document.addEventListener("DOMContentLoaded", () => {
  renderHome();
  renderCountStats();

  // Search
  const searchInput = document.getElementById("searchInput");
  const continentFilter = document.getElementById("continentFilter");
  if (searchInput) searchInput.addEventListener("input", () => renderHome(searchInput.value, continentFilter.value));
  if (continentFilter) continentFilter.addEventListener("change", () => renderHome(searchInput.value, continentFilter.value));

  // Auth
  const passInput = document.getElementById("adminPassInput");
  if (passInput) passInput.addEventListener("keydown", (e) => { if (e.key === "Enter") loginAdmin(); });

  // Photo uploads
  initPhotoUpload("countryPhotoInput", "countryPhotoPreview");
  initPhotoUpload("diocesePhotoInput", "diocesePhotoPreview");
  initPhotoUpload("bishopPhotoInput", "bishopPhotoPreview");
  initPhotoUpload("saintPhotoInput", "saintPhotoPreview");

  // Close modals on overlay click
  document.querySelectorAll(".modal-overlay").forEach(o => {
    o.addEventListener("click", (e) => { if (e.target === o) o.classList.remove("open"); });
  });

  // Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
});