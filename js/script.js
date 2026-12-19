const STORAGE_KEY = "zello_state_v6";

const ROLE_PERMISSIONS = {
  monitor: {
    label: "Monitor",
    allowedTabs: ["inicio", "presenca", "turmas", "chegando", "feed"]
  },
  tutor: {
    label: "Tutor",
    allowedTabs: ["inicio", "meu-pet", "chegando", "feed"]
  },
  dono: {
    label: "Dono",
    allowedTabs: ["inicio", "presenca", "turmas", "chegando", "feed", "gestao"]
  }
};

const GROUP_OPTIONS = [
  "Turma Pequenos / Calmos",
  "Turma Socialização",
  "Turma Supervisão"
];

const defaultState = {
  profile: "monitor",
  tutorPetId: "pet-mel",
  gestaoView: "em-dia",
  groupFilter: "todas",
  compatibilityFilter: "todos",
  groupSearch: "",
  selectedGroupPetId: "pet-mel",
  showAllLogs: false,
  textLarge: false,
  highContrast: false,
  pets: [
    {
      id: "pet-mel",
      name: "Mel",
      breed: "Dachshund",
      age: "7 anos",
      group: "Turma Pequenos / Calmos",
      compatibleWith: ["Luna"],
      avoidWith: ["Cães muito agitados no pátio aberto"],
      photo: "assets/mel.png",
      tutor: {
        name: "Conrado Vieira",
        phone: "(81) 99999-0001",
        photo: "assets/logopet.png"
      },
      billingStatus: "Em dia",
      planName: "Creche Integral 5x",
      monthlyFee: "R$ 680,00",
      dueDay: "Dia 10",
      authorizedPickups: ["Conrado Vieira", "Juliana Jordão"],
      blockedPickups: ["Terceiros sem código de retirada"],
      allowedFood: "Ração hipoalergênica, abóbora cozida",
      allergies: ["Frango", "Corantes"],
      criticalNotes: "Evitar escadas íngremes; observar coluna.",
      vaccines: [
        { name: "V10", date: "2026-06-15", status: "Em dia" },
        { name: "Vermífugo", date: "2026-12-22", status: "A vencer" }
      ],
      checkin: "08:20",
      present: true,
      breakfast: "Comeu pouco",
      lunch: "Pendente",
      dinner: "Pendente",
      health: "Atenção",
      rest: "Relaxado",
      notes: "Pediu colo no início da manhã."
    },
    {
      id: "pet-luna",
      name: "Luna",
      breed: "Golden Retriever",
      age: "3 anos",
      group: "Turma Socialização",
      compatibleWith: ["Mel"],
      avoidWith: ["Thor após o almoço"],
      photo: "assets/luna.png",
      tutor: {
        name: "Marina Alves",
        phone: "(81) 99999-0002",
        photo: "assets/logopet.png"
      },
      billingStatus: "Em dia",
      planName: "Creche 3x na semana",
      monthlyFee: "R$ 490,00",
      dueDay: "Dia 15",
      authorizedPickups: ["Marina Alves", "Pedro Alves"],
      blockedPickups: ["Sem restrições nominais"],
      allowedFood: "Ração adulto padrão",
      allergies: [],
      criticalNotes: "Muito empolgada na hora do lanche.",
      vaccines: [
        { name: "V10", date: "2026-09-10", status: "Em dia" },
        { name: "Antirrábica", date: "2026-10-01", status: "Em dia" }
      ],
      checkin: "08:05",
      present: true,
      breakfast: "Comeu tudo",
      lunch: "Pendente",
      dinner: "Pendente",
      health: "Normal",
      rest: "Ativo",
      notes: "Brincou bastante no pátio coberto."
    },
    {
      id: "pet-thor",
      name: "Thor",
      breed: "SRD",
      age: "4 anos",
      group: "Turma Supervisão",
      compatibleWith: ["Cães de porte semelhante calmos"],
      avoidWith: ["Luna após o almoço", "Filhotes"],
      photo: "assets/thor.png",
      tutor: {
        name: "Rafael Costa",
        phone: "(81) 99999-0003",
        photo: "assets/logopet.png"
      },
      billingStatus: "Pendente",
      planName: "Creche 2x na semana",
      monthlyFee: "R$ 360,00",
      dueDay: "Dia 05",
      authorizedPickups: ["Rafael Costa"],
      blockedPickups: ["Vizinhos sem autorização prévia"],
      allowedFood: "Ração gastrointestinal",
      allergies: ["Carne bovina"],
      criticalNotes: "Evitar brincadeiras bruscas após o almoço.",
      vaccines: [
        { name: "V10", date: "2026-12-20", status: "Atrasada" }
      ],
      checkin: "--:--",
      present: false,
      breakfast: "Pendente",
      lunch: "Pendente",
      dinner: "Pendente",
      health: "Atenção",
      rest: "Dormindo",
      notes: "Aguardando chegada."
    }
  ],
  routineLogs: [
    {
      id: "log-1",
      petId: "pet-luna",
      petName: "Luna",
      time: "09:10",
      breakfast: "Comeu tudo",
      lunch: "Pendente",
      dinner: "Pendente",
      health: "Normal",
      rest: "Ativo",
      notes: "Brincou bastante no pátio coberto."
    }
  ],
  medications: [
    {
      id: "med-1",
      petId: "pet-mel",
      petName: "Mel",
      name: "Protetor gástrico",
      date: "2026-12-17",
      time: "14:00",
      notes: "Após o almoço"
    }
  ],
  arriving: [
    {
      id: "arr-1",
      petId: "pet-thor",
      pet: "Thor",
      action: "Entregar",
      person: "Rafael Costa",
      eta: "15 minutos (2,1 km)",
      time: "Agora",
      status: "Aguardando confirmação"
    }
  ],
  feed: [
    {
      id: "feed-1",
      title: "Manhã tranquila na creche",
      target: "Todos",
      petName: "",
      message: "Turma dividida por porte e temperamento com água fresca.",
      date: "Hoje, 09:00"
    }
  ],
  tutorChat: [
    {
      id: "chat-1",
      sender: "staff",
      author: "Equipe Zello",
      text: "Bom dia, Conrado! A Mel entrou às 08:20, comeu um pouco e está relaxada.",
      time: "08:35"
    }
  ]
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(saved) };
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();
let selectedPetIds = new Set();
let toastTimer = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  const toast = document.getElementById("routine-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
}

function getFallbackAvatar(name) {
  const initial = (name || "P").charAt(0).toUpperCase();
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='32' fill='%23f1ece4'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Fredoka, sans-serif' font-size='28' font-weight='700' fill='%231d4f91'%3E${initial}%3C/text%3E%3C/svg%3E`;
}

function getActiveTutorPet() {
  return state.pets.find((p) => p.id === state.tutorPetId) || state.pets[0];
}

function getSelectedGroupPet() {
  return state.pets.find((p) => p.id === state.selectedGroupPetId) || state.pets[0];
}

