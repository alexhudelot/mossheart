try{
function MG_SFX_LOOM2(L) {
const { TAU, rr, n1, svf, grains } = L, { exp, sin, min, tanh, floor, PI } = Math;
const SOUNDS = {
bloat: [1.0, 32000], mat_bloat: [0.32, 32000], death_whistlepot: [1.3, 32000],
mite: [0.3, 32000], mat_mite: [0.14, 32000], death_shardling: [0.45, 32000],
mender: [1.7, 32000], mat_mender: [0.34, 32000], death_marigold: [1.7, 32000],
mother: [2.8, 22050], mat_mother: [0.34, 16000], wool_gather: [0.6, 22050], wool_shake: [1.5, 22050], death_woolgather: [3.0, 22050],
hollowhog: [2.6, 22050], mat_hollowhog: [0.34, 22050], gust_tell: [3.0, 22050], gust: [1.9, 22050], gust_back: [2.1, 22050], death_sailback: [2.8, 22050],
};
let s, sr;
const run = (at, len, k, f) => { const i0 = floor(at * sr), n = min(floor(len * sr), s.length - i0), m = len * sr, edge = 0.004 * sr; for (let j = 0; j < n; j++) { const u = j / m, e = k > 0 ? u ** k * min(1, (1 - u) * 8) : k < 0 ? exp(k * u) * (1 - u) : sin(PI * u); s[i0 + j] += e * min(1, j / edge) * f(j / sr, u, j); } };
const T = (at, len, k, f0, f1, a, h = [1], vib) => { let p = 0; const r = f1 / f0; run(at, len, k, (t, u) => { p += (f0 * r ** u * (vib ? 1 + vib[1] * sin(TAU * vib[0] * t) : 1)) / sr; let x = 0; for (let i = 0; i < h.length; i++) x += h[i] * sin(TAU * p * (i + 1)); return a * x; }); };
const N = (at, len, k, f0, f1, a, q = 0.6) => { const b = svf(sr); run(at, len, k, (t, u) => a * b(n1(), f0 * (f1 / f0) ** u, q)); };
const M = (at, len, f, P, a) => P.forEach((m, i) => { if (f * m < sr * 0.42) T(at, len / (1 + 0.55 * i), -5, f * m, f * m, a / (1 + 0.9 * i)); });
const GLASS = [1, 2.32, 4.25], CLAY = [1, 1.83, 2.71, 4.1], BELL = [1, 2.01, 2.99, 5.2], WOOD = [1, 2.4, 3.9];
const tap = (at, a, f = 3000) => N(at, 0.02, -4, f, f * 0.6, a, 1);
const hoot = (at, len, f0, f1, a) => { T(at, len, 0, f0, f1, a, [1, 0.05, 0.09]); N(at, len, 0, f0, f1, 0.35 * a, 0.12); };
const pat = (at, a, f = 150) => { T(at, 0.12, -5, f, f * 0.55, a); N(at, 0.09, -3, 420, 200, 0.7 * a, 0.7); };
const feet = (n, from, to, a) => { for (let i = 0; i < n; i++) pat(from + ((to - from) * (i + rr(0, 0.5))) / n, a * rr(0.6, 1), rr(150, 230)); };
const cloth = (at, len, k, f0, f1, a, w0, w1 = w0) => { const b = svf(sr); let p = 0; run(at, len, k, (t, u) => { p += (w0 + (w1 - w0) * u) / sr; return a * (0.35 + 0.65 * sin(PI * p) ** 4) * b(n1(), f0 * (f1 / f0) ** u, 0.6); }); };
const creak = (at, len, f0, f1, a) => { const b = svf(sr); let p = 0; run(at, len, 0, (t, u) => { p += (f0 * (f1 / f0) ** u * (1 + 0.12 * sin(TAU * 2.3 * t))) / sr; return 0.5 * a * b((p % 1 < 0.12 ? 1 : 0) + 0.05 * n1(), 620 + 240 * u, 0.12); }); };
const hum = (at, len, f0, f1, a, vib = [4.5, 0.01]) => T(at, len, 0, f0, f1, a, [1, 0.6, 0.34, 0.2, 0.08], vib);
const PENT = [0, 2, 4, 7, 9], shards = (n, from, to, f, a, P, len = 0.2) => { for (let i = 0; i < n; i++) { const u = rr(0, 1) ** 1.5; M(from + (to - from) * u, rr(0.6, 1.3) * len, f * 2 ** ((PENT[floor(rr(0, 4.99))] + 12 * floor(rr(0, 1.99))) / 12), P, a * rr(0.4, 1) * (1 - 0.6 * u)); } };
const FX = {
bloat() { hoot(0.04, 0.3, 494, 530, 0.55); hoot(0.42, 0.42, 680, 698.5, 0.6); [0.02, 0.38].forEach((t) => { T(t, 0.13, 0, 190, 330, 0.3); M(t, 0.12, 349.2, CLAY, 0.16); }); T(0.8, 0.09, 0, 240, 400, 0.18); },
mat_bloat() { M(0, 0.3, 392, CLAY, 0.9); tap(0, 0.7, 2000); T(0.02, 0.12, 0, 170, 280, 0.25); },
death_whistlepot() { N(0, 0.06, -4, 2600, 900, 0.8, 1); M(0, 0.34, 293.7, CLAY, 0.8); shards(11, 0.04, 0.6, 587.3, 0.4, CLAY, 0.13); hoot(0.1, 0.6, 698.5, 330, 0.36); [[0.78, 1568], [0.92, 1760], [1.06, 2093]].forEach(([t, f]) => { M(t, 0.16, f, GLASS, 0.3); tap(t, 0.25, 4200); }); },
mite() { [0, 0.045, 0.085, 0.15, 0.19].forEach((t, i) => { M(t, 0.07, [2349, 2794, 2349, 3136, 2794][i], GLASS, 0.5 - 0.05 * i); tap(t, 0.3, 5200); }); },
mat_mite() { M(0, 0.13, 3136, GLASS, 0.8); tap(0, 0.7, 5200); },
death_shardling() { tap(0, 0.9, 5000); M(0, 0.2, 2093, GLASS, 0.6); M(0.03, 0.14, 2794, GLASS, 0.35); grains(s, sr, 46, 0.03, 0.4, 0.0006, 0.002, 0.2); N(0.02, 0.36, -4, 5200, 2600, 0.22, 0.7); },
mender() { hum(0, 1.5, 349.2, 349.2, 0.34); hum(0.25, 1.35, 523.3, 523.3, 0.2, [5.1, 0.012]); [1046.5, 1174.7, 1396.9, 1568, 1396.9].forEach((f, i) => M(0.12 + 0.2 * i, 0.75, f, BELL, 0.2 + 0.02 * i)); },
mat_mender() { pat(0, 0.6, 190); N(0, 0.09, -3, 3400, 1800, 0.35, 0.7); M(0.006, 0.3, 1174.7, BELL, 0.3); },
death_marigold() { hum(0, 0.95, 523.3, 349.2, 0.42, [6, 0.03]); [1568, 1396.9, 1174.7, 1046.5, 880, 784, 698.5].forEach((f, i) => { const t = 0.08 + 0.15 * i; M(t, 0.5, f, BELL, 0.3 - 0.02 * i); N(t, 0.12, 0, 3600, 2200, 0.12, 0.5); }); M(1.3, 0.16, 740, WOOD, 0.6); M(1.42, 0.1, 830, WOOD, 0.3); },
mother() { hum(0.05, 1.35, 293.7, 349.2, 0.16, [3.2, 0.014]); hum(1.2, 1.1, 349.2, 261.6, 0.15, [3, 0.018]); hum(0.05, 1.35, 146.8, 174.6, 0.5, [3.2, 0.014]); hum(1.2, 1.1, 174.6, 130.8, 0.48, [3, 0.018]); hum(0.3, 1.8, 220, 220, 0.16, [2.6, 0.012]); N(1.9, 0.85, 0, 900, 420, 0.34, 0.5); feet(14, 0.1, 2.6, 0.3); },
mat_mother() { pat(0, 1, 120); N(0, 0.3, -4, 520, 240, 0.8, 0.8); },
wool_gather() { cloth(0, 0.3, 0, 500, 1100, 0.6, 9); pat(0.2, 0.7, 170); T(0.34, 0.09, 0, 587, 784, 0.34, [1, 0.2]); T(0.45, 0.1, 0, 698.5, 880, 0.26, [1, 0.2]); },
wool_shake() { cloth(0, 1, 0, 1000, 500, 1.1, 15, 8); hum(0, 0.8, 233, 165, 0.4, [13, 0.05]); [0.42, 0.56, 0.7, 0.86, 1.02, 1.2].forEach((t, i) => { pat(t, 0.6, 210 - 12 * i); T(t + 0.02, 0.1, 0, 988 - 60 * i, 784 - 50 * i, 0.22, [1, 0.25]); }); },
death_woolgather() { feet(12, 0, 0.9, 0.4); hum(0.1, 1.5, 196, 110, 0.55, [2.8, 0.02]); hum(0.1, 1.5, 392, 220, 0.17, [2.8, 0.02]); pat(1.15, 1.1, 105); N(1.1, 1.3, -3, 700, 260, 0.8, 0.8); hum(1.7, 1.2, 261.6, 261.6, 0.2, [2.4, 0.01]); [698.5, 587.3, 523.3, 349.2].forEach((f, i) => M(1.5 + 0.28 * i, 0.65, f, BELL, 0.15)); },
hollowhog() { N(0.05, 0.95, 0, 380, 800, 0.5, 0.45); hum(1.1, 1.3, 98, 82.4, 0.75, [5.5, 0.03]); N(1.1, 1.35, 0, 620, 280, 0.55, 0.45); creak(0.35, 0.6, 46, 62, 1.1); creak(1.5, 0.75, 58, 40, 1); cloth(0.8, 0.5, 0, 700, 500, 0.3, 7); },
mat_hollowhog() { pat(0, 0.9, 130); cloth(0, 0.3, -3, 1300, 600, 0.9, 16); M(0.004, 0.18, 196, WOOD, 0.4); },
gust_tell() { [0, 0.16, 0.3, 0.42].forEach((t, i) => M(t, 0.14, 220 + 30 * i, WOOD, 0.45)); creak(0.1, 1.2, 40, 90, 1.2); cloth(0.3, 1.1, 0, 500, 900, 0.7, 6, 11); T(1.2, 0.16, -5, 130, 60, 0.9); N(1.2, 0.2, -4, 900, 350, 0.9, 0.9); N(0.6, 2.38, 1.6, 300, 1100, 1, 0.3); T(0.9, 2.08, 1.8, 349.2, 698.5, 0.2, [1, 0.1], [5, 0.012]); },
gust() { N(0, 1.6, -2, 1500, 380, 1.2, 0.4); N(0, 1.3, 0, 700, 1000, 0.6, 0.2); cloth(0, 1.4, -1.5, 900, 500, 0.8, 18, 9); T(0, 0.3, -5, 120, 55, 0.8); T(0.05, 1.2, 0, 698.5, 392, 0.16, [1, 0.1], [6, 0.02]); pat(1.25, 0.8, 110); creak(1.25, 0.55, 70, 42, 0.8); },
gust_back() { [0, 0.09].forEach((t) => { N(t, 0.12, -4, 2000, 600, 1.1, 1); T(t, 0.14, -5, 170, 75, 0.7); }); N(0.12, 1.5, 0, 420, 1500, 1.1, 0.35); cloth(0.15, 1.3, 0, 600, 1100, 0.7, 9, 17); [349.2, 440, 523.3, 698.5].forEach((f, i) => M(0.3 + 0.2 * i, 0.7, f, BELL, 0.26)); hum(0.4, 0.7, 110, 147, 0.35, [7, 0.04]); pat(1.5, 0.8, 110); },
death_sailback() { hum(0, 1, 110, 73.4, 0.7, [5, 0.03]); N(0, 1, 0, 700, 300, 0.5, 0.45); creak(0.3, 0.9, 90, 38, 1.3); M(1.18, 0.3, 164.8, WOOD, 0.9); tap(1.18, 0.7, 1800); pat(1.45, 1.2, 95); cloth(1.3, 1.4, -2.2, 900, 260, 1.1, 10, 4); N(1.6, 1.1, 0, 420, 240, 0.3, 0.6); },
};
function render(name) {
const [secs, rate] = SOUNDS[name]; sr = rate; s = new Float32Array(floor(secs * sr)); FX[name]();
for (let i = 0; i < s.length; i++) s[i] = tanh(s[i]);
const fade = floor(0.015 * sr); for (let i = 0; i < fade; i++) s[s.length - 1 - i] *= i / fade;
return { data: s, sr, loop: false };
}
return { salt: 2912, items: SOUNDS, render };
}
ME.pack("cloudloom-2", function () {
const G = window.MG, MA = window.MA, S = G.Soundscape;
const mix = {
bloat: [-28, 0.12, 150], mat_bloat: [-23.5, 0.12, 45], death_whistlepot: [-17.5, 0.1, 50],
mite: [-35, 0.15, 150], mat_mite: [-35, 0.15, 45], death_shardling: [-21, 0.12, 50],
mender: [-20.5, 0.06, 200], mat_mender: [-22, 0.1, 45], death_marigold: [-22.5, 0.06, 80],
mother: [-15, 0.04, 1500], mat_mother: [-13.5, 0.08, 120], wool_gather: [-22.5, 0.12, 150], wool_shake: [-13.5, 0, 1000], death_woolgather: [-10.5, 0, 1000],
hollowhog: [-10, 0.04, 1500], mat_hollowhog: [-18.5, 0.08, 120], gust_tell: [-12, 0, 1000], gust: [-13.5, 0, 1000], gust_back: [-12, 0, 1000], death_sailback: [-11, 0, 1000],
};
const death = { bloat: ["death_whistlepot", 1], mite: ["death_shardling", 1], mender: ["death_marigold", 1], mother: ["death_woolgather", 1], hollowhog: ["death_sailback", 1] };
const BIG = ["death_woolgather", "death_sailback", "gust_tell", "gust", "gust_back", "wool_shake"];
for (const n of BIG) S.PRI[n] = 3;
const scape = () => G.audio && G.audio.sound;
const make = () => {
const s = scape(), m = s && s.mixer;
if (!m || !m.late || m.loom2) return;
for (const n of BIG) s.sp.protect.add(n);
m.loom2 = m.late.then(() => MA.renderBanks([MG_SFX_LOOM2], { cache: false })).then((r) => {
Object.assign(m.samples, MA.toBuffers(m.ctx, r.items)); Object.assign(S.MIX, mix); Object.assign(S.DEATH, death);
MA.log("AUDIO Cloudloom's act two:", Object.keys(r.items).length, "sounds in", r.ms, "ms,", r.worker);
}).catch((e) => MA.err("AUDIO", e.stack || e.message));
};
G.on("spawn", make); make();
const say = (n, e) => { const s = scape(); if (s && S.MIX[n]) s.play(n, e.pos); };
const hush = () => { const s = scape(); if (s) for (const v of s.sp.voices) if (v.name === "gust_tell" && !v.done) s.mixer.stop(v, 0, 0.12); };
G.on("boss_tell", (e) => { if (e.move === "gust") say("gust_tell", e); });
G.on("boss_slide", (e) => { hush(); say(e.back ? "gust_back" : "gust", e); });
G.on("kill", (e) => { if (e.kind === "hollowhog") hush(); });
G.on("gather", (e) => say("wool_gather", e));
G.on("shake", (e) => say("wool_shake", e));
G.SFX_LOOM2 = { bank: MG_SFX_LOOM2, mix, death };
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}