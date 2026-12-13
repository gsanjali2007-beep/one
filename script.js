const stages = [
  { num: 1, label: "1. Report" },
  { num: 2, label: "2. Analysis" },
  { num: 3, label: "3. Interviews" },
  { num: 4, label: "4. Evidence & Timeline" },
  { num: 5, label: "5. Conclusion" }
];

const evidenceItems = [
  {
    id: "E-01",
    title: "Broken Clock",
    location: "Study",
    status: "Logged",
    summary: "Antique clock frozen at 23:32 while digital time in the house stayed accurate.",
    detail: "When investigators inspected Adrian's study, the antique pendulum clock had stopped at 23:32. However, a separate digital device elsewhere in the house continued keeping normal time, showing that the clock face cannot be treated automatically as proof of when the incident happened.",
    note: "Treat 23:32 as an important clue to test against everything else—do not assume the clock stopped by accident or marks the exact moment of the incident.",
    clue: "The timeline may have been deliberately misread or manipulated."
  },
  {
    id: "E-02",
    title: "Generator Log",
    location: "Utility Room",
    status: "Verified",
    summary: "Utility log records steady generator operation at 22:00, 22:30, 23:00, 23:30, and 00:00.",
    detail: "Checking the generator log in the utility room shows consistent power readings throughout the night, with no record of a generator breakdown around 23:20 despite what was claimed.",
    note: "Noah's claim of a 23:20 generator failure conflicts with the log, yet lying about one detail does not by itself prove he caused the study incident.",
    clue: "Noah's generator claim is contradicted, but not proof of guilt."
  },
  {
    id: "E-03",
    title: "Wet Footprints",
    location: "Hallway",
    status: "Inspected",
    summary: "Faint damp prints along the hallway with no clear fresh trail from outside.",
    detail: "A closer look at the corridor floor found damp footprints without a matching trail of fresh rain water coming straight in from the storm outside. That makes indoor movement worth noting, while still leaving open who was actually behind the study incident.",
    note: "Hallway dampness and suspicious stories raise questions, yet they do not establish who caused what happened in the study.",
    clue: "Hallway prints alone do not establish guilt."
  },
  {
    id: "E-04",
    title: "Photograph",
    location: "Study / Corridor",
    status: "Analyzed",
    summary: "Group photograph whose glass reflection shows a bracelet near the study.",
    detail: "When investigators examined the reflection on the glass in the photograph, they spotted a bracelet matching Clara Voss's bracelet positioned near the study—a detail that stands out sharply against her claim of staying away in the library.",
    note: "Compare what the glass reflection shows against where Clara claimed to spend the evening.",
    clue: "Reflection evidence links Clara close to the study."
  },
  {
    id: "E-05",
    title: "Red Key",
    location: "Under Adrian's Desk",
    status: "Recovered",
    summary: "Small crimson key found hidden beneath Adrian's study desk.",
    detail: "Recovered tucked beneath the edge of Adrian's study desk, this small red key opens the concealed drawer in Stage 2. Inside that hidden compartment are Adrian's note and records pointing straight to altered research files and the study reflection.",
    note: "Adrian deliberately kept key documents out of plain sight before the 23:47 discovery.",
    clue: "Red Key E-05 opens the hidden drawer records."
  },
  {
    id: "E-06",
    title: "Case Report",
    location: "Case File 0828",
    status: "Active",
    summary: "Initial 23:47 study report filed during heavy rain with four people on site.",
    detail: "This foundational file records the 23:47 discovery in the study at Blackwood House during heavy rain, noting that Elias Reed, Clara Voss, Noah Grant, and Mira Lane were all present on the property that night.",
    note: "Every person's statement has to be tested against the full timeline and physical evidence rather than taken at face value.",
    clue: "Multiple accounts conflict with the verified record."
  }
];