function nowTime() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function getFilteredPets() {
  const query = (document.getElementById("presence-search")?.value || "").trim().toLowerCase();
  const filter = document.getElementById("presence-filter")?.value || "todos";

  return state.pets.filter((pet) => {
    const matchesText =
      !query ||
      pet.name.toLowerCase().includes(query) ||
      pet.tutor.name.toLowerCase().includes(query) ||
      pet.group.toLowerCase().includes(query);

    if (!matchesText) return false;
    if (filter === "alergia") return pet.allergies.length > 0;
    if (filter === "atencao") return pet.health !== "Normal";
    if (filter === "presentes") return pet.present;
    return true;
  });
}

function updateSelectedBadge() {
  const badge = document.getElementById("selected-count-badge");
  if (badge) badge.textContent = `${selectedPetIds.size} selecionado(s)`;

  const filteredIds = getFilteredPets().map((p) => p.id);
  const selectAll = document.getElementById("select-all-pets");
  if (selectAll) {
    selectAll.checked = filteredIds.length > 0 && filteredIds.every((id) => selectedPetIds.has(id));
  }
}

function registerPetRoutine(pet, time = nowTime()) {
  state.routineLogs.unshift({
    id: `log-${Date.now()}-${pet.id}-${Math.random().toString(36).slice(2, 6)}`,
    petId: pet.id,
    petName: pet.name,
    time,
    breakfast: pet.breakfast,
    lunch: pet.lunch,
    dinner: pet.dinner,
    health: pet.health,
    rest: pet.rest,
    notes: pet.notes || "Sem observações extras."
  });
}

function activateTab(tabId) {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-content").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `tab-${tabId}`);
  });
}

function applyProfileVisibility() {
  const config = ROLE_PERMISSIONS[state.profile] || ROLE_PERMISSIONS.monitor;
  document.getElementById("profile-select").value = state.profile;
  document.getElementById("current-role-badge").textContent = `Perfil ativo: ${config.label}`;

  const isTutor = state.profile === "tutor";
  document.getElementById("tutor-pet-select").classList.toggle("hidden", !isTutor);
  document.getElementById("tutor-routine-panel").classList.toggle("hidden", !isTutor);

  let activeAllowed = false;
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const allowed = config.allowedTabs.includes(btn.dataset.tab);
    btn.style.display = allowed ? "" : "none";
    if (btn.classList.contains("active") && allowed) activeAllowed = true;
  });

  if (!activeAllowed) activateTab("inicio");

  document.getElementById("tutor-arriving-card").classList.toggle("hidden", !isTutor);
  document.getElementById("chegando-helper").textContent = isTutor
    ? "Sinalize quando estiver a caminho para entregar ou buscar o seu pet."
    : "Confirme o recebimento ou entrega dos pets sinalizados pelos tutores.";

  document.getElementById("staff-feed-layout").classList.toggle("hidden", isTutor);
  document.getElementById("tutor-chat-layout").classList.toggle("hidden", !isTutor);
  document.getElementById("feed-helper").textContent = isTutor
    ? "Conversa direta com a equipe da creche sobre o seu pet."
    : "Envie comunicados gerais ou para um pet específico digitando o nome.";
}

function applyAccessibility() {
  document.body.classList.toggle("text-large", state.textLarge);
  document.body.classList.toggle("high-contrast", state.highContrast);
  document.getElementById("btn-text-size")?.setAttribute("aria-pressed", String(state.textLarge));
  document.getElementById("btn-contrast")?.setAttribute("aria-pressed", String(state.highContrast));
}

function populateSelectors() {
  const tutorSelect = document.getElementById("tutor-pet-select");
  const arrivingPetSelect = document.getElementById("arriving-pet");
  const medPetSelect = document.getElementById("med-pet");
  const datalist = document.getElementById("pets-datalist");
  const logFilter = document.getElementById("log-pet-filter");

  const optionsHtml = state.pets
    .map((p) => `<option value="${p.id}">${p.name} (${p.tutor.name})</option>`)
    .join("");

  tutorSelect.innerHTML = optionsHtml;
  tutorSelect.value = getActiveTutorPet().id;

  if (state.profile === "tutor") {
    const pet = getActiveTutorPet();
    arrivingPetSelect.innerHTML = `<option value="${pet.id}">${pet.name}</option>`;
    medPetSelect.innerHTML = `<option value="${pet.id}">${pet.name}</option>`;
  } else {
    arrivingPetSelect.innerHTML = optionsHtml;
    medPetSelect.innerHTML = optionsHtml;
  }

  datalist.innerHTML = state.pets.map((p) => `<option value="${p.name}"></option>`).join("");

  const currentLogFilter = logFilter.value || "todos";
  logFilter.innerHTML =
    `<option value="todos">Todos os pets</option>` +
    state.pets.map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
  logFilter.value = state.pets.some((p) => p.id === currentLogFilter) ? currentLogFilter : "todos";
}

function renderInicio() {
  const cardsEl = document.getElementById("inicio-cards");
  const subtitleEl = document.getElementById("inicio-subtitle");

  if (state.profile === "tutor") {
    const pet = getActiveTutorPet();
    const petMeds = state.medications.filter((m) => m.petId === pet.id);
    subtitleEl.textContent = `Acompanhamento exclusivo de ${pet.name} na creche.`;

    cardsEl.innerHTML = `
      <article class="card">
        <h3>Estado Atual de ${pet.name}</h3>
        <p><strong>Presença:</strong> ${pet.present ? `Presente (desde ${pet.checkin})` : "Fora da creche"}</p>
        <p><strong>Descanso agora:</strong> ${pet.rest} • <strong>Saúde:</strong> ${pet.health}</p>
        <p><strong>Refeições:</strong> Café: ${pet.breakfast} | Almoço: ${pet.lunch}</p>
      </article>
      <article class="card">
        <h3>Segurança e Alimentação</h3>
        <p><strong>Alergias:</strong> ${pet.allergies.length ? pet.allergies.join(", ") : "Nenhuma registrada"}</p>
        <p><strong>Podem buscar:</strong> ${pet.authorizedPickups.join(", ")}</p>
        <button type="button" class="btn-secondary" id="go-meu-pet">Abrir ficha completa</button>
      </article>
      <article class="card">
        <h3>Medicações Agendadas</h3>
        <p>${petMeds.length ? petMeds.map((m) => `${m.name} às ${m.time} (${m.date})`).join("<br/>") : "Sem medicações pendentes."}</p>
      </article>
    `;
    document.getElementById("go-meu-pet")?.addEventListener("click", () => activateTab("meu-pet"));
    return;
  }

  const presentCount = state.pets.filter((p) => p.present).length;
  const allergyCount = state.pets.filter((p) => p.allergies.length > 0).length;
  const pendingArrivals = state.arriving.filter((a) => a.status === "Aguardando confirmação").length;
  subtitleEl.textContent = "Clique em qualquer cartão para filtrar ou abrir a área correspondente.";

  cardsEl.innerHTML = `
    <article class="card card-clickable" data-jump-tab="presenca" data-filter="presentes">
      <h3>Pets Presentes</h3>
      <p><strong>${presentCount} de ${state.pets.length}</strong> pets na creche agora.</p>
      <span class="feed-meta">Clique para ver a lista de presença</span>
    </article>
    <article class="card card-clickable" data-jump-tab="presenca" data-filter="alergia">
      <h3>Alertas de Alergia</h3>
      <p><strong>${allergyCount} pet(s)</strong> com restrição alimentar sinalizada.</p>
      <span class="feed-meta">Clique para filtrar na tabela</span>
    </article>
    <article class="card card-clickable" data-jump-tab="chegando">
      <h3>Chegadas / Saídas Pendentes</h3>
      <p><strong>${pendingArrivals}</strong> sinalização(ões) aguardando confirmação.</p>
      <span class="feed-meta">Clique para confirmar</span>
    </article>
  `;

  cardsEl.querySelectorAll(".card-clickable").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.dataset.filter) {
        document.getElementById("presence-filter").value = card.dataset.filter;
        renderPresenceTable();
      }
      activateTab(card.dataset.jumpTab);
    });
  });
}

