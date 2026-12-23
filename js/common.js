// Helpers shared by every page.
const $ = (selector) => document.querySelector(selector);

// Every value put into HTML goes through esc().
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

const categoryOf = (id) => CATEGORIES.find((c) => c.id === id);
const glyph = (c) => `<span class="glyph" aria-hidden="true">${esc(c.glyph)}</span>`;

// The security policy blocks inline style attributes, so sizes are set from data-* here.
function applySizes(root) {
  root.querySelectorAll("[data-width]").forEach((el) => { el.style.width = el.dataset.width + "%"; });
  root.querySelectorAll("[data-left]").forEach((el) => { el.style.left = el.dataset.left + "%"; });
  root.querySelectorAll("[data-flex]").forEach((el) => { el.style.flexGrow = el.dataset.flex; });
  root.querySelectorAll("[data-shade]").forEach((el) => { el.style.setProperty("--k", el.dataset.shade + "%"); });
}

const meter = (label, value) => value == null ? "" :
  `<span class="meter" role="img" aria-label="${label} ${value} / 5">${label}<i>${
    [1, 2, 3, 4, 5].map((i) => `<b${i <= value ? ' class="on"' : ""}></b>`).join("")}</i></span>`;

const tilesHtml = () => CATEGORIES.map((c) =>
  `<a class="tile" data-cat="${c.id}" href="courses.html?c=${c.id}">${glyph(c)}<h3>${esc(c.name)}</h3>
   <span class="small muted">${COURSES.filter((x) => x.cat === c.id).length} 門課</span></a>`).join("");
