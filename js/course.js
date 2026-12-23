// "小考 40%、期中考 30%…" -> [["小考", 40], …]; null unless the parts add up to exactly 100.
function gradingParts(text) {
  const parts = [...String(text ?? "").split(/。|〔|加分/)[0].matchAll(/([^、：%]+?)\s*(\d+)%/g)]
    .map(([, name, percent]) => [name.replace(/^[（(][^）)]*[）)]/, "").replace(/（.*$/, "").trim(), Number(percent)]);
  const total = parts.reduce((sum, [, percent]) => sum + percent, 0);
  return parts.length > 1 && total === 100 && parts.every(([name]) => name) ? parts : null;
}

function gradingBar(text) {
  const parts = gradingParts(text);
  if (!parts) return "";
  const shade = (i) => Math.round(100 - (i * 70) / (parts.length - 1));
  return `<div class="split" aria-hidden="true">${parts.map(([, p], i) => `<span data-flex="${p}" data-shade="${shade(i)}"></span>`).join("")}</div>
    <div class="legend">${parts.map(([name, p], i) => `<span><i data-shade="${shade(i)}"></i>${esc(name)} ${p}%</span>`).join("")}</div>`;
}

const block = (title, text, extra = "") => text ? `<section><h2>${title}</h2>${extra}<p>${esc(text)}</p></section>` : "";

function courseHtml(c) {
  const category = categoryOf(c.cat);
  const siblings = COURSES.filter((x) => x.cat === c.cat);
  const at = siblings.indexOf(c);
  const link = (x, label) => x ? `<a href="course.html?id=${encodeURIComponent(x.id)}">${label}：${esc(x.name)}</a>` : "<span></span>";
  const facts = [["選別", c.type], ["開課單位", c.unit], ["總成績", c.grade]].filter(([, v]) => v);
  return `<p class="crumb small"><a href="courses.html">修課心得</a> / <a href="courses.html?c=${c.cat}">${esc(category.name)}</a></p>
    <header class="d-head"><div><h1>${esc(c.name)}</h1><p class="lede">${esc(c.term)}${c.teacher ? `，${esc(c.teacher)}` : ""}</p>
      <span class="meters">${meter("涼", c.cool)}${meter("甜", c.sweet)}</span></div>${glyph(category)}</header>
    <div class="d-grid"><div class="d-main">
      ${block("心得", c.review || (c.grade ? "心得待補。" : "這門課還在進行中，學期結束後補上。"))}
      ${block("授課內容", c.content)}${block("上課方式", c.method)}${block("評分方式", c.grading, gradingBar(c.grading))}</div>
      <aside class="d-side"><dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></aside></div>
    <nav class="pager" aria-label="同類別課程">${link(siblings[at - 1], "上一門")}${link(siblings[at + 1], "下一門")}</nav>`;
}

const course = COURSES.find((c) => c.id === new URLSearchParams(location.search).get("id"));
const mount = $("#course");
if (course) {
  document.title = `${course.name} ${course.term} 修課心得 | 郭紹安`;
  mount.dataset.cat = course.cat;
  mount.innerHTML = courseHtml(course);
  applySizes(mount);
} else {
  mount.innerHTML = `<section class="sec"><h1 class="page">找不到這門課</h1><a class="btn" href="courses.html">回課程列表</a></section>`;
}