function renderRoutineLogs() {
  const monitorList = document.getElementById("routine-log-list");
  const tutorList = document.getElementById("tutor-routine-list");
  const btnToggle = document.getElementById("btn-toggle-logs");
  const filterPetId = document.getElementById("log-pet-filter")?.value || "todos";

  const renderItems = (items, limit = null) => {
    if (!items.length) return "<li>Nenhuma rotina registrada para este filtro.</li>";
    const visible = limit ? items.slice(0, limit) : items;
    return visible
      .map(
        (l) => `
        <li>
          <span class="tag tag-ok">✓ ${l.time}</span>
          <strong>${l.petName}</strong> — Café: ${l.breakfast} | Almoço: ${l.lunch} | Jantar: ${l.dinner} | Saúde: ${l.health} | Agora: ${l.rest}
          <div class="feed-meta">Nota: ${l.notes}</div>
        </li>
      `
      )
      .join("");
  };

  if (monitorList) {
    const filtered = filterPetId === "todos"
      ? state.routineLogs
      : state.routineLogs.filter((l) => l.petId === filterPetId);
    const limit = state.showAllLogs ? null : 5;
    monitorList.innerHTML = renderItems(filtered, limit);
    if (btnToggle) {
      btnToggle.classList.toggle("hidden", filtered.length <= 5);
      btnToggle.textContent = state.showAllLogs ? "Compactar (5)" : `Ver todos (${filtered.length})`;
    }
  }

  if (tutorList) {
    const pet = getActiveTutorPet();
    tutorList.innerHTML = renderItems(state.routineLogs.filter((l) => l.petId === pet.id), 5);
  }
}

function ensureGroupsToolbar(section) {
  let toolbar = document.getElementById("groups-toolbar");
  if (!toolbar) {
    toolbar = document.createElement("div");
    toolbar.id = "groups-toolbar";
    toolbar.className = "batch-bar";
    toolbar.innerHTML = `
      <input type="search" id="group-search-input" placeholder="Buscar pet, raça ou restrição..." aria-label="Buscar na aba de turmas" />
      <select id="group-filter-select" aria-label="Filtrar turma">
        <option value="todas">Todas as turmas</option>
        ${GROUP_OPTIONS.map((g) => `<option value="${g}">${g}</option>`).join("")}
      </select>
      <select id="compatibility-filter-select" aria-label="Filtrar compatibilidade">
        <option value="todos">Todos os perfis</option>
        <option value="restricao">Com supervisão / restrição</option>
        <option value="livre">Sem restrição de convívio</option>
      </select>
    `;
    const grid = document.getElementById("groups-grid");
    section.insertBefore(toolbar, grid);

    document.getElementById("group-search-input").addEventListener("input", (e) => {
      state.groupSearch = e.target.value;
      renderGroups();
    });
    document.getElementById("group-filter-select").addEventListener("change", (e) => {
      state.groupFilter = e.target.value;
      saveState();
      renderGroups();
    });
    document.getElementById("compatibility-filter-select").addEventListener("change", (e) => {
      state.compatibilityFilter = e.target.value;
      saveState();
      renderGroups();
    });
  }

  document.getElementById("group-search-input").value = state.groupSearch;
  document.getElementById("group-filter-select").value = state.groupFilter;
  document.getElementById("compatibility-filter-select").value = state.compatibilityFilter;

  let detailPanel = document.getElementById("group-detail-panel");
  if (!detailPanel) {
    detailPanel = document.createElement("article");
    detailPanel.id = "group-detail-panel";
    detailPanel.className = "card med-panel";
    section.appendChild(detailPanel);
  }
  return detailPanel;
}

