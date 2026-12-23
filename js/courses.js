// Filters live in the address bar, so a filtered view can be shared and Back works.
const params = new URLSearchParams(location.search);
const pick = (value, allowed) => allowed.includes(value) ? value : "";
const state = {
  c: pick(params.get("c"), CATEGORIES.map((c) => c.id)),
  t: pick(params.get("t"), TERMS.map((t) => t.id)),
  s: pick(params.get("s"), ["cool", "sweet"]),
  q: params.get("q") || "",
  r: params.get("r") === "1" ? "1" : "",
};

const query = (changes = {}) => {
  const next = new URLSearchParams(Object.entries({ ...state, ...changes }).filter(([, v]) => v));
  return next.size ? `?${next}` : "";
};

const cardHtml = (c) => `<a class="card" data-cat="${c.cat}" href="course.html?id=${encodeURIComponent(c.id)}">
  <div class="card-top"><h3>${esc(c.name)}</h3>${c.grade ? `<span class="grade">${esc(c.grade)}</span>` : ""}</div>
  <span class="small muted">${esc(c.term)}${c.teacher ? `，${esc(c.teacher)}` : ""}</span>
  ${c.cool != null || c.sweet != null ? `<span class="meters">${meter("涼", c.cool)}${meter("甜", c.sweet)}</span>` : ""}
  <span class="small excerpt${c.review ? "" : " muted"}">${c.review ? esc(c.review) : c.grade ? "心得待補" : "進行中，心得等學期結束"}</span></a>`;

const cards = (list) => `<div class="cards">${list.map(cardHtml).join("")}</div>`;

function render() {
  const words = state.q.trim().toLowerCase();
  // Everything except the category, so the rail counts match what a click will show.
  const found = COURSES.filter((c) => (!state.t || c.term === state.t) && (!state.r || c.review) &&
    (!words || [c.name, c.teacher, c.unit, c.review].join(" ").toLowerCase().includes(words)));
  const list = found.filter((c) => !state.c || c.cat === state.c);

  $("#rail").innerHTML = [{ id: "", glyph: "全", name: "全部課程" }, ...CATEGORIES].map((c) =>
    `<a href="courses.html${esc(query({ c: c.id }))}" data-id="${c.id}"${c.id ? ` data-cat="${c.id}"` : ""}${state.c === c.id ? ' aria-current="true"' : ""}>
     ${glyph(c)}${esc(c.name)}<small>${found.filter((x) => !c.id || x.cat === c.id).length}</small></a>`).join("");

  $("#count").textContent = `${list.length} 門課`;
  $("#results").innerHTML = !list.length
    ? `<p>沒有符合的課程。</p><a class="btn gap-top" href="courses.html">清除篩選</a>`
    : state.s
      ? cards([...list].sort((a, b) => (b[state.s] ?? -1) - (a[state.s] ?? -1)))
      : CATEGORIES.map((c) => {
          const own = list.filter((x) => x.cat === c.id);
          return own.length ? `<div class="cat-head" data-cat="${c.id}">${glyph(c)}<h2>${esc(c.name)}</h2><span class="muted">${own.length} 門</span></div>${cards(own)}` : "";
        }).join("");
}

function update(changes) {
  Object.assign(state, changes);
  try { history.replaceState(null, "", location.pathname + query()); } catch { /* opened as a local file */ }
  render();
}

$("#t").insertAdjacentHTML("beforeend", TERMS.map((t) => `<option value="${t.id}">${esc(t.id)} ${esc(t.label)}</option>`).join(""));
$("#q").value = state.q;
$("#t").value = state.t;
$("#s").value = state.s;
$("#r").setAttribute("aria-pressed", !!state.r);
$("#q").addEventListener("input", (e) => update({ q: e.target.value }));
$("#t").addEventListener("change", (e) => update({ t: e.target.value }));
$("#s").addEventListener("change", (e) => update({ s: e.target.value }));
$("#r").addEventListener("click", (e) => {
  update({ r: state.r ? "" : "1" });
  e.target.setAttribute("aria-pressed", !!state.r);
});
render();
$("#rail").scrollLeft = $("#rail [aria-current]").offsetLeft - $("#rail").offsetLeft;