const suspects = [
  {
    id: "elias",
    name: "Elias Reed",
    age: 35,
    role: "Closest friend",
    personality: "Confident, sarcastic, and protective.",
    location: "Left study at 23:15; briefly back in hallway at 23:40.",
    statement: "I left Adrian's study at 23:15 after talking with him and stayed away from the study area until later that night.",
    contradiction: "Elias left out returning briefly to the hallway at 23:40 because he wanted to hide entering a restricted area, though the physical and log evidence does not show that he caused the incident."
  },
  {
    id: "clara",
    name: "Clara Voss",
    age: 31,
    role: "Research colleague",
    personality: "Calm, intelligent, and controlled.",
    location: "Claims library at 23:05; left study around 23:38.",
    statement: "I was nowhere near the study when things went wrong—and honestly, why does the stopped 23:32 clock even matter?",
    contradiction: "Investigators never told her outside the team that the study clock stopped at 23:32. In addition, access logs link altered confidential research files to her workstation, and a glass reflection places a matching bracelet near the study."
  },
  {
    id: "noah",
    name: "Noah Grant",
    age: 48,
    role: "Caretaker",
    personality: "Quiet, observant, and secretive.",
    location: "Checked generator at 22:45; claimed failure at 23:20.",
    statement: "The storm knocked out the generator around 23:20, so I was dealing with the power issue.",
    contradiction: "The utility log shows steady power with no outage around 23:20. Noah lied to cover secret access to a restricted storage area rather than to hide causing the study incident."
  },
  {
    id: "mira",
    name: "Mira Lane",
    age: 29,
    role: "Acquaintance",
    personality: "Reserved and observant.",
    location: "Arrived at 22:30; approached study at 23:43.",
    statement: "I barely knew Adrian well and mostly kept to myself during the night.",
    contradiction: "Records show Adrian had contacted her several times that week asking her to keep a promise and retrieve something if anything happened to him, which explains her late approach toward the study."
  }
];

const correctTimeline = [
  "23:15 — Elias leaves Adrian's study.",
  "23:20 — Noah claims the generator failed.",
  "23:27 — Adrian sends a warning message.",
  "23:32 — The study clock stops.",
  "23:38 — Clara leaves the study.",
  "23:40 — Elias returns to the hallway.",
  "23:43 — Mira approaches the study.",
  "23:47 — The incident is discovered."
];

let timelineState = [
  "23:32 — The study clock stops.",
  "23:15 — Elias leaves Adrian's study.",
  "23:47 — The incident is discovered.",
  "23:20 — Noah claims the generator failed.",
  "23:38 — Clara leaves the study.",
  "23:27 — Adrian sends a warning message.",
  "23:43 — Mira approaches the study.",
  "23:40 — Elias returns to the hallway."
];

let unlockedStage = 1;
let activeStage = 1;
let codeUnlocked = false;
let drawerUnlocked = false;
let selectedSuspect = null;

function renderStageNav() {
  const nav = document.getElementById("stage-nav");
  nav.innerHTML = "";

  stages.forEach((st) => {
    const isLocked = st.num > unlockedStage;
    const btn = document.createElement("button");

    btn.type = "button";
    btn.className = `tab-btn ${activeStage === st.num ? "active" : ""} ${isLocked ? "locked" : ""}`;
    btn.textContent = isLocked ? `${st.label} (Locked)` : st.label;
    btn.disabled = isLocked;
    btn.addEventListener("click", () => goToStage(st.num));

    nav.appendChild(btn);
  });
}

function goToStage(num) {
  if (num > unlockedStage) return;

  activeStage = num;

  document.querySelectorAll(".stage-panel").forEach((panel) => {
    panel.classList.remove("active");
  });

  document.getElementById(`stage-${num}`).classList.add("active");
  renderStageNav();
}

function unlockStage(num) {
  if (num > unlockedStage) {
    unlockedStage = num;
  }

  goToStage(num);
}

function setupStage1() {
  document.getElementById("unlock-stage-2-btn").addEventListener("click", () => {
    const val = document.getElementById("report-time-input").value.replace(/\D/g, "");
    const fb = document.getElementById("stage-1-feedback");

    if (val === "2347") {
      fb.className = "feedback ok";
      fb.textContent = "Report code verified (2347). Stage 2 unlocked.";
      unlockStage(2);
    } else {
      fb.className = "feedback err";
      fb.textContent = "Check the preliminary report above for the 4-digit discovery time.";
    }
  });
}

