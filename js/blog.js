$("#tiles").innerHTML = tilesHtml();

$("#posts").innerHTML = TERMS.map((term) => {
  const courses = COURSES.filter((c) => c.term === term.id);
  const reviews = courses.filter((c) => c.review).length;
  return `<li><a href="courses.html?t=${term.id}"><span class="muted">${esc(term.label)}</span><h3>${esc(term.id)} 交大光電 修課心得</h3>
    <span class="small muted">${courses.length} 門課，${reviews ? `${reviews} 篇心得` : "心得待補"}</span></a></li>`;
}).join("");

$("#ocw").innerHTML = SELF_STUDY.map((s) =>
  `<li><strong>${esc(s.term)}</strong><span>${esc(s.name)}（${esc(s.teacher)}）</span></li>`).join("");

$("#quests").innerHTML = QUESTS.items.map((q) => `<div><span>${esc(q.label)}<em>${q.value}%</em></span>
  <div class="bar" role="img" aria-label="${esc(q.label)} ${q.value}%"><b data-width="${q.value}"></b><u data-left="${QUESTS.baseline}"></u></div>
  <p class="small muted">${esc(q.note)}</p></div>`).join("");
$("#quest-note").textContent = `100% = 大四畢業，虛線為二上應有的 ${QUESTS.baseline}%。`;
applySizes($("#quests"));