function renderGroups() {
  const section = document.getElementById("tab-turmas");
  const grid = document.getElementById("groups-grid");
  if (!section || !grid) return;

  const detailPanel = ensureGroupsToolbar(section);
  const query = state.groupSearch.trim().toLowerCase();

  const matchingPets = state.pets.filter((pet) => {
    if (state.groupFilter !== "todas" && pet.group !== state.groupFilter) return false;
    if (state.compatibilityFilter === "restricao" && !pet.avoidWith.length) return false;
    if (state.compatibilityFilter === "livre" && pet.avoidWith.length > 0) return false;

    if (!query) return true;
    return (
      pet.name.toLowerCase().includes(query) ||
      pet.breed.toLowerCase().includes(query) ||
      pet.group.toLowerCase().includes(query) ||
      pet.compatibleWith.join(" ").toLowerCase().includes(query) ||
      pet.avoidWith.join(" ").toLowerCase().includes(query)
    );
  });

  const groupsToShow = state.groupFilter === "todas" ? GROUP_OPTIONS : [state.groupFilter];

  grid.innerHTML = groupsToShow
    .map((groupName) => {
      const petsInGroup = matchingPets.filter((p) => p.group === groupName);
      const isGroupSelected = state.groupFilter === groupName;
      return `
        <article class="card card-clickable ${isGroupSelected ? "card-selected" : ""}" data-select-group="${groupName}">
          <div class="card-head-row">
            <h3>${groupName}</h3>
            <span class="badge">${petsInGroup.length} pet(s)</span>
          </div>
          ${
            petsInGroup.length
              ? `<ul class="clean-list">
                  ${petsInGroup
                    .map((p) => {
                      const active = p.id === state.selectedGroupPetId;
                      return `
                        <li data-select-pet="${p.id}" style="cursor:pointer;${active ? "background:var(--bg-subtle);border-radius:8px;padding:0.45rem;" : ""}">
                          <div class="pet-identity">
                            <img src="${p.photo}" alt="Foto de ${p.name}" class="pet-avatar" onerror="this.onerror=null;this.src='${getFallbackAvatar(p.name)}';" />
                            <div>
                              <strong>${p.name}</strong> <span class="pet-meta">${p.breed} • ${p.present ? "Presente" : "Ausente"}</span>
                              <div class="feed-meta">Compatível: ${p.compatibleWith.join(", ") || "A avaliar"}</div>
                              <div class="tag-row">
                                ${
                                  p.avoidWith.length
                                    ? p.avoidWith.map((a) => `<span class="tag tag-alert">⚠ ${a}</span>`).join("")
                                    : `<span class="tag tag-ok">Sem restrição</span>`
                                }
                              </div>
                            </div>
                          </div>
                        </li>
                      `;
                    })
                    .join("")}
                </ul>`
              : `<p class="helper-text">Nenhum pet encontrado nesta turma com o filtro atual.</p>`
          }
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-select-group]").forEach((card) => {
    card.addEventListener("click", () => {
      const grp = card.dataset.selectGroup;
      state.groupFilter = state.groupFilter === grp ? "todas" : grp;
      saveState();
      renderGroups();
    });
  });

  grid.querySelectorAll("[data-select-pet]").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      state.selectedGroupPetId = item.dataset.selectPet;
      saveState();
      renderGroups();
    });
  });

  const selectedPet = getSelectedGroupPet();
  const roleLabel = (ROLE_PERMISSIONS[state.profile] || ROLE_PERMISSIONS.monitor).label;

  detailPanel.innerHTML = `
    <div class="card-head-row">
      <div class="pet-identity">
        <img src="${selectedPet.photo}" alt="Foto de ${selectedPet.name}" class="pet-hero-photo" onerror="this.onerror=null;this.src='${getFallbackAvatar(selectedPet.name)}';" />
        <div>
          <h3>Ficha de Convivência: ${selectedPet.name}</h3>
          <p class="pet-meta">${selectedPet.breed} • Tutor: ${selectedPet.tutor.name} (${selectedPet.tutor.phone})</p>
          <p class="pet-meta"><strong>Observação crítica:</strong> ${selectedPet.criticalNotes}</p>
        </div>
      </div>
      <span class="badge">Editável por ${roleLabel}</span>
    </div>

    <div class="cards-grid">
      <div>
        <h4>Turma Atual</h4>
        <div class="inline-form">
          <select id="detail-group-select" aria-label="Alterar turma do pet">
            ${GROUP_OPTIONS.map((g) => `<option value="${g}" ${selectedPet.group === g ? "selected" : ""}>${g}</option>`).join("")}
          </select>
        </div>
        <h4>Compatível com (clique para remover)</h4>
        <div class="tag-row" style="margin-bottom:0.5rem;">
          ${
            selectedPet.compatibleWith.length
              ? selectedPet.compatibleWith
                  .map((c, i) => `<button type="button" class="tag tag-ok" data-remove-compat="${i}" title="Remover">${c} ×</button>`)
                  .join("")
              : `<span class="helper-text">Nenhum registro ainda.</span>`
          }
        </div>
        <form id="add-compat-form" class="inline-form">
          <input type="text" id="compat-input" list="pets-datalist" placeholder="Nome do pet ou perfil compatível..." required />
          <button type="submit" class="btn-secondary">Adicionar compatível</button>
        </form>
      </div>

      <div>
        <h4>Supervisão / Evitar contato (clique para remover)</h4>
        <div class="tag-row" style="margin-bottom:0.5rem;">
          ${
            selectedPet.avoidWith.length
              ? selectedPet.avoidWith
                  .map((a, i) => `<button type="button" class="tag tag-alert" data-remove-avoid="${i}" title="Remover">${a} ×</button>`)
                  .join("")
              : `<span class="helper-text">Sem restrições de contato.</span>`
          }
        </div>
        <form id="add-avoid-form" class="inline-form">
          <input type="text" id="avoid-input" placeholder="Ex.: Cães reativos, após o almoço..." required />
          <button type="submit" class="btn-primary">Adicionar alerta</button>
        </form>
      </div>
    </div>
  `;

  document.getElementById("detail-group-select")?.addEventListener("change", (e) => {
    selectedPet.group = e.target.value;
    saveState();
    renderAll();
  });

  detailPanel.querySelectorAll("[data-remove-compat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPet.compatibleWith.splice(Number(btn.dataset.removeCompat), 1);
      saveState();
      renderGroups();
    });
  });

  detailPanel.querySelectorAll("[data-remove-avoid]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPet.avoidWith.splice(Number(btn.dataset.removeAvoid), 1);
      saveState();
      renderGroups();
    });
  });

  document.getElementById("add-compat-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("compat-input").value.trim();
    if (!val) return;
    selectedPet.compatibleWith.push(val);
    saveState();
    renderGroups();
  });

  document.getElementById("add-avoid-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("avoid-input").value.trim();
    if (!val) return;
    selectedPet.avoidWith.push(val);
    saveState();
    renderGroups();
  });
}

function renderMedications() {
  const listEl = document.getElementById("medication-list");
  const isTutor = state.profile === "tutor";
  const activePetId = getActiveTutorPet().id;

  const items = isTutor
    ? state.medications.filter((m) => m.petId === activePetId)
    : state.medications;

  if (!items.length) {
    listEl.innerHTML = "<li>Nenhuma medicação registrada.</li>";
    return;
  }

  listEl.innerHTML = items
    .map(
      (m) => `
      <li>
        <span class="tag tag-med">💊 ${m.date} • ${m.time}</span>
        <strong>${m.petName}:</strong> ${m.name}
        ${m.notes ? `<span class="feed-meta"> — ${m.notes}</span>` : ""}
      </li>
    `
    )
    .join("");
}

function renderPresenceTable() {
  const tbody = document.getElementById("presence-tbody");
  const filtered = getFilteredPets();

  const mealOptions = [
    "Pendente",
    "Comeu tudo",
    "Comeu metade",
    "Comeu pouco",
    "Recusou (tentar mais tarde)",
    "Não se aplica"
  ];
  const healthOptions = ["Normal", "Atenção", "Medicado"];
  const restOptions = ["Ativo", "Relaxado", "Dormindo"];

  tbody.innerHTML = "";

  filtered.forEach((pet) => {
    const hasMed = state.medications.some((m) => m.petId === pet.id);
    const tr = document.createElement("tr");

    const tdPet = document.createElement("td");
    tdPet.className = "sticky-col";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = selectedPetIds.has(pet.id);
    checkbox.setAttribute("aria-label", `Selecionar ${pet.name}`);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) selectedPetIds.add(pet.id);
      else selectedPetIds.delete(pet.id);
      updateSelectedBadge();
    });

    const wrapper = document.createElement("div");
    wrapper.className = "pet-identity";
    wrapper.appendChild(checkbox);
    wrapper.insertAdjacentHTML(
      "beforeend",
      `
      <img src="${pet.photo}" alt="Foto de ${pet.name}" class="pet-avatar" onerror="this.onerror=null;this.src='${getFallbackAvatar(pet.name)}';" />
      <div>
        <strong>${pet.name}</strong> <span class="pet-meta">${pet.breed}</span>
        <div class="tutor-mini">
          <img src="${pet.tutor.photo}" alt="Foto do tutor ${pet.tutor.name}" class="tutor-avatar" onerror="this.onerror=null;this.src='${getFallbackAvatar(pet.tutor.name)}';" />
          <span class="pet-meta">${pet.tutor.name} • ${pet.tutor.phone}</span>
        </div>
        <div class="tag-row">
          ${pet.allergies.length ? `<span class="tag tag-alert">⚠ Alergia: ${pet.allergies.join(", ")}</span>` : ""}
          ${hasMed ? `<span class="tag tag-med">💊 Medicação fixa</span>` : ""}
        </div>
      </div>
    `
    );
    tdPet.appendChild(wrapper);
    tr.appendChild(tdPet);

    const tdGroup = document.createElement("td");
    tdGroup.textContent = pet.group;
    tr.appendChild(tdGroup);

    const tdCheckin = document.createElement("td");
    tdCheckin.textContent = pet.checkin;
    tr.appendChild(tdCheckin);

    const tdPresent = document.createElement("td");
    const btnPresent = document.createElement("button");
    btnPresent.type = "button";
    btnPresent.className = `mini-btn ${pet.present ? "active-state" : ""}`;
    btnPresent.textContent = pet.present ? "Presente" : "Ausente";
    btnPresent.addEventListener("click", () => {
      pet.present = !pet.present;
      if (pet.present && pet.checkin === "--:--") pet.checkin = nowTime();
      saveState();
      renderPresenceTable();
      renderInicio();
    });
    tdPresent.appendChild(btnPresent);
    tr.appendChild(tdPresent);

    ["breakfast", "lunch", "dinner"].forEach((key) => {
      const td = document.createElement("td");
      const sel = document.createElement("select");
      mealOptions.forEach((opt) => {
        const o = document.createElement("option");
        o.value = opt;
        o.textContent = opt;
        o.selected = pet[key] === opt;
        sel.appendChild(o);
      });
      sel.addEventListener("change", (e) => {
        pet[key] = e.target.value;
        saveState();
      });
      td.appendChild(sel);
      tr.appendChild(td);
    });

    const tdHealth = document.createElement("td");
    const healthSel = document.createElement("select");
    healthOptions.forEach((opt) => {
      const o = document.createElement("option");
      o.value = opt;
      o.textContent = opt;
      o.selected = pet.health === opt;
      healthSel.appendChild(o);
    });
    healthSel.addEventListener("change", (e) => {
      pet.health = e.target.value;
      saveState();
      renderInicio();
    });
    tdHealth.appendChild(healthSel);
    tr.appendChild(tdHealth);

    const tdRest = document.createElement("td");
    const restSel = document.createElement("select");
    restOptions.forEach((opt) => {
      const o = document.createElement("option");
      o.value = opt;
      o.textContent = opt;
      o.selected = pet.rest === opt;
      restSel.appendChild(o);
    });
    restSel.addEventListener("change", (e) => {
      pet.rest = e.target.value;
      saveState();
    });
    tdRest.appendChild(restSel);
    tr.appendChild(tdRest);

    const tdNotes = document.createElement("td");
    const input = document.createElement("input");
    input.type = "text";
    input.value = pet.notes || "";
    input.placeholder = "Nota rápida do momento...";
    input.addEventListener("change", (e) => {
      pet.notes = e.target.value;
      saveState();
    });
    tdNotes.appendChild(input);
    tr.appendChild(tdNotes);

    const tdAction = document.createElement("td");
    const btnSave = document.createElement("button");
    btnSave.type = "button";
    btnSave.className = "btn-primary";
    btnSave.textContent = "Registrar rotina";
    btnSave.addEventListener("click", () => {
      const t = nowTime();
      registerPetRoutine(pet, t);
      saveState();
      showToast(`Rotina de ${pet.name} registrada às ${t}!`);
      renderRoutineLogs();
      renderInicio();
      renderGestao();
    });
    tdAction.appendChild(btnSave);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });

  updateSelectedBadge();
}

function ensurePetRegistrationCard() {
  const gestaoSection = document.getElementById("tab-gestao");
  if (!gestaoSection) return;

  let card = document.getElementById("gestao-new-pet-card");
  if (card) return;

  card = document.createElement("article");
  card.id = "gestao-new-pet-card";
  card.className = "card med-panel";
  card.innerHTML = `
    <div class="card-head-row">
      <h3>Cadastro Rápido de Novo Pet e Família</h3>
      <span class="helper-text">O pet cadastrado já aparece em Presença, Turmas, Chegando e Financeiro</span>
    </div>
    <form id="new-pet-form" class="inline-form">
      <input type="text" id="np-name" placeholder="Nome do pet" required />
      <input type="text" id="np-breed" placeholder="Raça (ex.: SRD, Poodle)" required />
      <input type="text" id="np-age" placeholder="Idade (ex.: 2 anos)" required />
      <select id="np-group" aria-label="Turma do pet">
        ${GROUP_OPTIONS.map((g) => `<option value="${g}">${g}</option>`).join("")}
      </select>
      <input type="text" id="np-tutor" placeholder="Nome do tutor" required />
      <input type="text" id="np-phone" placeholder="Telefone do tutor" required />
      <input type="text" id="np-plan" placeholder="Plano (ex.: Creche 3x)" required />
      <input type="text" id="np-fee" placeholder="Mensalidade (ex.: R$ 490,00)" required />
      <input type="text" id="np-due" placeholder="Vencimento (ex.: Dia 10)" required />
      <input type="text" id="np-allergies" placeholder="Alergias (separadas por vírgula)" />
      <select id="np-billing" aria-label="Situação inicial da mensalidade">
        <option value="Em dia">Em dia</option>
        <option value="Pendente">Pendente</option>
      </select>
      <button type="submit" class="btn-primary">Cadastrar pet</button>
    </form>
  `;

  gestaoSection.appendChild(card);

  document.getElementById("new-pet-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("np-name").value.trim();
    const tutorName = document.getElementById("np-tutor").value.trim();
    if (!name || !tutorName) return;

    const allergiesRaw = document.getElementById("np-allergies").value.trim();
    const newId = `pet-${Date.now()}`;

    state.pets.push({
      id: newId,
      name,
      breed: document.getElementById("np-breed").value.trim(),
      age: document.getElementById("np-age").value.trim(),
      group: document.getElementById("np-group").value,
      compatibleWith: [],
      avoidWith: [],
      photo: getFallbackAvatar(name),
      tutor: {
        name: tutorName,
        phone: document.getElementById("np-phone").value.trim(),
        photo: "assets/logopet.png"
      },
      billingStatus: document.getElementById("np-billing").value,
      planName: document.getElementById("np-plan").value.trim(),
      monthlyFee: document.getElementById("np-fee").value.trim(),
      dueDay: document.getElementById("np-due").value.trim(),
      authorizedPickups: [tutorName],
      blockedPickups: ["Terceiros sem autorização prévia"],
      allowedFood: "Ração padrão da família",
      allergies: allergiesRaw ? allergiesRaw.split(",").map((s) => s.trim()).filter(Boolean) : [],
      criticalNotes: "Sem observações críticas registradas.",
      vaccines: [],
      checkin: "--:--",
      present: false,
      breakfast: "Pendente",
      lunch: "Pendente",
      dinner: "Pendente",
      health: "Normal",
      rest: "Relaxado",
      notes: "Recém-cadastrado."
    });

    state.selectedGroupPetId = newId;
    saveState();
    e.target.reset();
    renderAll();
    showToast(`${name} cadastrado com sucesso!`);
  });
}

function renderGestao() {
  const cardsEl = document.getElementById("gestao-cards");
  const titleEl = document.getElementById("gestao-detail-title");
  const subEl = document.getElementById("gestao-detail-subtitle");
  const bodyEl = document.getElementById("gestao-detail-body");
  if (!cardsEl) return;

  ensurePetRegistrationCard();

  const emDia = state.pets.filter((p) => p.billingStatus === "Em dia");
  const pendentes = state.pets.filter((p) => p.billingStatus === "Pendente");
  const allVaccines = state.pets.flatMap((p) =>
    p.vaccines.map((v, idx) => ({ petId: p.id, petName: p.name, tutorName: p.tutor.name, idx, ...v }))
  );
  const vacEmDia = allVaccines.filter((v) => v.status === "Em dia").length;
  const vacPendentes = allVaccines.length - vacEmDia;

  const cardDefs = [
    { key: "em-dia", title: "Famílias em Dia", value: emDia.length, meta: "Clique para ver quem está pago" },
    { key: "pendentes", title: "Famílias Pendentes", value: pendentes.length, meta: "Clique para ver cobranças" },
    { key: "pacotes", title: "Pacotes Ativos", value: state.pets.length, meta: "Clique para ver planos" },
    { key: "vacinas", title: "Vacinas", value: `${vacEmDia}/${allVaccines.length}`, meta: `${vacPendentes} pendente(s) / a vencer` },
    { key: "rotinas", title: "Rotinas de Hoje", value: state.routineLogs.length, meta: "Clique para ver quem comeu" }
  ];

  cardsEl.innerHTML = cardDefs
    .map(
      (c) => `
      <article class="card card-clickable ${state.gestaoView === c.key ? "card-selected" : ""}" data-gestao-view="${c.key}">
        <h3>${c.title}</h3>
        <div class="kpi-number">${c.value}</div>
        <span class="feed-meta">${c.meta}</span>
      </article>
    `
    )
    .join("");

  cardsEl.querySelectorAll("[data-gestao-view]").forEach((card) => {
    card.addEventListener("click", () => {
      state.gestaoView = card.dataset.gestaoView;
      saveState();
      renderGestao();
    });
  });

  if (state.gestaoView === "em-dia") {
    titleEl.textContent = "Famílias com Mensalidade em Dia";
    subEl.textContent = `${emDia.length} família(s) sem pendências.`;
    bodyEl.innerHTML = emDia.length
      ? `<ul class="clean-list">${emDia
          .map(
            (p) => `
            <li style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
              <span><span class="tag tag-ok">Em dia</span> <strong>${p.tutor.name}</strong> (pet: ${p.name}) — ${p.planName} • ${p.monthlyFee} • Venc.: ${p.dueDay}</span>
              <button type="button" class="mini-btn" data-toggle-billing="${p.id}">Marcar pendente</button>
            </li>`
          )
          .join("")}</ul>`
      : "<p>Nenhuma família marcada como em dia.</p>";
  } else if (state.gestaoView === "pendentes") {
    titleEl.textContent = "Famílias Pendentes no Mês";
    subEl.textContent = `${pendentes.length} família(s) aguardando pagamento.`;
    bodyEl.innerHTML = pendentes.length
      ? `<ul class="clean-list">${pendentes
          .map(
            (p) => `
            <li style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
              <span><span class="tag tag-danger">Pendente</span> <strong>${p.tutor.name}</strong> (pet: ${p.name}) — ${p.monthlyFee} • Venc.: ${p.dueDay} • Tel: ${p.tutor.phone}</span>
              <button type="button" class="btn-primary" data-toggle-billing="${p.id}">Marcar como pago</button>
            </li>`
          )
          .join("")}</ul>`
      : "<p>Nenhuma família pendente no momento.</p>";
  } else if (state.gestaoView === "pacotes") {
    titleEl.textContent = "Pacotes Ativos de Creche";
    subEl.textContent = `${state.pets.length} plano(s) ativo(s).`;
    bodyEl.innerHTML = `<ul class="clean-list">${state.pets
      .map(
        (p) => `<li><strong>${p.name}</strong> (${p.tutor.name}) — <span class="badge">${p.planName}</span> • ${p.group}</li>`
      )
      .join("")}</ul>`;
  } else if (state.gestaoView === "vacinas") {
    titleEl.textContent = "Controle de Vacinas e Prevenção";
    subEl.textContent = `${vacEmDia} em dia • ${vacPendentes} a vencer ou atrasada(s).`;
    bodyEl.innerHTML = `
      <form id="gestao-vaccine-form" class="inline-form">
        <select id="gv-pet" aria-label="Pet da vacina">
          ${state.pets.map((p) => `<option value="${p.id}">${p.name}</option>`).join("")}
        </select>
        <input type="text" id="gv-name" placeholder="Vacina (ex.: Gripe, V10)" required />
        <input type="date" id="gv-date" required />
        <select id="gv-status">
          <option value="Em dia">Em dia</option>
          <option value="A vencer">A vencer</option>
          <option value="Atrasada">Atrasada</option>
        </select>
        <button type="submit" class="btn-primary">Registrar vacina</button>
      </form>
      <ul class="clean-list">
        ${
          allVaccines.length
            ? allVaccines
                .map((v) => {
                  const cls = v.status === "Em dia" ? "tag-ok" : v.status === "A vencer" ? "tag-alert" : "tag-danger";
                  return `
                    <li style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
                      <span><span class="tag ${cls}">${v.status}</span> <strong>${v.petName}</strong> (${v.tutorName}) — ${v.name} • Data: ${v.date}</span>
                      ${
                        v.status !== "Em dia"
                          ? `<button type="button" class="mini-btn" data-mark-vac-ok="${v.petId}|${v.idx}">Marcar Em dia</button>`
                          : ""
                      }
                    </li>`;
                })
                .join("")
            : "<li>Nenhuma vacina registrada ainda.</li>"
        }
      </ul>
    `;

    document.getElementById("gestao-vaccine-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const petId = document.getElementById("gv-pet").value;
      const pet = state.pets.find((p) => p.id === petId);
      if (!pet) return;
      pet.vaccines.unshift({
        name: document.getElementById("gv-name").value.trim(),
        date: document.getElementById("gv-date").value,
        status: document.getElementById("gv-status").value
      });
      saveState();
      renderGestao();
      renderTutorPetProfile();
    });

    bodyEl.querySelectorAll("[data-mark-vac-ok]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [petId, idx] = btn.dataset.markVacOk.split("|");
        const pet = state.pets.find((p) => p.id === petId);
        if (pet && pet.vaccines[Number(idx)]) {
          pet.vaccines[Number(idx)].status = "Em dia";
          saveState();
          renderGestao();
          renderTutorPetProfile();
        }
      });
    });
  } else if (state.gestaoView === "rotinas") {
    titleEl.textContent = "Resumo das Rotinas Registradas Hoje";
    subEl.textContent = `${state.routineLogs.length} registro(s) enviados pela equipe.`;
    bodyEl.innerHTML = state.routineLogs.length
      ? `<ul class="clean-list">${state.routineLogs
          .map(
            (l) => `<li><span class="tag tag-ok">✓ ${l.time}</span> <strong>${l.petName}</strong> — Café: ${l.breakfast} | Almoço: ${l.lunch} | Jantar: ${l.dinner} | Saúde: ${l.health} | Agora: ${l.rest}</li>`
          )
          .join("")}</ul>`
      : "<p>Nenhuma rotina registrada hoje ainda.</p>";
  }

  bodyEl.querySelectorAll("[data-toggle-billing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pet = state.pets.find((p) => p.id === btn.dataset.toggleBilling);
      if (!pet) return;
      pet.billingStatus = pet.billingStatus === "Em dia" ? "Pendente" : "Em dia";
      saveState();
      renderGestao();
    });
  });
}

function renderTutorPetProfile() {
  const container = document.getElementById("pet-profile-content");
  if (!container) return;
  const pet = getActiveTutorPet();

  container.innerHTML = `
    <article class="card">
      <div class="pet-identity">
        <img src="${pet.photo}" alt="Foto de ${pet.name}" class="pet-hero-photo" onerror="this.onerror=null;this.src='${getFallbackAvatar(pet.name)}';" />
        <div>
          <h3>${pet.name}</h3>
          <p class="pet-meta">${pet.breed} • ${pet.age} • ${pet.group}</p>
          <p class="pet-meta"><strong>Pontos críticos:</strong> ${pet.criticalNotes}</p>
        </div>
      </div>
    </article>

    <article class="card">
      <h3>Tutor e Autorização de Retirada</h3>
      <div class="tutor-mini" style="margin-bottom: 0.5rem;">
        <img src="${pet.tutor.photo}" alt="Foto do tutor" class="tutor-avatar" onerror="this.onerror=null;this.src='${getFallbackAvatar(pet.tutor.name)}';" />
        <div><strong>${pet.tutor.name}</strong><br/><span class="pet-meta">${pet.tutor.phone}</span></div>
      </div>
      <p><strong>Podem buscar:</strong> ${pet.authorizedPickups.join(", ")}</p>
      <p><span class="tag tag-danger">Bloqueado / Atenção:</span> ${pet.blockedPickups.join(", ")}</p>
    </article>

    <article class="card">
      <h3>Alimentação e Vacinas</h3>
      <p><strong>Pode comer:</strong> ${pet.allowedFood}</p>
      <p><strong>Alergias / Não pode:</strong> ${pet.allergies.length ? pet.allergies.join(", ") : "Nenhuma"}</p>
      <ul class="clean-list">
        ${pet.vaccines.map((v) => `<li><strong>${v.name}:</strong> ${v.date} — <span class="badge">${v.status}</span></li>`).join("")}
      </ul>
    </article>
  `;

  document.getElementById("safe-authorized").value = pet.authorizedPickups.join(", ");
  document.getElementById("safe-blocked").value = pet.blockedPickups.join(", ");
  document.getElementById("safe-allowed-food").value = pet.allowedFood;
  document.getElementById("safe-allergies").value = pet.allergies.join(", ");
  document.getElementById("safe-critical").value = pet.criticalNotes;
}

function renderArrivingList() {
  const listEl = document.getElementById("arriving-list");
  const isTutor = state.profile === "tutor";
  const activePetId = getActiveTutorPet().id;

  const items = isTutor
    ? state.arriving.filter((a) => a.petId === activePetId)
    : state.arriving;

  if (!items.length) {
    listEl.innerHTML = "<li>Nenhuma sinalização no momento.</li>";
    return;
  }

  listEl.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.pet}</strong> • ${item.action} (por ${item.person})<br />
      <span class="feed-meta">${item.eta} — ${item.time} • <strong>${item.status}</strong></span>
    `;

    if (!isTutor && item.status === "Aguardando confirmação") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-primary";
      btn.style.marginTop = "0.45rem";
      btn.textContent = item.action === "Entregar" ? "Confirmar recebimento" : "Confirmar entrega";
      btn.addEventListener("click", () => {
        item.status = item.action === "Entregar" ? "Recebido pela equipe" : "Entregue ao responsável";
        const pet = state.pets.find((p) => p.id === item.petId);
        if (pet) {
          if (item.action === "Entregar") {
            pet.present = true;
            pet.checkin = nowTime();
          } else {
            pet.present = false;
          }
        }
        saveState();
        renderAll();
      });
      li.appendChild(btn);
    }

    listEl.appendChild(li);
  });
}

