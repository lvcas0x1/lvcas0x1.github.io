// Icons: Lucide (ISC License, https://lucide.dev)
const ICONS = {
  camera: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  record: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="10"/>',
  down: '<circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  keyboard: '<path d="M10 8h.01M12 12h.01M14 8h.01M16 12h.01M18 8h.01M6 8h.01M7 16h10M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  repo: '<path d="M18 19a5 5 0 0 1-5-5v8"/><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><circle cx="20" cy="19" r="2"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  wall: '<path d="M12 9v1.258"/><path d="M16 3v5.46"/><path d="M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75"/><path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z"/><path d="M3 15h7"/><path d="M3 9h12.142"/><path d="M8 15v6"/><path d="M8 3v6"/>',
  juice: '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/><path d="m12 8 1-6h2"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
};

const profile = `https://github.com/${SITE.user}`;

function icon(name) {
  const box = document.createElement("span");
  box.className = "icon";
  box.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.repo}</svg>`;
  return box;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(text, href, name, iconName) {
  const a = el("a");
  a.href = href;
  if (iconName) a.append(icon(iconName));
  a.append(text, el("span", "sr", ` ${name}`));
  return a;
}

function downloadUrl(project) {
  const base = SITE.downloadBase.replace(/\/+$/, "");
  return base ? `${base}/${project.download}` : `${profile}/${project.repo}/releases/latest`;
}

function card(project) {
  const li = el("li", "card");
  li.dataset.type = project.type;
  const links = el("div", "links");
  if (project.download) links.append(link("Download", downloadUrl(project), project.name, "download"));
  if (project.page) links.append(link("Open page", project.page, project.name));
  links.append(link("Source", `${profile}/${project.repo}`, project.name));
  li.append(icon(project.icon), el("h3", "", project.name), el("p", "kind", project.label || project.type), el("p", "", project.description), links);
  return li;
}

// Labs: what it is, how the parts connect, what is inside, and how to run it
function lab(item) {
  const article = el("article", "lab");

  const intro = el("div", "lab-intro");
  const text = el("div");
  text.append(el("h3", "", item.name), el("p", "lab-tagline", item.tagline));
  const side = el("div");
  const actions = el("div", "actions");
  const source = link("View source", `${profile}/${item.repo}`, item.name);
  source.className = "button";
  actions.append(source);
  side.append(el("p", "", item.description), actions);
  intro.append(text, side);

  const flow = el("ol", "flow");
  for (const step of item.flow) {
    const li = el("li", step.main ? "main" : "");
    li.append(icon(step.icon), el("strong", "", step.name), el("span", "", step.role));
    flow.append(li);
  }

  const parts = el("ul", "parts");
  for (const part of item.parts) {
    const li = el("li");
    const body = el("div");
    body.append(el("h5", "", part.name), el("p", "", part.text));
    li.append(icon(part.icon), body);
    parts.append(li);
  }

  const run = el("div", "run");
  const about = el("div");
  about.append(el("h4", "", "Run it"), el("p", "", item.needs));
  const commands = el("dl");
  for (const [command, meaning] of item.commands) {
    const row = el("div");
    const dt = el("dt");
    dt.append(el("code", "", command));
    row.append(dt, el("dd", "", meaning));
    commands.append(row);
  }
  run.append(about, commands);

  article.append(intro, flow, el("h4", "", "What’s inside"), parts, run);
  return article;
}
document.getElementById("lab-list").append(...LABS.map(lab));

// Projects and filter
const cards = document.getElementById("cards");
cards.append(...PROJECTS.map(card));

const filter = document.getElementById("filter");
const types = ["All", ...new Set(PROJECTS.map((p) => p.type))];
filter.hidden = types.length < 3; // One type only: nothing to filter
for (const type of types) {
  const button = el("button", "", type);
  button.type = "button";
  button.setAttribute("aria-pressed", String(type === "All"));
  button.addEventListener("click", () => {
    for (const b of filter.children) b.setAttribute("aria-pressed", String(b === button));
    for (const c of cards.children) c.hidden = type !== "All" && c.dataset.type !== type;
  });
  filter.append(button);
}

// Contribution graph. If the image service is down, show a link to the profile instead.
const graph = document.getElementById("graph");
graph.addEventListener("error", () => {
  document.getElementById("graph-box").hidden = true;
  document.getElementById("graph-fallback").hidden = false;
});
// On phones the graph scrolls sideways, so start at the newest months.
graph.addEventListener("load", () => {
  const box = document.getElementById("graph-box");
  box.scrollLeft = box.scrollWidth;
});
graph.src = `https://ghchart.rshah.org/6E57E0/${SITE.user}`;

// Light and dark. Follows the system until the visitor picks one.
const root = document.documentElement;
const toggle = document.getElementById("theme");
const system = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : system.matches);
const sync = () => toggle.setAttribute("aria-label", isDark() ? "Use light theme" : "Use dark theme");
toggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  sync();
});
system.addEventListener("change", sync);
sync();
