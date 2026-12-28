try{
(function () {
const G = window.MG, D = G.Defs, S = G.state, ME = window.ME, B = G.Bestiary, K = G.hudKit;
const LINE_MS = 6000, READ_MS = 1000, GLIDE_MS = 1500, LOOP_MS = 2300;
const tr = (k, v) => G.T.t(k, v), still = () => document.body.classList.contains("calm") || !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const st = document.createElement("style"); document.head.appendChild(st);
st.textContent = `
    .lesson.line { left: 50%; top: calc(64px + var(--st, 0px)); transform: translateX(-50%); z-index: 6; text-align: center; }
    .lesson.line.low { top: auto; bottom: calc(196px + var(--sb, 0px)); }
    @media (max-height: 480px) { /* (sideways: just over the dew bar, for the keys in one of its corners) */
      .lesson.line.low { bottom: calc(10px + 128px * var(--ts, 1) + var(--sb, 0px)); }
      .lesson.line:is(.lt, .rt) { width: calc(260px * var(--ts, 1)); left: calc(8px + var(--sl, 0px)); transform: none; }
      .lesson.line.rt { left: auto; right: calc(8px + var(--sr, 0px)); }
    }
    .lesson.line::after { display: none; }
    .lesson .bts { display: flex; justify-content: flex-end; gap: 6px; }`;
class Lesson {
constructor(si) {
this.si = si; this.app = si.app; this.cur = ""; this.since = 0; this.n = -1; this.pair = null; this.ask = null; this.chain = 0; this.key = ""; this.el = null; this.p = { el: null, at: "" };
if (G.on) {
const did = () => { this.done("slide-merge"); this.done("slide-new"); if (si.slide && si.slide.link) this.chain = 1; };
for (const ev of ["tower_merged", "tower_grafted", "heart_awake"]) G.on(ev, did);
G.on("tower_moved", () => this.done("slide-move"));
}
}
get seen() { const m = this.app.menu; return (m && m.s && m.s.hintsSeen) || []; }
due(id) { return G.StepInput.tipDue(this.app, id); }
done(id) { if (!this.seen.includes(id)) G.StepInput.tipDone(this.app, id); }
get up() { return !!this.cur; }
tapped(c) {
const t = this.app.scene.selected, o = t && c && !c.wall && this.si.can(t) && this.si.options(t).find((k) => k.r.other && k.r.kind !== "feed" && k.cell[0] === c[0] && k.cell[1] === c[1]);
if (o && !this.seen.includes("slide-merge") && !this.seen.includes("slide-new")) this.ask = [t, this.si.game.towerAt(c[0], c[1])];
}
twins() {
const si = this.si, g = si.game;
if (this.n === si.optN && this.pairOf === g && this.dew === S.dew) return this.pair;
this.n = si.optN; this.pairOf = g; this.dew = S.dew; this.pair = null;
let bd = Infinity;
for (const t of g.towers) if (si.can(t)) for (const o of si.options(t)) {
const d = Math.hypot(o.cell[0] - t.cx, o.cell[1] - t.cy);
if (o.r.kind === "level" && !o.short && d < bd) { bd = d; this.pair = [t, g.towerAt(o.cell[0], o.cell[1])]; }
}
return this.pair;
}
pick() {
const si = this.si, sl = si.slide, L = si.lift, g = si.game, body = document.body.classList;
if (!g || !this.app.menu) return null;
if (si.busy() || body.contains("coaching") || body.contains("gesthint-up") || (si.coachEl && si.coachEl.classList.contains("show")) || (G.FieldGuide && G.FieldGuide.isOpen && G.FieldGuide.isOpen())) return null;
const first = this.due("slide-merge"), build = S.phase === G.Phase.BUILD, changed = this.due("slide-new");
if (L) return !(si.card && si.card.key) && L.free && !L.back && !first && this.due("slide-move") ? ["slide-move"] : null;
if (sl.aimed) return this.due("slide-keys") ? ["slide-keys"] : null;
if (si.press || sl.run || sl.chain || sl.shows.length) return null;
if (this.chain) { if (this.due("slide-chain")) return ["slide-chain"]; this.chain = 0; }
const on = (p) => p && p.every((t) => g.towers.includes(t));
if (this.ask) { if (on(this.ask)) return ["slide-new", this.ask]; this.ask = null; }
if (!build || !(changed || first)) return null;
const p = this.twins();
if (changed) return g.towers.length ? ["slide-new", p || [g.towers[0], g.towers[0]]] : null;
return p ? ["slide-merge", p] : null;
}
frame() {
const now = ME.now(), P = this.pick(), id = P ? P[0] : "", sc = this.app.scene;
if (id !== this.cur) {
if (this.cur && !this.box && now - this.since > READ_MS) this.done(this.cur);
this.cur = id; this.since = now; this.box = !!(P && P[1]);
this.write(id);
}
if (id === "slide-chain" && now - this.since > LINE_MS) { this.done(id); this.chain = 0; }
const p = P && P[1];
if (p) this.si.bubble(this.p, p[0], p[1]);
else if (id === "slide-move") this.el.classList.toggle("low", this.si.lift.py < innerHeight / 2);
else if (id === "slide-keys") this.clear();
sc.ghost = p && p[0] !== p[1] && !sc.selected ? this.ghost(p[0], p[1], now) : null;
}
clear() {
const si = this.si, el = this.el, A = si.slide.aimed, v = si.game.world.viewCentre(...A.list[A.i]), c = si.card && si.card.key ? si.card : null;
const [x, y] = si.toClient(v[0], v[1], v[2]).map(Math.round), top = si.toClient(v[0], v[1], v[2] + G.StepInput.CROWN_Z)[1] - 34, k = [x, y, c && c.key + c.at, innerWidth, innerHeight].join();
if (k === this.spot) return;
this.spot = k;
const off = [{ left: x - 60, right: x + 60, top, bottom: y + 20 }].concat(c ? c.el.getBoundingClientRect() : []);
const at = innerHeight <= 480 ? (x < innerWidth / 2 ? ["low rt", "low lt", ""] : ["low lt", "low rt", ""]) : y < innerHeight / 2 ? ["low", ""] : ["", "low"];
const put = (p) => { for (const q of ["low", "lt", "rt"]) el.classList.toggle(q, p.includes(q)); };
if (![4, 0].some((m) => at.some((p) => { put(p); const r = el.getBoundingClientRect(); return !off.some((b) => r.left < b.right + m && b.left < r.right + m && r.top < b.bottom + m && b.top < r.bottom + m); }))) put(at[0]);
}
ghost(a, b, now) {
const u = Math.min(1, ((now - this.since) % LOOP_MS) / GLIDE_MS), e = still() ? 0.7 : u * u * (3 - 2 * u), up = still() ? 0.3 : 0.3 + 0.8 * Math.sin(Math.PI * u);
return { t: a, X: a.X + (b.X - a.X) * e, Y: a.Y + (b.Y - a.Y) * e, Z: a.VZ + (b.VZ - a.VZ) * e + up };
}
write(id) {
let el = this.el;
if (!el) {
if (!id) return;
el = this.el = this.p.el = document.createElement("div"); el.setAttribute("role", "status");
el.addEventListener("click", (e) => {
const b = e.target.closest && e.target.closest("button"), id = this.cur;
if (this.box ? !b : id !== "slide-chain") return;
this.done(id); this.chain = 0; this.ask = null;
if (id === "slide-new") this.done("slide-merge");
if (b && b.dataset.show) { B.tab = "moving"; this.app.menu.show("bestiary", "play"); }
});
document.body.appendChild(el);
}
el.className = `graftcoach panel lesson${id ? " show" : ""}${this.box ? "" : " line"}`;
el.style.transform = this.p.at = this.spot = ""; this.p.wh = null;
if (id) el.innerHTML = `<span>${tr("lesson." + id.slice(6))}</span>` + (this.box ? `<div class="bts">${id === "slide-new" ? `<button data-orn="none" class="btn" data-show="1">${tr("lesson.show")}</button>` : ""}<button data-orn="none" class="btn">${tr("step.gotIt")}</button></div>` : "");
}
}
G.Lesson = Lesson;
if (!B || !K) return;
const one = (k, c, lv) => `<i class="fg-one ${c}" style="color:${K.ink ? K.ink(D.TOWERS[k].color) : K.hex(D.TOWERS[k].color)}">${K.icon("PLANT_ICONS", k) || "●"}${lv ? `<b>${lv}</b>` : ""}</i>`;
st.textContent += `
#bsbook .mv { display: flex; align-items: center; gap: 10px; padding: 6px 8px; border-radius: 10px; background: rgba(0, 0, 0, 0.07); text-align: left; }
#bsbook .mv > span { min-width: 0; }
#bsbook .mv small { display: block; font-size: 0.86em; }
#bsbook .mv-p { position: relative; flex: 0 0 auto; width: 6.6em; height: 2.6em; }
#bsbook .mv-p > * { position: absolute; left: 0; top: 0.4em; font-style: normal; }
#bsbook .mv-p b { position: absolute; right: -0.35em; bottom: -0.35em; padding: 0 0.3em; border-radius: 0.6em; background: #3a2a1a; color: #fff; font: 800 0.6em/1.4 system-ui, sans-serif; }
#bsbook .mv-p .m { left: 2.4em; } #bsbook .mv-p .z { left: 4.8em; }
#bsbook .mv-p .plot { width: 1.5em; height: 1.5em; border: 2px dashed #5c9a3c; border-radius: 0.4em; }
#bsbook .mv-p .new { animation: mvnew 3.6s infinite; }
#bsbook .mv-p .go { animation: mvgo 3.6s ease-in-out infinite; --to: 4.8em; z-index: 1; }
#bsbook .mv-p .go.half { --to: 2.4em; }
#bsbook .mv-p .stay { --end: 1; }
#bsbook .mv-p .m { animation: mvm 3.6s infinite; }
#bsbook .mv-p .last { animation: mvlast 3.6s infinite; z-index: 1; }
#bsbook .mv-p .on { left: 2.4em; animation: mvon 3.6s ease-in-out infinite; }
#bsbook .mv-p .up { left: 2.4em; animation: mvup 3.6s infinite; }
@keyframes mvgo { 0%, 12% { transform: none; opacity: 1; } 42% { transform: translateX(var(--to)); opacity: 1; } 46%, 100% { transform: translateX(var(--to)); opacity: var(--end, 0); } }
@keyframes mvnew { 0%, 42% { opacity: 0; transform: scale(0.6); } 50% { opacity: 1; transform: scale(1.25); } 58%, 94% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes mvon { 0%, 42% { opacity: 0; transform: none; } 46%, 58% { opacity: 1; transform: none; } 76% { opacity: 1; transform: translateX(2.4em); } 80%, 100% { opacity: 0; transform: translateX(2.4em); } }
@keyframes mvm { 0%, 44%, 100% { opacity: 1; } 48%, 94% { opacity: 0; } }
@keyframes mvlast { 0%, 76% { opacity: 0; transform: scale(0.6); } 82% { opacity: 1; transform: scale(1.3); } 88%, 96% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes mvup { 0%, 20%, 30% { transform: none; } 24%, 34% { transform: scale(0.86); } 48% { transform: scale(1.35); } 58%, 100% { transform: scale(1.15); } }
body.calm #bsbook .mv-p * { animation: none; } @media (prefers-reduced-motion: reduce) { #bsbook .mv-p * { animation: none !important; } }
#bsbook .mv-s { cursor: pointer; font: inherit; color: inherit; border: 0; margin: 0; width: 100%; height: auto; min-height: 44px; }`;
B.movingHtml = () => {
const pouch = (S && S.plants) || [], F = G.FieldGuide, gr = F && (D.GRAFTS || []).map((g) => F.kinds(g)).find((k) => k.length && k.every((p) => pouch.includes(p)));
const [a, b] = gr || ["lily", "stump"];
const row = (id, pic, v) => `<div class="mv"><span class="mv-p" aria-hidden="true">${pic}</span><span><b>${tr("mv." + id)}</b><small>${tr("mv." + id + "Do", v)}</small></span></div>`;
const hear = (id) => `<button class="mv mv-s" data-hear="${id}"><b aria-hidden="true">▶</b><span>${tr("mv." + id)}</span></button>`;
return row("move", `<i class="plot z"></i>` + one(a, "go stay"), { n: G.Slide.R })
+ row("merge", one(a, "go", "I") + one(a, "z", "I") + one(a, "z new", "II"))
+ row("graft", one(a, "go", "III") + one(b, "z", "III") + one(b, "z new", "✦"), { lv: ["", "I", "II", "III", "IV"][D.GRAFT_LEVEL] })
+ row("chain", one(a, "go half", "I") + one(a, "m", "I") + one(a, "on", "II") + one(a, "z", "II") + one(a, "z last", "III"))
+ row("grow", one(a, "up"))
+ hear("near") + hear("ring");
};
B.hear = (id) => {
const s = G.audio && G.audio.sound; if (!s || !s.ready) return;
if (id === "near") s.mixer.voice("slide_near", "Sfx", G.Soundscape.MIX.slide_near[0]);
else for (let k = 0; k < 3; k++) setTimeout(() => s.mergeSong(0, k), k * 700);
};
})();
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}