function renderFeedList() {
  const listEl = document.getElementById("feed-list");
  if (!state.feed.length) {
    listEl.innerHTML = "<p>Nenhum comunicado publicado.</p>";
    return;
  }

  listEl.innerHTML = state.feed
    .map(
      (post) => `
      <div class="feed-item">
        <strong>${post.title}</strong>
        <div class="feed-meta">Para: ${post.target}${post.petName ? ` (${post.petName})` : ""} • ${post.date}</div>
        <p style="margin: 0.3rem 0 0;">${post.message}</p>
      </div>
    `
    )
    .join("");
}

function renderTutorChat() {
  const box = document.getElementById("tutor-chat-messages");
  box.innerHTML = state.tutorChat
    .map(
      (m) => `
      <div class="chat-msg ${m.sender}">
        <strong>${m.author}</strong>
        <p style="margin: 0.2rem 0;">${m.text}</p>
        <span class="feed-meta">${m.time}</span>
      </div>
    `
    )
    .join("");
  box.scrollTop = box.scrollHeight;
}

function renderAll() {
  applyAccessibility();
  populateSelectors();
  applyProfileVisibility();
  renderInicio();
  renderRoutineLogs();
  renderGroups();
  renderMedications();
  renderPresenceTable();
  renderGestao();
  renderTutorPetProfile();
  renderArrivingList();
  renderFeedList();
  renderTutorChat();
}

