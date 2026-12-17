const STORAGE_KEY = "zello_state_v1";

const DEFAULT_PETS = [
  {
    id: "luna",
    name: "Luna",
    breed: "Golden Retriever",
    avatar: "assets/luna.jpg",
    entry: "08:00",
    present: true,
    breakfast: "Comeu tudo",
    lunch: "Aguardando",
    dinner: "Aguardando",
    health: "Normal",
    rested: false,
    note: "Sem restrições"
  },
  {
    id: "thor",
    name: "Thor",
    breed: "SRD",
    avatar: "assets/thor.jpg",
    entry: "08:15",
    present: true,
    breakfast: "Comeu parte",
    lunch: "Aguardando",
    dinner: "Aguardando",
    health: "Normal",
    rested: true,
    note: "Alerta de convívio à tarde"
  },
  {
    id: "mel",
    name: "Mel",
    breed: "Shih-Tzu",
    avatar: "assets/mel.jpg",
    entry: "08:30",
    present: false,
    breakfast: "Aguardando",
    lunch: "Aguardando",
    dinner: "Aguardando",
    health: "Atenção",
    rested: false,
    note: "Medicação às 14h"
  }
];

const DEFAULT_STATE = {
  role: "monitor",
  textLarge: false,
  highContrast: false,
  pets: DEFAULT_PETS,
  arriving: [
    { pet: "Luna", action: "Buscar", eta: "12 minutos (2,1 km)" }
  ],
  posts: [
    {
      title: "Rotina da manhã concluída",
      target: "Alunos creche",
      message: "Todos os cães participaram da recreação matinal com hidratação acompanhada.",
      date: "Hoje, 10:30"
    }
  ]
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(saved) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getFallbackAvatar(name) {
  const letter = encodeURIComponent(name.slice(0, 1).toUpperCase());
  return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><rect width='100%' height='100%' fill='%23d9e2ec'/><text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='26' fill='%23182026'>${letter}</text></svg>`;
}

function applyPreferences() {
  document.body.classList.toggle("text-large", Boolean(state.textLarge));
  document.body.classList.toggle("high-contrast", Boolean(state.highContrast));

  const btnText = document.getElementById("btn-text-size");
  const btnContrast = document.getElementById("btn-contrast");
  const profileSelect = document.getElementById("profile-select");
  const roleBadge = document.getElementById("current-role-badge");

  btnText.setAttribute("aria-pressed", String(Boolean(state.textLarge)));
  btnContrast.setAttribute("aria-pressed", String(Boolean(state.highContrast)));
  profileSelect.value = state.role;

  const roleLabels = {
    monitor: "Perfil ativo: Monitor",
    tutor: "Perfil ativo: Tutor",
    dono: "Perfil ativo: Dono"
  };
  roleBadge.textContent = roleLabels[state.role] || roleLabels.monitor;
}

function renderSummary() {
  const presentCount = state.pets.filter((p) => p.present).length;
  const statsEl = document.getElementById("summary-stats");
  statsEl.textContent = `${presentCount} de ${state.pets.length} pets marcados como presentes • ${state.arriving.length} sinalização(ões) de chegada/saída • ${state.posts.length} recado(s) no feed.`;
}

function renderPresenceTable() {
  const tbody = document.getElementById("presence-tbody");
  tbody.innerHTML = "";

  state.pets.forEach((pet, index) => {
    const tr = document.createElement("tr");
    const fallback = getFallbackAvatar(pet.name);

    tr.innerHTML = `
      <td class="sticky-col">
        <div class="pet-identity">
          <img
            src="${pet.avatar}"
            alt="Foto de ${pet.name}"
            class="pet-avatar"
            onerror="this.onerror=null;this.src='${fallback}';"
          />
          <div>
            <strong>${pet.name}</strong>
            <span class="pet-meta">${pet.breed}</span>
          </div>
        </div>
      </td>
      <td>${pet.entry}</td>
      <td>
        <button type="button" class="mini-btn ${pet.present ? "active-state" : ""}" data-action="toggle-present" data-index="${index}">
          ${pet.present ? "Presente" : "Ausente"}
        </button>
      </td>
      <td>
        <select data-field="breakfast" data-index="${index}" aria-label="Café de ${pet.name}">
          ${["Aguardando", "Comeu tudo", "Comeu parte", "Recusou"]
            .map((opt) => `<option value="${opt}" ${pet.breakfast === opt ? "selected" : ""}>${opt}</option>`)
            .join("")}
        </select>
      </td>
      <td>
        <select data-field="lunch" data-index="${index}" aria-label="Almoço de ${pet.name}">
          ${["Aguardando", "Comeu tudo", "Comeu parte", "Recusou"]
            .map((opt) => `<option value="${opt}" ${pet.lunch === opt ? "selected" : ""}>${opt}</option>`)
            .join("")}
        </select>
      </td>
      <td>
        <select data-field="dinner" data-index="${index}" aria-label="Jantar de ${pet.name}">
          ${["Aguardando", "Comeu tudo", "Comeu parte", "Recusou"]
            .map((opt) => `<option value="${opt}" ${pet.dinner === opt ? "selected" : ""}>${opt}</option>`)
            .join("")}
        </select>
      </td>
      <td>
        <select data-field="health" data-index="${index}" aria-label="Saúde de ${pet.name}">
          ${["Normal", "Atenção", "Intercorrência"]
            .map((opt) => `<option value="${opt}" ${pet.health === opt ? "selected" : ""}>${opt}</option>`)
            .join("")}
        </select>
      </td>
      <td>
        <button type="button" class="mini-btn ${pet.rested ? "active-state" : ""}" data-action="toggle-rest" data-index="${index}">
          ${pet.rested ? "Descansou" : "Sem soneca"}
        </button>
      </td>
      <td>
        <input type="text" data-field="note" data-index="${index}" value="${pet.note}" aria-label="Observação de ${pet.name}" />
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function renderArrivingList() {
  const listEl = document.getElementById("arriving-list");
  listEl.innerHTML = "";

  if (!state.arriving.length) {
    listEl.innerHTML = "<li>Nenhuma sinalização registrada no momento.</li>";
    return;
  }

  state.arriving.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${item.pet}</strong> - ${item.action}<br><span class="feed-meta">${item.eta}</span>`;
    listEl.appendChild(li);
  });
}

function renderFeedList() {
  const feedEl = document.getElementById("feed-list");
  feedEl.innerHTML = "";

  state.posts.forEach((post) => {
    const div = document.createElement("div");
    div.className = "feed-item";
    div.innerHTML = `
      <strong>${post.title}</strong>
      <div class="feed-meta">${post.date} • Para: ${post.target}</div>
      <p>${post.message}</p>
    `;
    feedEl.appendChild(div);
  });
}

function renderAll() {
  applyPreferences();
  renderPresenceTable();
  renderArrivingList();
  renderFeedList();
  renderSummary();
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((tab) => tab.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("btn-text-size").addEventListener("click", () => {
  state.textLarge = !state.textLarge;
  saveState();
  applyPreferences();
});

document.getElementById("btn-contrast").addEventListener("click", () => {
  state.highContrast = !state.highContrast;
  saveState();
  applyPreferences();
});

document.getElementById("profile-select").addEventListener("change", (e) => {
  state.role = e.target.value;
  saveState();
  applyPreferences();
});

document.getElementById("presence-tbody").addEventListener("click", (e) => {
  const button = e.target.closest("button[data-action]");
  if (!button) return;

  const index = Number(button.dataset.index);
  const pet = state.pets[index];
  if (!pet) return;

  if (button.dataset.action === "toggle-present") {
    pet.present = !pet.present;
  } else if (button.dataset.action === "toggle-rest") {
    pet.rested = !pet.rested;
  }

  saveState();
  renderPresenceTable();
  renderSummary();
});

document.getElementById("presence-tbody").addEventListener("change", (e) => {
  const target = e.target.closest("[data-field]");
  if (!target) return;

  const index = Number(target.dataset.index);
  const field = target.dataset.field;
  if (!state.pets[index] || !field) return;

  state.pets[index][field] = target.value;
  saveState();
  renderSummary();
});

document.getElementById("btn-reset-day").addEventListener("click", () => {
  state.pets = structuredClone(DEFAULT_PETS);
  saveState();
  renderPresenceTable();
  renderSummary();
});

document.getElementById("arriving-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const pet = document.getElementById("arriving-pet").value;
  const action = document.getElementById("arriving-action").value;
  const eta = document.getElementById("arriving-eta").value.trim();
  if (!eta) return;

  state.arriving.unshift({ pet, action, eta });
  saveState();
  e.target.reset();
  renderArrivingList();
  renderSummary();
});

document.getElementById("feed-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("feed-title").value.trim();
  const target = document.getElementById("feed-target").value;
  const message = document.getElementById("feed-message").value.trim();
  if (!title || !message) return;

  state.posts.unshift({
    title,
    target,
    message,
    date: "Agora"
  });
  saveState();
  e.target.reset();
  renderFeedList();
  renderSummary();
});

renderAll();
