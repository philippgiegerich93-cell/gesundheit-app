


const appData = window.APP_DATA || {};
const plan = appData.plan || [];
const shopping = appData.shopping || [];
const infoSections = appData.infoSections || [];
const participantOptions = appData.participantOptions || [
  { value: "together", label: "Gemeinsam" },
  { value: "er", label: "Er" },
  { value: "sie", label: "Sie" },
  { value: "separate", label: "Getrennt" }
];

function eachNode(nodes, callback) {
  for (let index = 0; index < nodes.length; index += 1) {
    callback(nodes[index], index);
  }
}

function objectEntries(source) {
  return Object.keys(source).map((key) => [key, source[key]]);
}

function findPlanIndex(date) {
  for (let index = 0; index < plan.length; index += 1) {
    if (plan[index].date === date) return index;
  }
  return 0;
}

let selectedDay = Math.min(
  Math.max(findPlanIndex("2026-05-17"), 0),
  plan.length - 1
);

const views = document.querySelectorAll(".view");
const navButtons = document.querySelectorAll(".nav-button");
const todayTitle = document.querySelector("#today-title");
const todayCard = document.querySelector("#today-card");
const weekList = document.querySelector("#week-list");
const shoppingList = document.querySelector("#shopping-list");
const wishInput = document.querySelector("#wish-input");
const resultCard = document.querySelector("#suggest-result");
const infoGrid = document.querySelector("#info-grid");
const proposalList = document.querySelector("#proposal-list");
const memoryStorage = {};
let currentSuggestion = null;

function readStorageObject(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    return memoryStorage[key] || {};
  }
}