// Eventos
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => activateTab(btn.dataset.tab));
});

document.getElementById("btn-text-size")?.addEventListener("click", () => {
  state.textLarge = !state.textLarge;
  saveState();
  applyAccessibility();
});

document.getElementById("btn-contrast")?.addEventListener("click", () => {
  state.highContrast = !state.highContrast;
  saveState();
  applyAccessibility();
});

document.getElementById("profile-select")?.addEventListener("change", (e) => {
  state.profile = e.target.value;
  saveState();
  renderAll();
});

document.getElementById("tutor-pet-select")?.addEventListener("change", (e) => {
  state.tutorPetId = e.target.value;
  saveState();
  renderAll();
});

document.getElementById("presence-search")?.addEventListener("input", renderPresenceTable);
document.getElementById("presence-filter")?.addEventListener("change", renderPresenceTable);

document.getElementById("select-all-pets")?.addEventListener("change", (e) => {
  const filtered = getFilteredPets();
  if (e.target.checked) filtered.forEach((p) => selectedPetIds.add(p.id));
  else filtered.forEach((p) => selectedPetIds.delete(p.id));
  renderPresenceTable();
});

function withSelectedPets(fn, emptyMsg) {
  const targets = state.pets.filter((p) => selectedPetIds.has(p.id));
  if (!targets.length) {
    showToast(emptyMsg || "Selecione pelo menos um pet na tabela primeiro.");
    return;
  }
  fn(targets);
  saveState();
  renderPresenceTable();
  renderInicio();
}

