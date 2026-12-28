try{
ME.pack("grafts-2", function () {
const A = window.MG && window.MG.BlowArt;
if (!A || A.kinds.sunthorn) return;
const { TAU, GRAV, HOT, GOLD, EMBER, rnd, rr, cl, sm, mix, add, gap, flat, rise, steep, phone, few, ground, up, floor, stones, mat, model, bit, orb, line, dash, glow, cracks, drawCracks, fling, push, slam, boom, lerp, unit, topOf, ramp, hold } = A;
const COLD = "twSpike twCane", HEAT = ["twStinkGlow twLure", "hsGlowGold twLamp", "twLamp hsGlowGold"], PETAL = "twPetal hsGlowGold", size = () => (phone() ? 0.032 : 0.021);
let thorn = null;
const shape = (cube) => {
const out = [], step = cube * 0.86, R = (s) => 0.062 * Math.pow(1 - s, 6) + 0.02 + (s > 0.6 ? 0.046 * Math.sin(Math.PI * Math.pow((s - 0.6) / 0.4, 0.62)) : 0) - (s > 0.9 ? 0.02 * (s - 0.9) * 10 : 0);
for (let s = 0; s <= 1; s += step) { const r = Math.max(0.002, R(s)), n = Math.max(1, Math.round((TAU * r) / step)); for (let k = 0; k < n; k++) { const a = (k / n) * TAU + s * 5; out.push([s - 0.5, Math.cos(a) * r, Math.sin(a) * r * (s > 0.6 ? 0.55 : 1), 0]); } }
for (let b = 0; b < 7; b++) { const a = b * 2.4, s0 = b * 0.058 - 0.3; for (let l = 0; l < 0.075; l += step) out.push([s0 - l * 0.7, Math.cos(a) * (0.02 + l), Math.sin(a) * (0.02 + l), 0]); }
for (let p = 0; p < 5; p++) for (let l = 0; l < 0.15; l += step) { const w = 0.03 * Math.sin((Math.PI * (l + 0.02)) / 0.17), a = (p / 5) * TAU; for (let q = -w; q <= w; q += step) out.push([l * 0.75 - 0.35, Math.cos(a) * (0.03 + l * 0.8) - Math.sin(a) * q, Math.sin(a) * (0.03 + l * 0.8) + Math.cos(a) * q, 1]); }
return out;
};
const spear = (p, d, L, roll, heat, whip = 0) => {
if (L < 0.05) return;
thorn = thorn || shape(size());
const m = [mat(COLD), ...HEAT.map(mat), mat(PETAL)];
model(thorn, p, d, L, roll, size() * Math.min(1, L) * 1.12, (v) => { const h = heat * 1.9 - v[0] * 0.9 - 0.45 + ((((v[0] + 0.5) * 97) % 1) - 0.5) * 0.12; return h < 0.2 ? m[v[3] ? 4 : 0] : m[h < 0.5 ? 1 : h < 0.8 ? 2 : 3]; }, whip);
};
const LEAF = [[-1.5, 0], [-0.5, -0.5], [-0.5, 0.5], [0.5, -0.5], [0.5, 0.5], [1.5, 0]];
const petal = (x, y, z, vx, vy, vz) => bit([x, y, z], [vx, vy, vz], mat(PETAL), { sh: LEAF, q: 0.026, g: 1.8, k: 3, s: rr(2, 5), e: rr(1.6, 2.6) });
const LEN = (t) => 0.98 + 0.12 * Math.min(3, (t && t.level) || 1);
A.kinds.sunthorn = {
wind(sp, t, w) {
const now = A.now, L = LEN(t), u = w.u, grow = sm(u / 0.62), heat = sm((u - 0.3) / 0.68), shake = cl((u - 0.66) / 0.34) * 0.014;
const d = steep(w.d, mix(1.15, w.p, sm((u - 0.25) / 0.6))), back = 0.5 * grow - 0.34 * sm((u - 0.35) / 0.6);
const p = add(add(add(w.o, [-w.d[0] * 0.1 * u, -w.d[1] * 0.1 * u, 0.05]), d, back * L), [Math.sin(now * 71), Math.cos(now * 63), Math.sin(now * 83)], shake);
spear(p, d, L * grow, w.roll + u * 2.5, heat);
const tail = add(p, d, -L * grow * 0.45), front = add(p, d, L * grow * (Math.min(1, heat * 1.6) - 0.5));
orb(sp, tail, 0.1 + 0.16 * heat, GOLD, 0.5 * u + 0.6 * heat);
if (heat > 0.02) orb(sp, front, 0.09 + 0.05 * Math.sin(now * 31), glow(heat), 1.1 * heat);
for (let k = 0, m = few(12, 0.5); k < m; k++) {
const q = (u * 3.2 + k / m + k * 0.37) % 1, a = k * 2.4 + 0.6 * q, r = (1 - q * q) * (0.75 + 0.25 * (k % 3)), s = (r2) => add(tail, [Math.cos(a) * r2, Math.sin(a) * r2, (0.25 + 0.2 * (k % 4)) * r2]);
if (u > 0.08) dash(sp, s(r), s(r + 0.12 * (1 - q) + 0.03), 0.014, k % 2 ? GOLD : HOT, 1.3 * q * cl(u * 3) * (1 - cl((u - 0.94) / 0.06)));
}
if (u > 0.55 && rnd() < (phone() ? 0.04 : 0.1)) petal(w.o[0] + rr(-0.15, 0.15), w.o[1] + rr(-0.15, 0.15), w.o[2] + 0.1, -w.d[0] * rr(0.2, 0.7), -w.d[1] * rr(0.2, 0.7), rr(0.3, 0.9));
},
born(r, b) { Object.assign(r, { L: LEN(b.tower), roll: rnd() * TAU, spin: rr(9, 14) * (rnd() < 0.5 ? -1 : 1), run: 0.7, fuse: 0, pops: [], cr: [], end: null, sw: rr(34, 44) }); },
fly(r, dt) {
const b = r.b, far = gap(b.from, b.aim), now = A.now;
r.lamp = { p: add(b.pos, [0, 0, 0.25]), r: 2.2, col: GOLD, k: b.stuck ? 1.4 + 0.5 * Math.sin(now * 40) : 1.1 };
if (!b.stuck) { r.d = flat(b.from, b.aim); r.roll += r.spin * dt; }
for (const gone = b.stuck ? far : gap(b.from, b.pos); r.run < gone; r.run += phone() ? 0.6 : 0.3) stones(b.from[0] + r.d[0] * r.run + rr(-0.08, 0.08), b.from[1] + r.d[1] * r.run + rr(-0.08, 0.08), b.pos[2] - 0.2, 0.14, few(22), rr(1.1, 1.9), 6);
if (!b.stuck) return;
if (!r.end) {
const x = b.pos[0] + r.d[0] * 0.14, y = b.pos[1] + r.d[1] * 0.14, z = ground(x, y, b.pos[2]) ?? ground(b.pos[0], b.pos[1], b.pos[2]);
r.stuck = now; r.far = far; r.end = [x, y, z ?? b.pos[2] - 0.2]; r.air = z === null;
if (!r.air) r.cr = cracks([x, y, z + 0.02], 0.75, few(6, 0.6));
stones(x, y, r.end[2], 0.25, few(90), 1.9, 9);
}
const FUSE = 0.2, u = (b.t - (b.row.fly + b.row.stick - FUSE)) / FUSE, n = Math.max(1, Math.floor((r.far - 0.8) / 0.42));
while (r.far > 1.1 && r.fuse < n && r.fuse / n <= u) {
const l = 0.8 + (r.fuse + rnd() * 0.5) * 0.42, x = b.from[0] + r.d[0] * l, y = b.from[1] + r.d[1] * l, z = stones(x, y, b.pos[2] - 0.2, 0.22, few(60), rr(2, 3), 10);
r.fuse++;
if (z !== null) r.pops.push({ p: [x, y, z + 0.06], t: now, s: rr(0.8, 1.3), k: rnd() * TAU });
}
},
blow(sp, r) {
const b = r.b, L = r.L, now = A.now;
if (!r.end) {
const k = cl(b.t / b.row.fly), d = steep(r.d, rise(b.from, b.aim)), p = add(b.pos, d, mix(0.16, -0.36, k) * L), tail = add(p, d, -L * 0.5);
spear(p, d, L, r.roll, 1);
line(sp, tail, add(tail, d, -0.75 * Math.min(1, k * 4)), 0.05, GOLD, 0.9); line(sp, add(p, d, L * 0.3), add(tail, d, -0.3), 0.022, HOT, 1.1);
orb(sp, add(p, d, L * 0.5), 0.1, HOT, 1);
for (let j = 0, m = few(6, 0.5); j < m; j++) { const a = rnd() * TAU, q = add(tail, d, -rnd() * 0.6), e = [Math.cos(a) * 0.07 - d[0] * 0.1, Math.sin(a) * 0.07 - d[1] * 0.1, rr(-0.05, 0.09)]; dash(sp, q, add(q, e), 0.011, GOLD, 1.2); }
return;
}
const v = now - r.stuck, k = sm(v / 0.07), u = cl((b.t - b.row.fly) / b.row.stick), d = steep(r.d, mix(-0.35, -0.95, k)), p = add(r.end, d, -0.4 * L), hit = add(r.end, [0, 0, 0.12]);
spear(p, d, L, r.roll, 1, Math.sin(v * r.sw) * 0.09 * Math.exp(-v * 6) + Math.sin(now * 90) * 0.012 * u * u);
if (v < 0.09) { orb(sp, hit, 0.32, HOT, 2 * (1 - v / 0.09)); for (let j = 0; j < 6; j++) { const a = j * 1.05 + r.roll; dash(sp, hit, add(hit, [Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.1 + 0.2 * (j % 2)]), 0.025, HOT, 1.6 * (1 - v / 0.09)); } }
drawCracks(sp, r.cr, v * 6 + 0.1, 0.35 + 0.65 * u, 1.55);
for (let j = 0; j < 3; j++) { const q = (u * u * 5 + j / 3) % 1; orb(sp, add(p, d, (q - 0.5) * L), 0.06 + 0.05 * u, HOT, 0.8 + 0.9 * u); }
orb(sp, hit, 0.14 + 0.24 * u * u, glow(0.4 + 0.6 * u), 0.5 + 1.3 * u * u);
for (const q of r.pops) A.pop(sp, q);
},
burst(r) {
const b = r.b, p = r.end || b.pos, z = p[2], phys = A.view.phys, m = [mat(COLD), ...HEAT.map(mat)];
boom(p, { d: r.d, cr: 1.35, air: r.air, st: [[0.5, 420, 3.4], [0.85, 220, 1.7]], dig: 0.32, pops: r.pops });
if (phys) for (let k = 0, n = few(70, 0.3); k < n; k++) { const a = rnd() * TAU, v = rr(1, 3.4); phys.emit(p[0], p[1], z + rr(0.1, 0.6), Math.cos(a) * v + r.d[0], Math.sin(a) * v + r.d[1], rr(1.5, 4.4), m[k % 5 ? 1 + (k % 3) : 0], rr(3, 7), true); }
for (let k = 0, n = few(16, 0.4); k < n; k++) { const a = rnd() * TAU, v = rr(0.8, 2.6); petal(p[0], p[1], z + 0.4, Math.cos(a) * v, Math.sin(a) * v, rr(1.6, 3.4)); }
fling(p, b.row.burst + 0.15, r.d, 0.7, b.pos[2]);
slam(b, r.d);
},
};
const MINT = [0.3, 0.95, 0.7], PALE = [0.85, 1, 0.95], cool = ramp([0.03, 0.28, 0.24], MINT, PALE);
let pin = null;
const PIN = 0.036, eyed = () => {
const out = [], step = PIN * 0.86;
for (let s = 0; s <= 1; s += step) { const r = 0.034 * (1 - s ** 3), n = Math.max(1, Math.round((TAU * r) / step)); for (let k = 0; k < n; k++) out.push([s - 0.5, Math.cos((k / n) * TAU) * r, Math.sin((k / n) * TAU) * r, s > 0.8]); }
for (let k = 0; k < 16; k++) out.push([-0.57 + Math.cos((k / 16) * TAU) * 0.09, Math.sin((k / 16) * TAU) * 0.055, 0, 1]);
return out;
};
const needle = (p, d, L, roll) => { pin = pin || eyed(); const m = [mat(COLD), mat("hsGlowMint twJadeGlow")]; model(pin, p, d, L, roll, PIN * L * 1.12, (v) => m[v[3] ? 1 : 0]); };
const strand = (sp, a, b, amp, w, c, f) => {
let q = a;
for (let k = 1, n = amp ? few(6, 0.67) : 1; k <= n; k++) { const u = k / n, s = 4 * u * (1 - u), e = lerp(a, b, u); e[2] += s * (amp + 0.05 * Math.sin(A.now * 11 + a[0] * 7)) * (amp ? 1 : 0); line(sp, q, e, w, c, f); q = e; }
};
const coil = (sp, p, d, r, L, turns, w, c, f) => {
const s = unit([1e-5 - d[1], d[0], 0]), t = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]];
let q = null;
for (let k = 0, n = few(Math.round(turns * 7), 0.7); k <= n; k++) { const u = k / n, a = u * turns * TAU + A.now * 3, e = add(add(add(p, d, (u - 0.5) * L), s, Math.cos(a) * r), t, Math.sin(a) * r); if (q) line(sp, q, e, w, c, f); q = e; }
};
A.kinds.soulthread = {
wind(sp, t, w) {
const now = A.now, u = w.u, g = sm(u / 0.5), back = sm((u - 0.35) / 0.55), L = 0.72 * g, d = steep(w.d, mix(0.9, w.p, sm((u - 0.2) / 0.5)));
const p = add(up(w.o, 0.16 + 0.1 * g), d, 0.1 - 0.32 * back + 0.008 * Math.sin(now * 80) * back);
if (L > 0.05) needle(p, d, L, u * 9);
coil(sp, add(p, d, -0.05), d, mix(0.34, 0.055, sm(u / 0.85)), 0.4 * g + 0.02, 1 + 2.4 * u, 0.022 + 0.014 * u, u > 0.8 ? PALE : MINT, 0.5 + 0.9 * u);
strand(sp, w.o, add(p, d, -L * 0.57), 0.1 * (1 - u) + 0.02, 0.03, MINT, g);
orb(sp, add(p, d, L * 0.5), 0.05 + 0.07 * back, PALE, 0.9 * back);
},
born(r, b) { Object.assign(r, { L: 0.72, hop: 0, run: 0, n: 0, lit: new Set(), pts: [], top: topOf(b.tower), pull: 0 }); },
fly(r, dt) {
const b = r.b, E = A.view.game.enemies, sewn = b.sewn || [], n = sewn.length, under = n % 2 === 1, live = (q) => E.isValid(q.v, q.uid);
if (!b.stuck) r.d = flat(b.from, b.aim);
if (n !== r.hop) { r.hop = n; r.run = 0; const p = sewn[n - 1].at; stones(p[0], p[1], p[2] - 0.2, 0.18, few(34), rr(1.6, 2.2), 7); }
if (under && !b.stuck) for (const gone = gap(b.from, b.pos); r.run < gone; r.run += phone() ? 0.4 : 0.2) stones(b.from[0] + r.d[0] * r.run, b.from[1] + r.d[1] * r.run, b.pos[2] - 0.2, 0.1, few(20), rr(1, 1.7), 6);
const pts = sewn.map((q) => (live(q) ? E.centre(q.v) : q.at));
if (b.stuck && n) {
if (!r.pull) r.pull = A.now;
const v = A.now - r.pull, k = sm(v / 0.1), c = pts.reduce((a, p) => add(a, p, 1 / n), [0, 0, 0]);
sewn.forEach((q, i) => {
if (r.lit.has(i) || !live(q)) return;
const l = gap(pts[i], c), far = Math.min(0.42, l * 0.45) * k, w = l > 0.01 ? flat(pts[i], c) : [0, 0], s = A.now * 80 + i;
hold(E, q.v, w[0] * far + 0.018 * Math.sin(s), w[1] * far + 0.018 * Math.cos(s), 0.1 * k, 0.12 * Math.sin(s * 0.7));
const o = A.held.get(q.v); if (o) pts[i] = add(pts[i], [o.x, o.y, o.z]);
});
}
r.lamp = { p: up(b.pos, 0.3), r: b.stuck ? 2.6 : 1.8, col: MINT, k: b.stuck ? 1.8 : 1 };
r.pts = pts;
sewn.forEach((q, i) => { if (q.bang && !r.lit.has(i)) this.bang(r, i, n); });
},
bang(r, i, of) {
const p = r.pts[i], q = floor(p), u = ++r.n / of, last = r.n === of, air = ground(p[0], p[1], p[2]) === null, side = flat([0, 0], [rr(-1, 1), rr(-1, 1)]);
r.lit.add(i);
const W = boom([q[0], q[1], q[2] - 0.03], { d: [0, 0], big: mix(0.5, 1.2, u), n: Math.round(4 + 24 * u * u), v: mix(3.6, 5.6, u), dust: last ? 14 : 3, cr: last ? 1.1 : 0, air, st: [[0.22 + 0.3 * u, 60 + 300 * u * u, 2 + 1.5 * u]], dig: last ? 0.3 : 0, tint: cool, flash: [PALE, MINT] });
for (const j of [i - 1, i + 1]) if (r.pts[j] && !(r.lit.has(j) && j < i)) W.cr.push({ a: q, b: floor(lerp(p, r.pts[j], 0.5)), at: 0.1, w: 0.035 }, { a: floor(lerp(p, r.pts[j], 0.5)), b: floor(r.pts[j]), at: 0.5, w: 0.03 });
for (let k = 0, m = few(Math.round(2 + 6 * u), 0.5); k < m; k++) bit(up(q, 0.2), [rr(-2, 2) * u, rr(-2, 2) * u, rr(1.8, 3.6)], mat(k % 2 ? "hsGlowMint twJadeGlow" : COLD), { q: 0.026, e: rr(0.9, 1.6) });
const E = A.view.game.enemies, sewn = r.b.sewn, h = mix(0.3, 0.8, u), own = sewn[i];
fling(q, 0.32, side, h, p[2], (v) => sewn.some((o, k) => o.v === v && (k === i || !r.lit.has(k))));
if (E.isValid(own.v, own.uid)) A.toss(E, own.v, side[0], side[1], h);
if (!last) push(side, 0.15 + 0.2 * u);
},
blow(sp, r) {
const b = r.b, now = A.now, sewn = b.sewn || [], n = sewn.length, pts = r.pts, L = r.L;
if (!b.stuck) {
const u = cl(b.t / (n ? b.row.hop : b.row.fly)), under = n % 2 === 1, H = under ? -0.5 : n ? 0.55 : 0.12, p = up(b.pos, H * 4 * u * (1 - u)), d = unit([b.aim[0] - b.from[0], b.aim[1] - b.from[1], b.aim[2] - b.from[2] + H * 4 * (1 - 2 * u)]);
if (!under || u < 0.2 || u > 0.8) { needle(p, d, L, now * 20); orb(sp, add(p, d, L * 0.5), 0.09, PALE, 1); }
const a = n ? pts[n - 1] : r.top;
if (under) line(sp, floor(a), floor(b.pos), 0.07, MINT, 1.2); else strand(sp, a, add(p, d, -L * 0.57), 0.12 * u, 0.048, MINT, 1.5);
}
const v = b.stuck ? now - r.pull : 0, k = b.stuck ? sm(v / 0.08) : 0, w = mix(0.045, 0.062, k), c = lerp(MINT, PALE, k * (1 - 0.7 * sm((v - 0.08) / 0.1))), f = 1 + 0.9 * k + 0.4 * k * Math.sin(now * 50);
for (let i = 0; i < n; i++) {
if (r.lit.has(i)) continue;
const p = pts[i], a = i ? pts[i - 1] : r.top;
if (!(i && r.lit.has(i - 1))) {
if (k > 0.5) strand(sp, a, p, 0, w, c, f);
else if (i % 2) { const x = floor(lerp(a, p, 0.25)), y = floor(lerp(a, p, 0.75)); line(sp, a, x, w, c, f); line(sp, y, p, w, c, f); line(sp, x, y, 0.065, MINT, 0.5); }
else strand(sp, a, p, i ? 0.3 : -0.12, w, c, f);
}
coil(sp, p, [0, 0, 1], mix(0.26, 0.19, k), 0.22, 1.5 - 0.5 * k, 0.034, c, 1 + 0.2 * k);
if (k > 0) orb(sp, p, 0.1 + 0.1 * cl(v / 0.5), PALE, 0.7 * cl(v / 0.5));
}
if (b.stuck && n && !r.lit.has(n - 1)) { const p = up(pts[n - 1], 0.35 + 0.75 * sm(v / 0.12)); needle(p, [0, 0, 1], L, now * 6); line(sp, pts[n - 1], up(p, -L * 0.57), w, c, f); }
},
burst(r) { slam(r.b, r.d); },
};
const ICE = [0.3, 0.72, 1], ROSE = [1, 0.36, 0.7], VIOLET = [0.62, 0.3, 1], WHITE = [1, 0.98, 0.95], frost = ramp([0.22, 0.05, 0.4], VIOLET, ICE), SIX = TAU / 6;
const ICY = "hsCrystal twPetalIri", MOTH = "kgMothWing twPetalIri", PINK = "kgLilyPink twPetalIri", CYAN = "hsGlowCyan", VEIN = "hsVein hsGlowCyan", LIT = "hsGlowPink hsGlowCyan", GLARE = "twPrism hsGlowCyan";
const WALLS = [[ICY, MOTH, "hsWingDk hsObsidian", CYAN], [PINK, MOTH, "hsShellLt hsObsidian", LIT], [ICY, PINK, MOTH, VEIN]], BROKEN = [ICY, CYAN, MOTH, PINK, VEIN, ICY, LIT];
let shard = null;
const facets = (size) => {
const out = [], step = size * 0.9;
for (let s = 0; s <= 1; s += step) { const r = s < 0.2 ? 0.1 + 0.2 * s : 0.14 * (1 - (s - 0.2) / 0.8) + 0.004, n = Math.max(1, Math.round((TAU * r) / step)); for (let k = 0; k < n; k++) { const a = ((k + 0.5) / n) * TAU, e = (a % SIX) - SIX / 2, q = (r * 0.87) / Math.cos(e); out.push([s - 0.5, Math.cos(a) * q, Math.sin(a) * q, Math.floor(a / SIX), Math.abs(e) > 0.36, rnd()]); } }
return out;
};
const SIZE = () => (phone() ? 0.1 : 0.058);
const ring = (p, s) => { const R = { p, s, g: 0, c: 0, lit: 0, hot: 0, cut: 0, seen: A.now, t0: A.now, at: A.now, roll: rnd() * TAU, h: [], up: [] }; for (let k = 0; k < 6; k++) R.h.push([rr(0.85, 1.2), rr(0, 0.5), rr(0, 6), rr(0.12, 0.3)]); A.stays.push(() => show(R)); return R; };
const show = (R) => {
const now = A.now, v = now - R.cut, sink = R.cut ? sm((v - 0.5) / 0.7) : cl((now - R.seen) / 0.35);
if (sink >= 1) return false;
if (!shard || shard.of !== SIZE()) { shard = facets(SIZE()); shard.of = SIZE(); }
const q = 0.12 * R.lit * R.lit;
for (let k = 0; k < 6; k++) {
const [h, late, own, low] = R.h[k], L = h * R.s * sm(R.g * 1.5 - late), a = R.roll + k * SIX, r = mix(0.5, 0.33, R.c) * R.s, x = R.p[0] + Math.cos(a) * r, y = R.p[1] + Math.sin(a) * r;
if (L < 0.06) continue;
const z = ground(x, y, R.p[2]) ?? R.p[2] - 0.25, lean = R.cut ? -0.3 : mix(mix(-0.35, -0.1, R.g), 0.36, R.c), d = [-Math.cos(a) * Math.sin(lean), -Math.sin(a) * Math.sin(lean), Math.cos(lean)];
if (!R.up[k]) { R.up[k] = 1; stones(x, y, z + 0.1, 0.13, few(26), 1.6, 8); }
const m = WALLS[k % 3].map(mat), n = unit([1e-5 - d[1], d[0], 0]), tone = [0, 1, 2, 3, 4, 5].map((s) => { const w = (s + 0.5) * SIX + own, l = Math.cos(w) * (n[0] - 0.25 * n[1]) + Math.sin(w) * d[2] * (n[1] + 0.25 * n[0]); return l > 0.6 ? 0 : l > 0 ? 1 : 2; });
model(shard, add([x + q * Math.sin(now * 91 + k), y + q * Math.cos(now * 83 + k), z], d, L * (0.42 - sink)), d, L, own, SIZE() * L * 1.12, (c) => (R.cut && c[0] > low - 0.5 + 0.12 * (c[3] % 2) ? 0 : c[5] < R.hot ? mat(GLARE) : m[c[4] || c[5] < R.lit ? 3 : tone[c[3]]]));
}
return true;
};
const wide = (i) => { const E = A.view.game.enemies; return i >= 0 && E.alive[i] ? Math.min(1.9, Math.max(0.85, E.defOf(i).size || 1)) : 1; };
A.kinds.prismwisp = {
wind(sp, t, w) {
const now = A.now, u = w.u, on = w.v >= 0;
if (on && w.has !== w.uid) { w.has = w.uid; w.ring = ring(w.at, wide(w.v)); }
const R = w.ring;
if (R && on) {
const old = R.p; R.p = lerp(R.p, w.at, 1 - Math.exp((R.at - now) * 16)); R.at = R.seen = now;
R.g = sm(u / 0.9) * cl((now - R.t0) / 0.3) * 0.82; R.c = 0.25 * sm((u - 0.6) / 0.4);
if (gap(old, R.p) > 0.002 && rnd() < (phone() ? 0.12 : 0.3)) { const a = rnd() * TAU; stones(R.p[0] + Math.cos(a) * 0.45 * R.s, R.p[1] + Math.sin(a) * 0.45 * R.s, R.p[2], 0.1, few(8), rr(0.7, 1.2), 6); }
}
orb(sp, up(w.o, 0.05), 0.12 + 0.12 * u, ICE, 0.4 + 0.8 * u);
for (let k = 0, m = few(10, 0.5); k < m; k++) {
const q = (now * 0.9 + k / m) % 1, a = k * 2.4, e = [w.o[0] + Math.cos(a) * 0.42, w.o[1] + Math.sin(a) * 0.42, w.o[2] - 0.75], p = lerp(w.o, e, q); p[2] += 0.9 * q * (1 - q);
orb(sp, p, 0.035, k % 2 ? ROSE : ICE, 1.2 * cl(u * 4) * (1 - q * 0.5));
if (R && on && u > 0.2) orb(sp, [R.p[0] + Math.cos(a) * (0.55 - 0.25 * q) * R.s, R.p[1] + Math.sin(a) * (0.55 - 0.25 * q) * R.s, R.p[2] - 0.2 + 0.9 * q], 0.03, k % 2 ? ICE : ROSE, 1.3 * u * (1 - q));
}
},
born(r, b, w) {
r.R = (w && w.has === b.uid && w.ring) || ring(b.aim, wide(b.v));
r.R.g = Math.max(r.R.g, 0.7); r.path = []; r.s0 = r.R.s;
for (let k = 0; k < 20; k++) { const a = k * 2.3 + rr(-0.4, 0.4); r.path.push([Math.cos(a) * 0.24 * r.s0, Math.sin(a) * 0.24 * r.s0, rr(-0.12, 0.5) * r.s0]); }
},
fly(r) {
const b = r.b, R = r.R, now = A.now, u = cl(b.t / b.row.fly), E = A.view.game.enemies, k = cl(b.t / 0.1);
R.seen = R.at = now; R.p = lerp(R.p, b.pos, k); R.c = Math.max(R.c, k * k); R.g = mix(R.g, 1, k); R.lit = 0.4 * u * u; R.hot = 0.8 * cl((b.t - b.row.fly) / 0.1 + 1);
if (k >= 1 && !r.shut) { r.shut = 1; for (let j = 0; j < 6; j++) stones(R.p[0] + Math.cos(R.roll + j * SIX) * 0.36 * R.s, R.p[1] + Math.sin(R.roll + j * SIX) * 0.36 * R.s, R.p[2], 0.12, few(24), rr(1.5, 2.2), 8); }
if (b.v >= 0 && E.isValid(b.v, b.uid)) hold(E, b.v, 0.02 * Math.sin(now * 70), 0.02 * Math.cos(now * 61), 0.16 * sm(b.t / 0.25), 0.25 * Math.sin(now * 24));
r.lamp = { p: up(b.pos, 0.5), r: 2.4, col: lerp(ICE, VIOLET, u), k: 0.7 + 0.7 * u * u };
},
blow(sp, r) {
const b = r.b, u = cl(b.t / b.row.fly), at = 19 * u ** 1.7, i = Math.min(18, Math.floor(at)), P = (k) => add(b.pos, r.path[k]), p = lerp(P(i), P(i + 1), at - i);
if (b.t < 0.1) orb(sp, up(b.pos, 0.2), 0.45 * r.s0, ICE, 1 - b.t / 0.1);
for (let k = Math.max(0, i - 3); k <= i; k++) line(sp, P(k), k < i ? P(k + 1) : p, 0.026, k % 2 ? ROSE : ICE, (1.6 * (k - i + 4)) / 4);
orb(sp, p, 0.07, WHITE, 1.3); orb(sp, up(b.pos, 0.15), 0.3 * r.s0, i % 2 ? ROSE : ICE, 0.2 + 0.4 * u * u);
},
burst(r) {
const b = r.b, R = r.R, p = floor(R.p), air = ground(R.p[0], R.p[1], R.p[2]) === null, z = p[2] - 0.03, m = BROKEN.map(mat), phys = A.view.phys, d = [0, 0], SH = [[-1, 0], [0, 0], [1, 0], [2, 0], [0, 1]];
R.cut = R.seen = A.now; R.hot = R.lit = 0; R.c = 0;
boom([p[0], p[1], z], { d, big: 1.25, n: 34, v: 6, cr: 1.2, air, st: [[0.6, 360, 3.1], [1, 200, 1.8]], dig: 0.3, tint: frost, flash: [WHITE, ICE] });
for (let k = 0, n = few(44, 0.45); k < n; k++) { const a = rnd() * TAU, v = rr(1, 3.8); bit([p[0] + Math.cos(a) * 0.2, p[1] + Math.sin(a) * 0.2, z + rr(0.2, 0.9)], [Math.cos(a) * v, Math.sin(a) * v, rr(1.4, 4.6)], m[k % 7], { sh: SH, q: rr(0.03, 0.055), s: rr(6, 14), e: rr(1.8, 2.8) }); }
if (phys) for (let k = 0, n = few(90, 0.3); k < n; k++) { const a = rnd() * TAU, v = rr(1.2, 4.4); phys.emit(p[0], p[1], z + rr(0.1, 0.8), Math.cos(a) * v, Math.sin(a) * v, rr(1.2, 4.8), m[k % 7], rr(3, 7), true); }
fling(p, b.row.burst, r.d, 0.75, b.pos[2]);
slam(b, r.d);
},
};
});
}catch(e){self.reportError?reportError(e):setTimeout(()=>{throw e})}