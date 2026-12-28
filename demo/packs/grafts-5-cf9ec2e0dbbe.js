try{
ME.pack("grafts-5", function () {
const G = window.MG, MA = window.MA;
if (!G || !G.Blows || G.BlowSounds) return;
function MG_SFX_BLOWS(L) {
const { TAU, rr, n1, svf, grains } = L, { exp, sin, min, tanh, PI, floor } = Math;
const SOUNDS = {
thread_wind: [1.05, 22050], thread_go: [0.7, 22050], thread_pull: [0.55, 22050], thread_bang: [0.95, 22050], thread_burst: [2.1, 22050], thread_note: [1.25, 22050],
prism_wind: [1.55, 22050], prism_go: [1.0, 22050], prism_burst: [2.3, 22050], prism_note: [0.8, 22050],
shard_wind: [1.45, 22050], shard_go: [1.95, 22050], shard_cut: [0.7, 22050], shard_burst: [2.2, 22050], shard_note: [0.95, 22050],
star_wind: [1.6, 22050], star_go: [0.6, 22050], star_bang: [0.8, 22050], star_burst: [2.0, 22050], star_note: [0.9, 22050],
dark_wind: [1.85, 22050], dark_go: [0.5, 22050], dark_pull: [0.82, 22050], dark_burst: [2.6, 22050], dark_note: [0.75, 22050],
mortar_wind: [1.65, 22050], mortar_go: [0.75, 22050], mortar_fall: [2.15, 22050], mortar_burst: [2.4, 22050], mortar_note: [0.65, 22050],
low_thump: [0.65, 22050],
spear_wind: [1.45, 22050], spear_go: [0.5, 22050], spear_stick: [0.5, 22050], spear_burst: [2.0, 22050],
};
let s, sr;
const run = (at, len, k, f) => { const i0 = floor(at * sr), n = min(floor(len * sr), s.length - i0); let e = 0, de = 0; const env = (u) => (k > 0 ? u ** k * min(1, (1 - u) * 25) : exp(k * u) * (1 - u)), m = len * sr; for (let j = 0; j < n; j++) { if (!(j & 15)) { e = env(j / m); de = (env(min(1, (j + 16) / m)) - e) / 16; } s[i0 + j] += f(j / sr, j / m, j) * e * (k < 0 && j < 66 ? j / 66 : 1); e += de; } };
const glide = (f0, f1) => { let f = f0; return (u, j) => (j & 15 ? f : (f = f0 * (f1 / f0) ** u)); };
const T = (at, len, k, f0, f1, a, d = 1, w = 0) => { const g = glide(f0, f1), v = a / tanh(d); let p = 0; run(at, len, k, (t, u, j) => { p += g(u, j) / sr; const x = sin(TAU * p); return v * (d > 1 ? tanh(d * x) : d * x) * (w ? 1 + 0.5 * sin(TAU * w * t) : 1); }); };
const N = (at, len, k, f0, f1, a, q = 0.8, w0 = 0, w1 = w0) => { const b = svf(sr), g = glide(f0, f1); let p = 0; run(at, len, k, (t, u, j) => { p += (w0 + (w1 - w0) * u) / sr; return a * b(n1(), g(u, j), q) * (w0 ? 0.35 + 0.65 * sin(PI * p) ** 2 : 1); }); };
const B = (at, f, len, a, d = 3) => { let p = 0; run(at, len, -4, (t) => { p += (f * (1 + 4 * exp(-t * 28))) / sr; return (a * tanh(d * exp(-t * 2) * sin(TAU * p))) / tanh(d); }); N(at, 0.09, -5, 1800, 300, a * 0.9, 1.2); };
const M = (at, len, k, f, P, a, w = 0) => P.forEach((m, i) => T(at, len, k < 0 ? k * (1 + i * 0.5) : k, f * m, f * m, a / (1 + i * 0.7), 1, w && w * (1 + i * 0.4)));
const GLASS = [1, 1.004, 2.32, 4.25];
const K = (at, len, k, w0, w1, f, a) => { const b = svf(sr); let p = 0; run(at, len, k, (t, u) => { p += ((w0 + (w1 - w0) * u) * rr(0.7, 1.3)) / sr; const x = p >= 1 ? ((p -= 1), 1) : 0; return a * 5 * b(x + 0.03 * n1(), f * (1 + 0.5 * u), 0.14); }); };
const I = {
harp: [[[1, 1, 1], [2, 0.5, 1.4], [3, 0.3, 1.9], [4, 0.16, 2.5], [5, 0.09, 3.2]], 1.5, -5, 0.003],
glass: [[[1, 1, 1], [1.004, 0.6, 1], [2, 0.28, 1.6], [3, 0.12, 2.4], [4.25, 0.05, 4]], 1.7, -4.5, 0.012],
bell: [[[0.5, 0.35, 0.8], [1, 1, 1], [2, 0.55, 1.3], [3, 0.3, 1.9], [4.2, 0.16, 2.8], [5.4, 0.08, 4]], 2, -4.2, 0.002],
box: [[[1, 1, 1], [2, 0.18, 1.4], [4, 0.3, 3], [6.3, 0.07, 6]], 1.2, -6, 0.002],
wood: [[[1, 1, 1], [3.95, 0.3, 2.6], [9.2, 0.07, 6]], 0.7, -6.5, 0.003],
flute: [[[1, 1, 1], [2, 0.3, 1], [3, 0.12, 1.1], [4, 0.04, 1.2]], 1.4, -2.6, 0.05],
drop: [[[1, 1, 1], [2, 0.12, 2]], 0.35, -6, 0.004],
};
const O = (kind, at, f, a, long = 1) => { const [P, len, k, soft] = I[kind]; for (const [m, v, q] of P) if (f * m < sr * 0.45) { const w = TAU * f * m; run(at, len * long, k * q, (t) => a * v * min(1, t / soft) * sin(w * t)); } };
const S = (at, len, k, f, a, w = 3) => { for (const d of [0.9985, 1.0015]) for (const [m, v] of [[1, 1], [2, 0.3], [3, 0.12]]) T(at, len, k, f * m * d, f * m * d, (a * v) / 2, 1, w); };
const W = (at, f, a) => { T(at, 0.07, 0.4, f * 0.5, f, a * 0.8); O("drop", at + 0.05, f, a); };
const C = 261.63, F = 348.83, H = 392.44;
const FX = {
thread_wind() { S(0, 1.05, 1.6, C, 0.4, 5); S(0.2, 0.85, 1.8, H, 0.3, 6); [C, F, H, 2 * C].forEach((f, i) => O("harp", 0.05 + i * 0.24, f, 0.25 + i * 0.1, 0.5)); },
thread_go() { O("harp", 0, C, 1, 0.45); O("harp", 0, 2 * C, 0.35, 0.4); },
thread_pull() { S(0, 0.55, 1.1, H, 0.6, 14); S(0, 0.55, 1.1, C, 0.6, 11); },
thread_bang() { O("harp", 0, C, 1, 0.6); O("harp", 0.03, C / 2, 0.6, 0.6); },
thread_burst() { [C / 2, H / 2, C, F, H, 2 * C, 2 * H].forEach((f, i) => O("harp", i * 0.045, f, 0.95 - i * 0.07, 1.15)); },
thread_note() { O("harp", 0, 2 * C, 1, 0.8); O("harp", 0.02, C, 0.4, 0.7); },
prism_wind() { S(0, 1.55, 1.6, 2 * F, 0.5, 3); S(0.5, 1.05, 1.8, 4 * C, 0.35, 4); },
prism_go() { [8 * C, 4 * H, 4 * F, 4 * C].forEach((f, i) => O("glass", i * 0.15, f, 0.6 + i * 0.1, 0.3)); },
prism_burst() { [2 * F, 4 * C, 4 * H].forEach((f, i) => O("glass", i * 0.05, f, 0.9 - i * 0.15, 1.2)); for (let i = 0; i < 16; i++) { const u = rr(0, 1) ** 1.5; O("glass", 0.12 + u * 1.3, [4 * F, 4 * H, 8 * C, 4 * C][i % 4], 0.3 * (1 - 0.7 * u), 0.3); } },
prism_note() { O("glass", 0, 4 * C, 1, 0.45); O("glass", 0, 2 * C, 0.5, 0.45); },
shard_wind() { [2 * C, 2 * F, 2 * H].forEach((f, i) => { O("bell", 0.05 + i * 0.36, f, 0.4 + i * 0.2, 0.3); N(0.05 + i * 0.36, 0.3, 0.8, 1900, 3200, 0.12, 0.3); }); },
shard_go() { O("bell", 0, H, 0.7, 0.6); N(0, 1.95, -0.6, 1500, 1500, 0.45, 0.35, 5, 8); },
shard_cut() { O("bell", 0, 2 * H, 0.8, 0.33); N(0, 0.12, -4, 3400, 1800, 0.25, 0.4); },
shard_burst() { O("bell", 0, C, 1); O("bell", 0.14, H, 0.6, 0.9); O("bell", 0.28, 2 * C, 0.35, 0.8); },
shard_note() { O("bell", 0, 2 * C, 1, 0.45); },
star_wind() { S(0, 1.55, 1.8, F, 0.3, 4); [2 * C, 2 * F, 2 * H, 4 * C, 4 * F].forEach((f, i) => O("box", 0.15 + i * 0.27, f, 0.35 + i * 0.12, 0.8)); },
star_go() { [4 * H, 4 * F, 4 * C, 2 * H].forEach((f, i) => O("box", i * 0.07, f, 0.55, 0.3)); },
star_bang() { O("wood", 0, F / 2, 1); O("wood", 0, F, 0.45); O("box", 0.01, 2 * F, 0.5, 0.6); },
star_burst() { O("wood", 0, F / 2, 0.9, 1.4); O("wood", 0.02, C, 0.6, 1.3); [2 * C, 2 * F, 2 * H, 4 * C, 4 * F, 4 * H, 8 * C].forEach((f, i) => O("box", 0.02 + i * 0.055, f, 0.75 - i * 0.05, 1.3)); },
star_note() { O("box", 0, 2 * C, 1, 0.7); O("box", 0, 4 * C, 0.4, 0.5); },
dark_wind() { [[0, C, 0.7], [0.55, H / 2, 0.75], [1.15, F / 2, 0.7]].forEach(([t, f, l]) => { S(t, l, 0.5, f, 0.8, 4); N(t, l, 0.5, f * 3, f * 3, 0.1, 0.2); }); },
dark_go() { O("flute", 0, F / 2, 0.8, 0.32); N(0, 0.4, 0.6, 900, 300, 0.2, 0.5); },
dark_pull() { [F / 2, C, H].forEach((f) => S(0, 0.82, 1.6, f, 0.5, 7)); },
dark_burst() { [F / 4, C / 2, F / 2, C, H, 2 * C].forEach((f, i) => { O("flute", 0.03 + i * 0.03, f, 0.9 - i * 0.1, 1.8); O("flute", 0.03 + i * 0.03, f * 1.004, 0.45, 1.8); }); O("bell", 0.03, F / 2, 0.5, 1.2); },
dark_note() { O("flute", 0, C, 1, 0.5); O("flute", 0, 2 * C, 0.6, 0.5); },
mortar_wind() { let t = 0.05, g = 0.3; for (let i = 0; t < 1.5; i++) { O("wood", t, [C / 2, F / 2, H / 2][i % 3], 0.25 + 0.4 * t, 0.5); t += g; g = Math.max(0.09, g * 0.86); } },
mortar_go() { O("wood", 0, F / 2, 1, 0.9); O("wood", 0.015, C, 0.5, 0.8); W(0.06, F, 0.5); },
mortar_fall() { T(0, 2.15, 1, 4 * C, C, 0.35, 1, 6); T(0, 2.15, 1, 8 * C, 2 * C, 0.07, 1, 6); },
mortar_burst() { [F / 2, C, F, C, F / 2].forEach((f, i) => O("wood", i * 0.075, f, 1 - i * 0.1, 1.3)); W(0, F, 1.1); for (let i = 0; i < 12; i++) { const u = rr(0, 1) ** 1.4; W(0.3 + u * 1.6, [2 * C, 2 * F, 2 * H, 4 * C][i % 4], 0.42 * (1 - 0.6 * u)); } },
mortar_note() { O("wood", 0, 2 * C, 1, 0.8); W(0.01, 2 * C, 0.7); },
low_thump() { T(0, 0.6, -4, 87.2, 65.4, 1, 1.6); T(0, 0.45, -5, 174.4, 130.8, 0.4); T(0, 0.3, -6, 261.6, 196, 0.2); },
spear_wind() { K(0, 1.4, 1, 14, 60, 240, 1); T(0, 1.45, 1.8, 87.3, 174.6, 0.4, 4); T(0, 1.45, 2.2, 349.2, 698.5, 0.25, 1.5, 9); T(0.3, 1.15, 2.4, 523.3, 1046.5, 0.16, 1, 11); },
spear_go() { N(0, 0.06, -3, 2600, 700, 1.3, 0.8); T(0, 0.3, -4, 260, 87, 0.8, 3); N(0.01, 0.48, -3, 2600, 500, 0.9, 0.4); },
spear_stick() { B(0, 98, 0.3, 1, 3); T(0.01, 0.48, -4, 220, 208, 0.5, 3, 24); grains(s, sr, 12, 0, 0.12, 0.003, 0.01, 0.4); },
spear_burst() { B(0, 46, 1.6, 1.3, 5); N(0, 0.8, -4, 2800, 300, 1.4, 1.1); N(0.08, 1.8, -3, 900, 260, 1, 0.7, 6, 11); M(0, 0.9, -5, 349.2, GLASS, 0.3); grains(s, sr, 70, 0.1, 1.7, 0.003, 0.009, 0.4); },
};
function render(name) {
const [secs, rate] = SOUNDS[name]; sr = rate; s = new Float32Array(floor(secs * sr)); FX[name]();
const d = /^spear.*(burst|stick)/.test(name) ? 2.4 : 0.8; for (let i = 0; i < s.length; i++) s[i] = tanh(d * s[i]);
const fade = floor(0.02 * sr); for (let i = 0; i < fade; i++) s[s.length - 1 - i] *= i / fade;
return { data: s, sr, loop: false };
}
return { salt: 1226, items: SOUNDS, render };
}
const LEVEL = { thread_wind: -20.0, thread_go: -16.6, thread_pull: -20.0, thread_bang: -17.7, thread_burst: -14.8, thread_note: -17.0, prism_wind: -22.4, prism_go: -20.0, prism_burst: -15.9, prism_note: -16.7, shard_wind: -18.7, shard_go: -20.6, shard_cut: -16.0, shard_burst: -13.7, shard_note: -16.8, star_wind: -22.7, star_go: -21.6, star_bang: -16.0, star_burst: -14.8, star_note: -16.1, dark_wind: -23.6, dark_go: -17.2, dark_pull: -18.3, dark_burst: -15.1, dark_note: -17.9, mortar_wind: -18.0, mortar_go: -15.2, mortar_fall: -24.6, mortar_burst: -12.6, mortar_note: -14.6, low_thump: -11.6, spear_wind: -23.3, spear_go: -22.1, spear_stick: -17.9, spear_burst: -17.2 };
const NAMES = { soulthread: "thread", prismwisp: "prism", thornmoon: "shard", starfall: "star", eclipsebloom: "dark", toadmoon: "mortar", sunthorn: "spear" };
const REST = 1.4, GAP = 0.15, WAIT = 0.4, SAME = 0.15, DUCK = -10, SMALL = -3, MOST = -9, WIND = -6, AFTER = -8, EASE = 0.03, LOW = 3, CROWD = -8, LIGHT = -6;
const PHRASE = [1, 4 / 3, 1.5, 2, 1.5, 4 / 3];
const TUNE = (s) => (s.music && s.music.Y && s.music.Y.key === 52 ? 2 ** (2 / 12) : 1);
let live = [], last = -9, full = -9, low = -9, phrase = 0, air = [];
const scape = () => { const s = G.audio && G.audio.sound; return s && s.ready && !s.hush ? s : null; };
const under = (b, db, at) => { if (!b.down) { b.down = true; b.v.g.gain.setTargetAtTime(MA.dbToGain(b.db + db), at, EASE); } };
const play = (s, name, p, db, rate, at, skip) => {
const m = s.mixer, sp = s.sp;
if (sp.voices.length >= sp.maxVoices) sp.voices = sp.voices.filter((v) => !v.done);
if (sp.voices.length >= sp.maxVoices) { m.stop(sp.voices.splice(Math.max(0, sp.voices.findIndex((v) => !sp.protect.has(v.name))), 1)[0]); sp.stolen++; }
const v = m.voice(name, "Sfx", db, rate, at, sp.pan(p), false, skip);
if (v) { sp.voices.push(v); sp.played++; }
return v;
};
const say = (name, p, db = 0, rate = 1, skip = 0) => {
const s = scape();
if (!s) return null;
const m = s.mixer, now = m.ctx.currentTime, big = name.endsWith("_burst"), wind = name.endsWith("_wind"), note = name.split("_")[0] + "_note", six = note in LEVEL, tune = six ? TUNE(s) : 1;
if (last > now + WAIT) last = full = low = -9;
live = live.filter((b) => !b.v.done && b.t <= now); air = air.filter((t) => t <= now && now - t < 4);
const same = live.find((b) => b.name === name && now - b.t < (big ? SAME : wind ? 0.3 : 0.07));
if (same) return same.v;
let at = now, light = false, key = name;
if (big) {
light = now < full + REST;
at = Math.min(Math.max(now, last + GAP), now + WAIT); last = Math.max(last, at);
if (!light) { phrase = 0; full = at; } else if (six) { key = note; rate = PHRASE[phrase++ % PHRASE.length]; } else db += LIGHT;
} else {
db += Math.max(MOST, SMALL * Math.max(0, air.length - (wind ? 0 : 1)));
if (wind && live.some((b) => b.wind)) db += WIND;
if (now < full + 0.4 && now >= full) db += AFTER;
}
db += LEVEL[key] + s.sp.gainDb(p);
const v = play(s, key, p, db, rate * tune, at, skip);
if (!v) return null;
if (light && !six) m.stop(v, at + 0.3, 0.09);
const b = { v, name, wind, t: now, db, down: false };
if (big && !light) {
for (const o of live) under(o, DUCK, at);
if (six && at - low > LOW) { low = at; play(s, "low_thump", p, LEVEL.low_thump + s.sp.gainDb(p) + (air.length > 1 ? CROWD : 0), tune, at, 0); }
} else if (now < full) under(b, DUCK, full);
live.push(b);
return v;
};
const make = () => {
const s = G.audio && G.audio.sound, m = s && s.mixer;
if (!m || m.blows || !m.ctx) return;
for (const n in LEVEL) if (n.endsWith("_burst")) s.sp.protect.add(n);
m.blows = MA.renderBanks([MG_SFX_BLOWS], { cache: false }).then((r) => {
Object.assign(m.samples, MA.toBuffers(m.ctx, r.items));
MA.log("AUDIO grafts' attacks:", Object.keys(r.items).length, "sounds in", r.ms, "ms,", r.worker);
}).catch((e) => MA.err("AUDIO", e.stack || e.message));
};
for (const ev of ["graft_ready", "tower_grafted", "heart_awake"]) G.on(ev, make);
const CLIMB = [1, 4 / 3, 1.5, 2, 8 / 3, 3, 4], BANGS = [1, 4 / 3, 1.5, 2, 1.5, 4 / 3], STARS = [1, 1.5, 1.125, 0.75];
const winds = new WeakMap(), under_way = new WeakMap(), top = (l, i) => l[Math.min(i, l.length - 1)];
const plot = (t) => [t.X, t.Y, t.VZ];
const cut = (v, wait) => { const s = scape(); if (v && s) s.mixer.stop(v, s.mixer.ctx.currentTime + wait, 0.03); };
G.on("graft_wind", ({ tower, id }) => { make(); winds.set(tower, say(NAMES[id] + "_wind", plot(tower))); });
G.on("graft_throw", ({ tower, id, shot }) => {
const s0 = scape(); if (s0) air.push(s0.mixer.ctx.currentTime);
const n = NAMES[id], b = { pass: 0, bang: 0, fall: null };
under_way.set(shot, b);
cut(winds.get(tower), 0.05); winds.delete(tower);
say(n + "_go", n === "star" ? shot.aim : plot(tower));
if (n === "mortar") b.fall = say("mortar_fall", shot.aim);
});
G.on("graft_pass", ({ id, shot }) => {
const n = NAMES[id], b = under_way.get(shot);
if (b && (n === "thread" || n === "shard")) say(n === "thread" ? "thread_go" : "shard_cut", shot.pos, n === "thread" ? -1 : -6, top(CLIMB, n === "thread" ? b.pass++ : Math.min(3, b.pass++)));
});
G.on("graft_stick", ({ id, shot }) => { const n = { soulthread: "thread_pull", eclipsebloom: "dark_pull", sunthorn: "spear_stick" }[id]; if (n) say(n, shot.pos); });
G.on("graft_bang", ({ id, shot, pos, n, of }) => {
const b = under_way.get(shot), k = b ? b.bang++ : 0, star = id === "starfall";
say(NAMES[id] + "_bang", pos, 0.3 * k - 1.5, star ? STARS[k % 4] : top(BANGS, k));
if (star) { const end = n >= of - 1; say("star_go", pos, end ? 2 : 0, end ? 0.75 : 1, 0); }
});
G.on("graft_burst", ({ id, shot, pos }) => { const b = under_way.get(shot); if (b) cut(b.fall, 0); say(NAMES[id] + "_burst", pos); air.shift(); });
G.BlowSounds = { bank: MG_SFX_BLOWS, LEVEL, NAMES, say, make, rule: { REST, GAP, WAIT, SAME, DUCK, SMALL, MOST, WIND, AFTER, EASE, LOW, CROWD, LIGHT, PHRASE }, get live() { return live; } };
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}