document.getElementById("batch-present")?.addEventListener("click", () => {
  const t = nowTime();
  withSelectedPets((targets) => {
    targets.forEach((p) => {
      p.present = true;
      if (p.checkin === "--:--") p.checkin = t;
    });
    showToast(`${targets.length} pet(s) marcado(s) como presente.`);
  });
});

document.getElementById("batch-breakfast")?.addEventListener("click", () => {
  withSelectedPets((targets) => {
    targets.forEach((p) => {
      p.breakfast = "Comeu tudo";
    });
    showToast(`Café atualizado para "Comeu tudo" em ${targets.length} pet(s).`);
  });
});

document.getElementById("batch-health")?.addEventListener("click", () => {
  withSelectedPets((targets) => {
    targets.forEach((p) => {
      p.health = "Normal";
    });
    showToast(`Saúde atualizada para "Normal" em ${targets.length} pet(s).`);
  });
});

document.getElementById("batch-rest")?.addEventListener("click", () => {
  withSelectedPets((targets) => {
    targets.forEach((p) => {
      p.rest = "Relaxado";
    });
    showToast(`Descanso atualizado para "Relaxado" em ${targets.length} pet(s).`);
  });
});

document.getElementById("batch-register")?.addEventListener("click", () => {
  const targets = state.pets.filter((p) => selectedPetIds.has(p.id));
  if (!targets.length) {
    showToast("Marque os checkboxes dos pets que deseja registrar.");
    return;
  }
  const t = nowTime();
  targets.forEach((p) => registerPetRoutine(p, t));
  saveState();
  showToast(`Rotina de ${targets.length} pet(s) registrada às ${t}!`);
  renderRoutineLogs();
  renderInicio();
  renderGestao();
});

