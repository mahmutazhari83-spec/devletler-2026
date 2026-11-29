const countries = [
  { name: "Türkiye", flag: "🇹🇷", cash: 120000, gdp: 85 },
  { name: "Suriye", flag: "🇸🇾", cash: 18000, gdp: 25 },
  { name: "Irak", flag: "🇮🇶", cash: 65000, gdp: 55 },
  { name: "İran", flag: "🇮🇷", cash: 90000, gdp: 70 },
  { name: "Suudi Arabistan", flag: "🇸🇦", cash: 150000, gdp: 90 },
  { name: "Ürdün", flag: "🇯🇴", cash: 22000, gdp: 38 },
  { name: "Lübnan", flag: "🇱🇧", cash: 12000, gdp: 30 },
  { name: "İsrail", flag: "🇮🇱", cash: 85000, gdp: 88 },
  { name: "Filistin", flag: "🇵🇸", cash: 8000, gdp: 22 },
  { name: "Mısır", flag: "🇪🇬", cash: 60000, gdp: 52 },
  { name: "Katar", flag: "🇶🇦", cash: 95000, gdp: 92 },
  { name: "BAE", flag: "🇦🇪", cash: 110000, gdp: 94 },
  { name: "Kuveyt", flag: "🇰🇼", cash: 80000, gdp: 82 },
  { name: "Bahreyn", flag: "🇧🇭", cash: 30000, gdp: 65 },
  { name: "Umman", flag: "🇴🇲", cash: 45000, gdp: 60 },
  { name: "Yemen", flag: "🇾🇪", cash: 7000, gdp: 18 }
];

const roles = [
  "Cumhurbaşkanı",
  "Başbakan",
  "Ekonomi Bakanı",
  "Dışişleri Bakanı",
  "Savunma Bakanı",
  "Milletvekili",
  "Muhalefet Lideri",
  "Belediye Başkanı"
];

let selectedCountry = null;
let selectedRole = null;
let year = 2026;
let quarter = 1;
let cash = 0;
let gdp = 0;
let turn = 1;
let mapInstance = null;

const $ = id => document.getElementById(id);

function toast(message) {
  const el = $("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  el.style.display = "block";
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    el.style.display = "none";
  }, 3000);
}

function addNews(title, detail) {
  const feed = $("newsFeed");
  const events = $("eventFeed");

  [feed, events].forEach(el => {
    if (!el) return;
    const item = document.createElement("div");
    item.className = "feed-item";

    const icon = document.createElement("span");
    icon.className = "feed-icon";
    icon.textContent = "✦";

    const content = document.createElement("div");
    const heading = document.createElement("b");
    heading.textContent = title;
    const small = document.createElement("small");
    small.textContent = detail;

    content.append(heading, small);
    item.append(icon, content);
    el.prepend(item);
  });
}

function renderCountries() {
  const grid = $("countryGrid");
  const select = $("countrySelect");
  if (!grid || !select) return;

  grid.innerHTML = "";
  select.innerHTML = "";

  countries.forEach(country => {
    const option = document.createElement("option");
    option.value = country.name;
    option.textContent = `${country.flag} ${country.name}`;
    select.appendChild(option);

    const card = document.createElement("button");
    card.className = "country-card";

    const title = document.createElement("b");
    title.textContent = `${country.flag} ${country.name}`;

    const description = document.createElement("small");
    description.textContent = "Ülkeyi seçmek için dokun";
    description.style.display = "block";
    description.style.marginTop = "8px";

    card.append(title, description);
    card.addEventListener("click", () => {
      select.value = country.name;
      openCountryModal();
    });

    grid.appendChild(card);
  });
}

function renderRoles() {
  const select = $("roleSelect");
  if (!select) return;

  select.innerHTML = "";

  roles.forEach(role => {
    const option = document.createElement("option");
    option.value = role;
    option.textContent = role;
    select.appendChild(option);
  });
}

function openCountryModal() {
  $("countryModal")?.classList.remove("hidden");
}

function closeCountryModal() {
  $("countryModal")?.classList.add("hidden");
}

function saveChoice() {
  const countryName = $("countrySelect").value;
  const roleName = $("roleSelect").value;

  const country = countries.find(c => c.name === countryName);
  if (!country) return;

  selectedCountry = country.name;
  selectedRole = roleName;
  cash = country.cash;
  gdp = country.gdp;

  updateEconomy();
  closeCountryModal();

  toast(`${country.flag} ${country.name} seçildi!`);
  addNews(
    "Yeni yönetim göreve başladı",
    `${country.name} • ${roleName}`
  );
}

function updateEconomy() {
  $("econCountry").textContent = selectedCountry || "Seçilmedi";
  $("cashStat").textContent = cash
    ? cash.toLocaleString("tr-TR") + " milyon $"
    : "—";
  $("gdpStat").textContent = gdp ? gdp + "/100" : "—";
}

