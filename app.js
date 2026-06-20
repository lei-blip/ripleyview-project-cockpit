const contentBasePath = "./content/current";

let cockpitContent = {};
let coverContent = {};
let meta = {};
let commandView = {};
let northernStarsContent = {};
let sallyRead = {};
let pressureQueue = {};
let controlLanes = {};
let proofLedger = {};
let meetingIntelligence = {};
let teamRead = {};

let actions = [];
let closedCycleItems = [];
let team = [];
let patterns = [];
let northernStars = [];
let meetings = [];
let viewConfig = {};

let activeView = "dashboard";

const viewContent = document.querySelector("#viewContent");
const searchInput = document.querySelector("#searchInput");
const navButtons = document.querySelectorAll(".nav-item");
const metricCards = document.querySelectorAll(".metric-card");
const dialog = document.querySelector("#actionDialog");
const closeDialog = document.querySelector(".dialog-close");
const menuToggle = document.querySelector("#menuToggle");
const drawerClose = document.querySelector("#drawerClose");
const navScrim = document.querySelector("#navScrim");
const coverScreen = document.querySelector("#coverScreen");
const enterCockpit = document.querySelector("#enterCockpit");
const accessForm = document.querySelector("#accessForm");
const accessEmail = document.querySelector("#accessEmail");
const accessCode = document.querySelector("#accessCode");
const accessError = document.querySelector("#accessError");

// Prototype-only gate. Replace with server-side authentication before public access.
const authorisedUsers = [
  { name: "Lei Feng", email: "lei@preer.com.au", code: "RIPLEYVIEW-LEI&" },
  { name: "Paul Ring", email: "paul.ring@ripleyview.com.au", code: "RIPLEYVIEW-PAUL&" },
  { name: "Zoltan Celedes", email: "zoltanc@gmail.com", code: "RIPLEYVIEW-ZOLTAN&" },
  { name: "John Marquez", email: "johnmarquez149@gmail.com", code: "RIPLEYVIEW-JOHN&" },
  { name: "Jimmy Wu", email: "jimmy.wu@ripleyview.com.au", code: "RIPLEYVIEW-JIMMY&" }
];
const accessSessionKey = "ripleyview-cockpit-session";
const accessInactivityMs = 60 * 60 * 1000;
const activityEvents = ["click", "keydown", "pointermove", "scroll", "touchstart"];
let accessSessionActive = false;

