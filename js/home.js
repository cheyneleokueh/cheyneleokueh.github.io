const FILTERS = [["all", "全部"], ["edu", "學歷"], ["research", "研究"], ["leadership", "領導"], ["learning", "自學"]];
const FIRST = 7;
let filter = "all";
let expanded = false;

const detailsHtml = (details) => details.length ? `<details class="more"><summary>詳細</summary><div class="more-list">${
  details.map((d) => `${d.heading ? `<h4>${esc(d.heading)}</h4>` : ""}<ul>${
    d.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("")}</div></details>` : "";

function renderTimeline() {
  const matching = TIMELINE.filter((t) => filter === "all" || t.tag === filter);
  const list = expanded || filter !== "all" ? matching : matching.slice(0, FIRST);
  const years = [...new Set(list.map((t) => t.year))];
  $("#timeline").innerHTML = years.map((year) => `<div class="tl-group"><h3>${esc(year)}</h3><ul>${
    list.filter((t) => t.year === year).map((t) => `<li class="tl-item" tabindex="-1"><h3>${esc(t.title)}</h3>
      <span class="small muted">${esc(t.org)}，${esc(t.period)}</span>${detailsHtml(t.details)}</li>`).join("")}</ul></div>`).join("") +
    (list.length < matching.length ? `<button class="btn" type="button" id="show-all">顯示全部 ${matching.length} 項</button>` : "");
}

$("#tl-filter").innerHTML = FILTERS.map(([id, label]) =>
  `<button class="chip" type="button" data-filter="${id}" aria-pressed="${id === filter}">${label}</button>`).join("");
$("#tl-filter").addEventListener("click", (e) => {
  const button = e.target.closest("[data-filter]");
  if (!button) return;
  filter = button.dataset.filter;
  $("#tl-filter").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === button));
  renderTimeline();
});
$("#timeline").addEventListener("click", (e) => {
  if (e.target.id !== "show-all") return;
  expanded = true;
  renderTimeline();
  document.querySelectorAll(".tl-item")[FIRST].focus({ preventScroll: true });
});

renderTimeline();
$("#news").innerHTML = NEWS.map((n) => `<li><strong>${esc(n.date)}</strong><span>${esc(n.text)}</span></li>`).join("");
$("#all-courses").textContent = `看全部 ${COURSES.length} 門課`;
$("#tiles").innerHTML = tilesHtml();
