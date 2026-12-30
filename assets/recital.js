/* 율림피아노 연주회 순서지 공통 기능 — 각 회차 폴더의 program.js(INFO, VIDEOS, PART1, PART2)를 읽어 화면을 그립니다. */
(function(){
const esc = s => String(s).replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
const todo = txt => `<span class="todo">${txt || "추후 안내"}</span>`;
const $ = id => document.getElementById(id);

const STAGES = [...PART1.map(s=>({...s,part:1})), ...PART2.map(s=>({...s,part:2}))];
STAGES.forEach((s,i)=>s.no=i+1);

/* 표지 */
$("slogan").textContent = INFO.slogan;
$("fDate").innerHTML = esc(INFO.date) + (INFO.dateNote ? `<small>${esc(INFO.dateNote)}</small>` : "");
$("fPlace").innerHTML = esc(INFO.place) + `<small>${esc(INFO.address)}</small>`;
$("fParking").innerHTML = INFO.parking ? esc(INFO.parking) : todo();
$("fPhone").innerHTML = (INFO.phone ? `<a href="tel:${INFO.phone.replace(/[^0-9]/g,"")}">${esc(INFO.phone)}</a>` : todo())
  + (INFO.instagram ? `<small><a href="https://www.instagram.com/${encodeURIComponent(INFO.instagram)}/" target="_blank" rel="noopener">인스타그램 @${esc(INFO.instagram)} ↗</a></small>` : "");
$("mapBtn").href = "https://map.naver.com/p/search/" + encodeURIComponent(INFO.address);
$("breakLen").textContent = INFO.breakLen;
const players = new Set(STAGES.flatMap(s=>s.who).filter(n=>n!=="선생님"));
$("sPlayers").textContent = players.size;
$("sStages").textContent = STAGES.length;
$("sPieces").textContent = STAGES.reduce((a,s)=>a+s.pieces.length,0);

/* 프로그램 */
/* 사진: 구글 드라이브 공유 링크 → 이미지 주소 */
const PHOTO_MAP = (typeof PHOTOS === "object" && PHOTOS) || {};
function photoURL(name){
  const link = (PHOTO_MAP[name] || "").trim();
  if(!link) return "";
  const m = link.match(/\/d\/([\w-]{10,})/) || link.match(/[?&]id=([\w-]{10,})/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w400` : link;
}
const initial = name => name.length >= 3 ? name.slice(1) : name;
function faceHTML(name, cls){
  const url = photoURL(name);
  return `<span class="${cls}" aria-hidden="true" data-ini="${esc(initial(name))}">${url
    ? `<img src="${esc(url)}" alt="" loading="lazy" referrerpolicy="no-referrer">`
    : esc(initial(name))}</span>`;
}
/* 사진을 불러오지 못하면 이름 글자로 대체 */
document.addEventListener("error", e=>{
  const img = e.target;
  if(img.tagName === "IMG" && img.parentElement && img.parentElement.dataset.ini !== undefined){
    const box = img.parentElement; box.textContent = box.dataset.ini;
  }
}, true);

function nameBtn(n){
  if(n==="선생님") return `<span class="teacher">선생님</span>`;
  return `<button class="kid" type="button" data-name="${esc(n)}">${faceHTML(n,"face")}<span class="nm">${esc(n)}</span><span class="play" aria-hidden="true"></span></button>`;
}
function stageHTML(s){
  const tag = s.kind==="fin" ? '<span class="tag fin">피날레</span>' : s.kind==="duo" ? `<span class="tag duo">${s.who.length>2?"트리오":"듀엣"}</span>` : "";
  const who = s.who.map(nameBtn).join('<span class="amp">·</span>');
  const pcs = s.pieces.map(p=>`
    <div class="piece">
      <span class="t">${esc(p.t)}</span>
      ${p.c?`<span class="c">${esc(p.c)}</span>`:""}
    </div>`).join("");
  return `<li class="item" data-names="${esc(s.who.join(" "))}" id="no${s.no}">
    <div class="no">${String(s.no).padStart(2,"0")}</div>
    <div><div class="who">${who}${tag}</div><div class="pieces">${pcs}</div></div>
  </li>`;
}
$("list1").innerHTML = STAGES.filter(s=>s.part===1).map(stageHTML).join("");
$("list2").innerHTML = STAGES.filter(s=>s.part===2).map(stageHTML).join("");

/* 학원 소개 */
$("aboutText").innerHTML = INFO.about ? `<p>${esc(INFO.about)}</p>` : `<p>율림피아노는 매년 연주회를 열어 아이들이 무대에 설 기회를 만들고 있습니다. 올해로 열두 번째 무대입니다.</p>`;
$("history").innerHTML = INFO.history.map((h,i,a)=>`<li class="${i===a.length-1?"now":""}"><div class="y">${h[0]?esc(h[0]):todo("연도")}</div><div class="t">${esc(h[1])}</div></li>`).join("");
$("links").innerHTML = `
  <a class="link-row" target="_blank" rel="noopener" href="${INFO.instagram?"https://www.instagram.com/"+encodeURIComponent(INFO.instagram)+"/":"#about"}">
    <span class="ic ig">IG</span>
    <div><b>인스타그램 ${INFO.instagram?"@"+esc(INFO.instagram):""}</b><span>${INFO.instagram?"오늘 연주회 사진과 영상이 올라옵니다":"계정 주소 추후 안내"}</span></div><em>↗</em>
  </a>
  ${INFO.phone?`<a class="link-row" href="tel:${INFO.phone.replace(/[^0-9]/g,"")}"><span class="ic ph">☎</span><div><b>상담 문의</b><span>${esc(INFO.phone)}</span></div><em>↗</em></a>`:""}
  <a class="link-row" target="_blank" rel="noopener" href="https://map.naver.com/p/search/${encodeURIComponent(INFO.address)}">
    <span class="ic mp">N</span><div><b>공연장 위치</b><span>${esc(INFO.place)} · ${esc(INFO.address)}</span></div><em>↗</em>
  </a>`;

/* 연주자 카드 */
const app = $("app");
let lastFocus = null;
function openSheet(name){
  const mine = STAGES.filter(s=>s.who.includes(name));
  const av = $("sAv"); av.outerHTML = faceHTML(name,"sheet-av").replace('class="sheet-av"','class="sheet-av" id="sAv"');
  $("sName").textContent = name;
  $("sMeta").textContent = mine.map(s=>`${s.part}부 ${s.no}번`).join(" · ");
  $("sStage").innerHTML = mine.map(s=>`<li><span class="n">${String(s.no).padStart(2,"0")}</span><div>${s.pieces.map(p=>`<b>${esc(p.t)}</b>`).join("")}<span>${s.who.length>1?"함께: "+esc(s.who.filter(n=>n!==name).join(", ")):"독주"}</span></div></li>`).join("");
  const v = $("sVideo");
  if(VIDEOS[name]){ v.href = VIDEOS[name]; v.textContent = "▶ 소개 영상 보기"; v.removeAttribute("aria-disabled"); }
  else { v.href = "#"; v.textContent = "소개 영상 준비 중"; v.setAttribute("aria-disabled","true"); }
  lastFocus = document.activeElement;
  app.classList.add("open");
  $("sClose").focus();
}
function closeSheet(){ app.classList.remove("open"); if(lastFocus) lastFocus.focus(); }
document.addEventListener("click", e=>{ const b=e.target.closest(".kid"); if(b) openSheet(b.dataset.name); });
$("scrim").addEventListener("click", closeSheet);
$("sClose").addEventListener("click", closeSheet);
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeSheet(); });

/* 내 아이 찾기 */
const items = [...document.querySelectorAll(".item")];
$("q").addEventListener("input", e=>{
  const q = e.target.value.trim();
  let hits = [];
  items.forEach(li=>{
    const ok = !q || li.dataset.names.includes(q);
    li.classList.toggle("dim", !!q && !ok);
    li.classList.toggle("hit", !!q && ok);
    if(q && ok) hits.push(li);
  });
  $("findMsg").textContent = !q ? "" : hits.length ? `${hits.map(h=>h.id.slice(2)+"번").join(", ")} 무대에 나와요` : "이름을 찾지 못했어요";
  if(hits[0]) hits[0].scrollIntoView({block:"center"});
});

/* 링크 복사 */
$("copyBtn").addEventListener("click", async ()=>{
  try { await navigator.clipboard.writeText(location.href); $("copyMsg").textContent = "링크를 복사했어요."; }
  catch(_) { $("copyMsg").textContent = "복사가 막혀 있어요. 주소창의 링크를 길게 눌러 복사해 주세요."; }
});

/* 현재 섹션 탭 강조 */
const tabs = [...document.querySelectorAll(".tabs a")];
const secs = tabs.map(t=>$(t.dataset.sec));
function markTab(){
  const y = window.scrollY + 130; let cur = -1;
  secs.forEach((s,i)=>{ if(s.offsetTop <= y) cur = i; });
  tabs.forEach((t,i)=>t.classList.toggle("on", i===cur));
}
window.addEventListener("scroll", markTab, {passive:true});
markTab();

/* 회차 제목 */
$("cover").dataset.ed = INFO.edition;
document.title = `율림피아노 제${INFO.edition}회 연주회`;
$("edTitle").innerHTML = `제${INFO.edition}회<br>율림피아노 연주회`;
$("edLine").textContent = `YULLIM PIANO · THE ${INFO.edition}TH RECITAL`;
})();