function writeStorageObject(key, value) {
  memoryStorage[key] = value;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Konnte ${key} nicht lokal speichern.`, error);
  }
}

function removeStorageObject(key) {
  delete memoryStorage[key];
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.warn(`Konnte ${key} nicht aus lokalem Speicher löschen.`, error);
  }
}

function getOwnerLabel(value) {
  for (let index = 0; index < participantOptions.length; index += 1) {
    if (participantOptions[index].value === value) return participantOptions[index].label;
  }
  return "Gemeinsam";
}

function switchView(viewName) {
  eachNode(views, (view) => view.classList.toggle("active", view.id === `view-${viewName}`));
  eachNode(navButtons, (button) => button.classList.toggle("active", button.dataset.view === viewName));
}

function getMealKey(dayIndex, mealKey) {
  return `${plan[dayIndex].date}:${mealKey}`;
}

function getMealOwners() {
  return readStorageObject("mealOwners");
}

function setMealOwners(state) {
  writeStorageObject("mealOwners", state);
}

function getMealOwner(dayIndex, mealKey) {
  const owners = getMealOwners();
  const fallback = plan[dayIndex].meals[mealKey].defaultFor;
  return owners[getMealKey(dayIndex, mealKey)] || fallback;
}

function renderOwnerButtons(dayIndex, mealKey) {
  const active = getMealOwner(dayIndex, mealKey);
  return `
    <div class="owner-toggle" aria-label="Mahlzeit gilt für">
      ${participantOptions.map((option) => `
        <button
          type="button"
          class="${option.value === active ? "active" : ""}"
          data-owner-day="${dayIndex}"
          data-owner-meal="${mealKey}"
          data-owner-value="${option.value}"
        >${option.label}</button>
      `).join("")}
    </div>
  `;
}

function bindOwnerButtons() {
  eachNode(document.querySelectorAll("[data-owner-value]"), (button) => {
    button.addEventListener("click", () => {
      const owners = getMealOwners();
      const dayIndex = Number(button.dataset.ownerDay);
      const mealKey = button.dataset.ownerMeal;
      owners[getMealKey(dayIndex, mealKey)] = button.dataset.ownerValue;
      setMealOwners(owners);
      renderToday();
      renderWeek();
    });
  });
}

function renderToday() {
  const day = plan[selectedDay];
  if (!day) {
    todayCard.innerHTML = `<p class="muted">Für diesen Tag liegen noch keine Daten vor.</p>`;
    return;
  }
  todayTitle.textContent = day.label;
  const mealEntries = objectEntries(day.meals);
  let mealHtml = "";
  for (let index = 0; index < mealEntries.length; index += 1) {
    const mealKey = mealEntries[index][0];
    const meal = mealEntries[index][1];
    mealHtml += `
      <section class="meal-box">
        <h3>${meal.label}</h3>
        <p>${meal.text}</p>
        <p class="owner-line">Gilt für: <strong>${getOwnerLabel(getMealOwner(selectedDay, mealKey))}</strong></p>
      </section>
    `;
  }
  todayCard.innerHTML = `
    <div class="day-meta">
      <span class="tag">${day.type}</span>
      <span class="tag gold">${day.place}</span>
      <span class="tag">${day.status}</span>
    </div>
    <div class="meal-grid">
      ${mealHtml}
    </div>
    <div class="note-strip">
      <div class="note-box">
        <strong>Prep</strong>
        <span>${day.prep}</span>
      </div>
      <div class="note-box">
        <strong>Gesundheitsanker</strong>
        <span>${day.health}</span>
      </div>
    </div>
  `;
  renderMealControls();
}

function renderMealControls() {
  const controls = document.createElement("div");
  controls.className = "meal-control-panel";
  controls.innerHTML = `
    <h3>Mahlzeiten zuordnen</h3>
    ${objectEntries(plan[selectedDay].meals).map(([mealKey, meal]) => `
      <div class="meal-control-row">
        <strong>${meal.label}</strong>
        ${renderOwnerButtons(selectedDay, mealKey)}
      </div>
    `).join("")}
  `;
  todayCard.appendChild(controls);
  bindOwnerButtons();
}

function renderWeek() {
  weekList.innerHTML = plan.map((day, index) => `
    <article class="day-card">
      <header>
        <div>
          <h3>${day.label}</h3>
          <p>${day.place}</p>
        </div>
        <button class="text-button" type="button" data-day="${index}">Öffnen</button>
      </header>
      <div class="day-meta">
        <span class="tag">${day.type}</span>
        <span class="tag">${day.status}</span>
      </div>
      <div class="mini-meals">
        ${objectEntries(day.meals).map(([mealKey, meal]) => `
          <div>
            <strong>${meal.label}:</strong> ${meal.text}
            <span class="owner-chip">${getOwnerLabel(getMealOwner(index, mealKey))}</span>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");

  eachNode(document.querySelectorAll("[data-day]"), (button) => {
    button.addEventListener("click", () => {
      selectedDay = Number(button.dataset.day);
      renderToday();
      switchView("today");
    });
  });
}

function getShoppingState() {
  return readStorageObject("shoppingState");
}

function setShoppingState(state) {
  writeStorageObject("shoppingState", state);
}

function renderShopping() {
  const state = getShoppingState();
  const groups = shopping.reduce((acc, entry, index) => {
    if (!acc[entry.category]) acc[entry.category] = [];
    acc[entry.category].push({ ...entry, index });
    return acc;
  }, {});

  shoppingList.innerHTML = objectEntries(groups).map(([category, entries]) => `
    <section class="category-card">
      <h3>${category}</h3>
      ${entries.map((entry) => {
        const itemState = state[entry.index] || {};
        const bought = itemState.bought ? "checked" : "";
        const owned = itemState.owned ? "checked" : "";
        return `
          <label class="shop-item">
            <input type="checkbox" data-shop="${entry.index}" data-field="bought" ${bought} aria-label="${entry.item} gekauft">
            <input type="checkbox" data-shop="${entry.index}" data-field="owned" ${owned} aria-label="${entry.item} vorhanden">
            <span>
              <p><strong>${entry.item}</strong> - ${entry.amount}</p>
              <small>${entry.note} - links gekauft, rechts vorhanden</small>
            </span>
          </label>
        `;
      }).join("")}
    </section>
  `).join("");

  eachNode(document.querySelectorAll("[data-shop]"), (input) => {
    input.addEventListener("change", () => {
      const next = getShoppingState();
      const id = input.dataset.shop;
      const field = input.dataset.field;
      next[id] = { ...next[id], [field]: input.checked };
      setShoppingState(next);
    });
  });
}

function renderInfo() {
  infoGrid.innerHTML = infoSections.map((section) => `
    <article class="info-card">
      <p class="eyebrow">${section.eyebrow}</p>
      <h3>${section.title}</h3>
      <ul>
        ${section.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function analyzeWish(text) {
  const wish = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  if (wish.includes("wing") || wish.includes("fettig") || wish.includes("burger") || wish.includes("pizza")) {
    return {
      title: "Bewusste Ausnahme",
      verdict: "Passt, wenn ihr den Rest des Tages einfacher haltet.",
      bullets: [
        "Negativfaktoren: energiedicht, fettig, oft salzig und meist wenig Ballaststoffe.",
        "Ausgleich heute: Mittag leicht und proteinreich, dazu viel Gemüse oder Rohkost.",
        "Beim Abendessen: Wings als Hauptding, keine zweite schwere Beilage stapeln.",
        "Morgen: Hülsenfrüchte, Gemüse und ein ruhiger Snack statt Straflogik.",
        "Wenn nur du die Wings willst, bleibt die Mahlzeit getrennt; gemeinsame Einkaufs- und Restelogik wird dann nicht automatisch verändert."
      ],
      action: "Vorschlag: Abendessen auf Wings plus große Rohkostplatte oder Ofengemüse setzen."
    };
  }

  if (wish.includes("keine lust") || wish.includes("nicht kochen") || wish.includes("mude")) {
    return {
      title: "Niedrigschwelliger Notanker",
      verdict: "Ziel ist heute nicht Kochkunst, sondern eine stabile Entscheidung.",
      bullets: [
        "Nutze Reste, Müsli, Eierbrot, Wrap mit Hummus oder TK-Gemüse mit Proteinquelle.",
        "Keine neue aufwendige Mahlzeit anfangen.",
        "Wenn Hunger groß ist: Protein zuerst, dann normale Stärkeportion.",
        "Prüfe vorher, ob die Notlösung für euch beide gilt oder nur für eine Person."
      ],
      action: "Vorschlag: Heute eine Restebox oder Skyr/Joghurt-Müsli, morgen wieder normal planen."
    };
  }

  if (wish.includes("buero") || wish.includes("arbeit")) {
    return {
      title: "Bürotag absichern",
      verdict: "Bürotage brauchen Boxen oder kalte Optionen, keine spontane Kantinenhoffnung.",
      bullets: [
        "Packe eine klare Proteinquelle ein: Skyr, Ei, Tofu, Thunfisch, Bohnen oder Linsen.",
        "Dressing getrennt halten, damit Salat nicht zusammenfällt.",
        "Snack um 16 Uhr einplanen: Obst plus Nüsse oder Skyr.",
        "Büro-Mahlzeiten gelten meistens nur für die Person, die unterwegs ist."
      ],
      action: "Vorschlag: Lunchbox am Vorabend festlegen und in der Tagesansicht auf die passende Person stellen."
    };
  }

  if (wish.includes("bier") || wish.includes("alkohol") || wish.includes("kuchen") || wish.includes("suss")) {
    return {
      title: "Ruhig ausgleichen",
      verdict: "Kein Drama. Heute die nächste gute Entscheidung treffen.",
      bullets: [
        "Alkohol und Süßes sind für seinen Blutwert-Fokus relevant, aber ein einzelner Tag ist kein Scheitern.",
        "Für sie wird daraus keine Blutwert-Annahme abgeleitet.",
        "Heute Wasser, Protein und Gemüse priorisieren.",
        "Keine harte Hunger-Strafe, sonst kommt abends der Rückschlag."
      ],
      action: "Vorschlag: Nächste Mahlzeit leicht, proteinreich und gemüselastig planen."
    };
  }

  return {
    title: "Alltagsvorschlag",
    verdict: "Ich würde die Änderung als Planvorschlag behandeln, nicht automatisch übernehmen.",
    bullets: [
      "Prüfe zuerst: welcher Tag, welche Mahlzeit, welche Reste, wie viel Energie habt ihr?",
      "Lege fest, ob es eine gemeinsame oder getrennte Mahlzeit ist.",
      "Proteinquelle sichern und Gemüseanteil hoch halten.",
      "Wenn es eine schwerere Mahlzeit wird, die andere Mahlzeit leichter machen."
    ],
    action: "Vorschlag: Konkretisiere noch Tag, Mahlzeit oder Person, dann kann die App den Plan genauer umbauen."
  };
}

function renderSuggestion(analysis) {
  resultCard.innerHTML = `
    <h3>${analysis.title}</h3>
    <p><strong>${analysis.verdict}</strong></p>
    <ul>
      ${analysis.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
    </ul>
    <p class="muted">${analysis.action}</p>
  `;
}

function normalizeText(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function inferPerson(wish) {
  const hasSie = wish.includes("sie ");
  const hasEr = wish.includes("er ") || wish.includes("ich ") || wish.includes("mir ") || wish.includes("mein ");
  const hasTogether = wish.includes("wir ") || wish.includes("uns ") || wish.includes("beide") || wish.includes("zusammen");

  if (hasSie && !hasEr && !hasTogether) return { value: "sie", label: "Sie" };
  if (hasEr && !hasSie && !hasTogether) return { value: "er", label: "Er" };
  if (hasTogether || (hasSie && hasEr)) return { value: "together", label: "Gemeinsam" };
  return { value: "unknown", label: "Noch klären" };
}

function inferMeal(wish) {
  if (wish.includes("mittag") || wish.includes("lunch")) return "Mittag";
  if (wish.includes("snack") || wish.includes("kaffee") || wish.includes("kuchen")) return "Snack";
  if (wish.includes("abend") || wish.includes("dinner")) return "Abend";
  if (wish.includes("morgen")) return "Morgen / Tagesplanung";
  return "Noch offen";
}

function makeSuggestion(base, originalText, wish) {
  return {
    id: String(Date.now()),
    status: "offen",
    originalText,
    person: inferPerson(wish),
    meal: inferMeal(wish),
    createdAt: new Date().toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" }),
    title: base.title,
    verdict: base.verdict,
    bullets: base.bullets,
    action: base.action
  };
}

function analyzeWish(text) {
  const wish = normalizeText(text);
  let base;

  if (wish.includes("wing") || wish.includes("fettig") || wish.includes("burger") || wish.includes("pizza")) {
    base = {
      title: "Bewusste Ausnahme",
      verdict: "Passt, wenn der Rest des Tages bewusst einfacher bleibt.",
      bullets: [
        "Negativfaktoren: energiedicht, fettig, oft salzig und meist wenig Ballaststoffe.",
        "Ausgleich: Mittag leichter und proteinreich, dazu viel Gemüse oder Rohkost.",
        "Beim Abendessen: Wings als Hauptding, keine zweite schwere Beilage stapeln.",
        "Morgen: Hülsenfrüchte, Gemüse und ein ruhiger Snack statt Straflogik.",
        "Wenn es nur eine Person betrifft, bleibt die Mahlzeit getrennt."
      ],
      action: "Planvorschlag: Abendessen auf Wings plus große Rohkostplatte oder Ofengemüse setzen."
    };
    return makeSuggestion(base, text, wish);
  }

  if (wish.includes("keine lust") || wish.includes("nicht kochen") || wish.includes("mude")) {
    base = {
      title: "Niedrigschwelliger Notanker",
      verdict: "Ziel ist heute nicht Kochkunst, sondern eine stabile Entscheidung.",
      bullets: [
        "Nutze Reste, Müsli, Eierbrot, Wrap mit Hummus oder TK-Gemüse mit Proteinquelle.",
        "Keine neue aufwendige Mahlzeit anfangen.",
        "Wenn Hunger groß ist: Protein zuerst, dann normale Stärkeportion.",
        "Vorher klären, ob die Notlösung für euch beide gilt oder nur für eine Person."
      ],
      action: "Planvorschlag: Heute eine Restebox oder Skyr/Joghurt-Müsli, morgen wieder normal planen."
    };
    return makeSuggestion(base, text, wish);
  }

  if (wish.includes("nicht da") || wish.includes("weg") || wish.includes("allein") || wish.includes("ausser haus")) {
    base = {
      title: "Planstruktur anpassen",
      verdict: "Das betrifft vor allem die Frage, ob eine Mahlzeit gemeinsam oder getrennt geplant wird.",
      bullets: [
        "Gemeinsame Mahlzeiten im betroffenen Zeitraum auf getrennt oder einzelne Person stellen.",
        "Einkaufsmengen nicht automatisch für zwei Personen rechnen.",
        "Reste kleiner planen oder bewusst einfrieren.",
        "Wenn nur eine Person isst: einfache Option statt großes Kochprojekt wählen."
      ],
      action: "Planvorschlag: Betroffene Mahlzeit auf getrennt stellen und Einkaufsmenge prüfen."
    };
    return makeSuggestion(base, text, wish);
  }

  if (wish.includes("buero") || wish.includes("arbeit")) {
    base = {
      title: "Bürotag absichern",
      verdict: "Bürotage brauchen Boxen oder kalte Optionen, keine spontane Kantinenhoffnung.",
      bullets: [
        "Packe eine klare Proteinquelle ein: Skyr, Ei, Tofu, Thunfisch, Bohnen oder Linsen.",
        "Dressing getrennt halten, damit Salat nicht zusammenfällt.",
        "Snack um 16 Uhr einplanen: Obst plus Nüsse oder Skyr.",
        "Büro-Mahlzeiten gelten meistens nur für die Person, die unterwegs ist."
      ],
      action: "Planvorschlag: Lunchbox am Vorabend festlegen und in der Tagesansicht auf die passende Person stellen."
    };
    return makeSuggestion(base, text, wish);
  }

  if (wish.includes("bier") || wish.includes("alkohol") || wish.includes("kuchen") || wish.includes("suss")) {
    base = {
      title: "Ruhig ausgleichen",
      verdict: "Kein Drama. Heute zählt die nächste gute Entscheidung.",
      bullets: [
        "Alkohol und Süßes sind für seinen Blutwert-Fokus relevant, aber ein einzelner Tag ist kein Scheitern.",
        "Für sie wird daraus keine Blutwert-Annahme abgeleitet.",
        "Heute Wasser, Protein und Gemüse priorisieren.",
        "Keine harte Hunger-Strafe, sonst kommt abends der Rückschlag."
      ],
      action: "Planvorschlag: Nächste Mahlzeit leicht, proteinreich und gemüselastig planen."
    };
    return makeSuggestion(base, text, wish);
  }

  base = {
    title: "Alltagsvorschlag",
    verdict: "Ich würde die Änderung als Planvorschlag behandeln, nicht automatisch übernehmen.",
    bullets: [
      "Prüfe zuerst: welcher Tag, welche Mahlzeit, welche Reste, wie viel Energie habt ihr?",
      "Lege fest, ob es eine gemeinsame oder getrennte Mahlzeit ist.",
      "Proteinquelle sichern und Gemüseanteil hoch halten.",
      "Wenn es eine schwerere Mahlzeit wird, die andere Mahlzeit leichter machen."
    ],
    action: "Planvorschlag: Konkretisiere noch Tag, Mahlzeit oder Person, dann kann die App den Plan genauer umbauen."
  };
  return makeSuggestion(base, text, wish);
}

function renderSuggestion(analysis) {
  currentSuggestion = analysis;
  resultCard.innerHTML = `
    <div class="proposal-meta">
      <span>${analysis.status}</span>
      <span>${analysis.person.label}</span>
      <span>${analysis.meal}</span>
    </div>
    <h3>${analysis.title}</h3>
    <p class="muted">Eingabe: ${analysis.originalText}</p>
    <p><strong>${analysis.verdict}</strong></p>
    <ul>
      ${analysis.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
    </ul>
    <p class="muted">${analysis.action}</p>
    <div class="proposal-actions">
      <button class="primary-button compact-button" type="button" id="save-proposal">Als Vorschlag merken</button>
    </div>
  `;
  const saveButton = document.querySelector("#save-proposal");
  if (saveButton) saveButton.addEventListener("click", saveCurrentSuggestion);
}

function getProposals() {
  const data = readStorageObject("proposalState");
  return Array.isArray(data.items) ? data.items : [];
}

function setProposals(items) {
  writeStorageObject("proposalState", { items });
}

function saveCurrentSuggestion() {
  if (!currentSuggestion) return;
  const items = getProposals();
  items.unshift(currentSuggestion);
  setProposals(items.slice(0, 12));
  renderProposals();
}

function updateProposalStatus(id, status) {
  const items = getProposals();
  for (let index = 0; index < items.length; index += 1) {
    if (items[index].id === id) items[index].status = status;
  }
  setProposals(items);
  renderProposals();
}

function renderProposals() {
  if (!proposalList) return;
  const items = getProposals();
  if (!items.length) {
    proposalList.innerHTML = `<p class="muted">Noch keine gemerkten Vorschläge.</p>`;
    return;
  }
  proposalList.innerHTML = items.map((item) => `
    <article class="proposal-card">
      <div class="proposal-meta">
        <span>${item.status}</span>
        <span>${item.person.label}</span>
        <span>${item.meal}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.originalText}</p>
      <p class="muted">${item.action}</p>
      <div class="proposal-actions">
        <button type="button" data-proposal-id="${item.id}" data-proposal-status="übernehmen">Übernehmen</button>
        <button type="button" data-proposal-id="${item.id}" data-proposal-status="verwerfen">Verwerfen</button>
      </div>
    </article>
  `).join("");

  eachNode(document.querySelectorAll("[data-proposal-status]"), (button) => {
    button.addEventListener("click", () => {
      updateProposalStatus(button.dataset.proposalId, button.dataset.proposalStatus);
    });
  });
}

eachNode(navButtons, (button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

document.querySelector("#prev-day").addEventListener("click", () => {
  selectedDay = Math.max(0, selectedDay - 1);
  renderToday();
});

document.querySelector("#next-day").addEventListener("click", () => {
  selectedDay = Math.min(plan.length - 1, selectedDay + 1);
  renderToday();
});

document.querySelector("#reset-shopping").addEventListener("click", () => {
  removeStorageObject("shoppingState");
  renderShopping();
});

document.querySelector("#suggest-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = wishInput.value.trim();
  if (!text) {
    resultCard.innerHTML = `<p class="muted">Schreib kurz rein, was passiert ist oder was ihr wollt.</p>`;
    return;
  }
  renderSuggestion(analyzeWish(text));
});

eachNode(document.querySelectorAll("[data-prompt]"), (button) => {
  button.addEventListener("click", () => {
    wishInput.value = button.dataset.prompt;
    renderSuggestion(analyzeWish(wishInput.value));
  });
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const micButton = document.querySelector("#mic-button");

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "de-DE";
  recognition.interimResults = false;

  micButton.addEventListener("click", () => {
    micButton.classList.add("listening");
    recognition.start();
  });

  recognition.addEventListener("result", (event) => {
    wishInput.value = event.results[0][0].transcript;
    renderSuggestion(analyzeWish(wishInput.value));
  });

  recognition.addEventListener("end", () => {
    micButton.classList.remove("listening");
  });
} else {
  micButton.title = "Spracheingabe wird von diesem Browser nicht unterstützt.";
}

function safeRender(name, renderFn, fallbackElement) {
  try {
    renderFn();
  } catch (error) {
    console.error(`${name} konnte nicht gerendert werden.`, error);
    if (fallbackElement) {
      fallbackElement.innerHTML = `
        <p class="muted">${name} konnte nicht geladen werden.</p>
        <pre class="debug-error">${error && error.message ? error.message : error}</pre>
      `;
    }
  }
}

safeRender("Heute", renderToday, todayCard);
safeRender("Woche", renderWeek, weekList);
safeRender("Einkauf", renderShopping, shoppingList);
safeRender("Infos", renderInfo, infoGrid);
safeRender("Vorschläge", renderProposals, proposalList);
