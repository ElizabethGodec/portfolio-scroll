/* Shared behaviour for every layout: content, cursor, clock, animations, windows.
   You normally won't need to edit this file — text lives in content.js. */
{
const S = window.SITE;
const BASE = document.documentElement.dataset.base || "";          // path to the assets folder
const A = p => BASE + "assets/" + p;
const esc = v => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;

/* ---------- little icons ---------- */
const ICON = {
  folder:'<svg class="folder-ico" viewBox="0 0 26 22" aria-hidden="true"><path d="M1 4a2 2 0 0 1 2-2h7l2 3h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#6f9cf0"/><path d="M1 8h24v11a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#93b8f7"/></svg>',
  logo:'<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 48h36a12 12 0 0 0 0-24 17 17 0 0 0-32-4A14 14 0 0 0 14 48z" fill="currentColor"/></svg>',
  wifi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.6" fill="currentColor"/></svg>',
  batt:'<svg viewBox="0 0 28 24" aria-hidden="true"><rect x="1" y="6" width="22" height="12" rx="3" stroke="currentColor" stroke-width="1.6" fill="none"/><rect x="3.5" y="8.5" width="14" height="7" rx="1.5" fill="currentColor"/><rect x="24" y="10" width="2.5" height="4" rx="1" fill="currentColor"/></svg>'
};
window.ICON = ICON;

/* ---------- section renderers (used by all layouts) ---------- */
const R = {
  about: () => `<div class="about-text">${S.about.map(p => `<p>${esc(p)}</p>`).join("")}
    <div class="edu"><strong>${esc(S.education.school)}</strong>${esc(S.education.college)}<br>${esc(S.education.degree)}<br>${esc(S.education.dates)}</div></div>`,
  skills: () => `<div class="skill-grid">${S.skills.map(g => `<div class="win reveal tilt"><div class="win-bar"><div class="lights"><i></i><i></i><i></i></div>${ICON.folder}<span>${esc(g.group)}</span></div>
    <div class="win-body"><div class="chips">${g.items.map(i => `<span class="chip">${esc(i)}</span>`).join("")}</div></div></div>`).join("")}</div>`,
  marquee: () => { const items = S.skills.flatMap(g => g.items).map(i => `<span>${esc(i)}</span>`).join("");
    return `<div class="marquee" aria-hidden="true"><div class="marquee-track">${items}${items}</div></div>`; },
  experience: () => `<ul class="xp">${S.experience.map(x => `<li class="reveal"><div class="top"><h3>${esc(x.role)}</h3><span class="dates">${esc(x.dates)}</span></div>
    <div class="org">${esc(x.org)} · ${esc(x.place)}</div><ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></li>`).join("")}</ul>`,
  projects: () => {
    const TYPES = [["all","All projects"],["programming","Programming"],["media","Media"]];
    const count = t => t === "all" ? S.projects.length : S.projects.filter(p => (p.type||[]).includes(t)).length;
    const label = {programming:"Programming", media:"Media"};
    return `<div class="seg" role="group" aria-label="Filter projects">${TYPES.map(([k,l],i) => `<button type="button" data-filter="${k}" aria-pressed="${i===0}">${l}<span>${count(k)}</span></button>`).join("")}</div>
    <div class="proj-grid">${S.projects.map(p => `<article class="win proj reveal tilt" data-types="${esc((p.type||[]).join(" "))}"><div class="win-bar"><div class="lights"><i></i><i></i><i></i></div><span class="fname">${esc(p.file)}</span></div>
    <div class="thumb"><img src="${esc(A(p.image))}" alt="${esc(p.title)} preview" loading="lazy">
      <div class="badges">${(p.type||[]).map(t => `<span class="badge ${esc(t)}">${esc(label[t]||t)}</span>`).join("")}</div></div>
    <div class="win-body"><h3>${esc(p.title)}</h3><div class="meta">${esc(p.dates)}</div><p>${esc(p.summary)}</p>
    <ul>${p.points.map(i => `<li>${esc(i)}</li>`).join("")}</ul><div class="chips">${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    ${p.link ? `<p style="margin-top:16px"><a class="pill" href="${esc(p.link)}" target="_blank" rel="noopener">View project</a></p>` : ""}</div></article>`).join("")}</div>
    <p class="proj-empty" hidden>Nothing here yet — more coming soon.</p>`;
  },
  facts: () => `<div class="notes">${S.facts.map(f => `<div class="note reveal"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("")}</div>`,
  nowplaying: () => `<div class="np"><div class="art" aria-hidden="true"></div><div><strong>${esc(S.nowPlaying.track)}</strong><small>${esc(S.nowPlaying.sub)}</small></div><div class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>`,
  contact: () => `<div class="mail"><div class="row"><b>To:</b><span>${esc(S.name)} &lt;${esc(S.email)}&gt;</span></div>
    <div class="row"><b>Subject:</b><span>Let's work together</span></div>
    <div class="msg">I'm open to internships, full-time roles and creative collaborations in web development, interactive media, and design. Say hi!</div>
    <div class="pills"><a class="pill primary" href="mailto:${esc(S.email)}">Email me</a>
    <button class="pill" type="button" data-copy="${esc(S.email)}">Copy email</button>
    <a class="pill" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
    <a class="pill" href="${esc(A(S.resume))}" target="_blank" rel="noopener">Resume (PDF)</a>
    ${S.github ? `<a class="pill" href="${esc(S.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}</div>
    <p style="margin-top:16px;color:var(--ink-soft);font-size:14px">${esc(S.email)}</p></div>`
};
window.RENDER = R;

/* fill every [data-render] slot, and simple [data-text]/[data-img]/[data-href] bindings */
document.querySelectorAll("[data-render]").forEach(el => { el.innerHTML = R[el.dataset.render](); });
document.querySelectorAll("[data-text]").forEach(el => { el.textContent = S[el.dataset.text]; });
document.querySelectorAll("[data-img]").forEach(el => { el.src = A(S.images[el.dataset.img]); });
document.querySelectorAll("[data-href]").forEach(el => { const k = el.dataset.href; el.href = k === "resume" ? A(S.resume) : k === "email" ? "mailto:" + S.email : S[k]; });
document.querySelectorAll("[data-icon]").forEach(el => { el.insertAdjacentHTML("afterbegin", ICON[el.dataset.icon]); });
const yr = document.getElementById("year"); if (yr) yr.textContent = new Date().getFullYear();

/* ---------- menu bar clock ---------- */
const clock = document.getElementById("clock");
const tick = () => { if (clock) clock.textContent = new Date().toLocaleString([], {weekday:"short", hour:"numeric", minute:"2-digit"}); };
tick(); setInterval(tick, 15000);

/* ---------- typewriter tagline ---------- */
document.querySelectorAll("[data-type]").forEach(el => {
  const txt = S[el.dataset.type] || el.dataset.type; el.textContent = "";
  const span = document.createElement("span"), caret = document.createElement("i");
  caret.className = "caret"; el.append(span, caret); el.setAttribute("aria-label", txt);
  if (reduce) { span.textContent = txt; return; }
  let i = 0; setTimeout(function step(){ span.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(step, 45 + Math.random()*55); }, 1200);
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.12});
window.observeReveal = root => (root || document).querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
observeReveal();

/* ---------- 3D tilt on cards ---------- */
if (fine && !reduce) document.addEventListener("pointermove", e => {
  document.querySelectorAll(".tilt").forEach(c => {
    const r = c.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { c.style.transform = ""; return; }
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-4px)`;
  });
});

/* ---------- copy email ---------- */
const toast = Object.assign(document.createElement("div"), {className:"toast", role:"status"}); document.body.append(toast);
window.showToast = msg => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => toast.classList.remove("show"), 2200); };
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); showToast("Email copied ✓"); } catch { showToast(b.dataset.copy); }
});

/* ---------- project filters (All / Programming / Media) ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-filter]"); if (!b) return;
  const wrap = b.closest(".seg").parentElement, f = b.dataset.filter;
  wrap.querySelectorAll("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
  let shown = 0;
  wrap.querySelectorAll(".proj").forEach(c => {
    const on = f === "all" || c.dataset.types.split(" ").includes(f);
    c.hidden = !on; if (on) { shown++; c.classList.add("in"); c.classList.remove("popin"); void c.offsetWidth; c.classList.add("popin"); }
  });
  const empty = wrap.querySelector(".proj-empty"); if (empty) empty.hidden = shown > 0;
});

/* ---------- draggable windows ---------- */
let zTop = 20;
window.bringFront = w => { w.style.zIndex = ++zTop; };
window.makeDraggable = (win, bounds) => {
  const bar = win.querySelector(".win-bar"); if (!bar) return;
  bar.classList.add("drag");
  win.addEventListener("pointerdown", () => bringFront(win));
  bar.addEventListener("pointerdown", e => {
    if (e.target.closest("button,a") || win.classList.contains("max")) return;
    if (matchMedia("(max-width:700px)").matches) return;
    const box = (bounds || win.offsetParent || document.body).getBoundingClientRect();
    const sx = e.clientX - win.offsetLeft, sy = e.clientY - win.offsetTop;
    bar.setPointerCapture(e.pointerId);
    const move = ev => {
      const x = Math.min(Math.max(ev.clientX - sx, -win.offsetWidth + 80), box.width - 80);
      const y = Math.min(Math.max(ev.clientY - sy, 0), box.height - 40);
      win.style.left = x + "px"; win.style.top = y + "px"; win.style.right = "auto"; win.style.bottom = "auto";
    };
    const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
    bar.addEventListener("pointermove", move); bar.addEventListener("pointerup", up);
  });
};
document.querySelectorAll(".win.draggable").forEach(w => makeDraggable(w));

/* ---------- custom cursor: "design-tool" arrow + selection box + moon trail ---------- */
if (fine && !reduce) {
  document.documentElement.classList.add("cur-on");
  const arrow = document.createElement("div");
  arrow.className = "cur";
  arrow.innerHTML = '<svg class="cur-arrow" viewBox="0 0 26 26" aria-hidden="true"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c9bf5"/><stop offset="1" stop-color="#2f63e0"/></linearGradient></defs><path d="M3 2l18 9.5-7.6 2.1L10 21z" fill="url(#cg)" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const box = document.createElement("div"); box.className = "cur-box"; box.innerHTML = "<i></i><i></i><i></i><i></i><span></span>";
  const cv = document.createElement("canvas"); cv.className = "trail";
  document.body.append(cv, box, arrow);
  const ctx = cv.getContext("2d"), svgA = arrow.querySelector("svg"), label = box.querySelector("span");
  let W, H, dpr = devicePixelRatio || 1, mx = -100, my = -100, lx = mx, ly = my, parts = [], target = null;
  const bx = {x:0, y:0, w:0, h:0};
  const size = () => { W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; cv.style.width = W+"px"; cv.style.height = H+"px"; ctx.setTransform(dpr,0,0,dpr,0,0); };
  size(); addEventListener("resize", size);
  const COLS = ["#7c9bf5", "#bdeeff", "#3f6ae6", "#fff6d6"];
  const spark = (x, y, n, burst) => { for (let i = 0; i < n; i++) {
    const a = Math.random()*Math.PI*2, s = burst ? 1.5 + Math.random()*3.5 : Math.random()*.6;
    parts.push({x, y, vx:Math.cos(a)*s, vy:Math.sin(a)*s + (burst?0:.3), life:1, r:burst ? 7 + Math.random()*5 : 5 + Math.random()*4, c:COLS[(parts.length + i) % COLS.length], rot:Math.random()*6, spin:(Math.random() - .5) * .06}); } };
  addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    const d = Math.hypot(mx - lx, my - ly);
    if (d > 22) { spark(mx, my, 1); lx = mx; ly = my; }
    target = e.target.closest("a,button,.chip,.pill,.desk-icon,.dock-item,input,[data-select]");
  });
  addEventListener("pointerdown", () => { svgA.classList.add("down"); spark(mx, my, 10, true); });
  addEventListener("pointerup", () => svgA.classList.remove("down"));
  document.addEventListener("pointerleave", () => { mx = my = -100; });
  const moon = (p) => { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.life; ctx.fillStyle = p.c;
    ctx.shadowColor = "rgba(160,200,255,.9)"; ctx.shadowBlur = 6;
    const r = p.r * (0.5 + p.life * 0.6) + 1.5;
    ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI/2, Math.PI/2, true); ctx.ellipse(0, 0, r * .45, r, 0, Math.PI/2, -Math.PI/2, false);
    ctx.closePath(); ctx.fill(); ctx.restore(); };
  (function loop(){
    arrow.style.transform = `translate(${mx - 3}px,${my - 2}px)`;
    if (target && document.contains(target)) {
      const r = target.getBoundingClientRect(), p = 5;
      bx.x += (r.left - p - bx.x) * .3; bx.y += (r.top - p - bx.y) * .3; bx.w += (r.width + p*2 - bx.w) * .3; bx.h += (r.height + p*2 - bx.h) * .3;
      box.style.transform = `translate(${bx.x}px,${bx.y}px)`; box.style.width = bx.w + "px"; box.style.height = bx.h + "px";
      label.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`; box.classList.add("on");
    } else { box.classList.remove("on"); bx.x = mx; bx.y = my; bx.w = 0; bx.h = 0; }
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter(p => (p.life -= .025) > 0);
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vx *= .96; p.vy *= .96; p.rot += p.spin; moon(p); });
    requestAnimationFrame(loop);
  })();
}
}