function setupStage2() {
  document.getElementById("unlock-code-btn").addEventListener("click", () => {
    const val = document.getElementById("code-input").value.trim().toUpperCase();
    const fb = document.getElementById("code-feedback");

    if (val === "TIMELINE") {
      codeUnlocked = true;
      fb.className = "feedback ok";
      fb.textContent = "Key word verified: TIMELINE.";
    } else {
      fb.className = "feedback err";
      fb.textContent = "Look at the clue: TRUST THE TIMELINE.";
    }
  });

  document.getElementById("open-drawer-btn").addEventListener("click", () => {
    drawerUnlocked = true;
    document.getElementById("drawer-feedback").className = "feedback ok";
    document.getElementById("drawer-feedback").textContent = "Red Key E-05 opened the hidden drawer.";
    document.getElementById("drawer-docs").classList.remove("hidden");
  });

  document.getElementById("unlock-stage-3-btn").addEventListener("click", () => {
    const fb = document.getElementById("stage-2-feedback");

    if (codeUnlocked && drawerUnlocked) {
      fb.className = "feedback ok";
      fb.textContent = "Analysis complete. Stage 3 unlocked.";
      unlockStage(3);
    } else {
      fb.className = "feedback err";
      fb.textContent = "Complete both parts first: verify the word TIMELINE and use Red Key E-05.";
    }
  });
}

function renderSuspects() {
  const grid = document.getElementById("suspects-grid");
  grid.innerHTML = "";

  suspects.forEach((s) => {
    const card = document.createElement("article");
    card.className = "item-card";

    card.innerHTML = `
      <div class="card-top"><span>AGE ${s.age}</span><span>${s.role}</span></div>
      <h3>${s.name}</h3>
      <button class="btn btn-ghost" type="button" data-suspect="${s.id}">Interrogate</button>
    `;

    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-suspect]").forEach((btn) => {
    btn.addEventListener("click", () => openSuspectModal(btn.dataset.suspect));
  });
}

function openSuspectModal(id) {
  const s = suspects.find((person) => person.id === id);
  if (!s) return;

  document.getElementById("modal-body").innerHTML = `
    <span class="tag">INTERVIEW LOG // AGE ${s.age}</span>
    <h2 id="modal-title">${s.name}</h2>
    <p class="sub-text">${s.role} — ${s.personality}</p>
    <p><strong>Timeline &amp; Location:</strong> ${s.location}</p>
    <div class="quote-box"><strong>Statement:</strong> "${s.statement}"</div>
    <p><strong>Case Analysis:</strong> ${s.contradiction}</p>
  `;

  document.getElementById("modal").classList.remove("hidden");
}

function setupStage3() {
  document.getElementById("unlock-stage-4-btn").addEventListener("click", () => {
    const choice = document.getElementById("interview-suspect-select").value;
    const fb = document.getElementById("stage-3-feedback");

    if (choice === "clara") {
      fb.className = "feedback ok";
      fb.textContent = "Contradiction confirmed: Clara Voss mentioned 23:32 unprompted. Stage 4 unlocked.";
      unlockStage(4);
    } else {
      fb.className = "feedback err";
      fb.textContent = "Not quite. Check the interview logs to see who mentioned 23:32 before investigators shared it.";
    }
  });
}

function renderEvidence() {
  const grid = document.getElementById("evidence-grid");
  grid.innerHTML = "";

  evidenceItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "item-card";

    card.innerHTML = `
      <div class="card-top"><span>${item.id}</span><span>${item.location}</span></div>
      <h3>${item.title}</h3>
      <button class="btn btn-ghost" type="button" data-inspect="${item.id}">Inspect Evidence</button>
    `;

    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => openEvidenceModal(btn.dataset.inspect));
  });
}

function openEvidenceModal(id) {
  const item = evidenceItems.find((e) => e.id === id);
  if (!item) return;

  document.getElementById("modal-body").innerHTML = `
    <span class="tag">${item.id} // ${item.status}</span>
    <h2 id="modal-title">${item.title}</h2>
    <p class="sub-text">Location: ${item.location}</p>
    <p>${item.summary}</p>
    <p>${item.detail}</p>
    <div class="quote-box"><strong>Investigator Note:</strong> ${item.note}</div>
    <p class="feedback ok">Clue: ${item.clue}</p>
  `;

  document.getElementById("modal").classList.remove("hidden");
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  list.innerHTML = "";

  timelineState.forEach((entry, idx) => {
    const li = document.createElement("li");
    li.className = "timeline-row";

    li.innerHTML = `
      <span><strong>${idx + 1}.</strong> ${entry}</span>
      <div class="row-btns">
        <button class="btn btn-ghost" type="button" data-move="${idx},-1" ${idx === 0 ? "disabled" : ""}>Up</button>
        <button class="btn btn-ghost" type="button" data-move="${idx},1" ${idx === timelineState.length - 1 ? "disabled" : ""}>Down</button>
      </div>
    `;

    list.appendChild(li);
  });

  list.querySelectorAll("[data-move]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [indexStr, deltaStr] = btn.dataset.move.split(",");
      const idx = Number(indexStr);
      const target = idx + Number(deltaStr);

      if (target < 0 || target >= timelineState.length) return;

      [timelineState[idx], timelineState[target]] = [timelineState[target], timelineState[idx]];
      renderTimeline();
    });
  });
}