function updateTurn() {
  $("turnLabel").textContent = `${year} · ${quarter}. Çeyrek`;
  $("yearStat").textContent = year;
  $("quarterStat").textContent = `${quarter}. Çeyrek`;
}

function advanceTurn() {
  if (!selectedCountry) {
    toast("Önce bir ülke seçmelisin.");
    openCountryModal();
    return;
  }

  quarter++;
  turn++;

  if (quarter > 4) {
    quarter = 1;
    year++;
  }

  const income = Math.round(cash * 0.025);
  cash += income;
  gdp = Math.min(100, gdp + 1);

  updateTurn();
  updateEconomy();

  toast("Yeni 3 aylık dönem başladı.");
  addNews(
    `${year} yılı ${quarter}. çeyrek`,
    `${selectedCountry} ekonomisi güncellendi. Gelir: ${income.toLocaleString("tr-TR")} milyon $`
  );
}

function showTab(tab) {
  document.querySelectorAll(".tab-page").forEach(page => {
    page.classList.add("hidden");
  });

  const selected = $(tab);
  if (selected) selected.classList.remove("hidden");

  document.querySelectorAll(".nav").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.tab === tab
    );
  });

  const titles = {
    overview: "Genel Bakış",
    map: "Dünya Haritası",
    government: "Hükümet",
    politics: "Siyaset & Seçimler",
    economy: "Ekonomi",
    trade: "Ticaret",
    relations: "Uluslararası İlişkiler",
    wars: "Savaşlar",
    people: "Halk",
    news: "Dünya Haberleri"
  };

  $("pageTitle").textContent = titles[tab] || "DEVLETLER 2026";

  if (tab === "map") {
    setTimeout(initMap, 150);
  }
}

function initMap() {
  const mapElement = $("leafletMap");

  if (!mapElement || !window.L) return;

  if (mapInstance) {
    mapInstance.invalidateSize();
    return;
  }

  mapInstance = L.map("leafletMap").setView([32, 40], 4);

  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap"
    }
  ).addTo(mapInstance);

  const locations = [
    ["Türkiye", 39, 35],
    ["Suriye", 35, 38],
    ["Irak", 33, 44],
    ["İran", 32, 53],
    ["Suudi Arabistan", 24, 45],
    ["Ürdün", 31, 36],
    ["Lübnan", 34, 36],
    ["İsrail", 31, 35],
    ["Filistin", 31.9, 35.2],
    ["Mısır", 26, 30],
    ["Katar", 25.3, 51.2],
    ["BAE", 24, 54],
    ["Kuveyt", 29.3, 47.5],
    ["Bahreyn", 26, 50.5],
    ["Umman", 21, 57],
    ["Yemen", 15, 48]
  ];

  locations.forEach(([name, lat, lng]) => {
    L.marker([lat, lng])
      .addTo(mapInstance)
      .bindPopup(name)
      .on("click", () => {
        $("countrySelect").value = name;
        openCountryModal();
      });
  });
}

function setupNavigation() {
  $("nav")?.addEventListener("click", event => {
    const button = event.target.closest("[data-tab]");
    if (button) showTab(button.dataset.tab);
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
      showTab(button.dataset.go);
    });
  });
}

function setupEvents() {
  $("chooseCountry")?.addEventListener("click", openCountryModal);
  $("closeModal")?.addEventListener("click", closeCountryModal);
  $("saveChoice")?.addEventListener("click", saveChoice);

  $("advanceTurn")?.addEventListener("click", advanceTurn);

  $("roomBtn")?.addEventListener("click", () => {
    $("roomPanel")?.classList.toggle("hidden");
  });

  $("closeRoom")?.addEventListener("click", () => {
    $("roomPanel")?.classList.add("hidden");
  });

  $("createRoom")?.addEventListener("click", () => {
    toast("Çevrim içi oda için sunucu bağlantısı gerekli.");
  });

  $("joinRoom")?.addEventListener("click", () => {
    toast("Odaya katılmak için sunucu bağlantısı gerekli.");
  });
}

function startGame() {
  renderCountries();
  renderRoles();
  setupNavigation();
  setupEvents();
  updateTurn();
  updateEconomy();

  $("playerCount").textContent = "1";

  const saved = localStorage.getItem("devletler2026");

  if (saved) {
    try {
      const data = JSON.parse(saved);
      selectedCountry = data.selectedCountry;
      selectedRole = data.selectedRole;
      year = data.year || 2026;
      quarter = data.quarter || 1;
      cash = data.cash || 0;
      gdp = data.gdp || 0;

      updateTurn();
      updateEconomy();
    } catch (error) {
      console.error("Kayıt okunamadı:", error);
    }
  }

  setInterval(() => {
    if (!selectedCountry) return;

    localStorage.setItem(
      "devletler2026",
      JSON.stringify({
        selectedCountry,
        selectedRole,
        year,
        quarter,
        cash,
        gdp
      })
    );
  }, 3000);
}

document.addEventListener("DOMContentLoaded", startGame);