document.getElementById("log-pet-filter")?.addEventListener("change", renderRoutineLogs);
document.getElementById("btn-toggle-logs")?.addEventListener("click", () => {
  state.showAllLogs = !state.showAllLogs;
  saveState();
  renderRoutineLogs();
});

document.getElementById("btn-reset-day")?.addEventListener("click", () => {
  const keep = {
    profile: state.profile,
    tutorPetId: state.tutorPetId,
    textLarge: state.textLarge,
    highContrast: state.highContrast
  };
  state = { ...structuredClone(defaultState), ...keep };
  selectedPetIds.clear();
  saveState();
  renderAll();
});

document.getElementById("medication-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const petId = document.getElementById("med-pet").value;
  const pet = state.pets.find((p) => p.id === petId);
  const name = document.getElementById("med-name").value.trim();
  const date = document.getElementById("med-date").value;
  const time = document.getElementById("med-time").value;
  const notes = document.getElementById("med-notes").value.trim();
  if (!pet || !name || !date || !time) return;

  state.medications.unshift({
    id: `med-${Date.now()}`,
    petId,
    petName: pet.name,
    name,
    date,
    time,
    notes
  });
  saveState();
  e.target.reset();
  renderAll();
});

document.getElementById("vaccine-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const pet = getActiveTutorPet();
  pet.vaccines.unshift({
    name: document.getElementById("vac-name").value.trim(),
    date: document.getElementById("vac-date").value,
    status: document.getElementById("vac-status").value
  });
  saveState();
  e.target.reset();
  renderAll();
});

document.getElementById("safety-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const pet = getActiveTutorPet();
  pet.authorizedPickups = document.getElementById("safe-authorized").value.split(",").map((s) => s.trim()).filter(Boolean);
  pet.blockedPickups = document.getElementById("safe-blocked").value.split(",").map((s) => s.trim()).filter(Boolean);
  pet.allowedFood = document.getElementById("safe-allowed-food").value.trim();
  pet.allergies = document.getElementById("safe-allergies").value.split(",").map((s) => s.trim()).filter(Boolean);
  pet.criticalNotes = document.getElementById("safe-critical").value.trim();
  saveState();
  renderAll();
});

document.getElementById("arriving-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const petId = document.getElementById("arriving-pet").value;
  const pet = state.pets.find((p) => p.id === petId);
  const action = document.getElementById("arriving-action").value;
  const person = document.getElementById("arriving-pickup-person").value.trim();
  const eta = document.getElementById("arriving-eta").value.trim();
  if (!pet || !person || !eta) return;

  state.arriving.unshift({
    id: `arr-${Date.now()}`,
    petId,
    pet: pet.name,
    action,
    person,
    eta,
    time: "Agora",
    status: "Aguardando confirmação"
  });
  saveState();
  e.target.reset();
  renderAll();
});

document.getElementById("feed-target")?.addEventListener("change", (e) => {
  document.getElementById("feed-pet-box").classList.toggle("hidden", e.target.value !== "Pet específico");
});

document.getElementById("feed-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const target = document.getElementById("feed-target").value;
  const petName = target === "Pet específico" ? document.getElementById("feed-pet-input").value.trim() : "";
  state.feed.unshift({
    id: `feed-${Date.now()}`,
    title: document.getElementById("feed-title").value.trim(),
    target,
    petName,
    message: document.getElementById("feed-message").value.trim(),
    date: "Agora"
  });
  saveState();
  e.target.reset();
  document.getElementById("feed-pet-box").classList.add("hidden");
  renderFeedList();
});

document.getElementById("tutor-chat-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("tutor-chat-input");
  const text = input.value.trim();
  if (!text) return;
  const pet = getActiveTutorPet();
  state.tutorChat.push({
    id: `chat-${Date.now()}`,
    sender: "tutor",
    author: pet.tutor.name,
    text,
    time: nowTime()
  });
  saveState();
  input.value = "";
  renderTutorChat();
});

renderAll();