async function loadJson(path) {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Unable to load cockpit content: ${path}`);
  }
  return response.json();
}

function resolveContentPath(path) {
  return `${contentBasePath}/${path.replace("./", "")}`;
}

async function loadCockpitContent() {
  if (window.location.protocol === "file:") {
    throw new Error("RipleyView cockpit must be opened through local HTTP or server hosting, not file://.");
  }
  const manifest = await loadJson(`${contentBasePath}/manifest.json`);
  const entries = await Promise.all(
    Object.entries(manifest.content_files).map(async ([key, path]) => [key, await loadJson(resolveContentPath(path))])
  );
  cockpitContent = Object.fromEntries(entries);
  cockpitContent.manifest = manifest;

  coverContent = cockpitContent.cover;
  meta = cockpitContent.meta;
  commandView = cockpitContent.command_view;
  northernStarsContent = cockpitContent.northern_stars;
  sallyRead = cockpitContent.sally_read;
  pressureQueue = cockpitContent.pressure_queue;
  controlLanes = cockpitContent.control_lanes;
  proofLedger = cockpitContent.proof_ledger;
  meetingIntelligence = cockpitContent.meeting_intelligence;
  teamRead = cockpitContent.team_read;

  actions = pressureQueue.items || [];
  northernStars = northernStarsContent.items || [];
  team = teamRead.people || [];
  patterns = teamRead.patterns || [];
  meetings = meetingIntelligence.meetings || [];
  closedCycleItems = meetingIntelligence.closed_cycle_items || [];
  viewConfig = meta.view_config || {};
}

function applyShellContent() {
  const coverLetter = document.querySelector(".cover-letter");
  const coverHierarchy = coverContent.hierarchy || [];
  const coverBody = [
    ...(coverContent.body || []).map((text) => `<p>${escapeHtml(text)}</p>`),
    `<p class="cover-hierarchy">${coverHierarchy.map((text) => `<span>${escapeHtml(text)}</span>`).join("")}</p>`,
    ...(coverContent.body_after_hierarchy || []).map((text) => `<p>${escapeHtml(text)}</p>`)
  ].join("");

  document.querySelector("#coverTitle").textContent = coverContent.title || "";
  document.querySelector(".cover-kicker").textContent = coverContent.kicker || "";
  if (coverLetter) coverLetter.innerHTML = coverBody;
  document.querySelector(".cover-signoff span").textContent = coverContent.signoff?.name || "";
  document.querySelector(".cover-signoff small").textContent = coverContent.signoff?.label || "";
  document.querySelector(".cover-entry-label").textContent = coverContent.login_heading || "";
  document.querySelector("#enterCockpit").textContent = coverContent.button_label || "";

  document.querySelector(".date-chip span").textContent = meta.current_dashboard_date || "";
  const sourceBox = document.querySelector(".source-box");
  if (sourceBox) {
    sourceBox.querySelector("strong").textContent = meta.source_layer?.label || "";
    sourceBox.querySelector("span").textContent = meta.source_layer?.date || "";
    sourceBox.querySelector("small").textContent = meta.source_layer?.note || "";
  }
}

function renderLoadError(error) {
  console.error(error);
  document.querySelector("#coverTitle").textContent = "Open the cockpit through local HTTP.";
  document.querySelector(".cover-kicker").textContent = "Content package could not load";
  document.querySelector(".cover-letter").innerHTML = `
    <p>The cockpit now loads modular JSON content through the manifest.</p>
    <p>Open it through a local preview server or hosted server, not directly from a file URL.</p>
  `;
  document.querySelector(".cover-entry-label").textContent = "Content unavailable";
  if (accessForm) accessForm.hidden = true;
  viewContent.innerHTML = `
    <article class="empty-state">
      <strong>Cockpit content could not load.</strong>
      <span>Use the local HTTP preview or server hosting so the manifest and section files can load.</span>
    </article>
  `;
}

function escapeHtml(value) {
  if (value === undefined || value === null) return "";
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function evidenceDueActions() {
  return actions.filter((action) => action.evidence && action.status !== "Monitor");
}

function statusClass(status) {
  if (status === "Critical") return "status-critical";
  if (status === "High") return "status-high";
  if (status === "Open") return "status-open";
  return "status-monitor";
}

function matchesSearch(item) {
  const search = searchInput.value.trim().toLowerCase();
  if (!search) return true;
  return JSON.stringify(item).toLowerCase().includes(search);
}

function filteredActions(source = actions) {
  return source.filter(matchesSearch);
}

function formatTemplate(template, values) {
  return String(template || "").replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function summaryMarkup(items = []) {
  return `
    <div class="view-summary">
      ${items.map((item) => `
        <article>
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
        </article>
      `).join("")}
    </div>
  `;
}

function setChrome() {
  const config = viewConfig[activeView];
  if (!config) return;
  document.querySelector("#pageContext").textContent = config.pageContext;
  document.querySelector("#pageTitle").textContent = config.pageTitle;
  document.querySelector("#heroKicker").textContent = config.heroKicker;
  document.querySelector("#heroTitle").textContent = config.heroTitle;
  document.querySelector("#heroBody").textContent = config.heroBody;
  document.querySelector("#meterLabel").textContent = config.meterLabel;
  document.querySelector("#meterValue").textContent = config.meterValue;
  document.querySelector("#meterFill").style.width = config.meterFill;
  document.body.dataset.view = activeView;
  navButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.view === activeView));
  metricCards.forEach((card) => card.classList.remove("is-active"));
}

function setMobileNav(open) {
  document.body.classList.toggle("nav-open", open);
  menuToggle?.setAttribute("aria-expanded", String(open));
  if (navScrim) {
    navScrim.hidden = !open;
  }
}

function closeMobileNav() {
  setMobileNav(false);
}

function renderCounts() {
  document.querySelector("#criticalCount").textContent = actions.filter((action) => action.status === "Critical").length;
  document.querySelector("#highCount").textContent = actions.filter((action) => action.status === "High").length;
  document.querySelector("#evidenceCount").textContent = proofLedger.records?.length || evidenceDueActions().length;
  document.querySelector("#evidenceHint").textContent = `${proofLedger.records?.length || evidenceDueActions().length} required records listed in Proof Ledger`;
  document.querySelector("#closedCount").textContent = meta.counts?.closed_cycle || closedCycleItems.length || 0;
}

function actionMini(action) {
  return `
    <button class="action-card ${statusClass(action.status)}" data-action="${escapeHtml(action.id)}" type="button">
      <span class="action-meta">${escapeHtml(action.id)} | ${escapeHtml(action.source)}</span>
      <strong>${escapeHtml(action.workstream)}</strong>
      <p>${escapeHtml(action.summary)}</p>
      <dl class="mini-dl">
        <div><dt>Owner</dt><dd>${escapeHtml(action.owner)}</dd></div>
        <div><dt>Due</dt><dd>${escapeHtml(action.due)}</dd></div>
        <div><dt>Blocker</dt><dd>${escapeHtml(action.blocker)}</dd></div>
      </dl>
      <span class="status-label ${statusClass(action.status)}">${escapeHtml(action.status)}</span>
    </button>
  `;
}

function milestoneStatusLabel(status) {
  const labels = {
    banked: "Banked",
    chasing: "Chasing",
    next: "Next",
    watch: "Watch",
    verify: "Verify"
  };
  return labels[status] || status;
}

function renderMilestoneList(star) {
  return `
    <div class="milestone-list">
      ${star.subMilestones.map((item) => `
        <article class="milestone-item milestone-${escapeHtml(item.status)}">
          <span>${escapeHtml(milestoneStatusLabel(item.status))}</span>
          <strong>${escapeHtml(item.title)}</strong>
          <p>${escapeHtml(item.detail)}</p>
        </article>
      `).join("")}
    </div>
  `;
}

function renderNorthernStarModule() {
  const primer = northernStarsContent.primer || {};
  return `
    <section class="northern-star" aria-labelledby="northernStarTitle">
      <div class="star-primer">
        <div class="star-primer-main">
          <div class="compass-mark" aria-hidden="true">
            <span>N</span>
          </div>
          <div>
            <p class="context-line">${escapeHtml(primer.kicker)}</p>
            <h2 id="northernStarTitle">${escapeHtml(primer.title)}</h2>
            <p>${escapeHtml(primer.body)}</p>
            <div class="star-philosophy" aria-label="Project Northern Star philosophy">
              ${(primer.philosophy_tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="star-primer-side" aria-label="Northern Star operating idea">
          <strong>${escapeHtml(primer.side_title)}</strong>
          <span>${escapeHtml(primer.side_body)}</span>
          <div class="star-tags" aria-label="Current Northern Star lanes">
            ${(primer.lane_tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
          </div>
        </div>
      </div>
      <div class="star-lanes">
        ${northernStars.map((star) => `
          <article class="star-lane star-overview star-${escapeHtml(star.statusTone)}">
            <div class="star-lane-head">
              <span>${escapeHtml(star.label)}</span>
              <strong>${escapeHtml(star.status)}</strong>
            </div>
            <h3>${escapeHtml(star.title)}</h3>
            <p>${escapeHtml(star.unlock)}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderDashboard() {
  const red = actions.filter((action) => action.status === "Critical");
  const read = commandView.current_project_read || {};
  const status = commandView.control_status || {};
  const signal = commandView.north_star_signal || {};
  const pressure = commandView.pressure_summary || {};
  const teamFocus = commandView.team_focus || {};
  const recursive = commandView.recursive_pattern || {};
  const topThree = red.slice(0, pressure.limit || 3);
  return `
    <section class="command-brief" aria-labelledby="commandReadTitle">
      <article class="command-read">
        <p class="context-line">${escapeHtml(read.kicker)}</p>
        <h2 id="commandReadTitle">${escapeHtml(read.title)}</h2>
        <p>${escapeHtml(read.body)}</p>
        <div class="command-rules" aria-label="Command View operating questions">
          ${(read.operating_questions || []).map((question) => `<span>${escapeHtml(question)}</span>`).join("")}
        </div>
      </article>
      <aside class="command-status" aria-label="Current control status">
        <p class="context-line">${escapeHtml(status.kicker)}</p>
        <h3>${escapeHtml(status.title)}</h3>
        <div class="command-metrics">
          <div>
            <strong>${red.length}</strong>
            <span>${escapeHtml(status.metric_labels?.critical)}</span>
          </div>
          <div>
            <strong>${proofLedger.records?.length || evidenceDueActions().length}</strong>
            <span>${escapeHtml(status.metric_labels?.evidence_due)}</span>
          </div>
          <div>
            <strong>${northernStars.length}</strong>
            <span>${escapeHtml(status.metric_labels?.northern_stars)}</span>
          </div>
        </div>
        <p>${escapeHtml(status.body)}</p>
      </aside>
    </section>

    <section class="north-star-signal" aria-labelledby="northStarSignalTitle">
      <div>
        <p class="context-line">${escapeHtml(signal.kicker)}</p>
        <h2 id="northStarSignalTitle">${escapeHtml(signal.title)}</h2>
        <p>${escapeHtml(signal.body)}</p>
      </div>
      <button class="signal-action" data-view-target="northstar" type="button">${escapeHtml(signal.action_label)}</button>
    </section>

    <section class="section-block command-pressure">
      <div class="section-heading">
        <div>
          <p class="context-line">${escapeHtml(pressure.kicker)}</p>
          <h2>${escapeHtml(pressure.title)}</h2>
        </div>
        <p>${escapeHtml(pressure.body)}</p>
      </div>
      <div class="action-queue compact">${topThree.map(actionMini).join("")}</div>
    </section>

    <section class="two-column command-intelligence">
      <article class="insight-card">
          <p class="context-line">${escapeHtml(teamFocus.kicker)}</p>
        <h2>${escapeHtml(teamFocus.title)}</h2>
        <div class="team-strip">
          ${team.map((person) => `
            <article>
              <img src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.name)}" loading="lazy" />
              <div>
                <strong>${escapeHtml(person.name)}</strong>
                <small>${escapeHtml(person.pulse)}</small>
                <span>${escapeHtml(person.focus)}</span>
              </div>
            </article>
          `).join("")}
        </div>
      </article>
      <article class="insight-card">
        <p class="context-line">${escapeHtml(recursive.kicker)}</p>
        <h2>${escapeHtml(recursive.title)}</h2>
        <div class="pattern-list">
          ${patterns.slice(0, recursive.limit || 3).map((pattern) => `
            <article>
              <strong>${escapeHtml(pattern.name)}</strong>
              <span>${escapeHtml(pattern.signal)}</span>
            </article>
          `).join("")}
        </div>
      </article>
    </section>
  `;
}

function renderNorthStar() {
  const detail = northernStarsContent.detail_heading || {};
  const readLayer = northernStarsContent.read_layer || {};
  const howToRead = readLayer.how_to_read || {};
  const hierarchy = readLayer.current_hierarchy || {};
  return `
    ${renderNorthernStarModule()}

    <section class="star-detail-stack" aria-label="Northern Star unlock map">
      <div class="section-heading star-detail-heading">
        <div>
          <p class="context-line">${escapeHtml(detail.kicker)}</p>
          <h2>${escapeHtml(detail.title)}</h2>
        </div>
        <p>${escapeHtml(detail.body)}</p>
      </div>
      ${northernStars.map((star) => `
        <article class="star-detail-card star-${escapeHtml(star.statusTone)}">
          <header>
            <div>
              <p class="context-line">${escapeHtml(star.label)}</p>
              <h2>${escapeHtml(star.title)}</h2>
            </div>
            <strong>${escapeHtml(star.status)}</strong>
          </header>
          <div class="star-detail-body">
            <div class="star-context">
              <span>Context Sally should remember</span>
              <p>${escapeHtml(star.context)}</p>
            </div>
            <div class="star-now">
              <div>
                <span>Current unlock</span>
                <strong>${escapeHtml(star.miniMilestone)}</strong>
              </div>
              <div>
                <span>Pressure point</span>
                <strong>${escapeHtml(star.blocker)}</strong>
              </div>
              <div>
                <span>Proof that moves confidence</span>
                <strong>${escapeHtml(star.proof)}</strong>
              </div>
            </div>
          </div>
          ${renderMilestoneList(star)}
        </article>
      `).join("")}
    </section>

    <section class="two-column">
      <article class="insight-card">
        <p class="context-line">${escapeHtml(howToRead.kicker)}</p>
        <h2>${escapeHtml(howToRead.title)}</h2>
        <p>${escapeHtml(howToRead.body)}</p>
      </article>
      <article class="insight-card">
        <p class="context-line">${escapeHtml(hierarchy.kicker)}</p>
        <h2>${escapeHtml(hierarchy.title)}</h2>
        <div class="pattern-list">
          ${(hierarchy.items || []).map((item) => `<article><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.body)}</span></article>`).join("")}
        </div>
      </article>
    </section>
  `;
}

function renderSally() {
  const diagnosis = sallyRead.diagnosis || {};
  const warning = sallyRead.warning || {};
  const teamHeading = teamRead.heading || {};
  const recommended = teamRead.recommended_actions || {};
  return `
    <section class="sally-diagnosis">
      <article class="diagnosis-card span-2">
        <p class="context-line">${escapeHtml(diagnosis.kicker)}</p>
        <h2>${escapeHtml(diagnosis.title)}</h2>
        <p>${escapeHtml(diagnosis.body)}</p>
      </article>
      <article class="diagnosis-card warning pulse-card">
        <p class="context-line">${escapeHtml(warning.kicker)}</p>
        <h2>${escapeHtml(warning.title)}</h2>
        <p>${escapeHtml(warning.body)}</p>
      </article>
    </section>

    <section class="briefing-strip">
      ${(sallyRead.briefing_strip || []).map((item) => `
        <article>
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.title)}</strong>
          <p>${escapeHtml(item.body)}</p>
        </article>
      `).join("")}
    </section>

    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="context-line">${escapeHtml(teamHeading.kicker)}</p>
          <h2>${escapeHtml(teamHeading.title)}</h2>
        </div>
      </div>
      <div class="team-grid">
        ${team.map((person) => `
          <article class="person-card ${person.attention ? "needs-attention" : ""}">
            <div class="person-head">
              <div class="person-identity">
                <img src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.name)}" loading="lazy" />
                <div>
                  <strong>${escapeHtml(person.name)}</strong>
                  <span>${escapeHtml(person.role)}</span>
                </div>
              </div>
              <em>${escapeHtml(person.pulse)}</em>
            </div>
            <dl class="diagnostic-dl">
              <div><dt>What is working</dt><dd>${escapeHtml(person.strength)}</dd></div>
              <div><dt>Pattern to tighten</dt><dd>${escapeHtml(person.weakness)}</dd></div>
              <div><dt>Next move that raises control</dt><dd>${escapeHtml(person.nextMove)}</dd></div>
            </dl>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="two-column">
      <article class="insight-card">
        <p class="context-line">Recursive patterns</p>
        <h2>Patterns To Break</h2>
        <div class="pattern-list">
          ${patterns.map((pattern) => `
            <article class="${pattern.heat === "hot" ? "is-hot" : ""}">
              <strong>${escapeHtml(pattern.name)}</strong>
              <span>${escapeHtml(pattern.signal)}</span>
              <em>${escapeHtml(pattern.action)}</em>
            </article>
          `).join("")}
        </div>
      </article>
      <article class="insight-card">
        <p class="context-line">${escapeHtml(recommended.kicker)}</p>
        <h2>${escapeHtml(recommended.title)}</h2>
        <ol class="number-list">
          ${(recommended.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ol>
      </article>
    </section>
  `;
}

function renderActions() {
  const red = filteredActions(actions.filter((action) => action.status === "Critical"));
  const heading = pressureQueue.heading || {};
  const summary = pressureQueue.summary || [];
  return `
    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="context-line">${escapeHtml(heading.kicker)}</p>
          <h2>${escapeHtml(formatTemplate(heading.title_template, { count: red.length }))}</h2>
        </div>
      </div>
      <p class="section-intro">${escapeHtml(heading.intro)}</p>
      ${summaryMarkup(summary)}
      <div class="action-queue">${red.map(actionMini).join("") || emptyState()}</div>
    </section>
  `;
}

function laneStatus(laneActions) {
  if (laneActions.some((action) => action.status === "Critical")) return "Critical";
  if (laneActions.some((action) => action.status === "High")) return "High";
  if (laneActions.some((action) => action.status === "Open")) return "Open";
  return "Monitor";
}

function renderWorkstreams() {
  const laneItems = (controlLanes.items || []).filter(matchesSearch);
  const heading = controlLanes.heading || {};
  const criticalLane = laneItems.find(({ status }) => status === "Critical") || laneItems[0];
  const summary = (controlLanes.summary || []).map((item) => {
    if (item.value_template) return { label: item.label, value: formatTemplate(item.value_template, { count: laneItems.length }) };
    if (item.value_source === "most_exposed_lane") return { label: item.label, value: criticalLane ? criticalLane.lane : "No exposed lane in current filter." };
    return item;
  });

  return `
    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="context-line">${escapeHtml(heading.kicker)}</p>
          <h2>${escapeHtml(heading.title)}</h2>
        </div>
      </div>
      <p class="section-intro">${escapeHtml(heading.intro)}</p>
      ${summaryMarkup(summary)}
    </section>
    <section class="lane-grid">
      ${laneItems.map(({ lane, related_tasks: relatedTasks = [], status, current_blocker: currentBlocker, next_proof: nextProof, owner_focus: ownerFocus }) => {
        const laneActions = relatedTasks.map((id) => actions.find((action) => action.id === id)).filter(Boolean);
        return `
          <article class="lane-card">
            <div class="lane-head">
              <span class="status-dot ${status.toLowerCase()}"></span>
              <div>
                <p class="context-line">${escapeHtml(status)} lane</p>
                <h2>${escapeHtml(lane)}</h2>
              </div>
            </div>
            <dl class="diagnostic-dl">
              <div><dt>Current blocker</dt><dd>${escapeHtml(currentBlocker)}</dd></div>
              <div><dt>Next proof</dt><dd>${escapeHtml(nextProof)}</dd></div>
              <div><dt>Owner focus</dt><dd>${escapeHtml(ownerFocus)}</dd></div>
            </dl>
            <div class="lane-actions">
              ${laneActions.map((action) => `<button data-action="${escapeHtml(action.id)}" type="button">${escapeHtml(action.id)} ${escapeHtml(action.workstream)}</button>`).join("")}
            </div>
          </article>
        `;
      }).join("") || emptyState()}
    </section>
  `;
}

function renderEvidence() {
  const rows = (proofLedger.records || []).filter(matchesSearch);
  const heading = proofLedger.heading || {};
  const summary = (proofLedger.summary || []).map((item) => (
    item.value_template ? { label: item.label, value: formatTemplate(item.value_template, { count: rows.length }) } : item
  ));
  return `
    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="context-line">${escapeHtml(heading.kicker)}</p>
          <h2>${escapeHtml(formatTemplate(heading.title_template, { count: rows.length }))}</h2>
        </div>
      </div>
      <p class="section-intro">${escapeHtml(heading.intro)}</p>
      ${summaryMarkup(summary)}
      <div class="table-shell evidence-shell">
        <table>
          <thead>
            <tr>
              <th>Record needed</th>
              <th>Owner</th>
              <th>Due / test</th>
              <th>Why it matters</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((record) => `
              <tr data-action="${escapeHtml(record.related_task)}">
                <td><strong>${escapeHtml(record.record_needed)}</strong><br>${escapeHtml(record.evidence_required)}</td>
                <td>${escapeHtml(record.owner)}</td>
                <td>${escapeHtml(record.due)}</td>
                <td>${escapeHtml(record.why_it_matters)}</td>
                <td><span class="status-label ${statusClass(record.status)}">${escapeHtml(record.status)}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderMeetings() {
  const heading = meetingIntelligence.heading || {};
  const summary = meetingIntelligence.summary || [];
  const closedHeading = meetingIntelligence.closed_cycle_heading || {};
  const nextTest = meetingIntelligence.next_meeting_test || {};
  return `
    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="context-line">${escapeHtml(heading.kicker)}</p>
          <h2>${escapeHtml(heading.title)}</h2>
        </div>
      </div>
      <p class="section-intro">${escapeHtml(heading.intro)}</p>
      ${summaryMarkup(summary)}
    </section>

    <section class="meeting-cycle">
      ${meetings.map((meeting) => `
        <article>
          <time>${escapeHtml(meeting.date)}</time>
          <strong>${escapeHtml(meeting.title)}</strong>
          <span>${escapeHtml(meeting.type)}</span>
          <p>${escapeHtml(meeting.summary)}</p>
          <em>${escapeHtml(meeting.risk)}</em>
        </article>
      `).join("")}
    </section>

    <section class="two-column">
      <article class="insight-card">
        <p class="context-line">${escapeHtml(closedHeading.kicker)}</p>
        <h2>${escapeHtml(closedHeading.title)}</h2>
        <div class="pattern-list">
          ${closedCycleItems.map((item) => `<article><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.body)}</span></article>`).join("")}
        </div>
      </article>
      <article class="insight-card">
        <p class="context-line">${escapeHtml(nextTest.kicker)}</p>
        <h2>${escapeHtml(nextTest.title)}</h2>
        <div class="pattern-list">
          ${(nextTest.items || []).map((item) => `<article><strong>${escapeHtml(item)}</strong><span>Must not return as soft progress.</span></article>`).join("")}
        </div>
      </article>
    </section>
  `;
}

function emptyState() {
  return `<article class="empty-state"><strong>No matching items</strong><span>Clear the search to restore the current view.</span></article>`;
}

function renderActiveView() {
  setChrome();
  const renderers = {
    dashboard: renderDashboard,
    northstar: renderNorthStar,
    sally: renderSally,
    actions: renderActions,
    workstreams: renderWorkstreams,
    evidence: renderEvidence,
    meetings: renderMeetings
  };
  viewContent.innerHTML = renderers[activeView]();
  bindActionButtons();
}

function bindActionButtons() {
  viewContent.querySelectorAll("[data-action]").forEach((element) => {
    element.addEventListener("click", () => showAction(element.dataset.action));
  });
  viewContent.querySelectorAll("[data-view-target]").forEach((element) => {
    element.addEventListener("click", () => {
      activeView = element.dataset.viewTarget;
      renderActiveView();
      document.querySelector("#viewContent").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function showAction(id) {
  const action = actions.find((item) => item.id === id);
  if (!action) return;

  document.querySelector("#dialogSource").textContent = action.source;
  document.querySelector("#dialogTitle").textContent = `${action.id} | ${action.workstream}`;
  document.querySelector("#dialogOwner").textContent = action.owner;
  document.querySelector("#dialogBlocker").textContent = action.blocker;
  document.querySelector("#dialogEvidence").textContent = action.evidence;
  document.querySelector("#dialogEscalation").textContent = action.escalation;
  dialog.showModal();
}

function dismissCover() {
  document.body.classList.add("cover-dismissed");
  coverScreen?.setAttribute("aria-hidden", "true");
  enterCockpit?.blur();
}

function showCover() {
  document.body.classList.remove("cover-dismissed");
  coverScreen?.removeAttribute("aria-hidden");
  if (accessCode) accessCode.value = "";
  window.setTimeout(() => accessEmail?.focus(), 0);
}

function normaliseEmail(value) {
  return value.trim().toLowerCase();
}

function findAuthorisedUser(email, code) {
  return authorisedUsers.find((user) => (
    user.email.toLowerCase() === normaliseEmail(email) && user.code === code.trim()
  ));
}

function readAccessSession() {
  try {
    return JSON.parse(sessionStorage.getItem(accessSessionKey) || "null");
  } catch {
    return null;
  }
}

function writeAccessSession(user) {
  const now = Date.now();
  sessionStorage.setItem(accessSessionKey, JSON.stringify({
    email: user.email,
    name: user.name,
    issuedAt: now,
    lastActive: now
  }));
  accessSessionActive = true;
}

function clearAccessSession() {
  sessionStorage.removeItem(accessSessionKey);
  accessSessionActive = false;
}

function isSessionStillValid(session) {
  if (!session?.email || !session?.lastActive) return false;
  const userStillAuthorised = authorisedUsers.some((user) => user.email.toLowerCase() === normaliseEmail(session.email));
  return userStillAuthorised && Date.now() - Number(session.lastActive) < accessInactivityMs;
}

function expireAccessSession(message = "Your cockpit session expired. Please log in again.") {
  clearAccessSession();
  showCover();
  setAccessError(message);
}

function refreshAccessActivity() {
  if (!accessSessionActive) return;
  const session = readAccessSession();
  if (!isSessionStillValid(session)) {
    expireAccessSession();
    return;
  }
  session.lastActive = Date.now();
  sessionStorage.setItem(accessSessionKey, JSON.stringify(session));
}

function checkAccessSessionExpiry() {
  if (!accessSessionActive) return;
  if (!isSessionStillValid(readAccessSession())) expireAccessSession();
}

function restoreAccessSession() {
  const session = readAccessSession();
  if (!isSessionStillValid(session)) {
    clearAccessSession();
    return;
  }
  accessSessionActive = true;
  dismissCover();
  refreshAccessActivity();
}

function setAccessError(message = "") {
  if (!accessError) return;
  accessError.textContent = message;
}

function handleAccessSubmit(event) {
  event.preventDefault();
  const email = accessEmail?.value || "";
  const code = accessCode?.value || "";

  if (!email.trim() || !code.trim()) {
    setAccessError("Enter your email address and secret code.");
    return;
  }

  const user = findAuthorisedUser(email, code);
  if (!user) {
    setAccessError("Access details not recognised for this cockpit.");
    accessCode?.select();
    return;
  }

  setAccessError("");
  writeAccessSession(user);
  dismissCover();
}

function handleAccessKeydown(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();
  accessForm?.requestSubmit();
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeView = button.dataset.view;
    renderActiveView();
    closeMobileNav();
  });
});

metricCards.forEach((card) => {
  card.addEventListener("click", () => {
    const metric = card.dataset.metric;
    activeView = metric === "evidence" ? "evidence" : metric === "closed" ? "meetings" : "actions";
    renderActiveView();
    document.querySelector("#viewContent").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

searchInput.addEventListener("input", renderActiveView);
closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
accessForm?.addEventListener("submit", handleAccessSubmit);
accessCode?.addEventListener("keydown", handleAccessKeydown);
menuToggle?.addEventListener("click", () => {
  setMobileNav(!document.body.classList.contains("nav-open"));
});
drawerClose?.addEventListener("click", closeMobileNav);
navScrim?.addEventListener("click", closeMobileNav);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileNav();
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMobileNav();
});
activityEvents.forEach((eventName) => {
  window.addEventListener(eventName, refreshAccessActivity, { passive: true });
});
window.setInterval(checkAccessSessionExpiry, 60 * 1000);

async function initCockpit() {
  try {
    await loadCockpitContent();
    applyShellContent();
    renderCounts();
    renderActiveView();
    restoreAccessSession();
  } catch (error) {
    renderLoadError(error);
  }
}

initCockpit();