function setupStage4() {
  document.getElementById("check-timeline-btn").addEventListener("click", () => {
    const fb = document.getElementById("timeline-feedback");
    const matches = timelineState.every((val, i) => val === correctTimeline[i]);

    if (matches) {
      fb.className = "feedback ok";
      fb.textContent = "Timeline verified. Stage 5 unlocked.";
      unlockStage(5);
    } else {
      fb.className = "feedback err";
      fb.textContent = "Check the order from 23:15 to 23:47—remember the clock stopped at 23:32 before Clara left at 23:38.";
    }
  });
}

function renderDeduction() {
  const wrap = document.getElementById("deduction-choices");
  wrap.innerHTML = "";

  suspects.forEach((s) => {
    const btn = document.createElement("button");

    btn.type = "button";
    btn.className = `choice-card ${selectedSuspect === s.id ? "selected" : ""}`;
    btn.innerHTML = `<strong>${s.name}</strong><span class="muted-note">${s.role}</span>`;

    btn.addEventListener("click", () => {
      selectedSuspect = s.id;
      renderDeduction();
    });

    wrap.appendChild(btn);
  });

  document.getElementById("accuse-btn").onclick = () => {
    const fb = document.getElementById("deduction-feedback");

    if (!selectedSuspect) {
      fb.className = "feedback err";
      fb.textContent = "Select a person before submitting your conclusion.";
      return;
    }

    if (selectedSuspect === "clara") {
      fb.className = "feedback ok";
      fb.textContent = "Conclusion confirmed: Clara Voss mentioned the unshared 23:32 clock stop, had altered research records traced to her workstation, and appears near the study in the glass reflection. Opening archive transition...";
      setTimeout(runGlitchReveal, 1100);
    } else if (selectedSuspect === "elias") {
      fb.className = "feedback err";
      fb.textContent = "Not Elias. While he hid returning briefly to the hallway at 23:40 to keep a restricted area quiet, the physical and log evidence does not establish that he caused the incident.";
    } else if (selectedSuspect === "noah") {
      fb.className = "feedback err";
      fb.textContent = "Not Noah. Although his 23:20 generator claim is contradicted by utility logs, he lied to cover secret access to a restricted storage area rather than causing the study incident.";
    } else if (selectedSuspect === "mira") {
      fb.className = "feedback err";
      fb.textContent = "Not Mira. Records show she was keeping a promise to Adrian to retrieve something if anything happened to him, rather than being behind the incident.";
    }
  };
}

function runGlitchReveal() {
  const overlay = document.getElementById("glitch-overlay");
  overlay.classList.remove("hidden");

  setTimeout(() => {
    overlay.classList.add("hidden");
    document.getElementById("game-shell").classList.add("hidden");
    document.getElementById("ji-archive").classList.remove("hidden");
  }, 2200);
}

function setupModalAndReset() {
  document.getElementById("close-modal").addEventListener("click", () => {
    document.getElementById("modal").classList.add("hidden");
  });

  document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") {
      document.getElementById("modal").classList.add("hidden");
    }
  });

  const resetCase = () => {
    if (window.confirm("Reset Case 0828 back to Stage 1?")) {
      window.location.reload();
    }
  };

  document.getElementById("reset-btn").addEventListener("click", resetCase);
  document.getElementById("restart-from-end-btn").addEventListener("click", () => window.location.reload());
}

document.addEventListener("DOMContentLoaded", () => {
  renderStageNav();
  setupStage1();
  setupStage2();
  renderSuspects();
  setupStage3();
  renderEvidence();
  renderTimeline();
  setupStage4();
  renderDeduction();
  setupModalAndReset();
});